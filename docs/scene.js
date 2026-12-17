(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Hu=0,$c=1,Gu=2;var Jc=1,Wu=2,ei=3,xi=0,an=1,pn=2,bi=0,vs=1,Es=2,Kc=3,jc=4,Xu=5,Vi=100,qu=101,Yu=102,Zu=103,$u=104,Ju=200,Ku=201,ju=202,Qu=203,oa=204,aa=205,tf=206,ef=207,nf=208,sf=209,rf=210,of=211,af=212,lf=213,cf=214,Pa=0,La=1,Da=2,ys=3,Ua=4,Na=5,Fa=6,Ba=7,Qc=0,hf=1,uf=2,Si=0,ff=1,df=2,pf=3,mf=4,gf=5,xf=6,_f=7;var th=300,Cs=301,Rs=302,Oa=303,za=304,ro=306,Hi=1e3,ki=1001,la=1002,dn=1003,vf=1004;var oo=1005;var Sn=1006,ka=1007;var Zi=1008,Va=1008,ni=1009,eh=1010,nh=1011,gr=1012,Ha=1013,$i=1014,Zn=1015,xr=1016,Ga=1017,Wa=1018,_r=1020,ih=35902,sh=35899,rh=1021,oh=1022,Un=1023,ar=1026,vr=1027,Xa=1028,qa=1029,ah=1030,Ya=1031;var Za=1033,ao=33776,lo=33777,co=33778,ho=33779,$a=35840,Ja=35841,Ka=35842,ja=35843,Qa=36196,tl=37492,el=37496,nl=37808,il=37809,sl=37810,rl=37811,ol=37812,al=37813,ll=37814,cl=37815,hl=37816,ul=37817,fl=37818,dl=37819,pl=37820,ml=37821,gl=36492,xl=36494,_l=36495,vl=36283,yl=36284,Ml=36285,bl=36286;var kr=2300,ca=2301,sa=2302,Hc=2400,Gc=2401,Wc=2402;var yf=3200,Mf=3201;var bf=0,Sf=1,wi="",bn="srgb",Ms="srgb-linear",Vr="linear",ge="srgb";var xs=7680;var Xc=519,wf=512,Tf=513,Af=514,lh=515,Ef=516,Cf=517,Rf=518,If=519,qc=35044,Sl=35048;var ch="300 es",qn=2e3,Hr=2001;var _i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gc=Math.PI/180,ha=180/Math.PI;function uo(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]).toLowerCase()}function te(n,t,e){return Math.max(t,Math.min(e,n))}function Np(n,t){return(n%t+t)%t}function xc(n,t,e){return(1-e)*n+e*t}function Dr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ie=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*x,S=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let w=Math.sqrt(M),A=Math.atan2(w,p*S);m=Math.sin(m*A)/w,a=Math.sin(a*A)/w}let v=a*S;if(l=l*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return _c.copy(this).projectOnVector(t),this.sub(_c)}reflect(t){return this.sub(_c.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_c=new N,Mu=new vi,$t=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],S=s[1],M=s[4],v=s[7],w=s[2],A=s[5],E=s[8];return r[0]=o*x+a*S+l*w,r[3]=o*m+a*M+l*A,r[6]=o*p+a*v+l*E,r[1]=c*x+h*S+u*w,r[4]=c*m+h*M+u*A,r[7]=c*p+h*v+u*E,r[2]=f*x+d*S+g*w,r[5]=f*m+d*M+g*A,r[8]=f*p+d*v+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(vc.makeScale(t,e)),this}rotate(t){return this.premultiply(vc.makeRotation(-t)),this}translate(t,e){return this.premultiply(vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vc=new $t;function hh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function lr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pf(){let n=lr("canvas");return n.style.display="block",n}var bu={};function cr(n){n in bu||(bu[n]=!0,console.warn(n))}function Lf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Su=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wu=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fp(){let n={enabled:!0,workingColorSpace:Ms,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ge&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wi?Vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return cr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return cr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ms]:{primaries:t,whitePoint:i,transfer:Vr,toXYZ:Su,fromXYZ:wu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:Su,fromXYZ:wu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),n}var ce=Fp();function gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var qs,ua=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{qs===void 0&&(qs=lr("canvas")),qs.width=t.width,qs.height=t.height;let s=qs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=qs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gi(e[i]/255)*255):e[i]=gi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bp=0,hr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=uo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yc(s[o].image)):r.push(yc(s[o]))}else r=yc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function yc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ua.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Op=0,Mc=new N,on=class n extends _i{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ki,s=ki,r=Sn,o=Zi,a=Un,l=ni,c=n.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=uo(),this.name="",this.source=new hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mc).x}get height(){return this.source.getSize(Mc).y}get depth(){return this.source.getSize(Mc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==th)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hi:t.x=t.x-Math.floor(t.x);break;case ki:t.x=t.x<0?0:1;break;case la:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hi:t.y=t.y-Math.floor(t.y);break;case ki:t.y=t.y<0?0:1;break;case la:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=th;on.DEFAULT_ANISOTROPY=1;var Se=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(d+1)/2,w=(p+1)/2,A=(h+f)/4,E=(u+x)/4,C=(g+m)/4;return M>v&&M>w?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=A/i,r=E/i):v>w?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=A/s,r=C/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=E/r,s=C/r),this.set(i,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-x)/S,this.z=(f-h)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fa=class extends _i{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new on(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new hr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends fa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Gr=class extends on{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var da=class extends on{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fo.copy(i.boundingBox)),Fo.applyMatrix4(t.matrixWorld),this.union(Fo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ur),Bo.subVectors(this.max,Ur),Ys.subVectors(t.a,Ur),Zs.subVectors(t.b,Ur),$s.subVectors(t.c,Ur),Di.subVectors(Zs,Ys),Ui.subVectors($s,Zs),ds.subVectors(Ys,$s);let e=[0,-Di.z,Di.y,0,-Ui.z,Ui.y,0,-ds.z,ds.y,Di.z,0,-Di.x,Ui.z,0,-Ui.x,ds.z,0,-ds.x,-Di.y,Di.x,0,-Ui.y,Ui.x,0,-ds.y,ds.x,0];return!bc(e,Ys,Zs,$s,Bo)||(e=[1,0,0,0,1,0,0,0,1],!bc(e,Ys,Zs,$s,Bo))?!1:(Oo.crossVectors(Di,Ui),e=[Oo.x,Oo.y,Oo.z],bc(e,Ys,Zs,$s,Bo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ui=[new N,new N,new N,new N,new N,new N,new N,new N],Gn=new N,Fo=new Dn,Ys=new N,Zs=new N,$s=new N,Di=new N,Ui=new N,ds=new N,Ur=new N,Bo=new N,Oo=new N,ps=new N;function bc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ps.fromArray(n,r);let a=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=t.dot(ps),c=e.dot(ps),h=i.dot(ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var zp=new Dn,Nr=new N,Sc=new N,Yn=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):zp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Nr.subVectors(t,this.center);let e=Nr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Nr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Nr.copy(t.center).add(Sc)),this.expandByPoint(Nr.copy(t.center).sub(Sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fi=new N,wc=new N,zo=new N,Ni=new N,Tc=new N,ko=new N,Ac=new N,Wr=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){wc.copy(t).add(e).multiplyScalar(.5),zo.copy(e).sub(t).normalize(),Ni.copy(this.origin).sub(wc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(zo),a=Ni.dot(this.direction),l=-Ni.dot(zo),c=Ni.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(wc).addScaledVector(zo,f),d}intersectSphere(t,e){fi.subVectors(t.center,this.origin);let i=fi.dot(this.direction),s=fi.dot(fi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,i,s,r){Tc.subVectors(e,t),ko.subVectors(i,t),Ac.crossVectors(Tc,ko);let o=this.direction.dot(Ac),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ni.subVectors(this.origin,t);let l=a*this.direction.dot(ko.crossVectors(Ni,ko));if(l<0)return null;let c=a*this.direction.dot(Tc.cross(Ni));if(c<0||l+c>o)return null;let h=-a*Ni.dot(Ac);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,g,x,m)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Js.setFromMatrixColumn(t,0).length(),r=1/Js.setFromMatrixColumn(t,1).length(),o=1/Js.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kp,t,Vp)}lookAt(t,e,i){let s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Fi.crossVectors(i,yn),Fi.lengthSq()===0&&(Math.abs(i.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Fi.crossVectors(i,yn)),Fi.normalize(),Vo.crossVectors(yn,Fi),s[0]=Fi.x,s[4]=Vo.x,s[8]=yn.x,s[1]=Fi.y,s[5]=Vo.y,s[9]=yn.y,s[2]=Fi.z,s[6]=Vo.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],S=i[3],M=i[7],v=i[11],w=i[15],A=s[0],E=s[4],C=s[8],_=s[12],y=s[1],I=s[5],D=s[9],O=s[13],z=s[2],Y=s[6],W=s[10],K=s[14],G=s[3],it=s[7],ht=s[11],bt=s[15];return r[0]=o*A+a*y+l*z+c*G,r[4]=o*E+a*I+l*Y+c*it,r[8]=o*C+a*D+l*W+c*ht,r[12]=o*_+a*O+l*K+c*bt,r[1]=h*A+u*y+f*z+d*G,r[5]=h*E+u*I+f*Y+d*it,r[9]=h*C+u*D+f*W+d*ht,r[13]=h*_+u*O+f*K+d*bt,r[2]=g*A+x*y+m*z+p*G,r[6]=g*E+x*I+m*Y+p*it,r[10]=g*C+x*D+m*W+p*ht,r[14]=g*_+x*O+m*K+p*bt,r[3]=S*A+M*y+v*z+w*G,r[7]=S*E+M*I+v*Y+w*it,r[11]=S*C+M*D+v*W+w*ht,r[15]=S*_+M*O+v*K+w*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],S=u*m*c-x*f*c+x*l*d-a*m*d-u*l*p+a*f*p,M=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,v=h*x*c-g*u*c+g*a*d-o*x*d-h*a*p+o*u*p,w=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,A=e*S+i*M+s*v+r*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/A;return t[0]=S*E,t[1]=(x*f*r-u*m*r-x*s*d+i*m*d+u*s*p-i*f*p)*E,t[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*p+i*l*p)*E,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*E,t[4]=M*E,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*E,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*E,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*E,t[8]=v*E,t[9]=(g*u*r-h*x*r-g*i*d+e*x*d+h*i*p-e*u*p)*E,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*p+e*a*p)*E,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*d-e*a*d)*E,t[12]=w*E,t[13]=(h*x*s-g*u*s+g*i*f-e*x*f-h*i*m+e*u*m)*E,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*m-e*a*m)*E,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,S=l*c,M=l*h,v=l*u,w=i.x,A=i.y,E=i.z;return s[0]=(1-(x+p))*w,s[1]=(d+v)*w,s[2]=(g-M)*w,s[3]=0,s[4]=(d-v)*A,s[5]=(1-(f+p))*A,s[6]=(m+S)*A,s[7]=0,s[8]=(g+M)*E,s[9]=(m-S)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Js.set(s[0],s[1],s[2]).length(),o=Js.set(s[4],s[5],s[6]).length(),a=Js.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Wn.copy(this);let c=1/r,h=1/o,u=1/a;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,e.setFromRotationMatrix(Wn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=qn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===qn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Hr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=qn,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===qn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Hr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Js=new N,Wn=new Ae,kp=new N(0,0,0),Vp=new N(1,1,1),Fi=new N,Vo=new N,yn=new N,Tu=new Ae,Au=new vi,ti=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Au.setFromEuler(this),this.setFromQuaternion(Au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hp=0,Eu=new N,Ks=new vi,di=new Ae,Ho=new N,Fr=new N,Gp=new N,Wp=new vi,Cu=new N(1,0,0),Ru=new N(0,1,0),Iu=new N(0,0,1),Pu={type:"added"},Xp={type:"removed"},js={type:"childadded",child:null},Ec={type:"childremoved",child:null},tn=class n extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=uo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new ti,i=new vi,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new $t}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.premultiply(Ks),this}rotateX(t){return this.rotateOnAxis(Cu,t)}rotateY(t){return this.rotateOnAxis(Ru,t)}rotateZ(t){return this.rotateOnAxis(Iu,t)}translateOnAxis(t,e){return Eu.copy(t).applyQuaternion(this.quaternion),this.position.add(Eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cu,t)}translateY(t){return this.translateOnAxis(Ru,t)}translateZ(t){return this.translateOnAxis(Iu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ho.copy(t):Ho.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Fr,Ho,this.up):di.lookAt(Ho,Fr,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(di),this.quaternion.premultiply(Ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pu),js.child=t,this.dispatchEvent(js),js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xp),Ec.child=t,this.dispatchEvent(Ec),Ec.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pu),js.child=t,this.dispatchEvent(js),js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,t,Gp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,Wp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};tn.DEFAULT_UP=new N(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new N,pi=new N,Cc=new N,mi=new N,Qs=new N,tr=new N,Lu=new N,Rc=new N,Ic=new N,Pc=new N,Lc=new Se,Dc=new Se,Uc=new Se,zi=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Xn.subVectors(t,e),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Xn.subVectors(s,e),pi.subVectors(i,e),Cc.subVectors(t,e);let o=Xn.dot(Xn),a=Xn.dot(pi),l=Xn.dot(Cc),c=pi.dot(pi),h=pi.dot(Cc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(o,mi.y),l.addScaledVector(a,mi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Lc.setScalar(0),Dc.setScalar(0),Uc.setScalar(0),Lc.fromBufferAttribute(t,e),Dc.fromBufferAttribute(t,i),Uc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Lc,r.x),o.addScaledVector(Dc,r.y),o.addScaledVector(Uc,r.z),o}static isFrontFacing(t,e,i,s){return Xn.subVectors(i,e),pi.subVectors(t,e),Xn.cross(pi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Xn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Qs.subVectors(s,i),tr.subVectors(r,i),Rc.subVectors(t,i);let l=Qs.dot(Rc),c=tr.dot(Rc);if(l<=0&&c<=0)return e.copy(i);Ic.subVectors(t,s);let h=Qs.dot(Ic),u=tr.dot(Ic);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Qs,o);Pc.subVectors(t,r);let d=Qs.dot(Pc),g=tr.dot(Pc);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(tr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Lu.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Lu,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(i).addScaledVector(Qs,o).addScaledVector(tr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},Go={h:0,s:0,l:0};function Nc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ue=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ce.workingColorSpace){if(t=Np(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Nc(o,r,t+1/3),this.g=Nc(o,r,t),this.b=Nc(o,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=bn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bn){let i=Df[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=or(t.r),this.g=or(t.g),this.b=or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bn){return ce.workingToColorSpace(je.copy(this),t),Math.round(te(je.r*255,0,255))*65536+Math.round(te(je.g*255,0,255))*256+Math.round(te(je.b*255,0,255))}getHexString(t=bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(je.copy(this),e);let i=je.r,s=je.g,r=je.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=bn){ce.workingToColorSpace(je.copy(this),t);let e=je.r,i=je.g,s=je.b;return t!==bn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Bi),this.setHSL(Bi.h+t,Bi.s+e,Bi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Bi),t.getHSL(Go);let i=xc(Bi.h,Go.h,e),s=xc(Bi.s,Go.s,e),r=xc(Bi.l,Go.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new ue;ue.NAMES=Df;var qp=0,Gi=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=uo(),this.name="",this.type="Material",this.blending=vs,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oa,this.blendDst=aa,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==vs&&(i.blending=this.blending),this.side!==xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==oa&&(i.blendSrc=this.blendSrc),this.blendDst!==aa&&(i.blendDst=this.blendDst),this.blendEquation!==Vi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},qr=class extends Gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=Qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ge=new N,Wo=new ie,Yp=0,ke=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=qc,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Wo.fromBufferAttribute(this,e),Wo.applyMatrix3(t),this.setXY(e,Wo.x,Wo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Dr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=fn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Dr(e,this.array)),e}setX(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Dr(e,this.array)),e}setY(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Dr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Dr(e,this.array)),e}setW(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),i=fn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),i=fn(i,this.array),s=fn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),i=fn(i,this.array),s=fn(s,this.array),r=fn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qc&&(t.usage=this.usage),t}};var Yr=class extends ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Zr=class extends ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var jt=class extends ke{constructor(t,e,i){super(new Float32Array(t),e,i)}},Zp=0,Ln=new Ae,Fc=new tn,er=new N,Mn=new Dn,Br=new Dn,Ye=new N,Ve=class n extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=uo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hh(t)?Zr:Yr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $t().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,i){return Ln.makeTranslation(t,e,i),this.applyMatrix4(Ln),this}scale(t,e,i){return Ln.makeScale(t,e,i),this.applyMatrix4(Ln),this}lookAt(t){return Fc.lookAt(t),Fc.updateMatrix(),this.applyMatrix4(Fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Br.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(Mn.min,Br.min),Mn.expandByPoint(Ye),Ye.addVectors(Mn.max,Br.max),Mn.expandByPoint(Ye)):(Mn.expandByPoint(Br.min),Mn.expandByPoint(Br.max))}Mn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ye.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ye));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ye.fromBufferAttribute(a,c),l&&(er.fromBufferAttribute(t,c),Ye.add(er)),s=Math.max(s,i.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new N,l[C]=new N;let c=new N,h=new N,u=new N,f=new ie,d=new ie,g=new ie,x=new N,m=new N;function p(C,_,y){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,_),u.fromBufferAttribute(i,y),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,_),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(I),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(I),a[C].add(x),a[_].add(x),a[y].add(x),l[C].add(m),l[_].add(m),l[y].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,_=S.length;C<_;++C){let y=S[C],I=y.start,D=y.count;for(let O=I,z=I+D;O<z;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new N,v=new N,w=new N,A=new N;function E(C){w.fromBufferAttribute(s,C),A.copy(w);let _=a[C];M.copy(_),M.sub(w.multiplyScalar(w.dot(_))).normalize(),v.crossVectors(A,_);let I=v.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,I)}for(let C=0,_=S.length;C<_;++C){let y=S[C],I=y.start,D=y.count;for(let O=I,z=I+D;O<z;O+=3)E(t.getX(O+0)),E(t.getX(O+1)),E(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new ke(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Du=new Ae,ms=new Wr,Xo=new Yn,Uu=new N,qo=new N,Yo=new N,Zo=new N,Bc=new N,$o=new N,Nu=new N,Jo=new N,en=class extends tn{constructor(t=new Ve,e=new qr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){$o.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Bc.fromBufferAttribute(u,t),o?$o.addScaledVector(Bc,h):$o.addScaledVector(Bc.sub(e),h))}e.add($o)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xo.copy(i.boundingSphere),Xo.applyMatrix4(r),ms.copy(t.ray).recast(t.near),!(Xo.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Xo,Uu)===null||ms.origin.distanceToSquared(Uu)>(t.far-t.near)**2))&&(Du.copy(r).invert(),ms.copy(t.ray).applyMatrix4(Du),!(i.boundingBox!==null&&ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=S,w=M;v<w;v+=3){let A=a.getX(v),E=a.getX(v+1),C=a.getX(v+2);s=Ko(this,p,t,i,c,h,u,A,E,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let S=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);s=Ko(this,o,t,i,c,h,u,S,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=S,w=M;v<w;v+=3){let A=v,E=v+1,C=v+2;s=Ko(this,p,t,i,c,h,u,A,E,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let S=m,M=m+1,v=m+2;s=Ko(this,o,t,i,c,h,u,S,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function $p(n,t,e,i,s,r,o,a){let l;if(t.side===an?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===xi,a),l===null)return null;Jo.copy(a),Jo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Jo);return c<e.near||c>e.far?null:{distance:c,point:Jo.clone(),object:n}}function Ko(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,qo),n.getVertexPosition(l,Yo),n.getVertexPosition(c,Zo);let h=$p(n,t,e,i,qo,Yo,Zo,Nu);if(h){let u=new N;zi.getBarycoord(Nu,qo,Yo,Zo,u),s&&(h.uv=zi.getInterpolatedAttribute(s,a,l,c,u,new ie)),r&&(h.uv1=zi.getInterpolatedAttribute(r,a,l,c,u,new ie)),o&&(h.normal=zi.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};zi.getNormal(qo,Yo,Zo,f.normal),h.face=f,h.barycoord=u}return h}var yi=class n extends Ve{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2));function g(x,m,p,S,M,v,w,A,E,C,_){let y=v/E,I=w/C,D=v/2,O=w/2,z=A/2,Y=E+1,W=C+1,K=0,G=0,it=new N;for(let ht=0;ht<W;ht++){let bt=ht*I-O;for(let Xt=0;Xt<Y;Xt++){let le=Xt*y-D;it[x]=le*S,it[m]=bt*M,it[p]=z,c.push(it.x,it.y,it.z),it[x]=0,it[m]=0,it[p]=A>0?1:-1,h.push(it.x,it.y,it.z),u.push(Xt/E),u.push(1-ht/C),K+=1}}for(let ht=0;ht<C;ht++)for(let bt=0;bt<E;bt++){let Xt=f+bt+Y*ht,le=f+bt+Y*(ht+1),fe=f+(bt+1)+Y*(ht+1),et=f+(bt+1)+Y*ht;l.push(Xt,le,et),l.push(le,fe,et),G+=6}a.addGroup(d,G,_),d+=G,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Is(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function sn(n){let t={};for(let e=0;e<n.length;e++){let i=Is(n[e]);for(let s in i)t[s]=i[s]}return t}function Jp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function uh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var Uf={clone:Is,merge:sn},Kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends Gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kp,this.fragmentShader=jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=Jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},bs=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oi=new N,Fu=new ie,Bu=new ie,Qe=class extends bs{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ha*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ha*2*Math.atan(Math.tan(gc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,Fu,Bu),e.subVectors(Bu,Fu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},nr=-90,ir=1,pa=class extends tn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qe(nr,ir,t,e);s.layers=this.layers,this.add(s);let r=new Qe(nr,ir,t,e);r.layers=this.layers,this.add(r);let o=new Qe(nr,ir,t,e);o.layers=this.layers,this.add(o);let a=new Qe(nr,ir,t,e);a.layers=this.layers,this.add(a);let l=new Qe(nr,ir,t,e);l.layers=this.layers,this.add(l);let c=new Qe(nr,ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},$r=class extends on{constructor(t=[],e=Cs,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ma=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new $r(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yi(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:Is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:bi});r.uniforms.tEquirect.value=e;let o=new en(s,r),a=e.minFilter;return e.minFilter===Zi&&(e.minFilter=Sn),new pa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},_s=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qp={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _s,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _s,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _s,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new _s;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var fr=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var dr=class extends on{constructor(t=null,e=1,i=1,s,r,o,a,l,c=dn,h=dn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wi=class extends ke{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},sr=new Ae,Ou=new Ae,jo=[],zu=new Dn,tm=new Ae,Or=new en,zr=new Yn,Jr=class extends en{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,tm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,sr),zu.copy(t.boundingBox).applyMatrix4(sr),this.boundingBox.union(zu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,sr),zr.copy(t.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Or.geometry=this.geometry,Or.material=this.material,Or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(i),t.ray.intersectsSphere(zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sr),Ou.multiplyMatrices(i,sr),Or.matrixWorld=Ou,Or.raycast(t,jo);for(let o=0,a=jo.length;o<a;o++){let l=jo[o];l.instanceId=r,l.object=this,e.push(l)}jo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Wi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new dr(new Float32Array(s*this.count),s,this.count,Xa,Zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Oc=new N,em=new N,nm=new $t,Qn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Oc.subVectors(i,e).cross(em.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Oc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||nm.getNormalMatrix(t),s=this.coplanarPoint(Oc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},gs=new Yn,im=new ie(.5,.5),Qo=new N,Ss=class{constructor(t=new Qn,e=new Qn,i=new Qn,s=new Qn,r=new Qn,o=new Qn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],S=r[12],M=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-o,d-h,p-g,w-S).normalize(),s[1].setComponents(c+o,d+h,p+g,w+S).normalize(),s[2].setComponents(c+a,d+u,p+x,w+M).normalize(),s[3].setComponents(c-a,d-u,p-x,w-M).normalize(),i)s[4].setComponents(l,f,m,v).normalize(),s[5].setComponents(c-l,d-f,p-m,w-v).normalize();else if(s[4].setComponents(c-l,d-f,p-m,w-v).normalize(),e===qn)s[5].setComponents(c+l,d+f,p+m,w+v).normalize();else if(e===Hr)s[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){gs.center.set(0,0,0);let e=im.distanceTo(t.center);return gs.radius=.7071067811865476+e,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Qo.x=s.normal.x>0?t.max.x:t.min.x,Qo.y=s.normal.y>0?t.max.y:t.min.y,Qo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ga=class extends Gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ku=new Ae,Yc=new Wr,ta=new Yn,ea=new N,pr=class extends tn{constructor(t=new Ve,e=new ga){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ta.copy(i.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,t.ray.intersectsSphere(ta)===!1)return;ku.copy(s).invert(),Yc.copy(t.ray).applyMatrix4(ku);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=c.getX(g);ea.fromBufferAttribute(u,m),Vu(ea,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)ea.fromBufferAttribute(u,g),Vu(ea,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Vu(n,t,e,i,s,r,o){let a=Yc.distanceSqToPoint(n);if(a<e){let l=new N;Yc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Kr=class extends on{constructor(t,e,i=$i,s,r,o,a=dn,l=dn,c,h=ar,u=1){if(h!==ar&&h!==vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},jr=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Mi=class n extends Ve{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=i/2,p=0;S(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(d,2));function S(){let v=new N,w=new N,A=0,E=(e-t)/i;for(let C=0;C<=r;C++){let _=[],y=C/r,I=y*(e-t)+t;for(let D=0;D<=s;D++){let O=D/s,z=O*l+a,Y=Math.sin(z),W=Math.cos(z);w.x=I*Y,w.y=-y*i+m,w.z=I*W,u.push(w.x,w.y,w.z),v.set(Y,E,W).normalize(),f.push(v.x,v.y,v.z),d.push(O,1-y),_.push(g++)}x.push(_)}for(let C=0;C<s;C++)for(let _=0;_<r;_++){let y=x[_][C],I=x[_+1][C],D=x[_+1][C+1],O=x[_][C+1];(t>0||_!==0)&&(h.push(y,I,O),A+=3),(e>0||_!==r-1)&&(h.push(I,D,O),A+=3)}c.addGroup(p,A,0),p+=A}function M(v){let w=g,A=new ie,E=new N,C=0,_=v===!0?t:e,y=v===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;let I=g;for(let D=0;D<=s;D++){let z=D/s*l+a,Y=Math.cos(z),W=Math.sin(z);E.x=_*W,E.y=m*y,E.z=_*Y,u.push(E.x,E.y,E.z),f.push(0,y,0),A.x=Y*.5+.5,A.y=W*.5*y+.5,d.push(A.x,A.y),g++}for(let D=0;D<s;D++){let O=w+D,z=I+D;v===!0?h.push(z,z+1,O):h.push(z+1,z,O),C+=3}c.addGroup(p,C,v===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Qr=class n extends Ve{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let M=new N,v=new N,w=new N;for(let A=0;A<e.length;A+=3)d(e[A+0],M),d(e[A+1],v),d(e[A+2],w),l(M,v,w,S)}function l(S,M,v,w){let A=w+1,E=[];for(let C=0;C<=A;C++){E[C]=[];let _=S.clone().lerp(v,C/A),y=M.clone().lerp(v,C/A),I=A-C;for(let D=0;D<=I;D++)D===0&&C===A?E[C][D]=_:E[C][D]=_.clone().lerp(y,D/I)}for(let C=0;C<A;C++)for(let _=0;_<2*(A-C)-1;_++){let y=Math.floor(_/2);_%2===0?(f(E[C][y+1]),f(E[C+1][y]),f(E[C][y])):(f(E[C][y+1]),f(E[C+1][y+1]),f(E[C+1][y]))}}function c(S){let M=new N;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(S),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let S=new N;for(let M=0;M<r.length;M+=3){S.x=r[M+0],S.y=r[M+1],S.z=r[M+2];let v=m(S)/2/Math.PI+.5,w=p(S)/Math.PI+.5;o.push(v,1-w)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){let M=o[S+0],v=o[S+2],w=o[S+4],A=Math.max(M,v,w),E=Math.min(M,v,w);A>.9&&E<.1&&(M<.2&&(o[S+0]+=1),v<.2&&(o[S+2]+=1),w<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,M){let v=S*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){let S=new N,M=new N,v=new N,w=new N,A=new ie,E=new ie,C=new ie;for(let _=0,y=0;_<r.length;_+=9,y+=6){S.set(r[_+0],r[_+1],r[_+2]),M.set(r[_+3],r[_+4],r[_+5]),v.set(r[_+6],r[_+7],r[_+8]),A.set(o[y+0],o[y+1]),E.set(o[y+2],o[y+3]),C.set(o[y+4],o[y+5]),w.copy(S).add(M).add(v).divideScalar(3);let I=m(w);x(A,y+0,S,I),x(E,y+2,M,I),x(C,y+4,v,I)}}function x(S,M,v,w){w<0&&S.x===1&&(o[M]=S.x-1),v.x===0&&v.z===0&&(o[M]=w/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},to=class n extends Qr{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var xa=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ie:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new N,s=[],r=[],o=[],a=new N,l=new Ae;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(te(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(te(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function fh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var na=new N,zc=new fh,kc=new fh,Vc=new fh,ws=class extends xa{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new N){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(na.subVectors(s[0],s[1]).add(s[0]),c=na);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(na.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=na),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),zc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),kc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),Vc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(zc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),kc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Vc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(zc.calc(l),kc.calc(l),Vc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var eo=class n extends Qr{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Xi=class n extends Ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let S=p*f-o;for(let M=0;M<c;M++){let v=M*u-r;g.push(v,-S,0),x.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let M=S+c*p,v=S+c*(p+1),w=S+1+c*(p+1),A=S+1+c*p;d.push(M,v,A),d.push(v,w,A)}this.setIndex(d),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ts=class n extends Ve{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,f=new N,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let S=[],M=p/i,v=0;p===0&&o===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let A=w/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(A+v,1-M),S.push(c++)}h.push(S)}for(let p=0;p<i;p++)for(let S=0;S<e;S++){let M=h[p][S+1],v=h[p][S],w=h[p+1][S],A=h[p+1][S+1];(p!==0||o>0)&&d.push(M,v,A),(p!==i-1||l<Math.PI)&&d.push(v,w,A)}this.setIndex(d),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var no=class n extends Ve{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new N,u=new N,f=new N;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,S=(s+1)*d+g;o.push(x,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var _a=class extends Gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},va=class extends Gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ia(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function sm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var As=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ya=class extends As{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hc,endingEnd:Hc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gc:r=t,a=2*e-i;break;case Wc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Gc:o=t,l=2*i-e;break;case Wc:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,S=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+S*o[c+w]+M*o[l+w]+v*o[u+w];return r}},Ma=class extends As{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ba=class extends As{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Tn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ia(e,this.TimeBufferType),this.values=ia(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ia(t.times,Array),values:ia(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ya(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case kr:e=this.InterpolantFactoryMethodDiscrete;break;case ca:e=this.InterpolantFactoryMethodLinear;break;case sa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return ca;case this.InterpolantFactoryMethodSmooth:return sa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&sm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===sa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=ca;var qi=class extends Tn{constructor(t,e,i){super(t,e,i)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=kr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends Tn{constructor(t,e,i,s){super(t,e,i,s)}};Sa.prototype.ValueTypeName="color";var wa=class extends Tn{constructor(t,e,i,s){super(t,e,i,s)}};wa.prototype.ValueTypeName="number";var Ta=class extends As{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)vi.slerpFlat(r,0,o,c-a,o,c,l);return r}},io=class extends Tn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ta(this.times,this.values,this.getValueSize(),t)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Tn{constructor(t,e,i){super(t,e,i)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=kr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends Tn{constructor(t,e,i,s){super(t,e,i,s)}};Aa.prototype.ValueTypeName="vector";var ra={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Ea=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Nf=new Ea,mr=class{constructor(t){this.manager=t!==void 0?t:Nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};mr.DEFAULT_MATERIAL_NAME="__DEFAULT";var rr=new WeakMap,Ca=class extends mr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ra.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=rr.get(o);u===void 0&&(u=[],rr.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=lr("img");function l(){h(),e&&e(this);let u=rr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}rr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),ra.remove(`image:${t}`);let f=rr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}rr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ra.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var so=class extends mr{constructor(t){super(t)}load(t,e,i,s){let r=new on,o=new Ca(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}};var Ra=class extends bs{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ia=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var dh="\\[\\]\\.:\\/",rm=new RegExp("["+dh+"]","g"),ph="[^"+dh+"]",om="[^"+dh.replace("\\.","")+"]",am=/((?:WC+[\/:])*)/.source.replace("WC",ph),lm=/(WCOD+)?/.source.replace("WCOD",om),cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),hm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),um=new RegExp("^"+am+lm+cm+hm+"$"),fm=["material","materials","bones","map"],Zc=class{constructor(t,e,i){let s=i||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ie=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rm,"")}static parseTrackName(t){let e=um.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);fm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Zc;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vv=new Float32Array(1);function mh(n,t,e,i){let s=dm(i);switch(e){case rh:return n*t;case Xa:return n*t/s.components*s.byteLength;case qa:return n*t/s.components*s.byteLength;case ah:return n*t*2/s.components*s.byteLength;case Ya:return n*t*2/s.components*s.byteLength;case oh:return n*t*3/s.components*s.byteLength;case Un:return n*t*4/s.components*s.byteLength;case Za:return n*t*4/s.components*s.byteLength;case ao:case lo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case co:case ho:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ja:case ja:return Math.max(n,16)*Math.max(t,8)/4;case $a:case Ka:return Math.max(n,8)*Math.max(t,8)/2;case Qa:case tl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case el:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case sl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case rl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ol:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case al:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ll:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case cl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case hl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ul:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case fl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case dl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case pl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ml:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case gl:case xl:case _l:return Math.ceil(n/4)*Math.ceil(t/4)*16;case vl:case yl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ml:case bl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dm(n){switch(n){case ni:case eh:return{byteLength:1,components:1};case gr:case nh:case xr:return{byteLength:2,components:1};case Ga:case Wa:return{byteLength:2,components:4};case $i:case Ha:case Zn:return{byteLength:4,components:1};case ih:case sh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function rd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Mm(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sm=`#ifdef USE_ALPHAHASH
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
#endif`,wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cm=`#ifdef USE_AOMAP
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
#endif`,Rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Im=`#ifdef USE_BATCHING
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
#endif`,Pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nm=`#ifdef USE_IRIDESCENCE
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xm=`#define PI 3.141592653589793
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
} // validated`,qm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ym=`vec3 transformedNormal = objectNormal;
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
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,t0=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c0=`#ifdef USE_GRADIENTMAP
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
}`,h0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d0=`uniform bool receiveShadow;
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
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v0=`PhysicalMaterial material;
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
#endif`,y0=`struct PhysicalMaterial {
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
}`,M0=`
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
#endif`,b0=`#if defined( RE_IndirectDiffuse )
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P0=`#if defined( USE_POINTS_UV )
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
#endif`,L0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,F0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`#ifdef USE_MORPHTARGETS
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
#endif`,z0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,k0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,W0=`#ifdef USE_NORMALMAP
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
#endif`,X0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,og=`float getShadowMask() {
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
}`,ag=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lg=`#ifdef USE_SKINNING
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
#endif`,cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mg=`#ifdef USE_TRANSMISSION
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
#endif`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bg=`uniform sampler2D t2D;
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`#include <common>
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
}`,Cg=`#if DEPTH_PACKING == 3200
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
}`,Rg=`#define DISTANCE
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
}`,Ig=`#define DISTANCE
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`uniform float scale;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Ng=`#include <common>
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
}`,Bg=`#define LAMBERT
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
}`,zg=`#define MATCAP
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
}`,kg=`#define MATCAP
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
}`,Vg=`#define NORMAL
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
}`,Hg=`#define NORMAL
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
}`,Gg=`#define PHONG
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
}`,Wg=`#define PHONG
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
}`,Xg=`#define STANDARD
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
}`,qg=`#define STANDARD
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
}`,Yg=`#define TOON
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
}`,Zg=`#define TOON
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
}`,$g=`uniform float size;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,jg=`uniform vec3 color;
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
}`,Qg=`uniform float rotation;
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
}`,t1=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:bm,alphahash_pars_fragment:Sm,alphamap_fragment:wm,alphamap_pars_fragment:Tm,alphatest_fragment:Am,alphatest_pars_fragment:Em,aomap_fragment:Cm,aomap_pars_fragment:Rm,batching_pars_vertex:Im,batching_vertex:Pm,begin_vertex:Lm,beginnormal_vertex:Dm,bsdfs:Um,iridescence_fragment:Nm,bumpmap_pars_fragment:Fm,clipping_planes_fragment:Bm,clipping_planes_pars_fragment:Om,clipping_planes_pars_vertex:zm,clipping_planes_vertex:km,color_fragment:Vm,color_pars_fragment:Hm,color_pars_vertex:Gm,color_vertex:Wm,common:Xm,cube_uv_reflection_fragment:qm,defaultnormal_vertex:Ym,displacementmap_pars_vertex:Zm,displacementmap_vertex:$m,emissivemap_fragment:Jm,emissivemap_pars_fragment:Km,colorspace_fragment:jm,colorspace_pars_fragment:Qm,envmap_fragment:t0,envmap_common_pars_fragment:e0,envmap_pars_fragment:n0,envmap_pars_vertex:i0,envmap_physical_pars_fragment:p0,envmap_vertex:s0,fog_vertex:r0,fog_pars_vertex:o0,fog_fragment:a0,fog_pars_fragment:l0,gradientmap_pars_fragment:c0,lightmap_pars_fragment:h0,lights_lambert_fragment:u0,lights_lambert_pars_fragment:f0,lights_pars_begin:d0,lights_toon_fragment:m0,lights_toon_pars_fragment:g0,lights_phong_fragment:x0,lights_phong_pars_fragment:_0,lights_physical_fragment:v0,lights_physical_pars_fragment:y0,lights_fragment_begin:M0,lights_fragment_maps:b0,lights_fragment_end:S0,logdepthbuf_fragment:w0,logdepthbuf_pars_fragment:T0,logdepthbuf_pars_vertex:A0,logdepthbuf_vertex:E0,map_fragment:C0,map_pars_fragment:R0,map_particle_fragment:I0,map_particle_pars_fragment:P0,metalnessmap_fragment:L0,metalnessmap_pars_fragment:D0,morphinstance_vertex:U0,morphcolor_vertex:N0,morphnormal_vertex:F0,morphtarget_pars_vertex:B0,morphtarget_vertex:O0,normal_fragment_begin:z0,normal_fragment_maps:k0,normal_pars_fragment:V0,normal_pars_vertex:H0,normal_vertex:G0,normalmap_pars_fragment:W0,clearcoat_normal_fragment_begin:X0,clearcoat_normal_fragment_maps:q0,clearcoat_pars_fragment:Y0,iridescence_pars_fragment:Z0,opaque_fragment:$0,packing:J0,premultiplied_alpha_fragment:K0,project_vertex:j0,dithering_fragment:Q0,dithering_pars_fragment:tg,roughnessmap_fragment:eg,roughnessmap_pars_fragment:ng,shadowmap_pars_fragment:ig,shadowmap_pars_vertex:sg,shadowmap_vertex:rg,shadowmask_pars_fragment:og,skinbase_vertex:ag,skinning_pars_vertex:lg,skinning_vertex:cg,skinnormal_vertex:hg,specularmap_fragment:ug,specularmap_pars_fragment:fg,tonemapping_fragment:dg,tonemapping_pars_fragment:pg,transmission_fragment:mg,transmission_pars_fragment:gg,uv_pars_fragment:xg,uv_pars_vertex:_g,uv_vertex:vg,worldpos_vertex:yg,background_vert:Mg,background_frag:bg,backgroundCube_vert:Sg,backgroundCube_frag:wg,cube_vert:Tg,cube_frag:Ag,depth_vert:Eg,depth_frag:Cg,distanceRGBA_vert:Rg,distanceRGBA_frag:Ig,equirect_vert:Pg,equirect_frag:Lg,linedashed_vert:Dg,linedashed_frag:Ug,meshbasic_vert:Ng,meshbasic_frag:Fg,meshlambert_vert:Bg,meshlambert_frag:Og,meshmatcap_vert:zg,meshmatcap_frag:kg,meshnormal_vert:Vg,meshnormal_frag:Hg,meshphong_vert:Gg,meshphong_frag:Wg,meshphysical_vert:Xg,meshphysical_frag:qg,meshtoon_vert:Yg,meshtoon_frag:Zg,points_vert:$g,points_frag:Jg,shadow_vert:Kg,shadow_frag:jg,sprite_vert:Qg,sprite_frag:t1},dt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},ii={basic:{uniforms:sn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:sn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new ue(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:sn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:sn([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:sn([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new ue(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:sn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:sn([dt.points,dt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:sn([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:sn([dt.common,dt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:sn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:sn([dt.sprite,dt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:sn([dt.common,dt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:sn([dt.lights,dt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};ii.physical={uniforms:sn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var wl={r:0,b:0,g:0},Ps=new ti,e1=new Ae;function n1(n,t,e,i,s,r,o){let a=new ue(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function x(M){let v=!1,w=g(M);w===null?p(a,l):w&&w.isColor&&(p(w,1),v=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,v){let w=g(v);w&&(w.isCubeTexture||w.mapping===ro)?(h===void 0&&(h=new en(new yi(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:Is(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ps.copy(v.backgroundRotation),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(e1.makeRotationFromEuler(Ps)),h.material.toneMapped=ce.getTransfer(w.colorSpace)!==ge,(u!==w||f!==w.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new en(new Xi(2,2),new nn({name:"BackgroundMaterial",uniforms:Is(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ce.getTransfer(w.colorSpace)!==ge,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,d=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(wl,uh(n)),i.buffers.color.setClear(wl.r,wl.g,wl.b,v,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:x,addToRenderList:m,dispose:S}}function i1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(y,I,D,O,z){let Y=!1,W=u(O,D,I);r!==W&&(r=W,c(r.object)),Y=d(y,O,D,z),Y&&g(y,O,D,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,v(y,I,D,O),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,I,D){let O=D.wireframe===!0,z=i[y.id];z===void 0&&(z={},i[y.id]=z);let Y=z[I.id];Y===void 0&&(Y={},z[I.id]=Y);let W=Y[O];return W===void 0&&(W=f(l()),Y[O]=W),W}function f(y){let I=[],D=[],O=[];for(let z=0;z<e;z++)I[z]=0,D[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:O,object:y,attributes:{},index:null}}function d(y,I,D,O){let z=r.attributes,Y=I.attributes,W=0,K=D.getAttributes();for(let G in K)if(K[G].location>=0){let ht=z[G],bt=Y[G];if(bt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(bt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(bt=y.instanceColor)),ht===void 0||ht.attribute!==bt||bt&&ht.data!==bt.data)return!0;W++}return r.attributesNum!==W||r.index!==O}function g(y,I,D,O){let z={},Y=I.attributes,W=0,K=D.getAttributes();for(let G in K)if(K[G].location>=0){let ht=Y[G];ht===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(ht=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(ht=y.instanceColor));let bt={};bt.attribute=ht,ht&&ht.data&&(bt.data=ht.data),z[G]=bt,W++}r.attributes=z,r.attributesNum=W,r.index=O}function x(){let y=r.newAttributes;for(let I=0,D=y.length;I<D;I++)y[I]=0}function m(y){p(y,0)}function p(y,I){let D=r.newAttributes,O=r.enabledAttributes,z=r.attributeDivisors;D[y]=1,O[y]===0&&(n.enableVertexAttribArray(y),O[y]=1),z[y]!==I&&(n.vertexAttribDivisor(y,I),z[y]=I)}function S(){let y=r.newAttributes,I=r.enabledAttributes;for(let D=0,O=I.length;D<O;D++)I[D]!==y[D]&&(n.disableVertexAttribArray(D),I[D]=0)}function M(y,I,D,O,z,Y,W){W===!0?n.vertexAttribIPointer(y,I,D,z,Y):n.vertexAttribPointer(y,I,D,O,z,Y)}function v(y,I,D,O){x();let z=O.attributes,Y=D.getAttributes(),W=I.defaultAttributeValues;for(let K in Y){let G=Y[K];if(G.location>=0){let it=z[K];if(it===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(it=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(it=y.instanceColor)),it!==void 0){let ht=it.normalized,bt=it.itemSize,Xt=t.get(it);if(Xt===void 0)continue;let le=Xt.buffer,fe=Xt.type,et=Xt.bytesPerElement,V=fe===n.INT||fe===n.UNSIGNED_INT||it.gpuType===Ha;if(it.isInterleavedBufferAttribute){let H=it.data,Q=H.stride,nt=it.offset;if(H.isInstancedInterleavedBuffer){for(let at=0;at<G.locationSize;at++)p(G.location+at,H.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let at=0;at<G.locationSize;at++)m(G.location+at);n.bindBuffer(n.ARRAY_BUFFER,le);for(let at=0;at<G.locationSize;at++)M(G.location+at,bt/G.locationSize,fe,ht,Q*et,(nt+bt/G.locationSize*at)*et,V)}else{if(it.isInstancedBufferAttribute){for(let H=0;H<G.locationSize;H++)p(G.location+H,it.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let H=0;H<G.locationSize;H++)m(G.location+H);n.bindBuffer(n.ARRAY_BUFFER,le);for(let H=0;H<G.locationSize;H++)M(G.location+H,bt/G.locationSize,fe,ht,bt*et,bt/G.locationSize*H*et,V)}}else if(W!==void 0){let ht=W[K];if(ht!==void 0)switch(ht.length){case 2:n.vertexAttrib2fv(G.location,ht);break;case 3:n.vertexAttrib3fv(G.location,ht);break;case 4:n.vertexAttrib4fv(G.location,ht);break;default:n.vertexAttrib1fv(G.location,ht)}}}}S()}function w(){C();for(let y in i){let I=i[y];for(let D in I){let O=I[D];for(let z in O)h(O[z].object),delete O[z];delete I[D]}delete i[y]}}function A(y){if(i[y.id]===void 0)return;let I=i[y.id];for(let D in I){let O=I[D];for(let z in O)h(O[z].object),delete O[z];delete I[D]}delete i[y.id]}function E(y){for(let I in i){let D=i[I];if(D[y.id]===void 0)continue;let O=D[y.id];for(let z in O)h(O[z].object),delete O[z];delete D[y.id]}}function C(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:_,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function s1(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function r1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Un&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let C=E===xr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==ni&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Zn&&!C)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:w,maxSamples:A}}function o1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Qn,a=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let S=r?0:i,M=S*4,v=p.clippingState||null;l.value=v,v=h(g,f,M,d);for(let w=0;w!==M;++w)v[w]=e[w];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=d;M!==x;++M,v+=4)o.copy(u[M]).applyMatrix4(S,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function a1(n){let t=new WeakMap;function e(o,a){return a===Oa?o.mapping=Cs:a===za&&(o.mapping=Rs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Oa||a===za)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ma(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Mr=4,Ff=[.125,.215,.35,.446,.526,.582],Us=20,gh=new Ra,Bf=new ue,xh=null,_h=0,vh=0,yh=!1,Ds=(1+Math.sqrt(5))/2,yr=1/Ds,Of=[new N(-Ds,yr,0),new N(Ds,yr,0),new N(-yr,0,Ds),new N(yr,0,Ds),new N(0,Ds,-yr),new N(0,Ds,yr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],l1=new N,El=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=l1}=r;xh=this._renderer.getRenderTarget(),_h=this._renderer.getActiveCubeFace(),vh=this._renderer.getActiveMipmapLevel(),yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xh,_h,vh),this._renderer.xr.enabled=yh,t.scissorTest=!1,Tl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cs||t.mapping===Rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xh=this._renderer.getRenderTarget(),_h=this._renderer.getActiveCubeFace(),vh=this._renderer.getActiveMipmapLevel(),yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:xr,format:Un,colorSpace:Ms,depthBuffer:!1},s=zf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=c1(r)),this._blurMaterial=h1(r,t,e)}return s}_compileMaterial(t){let e=new en(this._lodPlanes[0],t);this._renderer.compile(e,gh)}_sceneToCubeUV(t,e,i,s,r){let l=new Qe(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Bf),u.toneMapping=Si,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new qr({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),m=new en(new yi,x),p=!1,S=t.background;S?S.isColor&&(x.color.copy(S),t.background=null,p=!0):(x.color.copy(Bf),p=!0);for(let M=0;M<6;M++){let v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));let w=this._cubeSize;Tl(s,v*w,M>2?w:0,w,w),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=S}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Cs||t.mapping===Rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new en(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Tl(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,gh)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Of[(s-r-1)%Of.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new en(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Us-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Us;m>Us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Us}`);let p=[],S=0;for(let E=0;E<Us;++E){let C=E/x,_=Math.exp(-C*C/2);p.push(_),E===0?S+=_:E<m&&(S+=2*_)}for(let E=0;E<p.length;E++)p[E]=p[E]/S;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;let v=this._sizeLods[s],w=3*v*(s>M-Mr?s-M+Mr:0),A=4*(this._cubeSize-v);Tl(e,w,A,3*v,2*v),l.setRenderTarget(e),l.render(u,gh)}};function c1(n){let t=[],e=[],i=[],s=n,r=n-Mr+1+Ff.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Mr?l=Ff[o-n+Mr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,S=new Float32Array(x*g*d),M=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let A=0;A<d;A++){let E=A%3*2/3-1,C=A>2?0:-1,_=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];S.set(_,x*g*A),M.set(f,m*g*A);let y=[A,A,A,A,A,A];v.set(y,p*g*A)}let w=new Ve;w.setAttribute("position",new ke(S,x)),w.setAttribute("uv",new ke(M,m)),w.setAttribute("faceIndex",new ke(v,p)),t.push(w),s>Mr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function zf(n,t,e){let i=new wn(n,t,e);return i.texture.mapping=ro,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Tl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function h1(n,t,e){let i=new Float32Array(Us),s=new N(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:Us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ih(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function kf(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ih(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Vf(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Ih(){return`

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
	`}function u1(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Oa||l===za,h=l===Cs||l===Rs;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new El(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new El(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function f1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&cr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function d1(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let S=d.array;x=d.version;for(let M=0,v=S.length;M<v;M+=3){let w=S[M+0],A=S[M+1],E=S[M+2];f.push(w,A,A,E,E,w)}}else if(g!==void 0){let S=g.array;x=g.version;for(let M=0,v=S.length/3-1;M<v;M+=3){let w=M+0,A=M+1,E=M+2;f.push(w,A,A,E,E,w)}}else return;let m=new(hh(f)?Zr:Yr)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function p1(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let p=0;for(let S=0;S<g;S++)p+=d[S]*x[S];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function m1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function g1(n,t,e){let i=new WeakMap,s=new Se;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let _=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let v=a.attributes.position.count*M,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let A=new Float32Array(v*w*4*u),E=new Gr(A,v,w,u);E.type=Zn,E.needsUpdate=!0;let C=M*4;for(let y=0;y<u;y++){let I=m[y],D=p[y],O=S[y],z=v*w*4*y;for(let Y=0;Y<I.count;Y++){let W=Y*C;d===!0&&(s.fromBufferAttribute(I,Y),A[z+W+0]=s.x,A[z+W+1]=s.y,A[z+W+2]=s.z,A[z+W+3]=0),g===!0&&(s.fromBufferAttribute(D,Y),A[z+W+4]=s.x,A[z+W+5]=s.y,A[z+W+6]=s.z,A[z+W+7]=0),x===!0&&(s.fromBufferAttribute(O,Y),A[z+W+8]=s.x,A[z+W+9]=s.y,A[z+W+10]=s.z,A[z+W+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new ie(v,w)},i.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function x1(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var od=new on,Hf=new Kr(1,1),ad=new Gr,ld=new da,cd=new $r,Gf=[],Wf=[],Xf=new Float32Array(16),qf=new Float32Array(9),Yf=new Float32Array(4);function Sr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Gf[s];if(r===void 0&&(r=new Float32Array(s),Gf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Xe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Rl(n,t){let e=Wf[t];e===void 0&&(e=new Int32Array(t),Wf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function _1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function v1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2fv(this.addr,t),qe(e,t)}}function y1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;n.uniform3fv(this.addr,t),qe(e,t)}}function M1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4fv(this.addr,t),qe(e,t)}}function b1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;Yf.set(i),n.uniformMatrix2fv(this.addr,!1,Yf),qe(e,i)}}function S1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;qf.set(i),n.uniformMatrix3fv(this.addr,!1,qf),qe(e,i)}}function w1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;Xf.set(i),n.uniformMatrix4fv(this.addr,!1,Xf),qe(e,i)}}function T1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function A1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2iv(this.addr,t),qe(e,t)}}function E1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3iv(this.addr,t),qe(e,t)}}function C1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4iv(this.addr,t),qe(e,t)}}function R1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function I1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2uiv(this.addr,t),qe(e,t)}}function P1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3uiv(this.addr,t),qe(e,t)}}function L1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4uiv(this.addr,t),qe(e,t)}}function D1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Hf.compareFunction=lh,r=Hf):r=od,e.setTexture2D(t||r,s)}function U1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ld,s)}function N1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||cd,s)}function F1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ad,s)}function B1(n){switch(n){case 5126:return _1;case 35664:return v1;case 35665:return y1;case 35666:return M1;case 35674:return b1;case 35675:return S1;case 35676:return w1;case 5124:case 35670:return T1;case 35667:case 35671:return A1;case 35668:case 35672:return E1;case 35669:case 35673:return C1;case 5125:return R1;case 36294:return I1;case 36295:return P1;case 36296:return L1;case 35678:case 36198:case 36298:case 36306:case 35682:return D1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return N1;case 36289:case 36303:case 36311:case 36292:return F1}}function O1(n,t){n.uniform1fv(this.addr,t)}function z1(n,t){let e=Sr(t,this.size,2);n.uniform2fv(this.addr,e)}function k1(n,t){let e=Sr(t,this.size,3);n.uniform3fv(this.addr,e)}function V1(n,t){let e=Sr(t,this.size,4);n.uniform4fv(this.addr,e)}function H1(n,t){let e=Sr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function G1(n,t){let e=Sr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function W1(n,t){let e=Sr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function X1(n,t){n.uniform1iv(this.addr,t)}function q1(n,t){n.uniform2iv(this.addr,t)}function Y1(n,t){n.uniform3iv(this.addr,t)}function Z1(n,t){n.uniform4iv(this.addr,t)}function $1(n,t){n.uniform1uiv(this.addr,t)}function J1(n,t){n.uniform2uiv(this.addr,t)}function K1(n,t){n.uniform3uiv(this.addr,t)}function j1(n,t){n.uniform4uiv(this.addr,t)}function Q1(n,t,e){let i=this.cache,s=t.length,r=Rl(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||od,r[o])}function tx(n,t,e){let i=this.cache,s=t.length,r=Rl(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ld,r[o])}function ex(n,t,e){let i=this.cache,s=t.length,r=Rl(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||cd,r[o])}function nx(n,t,e){let i=this.cache,s=t.length,r=Rl(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ad,r[o])}function ix(n){switch(n){case 5126:return O1;case 35664:return z1;case 35665:return k1;case 35666:return V1;case 35674:return H1;case 35675:return G1;case 35676:return W1;case 5124:case 35670:return X1;case 35667:case 35671:return q1;case 35668:case 35672:return Y1;case 35669:case 35673:return Z1;case 5125:return $1;case 36294:return J1;case 36295:return K1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return Q1;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return nx}}var bh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=B1(e.type)}},Sh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ix(e.type)}},wh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Mh=/(\w+)(\])?(\[|\.)?/g;function Zf(n,t){n.seq.push(t),n.map[t.id]=t}function sx(n,t,e){let i=n.name,s=i.length;for(Mh.lastIndex=0;;){let r=Mh.exec(i),o=Mh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Zf(e,c===void 0?new bh(a,n,t):new Sh(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new wh(a),Zf(e,u)),e=u}}}var br=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);sx(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function $f(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var rx=37297,ox=0;function ax(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Jf=new $t;function lx(n){ce._getMatrix(Jf,ce.workingColorSpace,n);let t=`mat3( ${Jf.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(n)){case Vr:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Kf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ax(n.getShaderSource(t),a)}else return r}function cx(n,t){let e=lx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function hx(n,t){let e;switch(t){case ff:e="Linear";break;case df:e="Reinhard";break;case pf:e="Cineon";break;case mf:e="ACESFilmic";break;case xf:e="AgX";break;case _f:e="Neutral";break;case gf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Al=new N;function ux(){ce.getLuminanceCoefficients(Al);let n=Al.x.toFixed(4),t=Al.y.toFixed(4),e=Al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function dx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function px(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function fo(n){return n!==""}function jf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Th(n){return n.replace(mx,xx)}var gx=new Map;function xx(n,t){let e=Qt[t];if(e===void 0){let i=gx.get(t);if(i!==void 0)e=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Th(e)}var _x=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function td(n){return n.replace(_x,vx)}function vx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ed(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function yx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Jc?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Wu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function Mx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Cs:case Rs:t="ENVMAP_TYPE_CUBE";break;case ro:t="ENVMAP_TYPE_CUBE_UV";break}return t}function bx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Rs&&(t="ENVMAP_MODE_REFRACTION"),t}function Sx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Qc:t="ENVMAP_BLENDING_MULTIPLY";break;case hf:t="ENVMAP_BLENDING_MIX";break;case uf:t="ENVMAP_BLENDING_ADD";break}return t}function wx(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Tx(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=yx(e),c=Mx(e),h=bx(e),u=Sx(e),f=wx(e),d=fx(e),g=dx(r),x=s.createProgram(),m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fo).join(`
`),p.length>0&&(p+=`
`)):(m=[ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),p=[ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Si?hx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,cx("linearToOutputTexel",e.outputColorSpace),ux(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fo).join(`
`)),o=Th(o),o=jf(o,e),o=Qf(o,e),a=Th(a),a=jf(a,e),a=Qf(a,e),o=td(o),a=td(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=S+m+o,v=S+p+a,w=$f(s,s.VERTEX_SHADER,M),A=$f(s,s.FRAGMENT_SHADER,v);s.attachShader(x,w),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(I){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(w)||"",z=s.getShaderInfoLog(A)||"",Y=D.trim(),W=O.trim(),K=z.trim(),G=!0,it=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,w,A);else{let ht=Kf(s,w,"vertex"),bt=Kf(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Y+`
`+ht+`
`+bt)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(W===""||K==="")&&(it=!1);it&&(I.diagnostics={runnable:G,programLog:Y,vertexShader:{log:W,prefix:m},fragmentShader:{log:K,prefix:p}})}s.deleteShader(w),s.deleteShader(A),C=new br(s,x),_=px(s,x)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let _;this.getAttributes=function(){return _===void 0&&E(this),_};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,rx)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ox++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=A,this}var Ax=0,Ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Eh(t),e.set(t,i)),i}},Eh=class{constructor(t){this.id=Ax++,this.code=t,this.usedTimes=0}};function Ex(n,t,e,i,s,r,o){let a=new Xr,l=new Ah,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,y,I,D,O){let z=D.fog,Y=O.geometry,W=_.isMeshStandardMaterial?D.environment:null,K=(_.isMeshStandardMaterial?e:t).get(_.envMap||W),G=K&&K.mapping===ro?K.image.height:null,it=g[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let ht=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,bt=ht!==void 0?ht.length:0,Xt=0;Y.morphAttributes.position!==void 0&&(Xt=1),Y.morphAttributes.normal!==void 0&&(Xt=2),Y.morphAttributes.color!==void 0&&(Xt=3);let le,fe,et,V;if(it){let pe=ii[it];le=pe.vertexShader,fe=pe.fragmentShader}else le=_.vertexShader,fe=_.fragmentShader,l.update(_),et=l.getVertexShaderID(_),V=l.getFragmentShaderID(_);let H=n.getRenderTarget(),Q=n.state.buffers.depth.getReversed(),nt=O.isInstancedMesh===!0,at=O.isBatchedMesh===!0,Mt=!!_.map,Kt=!!_.matcap,P=!!K,qt=!!_.aoMap,Ct=!!_.lightMap,yt=!!_.bumpMap,mt=!!_.normalMap,ae=!!_.displacementMap,xt=!!_.emissiveMap,Ot=!!_.metalnessMap,Pe=!!_.roughnessMap,Ce=_.anisotropy>0,R=_.clearcoat>0,b=_.dispersion>0,k=_.iridescence>0,Z=_.sheen>0,tt=_.transmission>0,$=Ce&&!!_.anisotropyMap,Rt=R&&!!_.clearcoatMap,ut=R&&!!_.clearcoatNormalMap,Lt=R&&!!_.clearcoatRoughnessMap,Ut=k&&!!_.iridescenceMap,lt=k&&!!_.iridescenceThicknessMap,vt=Z&&!!_.sheenColorMap,Ht=Z&&!!_.sheenRoughnessMap,Nt=!!_.specularMap,gt=!!_.specularColorMap,Jt=!!_.specularIntensityMap,U=tt&&!!_.transmissionMap,ct=tt&&!!_.thicknessMap,ft=!!_.gradientMap,wt=!!_.alphaMap,st=_.alphaTest>0,j=!!_.alphaHash,At=!!_.extensions,Zt=Si;_.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Zt=n.toneMapping);let Te={shaderID:it,shaderType:_.type,shaderName:_.name,vertexShader:le,fragmentShader:fe,defines:_.defines,customVertexShaderID:et,customFragmentShaderID:V,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:at,batchingColor:at&&O._colorsTexture!==null,instancing:nt,instancingColor:nt&&O.instanceColor!==null,instancingMorph:nt&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:H===null?n.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Ms,alphaToCoverage:!!_.alphaToCoverage,map:Mt,matcap:Kt,envMap:P,envMapMode:P&&K.mapping,envMapCubeUVHeight:G,aoMap:qt,lightMap:Ct,bumpMap:yt,normalMap:mt,displacementMap:f&&ae,emissiveMap:xt,normalMapObjectSpace:mt&&_.normalMapType===Sf,normalMapTangentSpace:mt&&_.normalMapType===bf,metalnessMap:Ot,roughnessMap:Pe,anisotropy:Ce,anisotropyMap:$,clearcoat:R,clearcoatMap:Rt,clearcoatNormalMap:ut,clearcoatRoughnessMap:Lt,dispersion:b,iridescence:k,iridescenceMap:Ut,iridescenceThicknessMap:lt,sheen:Z,sheenColorMap:vt,sheenRoughnessMap:Ht,specularMap:Nt,specularColorMap:gt,specularIntensityMap:Jt,transmission:tt,transmissionMap:U,thicknessMap:ct,gradientMap:ft,opaque:_.transparent===!1&&_.blending===vs&&_.alphaToCoverage===!1,alphaMap:wt,alphaTest:st,alphaHash:j,combine:_.combine,mapUv:Mt&&x(_.map.channel),aoMapUv:qt&&x(_.aoMap.channel),lightMapUv:Ct&&x(_.lightMap.channel),bumpMapUv:yt&&x(_.bumpMap.channel),normalMapUv:mt&&x(_.normalMap.channel),displacementMapUv:ae&&x(_.displacementMap.channel),emissiveMapUv:xt&&x(_.emissiveMap.channel),metalnessMapUv:Ot&&x(_.metalnessMap.channel),roughnessMapUv:Pe&&x(_.roughnessMap.channel),anisotropyMapUv:$&&x(_.anisotropyMap.channel),clearcoatMapUv:Rt&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:ut&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&x(_.sheenRoughnessMap.channel),specularMapUv:Nt&&x(_.specularMap.channel),specularColorMapUv:gt&&x(_.specularColorMap.channel),specularIntensityMapUv:Jt&&x(_.specularIntensityMap.channel),transmissionMapUv:U&&x(_.transmissionMap.channel),thicknessMapUv:ct&&x(_.thicknessMap.channel),alphaMapUv:wt&&x(_.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(mt||Ce),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Y.attributes.uv&&(Mt||wt),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Q,skinning:O.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Xt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Zt,decodeVideoTexture:Mt&&_.map.isVideoTexture===!0&&ce.getTransfer(_.map.colorSpace)===ge,decodeVideoTextureEmissive:xt&&_.emissiveMap.isVideoTexture===!0&&ce.getTransfer(_.emissiveMap.colorSpace)===ge,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===pn,flipSided:_.side===an,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:At&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&_.extensions.multiDraw===!0||at)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function p(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)y.push(I),y.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(S(y,_),M(y,_),y.push(n.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function S(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function M(_,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),_.push(a.mask)}function v(_){let y=g[_.type],I;if(y){let D=ii[y];I=Uf.clone(D.uniforms)}else I=_.uniforms;return I}function w(_,y){let I;for(let D=0,O=h.length;D<O;D++){let z=h[D];if(z.cacheKey===y){I=z,++I.usedTimes;break}}return I===void 0&&(I=new Tx(n,y,_,r),h.push(I)),I}function A(_){if(--_.usedTimes===0){let y=h.indexOf(_);h[y]=h[h.length-1],h.pop(),_.destroy()}}function E(_){l.remove(_)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:w,releaseProgram:A,releaseShaderCache:E,programs:h,dispose:C}}function Cx(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Rx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function nd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function id(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,g,x,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Rx),i.length>1&&i.sort(f||nd),s.length>1&&s.sort(f||nd)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Ix(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new id,n.set(i,[o])):s>=r.length?(o=new id,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Px(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new ue};break;case"SpotLight":e={position:new N,direction:new N,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function Lx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Dx=0;function Ux(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Nx(n){let t=new Px,e=Lx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let s=new N,r=new Ae,o=new Ae;function a(c){let h=0,u=0,f=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,S=0,M=0,v=0,w=0,A=0,E=0;c.sort(Ux);for(let _=0,y=c.length;_<y;_++){let I=c[_],D=I.color,O=I.intensity,z=I.distance,Y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=D.r*O,u+=D.g*O,f+=D.b*O;else if(I.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(I.sh.coefficients[W],O);E++}else if(I.isDirectionalLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,G=e.get(I);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,i.directionalShadow[d]=G,i.directionalShadowMap[d]=Y,i.directionalShadowMatrix[d]=I.shadow.matrix,S++}i.directional[d]=W,d++}else if(I.isSpotLight){let W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(D).multiplyScalar(O),W.distance=z,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,i.spot[x]=W;let K=I.shadow;if(I.map&&(i.spotLightMap[w]=I.map,w++,K.updateMatrices(I),I.castShadow&&A++),i.spotLightMatrix[x]=K.matrix,I.castShadow){let G=e.get(I);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=Y,v++}x++}else if(I.isRectAreaLight){let W=t.get(I);W.color.copy(D).multiplyScalar(O),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=W,m++}else if(I.isPointLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let K=I.shadow,G=e.get(I);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,G.shadowCameraNear=K.camera.near,G.shadowCameraFar=K.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=I.shadow.matrix,M++}i.point[g]=W,g++}else if(I.isHemisphereLight){let W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(O),W.groundColor.copy(I.groundColor).multiplyScalar(O),i.hemi[p]=W,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=dt.LTC_FLOAT_1,i.rectAreaLTC2=dt.LTC_FLOAT_2):(i.rectAreaLTC1=dt.LTC_HALF_1,i.rectAreaLTC2=dt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let C=i.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==S||C.numPointShadows!==M||C.numSpotShadows!==v||C.numSpotMaps!==w||C.numLightProbes!==E)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+w-A,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=E,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=S,C.numPointShadows=M,C.numSpotShadows=v,C.numSpotMaps=w,C.numLightProbes=E,i.version=Dx++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let M=c[p];if(M.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(M.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function sd(n){let t=new Nx(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Fx(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new sd(n),t.set(s,[a])):r>=o.length?(a=new sd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Bx=`void main() {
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
}`;function zx(n,t,e){let i=new Ss,s=new ie,r=new ie,o=new Se,a=new _a({depthPacking:Mf}),l=new va,c={},h=e.maxTextureSize,u={[xi]:an,[an]:xi,[pn]:pn},f=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:Bx,fragmentShader:Ox}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ve;g.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new en(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jc;let p=this.type;this.render=function(A,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let _=n.getRenderTarget(),y=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),D=n.state;D.setBlending(bi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let O=p!==ei&&this.type===ei,z=p===ei&&this.type!==ei;for(let Y=0,W=A.length;Y<W;Y++){let K=A[Y],G=K.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let it=G.getFrameExtents();if(s.multiply(it),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,G.mapSize.y=r.y)),G.map===null||O===!0||z===!0){let bt=this.type!==ei?{minFilter:dn,magFilter:dn}:{};G.map!==null&&G.map.dispose(),G.map=new wn(s.x,s.y,bt),G.map.texture.name=K.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let ht=G.getViewportCount();for(let bt=0;bt<ht;bt++){let Xt=G.getViewport(bt);o.set(r.x*Xt.x,r.y*Xt.y,r.x*Xt.z,r.y*Xt.w),D.viewport(o),G.updateMatrices(K,bt),i=G.getFrustum(),v(E,C,G.camera,K,this.type)}G.isPointLightShadow!==!0&&this.type===ei&&S(G,C),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(_,y,I)};function S(A,E){let C=t.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new wn(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(E,null,C,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(E,null,C,d,x,null)}function M(A,E,C,_){let y=null,I=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)y=I;else if(y=C.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let D=y.uuid,O=E.uuid,z=c[D];z===void 0&&(z={},c[D]=z);let Y=z[O];Y===void 0&&(Y=y.clone(),z[O]=Y,E.addEventListener("dispose",w)),y=Y}if(y.visible=E.visible,y.wireframe=E.wireframe,_===ei?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:u[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let D=n.properties.get(y);D.light=C}return y}function v(A,E,C,_,y){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===ei)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);let O=t.update(A),z=A.material;if(Array.isArray(z)){let Y=O.groups;for(let W=0,K=Y.length;W<K;W++){let G=Y[W],it=z[G.materialIndex];if(it&&it.visible){let ht=M(A,it,_,y);A.onBeforeShadow(n,A,E,C,O,ht,G),n.renderBufferDirect(C,null,O,ht,A,G),A.onAfterShadow(n,A,E,C,O,ht,G)}}}else if(z.visible){let Y=M(A,z,_,y);A.onBeforeShadow(n,A,E,C,O,Y,null),n.renderBufferDirect(C,null,O,Y,A,null),A.onAfterShadow(n,A,E,C,O,Y,null)}}let D=A.children;for(let O=0,z=D.length;O<z;O++)v(D[O],E,C,_,y)}function w(A){A.target.removeEventListener("dispose",w);for(let C in c){let _=c[C],y=A.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}var kx={[Pa]:La,[Da]:Fa,[Ua]:Ba,[ys]:Na,[La]:Pa,[Fa]:Da,[Ba]:Ua,[Na]:ys};function Vx(n,t){function e(){let U=!1,ct=new Se,ft=null,wt=new Se(0,0,0,0);return{setMask:function(st){ft!==st&&!U&&(n.colorMask(st,st,st,st),ft=st)},setLocked:function(st){U=st},setClear:function(st,j,At,Zt,Te){Te===!0&&(st*=Zt,j*=Zt,At*=Zt),ct.set(st,j,At,Zt),wt.equals(ct)===!1&&(n.clearColor(st,j,At,Zt),wt.copy(ct))},reset:function(){U=!1,ft=null,wt.set(-1,0,0,0)}}}function i(){let U=!1,ct=!1,ft=null,wt=null,st=null;return{setReversed:function(j){if(ct!==j){let At=t.get("EXT_clip_control");j?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),ct=j;let Zt=st;st=null,this.setClear(Zt)}},getReversed:function(){return ct},setTest:function(j){j?H(n.DEPTH_TEST):Q(n.DEPTH_TEST)},setMask:function(j){ft!==j&&!U&&(n.depthMask(j),ft=j)},setFunc:function(j){if(ct&&(j=kx[j]),wt!==j){switch(j){case Pa:n.depthFunc(n.NEVER);break;case La:n.depthFunc(n.ALWAYS);break;case Da:n.depthFunc(n.LESS);break;case ys:n.depthFunc(n.LEQUAL);break;case Ua:n.depthFunc(n.EQUAL);break;case Na:n.depthFunc(n.GEQUAL);break;case Fa:n.depthFunc(n.GREATER);break;case Ba:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}wt=j}},setLocked:function(j){U=j},setClear:function(j){st!==j&&(ct&&(j=1-j),n.clearDepth(j),st=j)},reset:function(){U=!1,ft=null,wt=null,st=null,ct=!1}}}function s(){let U=!1,ct=null,ft=null,wt=null,st=null,j=null,At=null,Zt=null,Te=null;return{setTest:function(pe){U||(pe?H(n.STENCIL_TEST):Q(n.STENCIL_TEST))},setMask:function(pe){ct!==pe&&!U&&(n.stencilMask(pe),ct=pe)},setFunc:function(pe,hi,jn){(ft!==pe||wt!==hi||st!==jn)&&(n.stencilFunc(pe,hi,jn),ft=pe,wt=hi,st=jn)},setOp:function(pe,hi,jn){(j!==pe||At!==hi||Zt!==jn)&&(n.stencilOp(pe,hi,jn),j=pe,At=hi,Zt=jn)},setLocked:function(pe){U=pe},setClear:function(pe){Te!==pe&&(n.clearStencil(pe),Te=pe)},reset:function(){U=!1,ct=null,ft=null,wt=null,st=null,j=null,At=null,Zt=null,Te=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,S=null,M=null,v=null,w=null,A=null,E=new ue(0,0,0),C=0,_=!1,y=null,I=null,D=null,O=null,z=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,K=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=K>=1):G.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=K>=2);let it=null,ht={},bt=n.getParameter(n.SCISSOR_BOX),Xt=n.getParameter(n.VIEWPORT),le=new Se().fromArray(bt),fe=new Se().fromArray(Xt);function et(U,ct,ft,wt){let st=new Uint8Array(4),j=n.createTexture();n.bindTexture(U,j),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let At=0;At<ft;At++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ct,0,n.RGBA,1,1,wt,0,n.RGBA,n.UNSIGNED_BYTE,st):n.texImage2D(ct+At,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,st);return j}let V={};V[n.TEXTURE_2D]=et(n.TEXTURE_2D,n.TEXTURE_2D,1),V[n.TEXTURE_CUBE_MAP]=et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[n.TEXTURE_2D_ARRAY]=et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),V[n.TEXTURE_3D]=et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(n.DEPTH_TEST),o.setFunc(ys),yt(!1),mt($c),H(n.CULL_FACE),qt(bi);function H(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function Q(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function nt(U,ct){return u[U]!==ct?(n.bindFramebuffer(U,ct),u[U]=ct,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ct),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ct),!0):!1}function at(U,ct){let ft=d,wt=!1;if(U){ft=f.get(ct),ft===void 0&&(ft=[],f.set(ct,ft));let st=U.textures;if(ft.length!==st.length||ft[0]!==n.COLOR_ATTACHMENT0){for(let j=0,At=st.length;j<At;j++)ft[j]=n.COLOR_ATTACHMENT0+j;ft.length=st.length,wt=!0}}else ft[0]!==n.BACK&&(ft[0]=n.BACK,wt=!0);wt&&n.drawBuffers(ft)}function Mt(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let Kt={[Vi]:n.FUNC_ADD,[qu]:n.FUNC_SUBTRACT,[Yu]:n.FUNC_REVERSE_SUBTRACT};Kt[Zu]=n.MIN,Kt[$u]=n.MAX;let P={[Ju]:n.ZERO,[Ku]:n.ONE,[ju]:n.SRC_COLOR,[oa]:n.SRC_ALPHA,[rf]:n.SRC_ALPHA_SATURATE,[nf]:n.DST_COLOR,[tf]:n.DST_ALPHA,[Qu]:n.ONE_MINUS_SRC_COLOR,[aa]:n.ONE_MINUS_SRC_ALPHA,[sf]:n.ONE_MINUS_DST_COLOR,[ef]:n.ONE_MINUS_DST_ALPHA,[of]:n.CONSTANT_COLOR,[af]:n.ONE_MINUS_CONSTANT_COLOR,[lf]:n.CONSTANT_ALPHA,[cf]:n.ONE_MINUS_CONSTANT_ALPHA};function qt(U,ct,ft,wt,st,j,At,Zt,Te,pe){if(U===bi){x===!0&&(Q(n.BLEND),x=!1);return}if(x===!1&&(H(n.BLEND),x=!0),U!==Xu){if(U!==m||pe!==_){if((p!==Vi||v!==Vi)&&(n.blendEquation(n.FUNC_ADD),p=Vi,v=Vi),pe)switch(U){case vs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Es:n.blendFunc(n.ONE,n.ONE);break;case Kc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case vs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Kc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}S=null,M=null,w=null,A=null,E.set(0,0,0),C=0,m=U,_=pe}return}st=st||ct,j=j||ft,At=At||wt,(ct!==p||st!==v)&&(n.blendEquationSeparate(Kt[ct],Kt[st]),p=ct,v=st),(ft!==S||wt!==M||j!==w||At!==A)&&(n.blendFuncSeparate(P[ft],P[wt],P[j],P[At]),S=ft,M=wt,w=j,A=At),(Zt.equals(E)===!1||Te!==C)&&(n.blendColor(Zt.r,Zt.g,Zt.b,Te),E.copy(Zt),C=Te),m=U,_=!1}function Ct(U,ct){U.side===pn?Q(n.CULL_FACE):H(n.CULL_FACE);let ft=U.side===an;ct&&(ft=!ft),yt(ft),U.blending===vs&&U.transparent===!1?qt(bi):qt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let wt=U.stencilWrite;a.setTest(wt),wt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),xt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?H(n.SAMPLE_ALPHA_TO_COVERAGE):Q(n.SAMPLE_ALPHA_TO_COVERAGE)}function yt(U){y!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),y=U)}function mt(U){U!==Hu?(H(n.CULL_FACE),U!==I&&(U===$c?n.cullFace(n.BACK):U===Gu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Q(n.CULL_FACE),I=U}function ae(U){U!==D&&(W&&n.lineWidth(U),D=U)}function xt(U,ct,ft){U?(H(n.POLYGON_OFFSET_FILL),(O!==ct||z!==ft)&&(n.polygonOffset(ct,ft),O=ct,z=ft)):Q(n.POLYGON_OFFSET_FILL)}function Ot(U){U?H(n.SCISSOR_TEST):Q(n.SCISSOR_TEST)}function Pe(U){U===void 0&&(U=n.TEXTURE0+Y-1),it!==U&&(n.activeTexture(U),it=U)}function Ce(U,ct,ft){ft===void 0&&(it===null?ft=n.TEXTURE0+Y-1:ft=it);let wt=ht[ft];wt===void 0&&(wt={type:void 0,texture:void 0},ht[ft]=wt),(wt.type!==U||wt.texture!==ct)&&(it!==ft&&(n.activeTexture(ft),it=ft),n.bindTexture(U,ct||V[U]),wt.type=U,wt.texture=ct)}function R(){let U=ht[it];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Rt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ut(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function vt(U){le.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),le.copy(U))}function Ht(U){fe.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),fe.copy(U))}function Nt(U,ct){let ft=c.get(ct);ft===void 0&&(ft=new WeakMap,c.set(ct,ft));let wt=ft.get(U);wt===void 0&&(wt=n.getUniformBlockIndex(ct,U.name),ft.set(U,wt))}function gt(U,ct){let wt=c.get(ct).get(U);l.get(ct)!==wt&&(n.uniformBlockBinding(ct,wt,U.__bindingPointIndex),l.set(ct,wt))}function Jt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},it=null,ht={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,S=null,M=null,v=null,w=null,A=null,E=new ue(0,0,0),C=0,_=!1,y=null,I=null,D=null,O=null,z=null,le.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:H,disable:Q,bindFramebuffer:nt,drawBuffers:at,useProgram:Mt,setBlending:qt,setMaterial:Ct,setFlipSided:yt,setCullFace:mt,setLineWidth:ae,setPolygonOffset:xt,setScissorTest:Ot,activeTexture:Pe,bindTexture:Ce,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:k,texImage2D:Ut,texImage3D:lt,updateUBOMapping:Nt,uniformBlockBinding:gt,texStorage2D:ut,texStorage3D:Lt,texSubImage2D:Z,texSubImage3D:tt,compressedTexSubImage2D:$,compressedTexSubImage3D:Rt,scissor:vt,viewport:Ht,reset:Jt}}function Hx(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return d?new OffscreenCanvas(R,b):lr("canvas")}function x(R,b,k){let Z=1,tt=Ce(R);if((tt.width>k||tt.height>k)&&(Z=k/Math.max(tt.width,tt.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let $=Math.floor(Z*tt.width),Rt=Math.floor(Z*tt.height);u===void 0&&(u=g($,Rt));let ut=b?g($,Rt):u;return ut.width=$,ut.height=Rt,ut.getContext("2d").drawImage(R,0,0,$,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+$+"x"+Rt+")."),ut}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(R,b,k,Z,tt=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let $=b;if(b===n.RED&&(k===n.FLOAT&&($=n.R32F),k===n.HALF_FLOAT&&($=n.R16F),k===n.UNSIGNED_BYTE&&($=n.R8)),b===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.R8UI),k===n.UNSIGNED_SHORT&&($=n.R16UI),k===n.UNSIGNED_INT&&($=n.R32UI),k===n.BYTE&&($=n.R8I),k===n.SHORT&&($=n.R16I),k===n.INT&&($=n.R32I)),b===n.RG&&(k===n.FLOAT&&($=n.RG32F),k===n.HALF_FLOAT&&($=n.RG16F),k===n.UNSIGNED_BYTE&&($=n.RG8)),b===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RG8UI),k===n.UNSIGNED_SHORT&&($=n.RG16UI),k===n.UNSIGNED_INT&&($=n.RG32UI),k===n.BYTE&&($=n.RG8I),k===n.SHORT&&($=n.RG16I),k===n.INT&&($=n.RG32I)),b===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RGB8UI),k===n.UNSIGNED_SHORT&&($=n.RGB16UI),k===n.UNSIGNED_INT&&($=n.RGB32UI),k===n.BYTE&&($=n.RGB8I),k===n.SHORT&&($=n.RGB16I),k===n.INT&&($=n.RGB32I)),b===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RGBA8UI),k===n.UNSIGNED_SHORT&&($=n.RGBA16UI),k===n.UNSIGNED_INT&&($=n.RGBA32UI),k===n.BYTE&&($=n.RGBA8I),k===n.SHORT&&($=n.RGBA16I),k===n.INT&&($=n.RGBA32I)),b===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),b===n.RGBA){let Rt=tt?Vr:ce.getTransfer(Z);k===n.FLOAT&&($=n.RGBA32F),k===n.HALF_FLOAT&&($=n.RGBA16F),k===n.UNSIGNED_BYTE&&($=Rt===ge?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(R,b){let k;return R?b===null||b===$i||b===_r?k=n.DEPTH24_STENCIL8:b===Zn?k=n.DEPTH32F_STENCIL8:b===gr&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===$i||b===_r?k=n.DEPTH_COMPONENT24:b===Zn?k=n.DEPTH_COMPONENT32F:b===gr&&(k=n.DEPTH_COMPONENT16),k}function w(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==dn&&R.minFilter!==Sn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function A(R){let b=R.target;b.removeEventListener("dispose",A),C(b),b.isVideoTexture&&h.delete(b)}function E(R){let b=R.target;b.removeEventListener("dispose",E),y(b)}function C(R){let b=i.get(R);if(b.__webglInit===void 0)return;let k=R.source,Z=f.get(k);if(Z){let tt=Z[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&_(R),Object.keys(Z).length===0&&f.delete(k)}i.remove(R)}function _(R){let b=i.get(R);n.deleteTexture(b.__webglTexture);let k=R.source,Z=f.get(k);delete Z[b.__cacheKey],o.memory.textures--}function y(R){let b=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let tt=0;tt<b.__webglFramebuffer[Z].length;tt++)n.deleteFramebuffer(b.__webglFramebuffer[Z][tt]);else n.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)n.deleteFramebuffer(b.__webglFramebuffer[Z]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let k=R.textures;for(let Z=0,tt=k.length;Z<tt;Z++){let $=i.get(k[Z]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(k[Z])}i.remove(R)}let I=0;function D(){I=0}function O(){let R=I;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function z(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function Y(R,b){let k=i.get(R);if(R.isVideoTexture&&Ot(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(k,R,b);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+b)}function W(R,b){let k=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){V(k,R,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+b)}function K(R,b){let k=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){V(k,R,b);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+b)}function G(R,b){let k=i.get(R);if(R.version>0&&k.__version!==R.version){H(k,R,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+b)}let it={[Hi]:n.REPEAT,[ki]:n.CLAMP_TO_EDGE,[la]:n.MIRRORED_REPEAT},ht={[dn]:n.NEAREST,[vf]:n.NEAREST_MIPMAP_NEAREST,[oo]:n.NEAREST_MIPMAP_LINEAR,[Sn]:n.LINEAR,[ka]:n.LINEAR_MIPMAP_NEAREST,[Zi]:n.LINEAR_MIPMAP_LINEAR},bt={[wf]:n.NEVER,[If]:n.ALWAYS,[Tf]:n.LESS,[lh]:n.LEQUAL,[Af]:n.EQUAL,[Rf]:n.GEQUAL,[Ef]:n.GREATER,[Cf]:n.NOTEQUAL};function Xt(R,b){if(b.type===Zn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Sn||b.magFilter===ka||b.magFilter===oo||b.magFilter===Zi||b.minFilter===Sn||b.minFilter===ka||b.minFilter===oo||b.minFilter===Zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,it[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,it[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,it[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ht[b.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ht[b.minFilter]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,bt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===dn||b.minFilter!==oo&&b.minFilter!==Zi||b.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function le(R,b){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",A));let Z=b.source,tt=f.get(Z);tt===void 0&&(tt={},f.set(Z,tt));let $=z(b);if($!==R.__cacheKey){tt[$]===void 0&&(tt[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),tt[$].usedTimes++;let Rt=tt[R.__cacheKey];Rt!==void 0&&(tt[R.__cacheKey].usedTimes--,Rt.usedTimes===0&&_(b)),R.__cacheKey=$,R.__webglTexture=tt[$].texture}return k}function fe(R,b,k){return Math.floor(Math.floor(R/k)/b)}function et(R,b,k,Z){let $=R.updateRanges;if($.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,k,Z,b.data);else{$.sort((lt,vt)=>lt.start-vt.start);let Rt=0;for(let lt=1;lt<$.length;lt++){let vt=$[Rt],Ht=$[lt],Nt=vt.start+vt.count,gt=fe(Ht.start,b.width,4),Jt=fe(vt.start,b.width,4);Ht.start<=Nt+1&&gt===Jt&&fe(Ht.start+Ht.count-1,b.width,4)===gt?vt.count=Math.max(vt.count,Ht.start+Ht.count-vt.start):(++Rt,$[Rt]=Ht)}$.length=Rt+1;let ut=n.getParameter(n.UNPACK_ROW_LENGTH),Lt=n.getParameter(n.UNPACK_SKIP_PIXELS),Ut=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let lt=0,vt=$.length;lt<vt;lt++){let Ht=$[lt],Nt=Math.floor(Ht.start/4),gt=Math.ceil(Ht.count/4),Jt=Nt%b.width,U=Math.floor(Nt/b.width),ct=gt,ft=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Jt),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),e.texSubImage2D(n.TEXTURE_2D,0,Jt,U,ct,ft,k,Z,b.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ut),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Lt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ut)}}function V(R,b,k){let Z=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Z=n.TEXTURE_3D);let tt=le(R,b),$=b.source;e.bindTexture(Z,R.__webglTexture,n.TEXTURE0+k);let Rt=i.get($);if($.version!==Rt.__version||tt===!0){e.activeTexture(n.TEXTURE0+k);let ut=ce.getPrimaries(ce.workingColorSpace),Lt=b.colorSpace===wi?null:ce.getPrimaries(b.colorSpace),Ut=b.colorSpace===wi||ut===Lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let lt=x(b.image,!1,s.maxTextureSize);lt=Pe(b,lt);let vt=r.convert(b.format,b.colorSpace),Ht=r.convert(b.type),Nt=M(b.internalFormat,vt,Ht,b.colorSpace,b.isVideoTexture);Xt(Z,b);let gt,Jt=b.mipmaps,U=b.isVideoTexture!==!0,ct=Rt.__version===void 0||tt===!0,ft=$.dataReady,wt=w(b,lt);if(b.isDepthTexture)Nt=v(b.format===vr,b.type),ct&&(U?e.texStorage2D(n.TEXTURE_2D,1,Nt,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,Nt,lt.width,lt.height,0,vt,Ht,null));else if(b.isDataTexture)if(Jt.length>0){U&&ct&&e.texStorage2D(n.TEXTURE_2D,wt,Nt,Jt[0].width,Jt[0].height);for(let st=0,j=Jt.length;st<j;st++)gt=Jt[st],U?ft&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,gt.width,gt.height,vt,Ht,gt.data):e.texImage2D(n.TEXTURE_2D,st,Nt,gt.width,gt.height,0,vt,Ht,gt.data);b.generateMipmaps=!1}else U?(ct&&e.texStorage2D(n.TEXTURE_2D,wt,Nt,lt.width,lt.height),ft&&et(b,lt,vt,Ht)):e.texImage2D(n.TEXTURE_2D,0,Nt,lt.width,lt.height,0,vt,Ht,lt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){U&&ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,Nt,Jt[0].width,Jt[0].height,lt.depth);for(let st=0,j=Jt.length;st<j;st++)if(gt=Jt[st],b.format!==Un)if(vt!==null)if(U){if(ft)if(b.layerUpdates.size>0){let At=mh(gt.width,gt.height,b.format,b.type);for(let Zt of b.layerUpdates){let Te=gt.data.subarray(Zt*At/gt.data.BYTES_PER_ELEMENT,(Zt+1)*At/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,Zt,gt.width,gt.height,1,vt,Te)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,gt.width,gt.height,lt.depth,vt,gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,Nt,gt.width,gt.height,lt.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ft&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,gt.width,gt.height,lt.depth,vt,Ht,gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,Nt,gt.width,gt.height,lt.depth,0,vt,Ht,gt.data)}else{U&&ct&&e.texStorage2D(n.TEXTURE_2D,wt,Nt,Jt[0].width,Jt[0].height);for(let st=0,j=Jt.length;st<j;st++)gt=Jt[st],b.format!==Un?vt!==null?U?ft&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,gt.width,gt.height,vt,gt.data):e.compressedTexImage2D(n.TEXTURE_2D,st,Nt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ft&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,gt.width,gt.height,vt,Ht,gt.data):e.texImage2D(n.TEXTURE_2D,st,Nt,gt.width,gt.height,0,vt,Ht,gt.data)}else if(b.isDataArrayTexture)if(U){if(ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,Nt,lt.width,lt.height,lt.depth),ft)if(b.layerUpdates.size>0){let st=mh(lt.width,lt.height,b.format,b.type);for(let j of b.layerUpdates){let At=lt.data.subarray(j*st/lt.data.BYTES_PER_ELEMENT,(j+1)*st/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,lt.width,lt.height,1,vt,Ht,At)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,vt,Ht,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Nt,lt.width,lt.height,lt.depth,0,vt,Ht,lt.data);else if(b.isData3DTexture)U?(ct&&e.texStorage3D(n.TEXTURE_3D,wt,Nt,lt.width,lt.height,lt.depth),ft&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,vt,Ht,lt.data)):e.texImage3D(n.TEXTURE_3D,0,Nt,lt.width,lt.height,lt.depth,0,vt,Ht,lt.data);else if(b.isFramebufferTexture){if(ct)if(U)e.texStorage2D(n.TEXTURE_2D,wt,Nt,lt.width,lt.height);else{let st=lt.width,j=lt.height;for(let At=0;At<wt;At++)e.texImage2D(n.TEXTURE_2D,At,Nt,st,j,0,vt,Ht,null),st>>=1,j>>=1}}else if(Jt.length>0){if(U&&ct){let st=Ce(Jt[0]);e.texStorage2D(n.TEXTURE_2D,wt,Nt,st.width,st.height)}for(let st=0,j=Jt.length;st<j;st++)gt=Jt[st],U?ft&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,vt,Ht,gt):e.texImage2D(n.TEXTURE_2D,st,Nt,vt,Ht,gt);b.generateMipmaps=!1}else if(U){if(ct){let st=Ce(lt);e.texStorage2D(n.TEXTURE_2D,wt,Nt,st.width,st.height)}ft&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,Ht,lt)}else e.texImage2D(n.TEXTURE_2D,0,Nt,vt,Ht,lt);m(b)&&p(Z),Rt.__version=$.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function H(R,b,k){if(b.image.length!==6)return;let Z=le(R,b),tt=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+k);let $=i.get(tt);if(tt.version!==$.__version||Z===!0){e.activeTexture(n.TEXTURE0+k);let Rt=ce.getPrimaries(ce.workingColorSpace),ut=b.colorSpace===wi?null:ce.getPrimaries(b.colorSpace),Lt=b.colorSpace===wi||Rt===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let Ut=b.isCompressedTexture||b.image[0].isCompressedTexture,lt=b.image[0]&&b.image[0].isDataTexture,vt=[];for(let j=0;j<6;j++)!Ut&&!lt?vt[j]=x(b.image[j],!0,s.maxCubemapSize):vt[j]=lt?b.image[j].image:b.image[j],vt[j]=Pe(b,vt[j]);let Ht=vt[0],Nt=r.convert(b.format,b.colorSpace),gt=r.convert(b.type),Jt=M(b.internalFormat,Nt,gt,b.colorSpace),U=b.isVideoTexture!==!0,ct=$.__version===void 0||Z===!0,ft=tt.dataReady,wt=w(b,Ht);Xt(n.TEXTURE_CUBE_MAP,b);let st;if(Ut){U&&ct&&e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,Jt,Ht.width,Ht.height);for(let j=0;j<6;j++){st=vt[j].mipmaps;for(let At=0;At<st.length;At++){let Zt=st[At];b.format!==Un?Nt!==null?U?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,0,0,Zt.width,Zt.height,Nt,Zt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,Jt,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,0,0,Zt.width,Zt.height,Nt,gt,Zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,Jt,Zt.width,Zt.height,0,Nt,gt,Zt.data)}}}else{if(st=b.mipmaps,U&&ct){st.length>0&&wt++;let j=Ce(vt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,Jt,j.width,j.height)}for(let j=0;j<6;j++)if(lt){U?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,vt[j].width,vt[j].height,Nt,gt,vt[j].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Jt,vt[j].width,vt[j].height,0,Nt,gt,vt[j].data);for(let At=0;At<st.length;At++){let Te=st[At].image[j].image;U?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,0,0,Te.width,Te.height,Nt,gt,Te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,Jt,Te.width,Te.height,0,Nt,gt,Te.data)}}else{U?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Nt,gt,vt[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Jt,Nt,gt,vt[j]);for(let At=0;At<st.length;At++){let Zt=st[At];U?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,0,0,Nt,gt,Zt.image[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,Jt,Nt,gt,Zt.image[j])}}}m(b)&&p(n.TEXTURE_CUBE_MAP),$.__version=tt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Q(R,b,k,Z,tt,$){let Rt=r.convert(k.format,k.colorSpace),ut=r.convert(k.type),Lt=M(k.internalFormat,Rt,ut,k.colorSpace),Ut=i.get(b),lt=i.get(k);if(lt.__renderTarget=b,!Ut.__hasExternalTextures){let vt=Math.max(1,b.width>>$),Ht=Math.max(1,b.height>>$);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,$,Lt,vt,Ht,b.depth,0,Rt,ut,null):e.texImage2D(tt,$,Lt,vt,Ht,0,Rt,ut,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),xt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,tt,lt.__webglTexture,0,ae(b)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,tt,lt.__webglTexture,$),e.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(R,b,k){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){let Z=b.depthTexture,tt=Z&&Z.isDepthTexture?Z.type:null,$=v(b.stencilBuffer,tt),Rt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=ae(b);xt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut,$,b.width,b.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut,$,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,$,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Rt,n.RENDERBUFFER,R)}else{let Z=b.textures;for(let tt=0;tt<Z.length;tt++){let $=Z[tt],Rt=r.convert($.format,$.colorSpace),ut=r.convert($.type),Lt=M($.internalFormat,Rt,ut,$.colorSpace),Ut=ae(b);k&&xt(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut,Lt,b.width,b.height):xt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut,Lt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Lt,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function at(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(b.depthTexture);Z.__renderTarget=b,(!Z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);let tt=Z.__webglTexture,$=ae(b);if(b.depthTexture.format===ar)xt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0);else if(b.depthTexture.format===vr)xt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Mt(R){let b=i.get(R),k=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let Z=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Z){let tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Z.removeEventListener("dispose",tt)};Z.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=Z}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let Z=R.texture.mipmaps;Z&&Z.length>0?at(b.__webglFramebuffer[0],R):at(b.__webglFramebuffer,R)}else if(k){b.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[Z]),b.__webglDepthbuffer[Z]===void 0)b.__webglDepthbuffer[Z]=n.createRenderbuffer(),nt(b.__webglDepthbuffer[Z],R,!1);else{let tt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,$)}}else{let Z=R.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),nt(b.__webglDepthbuffer,R,!1);else{let tt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,$)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Kt(R,b,k){let Z=i.get(R);b!==void 0&&Q(Z.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Mt(R)}function P(R){let b=R.texture,k=i.get(R),Z=i.get(b);R.addEventListener("dispose",E);let tt=R.textures,$=R.isWebGLCubeRenderTarget===!0,Rt=tt.length>1;if(Rt||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=b.version,o.memory.textures++),$){k.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[ut]=[];for(let Lt=0;Lt<b.mipmaps.length;Lt++)k.__webglFramebuffer[ut][Lt]=n.createFramebuffer()}else k.__webglFramebuffer[ut]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let ut=0;ut<b.mipmaps.length;ut++)k.__webglFramebuffer[ut]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Rt)for(let ut=0,Lt=tt.length;ut<Lt;ut++){let Ut=i.get(tt[ut]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&xt(R)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ut=0;ut<tt.length;ut++){let Lt=tt[ut];k.__webglColorRenderbuffer[ut]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[ut]);let Ut=r.convert(Lt.format,Lt.colorSpace),lt=r.convert(Lt.type),vt=M(Lt.internalFormat,Ut,lt,Lt.colorSpace,R.isXRRenderTarget===!0),Ht=ae(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht,vt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,k.__webglColorRenderbuffer[ut])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),nt(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Xt(n.TEXTURE_CUBE_MAP,b);for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0)for(let Lt=0;Lt<b.mipmaps.length;Lt++)Q(k.__webglFramebuffer[ut][Lt],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Lt);else Q(k.__webglFramebuffer[ut],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(b)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let ut=0,Lt=tt.length;ut<Lt;ut++){let Ut=tt[ut],lt=i.get(Ut),vt=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(vt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(vt,lt.__webglTexture),Xt(vt,Ut),Q(k.__webglFramebuffer,R,Ut,n.COLOR_ATTACHMENT0+ut,vt,0),m(Ut)&&p(vt)}e.unbindTexture()}else{let ut=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ut=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ut,Z.__webglTexture),Xt(ut,b),b.mipmaps&&b.mipmaps.length>0)for(let Lt=0;Lt<b.mipmaps.length;Lt++)Q(k.__webglFramebuffer[Lt],R,b,n.COLOR_ATTACHMENT0,ut,Lt);else Q(k.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,ut,0);m(b)&&p(ut),e.unbindTexture()}R.depthBuffer&&Mt(R)}function qt(R){let b=R.textures;for(let k=0,Z=b.length;k<Z;k++){let tt=b[k];if(m(tt)){let $=S(R),Rt=i.get(tt).__webglTexture;e.bindTexture($,Rt),p($),e.unbindTexture()}}}let Ct=[],yt=[];function mt(R){if(R.samples>0){if(xt(R)===!1){let b=R.textures,k=R.width,Z=R.height,tt=n.COLOR_BUFFER_BIT,$=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=i.get(R),ut=b.length>1;if(ut)for(let Ut=0;Ut<b.length;Ut++)e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);let Lt=R.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Ut=0;Ut<b.length;Ut++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),ut){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[Ut]);let lt=i.get(b[Ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,k,Z,0,0,k,Z,tt,n.NEAREST),l===!0&&(Ct.length=0,yt.length=0,Ct.push(n.COLOR_ATTACHMENT0+Ut),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ct.push($),yt.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,yt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ct))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ut)for(let Ut=0;Ut<b.length;Ut++){e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[Ut]);let lt=i.get(b[Ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function ae(R){return Math.min(s.maxSamples,R.samples)}function xt(R){let b=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ot(R){let b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Pe(R,b){let k=R.colorSpace,Z=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Ms&&k!==wi&&(ce.getTransfer(k)===ge?(Z!==Un||tt!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),b}function Ce(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=D,this.setTexture2D=Y,this.setTexture2DArray=W,this.setTexture3D=K,this.setTextureCube=G,this.rebindTextures=Kt,this.setupRenderTarget=P,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=xt}function Gx(n,t){function e(i,s=wi){let r,o=ce.getTransfer(s);if(i===ni)return n.UNSIGNED_BYTE;if(i===Ga)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wa)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ih)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===sh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===eh)return n.BYTE;if(i===nh)return n.SHORT;if(i===gr)return n.UNSIGNED_SHORT;if(i===Ha)return n.INT;if(i===$i)return n.UNSIGNED_INT;if(i===Zn)return n.FLOAT;if(i===xr)return n.HALF_FLOAT;if(i===rh)return n.ALPHA;if(i===oh)return n.RGB;if(i===Un)return n.RGBA;if(i===ar)return n.DEPTH_COMPONENT;if(i===vr)return n.DEPTH_STENCIL;if(i===Xa)return n.RED;if(i===qa)return n.RED_INTEGER;if(i===ah)return n.RG;if(i===Ya)return n.RG_INTEGER;if(i===Za)return n.RGBA_INTEGER;if(i===ao||i===lo||i===co||i===ho)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$a||i===Ja||i===Ka||i===ja)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Qa||i===tl||i===el)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Qa||i===tl)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===el)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===nl||i===il||i===sl||i===rl||i===ol||i===al||i===ll||i===cl||i===hl||i===ul||i===fl||i===dl||i===pl||i===ml)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===il)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ol)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===al)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ll)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ul)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ml)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gl||i===xl||i===_l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===gl)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vl||i===yl||i===Ml||i===bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===vl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ml)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_r?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xx=`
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

}`,Ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new nn({vertexShader:Wx,fragmentShader:Xx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new en(new Xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rh=class extends _i{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Ch,p={},S=e.getContextAttributes(),M=null,v=null,w=[],A=[],E=new ie,C=null,_=new Qe;_.viewport=new Se;let y=new Qe;y.viewport=new Se;let I=[_,y],D=new Ia,O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let H=w[V];return H===void 0&&(H=new ur,w[V]=H),H.getTargetRaySpace()},this.getControllerGrip=function(V){let H=w[V];return H===void 0&&(H=new ur,w[V]=H),H.getGripSpace()},this.getHand=function(V){let H=w[V];return H===void 0&&(H=new ur,w[V]=H),H.getHandSpace()};function Y(V){let H=A.indexOf(V.inputSource);if(H===-1)return;let Q=w[H];Q!==void 0&&(Q.update(V.inputSource,V.frame,c||o),Q.dispatchEvent({type:V.type,data:V.inputSource}))}function W(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",K);for(let V=0;V<w.length;V++){let H=A[V];H!==null&&(A[V]=null,w[V].disconnect(H))}O=null,z=null,m.reset();for(let V in p)delete p[V];t.setRenderTarget(M),d=null,f=null,u=null,s=null,v=null,et.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",W),s.addEventListener("inputsourceschange",K),S.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,nt=null,at=null;S.depth&&(at=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=S.stencil?vr:ar,nt=S.stencil?_r:$i);let Mt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Mt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new wn(f.textureWidth,f.textureHeight,{format:Un,type:ni,depthTexture:new Kr(f.textureWidth,f.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Q={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new wn(d.framebufferWidth,d.framebufferHeight,{format:Un,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(V){for(let H=0;H<V.removed.length;H++){let Q=V.removed[H],nt=A.indexOf(Q);nt>=0&&(A[nt]=null,w[nt].disconnect(Q))}for(let H=0;H<V.added.length;H++){let Q=V.added[H],nt=A.indexOf(Q);if(nt===-1){for(let Mt=0;Mt<w.length;Mt++)if(Mt>=A.length){A.push(Q),nt=Mt;break}else if(A[Mt]===null){A[Mt]=Q,nt=Mt;break}if(nt===-1)break}let at=w[nt];at&&at.connect(Q)}}let G=new N,it=new N;function ht(V,H,Q){G.setFromMatrixPosition(H.matrixWorld),it.setFromMatrixPosition(Q.matrixWorld);let nt=G.distanceTo(it),at=H.projectionMatrix.elements,Mt=Q.projectionMatrix.elements,Kt=at[14]/(at[10]-1),P=at[14]/(at[10]+1),qt=(at[9]+1)/at[5],Ct=(at[9]-1)/at[5],yt=(at[8]-1)/at[0],mt=(Mt[8]+1)/Mt[0],ae=Kt*yt,xt=Kt*mt,Ot=nt/(-yt+mt),Pe=Ot*-yt;if(H.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Pe),V.translateZ(Ot),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),at[10]===-1)V.projectionMatrix.copy(H.projectionMatrix),V.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let Ce=Kt+Ot,R=P+Ot,b=ae-Pe,k=xt+(nt-Pe),Z=qt*P/R*Ce,tt=Ct*P/R*Ce;V.projectionMatrix.makePerspective(b,k,Z,tt,Ce,R),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function bt(V,H){H===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(H.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let H=V.near,Q=V.far;m.texture!==null&&(m.depthNear>0&&(H=m.depthNear),m.depthFar>0&&(Q=m.depthFar)),D.near=y.near=_.near=H,D.far=y.far=_.far=Q,(O!==D.near||z!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,z=D.far),D.layers.mask=V.layers.mask|6,_.layers.mask=D.layers.mask&3,y.layers.mask=D.layers.mask&5;let nt=V.parent,at=D.cameras;bt(D,nt);for(let Mt=0;Mt<at.length;Mt++)bt(at[Mt],nt);at.length===2?ht(D,_,y):D.projectionMatrix.copy(_.projectionMatrix),Xt(V,D,nt)};function Xt(V,H,Q){Q===null?V.matrix.copy(H.matrixWorld):(V.matrix.copy(Q.matrixWorld),V.matrix.invert(),V.matrix.multiply(H.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(H.projectionMatrix),V.projectionMatrixInverse.copy(H.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=ha*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(V){l=V,f!==null&&(f.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(V){return p[V]};let le=null;function fe(V,H){if(h=H.getViewerPose(c||o),g=H,h!==null){let Q=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let nt=!1;Q.length!==D.cameras.length&&(D.cameras.length=0,nt=!0);for(let P=0;P<Q.length;P++){let qt=Q[P],Ct=null;if(d!==null)Ct=d.getViewport(qt);else{let mt=u.getViewSubImage(f,qt);Ct=mt.viewport,P===0&&(t.setRenderTargetTextures(v,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(v))}let yt=I[P];yt===void 0&&(yt=new Qe,yt.layers.enable(P),yt.viewport=new Se,I[P]=yt),yt.matrix.fromArray(qt.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(qt.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),P===0&&(D.matrix.copy(yt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),nt===!0&&D.cameras.push(yt)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let P=u.getDepthInformation(Q[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(at&&at.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let P=0;P<Q.length;P++){let qt=Q[P].camera;if(qt){let Ct=p[qt];Ct||(Ct=new jr,p[qt]=Ct);let yt=u.getCameraImage(qt);Ct.sourceTexture=yt}}}}for(let Q=0;Q<w.length;Q++){let nt=A[Q],at=w[Q];nt!==null&&at!==void 0&&at.update(nt,H,c||o)}le&&le(V,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),g=null}let et=new rd;et.setAnimationLoop(fe),this.setAnimationLoop=function(V){le=V},this.dispose=function(){}}},Ls=new ti,qx=new Ae;function Yx(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,uh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===an&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===an&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=t.get(p),M=S.envMap,v=S.envMapRotation;M&&(m.envMap.value=M,Ls.copy(v),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),m.envMapRotation.value.setFromMatrix4(qx.makeRotationFromEuler(Ls)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Zx(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){let v=M.program;i.uniformBlockBinding(S,v)}function c(S,M){let v=s[S.id];v===void 0&&(g(S),v=h(S),s[S.id]=v,S.addEventListener("dispose",m));let w=M.program;i.updateUBOMapping(S,w);let A=t.render.frame;r[S.id]!==A&&(f(S),r[S.id]=A)}function h(S){let M=u();S.__bindingPointIndex=M;let v=n.createBuffer(),w=S.__size,A=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,w,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,v),v}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let M=s[S.id],v=S.uniforms,w=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let A=0,E=v.length;A<E;A++){let C=Array.isArray(v[A])?v[A]:[v[A]];for(let _=0,y=C.length;_<y;_++){let I=C[_];if(d(I,A,_,w)===!0){let D=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],z=0;for(let Y=0;Y<O.length;Y++){let W=O[Y],K=x(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,D+z,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,z),z+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(S,M,v,w){let A=S.value,E=M+"_"+v;if(w[E]===void 0)return typeof A=="number"||typeof A=="boolean"?w[E]=A:w[E]=A.clone(),!0;{let C=w[E];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return w[E]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(S){let M=S.uniforms,v=0,w=16;for(let E=0,C=M.length;E<C;E++){let _=Array.isArray(M[E])?M[E]:[M[E]];for(let y=0,I=_.length;y<I;y++){let D=_[y],O=Array.isArray(D.value)?D.value:[D.value];for(let z=0,Y=O.length;z<Y;z++){let W=O[z],K=x(W),G=v%w,it=G%K.boundary,ht=G+it;v+=it,ht!==0&&w-ht<K.storage&&(v+=w-ht),D.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=K.storage}}}let A=v%w;return A>0&&(v+=w-A),S.__size=v,S.__cache={},this}function x(S){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function m(S){let M=S.target;M.removeEventListener("dispose",m);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Cl=class{constructor(t={}){let{canvas:e=Pf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,S=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,w=!1;this._outputColorSpace=bn;let A=0,E=0,C=null,_=-1,y=null,I=new Se,D=new Se,O=null,z=new ue(0),Y=0,W=e.width,K=e.height,G=1,it=null,ht=null,bt=new Se(0,0,W,K),Xt=new Se(0,0,W,K),le=!1,fe=new Ss,et=!1,V=!1,H=new Ae,Q=new N,nt=new Se,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mt=!1;function Kt(){return C===null?G:1}let P=i;function qt(T,F){return e.getContext(T,F)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",st,!1),P===null){let F="webgl2";if(P=qt(F,T),P===null)throw qt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Ct,yt,mt,ae,xt,Ot,Pe,Ce,R,b,k,Z,tt,$,Rt,ut,Lt,Ut,lt,vt,Ht,Nt,gt,Jt;function U(){Ct=new f1(P),Ct.init(),Nt=new Gx(P,Ct),yt=new r1(P,Ct,t,Nt),mt=new Vx(P,Ct),yt.reversedDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),ae=new m1(P),xt=new Cx,Ot=new Hx(P,Ct,mt,xt,yt,Nt,ae),Pe=new a1(v),Ce=new u1(v),R=new Mm(P),gt=new i1(P,R),b=new d1(P,R,ae,gt),k=new x1(P,b,R,ae),lt=new g1(P,yt,Ot),ut=new o1(xt),Z=new Ex(v,Pe,Ce,Ct,yt,gt,ut),tt=new Yx(v,xt),$=new Ix,Rt=new Fx(Ct),Ut=new n1(v,Pe,Ce,mt,k,d,l),Lt=new zx(v,k,yt),Jt=new Zx(P,ae,yt,mt),vt=new s1(P,Ct,ae),Ht=new p1(P,Ct,ae),ae.programs=Z.programs,v.capabilities=yt,v.extensions=Ct,v.properties=xt,v.renderLists=$,v.shadowMap=Lt,v.state=mt,v.info=ae}U();let ct=new Rh(v,P);this.xr=ct,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=Ct.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ct.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(T){T!==void 0&&(G=T,this.setSize(W,K,!1))},this.getSize=function(T){return T.set(W,K)},this.setSize=function(T,F,X=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=T,K=F,e.width=Math.floor(T*G),e.height=Math.floor(F*G),X===!0&&(e.style.width=T+"px",e.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(W*G,K*G).floor()},this.setDrawingBufferSize=function(T,F,X){W=T,K=F,G=X,e.width=Math.floor(T*X),e.height=Math.floor(F*X),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(bt)},this.setViewport=function(T,F,X,q){T.isVector4?bt.set(T.x,T.y,T.z,T.w):bt.set(T,F,X,q),mt.viewport(I.copy(bt).multiplyScalar(G).round())},this.getScissor=function(T){return T.copy(Xt)},this.setScissor=function(T,F,X,q){T.isVector4?Xt.set(T.x,T.y,T.z,T.w):Xt.set(T,F,X,q),mt.scissor(D.copy(Xt).multiplyScalar(G).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(T){mt.setScissorTest(le=T)},this.setOpaqueSort=function(T){it=T},this.setTransparentSort=function(T){ht=T},this.getClearColor=function(T){return T.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,X=!0){let q=0;if(T){let B=!1;if(C!==null){let rt=C.texture.format;B=rt===Za||rt===Ya||rt===qa}if(B){let rt=C.texture.type,_t=rt===ni||rt===$i||rt===gr||rt===_r||rt===Ga||rt===Wa,Tt=Ut.getClearColor(),St=Ut.getClearAlpha(),Vt=Tt.r,Gt=Tt.g,zt=Tt.b;_t?(g[0]=Vt,g[1]=Gt,g[2]=zt,g[3]=St,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Vt,x[1]=Gt,x[2]=zt,x[3]=St,P.clearBufferiv(P.COLOR,0,x))}else q|=P.COLOR_BUFFER_BIT}F&&(q|=P.DEPTH_BUFFER_BIT),X&&(q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),Ut.dispose(),$.dispose(),Rt.dispose(),xt.dispose(),Pe.dispose(),Ce.dispose(),k.dispose(),gt.dispose(),Jt.dispose(),Z.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",jn),ct.removeEventListener("sessionend",mu),us.stop()};function ft(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let T=ae.autoReset,F=Lt.enabled,X=Lt.autoUpdate,q=Lt.needsUpdate,B=Lt.type;U(),ae.autoReset=T,Lt.enabled=F,Lt.autoUpdate=X,Lt.needsUpdate=q,Lt.type=B}function st(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function j(T){let F=T.target;F.removeEventListener("dispose",j),At(F)}function At(T){Zt(T),xt.remove(T)}function Zt(T){let F=xt.get(T).programs;F!==void 0&&(F.forEach(function(X){Z.releaseProgram(X)}),T.isShaderMaterial&&Z.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,X,q,B,rt){F===null&&(F=at);let _t=B.isMesh&&B.matrixWorld.determinant()<0,Tt=Rp(T,F,X,q,B);mt.setMaterial(q,_t);let St=X.index,Vt=1;if(q.wireframe===!0){if(St=b.getWireframeAttribute(X),St===void 0)return;Vt=2}let Gt=X.drawRange,zt=X.attributes.position,ne=Gt.start*Vt,ve=(Gt.start+Gt.count)*Vt;rt!==null&&(ne=Math.max(ne,rt.start*Vt),ve=Math.min(ve,(rt.start+rt.count)*Vt)),St!==null?(ne=Math.max(ne,0),ve=Math.min(ve,St.count)):zt!=null&&(ne=Math.max(ne,0),ve=Math.min(ve,zt.count));let Fe=ve-ne;if(Fe<0||Fe===1/0)return;gt.setup(B,q,Tt,X,St);let Re,be=vt;if(St!==null&&(Re=R.get(St),be=Ht,be.setIndex(Re)),B.isMesh)q.wireframe===!0?(mt.setLineWidth(q.wireframeLinewidth*Kt()),be.setMode(P.LINES)):be.setMode(P.TRIANGLES);else if(B.isLine){let kt=q.linewidth;kt===void 0&&(kt=1),mt.setLineWidth(kt*Kt()),B.isLineSegments?be.setMode(P.LINES):B.isLineLoop?be.setMode(P.LINE_LOOP):be.setMode(P.LINE_STRIP)}else B.isPoints?be.setMode(P.POINTS):B.isSprite&&be.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)cr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ct.get("WEBGL_multi_draw"))be.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let kt=B._multiDrawStarts,Le=B._multiDrawCounts,he=B._multiDrawCount,_n=St?R.get(St).bytesPerElement:1,Xs=xt.get(q).currentProgram.getUniforms();for(let vn=0;vn<he;vn++)Xs.setValue(P,"_gl_DrawID",vn),be.render(kt[vn]/_n,Le[vn])}else if(B.isInstancedMesh)be.renderInstances(ne,Fe,B.count);else if(X.isInstancedBufferGeometry){let kt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Le=Math.min(X.instanceCount,kt);be.renderInstances(ne,Fe,Le)}else be.render(ne,Fe)};function Te(T,F,X){T.transparent===!0&&T.side===pn&&T.forceSinglePass===!1?(T.side=an,T.needsUpdate=!0,No(T,F,X),T.side=xi,T.needsUpdate=!0,No(T,F,X),T.side=pn):No(T,F,X)}this.compile=function(T,F,X=null){X===null&&(X=T),p=Rt.get(X),p.init(F),M.push(p),X.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),T!==X&&T.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let q=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let rt=B.material;if(rt)if(Array.isArray(rt))for(let _t=0;_t<rt.length;_t++){let Tt=rt[_t];Te(Tt,X,B),q.add(Tt)}else Te(rt,X,B),q.add(rt)}),p=M.pop(),q},this.compileAsync=function(T,F,X=null){let q=this.compile(T,F,X);return new Promise(B=>{function rt(){if(q.forEach(function(_t){xt.get(_t).currentProgram.isReady()&&q.delete(_t)}),q.size===0){B(T);return}setTimeout(rt,10)}Ct.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let pe=null;function hi(T){pe&&pe(T)}function jn(){us.stop()}function mu(){us.start()}let us=new rd;us.setAnimationLoop(hi),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(T){pe=T,ct.setAnimationLoop(T),T===null?us.stop():us.start()},ct.addEventListener("sessionstart",jn),ct.addEventListener("sessionend",mu),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(F),F=ct.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,F,C),p=Rt.get(T,M.length),p.init(F),M.push(p),H.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),fe.setFromProjectionMatrix(H,qn,F.reversedDepth),V=this.localClippingEnabled,et=ut.init(this.clippingPlanes,V),m=$.get(T,S.length),m.init(),S.push(m),ct.enabled===!0&&ct.isPresenting===!0){let rt=v.xr.getDepthSensingMesh();rt!==null&&pc(rt,F,-1/0,v.sortObjects)}pc(T,F,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(it,ht),Mt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Mt&&Ut.addToRenderList(m,T),this.info.render.frame++,et===!0&&ut.beginShadows();let X=p.state.shadowsArray;Lt.render(X,T,F),et===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,B=m.transmissive;if(p.setupLights(),F.isArrayCamera){let rt=F.cameras;if(B.length>0)for(let _t=0,Tt=rt.length;_t<Tt;_t++){let St=rt[_t];xu(q,B,T,St)}Mt&&Ut.render(T);for(let _t=0,Tt=rt.length;_t<Tt;_t++){let St=rt[_t];gu(m,T,St,St.viewport)}}else B.length>0&&xu(q,B,T,F),Mt&&Ut.render(T),gu(m,T,F);C!==null&&E===0&&(Ot.updateMultisampleRenderTarget(C),Ot.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(v,T,F),gt.resetDefaultState(),_=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],et===!0&&ut.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function pc(T,F,X,q){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||fe.intersectsSprite(T)){q&&nt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(H);let _t=k.update(T),Tt=T.material;Tt.visible&&m.push(T,_t,Tt,X,nt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||fe.intersectsObject(T))){let _t=k.update(T),Tt=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),nt.copy(T.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),nt.copy(_t.boundingSphere.center)),nt.applyMatrix4(T.matrixWorld).applyMatrix4(H)),Array.isArray(Tt)){let St=_t.groups;for(let Vt=0,Gt=St.length;Vt<Gt;Vt++){let zt=St[Vt],ne=Tt[zt.materialIndex];ne&&ne.visible&&m.push(T,_t,ne,X,nt.z,zt)}}else Tt.visible&&m.push(T,_t,Tt,X,nt.z,null)}}let rt=T.children;for(let _t=0,Tt=rt.length;_t<Tt;_t++)pc(rt[_t],F,X,q)}function gu(T,F,X,q){let B=T.opaque,rt=T.transmissive,_t=T.transparent;p.setupLightsView(X),et===!0&&ut.setGlobalState(v.clippingPlanes,X),q&&mt.viewport(I.copy(q)),B.length>0&&Uo(B,F,X),rt.length>0&&Uo(rt,F,X),_t.length>0&&Uo(_t,F,X),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function xu(T,F,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new wn(1,1,{generateMipmaps:!0,type:Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float")?xr:ni,minFilter:Zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));let rt=p.state.transmissionRenderTarget[q.id],_t=q.viewport||I;rt.setSize(_t.z*v.transmissionResolutionScale,_t.w*v.transmissionResolutionScale);let Tt=v.getRenderTarget(),St=v.getActiveCubeFace(),Vt=v.getActiveMipmapLevel();v.setRenderTarget(rt),v.getClearColor(z),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),Mt&&Ut.render(X);let Gt=v.toneMapping;v.toneMapping=Si;let zt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),et===!0&&ut.setGlobalState(v.clippingPlanes,q),Uo(T,X,q),Ot.updateMultisampleRenderTarget(rt),Ot.updateRenderTargetMipmap(rt),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let ve=0,Fe=F.length;ve<Fe;ve++){let Re=F[ve],be=Re.object,kt=Re.geometry,Le=Re.material,he=Re.group;if(Le.side===pn&&be.layers.test(q.layers)){let _n=Le.side;Le.side=an,Le.needsUpdate=!0,_u(be,X,q,kt,Le,he),Le.side=_n,Le.needsUpdate=!0,ne=!0}}ne===!0&&(Ot.updateMultisampleRenderTarget(rt),Ot.updateRenderTargetMipmap(rt))}v.setRenderTarget(Tt,St,Vt),v.setClearColor(z,Y),zt!==void 0&&(q.viewport=zt),v.toneMapping=Gt}function Uo(T,F,X){let q=F.isScene===!0?F.overrideMaterial:null;for(let B=0,rt=T.length;B<rt;B++){let _t=T[B],Tt=_t.object,St=_t.geometry,Vt=_t.group,Gt=_t.material;Gt.allowOverride===!0&&q!==null&&(Gt=q),Tt.layers.test(X.layers)&&_u(Tt,F,X,St,Gt,Vt)}}function _u(T,F,X,q,B,rt){T.onBeforeRender(v,F,X,q,B,rt),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(v,F,X,q,T,rt),B.transparent===!0&&B.side===pn&&B.forceSinglePass===!1?(B.side=an,B.needsUpdate=!0,v.renderBufferDirect(X,F,q,B,T,rt),B.side=xi,B.needsUpdate=!0,v.renderBufferDirect(X,F,q,B,T,rt),B.side=pn):v.renderBufferDirect(X,F,q,B,T,rt),T.onAfterRender(v,F,X,q,B,rt)}function No(T,F,X){F.isScene!==!0&&(F=at);let q=xt.get(T),B=p.state.lights,rt=p.state.shadowsArray,_t=B.state.version,Tt=Z.getParameters(T,B.state,rt,F,X),St=Z.getProgramCacheKey(Tt),Vt=q.programs;q.environment=T.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(T.isMeshStandardMaterial?Ce:Pe).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Vt===void 0&&(T.addEventListener("dispose",j),Vt=new Map,q.programs=Vt);let Gt=Vt.get(St);if(Gt!==void 0){if(q.currentProgram===Gt&&q.lightsStateVersion===_t)return yu(T,Tt),Gt}else Tt.uniforms=Z.getUniforms(T),T.onBeforeCompile(Tt,v),Gt=Z.acquireProgram(Tt,St),Vt.set(St,Gt),q.uniforms=Tt.uniforms;let zt=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(zt.clippingPlanes=ut.uniform),yu(T,Tt),q.needsLights=Pp(T),q.lightsStateVersion=_t,q.needsLights&&(zt.ambientLightColor.value=B.state.ambient,zt.lightProbe.value=B.state.probe,zt.directionalLights.value=B.state.directional,zt.directionalLightShadows.value=B.state.directionalShadow,zt.spotLights.value=B.state.spot,zt.spotLightShadows.value=B.state.spotShadow,zt.rectAreaLights.value=B.state.rectArea,zt.ltc_1.value=B.state.rectAreaLTC1,zt.ltc_2.value=B.state.rectAreaLTC2,zt.pointLights.value=B.state.point,zt.pointLightShadows.value=B.state.pointShadow,zt.hemisphereLights.value=B.state.hemi,zt.directionalShadowMap.value=B.state.directionalShadowMap,zt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,zt.spotShadowMap.value=B.state.spotShadowMap,zt.spotLightMatrix.value=B.state.spotLightMatrix,zt.spotLightMap.value=B.state.spotLightMap,zt.pointShadowMap.value=B.state.pointShadowMap,zt.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=Gt,q.uniformsList=null,Gt}function vu(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=br.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function yu(T,F){let X=xt.get(T);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Rp(T,F,X,q,B){F.isScene!==!0&&(F=at),Ot.resetTextureUnits();let rt=F.fog,_t=q.isMeshStandardMaterial?F.environment:null,Tt=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ms,St=(q.isMeshStandardMaterial?Ce:Pe).get(q.envMap||_t),Vt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Gt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),zt=!!X.morphAttributes.position,ne=!!X.morphAttributes.normal,ve=!!X.morphAttributes.color,Fe=Si;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Fe=v.toneMapping);let Re=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,be=Re!==void 0?Re.length:0,kt=xt.get(q),Le=p.state.lights;if(et===!0&&(V===!0||T!==y)){let rn=T===y&&q.id===_;ut.setState(q,T,rn)}let he=!1;q.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Le.state.version||kt.outputColorSpace!==Tt||B.isBatchedMesh&&kt.batching===!1||!B.isBatchedMesh&&kt.batching===!0||B.isBatchedMesh&&kt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&kt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&kt.instancing===!1||!B.isInstancedMesh&&kt.instancing===!0||B.isSkinnedMesh&&kt.skinning===!1||!B.isSkinnedMesh&&kt.skinning===!0||B.isInstancedMesh&&kt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&kt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&kt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&kt.instancingMorph===!1&&B.morphTexture!==null||kt.envMap!==St||q.fog===!0&&kt.fog!==rt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ut.numPlanes||kt.numIntersection!==ut.numIntersection)||kt.vertexAlphas!==Vt||kt.vertexTangents!==Gt||kt.morphTargets!==zt||kt.morphNormals!==ne||kt.morphColors!==ve||kt.toneMapping!==Fe||kt.morphTargetsCount!==be)&&(he=!0):(he=!0,kt.__version=q.version);let _n=kt.currentProgram;he===!0&&(_n=No(q,F,B));let Xs=!1,vn=!1,Lr=!1,De=_n.getUniforms(),In=kt.uniforms;if(mt.useProgram(_n.program)&&(Xs=!0,vn=!0,Lr=!0),q.id!==_&&(_=q.id,vn=!0),Xs||y!==T){mt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),De.setValue(P,"projectionMatrix",T.projectionMatrix),De.setValue(P,"viewMatrix",T.matrixWorldInverse);let un=De.map.cameraPosition;un!==void 0&&un.setValue(P,Q.setFromMatrixPosition(T.matrixWorld)),yt.logarithmicDepthBuffer&&De.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&De.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,vn=!0,Lr=!0)}if(B.isSkinnedMesh){De.setOptional(P,B,"bindMatrix"),De.setOptional(P,B,"bindMatrixInverse");let rn=B.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),De.setValue(P,"boneTexture",rn.boneTexture,Ot))}B.isBatchedMesh&&(De.setOptional(P,B,"batchingTexture"),De.setValue(P,"batchingTexture",B._matricesTexture,Ot),De.setOptional(P,B,"batchingIdTexture"),De.setValue(P,"batchingIdTexture",B._indirectTexture,Ot),De.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&De.setValue(P,"batchingColorTexture",B._colorsTexture,Ot));let Pn=X.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&lt.update(B,X,_n),(vn||kt.receiveShadow!==B.receiveShadow)&&(kt.receiveShadow=B.receiveShadow,De.setValue(P,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(In.envMap.value=St,In.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&(In.envMapIntensity.value=F.environmentIntensity),vn&&(De.setValue(P,"toneMappingExposure",v.toneMappingExposure),kt.needsLights&&Ip(In,Lr),rt&&q.fog===!0&&tt.refreshFogUniforms(In,rt),tt.refreshMaterialUniforms(In,q,G,K,p.state.transmissionRenderTarget[T.id]),br.upload(P,vu(kt),In,Ot)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(br.upload(P,vu(kt),In,Ot),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&De.setValue(P,"center",B.center),De.setValue(P,"modelViewMatrix",B.modelViewMatrix),De.setValue(P,"normalMatrix",B.normalMatrix),De.setValue(P,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let rn=q.uniformsGroups;for(let un=0,mc=rn.length;un<mc;un++){let fs=rn[un];Jt.update(fs,_n),Jt.bind(fs,_n)}}return _n}function Ip(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Pp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,F,X){let q=xt.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),xt.get(T.texture).__webglTexture=F,xt.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let X=xt.get(T);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0};let Lp=P.createFramebuffer();this.setRenderTarget=function(T,F=0,X=0){C=T,A=F,E=X;let q=!0,B=null,rt=!1,_t=!1;if(T){let St=xt.get(T);if(St.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(P.FRAMEBUFFER,null),q=!1;else if(St.__webglFramebuffer===void 0)Ot.setupRenderTarget(T);else if(St.__hasExternalTextures)Ot.rebindTextures(T,xt.get(T.texture).__webglTexture,xt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let zt=T.depthTexture;if(St.__boundDepthTexture!==zt){if(zt!==null&&xt.has(zt)&&(T.width!==zt.image.width||T.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(T)}}let Vt=T.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(_t=!0);let Gt=xt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Gt[F])?B=Gt[F][X]:B=Gt[F],rt=!0):T.samples>0&&Ot.useMultisampledRTT(T)===!1?B=xt.get(T).__webglMultisampledFramebuffer:Array.isArray(Gt)?B=Gt[X]:B=Gt,I.copy(T.viewport),D.copy(T.scissor),O=T.scissorTest}else I.copy(bt).multiplyScalar(G).floor(),D.copy(Xt).multiplyScalar(G).floor(),O=le;if(X!==0&&(B=Lp),mt.bindFramebuffer(P.FRAMEBUFFER,B)&&q&&mt.drawBuffers(T,B),mt.viewport(I),mt.scissor(D),mt.setScissorTest(O),rt){let St=xt.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,St.__webglTexture,X)}else if(_t){let St=F;for(let Vt=0;Vt<T.textures.length;Vt++){let Gt=xt.get(T.textures[Vt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Vt,Gt.__webglTexture,X,St)}}else if(T!==null&&X!==0){let St=xt.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,St.__webglTexture,X)}_=-1},this.readRenderTargetPixels=function(T,F,X,q,B,rt,_t,Tt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_t!==void 0&&(St=St[_t]),St){mt.bindFramebuffer(P.FRAMEBUFFER,St);try{let Vt=T.textures[Tt],Gt=Vt.format,zt=Vt.type;if(!yt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-q&&X>=0&&X<=T.height-B&&(T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Tt),P.readPixels(F,X,q,B,Nt.convert(Gt),Nt.convert(zt),rt))}finally{let Vt=C!==null?xt.get(C).__webglFramebuffer:null;mt.bindFramebuffer(P.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(T,F,X,q,B,rt,_t,Tt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_t!==void 0&&(St=St[_t]),St)if(F>=0&&F<=T.width-q&&X>=0&&X<=T.height-B){mt.bindFramebuffer(P.FRAMEBUFFER,St);let Vt=T.textures[Tt],Gt=Vt.format,zt=Vt.type;if(!yt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ne),P.bufferData(P.PIXEL_PACK_BUFFER,rt.byteLength,P.STREAM_READ),T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Tt),P.readPixels(F,X,q,B,Nt.convert(Gt),Nt.convert(zt),0);let ve=C!==null?xt.get(C).__webglFramebuffer:null;mt.bindFramebuffer(P.FRAMEBUFFER,ve);let Fe=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Lf(P,Fe,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ne),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,rt),P.deleteBuffer(ne),P.deleteSync(Fe),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,X=0){let q=Math.pow(2,-X),B=Math.floor(T.image.width*q),rt=Math.floor(T.image.height*q),_t=F!==null?F.x:0,Tt=F!==null?F.y:0;Ot.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,X,0,0,_t,Tt,B,rt),mt.unbindTexture()};let Dp=P.createFramebuffer(),Up=P.createFramebuffer();this.copyTextureToTexture=function(T,F,X=null,q=null,B=0,rt=null){rt===null&&(B!==0?(cr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=B,B=0):rt=0);let _t,Tt,St,Vt,Gt,zt,ne,ve,Fe,Re=T.isCompressedTexture?T.mipmaps[rt]:T.image;if(X!==null)_t=X.max.x-X.min.x,Tt=X.max.y-X.min.y,St=X.isBox3?X.max.z-X.min.z:1,Vt=X.min.x,Gt=X.min.y,zt=X.isBox3?X.min.z:0;else{let Pn=Math.pow(2,-B);_t=Math.floor(Re.width*Pn),Tt=Math.floor(Re.height*Pn),T.isDataArrayTexture?St=Re.depth:T.isData3DTexture?St=Math.floor(Re.depth*Pn):St=1,Vt=0,Gt=0,zt=0}q!==null?(ne=q.x,ve=q.y,Fe=q.z):(ne=0,ve=0,Fe=0);let be=Nt.convert(F.format),kt=Nt.convert(F.type),Le;F.isData3DTexture?(Ot.setTexture3D(F,0),Le=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ot.setTexture2DArray(F,0),Le=P.TEXTURE_2D_ARRAY):(Ot.setTexture2D(F,0),Le=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);let he=P.getParameter(P.UNPACK_ROW_LENGTH),_n=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Xs=P.getParameter(P.UNPACK_SKIP_PIXELS),vn=P.getParameter(P.UNPACK_SKIP_ROWS),Lr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Re.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Re.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Vt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Gt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,zt);let De=T.isDataArrayTexture||T.isData3DTexture,In=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let Pn=xt.get(T),rn=xt.get(F),un=xt.get(Pn.__renderTarget),mc=xt.get(rn.__renderTarget);mt.bindFramebuffer(P.READ_FRAMEBUFFER,un.__webglFramebuffer),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,mc.__webglFramebuffer);for(let fs=0;fs<St;fs++)De&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xt.get(T).__webglTexture,B,zt+fs),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xt.get(F).__webglTexture,rt,Fe+fs)),P.blitFramebuffer(Vt,Gt,_t,Tt,ne,ve,_t,Tt,P.DEPTH_BUFFER_BIT,P.NEAREST);mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||T.isRenderTargetTexture||xt.has(T)){let Pn=xt.get(T),rn=xt.get(F);mt.bindFramebuffer(P.READ_FRAMEBUFFER,Dp),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Up);for(let un=0;un<St;un++)De?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Pn.__webglTexture,B,zt+un):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Pn.__webglTexture,B),In?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,rn.__webglTexture,rt,Fe+un):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,rn.__webglTexture,rt),B!==0?P.blitFramebuffer(Vt,Gt,_t,Tt,ne,ve,_t,Tt,P.COLOR_BUFFER_BIT,P.NEAREST):In?P.copyTexSubImage3D(Le,rt,ne,ve,Fe+un,Vt,Gt,_t,Tt):P.copyTexSubImage2D(Le,rt,ne,ve,Vt,Gt,_t,Tt);mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else In?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Le,rt,ne,ve,Fe,_t,Tt,St,be,kt,Re.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(Le,rt,ne,ve,Fe,_t,Tt,St,be,Re.data):P.texSubImage3D(Le,rt,ne,ve,Fe,_t,Tt,St,be,kt,Re):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,rt,ne,ve,_t,Tt,be,kt,Re.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,rt,ne,ve,Re.width,Re.height,be,Re.data):P.texSubImage2D(P.TEXTURE_2D,rt,ne,ve,_t,Tt,be,kt,Re);P.pixelStorei(P.UNPACK_ROW_LENGTH,he),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,_n),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Xs),P.pixelStorei(P.UNPACK_SKIP_ROWS,vn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Lr),rt===0&&F.generateMipmaps&&P.generateMipmap(Le),mt.unbindTexture()},this.initRenderTarget=function(T){xt.get(T).__webglFramebuffer===void 0&&Ot.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ot.setTextureCube(T,0):T.isData3DTexture?Ot.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ot.setTexture2DArray(T,0):Ot.setTexture2D(T,0),mt.unbindTexture()},this.resetState=function(){A=0,E=0,C=null,mt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var hd={reef:{file:"sunlit-coral-reefs",title:"Sunlit Coral Reefs \u2460",start:1,end:124.64,gain:.86},reef2:{file:"sunlit-coral-reefs-2",title:"Sunlit Coral Reefs \u2461",start:.9,end:85.2,gain:.95},abyss:{file:"sunlit-abyss",title:"Sunlit Abyss",start:2.84,end:214.64,gain:.81},arc:{file:"blue-arc-reef",title:"Blue Arc \xB7 \uC0B0\uD638 \uC815\uC6D0",start:.24,end:72.24,gain:.73},open:{file:"blue-arc-sea",title:"Blue Arc \xB7 \uBA3C\uBC14\uB2E4",start:.24,end:72.24,gain:.81}};function ud(n,t,e){return n!=="auto"?n:e==="night"||["\uACE0\uB300 \uBC14\uB2E4","\uBA3C\uBC14\uB2E4","\uACE0\uB798 \uD574\uC5ED"].includes(t)?"abyss":"reef"}function fd(n,t,e){let i=n.createGain();i.connect(t);let s=null,r=null;function o(){if(!s)return;let{source:l,gain:c}=s;c.gain.setTargetAtTime(0,n.currentTime,.34),l.stop(n.currentTime+2.5),s=null}async function a(l){if(r?.key===l)return;if(r?.abort.abort(),r=null,l==="water"){o(),e("\uBC14\uB2E4 \uC18C\uB9AC\uB9CC",!1);return}if(s?.key===l){e(hd[l].title,!0);return}let c=hd[l],h={key:l,abort:new AbortController};r=h,e(c.title+" \uBD88\uB7EC\uC624\uB294 \uC911",!!s);try{let u=await fetch("./assets/"+c.file+".mp3",{signal:h.abort.signal});if(!u.ok)throw new Error("HTTP "+u.status);let f=await u.arrayBuffer();if(r!==h)return;let d=await n.decodeAudioData(f);if(r!==h)return;if(d.duration<c.end)throw new Error("Incomplete music file");let g=n.createBufferSource(),x=n.createGain();g.buffer=d,g.loop=!0,g.loopStart=c.start,g.loopEnd=c.end,g.connect(x).connect(i),g.onended=()=>{g.disconnect(),x.disconnect()};let m=n.currentTime;x.gain.value=0,x.gain.setTargetAtTime(c.gain,m,s?.54:.17),g.start(m,.24),o(),s={key:l,source:g,gain:x},e(c.title,!0)}catch(u){if(r!==h)return;console.warn(c.title,u),o(),e("\uC7AC\uC0DD \uC2E4\uD328 \xB7 \uACE1\uC744 \uB2E4\uC2DC \uC120\uD0DD\uD558\uC138\uC694",!1)}finally{r===h&&(r=null)}}return{select:a,volume(l){i.gain.setTargetAtTime(l,n.currentTime,.06)}}}var{floor:Ji,min:An,max:xe,sqrt:Il,abs:Fl,sin:He,cos:Nn}=Math;function Nl(n,t,e){let i=An(1,xe(0,(e-n)/(t-n)));return i*i*(3-2*i)}var po=4,We=512,Pl=We/2,Bl=class{constructor(t,e){this.sand=t,this.center=e,this.columns=[],this.heights=new Float32Array(We*We).fill(t-10)}column(t,e,i,s,r){this.columns.push({x:t,z:e,y:i,hi:s,r,owner:this})}add(t,e=t.geometry.index?.count??t.geometry.attributes.position.count){t.updateMatrix();let i=t.geometry.attributes.position.array,s=t.matrix.elements,r=this.heights,o=t.geometry.index?.array;for(let a=0;a<e;a+=3){let l=o?xe(i[3*o[a]+1],i[3*o[a+1]+1],i[3*o[a+2]+1]):xe(i[3*a+1],i[3*a+4],i[3*a+7]);if(l<=this.sand)continue;let c=We,h=0,u=We,f=0;for(let d=a;d<a+3;d++){let g=3*(o?o[d]:d),x=Ji((s[0]*i[g]+s[8]*i[g+2]+s[12]-this.center)*po)+Pl,m=Ji((s[2]*i[g]+s[10]*i[g+2]+s[14])*po)+Pl;c=An(c,x),h=xe(h,x),u=An(u,m),f=xe(f,m)}c=xe(0,c),h=An(h,We-1);for(let d=xe(0,u);d<=An(f,We-1);d++)for(let g=d*We+c;g<=d*We+h;g++)r[g]=xe(r[g],l)}}bake(){let t=this.heights,e=1/po,i=Math.SQRT2*e;for(let s of[1,-1]){let r=s>0?We+1:t.length-We-2;for(let o=r;o>=We+1&&o<t.length-We-1;o+=s){let a=o-s*We;t[o]=xe(t[o],xe(t[o-s],t[a])-e,xe(t[a-1],t[a+1])-i)}}}at(t,e){let i=(t-this.center)*po+Pl-.5,s=e*po+Pl-.5,r=Ji(i),o=Ji(s);if(r<0||o<0||r>=We-1||o>=We-1)return this.sand-10;let a=o*We+r,l=this.heights,c=l[a]+(i-r)*(l[a+1]-l[a]),h=l[a+We]+(i-r)*(l[a+We+1]-l[a+We]);return c+(s-o)*(h-c)}},Ph=new WeakMap;function Jx(n,t){if(Ph.has(n))return Ph.get(n);let e=n.attributes.position.array,i=n.boundingBox,s=t==="turtle"?n.attributes.tint.array:null,r=i.max.x-i.min.x,o=r/(t==="ribbon"?20:t==="ray"||t==="marlin"?15:t==="mola"?6:11),a=new Map;for(let c=0;c<e.length;c+=3){let h=e[c],u=e[c+1],f=e[c+2],d=s&&s[c]===3,g=Math.round(h/o)+64*Math.round(u/o)+4096*Math.round(f/o)+(d?1e6:0),x=a.get(g);x||(x={x:h,y:u,z:f,u:h,v:u,w:f,q:0,n:0},a.set(g,x)),d&&(x.q+=s[c+2],x.n++),x.x=An(x.x,h),x.y=An(x.y,u),x.z=An(x.z,f),x.u=xe(x.u,h),x.v=xe(x.v,u),x.w=xe(x.w,f)}let l=[];for(let{x:c,y:h,z:u,u:f,v:d,w:g,q:x,n:m}of a.values()){let p=.5*Math.hypot(f-c,d-h,g-u)+r*.012;l.push({x:(c+f)/2,y:(h+d)/2,z:(u+g)/2,r:p,flipper:m?x/m:null})}return Ph.set(n,l),l}function pd(n,t){let{o:e}=n,i=Jx(e.geometry,t).map(s=>md(s,s.r*e.scale.x+.05));return gd(t,i)}function md(n,t){return{local:n,r:t,offset:new N,x:0,y:0,z:0,hi:0,owner:null}}function gd(n,t){let e=t.reduce((s,r)=>xe(s,r.r),0),i={kind:n,balls:t,shift:new N,drift:new N,time:-1,margin:An(.24,.023+e*.6)};for(let s of t)s.owner=i;return i}function Dh(n,t=.235){return gd("fish",[-.38,-.035,.31].map((e,i)=>md({x:e*n,y:0,z:0},n*(i===1?t:xe(.219,t*.9))+.024)))}function Kx(n,t,e,i){let s=e*21,r=i*(1.86+.093*Nn(s))+s,o=Math.sign(n.z),a=r+.106*o+.18*He(r*.51),l=.08+.92*Nl(-.79,.33,He(r*.296+.8)),c=Nl(.08,.52,t),h=a-.76*t*t,u=(-.1+.64*l*Nn(h-.42))*c,f=.2+.06*He(t*3)-.155*t*t,d=n.x-f,g=n.y+.028;n.x=f+d*Nn(u)-g*He(u),n.y=-.028+d*He(u)+g*Nn(u);for(let S=3;S>=0;S--){let M=.094+.385*S/4,v=a-1.26*S/4,w=S===0?-.19+l*(.87*He(v)+.095*He(2*v)):.061-l*.26*Nn(v),A=o*w*Nl(-.036,.04,Fl(n.z)-M),E=n.y+.026,C=n.z-o*M;n.y=-.026+E*Nn(A)+C*He(A),n.z=o*M-E*He(A)+C*Nn(A)}let x=o*c*(.12+.24*l*Nn(h-.3)),m=n.x-.194,p=n.z-.09*o;n.x=.194+m*Nn(x)-p*He(x),n.z=.09*o+m*He(x)+p*Nn(x)}function jx(n,t,e){let i=n.kind,s=t.scale.x,r=t.userData.spine;if(i==="fish"){let{x,y:m,z:p,w:S}=t.quaternion,M=1-2*(m*m+p*p),v=2*(x*m+S*p),w=2*(x*p-S*m);for(let A of n.balls)A.offset.set(M*A.local.x,v*A.local.x,w*A.local.x);return}let o=t.geometry.userData.stroke,a=t.userData.attack,l=i==="whale",c=i==="blue",h=i==="orca",u=i==="mega",f=i==="shark"||l||c||i==="ribbon",d=0,g=0;if(o)d=e*o[0]*(.98+.056*He(s*47))+s*194+.34*He(e*1.36+s);else if(f){let x=a?2.42:l?.89:c?.66:2.74;g=a?.104*(1+a.y*.63):l?.099:c?.071:.086,d=e*x*(.92+.12*He(44*s))+s*188+.37*He(.99*e+s*22)}else(u||h||i==="liv")&&(d=e*(h?1.65:u?1.17:.92)+.54*He(.53*e)+(h?1.3:u?2.7:.7),g=(u?.082:h?.102:.078)*(.74+.26*Nn(.47*e)));for(let x of n.balls){let{x:m,y:p,z:S}=x.local,M=x.offset.set(m,p,S);if(o){let v=.5-m,w=xe(0,v-o[2]);M.z+=o[1]*(w*w+.009)*He(d-o[3]*v)}else if(i==="turtle"&&x.local.flipper!==null)Kx(M,x.local.flipper,s,e);else if(i==="ray"){let v=Fl(S)/1.79,w=xe(0,-m);M.y+=.758*v*v*He(e*1.19-2.7*v+m*.72+t.position.x*.11)+r.z*w*w*.13,M.z+=r.w*w*w*.15+.24*Nl(.9,3.6,w)*Nn(e*1.2+m)}else if(f){let v=.5-m,w=g*(xe(0,v-.125)**2+.035)*He(d-v*(i==="ribbon"?11.2:5.5)+(a?.z||0));if(a){let A=m>0?r.x:r.z,E=m>0?r.y:r.w;M.x-=2*m*(A*p+E*(S+w))+4*m*m*m*(A*A+E*E)/6,M.y+=m*m*A,M.z+=w+m*m*E}else i==="ribbon"?M.z+=w+.028*He(5*e-v*21)*v:M.y+=w}else if(u||h||i==="liv"){let v=.5-m,w=g*xe(0,v-.22)**2*He(d-v*5.5+(a?.z||0));u?M.z+=w*(1+.49*a.y):M.y+=w}M.multiplyScalar(s),M.applyQuaternion(t.quaternion)}}var dd=.32,Ol=72,Lh=Ol*Ol,Ll=n=>Ji((n-26)/2)+36,Dl=n=>Ji(n/2)+36,Ul=n=>Ji(n/2)+3,zl=class{constructor(t,e,i,s,r){this.terrain=t,this.radius=e,this.base=i,this.wall=s,this.surface=r,this.bins=new Array(Lh*10).fill(null),this.used=[],this.push=new N,this.home=new N,this.start=new N,this.best=new N,this.step=new N}begin(t){for(let i of this.used)i.length=0;this.used.length=0;let e=xe(0,t-(this.time??t));this.time=t,this.dt=e,this.decay=Math.exp(-6*e),this.blend=1-Math.exp(-14*e);for(let i of this.terrain.columns)this.insert(i)}insert(t){let{x:e,y:i,z:s}=t,r=t.r+dd,o=Ll(e+r),a=Dl(s+r),l=Ul(t.hi+r);for(let c=Ul(i-r);c<=l;c++)for(let h=Dl(s-r);h<=a;h++){let u=c*Lh+h*Ol;for(let f=Ll(e-r);f<=o;f++){let d=this.bins[u+f]??=[];d.length||this.used.push(d),d.push(t)}}}reserve(t,e){for(let i of t.balls)i.x=e.x+i.offset.x,i.hi=i.y=e.y+i.offset.y,i.z=e.z+i.offset.z,this.insert(i)}altitude(t,e){let i=-1/0,s=1/0;for(let r of t.balls){let o=e.x+r.offset.x,a=e.z+r.offset.z,l=r.r,c=this.terrain.at(o,a);i=xe(i,xe(this.terrain.sand+l+.1,c+.21+1.48*l)-r.offset.y),s=An(s,this.surface-l-r.offset.y)}return e.y=An(s,xe(i,e.y)),s}bounds(t,e){let i=this.altitude(t,e),s=e.x,r=e.z;for(let o of t.balls){let a=e.x+o.offset.x-this.radius,l=e.z+o.offset.z,c=Il(a*a+l*l),h=c-this.radius,u=xe(0,e.y+o.offset.y-this.base),f=this.wall+o.r;if(h*h+u*u>=f*f)continue;let d=Il(f*f-h*h)-u;if(u>Fl(h)*.65&&e.y+d<=i)e.y+=d;else{let g=(Math.sign(h)||1)*(Il(f*f-u*u)-Fl(h))/c;e.x+=a*g,e.z+=l*g}}(e.x!==s||e.z!==r)&&this.altitude(t,e)}contact(t,e,i,s=0){let r=0;for(let o of t.balls){let a=o.r+s,l=e.x+o.offset.x,c=e.y+o.offset.y,h=e.z+o.offset.z,u=xe(0,a-dd),f=Ll(l+u),d=Dl(h+u),g=Ul(c+u);for(let x=Ul(c-u);x<=g;x++)for(let m=Dl(h-u);m<=d;m++){let p=x*Lh+m*Ol;for(let S=Ll(l-u);S<=f;S++){let M=this.bins[p+S];if(M)for(let v=0;v<M.length;v++){let w=M[v];if(w.owner===i)continue;let A=l-w.x,E=c-An(w.hi,xe(w.y,c)),C=h-w.z,_=a+w.r-r,y=A*A+E*E+C*C;if(_<=0||y>=_*_)continue;let I=Il(y);r=a+w.r-I,I<1e-7?this.push.set(0,1,0):this.push.set(A/I,E/I,C/I)}}}}return r}separate(t,e,i,s=0,r=0){for(let o=0;o<14;o++){this.bounds(t,e);let a=this.contact(t,e,i,s);if(a<1e-4||o===13)return a;if(s){e.addScaledVector(this.push,xe(a-s+.001,An(a,s)*r)),s=0;continue}e.addScaledVector(this.push,a+.006)}}detour(t,e,i,s){this.best.copy(e);let r=xe(.026,s*.7,t.balls[0].r*.32),o=1/0;for(let a=0;a<36;a++){let l=r*2**Ji(a/6),c=a%2?1:-1;if(l*l>o)break;e.copy(this.start),a%6<2?e.x+=c*l:a%6<4?e.z+=c*l:e.y+=c*l;let h=this.separate(t,e,i);if(h<1e-4){let u=e.distanceToSquared(this.start);if(u<o&&(o=u,this.best.copy(e)),u<r*r*1.2)break}else o===1/0&&h<s&&(this.best.copy(e),s=h)}e.copy(this.best)}place(t,e,i=null){let s=e.position,r=this.time-t.time;jx(t,e,this.time),this.home.copy(s);let o=r>=0&&r<.16;if(o&&(t.shift.lengthSq()>1e-12||t.drift.lengthSq()>1e-10)){let h=i?16:6,u=!i&&this.dt===r?this.decay:Math.exp(-r*h);this.step.copy(t.shift).multiplyScalar((1+h*r)*u-1).addScaledVector(t.drift,r*u);let f=r*(i?8:1.75);this.step.lengthSq()>f*f&&this.step.setLength(f),s.add(t.shift).add(this.step)}this.start.copy(s);let a=o&&r>0&&!i?t.margin:0,l=r===this.dt?this.blend:a?1-Math.exp(-r*14):0,c=this.separate(t,s,i,a,l);c>=1e-4&&this.detour(t,s,i,c),t.time=this.time,o?r>0&&(t.drift.subVectors(s,this.home).sub(t.shift).multiplyScalar(1/r),t.drift.lengthSq()>4&&t.drift.setLength(2)):t.drift.set(0,0,0),t.shift.subVectors(s,this.home),this.reserve(t,s)}};function Fn(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Ve,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=xd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=xd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function xd(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ke(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var kl=n=>new ws(n.map(t=>new N(...t)),!1,"catmullrom",.32),{PI:Uh,sin:Nh,cos:Fh,exp:_d}=Math,vd={clown:{origin:[263,1058,752],eye:[329,1022,21],stroke:[13.2,.152,.18,5.9],body:[[264,1048,1056,1],[271,1033,1076,16],[286,1013,1096,32],[309,990,1119,52],[337,976,1137,66],[379,951,1154,79],[420,929,1167,87],[469,908,1176,90],[534,892,1173,86],[595,893,1169,79],[653,906,1177,68],[717,907,1154,54],[764,973,1129,39],[807,1e3,1115,26],[845,1001,1121,18],[874,1019,1108,5]],fins:[[[458,918,648,922],[473,886,632,892],[495,862,604,868],[534,850,565,852]],[[676,933,812,1001],[714,902,839,974],[758,888,823,917],[784,890,804,899]],[[608,1157,772,1110],[657,1180,816,1142],[706,1209,802,1190],[745,1216,770,1211]],[[836,1008,836,1117],[879,991,879,1138],[929,962,929,1163],[967,966,967,1161],[996,999,996,1122],[1013,1057,1013,1079]]],paired:[[[437,1073,78,461,1125,65],[487,1044,99,499,1144,88],[547,1011,118,547,1148,113],[572,1036,131,574,1126,129],[584,1072,137,584,1099,137]],[[454,1162,542,1157],[481,1213,571,1190],[516,1240,564,1231],[534,1245,549,1245]]]},marlin:{origin:[6,242,1243],eye:[281,240,12],stroke:[5.56,.164,.29,5.8],body:[[6,251,252,1],[72,248,253,2.1],[145,244,253,3.9],[187,239,254,7],[218,234,260,12],[256,224,277,21],[284,213,289,31],[316,193,299,41],[356,168,307,53],[422,154,312,60],[505,156,315,62],[584,165,318,59],[682,174,313,51],[766,182,311,43],[862,191,291,32],[952,201,274,22],[1008,213,260,16],[1059,218,254,12],[1100,214,256,5]],fins:[[[345,174,949,202],[364,132,772,166],[389,73,586,132],[414,27,478,90],[433,10,433,24]],[[948,204,1001,213],[966,193,977,201],[979,189,976,194]],[[765,307,857,290],[798,329,827,313],[849,354,838,341]],[[944,272,1007,260],[966,279,978,272],[980,282,976,278]],[[1050,235,1134,235],[1080,205,1134,210],[1126,143,1160,150],[1185,81,1208,87],[1246,52,1237,57]],[[1050,236,1134,235],[1084,275,1138,265],[1136,333,1164,318],[1181,373,1212,379],[1246,406,1233,399]]],paired:[[[392,265,46,411,278,47],[434,266,95,453,290,86],[501,271,148,512,289,144],[568,287,203,562,288,197]]]},tuna:{origin:[37,641,1203],eye:[154,635,24],stroke:[7.71,.184,.315,5.21],body:[[39,644,649,2],[48,635,678,15],[71,618,696,30],[100,596,717,46],[136,573,736,63],[167,558,747,76],[225,534,765,93],[302,507,782,111],[389,487,795,123],[472,475,798,125],[560,477,794,120],[658,487,783,109],[743,511,768,92],[839,548,736,67],[940,590,695,43],[1027,621,663,25],[1067,626,657,21],[1110,620,663,8]],fins:[[[398,489,668,489],[424,448,570,457],[451,413,516,421],[486,388,490,400]],[[697,502,802,534],[738,476,782,495],[776,453,792,470],[807,444,800,453]],[[744,763,847,731],[784,786,820,762],[851,815,838,802]],[[1059,640,1163,641],[1095,610,1174,598],[1144,526,1194,536],[1196,476,1218,485],[1237,457,1227,466]],[[1060,640,1163,640],[1097,681,1171,686],[1150,773,1186,754],[1202,829,1217,824],[1232,849,1224,838]]],paired:[[[358,641,106,385,658,108],[424,625,161,441,681,157],[498,623,192,510,651,187],[560,638,215,555,638,212]],[[398,788,475,787],[439,804,473,798],[507,814,494,809]]]}};function Qx(n,t,e,i){let{origin:[s,r,o],eye:[a,l,c],body:h,fins:u,paired:f,stroke:d}=vd[n],g=n==="clown",x=n==="marlin",m=[];function p(E,C,_,y){let I=[],D=[],O=t(C,_,(z,Y)=>{let[W,K,G,it=W,ht=K]=y(z,Y);return D.push(it/1254,ht/1254),I.push(E,z,Y),[(s+.5*o-W)/o,(r-K)/o,G/o]});O.setAttribute("uv",new jt(D,2)),O.setAttribute("tint",new jt(I,3)),m.push(O)}let S=kl(h.map(([E,C,_])=>[E,C,_])),M=kl(h.map(E=>[E[3],0,0]));p(0,140,52,(E,C)=>{let{x:_,y,z:I}=S.getPoint(E),D=2*Uh*C,O=(y+I+(y-I)*Fh(D))*.5,z=((_-a)**2+(O-l)**2)/(c*c),Y=c*(.215*_d(-z*1.42)-.066*_d(-((z-1.08)**2)*3.6)),W=M.getPoint(E).x*Nh(D)+Y*Math.sign(Nh(D)),K=Math.min((I-y)*.26,g?3:x&&_<212?1.6:4.5),G=Math.max(s+(x?14:7),_),it=O-K*Fh(D);return!g&&!x&&_<85&&(it+=Math.min(11,Math.max(0,657-it)*.27)*(1-(_-39)/46)),[_,O,W,G,it]});function v(E,C,_,y,I=24){let D=kl(E.map(z=>z.length===6?z.slice(0,3):[z[0],z[1],C?o*.025:0])),O=kl(E.map(z=>z.length===6?z.slice(3):[z[2],z[3],C?o*.048:0]));p(_,I,_===3?6:16,(z,Y)=>{let W=.5-.5*Fh(2*Uh*Y),K=D.getPoint(z),G=O.getPoint(z),it=K.clone().lerp(G,W),ht=K.clone().lerp(G,.078+W*.844),bt=y*Nh(2*Uh*Y)*(1-.91*z);return[it.x,it.y+(C?bt:0),C?C*it.z:bt,ht.x,ht.y]})}for(let E of u)v(E,0,1,o*.005);for(let E of[-1,1]){for(let C of f)v(C,E,2,o*.0064);x&&v([[403,297,16,431,297,9],[503,328,41,517,322,39],[658,328,62,652,325,61]],E,4,2.8)}n==="tuna"&&[[[811,535],[845,549],[881,563],[914,578],[946,591],[977,603],[1005,615],[1031,621],[1051,626]],[[847,733],[878,721],[917,704],[951,692],[981,679],[1008,669],[1034,663],[1053,659]]].forEach((C,_)=>C.forEach(([y,I],D)=>{let O=1-D/C.length,z=(_?1:-1)*(5+12*O);v([[y-14*O-5,I-.37*z,y+12*O+3,I-.64*z],[y,I+z*.62,y+6*O,I+z*.25],[y+6*O,I+z,y+5*O,I+.83*z]],0,3,2.3,6)}));let w=Fn(m);w.userData.stroke=d,w.computeBoundingSphere(),w.boundingSphere.radius+=.085;let A={hideMap:{value:i}};return[w,e(e_(g,x,a,l,c),t_(d,g),{},A,"uniform sampler2D hideMap;")]}function yd(n,t,e){return Object.keys(vd).map(i=>Qx(i,n,t,e))}function t_(n,t){let[e,i,s,r]=n;return`
 float scale=length(modelMatrix[0].xyz);
 float cycle=t*${e}*(.98+.056*sin(scale*47.))+scale*194.+.34*sin(t*1.36+scale);
 float along=.5-p.x;
 float q=max(0.,along-${s});
 float arg=cycle-${r}*along;
 float flex=${i}*(q*q+.009);
 float slope=${i}*2.*q*sin(arg)-${r}*flex*cos(arg);
 p.z+=flex*sin(arg);
 norm.x+=slope*norm.z;
 if(B.x>1.5 && B.x<2.5){
  float pulse=sin(cycle*${t?".71":".36"}-1.3*B.y+sign(L.z)*.21);
  p.z+=sign(L.z)*B.y*B.y*pulse*${t?".045":".013"};
  p.y+=B.y*pulse*${t?".019":".008"};
 }
 `}function e_(n,t,e,i,s){return`
 vec2 px=U*1254.;
 vec3 base=texture(hideMap,U).rgb;
 float iris=0.;
 float shade=1.;
 if(B.x<.5){
  ${n?`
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
  vec2 eye=(px-vec2(${e}.,${i}.))/${s}.;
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
   base=mix(base,${n?"vec3(.183,.119,.094)":t?"vec3(.075,.129,.218)":"vec3(.186,.214,.232)"},fade);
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
 col=base*shade*(1.+.074*grain)*vec3(${n?"1.06,.98,.94":".865,.978,1.066"})*(light+ripple*(.096+.65*facing));
 col+=vec3(.62,.868,1.)*(.13*rim+sheen*${n?".054":".177"}+sparkle*.162)*(1.-iris*.8);
 col+=vec3(.64,.83,.91)*iris*pow(sat(dot(ref,sun)),89.)*.26;
 col=bounceLight(col,norm,rd);
 vec3 transmission=exp(-vec3(.082,.046,.033)*max(0.,d-2.47));
 col=mix(water(rd),col,transmission)+rays(rd,d)*.79;
 `}var Pt=n=>document.getElementById(n),Ri=Pt("ocean"),Ud=Ri.getContext("webgl2",{antialias:!0,alpha:!1,powerPreference:"high-performance"});if(!Ud)throw Pt("loading").hidden=!0,Pt("fail").hidden=!1,Error("WebGL 2");var En=new Cl({canvas:Ri,context:Ud,antialias:!0}),Ii=new fr,Wt=new Qe(66,1,.035,85),{sin:L,cos:J,PI:_e,abs:Bt,pow:mn,sqrt:gn,exp:Ue,max:se,min:Ee}=Math,Dt=2*_e,n_=N,Ft=(...n)=>new n_(...n),Nd=(...n)=>new ie(...n),i_=[1,1,1],Md=113,Rn=()=>(Md=Math.imul(1664525,Md)+1013904223>>>0)/4294967296,pt=(n,t)=>n+(t-n)*Rn(),Ze=n=>n[Math.floor(Rn()*n.length)],ec=(n,t)=>n.map(e=>e*t),Yt=(n,t,e)=>n+(t-n)*e,Et=(n,t,e)=>se(n,Ee(t,e)),ot=26,Me=ot*Dt,me=(n,t,e)=>Ft(ot-(ot-t)*J(n/ot),e,-(ot-t)*L(n/ot));function On(n,t,e){let i=[],s=[],r=[],o=new Ve;for(let a=0;a<=t;a++)for(let l=0;l<=n;l++){let c=i.length/3;i.push(...e(l/n,a/t)),s.push(l/n,a/t),l*a&&r.push(c-n-2,c-n-1,c,c-n-2,c,c-1)}return o.setAttribute("position",new jt(i,3)),o.setAttribute("uv",new jt(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function zn(n,t=i_){let e=n.attributes.position,i=[];for(let s=0;s<e.count;s++)i.push(...typeof t=="function"?t(e.getX(s),e.getY(s),e.getZ(s),s):t);return n.setAttribute("tint",new jt(i,3)),n}function cs(n,t,e=Ii){let i=new en(n,t);return e.add(i),i}function s_(){let t=new Uint8Array(1048576);for(let i=0;i<t.length;i++)t[i]=Rn()*256;let e=new dr(t,512,512);return e.wrapS=e.wrapT=Hi,e.generateMipmaps=!0,e.minFilter=Va,e.magFilter=Sn,e.needsUpdate=!0,e}var r_=s_(),Kh={value:0},Gh={value:Nd(0,0)},So={mood:Gh,t:Kh,randomMap:{value:r_},lightMap:{value:null}},Fd=`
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
`,Bd=new wn(768,768,{wrapS:Hi,wrapT:Hi,depthBuffer:!1,generateMipmaps:!0,minFilter:Va}),jh=new fr,Od=new bs,zd=new nn({uniforms:{t:Kh,randomMap:So.randomMap},vertexShader:Fd+`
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
}`,transparent:!0,blending:Es,side:pn,depthWrite:!1});zd.forceSinglePass=!0;cs(new Xi(2,2,300,300),zd,jh).frustumCulled=!1;So.lightMap.value=Bd.texture;var o_=Fd+`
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
`,ql={value:0};function Vn(n,t="",e={},i={},s=""){return new nn({uniforms:{...So,...i,picking:ql,pickKey:{value:0}},side:pn,vertexShader:`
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
}`,fragmentShader:o_+s+`
uniform float picking;
flat varying float objectKey;
void main(){
 vec3 rd=normalize(P-cameraPosition),norm=normalize(N);
 if(dot(norm,rd)>0.)norm=-norm;
 float d=distance(P,cameraPosition);
 float top=sat(norm.y);
 float facing=max(0.,dot(norm,sun));
 vec3 col=B;float alpha=1.;
 ${n}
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
}`,...e})}var kd=cs(new Ts(60,48,30),Vn(`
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
`));kd.renderOrder=2;var a_=Vn(`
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
`),Vd=Vn(`
 float spec=pow(1.-abs(dot(norm,rd)),3.);
 vec3 r=reflect(rd,norm);
 float shine=pow(sat(dot(normalize(r),sun)),18.);
 float s=fb(P.xz*.8+P.y);
 col=vec3(.19,.68,.84)*(.13+s*.46)+vec3(.5,.87,1.)*shine;
 alpha=min(.64,.036+spec*.69+.13*shine);
`,"",{transparent:!0,depthWrite:!1,side:pn});Vd.forceSinglePass=!0;var ks=[],Wh=2.55,nc=.96,Hd=31,Oe=Me/Hd,ze=3.44;function wr(n,t,e,i,s){ks.push(zn(On(600,1,(a,l)=>me(a*Me,Yt(n,e,l),Yt(t,i,l))),[s,0,0]));let r=ks.at(-1),o=r.attributes.uv;for(let a=0;a<o.count;a++)o.setXY(a,o.getX(a)*Me+1.2,o.getY(a)*Math.hypot(e-n,i-t))}wr(-2.32,0,2.32,0,0);function bd(n,t,e,i,s,r,o,a){let l=new yi(i,s,r).translate(n,t,e).rotateY(-a/ot);l.translate(...me(a,0,0)),ks.push(zn(l,[o,0,0]))}for(let n of[-1,1]){let t=2.27*n;wr(t,-.1,t,.92,.2),wr(t,.92,n*2.69,.92,.5),wr(n*2.69,.92,n*2.69,-3.8,.2),wr(t,.035,t-n*.018,.04,.5),wr(t,.86,t-n*.02,.876,.5);for(let[e,i,s]of[[2.27,.94,.042],[2.53,.97,.032],[2.635,.965,.042],[2.26,.064,.013]])ks.push(zn(On(600,10,(r,o)=>me(r*Me,n*e+s*J(o*Dt),i+s*L(o*Dt))),[.5,0,0]));for(let e=-1.2;e<Me-1.2;e+=4.4)bd(t-n*.02,.29,0,.048,.17,.246,.6,e),bd(t-n*.049,.29,0,.016,.103,.188,1,e)}for(let n=0;n<Hd;n++){let t=n*Oe+ze;for(let[e,i,s,r]of[[2.545,0,.034,.042],[2.517,.036,.009,.009],[2.517,-.036,.009,.009]]){let o=On(90,10,(a,l)=>{let c=e+s*J(l*Dt);return me(t+r*L(l*Dt),c*J(a*_e),nc+c*L(a*_e))});ks.push(zn(o,[.5,0,0]))}}function l_(){let n=Array.from({length:16},()=>[]);for(let t of ks){let e=t.attributes.position,i=t.index.array,s=new Map;for(let r=0;r<i.length;r+=3){let o=i[r],a=Math.atan2(-e.getZ(o),ot-e.getX(o)),l=Math.floor((a/Dt+1)*n.length)%n.length,c=s.get(l);c||(c={ids:new Map,triangles:[]},s.set(l,c));for(let h=r;h<r+3;h++){let u=i[h];c.ids.has(u)||c.ids.set(u,c.ids.size),c.triangles.push(c.ids.get(u))}}for(let[r,{ids:o,triangles:a}]of s){let l=new Ve;for(let[c,h]of Object.entries(t.attributes)){let u=h.itemSize,f=new Float32Array(u*o.size);for(let[d,g]of o)for(let x=0;x<u;x++)f[u*g+x]=h.array[u*d+x];l.setAttribute(c,new ke(f,u))}n[r].push(l.setIndex(a))}}for(let t of n)cs(Fn(t),a_);ks.length=0}l_();cs(On(400,76,(n,t)=>me(n*Me,2.55*J(t*_e),nc+2.55*L(t*_e))),Vd).renderOrder=5;function $e(n){let t=new ws(n.map(([e,i,s=0])=>Ft(e,i,s)),!1,"catmullrom",.43);return e=>t.getPoint(e)}function c_(n,t,e,i,s,r,o,a,l=0){let c=new Ts(1,18,12).scale(s,r,o).rotateZ(l).translate(t,e,i);n.push(zn(c,a))}var h_=[.108,.206,.279];var u_=[.018,.044,.063],Gd=(n,t,e)=>n.map((i,s)=>Yt(i,t[s],e)),f_=`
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
`;function d_(){let n=[],t=$e([[0,1.04,-.91],[.14,.993,-.84],[.28,.75,-.712],[.52,.377,-.51],[.73,-.022,-.395],[.94,-.379,-.47],[1,-.48,-.48]]);function e(o,a){let{x:l,y:c,z:h}=t(Bt(o)),u=Yt(h,c,.5+.5*J(a)),f=.022*(1-l)+.191*Ue(-l*l*28)+.065*(1-l);return Ft(u,f*L(a)+.085*(1-l)*J(a)+.09*l*l,Math.sign(o)*1.79*l)}let i=196,s=208,r=On(i,s,(o,a)=>{let l=o*2-1,c=a*Dt,h=e(l*(.56+.44*l*l),c);if(L(c)<0&&h.x>.05){let u=Bt(h.z),f=h.x,d=f-(.775-.009*J(u*31)-.018*(u/.143)**2),g=se(0,1-(u/.151)**2);h.y+=.025*Ue(-(d*d)/76e-5)*g,h.y+=.016*Ue(-((f-.848)**2/59e-5+(u-.106)**2/87e-5));for(let x=0;x<5;x++){let m=(u-(.213-.008*x))/(.108-.009*x),p=f-(.592-.091*x-.018*m+.013*m*m);h.y+=.009*Ue(-p*p/32e-5)*se(0,1-m*m)}}return h});n.push(zn(r,(o,a,l,c)=>{let h=L(Dt*Math.floor(c/(i+1))/s);return Gd([.843,.867,.816],[.082,.17,.221],Et(0,1,.68+h*3.1+Bt(l)*.11))}));for(let o of[-1,1])c_(n,.739,.147,o*.242,.08,.055,.052,u_);return n.push(zn(On(54,9,(o,a)=>Ft(-.56-o*2.93,-.092+.11*L(5*o)+.14*o,(.009+.076*mn(1-o,6))*L(a*Dt)+.17*L(6*o)*o).add(Ft(0,(.009+.076*mn(1-o,6))*J(a*Dt),0))),h_)),Fn(n)}var p_=d_(),Xh=Vn(`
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
 `+f_,`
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
`+Xh.vertexShader;var m_="./assets/tip.png",g_="./assets/reef.png",x_="./assets/sharks.png",__="./assets/mola.png",v_="./assets/oceanic.png",Wd=[],y_=new so;function Hn(n,t,e){let i;return Wd.push(new Promise((s,r)=>{i=y_.load(n,o=>{Pt("loaded").value++,s(o)},void 0,r)})),i.flipY=!1,i.anisotropy=4,{tex:i,w:t,h:e}}var Xd=Hn(g_,1254,1254),Qh=Hn(m_,2172,724),qd=Hn(x_,1774,887),Yd=Hn(__,1536,1024),Zd=Hn(v_,2172,724),M_="./assets/turtle.png",b_="./assets/chelonia.png",S_=Hn(b_,1254,1254),w_=Hn(M_,1254,1254),T_="./assets/blue.png",A_=Hn(T_,2172,724),E_="./assets/giants.png",C_="./assets/liv.png",$d=Hn(E_,1774,887),R_=Hn(C_,2172,724),I_="./assets/livhead.png",P_=Hn(I_,1536,1024),L_=Hn("./assets/gallery-fish.png",1254,1254),D_=Promise.all(Wd);function Jd(n,t,e,i,s,r,o,a,l,c){let h={white:[.65,.045,[[144,308],[148,304],[156,300],[166,297],[180,293],[196,290],[210,287],[217,287.5],[229,292],[241,297],[254,301]]],hammer:[.58,.03,[[133,760],[139,756],[154,753],[171,751],[184,752],[197,754],[213,759],[225,763]]],tip:[.59,.032,[[135,474],[151,474],[170,475],[192,476],[216,480],[235,483],[253,486],[273,491],[288,495]]],mega:[.58,.052,[[114,739],[120,738],[145,734],[169,732],[184,733],[201,737],[218,744],[234,748]]]}[a],[u,f,d]=h,[g,x]=d[0],[m,p]=d.at(-1),S=(s-m)/o,M=(r-p)/o,v=[S,M,u,f,(s-g)/o,(r-x)/o,{white:.031,tip:.021,hammer:.014,mega:.021}[a],a==="mega"?.012:0],w=a==="mega";function A(et){let V=0,H=1;for(let Q=0;Q<24;Q++){let nt=(V+H)/2;e(nt).x<et?V=nt:H=nt}return(V+H)/2}let E=A(g),C=A(m),_=32,y=_+48,I=[];for(let et=0;et<=y+l;et++){let V=et<_?E*et/_:et<=y?Yt(E,C,((et-_)/(y-_))**1.65):Yt(C,1,(et-y)/l),{x:H,y:Q,z:nt}=e(V),at=nt,Mt=H-g;if(Mt<0)w?at=Yt(nt,x+.52*Mt,It(-62,0,Mt)):at+=(x-e(E).z)*se(0,1+Mt/38)**2;else if(Mt<78){let xt=Mt/78;at=Yt(x+gn(Mt)*(w?7.5:a==="tip"?5.75:4.75),nt,xt*xt*(3-2*xt))}let Kt=1;for(;Kt<d.length-1&&d[Kt][0]<H;)Kt++;let[P,qt]=d[Kt-1],[Ct,yt]=d[Kt],mt=Yt(qt,yt,Et(0,1,(H-P)/(Ct-P))),ae=et<=_?.5:Yt(Math.acos(Et(-1,1,1-2*(mt-Q)/se(.01,at-Q)))/Dt,.25,Et(0,1,(H-m)/120));I.push({u:V,x:H,top:Q,base:nt,bottom:at,seam:mt,cut:ae})}function D(et,V,H){let{u:Q,x:nt,top:at,base:Mt,bottom:Kt,seam:P}=I[et],qt=i(Q,V),Ct=Yt(at,Kt,.5-.5*J(V*Dt)),yt=Bt(Ct-P),mt=et<_?0:Et(0,1,(m+4-nt)/12),xt=(w&&et<_?It(g-27,g,nt):mt)*se(0,1-yt/(w?22:6)),Ot=w?Et(0,1,(nt-232)/225)*Et(0,1,(1100-nt)/470):0;if(qt[1]=Ct+(Ct-681)*Ot*.165,w&&H<0){let Pe=.53*yt*Ue(-yt/23);qt[0]-=Pe*(1-It(g,g+54,nt))}return qt[6]=nt,qt[7]=Ee(Mt-1,Ct-H*xt*(w?13:4.5)),w&&Ct>708&&nt<211&&(qt[6]+=(211-nt)*It(708,734,Ct)*.91),qt[4]=mt*se(0,1-yt/(w?4.7:3.4)),qt}let O=et=>{t.at(-1).userData.jaw=et},z=I.length-1;for(let et of[1,-1]){let V=et>0?0:_;n(z-V,c,(H,Q)=>{let nt=V+Math.round((z-V)*H),at=I[nt].cut;return D(nt,et>0?(2*Q-1)*at:at+(1-2*at)*Q,et)},!1),O(et)}let Y=t.at(-1),W=[],K=Y.attributes.position;for(let et=0;et<K.count;et++){let V=Math.floor(et/(z-_+1))/c,H=K.getX(et),Q=Et(0,1,(v[4]-H)/.054),nt=L(_e*V);W.push(mn(se(0,nt),1.25)*Q*Q*(3-2*Q))}Y.userData.throat=W;let G=t.at(-2).attributes.normal,it=t.at(-1).attributes.normal;for(let et=y;et<=z;et++)for(let V of[0,1]){let H=et+V*c*(z+1),Q=et-_+(1-V)*c*(z-_+1),nt=Ft().fromBufferAttribute(G,H).add(Ft().fromBufferAttribute(it,Q)).normalize();G.setXYZ(H,...nt),it.setXYZ(Q,...nt)}let ht=[],bt=0;for(let et=_;et<=y;et++){let[V,H,Q]=D(et,I[et].cut,1),nt=ht.at(-1);nt&&(bt+=Math.hypot(V-nt.x,Q-nt.z)),ht.push({x:V,y:H,z:Q,distance:bt})}for(let et of[1,-1])n(y-_,w?48:32,(V,H)=>{let{x:Q,y:nt,z:at}=ht[Math.round(V*(y-_))],Mt=2*H-1,Kt=(1-Mt*Mt)*L(_e*V),P=w?1.85*L(55*V+4.4*Mt*Mt)*Kt:0;return[Q,nt-et*(Bt(at)*.15*Kt+P),at*Mt,5,V,Mt,s,r]},!1),O(et);for(let et of[1,-1])for(let V of[-1,1])n(y-_,w?8:12,(H,Q)=>{let nt=Math.round(H*(y-_)),{x:at,y:Mt,z:Kt,distance:P}=ht[nt],qt=ht[se(nt-1,0)],Ct=ht[Ee(nt+1,y-_)],yt=w&&nt===0?0:Math.atan2(Ct.x-qt.x,Ct.z-qt.z);if(w){let xt=1-.55*H*H,Ot=7.6*xt*Q,Pe=.45*J(.38*P+.3*et)+.15*L(.83*P),Ce=L(_e*Q)*(1.65+Pe)*xt;return[at+Ot*J(yt),Mt+et*(Ce+.74*Q),V*(Kt-Ot*L(yt)),7,H,Q,s,r]}let mt=(a==="white"?3.6:2.5)*(1-.57*H*H),ae=mt*(.62+J(Dt*Q));return[at+ae*J(yt),Mt+et*mt*(.14+.78*L(Dt*Q)),V*(Kt-ae*L(yt)),7,H,L(Dt*Q),s,r]},!1),O(et);let Xt=Math.round((y-_)*.44),le=ht.slice();for(let et=y+1;et<=y+2;et++){let[V,H,Q]=D(et,I[et].cut,1);le.push({x:V,y:H,z:Q})}for(let et of[-1,1])n(Xt+2,24,(V,H)=>{let Q=Math.round(V*(Xt+2)),nt=4*H*(1-H),at=.11*(y-_)*mn(nt,.56)*se(0,1-Q/Xt),Mt=y-_-Xt+Q+at,Kt=Ee(le.length-2,Math.floor(Mt)),P=le[Kt],qt=le[Kt+1],Ct=Yt(P.x,qt.x,Mt-Kt),yt=Yt(P.y,qt.y,Mt-Kt),mt=Yt(P.z,qt.z,Mt-Kt),ae=nt*(.035+.021*L(V*18-5*H)),xt=.012*se(0,Q-Xt);return[Ct,yt,et*mt*(1-ae-xt),8,H,V,s,r]},!1),O(2);let fe=w?9:a==="hammer"?13:11;for(let et of[-1,1])for(let V=-fe;V<=fe;V++){let H=(V+(et<0?.42:0))*.74/(fe+.5),Q=Bt(H)*bt,nt=1;for(;nt<ht.length-1&&ht[nt].distance<Q;)nt++;let at=ht[nt-1],Mt=ht[nt],Kt=(Q-at.distance)/(Mt.distance-at.distance),P=Yt(at.x,Mt.x,Kt),qt=Yt(at.z,Mt.z,Kt),Ct=Yt(at.y,Mt.y,Kt),yt=Math.atan2(Mt.x-at.x,Mt.z-at.z),mt=H<0?-1:1,ae=et>0?1:.76,xt=mn(1-.72*Bt(H),1.15),Ot=bt*(w?.4:.39)/fe*ae*xt*(1+.068*L(V*2.4+et)),Pe=w?et>0?2.55:2.1:a==="white"?2.6:1.85,Ce=Ot*Pe*(.94+.11*J(2*V+.4*et)),R=w?1.62:1.68;w&&(n(14,6,(b,k)=>{let Z=Dt*b,tt=1-.14*k,$=J(Z)*Ot*.97*tt,Rt=Ot*(R+.69*L(Z)*tt),ut=Ot*(.88*k-.15-.185*J(2*Z)*k);return[P+$*L(yt)+Rt*J(yt),Ct+et*ut,mt*(qt+$*J(yt)-Rt*L(yt)),9,k,J(Z),s,r]},!1),O(et)),n(w?22:10,w?14:10,(b,k)=>{let Z=Ot*mn(1-b,w?.73:.81)*J(Dt*k)*(w?1+.031*L(b*59)+.16*L(b*_e):1),tt=Ot*(R+.35*L(Dt*k)*(1-b*b)+.8*b*b);return[P+Z*L(yt)+tt*J(yt)+(w?b*b*Ot*(.25+.56*Bt(H)):0),Ct+et*(b*Ce-Ot*.27),mt*(qt+Z*J(yt)-tt*L(yt)),6,b,w?J(Dt*k):L(Dt*k),s,r]},!1),O(et)}return v}function Yl(n,t,e,i,s,r,o=0){let[a,l,c,h,u,f,d,g]=n,x=u-a,m=at=>(at=Et(0,1,at),at*at*(3-2*at)),p=Et(0,1,(t-a)/x),S=m((t-a)/(x*.34)),M=Et(0,1,Bt(i)/h),v=1-M*M,w=m((t-a+.068)/.108),A=h*2*r*w,E=a-.061,C=t-E,_=C*L(A)+e*(J(A)-1),y=C*(J(A)-1)-e*L(A),I=1-m((e-f-.006)/.038),D=r*I*p,O=Et(0,1,(t-u)/(.5-u)),z=d*.55*r*D*(1-.97*O),Y=y+z,W=_+(h*.14*v-d*.35)*D,K=c*r,G=t-a,it=e-l,ht=g*r*(2.7-1.7*r),bt=(d*.22+h*.06)*r-ht,Xt=G*(J(K)-1)+it*L(K),le=Yt(y,Xt+bt*p,S),fe=Yt(_,-G*L(K)+it*(J(K)-1)+h*.09*M*M*r,S),et=a-.185,V=Et(0,1,(t-et)/(u-et)),H=V*V*(1.84-.84*V),Q=V*(bt+x*(J(K)-1))*.62,nt=-H*(x*L(K)+h*.036*r);return[Yt(Yt(Y,le,s),Q,o),Yt(Yt(W,fe,s),nt,o),i*r*(.04*p+.105*V*o)]}function Kd(n,t){for(let i of n){let s=i.userData.jaw||0,{position:r,tint:o,normal:a}=i.attributes,l=new Float32Array(r.count*3),c=l.slice();if(s)for(let u=0;u<r.count;u++){let f=s===2?o.getY(u):s<0?1:0,d=r.getX(u),g=r.getY(u),x=r.getZ(u);if(d<t[0]-.19)continue;let m=i.userData.throat?.[u]||0,p=Yl(t,d,g,x,f,1,m),S=Yl(t,d,g,x,f,.5,m);l.set(p,u*3);for(let M=0;M<3;M++)c[u*3+M]=4*S[M]-2*p[M]}i.setAttribute("jawTravel",new ke(l,3)),i.setAttribute("jawArc",new ke(c,3));let h=a.clone();if(s){let u=r.clone();for(let f=0;f<l.length;f++)u.array[f]+=l[f];i.setAttribute("position",u),i.setAttribute("normal",h),i.computeVertexNormals(),i.setAttribute("position",r),i.setAttribute("normal",a);for(let f=0;f<r.count;f++)r.getX(f)<t[0]-.18&&h.copyAt(f,a,f)}i.setAttribute("jawNormal",h)}let e=Fn(n);return e.userData.jaw=t,e}var jd=`
 p+=(jawTravel+jawArc*(1.-attack.x))*attack.x;
 norm=normalize(mix(norm,jawNormal,attack.x)+vec3(0.,.00001,0.));
`,U_=`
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
`;function Qd(n){return n.uniforms.attack={value:Ft()},n.vertexShader=`attribute vec3 jawTravel,jawArc,jawNormal; uniform vec3 attack;
`+n.vertexShader,n.fragmentShader=`uniform vec3 attack;
`+n.fragmentShader,n}var Bh=new Map;function N_(n,t){let e=n.tex.uuid+t;if(Bh.has(e))return Bh.get(e);let i=["whale","blue"].includes(t),s={shark:2.42,reef:7.3,mola:1.78,puff:11.7,blue:.66,whale:.89,oar:2.74}[t],r={shark:.104,reef:.154,mola:.016,puff:.032,blue:.071,whale:.099,oar:.086}[t],a=Vn(`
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
   float joint=${n===Qh?".23":"(U.y<.5?.278:.222)"};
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
 `:i?`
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
 ${t==="shark"?U_:""}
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
 ${i?"p.y+=sw;norm.x+=norm.y*grad;":"p.z+=sw;norm.x+=norm.z*grad;"}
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
 `,{alphaToCoverage:!0},{pattern:{value:n.tex}},"uniform sampler2D pattern;");return t==="shark"&&(Qd(a),a.uniforms.spine={value:new Se},a.vertexShader=`uniform vec4 spine;
`+a.vertexShader),Bh.set(e,a),a}function Li(n,t,e,i,s=[],r=[],o){let[a,l,c]=e,h=[],u=t==="reef"||t==="puff";function f(p,S,M){let v=[],w=[],A=On(p,S,(E,C)=>{let[_,y,I=0,D=0,O=0,z=0,Y=_,W=y]=M(E,C);return v.push(Y/n.w,W/n.h),w.push(D,O,z),Ft((a-_)/c,(l-y)/c,I/c)});A.setAttribute("uv",new jt(v,2)),A.setAttribute("tint",new jt(w,3)),h.push(A)}let d=$e(i),g=$e(i.map(p=>[p[3],0])),x=(p,S)=>{let{x:M,y:v,z:w}=d(p),A=g(p).x,E=Yt(v,w,.5-.5*J(S*Dt)),C=A*L(S*Dt);return[M,E,C,0,0,["shark","blue","whale"].includes(t)?-J(S*Dt):0]},m;t==="shark"?m=Jd(f,h,d,x,a,l,c,n===Qh?"tip":l>500?"hammer":"white",168,36):f(u?33:104,u?18:44,x);for(let[p,S,M=0]of s){let v=$e(p),w=$e(S);f(u?9:42,u?8:22,(A,E)=>{let C=v(A).lerp(w(A),.5-.5*J(Dt*E));return[C.x,C.y,C.z+c*(u?.006:.011)*L(Dt*E)*mn(1-A,.58),1,0,M*A*A]})}for(let[p,S,M,v]of r)for(let w of[-1,1]){let A=$e(p),E=$e(S);f(u?8:23,u?8:14,(_,y)=>{let I=.5-.5*J(Dt*y),D=A(_).lerp(E(_),I),O=L(Dt*y)*c*(u?.005:.009)*gn(1-_),z=w*(D.z+M*_+O);return[D.x,D.y,z,2,w*_,t==="shark"?-L(Dt*y):0]});let C=h.at(-1).attributes.position;for(let _=0;_<C.count;_++){let y=_%((u?8:23)+1)/(u?8:23),I=L(Dt*Math.floor(_/(u?9:24))/(u?8:14));t==="shark"&&C.setY(_,C.getY(_)+.011*I*gn(1-y)),C.setY(_,C.getY(_)*(1-y*(1-v))+L(y*_e)*.009-(t==="shark"?.078:0)*y)}h.at(-1).computeVertexNormals()}if(o){let p=h.length;if(o(f),m)for(let S of h.slice(p))S.userData.jaw=1}return[m?Kd(h,m):Fn(h),N_(n,t)]}var xn=Li(Qh,"shark",[1085,400,2150],[[14,408,413,1],[41,389,438,49],[180,341,494,97],[436,269,529,137],[680,234,540,149],[840,227,543,152],[1120,261,513,112],[1430,309,469,68],[1708,359,446,41],[1810,357,448,18],[1901,402,410,1]],[[[[698,253],[785,188],[906,56],[978,15]],[[1056,262],[985,169],[981,56],[978,15]]],[[[1430,327],[1510,292],[1579,252]],[[1620,353],[1584,311],[1579,252]]],[[[1454,458],[1556,526]],[[1620,448],[1556,526]]],[[[1674,386],[1869,273],[2144,121]],[[1891,447],[2012,298],[2144,121]]],[[[1696,427],[1843,570],[1970,652]],[[1894,409],[1901,492],[1970,652]]]],[[[[522,491,111],[642,615,116],[787,703,111]],[[753,518,75],[769,617,100],[787,703,111]],425,.48],[[[1156,494,57],[1301,555,54]],[[1327,477,45],[1301,555,54]],104,.76]]),kn=Li(qd,"shark",[887,242,1730],[[26,246,254,1],[55,232,272,54],[147,198,309,91],[273,162,355,126],[458,122,370,143],[657,111,375,138],[835,121,369,133],[1090,173,339,92],[1272,205,296,48],[1425,218,269,29],[1530,207,287,15],[1586,245,249,1]],[[[[646,139],[738,75],[802,22],[842,6]],[[908,155],[857,92],[846,45],[842,6]]],[[[1234,213],[1319,181]],[[1337,218],[1319,181]]],[[[1234,290],[1289,310]],[[1320,285],[1289,310]]],[[[1405,240],[1518,154],[1647,76],[1738,34]],[[1586,273],[1610,183],[1671,100],[1738,34]]],[[[1425,250],[1516,334],[1651,429]],[[1584,227],[1602,338],[1651,429]]]],[[[[502,316,112],[600,391,118],[701,428,134]],[[684,323,91],[681,381,124],[701,428,134]],337,.55],[[[1042,330,42],[1144,366,40]],[[1165,302,47],[1144,366,40]],102,.65]]),Jn=Li(qd,"shark",[883,724,1745],[[34,719,725,1],[89,697,747,41],[206,688,782,62],[337,654,808,83],[534,620,813,97],[741,636,811,83],[900,661,781,57],[1091,670,769,44],[1257,690,740,27],[1345,699,730,8],[1358,710,718,1]],[[[[486,652],[595,565],[699,463],[775,435]],[[785,649],[721,567],[747,486],[775,435]]],[[[1077,682],[1170,630]],[[1199,692],[1170,630]]],[[[1079,764],[1146,796]],[[1180,751],[1146,796]]],[[[1224,713],[1398,615],[1612,525],[1754,475]],[[1354,740],[1487,644],[1630,538],[1754,475]]],[[[1241,725],[1312,794],[1385,847]],[[1365,691],[1363,787],[1385,847]]]],[[[[412,777,69],[493,841,72],[565,870,76]],[[557,791,48],[547,833,55],[565,870,76]],303,.61],[[[855,768,38],[991,821,34]],[[1012,757,30],[991,821,34]],104,.65]],n=>{for(let t of[-1,1])n(44,32,(e,i)=>{let s=i*Dt,r=1-.095*L(_e*e)-.97*mn(e,35),o=84+18*L(_e*(e+.3))-17*e;return[108+24*e+J(s)*o*r,721-31*e*e+L(s)*31*r,t*245*e,0,0,3+L(s),213+J(s)*27,721+L(s)*36]}),n(32,22,(e,i)=>{let s=L(i*_e),r=14*J(e*Dt)*s,o=14*L(e*Dt)*s;return[133+r,691+o,t*(235+15*J(i*_e))]})}),ic=Li(Yd,"mola",[381,511,711],[[31,475,521,2],[64,431,577,52],[136,375,656,84],[250,313,721,106],[404,278,751,110],[539,298,721,71],[615,321,706,33],[686,394,655,14],[706,470,554,2]],[[[[380,303],[457,234],[516,115],[584,25]],[[586,327],[592,237],[597,94],[584,25]],1],[[[369,727],[417,789],[461,932],[512,998]],[[573,690],[561,846],[537,961],[512,998]],-1],[[[582,349],[668,360],[705,409],[733,464],[734,537]],[[571,681],[647,694],[686,651],[723,595],[734,537]]]],[[[[279,534,94],[344,460,101]],[[315,545,92],[364,520,105],[344,460,101]],64,1]]),tu=Li(Yd,"puff",[1156,535,720],[[801,534,554,1],[829,506,579,52],[899,458,610,97],[1048,421,653,124],[1173,435,630,103],[1306,494,583,48],[1387,509,572,16],[1416,527,551,2]],[[[[1360,514],[1456,460],[1483,454],[1515,538]],[[1366,568],[1463,626],[1482,632],[1515,538]]],[[[1205,472],[1289,384]],[[1315,490],[1316,418],[1289,384]]],[[[1201,612],[1289,672]],[[1304,578],[1310,637],[1289,672]]]],[[[[1026,524,111],[1088,483,112],[1111,535,114]],[[1026,572,110],[1088,589,117],[1111,535,114]],62,1]]),wo=Li(Zd,"whale",[1081,197,2160],[[8,170,186,5],[60,134,237,91],[214,105,259,156],[515,65,352,190],[754,44,375,180],[987,35,358,164],[1281,53,316,118],[1651,120,256,70],[1897,182,233,39],[2016,198,215,5]],[[[[1275,69],[1419,5]],[[1460,86],[1411,38],[1419,5]]]],[[[[609,211,150],[745,356,184],[914,448,186],[1111,501,178]],[[753,231,142],[872,296,166],[1006,421,179],[1111,501,178]],481,.69]],n=>{for(let t of[-1,1])n(32,14,(e,i)=>{let s=Dt*i,r=(1-J(s))*.5,o=1891+171*e+94*e*e+199*r*(1-e*e),a=206-11*e+13*(1-e)*L(s);return[o,a,t*413*e,0,0,0,Ee(2132,o),207+t*(8+102*e)]})}),sc=Li(Zd,"oar",[1090,622,2160],[[20,635,645,2],[67,596,662,36],[168,582,675,39],[384,591,677,35],[958,606,659,27],[1488,622,650,20],[1940,638,645,4],[2130,638,640,1]],[[[[45,597],[201,551],[942,581],[1506,604],[2121,637]],[[51,611],[209,607],[941,615],[1506,632],[2121,641]]],[[[46,590],[144,491],[326,472],[501,518]],[[95,594],[157,529],[321,492],[501,518]]]]),Er=[];function Ir(n,t,e,i,s,r=[]){Er.push(Li(Xd,"reef",[n,t,604],e,[i,...s],r))}Ir(323,233,[[27,259,274,1],[67,200,313,37],[153,137,351,59],[268,104,363,65],[373,129,334,51],[465,207,262,20],[503,218,242,4]],[[[451,231],[553,196],[613,166],[612,230]],[[452,240],[547,264],[611,299],[612,230]]],[[[[119,166],[202,85],[312,74],[438,122],[496,185]],[[148,165],[208,126],[312,126],[442,165],[496,185]]],[[[245,342],[372,380],[501,268]],[[252,349],[378,319],[501,268]]]],[[[[174,276,59],[246,210,58]],[[194,290,58],[233,282,63],[246,210,58]],32,1]]);Ir(938,237,[[644,279,286,2],[718,274,291,14],[758,244,304,29],[822,148,333,55],[917,84,351,66],[1011,72,362,57],[1086,177,317,27],[1114,229,264,9]],[[[1100,231],[1210,167],[1229,244]],[[1102,263],[1193,325],[1229,244]]],[[[[831,158],[931,51],[1112,70],[1123,215]],[[858,180],[968,117],[1052,118],[1123,215]]],[[[850,328],[1014,384],[1130,380],[1121,275]],[[863,303],[1031,311],[1107,302],[1121,275]]]]);Ir(319,619,[[20,636,659,2],[54,602,678,34],[131,558,700,56],[247,528,711,67],[359,538,690,57],[458,591,650,23],[509,603,648,11]],[[[476,605],[557,572],[612,531],[589,629]],[[475,639],[549,672],[615,716],[589,629]]],[[[[145,575],[249,490],[409,514],[474,578]],[[164,567],[274,539],[394,559],[474,578]]],[[[341,680],[467,714]],[[444,647],[467,714]]],[[[206,700],[282,759]],[[256,699],[282,759]]]]);Ir(936,615,[[635,632,651,2],[700,566,691,47],[801,524,707,58],[905,509,714,55],[1004,559,659,36],[1089,601,619,12],[1121,605,616,5]],[[[1072,605],[1157,560],[1234,496]],[[1102,618],[1165,594],[1234,496]]],[[[[1085,606],[1156,636],[1236,741]],[[1091,619],[1158,681],[1236,741]]],[[[862,524],[969,452]],[[1043,580],[958,490],[969,452]]],[[[876,685],[993,762]],[[1065,629],[976,711],[993,762]]]]);Ir(318,1010,[[21,1043,1064,2],[81,968,1110,38],[152,912,1141,61],[266,863,1159,75],[400,872,1118,55],[468,982,1052,16],[503,995,1040,9]],[[[458,992],[589,944],[617,1026]],[[465,1044],[593,1099],[617,1026]]],[[[[146,938],[274,839],[470,841],[532,878]],[[231,945],[388,938],[478,965],[532,878]]],[[[264,1120],[412,1190],[521,1151]],[[374,1086],[465,1064],[521,1151]]]]);Ir(949,1020,[[655,1065,1081,3],[706,1018,1105,36],[825,886,1160,57],[945,853,1172,68],[1060,888,1129,47],[1126,997,1054,13]],[[[1112,1008],[1211,939],[1235,1019]],[[1115,1046],[1210,1110],[1235,1019]]],[[[[758,934],[891,821],[1062,855],[1130,988]],[[831,947],[979,894],[1091,972],[1130,988]]],[[[921,1144],[1082,1189],[1140,1104]],[[1003,1108],[1101,1025],[1140,1104]]]]);var rc=Li(A_,"blue",[1086,341,2172],[[5,298,310,6],[23,281,328,62],[92,263,373,112],[231,242,425,133],[441,222,469,147],[660,222,487,148],[877,223,490,137],[1120,224,477,126],[1358,225,445,100],[1534,228,406,72],[1678,238,381,46],[1842,278,366,28],[1950,320,354,15],[2010,332,348,3]],[[[[1532,232],[1580,220],[1627,207],[1652,206]],[[1677,241],[1640,227],[1642,214],[1652,206]]]],[[[[661,364,124],[735,426,136],[844,491,119],[960,519,101],[1010,528,88]],[[743,376,115],[827,427,113],[902,476,110],[958,509,96],[1010,528,88]],216,.89]],n=>{for(let t of[-1,1])n(48,20,(e,i)=>{let s=Dt*i,r=(1-J(s))*.5,o=1882+39*e+242*e*e,a=2057+80*gn(e)-51*e+77*e*e;return[Yt(o,a,r),337-21*e*e+16*(1-e)*L(s),t*311*e,3,0,J(s),1086+t*402*e,292+L(s)*32]})}),It=(n,t,e)=>{let i=Et(0,1,(e-n)/(t-n));return i*i*(3-2*i)},ee=n=>Ue(-n*n);function eu(n,t,e,i,s,r,o,a){let l=[],c=$e(r),h=$e(r.map(p=>[p[3],0]));function u(p,S,M,v=!0){let w=[],A=[],E=On(p,S,(C,_)=>{let[y,I,D,O=0,z=0,Y=0,W=y,K=I]=M(C,_);return w.push(W/t.w,K/t.h),A.push(O,z,Y),Ft((e-y)/s,(i-I)/s,D/s)});if(v){let C=E.attributes.normal;for(let _=0;_<=p;_++){let y=_+(p+1)*S,I=Ft().fromBufferAttribute(C,_).add(Ft().fromBufferAttribute(C,y)).normalize();C.setXYZ(_,...I),C.setXYZ(y,...I)}}E.setAttribute("uv",new jt(w,2)),E.setAttribute("tint",new jt(A,3)),l.push(E)}let f=(p,S)=>{let{x:M,y:v,z:w}=c(p),A=h(p).x,E=J(Dt*S),C=L(Dt*S),_=Yt(v,w,.5-.5*E);return o(M,_,A,E,C,p)},d;n==="mega"?d=Jd(u,l,c,f,e,i,s,"mega",286,64):u(286,128,f);function g(p,S,M={}){let v=$e(S),w=$e(S.map(A=>[A[3],A[4]||0]));for(let A of p===1?[1]:[-1,1])u(50,24,(E,C)=>{let _=J(Dt*C),y=L(Dt*C),{x:I,y:D,z:O}=v(E),{x:z,y:Y}=w(E),W=Yt(I,D,.5-.5*_),K=z*y*(1+.29*_),G=p===1?O:O+K,it=p===1?K:A*(Y-.24*K);return p!==1&&(G+=E*(M.twist||0)*_*(D-I)/150),[W,G,it,p,A*E,y,W,O]})}function x(p,S,M){for(let v of[-1,1])u(58,28,(w,A)=>{let E=J(Dt*A),C=L(Dt*A),_=p+M*(.22*w+.77*w*w-.052*L(w*_e)),y=p+M*(.635+.32*gn(w)+.035*w*w-.097*L(w*_e)),I=y-_,D=Yt(_,y,.5-.5*E),O=S+M*(.032*L(_e*w)-.119*w*w)+C*I*(.104+.043*E)+I*.036*E;return[D,O,v*w*M,3,v*w,C,e+M*w,i+.21*M*C]})}a(u,g,x,c,h,l);let m=B_(n,t,e,i,s);return d?[Kd(l,d),Qd(m)]:[Fn(l),m]}function nu(n,t,e,i,s,r){let o=(n-e)/s,a=(t-i)/s-o*r,l=Math.hypot(o,a*1.23);return s*(.3*ee(l*.99)+.17*ee((l-1.16)*3.45)-.26*ee(l*.56)+.1*ee((a+1.7)*2.75)*ee(o*.49))}var F_=`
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
`;function B_(n,t,e,i,s){let r=n==="mega",o=n==="orca",a=n==="liv"?`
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
 `;return Vn(`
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
 ${r?F_:""}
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
 `,{},{pattern:{value:t.tex},portrait:{value:P_.tex}},"uniform sampler2D pattern,portrait;")}var Kn=eu("orca",$d,901,309,1690,[[56,324,324,0],[60,309,340,26],[72,288,359,48],[98,265,376,69],[152,241,395,91],[209,228,409,105],[297,211,422,120],[395,198,432,128],[556,188,435,134],[734,183,432,128],[845,185,427,116],[981,198,423,104],[1136,218,405,82],[1260,242,387,66],[1389,265,370,48],[1491,296,355,32],[1578,320,346,20],[1630,333,333,0]],(n,t,e,i,s)=>{let r=t-343+6*ee((n-158)/56),o=ee(r/3.8)*It(222,170,n),a=nu(n,t,216,320,9,0)+3.5*ee((n-143)/61)*ee((t-303)/16);return[n+3*o,t,(e+a-4.5*o)*s,0,i,o]},(n,t,e)=>{t(1,[[650,973,211,49],[748,904,168,33],[790,883,103,25],[838,879,42,13],[863,882,17,5],[880,880,11,0]]),t(2,[[296,445,355,37,73],[327,411,370,36,119],[348,476,396,28,167],[385,522,422,23,211],[435,547,449,16,243],[494,546,467,10,257],[526,526,473,0,261]],{twist:-9}),e(1484,333,267)}),cn=eu("mega",$d,887,681,1725,[[27,674,674,0],[33,665,689,26],[45,658,700,44],[56,651,711,52],[74,645,726,63],[99,637,741,86],[145,625,797,104],[197,615,804,123],[265,603,812,145],[356,587,818,157],[425,579,821,164],[505,569,823,167],[611,562,824,166],[771,558,816,148],[915,576,800,118],[1078,597,775,92],[1193,616,747,70],[1305,621,724,54],[1402,636,707,40],[1480,640,703,31],[1577,658,688,18],[1620,672,672,0]],(n,t,e,i,s)=>{let r=nu(n,t,137,668,11,-.1)+6*ee((n-132)/30)*ee((t-654)/6)-4*ee((n-78)/5)*ee((t-689)/7),o=0;for(let l of[386,416,445,472,498]){let c=n-l+.0021*(t-687)**2,h=It(608,643,t)*It(789,752,t);r+=h*(6.4*ee((c+9)/8)-10.2*ee(c/4.8)),o+=h*ee(c/4)}let a=(e+r)*s;return[n,t,a,0,0,o,n,t]},(n,t,e,i,s,r)=>{t(1,[[640,964,591,51],[727,899,540,30],[801,885,477,17],[854,881,452,8],[874,874,450,0]]),t(1,[[1230,1362,643,19],[1292,1332,608,10],[1325,1325,599,0]]),t(1,[[1311,1383,712,13],[1355,1379,735,6],[1377,1377,737,0]]),t(1,[[1450,1643,676,31],[1524,1655,619,23],[1620,1697,535,15],[1703,1735,483,7],[1745,1745,472,0]]),t(1,[[1450,1643,676,31],[1531,1665,740,22],[1610,1701,811,15],[1691,1734,858,6],[1734,1734,870,0]]),t(2,[[486,679,744,44,74],[508,648,760,34,134],[578,731,786,27,240],[671,790,827,19,326],[777,843,856,8,406],[862,862,870,0,447]],{twist:-10}),t(2,[[1095,1190,745,21,31],[1153,1209,769,14,81],[1220,1220,793,0,139]])}),To=eu("liv",R_,1085,337,2150,[[10,291,291,0],[12,252,341,34],[20,219,390,66],[34,195,422,92],[52,182,460,115],[78,169,501,138],[115,163,523,153],[190,156,539,170],[290,148,555,183],[410,143,566,195],[514,135,572,206],[639,129,573,212],[755,130,572,208],[909,138,567,189],[1072,149,551,166],[1205,154,522,140],[1310,165,488,121],[1434,186,459,108],[1500,201,445,98],[1560,204,425,90],[1610,221,408,82],[1711,248,391,68],[1820,280,359,49],[1915,305,350,31],[1965,319,341,13],[1991,331,331,0]],(n,t,e,i,s)=>{let r=107+(692-20*ee((n-382)/103)+35*It(402,516,n))/2.1,o=t-r,a=It(525,373,n),l=a*(14*ee(o/6)+4*ee(o/17)+10*It(-1,12,o)),c=nu(n,t,496,360,11,-.085)+8*ee((t-333)/19)*ee((n-486)/71),h=n+22*L(t/52);c-=It(410,560,n)*It(795,651,n)*(3*ee((h-592)/7)+4*ee((h-623)/8)+2.7*ee((h-650)/10));let u=mn(Bt(s),.72+.31*It(520,1080,n))*(e+c-l);return[n+l*It(163,26,n),t,Math.sign(s)*u,0,i,a*ee(o/3.6),n+It(158,26,n)*(62+22*ee((t-460)/61)+.32*Bt(u)),t]},(n,t,e,i,s)=>{for(let r of[-1,1])for(let[o,a,l,c]of[[111,8,6.1,1],[144,6,3.2,-1],[191,7,2.6,1],[227,9.1,6.8,1],[282,8.4,6.1,-1],[342,5.4,3.1,-1]]){let h=0,u=.48;for(let m=0;m<16;m++){let p=(h+u)/2;i(p).x<o?h=p:u=p}let{y:f,z:d}=i(u),g=s(u).x,x=107+(692-20*ee((o-382)/103))/2.1;n(14,16,(m,p)=>{let S=x+c*Yt(-14,l,m),M=1-2*(S-f)/(d-f),v=a*mn(1-m*m,.55),w=mn(1-M*M,.36)*(g-25+7.7*L(_e*m*.86))+.64*v*L(p*Dt);return[o+v*J(p*Dt)+2*m*m,S,r*w,4,m,J(p*Dt),o,S]})}t(1,[[1100,1441,202,64],[1192,1373,155,45],[1253,1346,119,25],[1305,1336,96,12],[1323,1323,93,0]]),t(2,[[670,845,425,51,131],[698,824,447,46,190],[729,881,484,36,247],[785,935,538,26,307],[846,956,587,17,354],[907,953,623,9,381],[940,940,632,0,387]],{twist:-12}),e(1850,330,314)}),oc=[],xo={},hs=[null];function tp(n,t,e,i,s,r,o){let a=t(e+.35).sub(t(e-.35)).multiplyScalar(1.4285714285714286),l=Et(.62,3.2,s*.46/se(.3,a.length())),c=t(e+l).sub(i).normalize(),h=i.clone().sub(t(e-l)).normalize(),u=c.clone().add(h).normalize().lerp(a.normalize(),.46).normalize(),f=h.z*c.x-h.x*c.z,d=.316*Math.tanh(f*1.43)+.018*L(e*.45+s),g=Math.asin(Et(-1,1,u.y))*.91;if(n.rotation.set(r+d,Math.atan2(-u.z,u.x),g,"YZX"),!o)return;let x=n.quaternion.clone().invert();c.applyQuaternion(x),h.applyQuaternion(x),o.set(.13*Math.tanh(c.y*4),.18*Math.tanh(c.z*4),-.23*Math.tanh(h.y*4),-.34*Math.tanh(h.z*4))}function ep(n,t,e,i,s=0){let r=e-n.poseTime;if(n.heading||(n.heading=t.quaternion.clone(),n.lastPos=t.position.clone()),r>=0&&r<=.14){let o=n.heading.angleTo(t.quaternion),a=Ee(1-Ue(-r*i*2.5),i*r/se(o,1e-5));if(t.quaternion.copy(n.heading.slerp(t.quaternion,a)),s>0){t.position.lerp(n.lastPos,s*Ue(-r*15));let l=t.position.distanceTo(n.lastPos),c=r*(n.chase?7.5:3.15);l>c&&t.position.lerp(n.lastPos,s*(1-c/l))}}n.poseTime=e,n.heading.copy(t.quaternion),n.lastPos.copy(t.position)}function np(n,t){let e=Math.asin(Et(-1,1,t));if(n<12)return e;let i=2.45/n;return i*Math.tanh(e/i)}function de(n,t,e,i=0,s=""){let r=cs(...n),o=r.geometry;o.boundingBox||o.computeBoundingBox();let a=o.boundingBox.getSize(Ft()),l=n===ri||o.userData.naturalScale?t:t/a.x;r.scale.setScalar(l);let c=n===kn||n===Jn||n===xn;(c||n===ri)&&(r.userData.spine=new Se);let h=e,u={o:r,model:n,length:l*(n===ri?a.z:a.x),basePath:h,tilt:i,jaw:o.userData.jaw};u.jaw&&(r.userData.attack=Ft(),e=f=>u.hunt?J_(u.hunt,f):h(f)),u.route=e,r.userData.pickId=hs.push(u)-1,s&&(xo[s]=e),oc.push(f=>{let d=e(f);if(u.jaw&&K_(u,f),r.visible=d.distanceToSquared(Wt.position)<(t>=6?44:28)**2,!r.visible)return;if(r.position.copy(d),c||n===ri){tp(r,e,f,d,u.length,i,r.userData.spine);return}let g=t<1?.15:.045,x=e(f+g).sub(e(f-g)).normalize(),m=.067*L(.72*f+t*27);if(n===Kn||n===To||n===cn){let p=e(f+1.6).sub(d).normalize();m=Et(-.24,.24,(x.z*p.x-x.x*p.z)*1.42)+.029*L(.45*f+t)}r.rotation.set(i+m,Math.atan2(-x.z,x.x),np(t,x.y),"YZX"),t<1&&ep(u,r,f,3.55)})}var ri=[p_,Xh];function ac(n,t,e,i,s,r,o,a=.24){return l=>me(n+s*J(o+l*r),t+i*L(o+l*r),e+a*L(2*o+l*r*2.7)+.062*L(l*.78+o))}var O_=Math.random()*Dt;function Bn(n,t,e,i,s,r=!1){return o=>{let a=r?.08*o+.16*L(.037*o)+.056*L(.103*o):e*o+.24*L(.061*o+s),l=It(0,19,o)*L(.052*o+O_+s),c=i+a+(r?.037:.13)*L(.123*o+s)+(r?.028:.27)*l,h=r?c+.51*J(c):c,u=-L(h),f=J(h),d=n+t*f+.79*L(.054*o+s)+.29*L(.11*o+s*.73)+.66*l,x=(5.56+.53*L(.109*o+2.3*s)+.23*J(.041*o+s))*u*(1.36-.38*u*u),m=It(.42,.92,Bt(u)),p=L(4.65*h+.41*L(2*h+s)+s);x+=m*(r?.76:.88)*p;let S=Bt(ot*Math.atan2(L((d-4)/ot),J((d-4)/ot))),M=It(20,11,S);x*=1-.105*M*It(0,2,-x);let v=u*u*(1.55-.55*u*u),w=5.49+.18*J(o*.16+s),A=.32*L(.118*o+s)+.19*J(.069*o+2*s),E=x<0?(r?2.19:2.91)+A+.18*l:4.39+.68*A,C=Yt(w,E,v);return x<0&&(C+=v*It(10,20,S)*It(32,20,S)*1.29),C+=m*.23*L(3.1*h+s),me(d,x,C)}}var lc=[Bn(-4.63,10.84,0,-.202,0,!0),Bn(75.43,11.46,0,-.202+Dt/3,2.97,!0),Bn(115.8,11.19,0,-.202+2*Dt/3,5.36,!0)];de(kn,4.64,lc[0],-.025,"white");de(ri,1.04,Bn(15.2,9.8,.085,3.42,2),.06,"ray");de(Jn,4.14,Bn(36,9.46,.094,2.42,4.2),.04,"hammer");de(xn,1.7,Bn(133,8.62,-.117,1.83,2.74),-.04,"tip");de(ri,.82,Bn(103,7.41,.096,3.6,5),.02);de(ic,1.65,ac(31,-6.22,2.96,1.26,6.32,.073,1.48,1.06),.022,"mola");function ip(n){let t=86.2/ot;return e=>{let i=.068*e-(n?3.79:.24),s=ot+(n?27.5:19.05)-(n?6.2:5.35)*J(i),r=(n?22.4:14.2)*L(i),o=n?1.49+.21*J(i*2):5.36+.39*L(i*2+.9)+.27*L(.115*e);return Ft(ot-s*J(t)+r*L(t),o,-s*L(t)-r*J(t))}}de(wo,16.6,ip(!1),-.098,"whale");de(rc,28.4,n=>{let t=133.2/ot,e=.051*n-.18,i=ot+22.85-6.4*J(e),s=16*L(e);return Ft(ot-i*J(t)+s*L(t),3.86+.72*L(2*e+.8)+.22*L(.121*n),-i*L(t)-s*J(t))},.055,"blue");function Ao(n,t,e,i,s,r){return o=>{let a=n/ot,l=s*o+r,c=ot+t+4.2*(1-J(l)),h=e*L(l);return Ft(ot-c*J(a)+h*L(a),i+.78*L(2*l+.6)+.44*L(.097*o+r*3.4),-c*L(a)-h*J(a))}}de(Kn,7.6,Ao(39,8.9,9.5,3.56,.126,-.32),-.11,"orca");de(Kn,6.55,Ao(39,13.5,10.2,5.58,.126,-.81),.035);de(Kn,4.75,Ao(39,13.9,10.8,2.26,.126,-1.12),-.058);de(cn,16,Ao(63,10.75,10.4,3.43,.081,-.91),-.057,"mega");de(To,20,Ao(107.8,10.8,10.4,3.63,.073,-.6),-.049,"liv");de(sc,6.15,ac(83,-7.61,2.02,2.55,9.16,.072,-.49,.78),.057,"oar");function sp(n,t,e,i,s=!1){let r=s?1.34:1.78+.42*J(i),o=s?.57:.73+.09*L(i),a=(s?.192:.29)*(1+.13*L(i*5)),l=s?3.94:4.19;return c=>{let h=a*c+i,u=2*h+i*.87,f=h+.369*L(u)+.056*L(2*u)+.06*L(h*.79+i),d=n+r*L(f)+.18*L(f*.71+i),g=t*(l+o*L(2*f+.18)+.11*J(f+i)),x=e+.32*J(f+.31)+.16*L(2*f+i)+.036*L(1.27*c+i);return ou(me(d,g,x),e)}}for(let n=0;n<11;n++)de(tu,pt(.28,.435),sp(4.8+Me*n/11,n%2?-1:1,1.68+L(2*n)*.54,2.46*n+1.57,!0),.015,n?"":"puff");function Gs(n,t,e,i,s,r,o,a,l=1){let c=Rn()*6;for(let h=0;h<t;h++){let u=h*2.39996+c,f=gn(h/t),d=pt(-.34,.34),g=l*(.9*J(u)*f+d),x=l*(.77*L(u)*f+.48*d),m=l*(h/t-.5)*5.3,p=a*pt(.69,1.08);if((n===0||n===1||n===4||n===5)&&h%4!==3){let S=i+m*.58;de(Er[n],p,sp(S,e,Et(1.35,3.58,s+x),u),.06*L(u));continue}de(Er[n],p,S=>{let M=S*.47+u,v=i+m+o*S+.41*L(.43*S+c)+.113*L(.96*S+u),w=S*.215+v*.25,A=e*(r+g+.56*L(w)+.16*L(M)),E=ot*Math.atan2(L((v-6)/ot),J((v-6)/ot));A<0&&(A=Yt(A,se(A,-4.82),Et(0,1,(14-Bt(E))*.25)));let C=(v%Me+Me)%Me,_=A<0?se(ee((C-37)/6),ee((C-61)/10),ee((C-108)/6.4)):0,y=s+x+_*(s+x>3.15?1.39:-1.47);return A<0&&(y+=se(ee((C-75)/5),ee(Ee(C,Me-C)/7))*(s+x>2.3?1.12:-1.24)),ou(me(v,A,se(.64,y)+.31*L(w*1.46+c)+.156*L(.88*M)+.038*L(1.84*S+u)),s+x)},.06*L(u))}}Gs(2,33,-1,9.2,3.15,5.66,-.68,.526,1.24);Gs(0,7,-1,5.41,1.89,4.35,.43,.476,.95);Gs(1,6,1,8.5,2.55,4.22,-.46,.475,.89);Gs(3,42,1,14.3,4.37,6.1,-.83,.54,1.76);Gs(4,7,1,3.98,1.53,4.52,.32,.325,.71);Gs(5,7,-1,14,1.58,4.13,-.37,.46,.74);for(let n=0;n<49;n++){let t=Ze([0,1,2,2,3,3,4,5]),e=t===3||t===2;Gs(t,e?19:7,n%2?-1:1,19+n*2.7,e?pt(2.74,5.58):pt(1.18,3.05),e?pt(5.48,8.65):4.18,Ze([-1,1])*pt(.43,.79),e?pt(.39,.79):pt(.28,.5),e?1.53:.81)}var z_=Vn(`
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
`),ns=[],rp=[],Cr=new Bl(-1.42,ot);function Vl(n,t,e,i,s,r=3){let o=new eo(1,r+1),a=o.attributes.position,l=pt(0,50),c=pt(-.36,.36);for(let u=0;u<a.count;u++){let f=a.getX(u),d=a.getY(u),g=a.getZ(u),x=1+.124*L(5*f+l)*J(5*g-d)+.081*L(7*d-2*g)*L(7*g+l)+.042*J(f*21-d*11+g*9);a.setXYZ(u,f*t*x,(d*x*.91+.09*L(3*d)+f*c)*e,i*g*x)}o.rotateY(l).translate(...n),o.computeVertexNormals();let h=o.attributes.normal;for(let u=0;u<a.count;u++){let f=Ft().fromBufferAttribute(h,u),d=Ft().fromBufferAttribute(a,u).sub(n);f.lerp(Ft(d.x/(t*t),d.y/(e*e),d.z/(i*i)).normalize(),.51).normalize(),h.setXYZ(u,...f)}ns.push(zn(o,(u,f,d)=>ec(s,.72+.29*(f-n.y)/e+.15*L(u*6+d)*J(d*7))))}function iu(n,t,e,i){let s=[],r=[],o=[],a=[];function l(h,u,f,d,g){let x=h.clone().addScaledVector(u,f),m=s.length/3,p=u.clone().cross(Ft(0,0,1)).normalize(),S=u.clone().cross(p);for(let M=0;M<2;M++){let v=Gd(e,[.94,.81,.53],g===0&&M?.54:.046*(4-g+M));for(let w=0;w<5;w++){let A=Dt*w/5,E=d*(M?.69:1);if(s.push(...(M?x:h).clone().addScaledVector(p,E*J(A)).addScaledVector(S,E*L(A))),r.push(...v),a.push(0,0),M){let C=m+w,_=m+(w+1)%5;o.push(C,_,_+5,_+5,C+5,C)}}}if(g>0){let M=g===4?4:2;for(let v=0;v<M;v++){let w=u.clone().add(Ft((v%2?1:-1)*pt(.19,.95),pt(-.18,.54),pt(-1,1)*(i?.19:.74))).normalize();l(x,w,f*pt(.65,.96),d*.68,g-1)}}else o.push(m+5,m+6,m+7,m+5,m+7,m+8,m+5,m+8,m+9)}l(Ft(),Ft(0,1,0),t*.25,t*(i?.036:.067),4);let c=new Ve;for(let[h,u,f]of[["position",s,3],["tint",r,3],["uv",a,2]])c.setAttribute(h,new jt(u,f));c.setIndex(o),c.computeVertexNormals(),c.rotateY(pt(-1.6,1.6)).translate(...n),ns.push(c)}function su(n,t,e){let i=Rn()*6,s=On(29,10,(r,o)=>{let a=L(_e*o),l=.052*J(_e*o)*(1.18-.54*a),c=r*Dt,h=a*t*(.92+.08*L(7*c+i)+.054*J(c*11));return Ft(h*J(c),t*(l+a*a*.19+.04*a*L(5*c)+.023*L(11*c)*a+.145*J(c)*a),h*L(c))});s.translate(...n),ns.push(zn(s,(r,o,a,l)=>ec(e,l>=180?.57:l>=120?1.14:.94)))}function Oh(n,t){for(let s of ns)if(!s.index){let r=new Uint16Array(s.attributes.position.count);for(let o=0;o<r.length;o++)r[o]=o;s.setIndex(new ke(r,1))}let e=Fn(ns).translate(-ot,0,0);ns.length=0;let i;for(let s=0;s<4;s++){let r=t<0&&(s===0&&n>=4||s===1||s===2||s===3&&n<=4);if(r&&!i){i=e.clone();let c=i.attributes.position;for(let h=0;h<c.count;h++)c.setY(h,c.getY(h)*.4-1.78)}let o=cs(r?i:e,z_);o.position.x=ot,o.rotation.y=-s*_e/2,Cr.add(o);let a=me(Me*n/28+3+Me*s/4,0,0),l=new Dn().setFromBufferAttribute(o.geometry.attributes.position).applyMatrix4(o.matrix);o.frustumCulled=!1,rp.push({batch:o,center:a,bounds:l})}}var Hl=[[.25,.347,.305],[.205,.331,.29],[.27,.28,.29],[.186,.24,.24],[.322,.304,.227]],vo=[[.95,.321,.145],[.901,.54,.169],[.8,.26,.292],[.81,.686,.392],[.34,.66,.398],[.62,.3,.47]];for(let n=0;n<7;n++){let t=Me*n/28;for(let e of[-1,1])if(!(e<0&&(n<=2||n===6))){for(let i=0;i<4;i++){let s=t+i*1.5,r=pt(2.8,5.4);Vl(me(s,e*pt(13.2,16.2),-.9),pt(2.8,4.1),r,3.71,Ze(Hl),4)}Oh(n,e);for(let i=0;i<5;i++){let s=t+pt(0,Me/28),r=pt(5.66,9.55),o=pt(-.43,2.16)+.87*L(s*.65+e),a=Ee(r-3.48,pt(1.24,2.18));n===1&&i===0&&(r=6.95,o=2.32,a=2.03);let l=me(s,r*e,(o-3.8)*.5);Vl(l,a,(o+3.8)*.5,a*.87,Ze(Hl),5);for(let c=0;c<5;c++){let h=pt(-.68,.68),u=pt(-.69,.69),f=pt(.42,1.17),d=o-.1-(h*h+u*u)*1.17,g=l.clone().add(Ft(a*h,0,a*u));if(g.y=d-.24,Vl(g,f,.71*f,f*.87,Ze(Hl),3),g.y+=.45*f,c%3===0){let x=Ze(vo);for(let m=0;m<pt(4,10);m++)su(g.clone().add(Ft(pt(-.35,.35),m*.055,pt(-.35,.35))),pt(.19,.54)*f,x)}else c<3&&iu(g,pt(.69,1.32),Ze(vo),Rn()<.5)}Oh(n,e)}for(let i=0;i<18;i++){let s=me(t+pt(0,6),e*pt(3.5,5.2),pt(-2.62,-1.51));Vl(s,.678,pt(.4,.84),.61,Ze(Hl),2)}Oh(n,e)}}var k_=Vn(`
 vec2 p=P.xz;
 float n1=fb(p*.73),l=caustic(P,1.87);
 float ripple=sin(p.x*16.+n1*12.+fb(p*1.6)*2.);
 float oc=smoothstep(2.51,4.5,abs(radial(P)));
 float grain=texture(randomMap,p*.31).r;
 col=vec3(.43,.796,.83)*(.716+grain*.29+n1*.44+.054*ripple+.87*l)*oc;
 col=mix(mist(col,rd,d),water(rd),smoothstep(16.,36.,d))+rays(rd,d);
`);cs(zn(new Xi(125,125).rotateX(-_e/2).translate(26,-1.42,0)),k_).renderOrder=1;var V_=Vn(`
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
`),Rr=[],op=[],ap=[],cc=[.515,.566,.552],ru=[.673,.417,.191];function Ei(n,t,e,i,s=cc,r=0){n.index?n=zn(n.toNonIndexed(),s):n=zn(n,s),Rr.push(n.rotateY(r).translate(t,e,i))}function yo(n,t,e,i,s,r,o=0){Ei(new yi(i,s,r),n,t,e,ec(cc,pt(.77,1.13)),o)}function lp(n,t,e,i){yo(n,-1.21,t,i*3.24,.5,i*3.24,.04);let s=-1;for(let[a,l,c]of[[1.46,1.45,.19],[1.39,1.17,.14],[1.17,1.08,.24],[1.21,1.21,.076]])Ei(new Mi(i*l,i*a,c,24),n,s+c/2,t),s+=c;let r=Rr.length;ap.push({x:n,z:t,y:s,h:e,r:i});let o=Math.ceil(e/.91);for(let a=0;a<o;a++){let l=e/o;Ei(new Mi(i*(.997-.075*(a+1)/o),i*(1-.075*a/o),l-.014,24),n,s+l*.5,t,ec(cc,pt(.83,1.16))),s+=l}if(e>3.5){for(let[a,l,c]of[[1.05,1.05,.102],[1.025,1.36,.27],[1.38,1.38,.14]])Ei(new Mi(l*i,a*i,c,24),n,s+c*.5,t),s+=c;yo(n,s+.11,t,2.86*i,.22,2.86*i)}op.push(...Rr.splice(r))}for(let n=0;n<9;n++){let t=(n+1)*.186;yo(.29,t*.5-1.43,-5.67-n*.473,3.42,t,.476);for(let e of[-1,1])yo(.29+1.934*e,.5*t-1.29,-5.64-n*.47,.45,t+.26,.49,.024*L(n))}yo(.31,-.609,-11,6.74,1.69,3.24);for(let[n,t,e,i]of[[-5.83,-7.81,6.6,.51],[-3.9,-11.3,4.72,.496],[4.3,-9.6,5.95,.54],[6.86,-6.6,2.81,.43],[-2.67,-6.61,1.79,.41],[2.91,-6.45,1.33,.38],[7.49,-13,6.76,.49],[-7.56,-14.8,7.6,.54]])lp(n,t,e,i);for(let n=0;n<10;n++)lp(-14+n*3.17,-17.8+L(1.8*n),pt(2.7,7.6),pt(.37,.65));for(let n=0;n<3;n++)Ei(new Mi(1.12-n*.24,1.31-n*.24,.211,32),.34,.31+.21*n,-10.6);for(let n=0;n<5;n++){let t=new no(1.49-n*.052,.046+n%2*.023,10,92);t.rotateX(n===4?1.16:n*.16).rotateY(n===4?.36:n*1.02).rotateZ(.42),Ei(t,.34,2.15,-10.6,ru)}Ei(new Ts(.369,28,20),.34,2.15,-10.6,ru);Ei(new Mi(.053,.053,3.71,16).rotateZ(-.43),.34,2.15,-10.6,ru);for(let n=0;n<145;n++){let t=pt(2.79,11.9)*Ze([-1,1]),e=pt(-14.32,-3.97),i=Rn()**2,s=new to(.11+.73*i,1).scale(1,.42+Rn()*.29,1).rotateZ(pt(-.39,.39));Ei(s,t,-1.42+i*.18,e,cc,Rn()*6)}for(let n=0;n<48;n++){let t=Ze([-1,1])*pt(2.68,7.9),e=pt(-10.5,-4.08),i=Ze(vo),s=Ft(t,-1.36,e);if(n%2)iu(s,pt(.43,1.02),i,!0);else for(let r=0;r<5;r++)su(s.clone().add(Ft(pt(-.22,.22),pt(.07,.46),pt(-.18,.18))),pt(.17,.37),i)}for(let n=0;n<9;n++){let t=Ft(.29+(n%2?1:-1)*1.97,(n+1)*.186-1.21,-5.66-.47*n);if(n%3===2)iu(t,.37,Ze(vo),!0);else for(let e=0;e<3;e++)su(t.clone().add(Ft(.07*e,.048*e,.06*e)),.18,Ze(vo))}Rr.push(...ns.map(n=>n.toNonIndexed()));ns.length=0;var hc=cs(Fn(Rr.concat(op)),V_);hc.rotation.y=_e*.5;hc.position.z=-6.85;Cr.add(hc,Rr.reduce((n,t)=>n+t.attributes.position.count,0));for(let{x:n,z:t,y:e,h:i,r:s}of ap){let r=Ft(n,e,t).applyMatrix4(hc.matrix);Cr.column(r.x,r.z,e,e+i,s+.05),i>3.5&&Cr.column(r.x,r.z,e+i,e+i+.732,s*2.03)}Cr.bake();var cp=new Ve,hp=[];for(let n=0;n<14800;n++){let t=pt(0,Me),e=pt(-2.3,8.8),i=pt(-15,15);Bt(i)<3&&e<4.2||hp.push(...me(t,i,e))}cp.setAttribute("position",new jt(hp,3));var H_=new pr(cp,new nn({uniforms:So,transparent:!0,depthWrite:!1,blending:Es,vertexShader:`uniform float t;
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
 gl_FragColor=vec4(.74,.96,1.,light*f);}`}));Ii.add(H_);var up=[];for(let n=0;n<28;n++)for(let t=0;t<55;t++)up.push(...me(5.6+n*Me/28+pt(-.13,.13),(n%2?1:-1)*pt(4.8,5.12),pt(0,10)));var fp=new Ve;fp.setAttribute("position",new jt(up,3));var G_=new pr(fp,new nn({uniforms:So,transparent:!0,depthWrite:!1,blending:Es,vertexShader:`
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
 gl_FragColor=vec4(.53,.86,1.,l*v);}`}));Ii.add(G_);function W_(){let n=[];function t(l,c,h,u=46){let f=$e(c),d=[],g=[],x=On(u,l===1?128:l===2?80:48,(m,p)=>{let S=Dt*p,M=J(S),v=L(S),[w,A,E,C=w,_=E,y=m]=h(f(m),M,v,m);return d.push(C/1254,(627+_)/1254),g.push(l,M,y),Ft((w-614)/1220,A/1220,E/1220)});x.setAttribute("uv",new jt(d,2)),x.setAttribute("tint",new jt(g,3)),n.push(x)}let e=[[[175,626],[191,573],[222,509],[267,471],[289,433],[362,380],[443,360],[505,339],[550,335],[631,342],[656,356],[708,356],[799,414],[839,474],[865,493],[892,546],[901,614]],[[175,626],[190,686],[221,744],[262,785],[289,822],[377,878],[445,901],[541,929],[627,922],[666,905],[712,899],[808,811],[842,753],[867,739],[896,684],[901,614]],[[191,573],[261,621],[198,692]],[[267,471],[304,510],[345,541],[310,584],[261,621],[262,642],[317,676],[345,707],[289,750],[262,785]],[[345,541],[376,559],[424,571],[411,610],[414,676],[374,688],[345,707]],[[443,360],[472,421],[497,504],[474,533],[424,571]],[[414,676],[475,709],[500,738],[474,839],[445,901]],[[497,504],[542,536],[606,556],[594,580],[602,641],[597,686],[545,711],[500,738]],[[656,356],[658,458],[676,509],[651,532],[606,556]],[[597,686],[648,705],[679,735],[668,811],[666,905]],[[676,509],[779,559],[839,474]],[[779,559],[795,613],[785,679],[842,753]],[[785,679],[679,735]]].flatMap(l=>l.slice(1).map(([c,h],u)=>{let[f,d]=l[u],g=c-f,x=h-d;return[f,d,g,x,1/(g*g+x*x)]}));function i(l,c){let h=8100;for(let[u,f,d,g,x]of e){let m=Et(0,1,((l-u)*d+(c-f)*g)*x);h=Ee(h,(l-u-m*d)**2+(c-f-m*g)**2)}return gn(h)}t(1,[[82,.1,.1],[111,48,14],[150,101,28],[236,184,61],[353,256,101],[451,296,125],[549,312,136],[660,302,134],[749,266,117],[818,213,98],[878,156,72],[916,96,48],[938,51,23],[947,.1,.1]],({x:l,y:c,z:h},u,f,d)=>{let g=mn(Bt(f),18),x=1+g*(.005*J(d*71)+.0029*L(d*103)),m=c*f*x*(u<0?1-.125*(1-Ue(u*7)):1),p=u>0?h*mn(u,1.62):-h*(.54*mn(-u,.73)+.035*Ee(1,-u*12)),S=527+(112+(l-82)*.94-527)*.966,M=m*1.006,v=u>0?i(S,M+627):90,w=6.7*(1-Ue(-v*.041))-2.5*Ue(-v*v/49),A=4*Ue(-m*m/1760)*L(_e*d),E=p+7-19*d+5*g+2*J(d*14)+1.8*J(d*71)*g+Ee(1,se(0,u)*3.5)*Ee(1,h/34)*(w+A+1.3*L(l*.032+m*.029));return[l,E,m,S,M,v]},155);let s=[[-660,311,922,27],[-510,233,1064,95],[-350,293,1051,88],[-165,310,1037,72],[0,276,1064,76],[154,288,1044,84],[357,279,1028,90],[547,271,1026,93],[730,288,985,86],[842,304,965,78],[941,339,929,67],[1050,384,894,55],[1134,431,833,42],[1184,488,764,32],[1211,561,777,23],[1232,644,732,12],[1242,686,690,.2]],r=$e(s.map(([l,c,h,u])=>[l,u]));t(2,s.map(([l,c,h])=>[l,c,h]),({x:l,y:c,z:h},u,f,d)=>{let g=Yt(h,c,.5+.5*u),x=Math.hypot((l-840)/85,(g-505-.27*(l-840))/51),m=Math.hypot((l-1168)/24,(g-527)/30),p=3.1*Ue(-(((x-1.17)*3)**2))-2.3*Ue(-(((x-1.69)*2.7)**2))+3.6*Ue(-x*x),S=(1.6*L(l*.12+g*.027)+1.2*L(l*.054+g*.019))*Et(0,1,(226-l)/240),M=r(d).y+S+p-4.1*Ue(-m*m),v=983+l*.214,w=(645-g)*.217+S*u+Et(-27,15,(l-430)*.034),A=l<0?4+Bt(159*L(l*.009)):l;return[v,w,M*f,A,g-627]},126),t(5,[[36,.1,.1],[89,13,11],[127,23,19],[174,32,26]],({x:l,y:c,z:h},u,f)=>[l,h*u-13,c*f,l+10,c*f*.74],15);for(let l of[-1,1])for(let c of[!0,!1])t(c?3:4,c?[[68,823,25],[121,833,64],[168,861,82],[213,884,83],[282,889,86],[362,866,94],[449,826,88],[531,777,66],[590,738,32],[608,727,.1]]:[[29,231,23],[51,195,59],[94,166,73],[142,147,90],[180,135,92],[222,108,72],[244,87,44],[250,82,.1]],({x:u,y:f,z:d},g,x,m)=>{let p=f+x*d*(c?1.12:1),S=u,M;if(c){p+=36*L(_e*m)-53*m*m,S+=72*m*m;let v=d*(.69-.54*Ee(1,m*1.24))*(1+.25*x);M=-38+18*L(m*4.1)-22*m+v*g+x*d*(.3-.46*m)-6*x*x*Ee(1,d/18)}else M=-24-24*m+d*g*(.52-.32*m)+x*Ee(15,d*.35),p+=43*(1-m)-12*L(m*3);return[p,M,S*l,f+x*d*.875,-u*.974]},52);let a=Vn(`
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
 }`,{},{turtleSkin:{value:w_.tex},chelonia:{value:S_.tex}},"uniform sampler2D turtleSkin,chelonia;");return[Fn(n),a]}var Eo=W_(),dp=[];Eo[0].userData.naturalScale=!0;function ou(n,t){for(let e of dp){let i=n.y-e.y;if(Bt(i)>2.14||Bt(n.x-e.x)>2.14)continue;let s=(n.x-e.x)**2+(n.z-e.z)**2;if(s>4.41)continue;let r=Et(0,1,(4.41-s)/3.96),o=t<e.home?-1:1,a=se(0,1.06-o*i)*(1-It(1.25,2.14,Bt(i)));n.y+=o*r*r*(3-2*r)*a}return n}function au(n,t,e,i,s,r,o,a,l,c,h){let u=n*21,f=g=>{let x=g*(1.86+.093*J(u))+u,m=a+o*(g-.108*L(x)-.23*J(.296*x+.8));return me(t+r*J(m),e+s*L(m),i+l*L(1.9*m+.13)+.023*L(x-.68))},d=Ft();d.home=i,dp.push(d),oc.unshift(g=>d.copy(f(g))),de(Eo,n,f,c,h)}au(1.43,8.24,4.58,2.43,-.78,3.49,.115,1.72,.14,.098,"turtle");au(1.12,51,4.66,3.25,1.01,5.2,-.122,2.1,.47,-.19);au(1.57,91,-5.3,2.71,1.17,5.43,.093,3.71,.55,.16);de(kn,4.15,lc[1],-.07);de(Jn,3.55,Bn(92,9.86,-.101,4.17,4.29),.05);de(xn,1.56,Bn(23.9,6.64,.116,2.13,7.83),.072);de(kn,3.79,lc[2],.11);de(Jn,3.17,Bn(144,8.41,-.107,.71,7.1),-.059);de(xn,1.42,Bn(55.2,6.95,.128,3.61,3.5),.087);de(ri,.91,Bn(46.3,6.43,-.106,2.31,6.59),-.054);de(wo,13,ip(!0),.072);de(ic,1.32,ac(124.5,-5.98,3.02,1.14,5.31,-.091,2.62,1.05),-.037);de(sc,4.76,ac(75,-8.95,4.86,2.15,6.11,-.098,1.05,.59),.081);var[Vs,Co,Ai]=yd(On,Vn,L_.tex);for(let[n,t]of[ze+.5*Oe,19.7,44.2,68.7,97.6,122.9,151.4].entries())for(let e=0;e<(n?2:3);e++){let i=n*2.49+e*1.78,s=n%2?-1:1;de(Vs,[.11,.092,.08][e],r=>{let o=r*(.68+.035*e)+i+.18*L(1.77*r+i),a=t+.145*L(o)+[0,-.206,.224][e],l=s*(3.035+.104*e+.077*J(2*o+.42));return me(a,l,1.71+[0,.106,-.081][e]+.056*L(1.68*o)+.015*L(3.5*r+i))},.018*J(i),!n&&!e?"clown":"")}for(let n=0;n<3;n++){let t=n*Dt/3;de(Co,3.11-.235*n,e=>{let i=.231*e+t;return me(18+Me*n/3+2.14*e+1.03*L(i),4.96+.54*J(.74*i+t),3.33+.53*L(i)+.154*J(2.24*i+.51))},.04*L(t),n?"":"marlin")}for(let n=0;n<2;n++){let t=[[0,0,0,1.94],[1.53,1.08,.59,1.65],[2.11,-.91,-.53,1.51],[3.47,1.51,-.29,1.72],[4.12,-.15,.49,1.42]];for(let[e,[i,s,r,o]]of t.entries())de(Ai,o-.07*n,a=>{let l=(a-i*.59)*.204+n*_e,c=26+Me*n/2-1.86*a+i-.72*L(l),h=5.74+s+.49*L(l)+.146*L(2.2*l+e);return me(c,h,3.23+r+.52*J(l+.67)+.18*L(1.9*l+e))},.05*J(e),!e&&!n?"tuna":"")}function X_(){let n=[];function t(r,o,a){let l=[],c=On(r,o,(h,u)=>{let f=a(h,u);return l.push(f.x/1254,f.y/1254),Ft((936-f.x)/604,(615-f.y)/604,f.z/604)});c.setAttribute("uv",new jt(l,2)),n.push(c)}let e=$e([[637,631,650],[667,592,672],[724,555,696],[788,530,705],[870,510,710],[938,525,693],[1042,585,645],[1091,603,622],[1114,607,615]]),i=$e([[3,0],[27,0],[47,0],[56,0],[54,0],[45,0],[22,0],[11,0],[2,0]]);t(13,8,(r,o)=>{let a=e(r);return Ft(a.x,Yt(a.y,a.z,.5-.5*J(Dt*o)),i(r).x*L(Dt*o))});function s(r,o){let a=$e(r),l=$e(o);t(4,4,(c,h)=>{let u=a(c).lerp(l(c),.5-.5*J(Dt*h));return u.z=4*L(Dt*h)*(1-c),u})}return s([[1067,604],[1143,574],[1228,501]],[[1110,619],[1164,589],[1228,501]]),s([[1070,604],[1153,637],[1231,739]],[[1098,618],[1157,675],[1231,739]]),s([[862,536],[969,452]],[[1037,581],[951,495],[969,452]]),s([[862,689],[987,756]],[[1065,628],[974,710],[987,756]]),Fn(n)}var q_=Vn(`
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
`,{},{pattern:{value:Xd.tex}},"uniform sampler2D pattern;"),Ws=[];function Ci(n,t,e,i,s,r,o,a,l,c,h=!1){let u={s0:t,x0:e,y0:i,speed:s,span:o,depth:a,height:l,over:h,phase:pt(0,Dt),members:[]};for(let f=0;f<n;f++){let d=((f+Rn())/n-.5)*2,g=f*2.399963+u.phase+pt(-.27,.27),x=gn(Rn()*(1-d*d)),m=r*pt(.69,1.19);u.members.push({u:d*o,x:J(g)*x*a,y:L(g)*x*l,len:m,phase:pt(0,Dt),beat:pt(5.6,8.1)*(.78+.079/m),gold:c*pt(.83,1)})}Ws.push(u)}for(let n of[-1,1])for(let t=0;t<16;t++){let e=(t+.45)*Me/16+(n>0?2.86:0);Ci(40,e,n*pt(4.76,6.4),pt(2.45,4.47),Ze([-1,1])*pt(.52,.81),pt(.245,.382),pt(3.11,4.93),1.02,.79,.18),Ci(14,e+4.2,n*3.74,pt(1.35,2.91),Ze([-1,1])*pt(.43,.75),pt(.43,.648),3.29,.59,.73,.99),Ci(17,e+2.19,n*3.43,pt(.02,.85),Ze([-1,1])*pt(.29,.47),pt(.209,.354),2.58,.46,.48,.59)}for(let n=0;n<12;n++)Ci(47,Me*(n+.81)/12,0,5.23+1.57*Rn(),Ze([-1,1])*pt(.74,.92),pt(.275,.439),4.16,.69,.74,n%3?.26:.91,!0);Ci(57,85,-9.81,1.26,.57,.34,5.43,1.67,.97,.69);Ci(43,7,-4.29,1.05,-.43,.27,3.71,.6,.54,.28);Ci(74,12.36,0,5.57,-.37,.328,3.5,.81,.55,.44,!0);Ws.at(-1).crossing=!0;for(let n=0;n<10;n++)Ci(13,16.34*n,-11.55,3.14+.88*L(n),n%2?.55:-.57,.68,5.2,1.37,1.11,.81);for(let[n,t,e,i]of[[7.8,-5.78,3.94,75],[31.7,-6.32,3.1,93],[82.4,-7.35,3.05,98],[132.4,-6.56,3.2,86]]){Ci(i,n,t,e,0,.322,2.18,1.15,1.02,.82);let s=Ws.at(-1);s.whirl=!0,s.members.forEach((r,o)=>{r.angle=o*2.399963,r.radius=.52+.52*gn(Rn()),r.delay=.51*r.u+.32*r.x})}var lu=Ws.reduce((n,t)=>n+t.members.length,0),pp=X_(),Ar=new Wi(new Float32Array(3*lu),3);Ar.setUsage(Sl);pp.setAttribute("tint",Ar);var mp=new Float32Array(lu),is=new Jr(pp,q_,lu);is.frustumCulled=!1;is.instanceMatrix.setUsage(Sl);Ii.add(is);var Ti=new tn,si=Ft(),Ns=Ft(),Sd=Ft(),qh=new Ss,Y_=new Ae,zh=new Yn;function Gl(n,t){return zh.center.copy(n),zh.radius=t,qh.intersectsSphere(zh)}var kh=new zl(Cr,ot,nc,se(Wh,2.69)+.045,8.75),Z_=new Map([[kn,"shark"],[Jn,"shark"],[xn,"shark"],[ri,"ray"],[sc,"ribbon"],[Eo,"turtle"],[ic,"mola"],[rc,"blue"],[wo,"whale"],[Kn,"orca"],[cn,"mega"],[To,"liv"],[Co,"marlin"],[Ai,"tuna"]]),cu=hs.slice(1).sort((n,t)=>t.length-n.length),gp=cu.filter(n=>n.model===Kn);for(let n of cu){let t=Z_.get(n.model),e=n.model===Er[2]||n.model===Er[3];n.body=t?pd(n,t):Dh(n.length,e?.25:.34)}var wd=[kn,Jn,xn,ri,wo,rc,Kn,cn,To,Co,Ai].flatMap(([n])=>Ii.children.filter(t=>t.geometry===n).map(t=>({o:t,axis:Ft(),predator:!!t.userData.attack,radius:t.userData.attack?Et(1.45,3.8,.39*t.scale.x+.58):Et(.87,2.32,.31*t.scale.x)}))),Be=Ft(),Yh=[];function Td(n,t,e){for(let{o:i,axis:s,radius:r,predator:o}of Yh){Be.subVectors(e,i.position);let a=i.scale.x;if(Be.lengthSq()>(a*.65+r)**2)continue;let l=Be.dot(s);Be.addScaledVector(s,-Et(-a*.38,a*(o?.65:.49),l));let c=Be.length();if(c>=r)continue;let h=1-c/r,u=h*h*(3-2*h)*r*(o?1.05:.71);if(o){let f=.63*Math.tanh((Be.x*s.z-Be.z*s.x)*3+.51*J(t.phase));Be.x+=s.z*f,Be.z-=s.x*f}if(Be.y+=.26*L(t.phase),Be.multiplyScalar(u/gn(.19+Be.lengthSq())),e.y+Be.y<4.06){let f=Math.hypot(e.x+Be.x-ot,e.z+Be.z),d=1-(1-It(3.06,3.74,Bt(f-ot)))*(1-It(3.55,4.06,e.y+Be.y));Be.x*=d,Be.z*=d,Be.y<0&&(Be.y*=d)}e.add(Be)}}function Zh(n,t,e,i,s=!1){let r=n.s0+n.speed*e+t.u,o=n.phase+.55*t.u+.34*e,a=.67*e+t.phase,l,c;if(n.whirl){let h=e-t.delay,u=.36*h+.17*L(.39*h+n.phase)+n.phase,f=u+t.angle+.045*L(t.phase+.69*e),d=t.radius+.073*L(.59*h+t.phase);r=n.s0+2.13*d*J(f)+.36*L(u*.78),l=n.x0+1.46*d*L(f)+.28*L(.51*h+n.phase),c=n.y0+t.y*.85+.5*L(f+.44*L(.21*h))+.17*J(o)}else if(n.over){let h=n.crossing?-.31+.124*e+.219*t.u:.139*e+.12*n.s0+.12*t.u;l=7.9*L(h)+t.x+.42*L(o)+.12*J(a),c=n.y0+t.y+.31*J(o)+.16*L(a),r+=.42*J(h)}else{let h=n.x0>0?1:-1,f=Math.abs(n.x0)>4.5?.83:.25;l=n.x0+t.x+f*J(o)+.092*L(a);let d=ot*Math.atan2(L((r-6)/ot),J((r-6)/ot));h<0&&Bt(d)<15&&(l=Yt(l,se(-4.9,l),Et(0,1,(15-Bt(d))*.25))),l=h*se(3.04,Bt(l)),c=n.y0+t.y+.23*L(o*.93)+.115*J(a)+.047*L(t.phase*3+e*1.12)}if(r+=.127*L(a)+.19*L(o),!n.whirl&&l<0&&l>-10){let h=(r%Me+Me)%Me,u=se(ee((h-37)/6),ee((h-61)/10),ee((h-106)/9));u=se(u,ee((h-75)/6),ee(Ee(h,Me-h)/6));let f=n.y0+t.y>2.61?1.51:-1.48;c=Yt(c,Et(.51,7.65,c+f),u*It(-10,-8,l)*It(0,-3.8,l))}i.set(ot-(ot-l)*J(r/ot),c,-(ot-l)*L(r/ot)),ou(i,n.y0+t.y),s||xp(n,t,e,i)}function xp(n,t,e,i){if(t.chase){Td(n,t,i),ev(t.chase,e,i);return}for(let s of oi)nv(s,t,e,i);Td(n,t,i)}oc.push(n=>{let t=0;kh.begin(n);for(let e of cu)e.o.visible&&kh.place(e.body,e.o);oe?.specimen&&gv(oe.specimen);for(let{o:e,axis:i}of wd)e.visible&&i.set(1,0,0).applyQuaternion(e.quaternion);Wt.getWorldDirection(Sd),qh.setFromProjectionMatrix(Y_.multiplyMatrices(Wt.projectionMatrix,Wt.matrixWorldInverse));for(let{batch:e,center:i,bounds:s}of rp)e.visible=i.distanceToSquared(Wt.position)<784&&qh.intersectsBox(s);for(let e of Ws){let i=(e.s0+e.speed*n)/ot,s=si.set(ot-(ot-e.x0)*J(i),e.y0,-(ot-e.x0)*L(i)),r=e.over?13:e.whirl?6:e.span*1.5+4;if((s.distanceToSquared(Wt.position)>1225||!Gl(s,r+5))&&!oi.some(o=>o.group===e)){for(let o of e.members)o.eaten=!1;continue}Yh.length=0;for(let o of wd){let{o:a,radius:l}=o;a.visible&&s.distanceToSquared(a.position)<(a.scale.x*.65+l+r+5)**2&&Yh.push(o)}for(let o of e.members){if(o.chase&&n>o.chase.caught+.29*o.chase.tempo||(Zh(e,o,n,si,!0),!o.chase&&!o.eaten&&!Gl(si,oi.length?8:5)))continue;if(xp(e,o,n,si),o.eaten){if(si.distanceToSquared(Wt.position)<676&&Ns.copy(si).sub(Wt.position).dot(Sd)>-1)continue;o.eaten=!1}let a=si.distanceToSquared(Wt.position);if(a>676||!Gl(si,3.3))continue;Zh(e,o,n+.099,Ns),Ns.sub(si).normalize();let l=o.chase,c=l?It(-2.5,-.8,(n-l.hit)/l.tempo)*(1-It(.35,2.7,(n-l.hit)/l.tempo)):0;l&&n+.1>=l.caught&&Ns.copy(l.forward),Ti.position.copy(si),Ti.rotation.set(.126*L(e.phase+o.u*.51+n*.69)+.074*L(o.phase+n*1.72),Math.atan2(-Ns.z,Ns.x),Math.asin(Ns.y),"YZX"),ep(o,Ti,n,l?6.4:3.85,1-c);let h=o.len*Et(.01,1,(26-gn(a))*.24);Ti.scale.set(h,h*(.64+.36*o.gold),h*.89),o.body??=Dh(o.len);let u=l&&isFinite(l.caught)&&n>l.caught-.45*l.tempo;l&&l.fish.o.visible&&Ti.position.addScaledVector(l.fish.body.shift,c),kh.place(o.body,Ti,u?l.fish.body:null),Gl(Ti.position,h*.72)&&(Ti.updateMatrix(),is.setMatrixAt(t,Ti.matrix),mp[t]=o.len,Ar.setXYZ(t++,o.phase,o.beat,o.gold))}}if(is.count=t,t){let e=is.instanceMatrix;e.clearUpdateRanges(),e.addUpdateRange(0,16*t),Ar.clearUpdateRanges(),Ar.addUpdateRange(0,3*t),e.needsUpdate=Ar.needsUpdate=!0}});var Zl=hs.filter(n=>n?.jaw),$_={white:kn,tip:xn,hammer:Jn,mega:cn},$l=9,Jl=0,oe=null,oi=[];function _p(n,t){let e=t/n.tempo;return n.burst*(It(-1.25,.49,e)+.31*It(.12,2.75,e))*(1-It(2.8,14,e))}function J_(n,t){let e=t-n.hit,i=e/n.tempo,s=n.fish.basePath(t+_p(n,e)),r=It(-4.4,-.28,i)*(1-It(.58,4.6,i));return s.addScaledVector(n.steer,r),s.addScaledVector(n.flank,n.sweep*It(-4.6,-2.35,i)*(1-It(-2.35,.05,i))),s.y+=n.lift*It(-1.5,.31,i)*(1-It(.31,3.5,i)),s}function $h(n,t,e){let i=n.model===cn,s=0;if(i||n.model===kn){let a=t*(i?.73:.92)+n.length*2.3;s=(i?.52:.46)+.024*L(a)+.009*L(.47*a)}if(e===void 0)return s;let r=i?e*.82:e;if(r<.075)return Yt(s,1,It(-.66,-.11,r));let o=Ee(.05,s);return r<.41?Yt(1,o,It(.075,.41,r)):Yt(o,s,It(.41,1.4,r))}function K_(n,t){let e=n.hunt,i=n.o.userData.attack;if(!e){i.set($h(n,t),0,0);return}let s=(t-e.hit)/e.tempo,r=It(-2,-.65,s)*(1-It(.15,1.85,s));i.set($h(n,t,s),r,Dt*It(-1.65,1.1,s))}function ss(n,t){let{fish:e}=n,i=e.route,[s,r,o,a,l,c]=e.jaw,h=new tn,u=new Se,f=i(t),d=e.o.scale.x,g=$h(e,t,(t-n.hit)/n.tempo);if(e.model===cn){let v=i(t+.045).sub(i(t-.045)).normalize(),w=i(t+1.6).sub(f).normalize(),A=Et(-.24,.24,(v.z*w.x-v.x*w.z)*1.42)+.029*L(.45*t+e.length);h.rotation.set(e.tilt+A,Math.atan2(-v.z,v.x),np(e.length,v.y),"YZX")}else tp(h,i,t,f,e.length,e.tilt,u);let x=Yl(e.jaw,l,c,0,0,g),m=Yl(e.jaw,l,c,0,1,g),p=x[1]-m[1],S=l+(x[0]+m[0])*.5,M=Ft(S,c+(x[1]+m[1])*.5,0);if(e.model!==cn){let v=t*2.42*(.92+.12*L(44*d))+d*188+.37*L(t*.99+d*22),w=(t-n.hit)/n.tempo,A=Dt*It(-1.65,1.1,w),E=It(-2,-.65,w)*(1-It(.15,1.85,w));M.z=.104*.035*(1+E*.63)*L(v-(.5-l)*5.5+A),M.x-=2*S*(u.x*M.y+u.y*M.z)+S*4*S*S*(u.x**2+u.y**2)/6,M.y+=u.x*S*S,M.z+=u.y*S*S}return{point:M.multiplyScalar(d).applyQuaternion(h.quaternion).add(f),rotation:h.quaternion,halfHeight:d*p*.5,halfWidth:d*a,forward:Ft(1,0,0).applyQuaternion(h.quaternion)}}function vp(n,t,e){let i=t-n.hit,s=i/n.tempo;return e.copy(n.aim).addScaledVector(n.forward,i*n.flee*(.44+.56*It(-1.8,-.1,s))),e.addScaledVector(n.flank,n.jink*It(-.54,.05,s)),e.y+=.21*L(i*2.35)*It(-.18,-1.8,s)+Bt(n.jink)*.59*It(-.51,.03,s),s>0&&(e.y+=It(0,1.22,s)*.91),e}function j_(n){for(let t=-18;t<=9;t++){let e=n.hit+n.tempo*t/60,i=ss(n,e),s=vp(n,e,Ft());hu(s);let r=s.sub(i.point).applyQuaternion(i.rotation.invert());if(Bt(r.x)<.047*n.prey.len+.022&&Bt(r.y)+.06*n.prey.len<i.halfHeight&&Bt(r.z)<i.halfWidth*.68)return e}return 1/0}function yp(n,t,e){let i=n===cn,s=n===xn,r=n===Jn,o=i?1.42:s?.76:1,a=t+4.65*o,l=Zl.filter(E=>E.model===n&&!E.hunt);if(!l.length)return oi.find(E=>E.fish.model===n);let c=-1/0,h;for(let E of l){let C=E.basePath(a+2),_=ot-Math.hypot(C.x-ot,C.z),y=C.distanceTo(Wt.position),I=(e===E?100:0)-.48*Ee(y,31)-(E.bites||0)*2.7-Bt(C.y-2.65)-.61*Bt(_+5.43);I>c&&(h=E,c=I)}let f={fish:h,tempo:o,hit:a,burst:i?3.35:s?1.86:2.79,steer:Ft(),flank:Ft(),sweep:0,lift:i?.37:s?.08:.19};h.hunt=f;let d=ss(f,a);f.flank.crossVectors(d.forward,Ft(0,1,0)).normalize();let g=ss(f,t),x=d.point.clone().addScaledVector(d.forward,-1.44*o),m=1/0,p=Ft();for(let E of Ws){let C=(E.s0+E.speed*t)/ot;if(!(me(C*ot,E.x0,E.y0).distanceToSquared(x)>441))for(let _ of E.members){if(_.chase||_.eaten)continue;Zh(E,_,t,p,!0);let y=i?.68:s?.23:r?.34:.46,I=p.distanceTo(g.point),D=p.distanceTo(x)+(i?15:8)*Bt(y-_.len)+se(0,1.38-I)*3;D<m&&(m=D,f.group=E,f.prey=_,f.origin=p.clone())}}if(!f.prey)return h.hunt=null,null;f.prey.chase=f;let S=Et(-1,1,f.origin.clone().sub(x).dot(f.flank)),M=Math.sign(S)||1;f.sweep=-M*(r?.69:s?.18:i?.48:.34),f.steer.addScaledVector(f.flank,S*(r?.53:i?.62:.27)),f.steer.y=Et(-.29,.33,(f.origin.y-x.y)*.21);let v=ss(f,a);f.aim=v.point,f.forward=v.forward,f.flee=s?.67:i?1.07:.79;let w=Zl.reduce((E,C)=>E+(C.model===n&&C.bites||0),0),A=w>0&&(w%3===2||L(t*3.61+Jl*4.02)>.86);return h.bites=(h.bites||0)+1,f.jink=M*(A?v.halfWidth+.49:.06*v.halfWidth),f.caught=j_(f),oi.push(f),Jl++,f}function Mp(n){for(let t=oi.length-1;t>=0;t--){let e=oi[t];n-e.hit>14*e.tempo&&(e.fish.hunt=null,e.prey.chase=null,isFinite(e.caught)&&(e.prey.eaten=!0),oi.splice(t,1))}}function Q_(n){if(Mp(n),n>=$l){let t=[kn,Jn,xn,cn,kn,xn,Jn];yp(t[Jl%t.length],n),$l=n+15+5*(.5+.5*L(n*7.73))}}function tv(){for(let n of oi)n.prey.chase=null,n.fish.hunt=null;for(let n of Ws)for(let t of n.members)t.eaten=!1;for(let n of Zl)n.bites=0;oi.length=0,oe=null,Jl=0,$l=9}function ev(n,t,e){let i=(t-n.hit)/n.tempo;if(t>=n.caught){let r=ss(n,t),o=It(0,.28*n.tempo,t-n.caught);return e.copy(r.point).addScaledVector(r.forward,-o*(.135*n.fish.length+.4*n.prey.len)),!0}if(i>=5)return!1;let s=It(-4.65,-1.15,i)*(1-It(.7,5,i));return e.lerp(vp(n,t,Ft()),s),hu(e),i<1}function hu(n){let t=Math.hypot(n.x-ot,n.z),e=ot-t;Bt(e)<3.07&&n.y<4.07&&(n.y=se(n.y,.94+gn(se(0,3.07**2-e**2)))),n.y=Et(.28,8.82,n.y)}function nv(n,t,e,i){let s=(e-n.hit)/n.tempo;if(s<-1.8||s>4.8)return;let r=i.distanceToSquared(n.aim),o=n.fish.model===cn?7.34:5.42;if(r>o*o)return;let a=gn(r),l=.17*L(t.phase*13.1)+.09*a,h=It(-1.48+l,-.12+l,s)*(1-It(.56+l,4.6,s))*(1-It(.32,o,a))*(o*.52);if(h<=0)return;let u=Be.subVectors(i,n.aim),f=u.dot(n.forward);u.addScaledVector(n.forward,.32-f*.75),u.y+=.55*L(t.phase+3*t.u);let d=u.dot(n.flank);u.addScaledVector(n.flank,.74*Math.tanh(d*3.2+.16*L(t.phase))),i.addScaledVector(u,h/gn(.28+u.lengthSq())),hu(i)}var os=1.58,ye=0,Ne=0,re=0,Je=0,$n=0,Ki=1,ln=1;function ji(){return oe?.specimen?.model!==Kn?1:Et(.54,1,Wt.aspect*Math.tan(Wt.fov*_e/360)/.68)}function uu(){let n=ln===ji();Wt.aspect=innerWidth/innerHeight,Wt.fov=60+se(0,1.18-Wt.aspect)*24,Ki=Et(ji(),Hs(),Ki),ln=n?ji():Et(ji(),Hs(),ln),Wt.zoom=Ki,Wt.updateProjectionMatrix();let t=Bs*Ee(devicePixelRatio,Math.sqrt(4e6/(innerWidth*innerHeight)));En.setDrawingBufferSize(innerWidth,innerHeight,t)}addEventListener("resize",uu);var Ad=-1/0;function iv(){if(Q_(Ne),oe?.specimen){let n=oe.specimen;if(n.model!==Vs&&n.model!==Kn){let t=n.route(Ne);re=ot*Math.atan2(-t.z,ot-t.x)+oe.lead}}else oe&&Cp();fu(),Wt.position.copy(me(re,ye,os)),Wt.rotation.set(.17+$n,-re/ot+.026+Je,0,"YXZ"),kd.position.copy(Wt.position),Kh.value=Ne;for(let n of oc)n(Ne);av(),Ne!==Ad&&(En.setRenderTarget(Bd),En.render(jh,Od),En.setRenderTarget(null),Ad=Ne),En.render(Ii,Wt)}var Kl=new Map([[Vs,["\uD770\uB3D9\uAC00\uB9AC","\uC8FC\uD669\uC0C9 \uBAB8\uC5D0 \uD770 \uB760\uAC00 \uC138 \uC904 \uC788\uC5B4\uC694. \uAC00\uC6B4\uB370 \uB760\uB294 \uBA38\uB9AC \uCABD\uC73C\uB85C \uBCFC\uB85D\uD569\uB2C8\uB2E4. \uBC14\uB2E4\uC5D0\uC11C\uB294 \uB9D0\uBBF8\uC798\uC758 \uCD09\uC218 \uC0AC\uC774\uC5D0 \uBAB8\uC744 \uC228\uACA8\uC694."]],[Co,["\uCCAD\uC0C8\uCE58","\uCC3D\uCC98\uB7FC \uAE38\uAC8C \uBED7\uC740 \uC704\uD131\uACFC \uC55E\uCABD\uC774 \uB192\uC774 \uC19F\uC740 \uB4F1\uC9C0\uB290\uB7EC\uBBF8\uAC00 \uD2B9\uC9D5\uC774\uC5D0\uC694. \uD478\uB978 \uB4F1 \uC544\uB798\uB85C \uC605\uC740 \uC904\uBB34\uB2AC\uAC00 \uC774\uC5B4\uC9D1\uB2C8\uB2E4."]],[Ai,["\uCC38\uCE58 \xB7 \uCC38\uB2E4\uB791\uC5B4","\uB4F1\uC740 \uC9D9\uC740 \uCCAD\uC0C9\uC774\uACE0 \uBC30\uB294 \uC740\uBE5B\uC774\uC5D0\uC694. \uCD08\uC2B9\uB2EC \uBAA8\uC591\uC758 \uAF2C\uB9AC \uC55E\uC5D0 \uC791\uC740 \uB178\uB780 \uC9C0\uB290\uB7EC\uBBF8\uAC00 \uC904\uC9C0\uC5B4 \uC788\uC2B5\uB2C8\uB2E4."]],[kn,["\uBC31\uC0C1\uC544\uB9AC","\uBE60\uB978 \uC21C\uAC04 \uAC00\uC18D\uC73C\uB85C \uBB3C\uAC1C\uB098 \uBB3C\uACE0\uAE30\uC5D0 \uC811\uADFC\uD574\uC694. \uB4F1\uACFC \uBC30\uC758 \uC0C9\uC774 \uB2EC\uB77C \uC704\uC544\uB798\uC5D0\uC11C \uBAB8\uC744 \uC228\uAE30\uAE30 \uC88B\uC2B5\uB2C8\uB2E4."]],[Jn,["\uADC0\uC0C1\uC5B4","\uB113\uC740 \uBA38\uB9AC \uC591\uB05D\uC5D0 \uB208\uC774 \uC788\uC5B4\uC694. \uBA38\uB9AC \uC544\uB798\uC758 \uAC10\uAC01 \uAE30\uAD00\uC73C\uB85C \uBAA8\uB798\uC5D0 \uC228\uC740 \uBA39\uC774\uC758 \uBBF8\uC57D\uD55C \uC804\uAE30 \uC2E0\uD638\uB3C4 \uAC10\uC9C0\uD569\uB2C8\uB2E4."]],[xn,["\uBE14\uB799\uD301 \uC0C1\uC5B4","\uB4F1\uC9C0\uB290\uB7EC\uBBF8 \uB05D\uC758 \uAC80\uC740 \uBB34\uB2AC\uAC00 \uD2B9\uC9D5\uC778 \uAC80\uC740\uC9C0\uB290\uB7EC\uBBF8\uCD08\uC0C1\uC5B4\uC785\uB2C8\uB2E4. \uC595\uC740 \uC0B0\uD638\uCD08 \uC8FC\uBCC0\uC5D0\uC11C \uC791\uC740 \uBB3C\uACE0\uAE30\uB97C \uC0AC\uB0E5\uD574\uC694."]],[cn,["\uBA54\uAC08\uB85C\uB3C8","\uBA78\uC885\uD55C \uAC70\uB300 \uC0C1\uC5B4\uC785\uB2C8\uB2E4. \uB0A8\uC544 \uC788\uB294 \uC774\uBE68\uACFC \uCC99\uCD94\uBF08\uB97C \uBC14\uD0D5\uC73C\uB85C \uD06C\uAE30\uC640 \uC0DD\uAE40\uC0C8\uB97C \uCD94\uC815\uD569\uB2C8\uB2E4.","\uCD94\uC815 \uBCF5\uC6D0"]],[To,["\uB9AC\uBE44\uC544\uD0C4","\uB9AC\uBE44\uC544\uD0C4 \uBA5C\uBE4C\uB808\uC774\uB294 \uD398\uB8E8\uC5D0\uC11C \uD654\uC11D\uC774 \uBC1C\uACAC\uB41C \uACE0\uB300 \uD5A5\uC720\uACE0\uB798\uB958\uC785\uB2C8\uB2E4. \uC704\uC544\uB798 \uD131\uC5D0 \uBAA8\uB450 \uD070 \uC774\uBE68\uC774 \uC788\uC5C8\uC5B4\uC694.","\uAC00\uC0C1 \uC804\uC2DC"]],[Kn,["\uBC94\uACE0\uB798","\uB208\uCC98\uB7FC \uBCF4\uC774\uB294 \uD770 \uBC18\uC810 \uC55E\uCABD\uC5D0 \uC791\uC740 \uB208\uC774 \uC788\uC5B4\uC694. \uAC00\uC871 \uBB34\uB9AC\uC640 \uC18C\uB9AC\uB85C \uC5F0\uB77D\uD558\uACE0 \uD568\uAED8 \uC0AC\uB0E5\uD569\uB2C8\uB2E4."]],[wo,["\uD639\uB4F1\uACE0\uB798","\uBAB8\uAE38\uC774\uC758 \uC57D 3\uBD84\uC758 1\uC5D0 \uC774\uB974\uB294 \uAE34 \uAC00\uC2B4\uC9C0\uB290\uB7EC\uBBF8\uAC00 \uD2B9\uC9D5\uC785\uB2C8\uB2E4. \uC218\uCEF7\uC740 \uAE34 \uB178\uB798\uB97C \uBC18\uBCF5\uD574\uC11C \uBD88\uB7EC\uC694."]],[rc,["\uD770\uAE34\uC218\uC5FC\uACE0\uB798","\uB300\uC655\uACE0\uB798\uB77C\uACE0\uB3C4 \uBD88\uB9BD\uB2C8\uB2E4. \uAC70\uB300\uD55C \uC785\uC73C\uB85C \uBC14\uB2F7\uBB3C\uACFC \uD06C\uB9B4\uC744 \uC0BC\uD0A8 \uB4A4 \uC218\uC5FC\uD310\uC73C\uB85C \uD06C\uB9B4\uC744 \uAC78\uB7EC \uBA39\uC5B4\uC694."]],[ri,["\uAC00\uC624\uB9AC","\uB0A0\uAC1C\uCC98\uB7FC \uB113\uC740 \uAC00\uC2B4\uC9C0\uB290\uB7EC\uBBF8\uB97C \uC6C0\uC9C1\uC5EC \uD5E4\uC5C4\uCE69\uB2C8\uB2E4. \uBC30 \uCABD\uC5D0\uB294 \uBB3C\uC774 \uBE60\uC838\uB098\uAC00\uB294 \uC544\uAC00\uBBF8\uAD6C\uBA4D\uC774 \uC788\uC5B4\uC694.","\uB108\uBE44"]],[Eo,["\uBC14\uB2E4\uAC70\uBD81","\uD478\uB978\uBC14\uB2E4\uAC70\uBD81\uC740 \uC55E\uC9C0\uB290\uB7EC\uBBF8\uB85C \uBB3C\uC744 \uBC00\uACE0 \uB4B7\uC9C0\uB290\uB7EC\uBBF8\uB85C \uBC29\uD5A5\uC744 \uC7A1\uC2B5\uB2C8\uB2E4. \uC228\uC744 \uC26C\uB7EC \uC218\uBA74\uC5D0 \uC62C\uB77C\uC640\uC694."]],[ic,["\uAC1C\uBCF5\uCE58","\uB4F1\uC9C0\uB290\uB7EC\uBBF8\uC640 \uB4B7\uC9C0\uB290\uB7EC\uBBF8\uB97C \uD568\uAED8 \uC6C0\uC9C1\uC5EC \uD5E4\uC5C4\uCE69\uB2C8\uB2E4. \uD574\uD30C\uB9AC\uC640 \uC0B4\uD30C \uAC19\uC740 \uB3D9\uBB3C\uB3C4 \uBA39\uC5B4\uC694."]],[tu,["\uBCF5\uC5B4","\uC704\uD611\uC744 \uBC1B\uC73C\uBA74 \uBB3C\uC744 \uC0BC\uCF1C \uBAB8\uC744 \uD06C\uAC8C \uBD80\uD480\uB9BD\uB2C8\uB2E4. \uD3C9\uC18C\uC5D0\uB294 \uC791\uC740 \uC9C0\uB290\uB7EC\uBBF8\uB97C \uBE60\uB974\uAC8C \uC6C0\uC9C1\uC5EC\uC694."]],[sc,["\uC0B0\uAC08\uCE58","\uAC00\uB298\uACE0 \uAE34 \uC740\uBE5B \uBAB8 \uC704\uB85C \uBD89\uC740 \uB4F1\uC9C0\uB290\uB7EC\uBBF8\uAC00 \uC774\uC5B4\uC838\uC694. \uC774 \uC9C0\uB290\uB7EC\uBBF8\uB97C \uBB3C\uACB0\uCC98\uB7FC \uC6C0\uC9C1\uC5EC \uD5E4\uC5C4\uCE69\uB2C8\uB2E4."]],[is,["\uC804\uAC31\uC774\uB958","\uBB34\uB9AC\uB97C \uC9C0\uC5B4 \uC6C0\uC9C1\uC774\uBA70 \uC774\uC6C3\uD55C \uBB3C\uACE0\uAE30\uC640 \uAC04\uACA9\uACFC \uC9C4\uD589 \uBC29\uD5A5\uC744 \uB9DE\uCDA5\uB2C8\uB2E4."]],...Er.map((n,t)=>[n,[["\uB098\uBE44\uACE0\uAE30\uB958","\uC904\uBB34\uB2AC \uB098\uBE44\uACE0\uAE30\uB958","\uC740\uBE5B \uC804\uAC31\uC774\uB958","\uB178\uB791\uAF2C\uB9AC \uC804\uAC31\uC774\uB958","\uC8FC\uD669\uBE5B \uC0B0\uD638\uCD08 \uBB3C\uACE0\uAE30","\uD30C\uB780 \uC0B0\uD638\uCD08 \uBB3C\uACE0\uAE30"][t],t<2?"\uB0A9\uC791\uD55C \uBAB8\uACFC \uBFB0\uC871\uD55C \uC8FC\uB465\uC774\uAC00 \uC0B0\uD638 \uD2C8\uC5D0\uC11C \uBA39\uC774\uB97C \uCC3E\uB294 \uB370 \uC720\uB9AC\uD569\uB2C8\uB2E4.":t<4?"\uAC08\uB77C\uC9C4 \uAF2C\uB9AC\uC9C0\uB290\uB7EC\uBBF8\uB85C \uBB3C\uC744 \uBC00\uC5B4 \uBE60\uB974\uAC8C \uD5E4\uC5C4\uCE69\uB2C8\uB2E4.":"\uC0B0\uD638\uC640 \uBC14\uC704 \uC0AC\uC774\uB97C \uC624\uAC00\uBA70 \uBA39\uC774\uB97C \uCC3E\uACE0 \uBAB8\uC744 \uC228\uAE41\uB2C8\uB2E4."]])]),Ed=Pt("guide"),Cd=new wn(7,7,{depthBuffer:!0}),Vh=new Uint8Array(196);for(let n of hs.slice(1)){let t=n.o;t.onBeforeRender=()=>{n.jaw&&(t.material.uniforms.attack.value.copy(t.userData.attack),t.material.uniformsNeedUpdate=!0),t.userData.spine&&(t.material.uniforms.spine.value.copy(t.userData.spine),t.material.uniformsNeedUpdate=!0),ql.value&&(t.material.uniforms.pickKey.value=t.userData.pickId,t.material.uniformsNeedUpdate=!0)}}function bp(n,t){let e=Wt.clone(),i=innerWidth,s=innerHeight;e.setViewOffset(i,s,Math.round(n)-3,Math.round(t)-3,7,7);let r=Ii.children.filter(c=>c.visible&&(c.material?.transparent||!c.material?.uniforms?.picking)),o=En.getRenderTarget();try{r.forEach(c=>c.visible=!1),ql.value=1,En.setRenderTarget(Cd),En.render(Ii,e),En.readRenderTargetPixels(Cd,0,0,7,7,Vh)}finally{En.setRenderTarget(o),ql.value=0,r.forEach(c=>c.visible=!0)}let a=0,l=99;for(let c=0;c<49;c++){let h=Vh[c*4]+256*Vh[4*c+1],u=(c%7-3)**2+(Math.floor(c/7)-3)**2;h&&u<l&&(a=h,l=u)}return a>=4096?{model:is,length:mp[a-4096]}:hs[a]}function Pi(n){if(!n||!Kl.has(n.model)){Ed.hidden=!0;return}let[t,e,i]=Kl.get(n.model);Pt("animal").textContent=t,Pt("facts").textContent=e,Pt("measure").textContent=(i==="\uCD94\uC815 \uBCF5\uC6D0"||i==="\uAC00\uC0C1 \uC804\uC2DC"?i+"  \xB7  ":"")+(i==="\uB108\uBE44"?"\uC591 \uB0A0\uAC1C \uB108\uBE44":"\uBAB8\uAE38\uC774")+" \uC57D "+(n.length<1?Math.round(n.length*100)+" cm":Math.round(n.length*100)/100+" m"),Ed.hidden=!1}Pt("dismiss").onclick=()=>Pi(null);var we=null,jl="auto",as=Pt("musicPanel"),Ro=Pt("musicButton"),Rd=[...as.querySelectorAll("[data-track]")];function Io(n){as.hidden=!n,Ro.setAttribute("aria-expanded",String(n)),n&&(ls(!1),Pi(null),as.querySelector("[aria-pressed=true]").focus({preventScroll:!0})),hn()}Ro.onclick=()=>Io(as.hidden);Pt("closeMusic").onclick=()=>{Io(!1),Ro.focus()};document.addEventListener("pointerdown",n=>{!as.hidden&&!as.contains(n.target)&&!Ro.contains(n.target)&&!Pt("sound").contains(n.target)&&Io(!1)});function Po(){if(!we)return;let{ctx:n,water:t,environment:e,music:i,playing:s}=we,r=n.currentTime,o=jl==="water"||Pt("withWater").checked;e.gain.setTargetAtTime(o?1:0,r,.08),t.gain.setTargetAtTime(s?.54:1,r,.32),i.volume(Number(Pt("musicLevel").value)/100)}function Id(n,t){we.playing=t,Po(),Pt("nowPlaying").textContent=we.enabled?n:"\uC18C\uB9AC \uAEBC\uC9D0",Pt("sound").title=we.enabled?n+" / \uC18C\uB9AC \uB044\uAE30 (M)":"\uC18C\uB9AC \uCF1C\uAE30 (M)"}function uc(){we?.enabled&&we.music.select(ud(jl,Pt("zone").textContent,Qi.value))}for(let n of Rd)n.onclick=()=>{jl=n.dataset.track;for(let t of Rd)t.setAttribute("aria-pressed",String(t===n));Pt("musicMix").hidden=jl==="water",Po(),we?.enabled?uc():Sp(!0)};Pt("withWater").onchange=Po;Pt("musicLevel").oninput=Po;async function sv(n){if(!we){let i=new AudioContext,s=i.createGain();s.gain.value=0,s.connect(i.destination);let r=i.createGain(),o=i.createGain();r.connect(o).connect(s);let a=i.createBuffer(2,i.sampleRate*6,i.sampleRate);for(let f=0;f<2;f++){let d=a.getChannelData(f),g=0;for(let x=0;x<d.length;x++)g=.977*g+.064*(Math.random()-.5),d[x]=g}let l=i.createBufferSource(),c=i.createBiquadFilter();c.type="lowpass",c.frequency.value=415,l.buffer=a,l.loop=!0,l.connect(c).connect(r),l.start();let h=i.createOscillator(),u=i.createGain();h.frequency.value=.077,u.gain.value=135,h.connect(u).connect(c.frequency),h.start(),we={ctx:i,master:s,water:r,environment:o,enabled:!1,next:0,call:0,playing:!1,music:fd(i,s,Id)}}let{ctx:t,master:e}=we;if(we.enabled=n,clearTimeout(we.suspendTimer),n){if(await t.resume(),!we.enabled)return;Po(),uc()}else Id("",we.playing),we.suspendTimer=setTimeout(()=>{we.enabled||t.suspend()},420);e.gain.setTargetAtTime(n?.68:0,t.currentTime,.09),Pt("sound").setAttribute("aria-pressed",String(n)),Pt("soundWave").setAttribute("d",n?"M16 8q4 4 0 8m3-11q7 7 0 14":"M16 9l6 6m0-6-6 6"),hn()}function Sp(n){sv(n).catch(()=>{we&&(we.enabled=!1),Pt("nowPlaying").textContent=Pt("sound").title="\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB294 \uC624\uB514\uC624\uB97C \uC7AC\uC0DD\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4"})}Pt("sound").onclick=()=>Sp(!we?.enabled);function rv(){if(!we?.enabled)return;let{ctx:n,environment:t}=we,e=n.currentTime;function i(s,r,o,a,l,c,h=t){let u=n.createOscillator(),f=n.createGain();u.frequency.setValueAtTime(o,s),u.frequency.exponentialRampToValueAtTime(a,s+r*.46),u.frequency.exponentialRampToValueAtTime(l,s+r),f.gain.setValueAtTime(1e-5,s),f.gain.linearRampToValueAtTime(c,s+r*.22),f.gain.exponentialRampToValueAtTime(1e-5,s+r),u.connect(f).connect(h),u.start(s),u.stop(s+r+.03)}if(e>we.next){we.next=e+1.4+Math.random()*4;for(let s=0;s<4;s++){let r=315+Math.random()*610;i(e+.16*s,.115,r,1.29*r,1.34*r,.012,we.water)}}if(e>we.call){let s=Et(0,1,1-Wt.position.distanceTo(me(86.2,-3,2))/23);if(s>.08){for(let r=1;r<=3;r++)i(e,4.85,112*r,183*r,81*r,.069*s/(r*r)),i(e+3.06,3.06,229*r,137*r,106*r,.035*s/(r*r));we.call=e+12+Math.random()*8}}}var Hh=matchMedia("(prefers-reduced-motion: reduce)").matches,Pr=!1,Os=!1,Mo=performance.now(),Pd,rs=0,li=0,ci=0,Cn=!0,fc=Pt("keys");function ls(n){fc.hidden=!n,Pt("help").setAttribute("aria-expanded",String(n)),n&&(Io(!1),Pi(null)),hn()}Pt("help").onclick=()=>ls(fc.hidden);function fu(){ye=Et(-1.78,1.78,ye)}var Qi=Pt("lightMode"),Jh=Nd();Qi.onchange=()=>{Jh.set(+(Qi.value==="dusk"),+(Qi.value==="night")),uc(),Qi.blur(),Cn=!0,hn()};function Hs(){let n=oe?.specimen?.model,t=n===Vs?16:n===Ai?36:45;return Math.tan(Wt.fov*_e/360)/Math.tan(t*_e/360)}var ov=hs.slice(1).filter(n=>n.length>1||n.model===Eo||n.model===tu||n.model===Vs),Fs=null;Pt("nearby").onclick=()=>{ls(!1),Pi(Fs)};function av(){let n=(re%Me+Me)%Me,t=n<15||n>=151?"\uC0B0\uD638 \uC815\uC6D0":n<50?"\uC0C1\uC5B4 \uD130\uB110":n<75?"\uACE0\uB300 \uBC14\uB2E4":n<98?"\uBA3C\uBC14\uB2E4":n<117?"\uACE0\uB300 \uBC14\uB2E4":n<145?"\uACE0\uB798 \uD574\uC5ED":"\uC0B0\uD638 \uC815\uC6D0";Pt("zone").textContent!==t&&(Pt("zone").textContent=t,uc());let e=null,i=0,s=Wt.getWorldDirection(Ft()),r=Ft();for(let o of ov){if(!o.o.visible||!Kl.has(o.model))continue;r.copy(o.o.position).sub(Wt.position);let a=r.length(),l=s.dot(r.normalize());if(l<.86||a>32)continue;let c=(l-.85)*Math.sqrt(o.length/a)*(o===Fs?1.18:1);c>i&&(i=c,e=o)}oe?.specimen&&(e=oe.specimen),Fs!==e&&(Fs=e,Pt("nearby").hidden=!Fs,Pt("nearby").textContent=Fs?Kl.get(Fs.model)[0]:"")}function _o(n){ln=Et(ji(),Hs(),ln*n),Cn=!0,hn()}var dc=new Set,ai=new Map;function hn(){document.body.classList.remove("quiet"),clearTimeout(Pd),!Pr&&fc.hidden&&as.hidden&&(Pd=setTimeout(()=>document.body.classList.add("quiet"),4600))}function Lo(n){Pr=n,Pt("pause").setAttribute("aria-label",n?"\uC7AC\uC0DD":"\uC77C\uC2DC \uC815\uC9C0"),Pt("pause").title=(n?"\uC7AC\uC0DD":"\uC77C\uC2DC \uC815\uC9C0")+" (Space)",Pt("pause").querySelector("path").setAttribute("d",n?"M7 5v14l11-7z":"M8 5v14M16 5v14"),hn()}function Do(n){n&&(oe=null),Os=n,Pt("walk").setAttribute("aria-pressed",n),Pt("walk").querySelector("span").textContent=n?"\uC0B0\uCC45 \uC911\uC9C0":"\uC790\uB3D9 \uC0B0\uCC45",n&&(rs=0,ts=es=0,Lo(!1),Je=Math.atan2(L(Je),J(Je)),li=ci=0,pu=!0),hn()}function du(){tv(),Pi(null),ls(!1),ln=1,Do(!1),re=Ne=rs=ts=es=ye=Je=$n=li=ci=0,Cn=!0}Pt("walk").onclick=()=>Do(!Os);Pt("pause").onclick=()=>Lo(!Pr);Pt("reset").onclick=du;Pt("full").hidden=!document.fullscreenEnabled;Pt("full").hidden||(Pt("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen(),document.addEventListener("fullscreenchange",()=>{let n=document.fullscreenElement?"\uC804\uCCB4 \uD654\uBA74 \uC885\uB8CC":"\uC804\uCCB4 \uD654\uBA74";Pt("full").setAttribute("aria-label",n),Pt("full").title=n+" (F)",Pt("full").querySelector("path").setAttribute("d",document.fullscreenElement?"M4 9h5V4m6 0v5h5M9 20v-5H4m16 0h-5v5":"M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5")}));var ts=0,es=0,Ql=0,tc=0,pu=!1,bo=null;function wp(n){oe=null,Os&&Do(!1),rs=Et(-3,3,rs+n)}var zs=Pt("pad");function Tp(n){if(n.pointerId!==bo)return;let t=zs.getBoundingClientRect(),e=n.clientX-t.left-t.width/2,i=t.top+t.height/2-n.clientY,s=se(33,Math.hypot(e,i));Ql=e/s,tc=i/s,Pt("knob").style.transform="translate("+33*Ql+"px,"+-33*tc+"px)"}zs.onpointerdown=n=>{bo=n.pointerId,zs.setPointerCapture(bo),wp(0),Tp(n)};zs.onpointermove=Tp;zs.onlostpointercapture=zs.onpointercancel=zs.onpointerup=n=>{bo===n.pointerId&&(Ql=tc=0,bo=null,Pt("knob").style.transform="")};function lv(n,t){let e=.026+Je-re/ot,i=-L(e)*n+J(e)*t,s=-J(e)*n-L(e)*t,r=re/ot,o=ot-(ot-ye)*J(r)+i,a=-(ot-ye)*L(r)+s,l=Math.atan2(-a,ot-o),c=Math.atan2(L(l-r),J(l-r));re+=ot*c,Je+=c,li+=c,ye=ot-Math.hypot(o-ot,a),fu(),Cn=!0}Ri.onwheel=n=>{n.preventDefault(),_o(Ue(Et(-.36,.36,-n.deltaY*(n.deltaMode===1?.044:n.deltaMode===2?.55:.00165))))};function Ld(){let[n,t]=ai.values();return se(3,Math.hypot(n.x-t.x,n.y-t.y))}Ri.onpointerdown=n=>{if(n.button===0){if(Ri.setPointerCapture(n.pointerId),ai.set(n.pointerId,{x:n.clientX,y:n.clientY,x0:n.clientX,y0:n.clientY,moved:!1}),ai.size>1)for(let t of ai.values())t.moved=!0;hn()}};Ri.onpointermove=n=>{let t=ai.get(n.pointerId);if(!t)return;let e=n.clientX-t.x,i=n.clientY-t.y,s=ai.size>1?Ld():0;if(Math.hypot(n.clientX-t.x0,n.clientY-t.y0)>5&&(t.moved=!0),t.x=n.clientX,t.y=n.clientY,s)_o(Ld()/s);else if(t.moved){oe=null,pu=!1;let r=1.94/(innerHeight*Ki);li+=e*r,ci=Et(-1.66,1.34,ci+i*r)}};Ri.onlostpointercapture=Ri.onpointercancel=n=>ai.delete(n.pointerId);Ri.onpointerup=n=>{let t=ai.get(n.pointerId);ai.delete(n.pointerId),t&&!t.moved&&Math.hypot(t.x0-n.clientX,t.y0-n.clientY)<6&&(ls(!1),Pi(bp(n.clientX,n.clientY)))};addEventListener("pointermove",hn);for(let n of document.querySelectorAll("button"))n.addEventListener("click",t=>{t.detail&&n.blur()});addEventListener("keydown",n=>{if(n.target.tagName!=="SELECT"&&!(n.altKey||n.ctrlKey||n.metaKey)){if(n.code==="Escape"&&!as.hidden){Io(!1),Ro.focus();return}n.target.tagName==="INPUT"&&n.code!=="KeyM"||(hn(),!(n.code==="Space"&&document.activeElement.tagName==="BUTTON")&&(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyW","KeyS","Space"].includes(n.code)&&n.preventDefault(),!n.repeat&&(dc.add(n.code),["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyW","KeyS","KeyA","KeyD"].includes(n.code)&&(wp(0),["ArrowUp","ArrowDown","KeyW","KeyS"].includes(n.code)&&(es+=["ArrowUp","KeyW"].includes(n.code)?.36:-.36),["ArrowLeft","ArrowRight","KeyA","KeyD"].includes(n.code)&&(ts+=["ArrowRight","KeyD"].includes(n.code)?.36:-.36)),n.code==="Enter"&&n.target.tagName!=="BUTTON"&&Pi(bp(innerWidth/2,innerHeight/2)),n.code==="KeyL"&&(Qi.selectedIndex=(Qi.selectedIndex+1)%3,Qi.onchange()),n.code==="KeyM"&&Pt("sound").click(),n.code==="Slash"&&ls(fc.hidden),n.code==="Escape"&&(oe=null,Pi(null),ls(!1)),(n.code==="Equal"||n.code==="NumpadAdd")&&_o(1.22),(n.code==="Minus"||n.code==="NumpadSubtract")&&_o(1/1.22),n.code==="Digit0"&&_o(ji()/ln),n.code==="KeyG"&&Do(!Os),n.code==="Space"&&Lo(!Pr),n.code==="KeyR"&&du(),n.code==="KeyF"&&document.fullscreenEnabled&&Pt("full").click())))}});addEventListener("keyup",n=>dc.delete(n.code));addEventListener("blur",()=>{dc.clear(),ai.clear()});addEventListener("resize",()=>Cn=!0);var Wl=0,mo=0,Bs=1,go=0,Tr=0,Xl=6;function cv(n){if(Xl>0){Xl--;return}if(mo+=Ee(.06,n),++Wl<15||mo<.9)return;let t=mo/Wl,e=Bs;t>.022?(e=se(.55,Bs*(t>.033?.81:.91)),go=0):t<.0178&&Bs<1?++go>=10&&(e=Ee(1,Bs*1.065),go=0):go=0,e!==Bs&&(Bs=e,uu(),Xl=3),mo=Wl=0}document.addEventListener("visibilitychange",()=>{Mo=performance.now(),Tr=mo=Wl=go=0,Xl=6});function Ap(n){let t=Et(0,.1,(n-Mo)*.001);Mo=n;let e=!Pr&&!document.hidden;if(!e)Tr=0;else if(t>0){let h=Ee(.046,t);Tr=Tr?Yt(Tr,h,.28):Ee(h,1/60)}let i=e?Tr:Ee(t,.046);e&&(Ne+=i,Os&&(re+=i*.68,ye*=Ue(-i*2.1)),cv(t));let s=h=>Number(dc.has(h)),r=tc+s("ArrowUp")+s("KeyW")-s("ArrowDown")-s("KeyS"),o=Ql+s("ArrowRight")+s("KeyD")-s("ArrowLeft")-s("KeyA");(r||o)&&(oe=null);let l=(s("ShiftLeft")||s("ShiftRight")?3.8:1.97)/se(1,Math.hypot(r,o));if(!Os){let h=1-Ue(-i*14);es=Yt(es,r*l,h),ts=Yt(ts,o*l,h),Bt(es)+Bt(ts)+Bt(rs)>5e-4&&lv(es*i+rs*h,ts*i),rs*=1-h}ln=Et(ji(),Hs(),ln),Bt(ln-Ki)>1e-5&&(Ki=Yt(Ki,ln,Hh?1:1-Ue(-i*13)),Wt.zoom=Ki,Wt.updateProjectionMatrix(),Cn=!0),Gh.value.distanceToSquared(Jh)>1e-6&&(Gh.value.lerp(Jh,Hh?1:1-Ue(-i*5)),Cn=!0),rv();let c=Hh?1:1-Ue(-i*(Os&&pu?2.4:15));(e||Cn||Bt(li-Je)+Bt(ci-$n)>5e-5)&&(Je+=(li-Je)*c,$n+=(ci-$n)*c,iv(),Cn=!1),requestAnimationFrame(Ap)}function hv(n){let t=-1/0,e;for(let i of lc){let s=i(n),r=i(n+1.9),o=r.clone().sub(s).normalize(),a=Math.atan2(-s.z,ot-s.x),l=ot*a,c=ot-Math.hypot(s.x-ot,s.z),h=ze+(Math.floor((l-ze)/Oe)+.5)*Oe,u=Wt.aspect<.87?.56:1.14,f=Et(h-u,h+u,l+.82*Math.sign(o.dot(Ft(L(a),0,-J(a))))),d=Et(-.92,1.28,(1.35-Wt.aspect)*2.2-.54),g=me(f,d,os),x=s.clone().sub(g).normalize(),m=-2.35*Bt(i(n+.12).sub(s).normalize().y)-1.62*Bt(o.y)-Bt(s.y-2.05)-.87*Bt(r.y-2.05)-2.7*Bt(o.dot(x))-.75*Bt(c+5.55);m>t&&(t=m,e={station:f,side:d,route:i,target:s.lerp(r,Et(.08,.36,Wt.aspect*.24))})}return e}var Ep=hs.slice(1).filter(n=>n.length>2);function uv(n){let t=n===cn,e=n===xn,i=t?1.42:e?.76:1,s=t?3.35:e?1.86:2.79,r=1/0,o;for(let a of Zl)if(a.model===n)for(let l=0;l<=78;l+=2){let c=Ne+l;if(a.hunt&&c<=a.hunt.hit+14*i)continue;let h=c+4.65*i,u=h+_p({burst:s,tempo:i},0),f=a.basePath(u),d=a.basePath(u+.25).sub(a.basePath(u-.25)).normalize(),g=f.clone().addScaledVector(d,a.length*.455),x=ot-Math.hypot(g.x-ot,g.z),m=ot*Math.atan2(-g.z,ot-g.x),p=ze+(Math.floor((m-ze)/Oe)+.5)*Oe,S=me(Et(p-.95,p+.95,m),Math.sign(x)*1.2,os),M=g.clone().sub(S),v=M.length();M.normalize();let w=Bt(x+(t?11.5:5.25))*.65+Bt(g.y-2.5)+4*Bt(d.y)+5*Bt(d.dot(M))+.035*l;if(!(w>=r)){for(let A of Ep){if(A===a)continue;let E=A.basePath(h).sub(S),C=A.basePath(h+.18).sub(A.basePath(h-.18)).normalize();for(let _ of[-.34,0,.34]){let y=E.clone().addScaledVector(C,_*A.length);y.addScaledVector(M,-Et(0,v,y.dot(M))),w+=se(0,1.15+.13*A.length-y.length())*3}}w<r&&(r=w,o={start:c,fish:a})}}return o}function fv(n,t,e){let i=ss(n,n.hit-.41*n.tempo),s=[n.aim,i.point,i.point.clone().addScaledVector(i.forward,-.19*n.fish.length),ss(n,n.hit+.27*n.tempo).point],r=1/0,o=t;for(let a=-32;a<=32;a++){let l=t+.12*a,c=me(l,e,os),h=Bt(a)*.022;for(let u of s){let f=Ft(),d=0,g=1;for(let p=0;p<11;p++){let S=.5*(d+g);f.lerpVectors(c,u,S);let M=ot-Math.hypot(f.x-ot,f.z);M*M+(f.y-nc)**2>Wh*Wh?g=S:d=S}let x=ot*Math.atan2(-f.z,ot-f.x),m=Bt(x-ze-Oe*Math.round((x-ze)/Oe));h+=se(0,1.18-m)**2*3.3}h<r&&(r=h,o=l)}return o}function dv(n){let t=$_[n];if(!t)return;let e=uv(t);if(!e||(Ne=e.start,Mp(Ne),$l=Ne+30,oe=yp(t,Ne,e.fish),!oe))return;let{aim:i}=oe,s=ot*Math.atan2(-i.z,ot-i.x),r=oe.forward.dot(Ft(L(s/ot),0,-J(s/ot))),o=s+(t===cn?Math.sign(r)*5.85:0),a=ze+(Math.floor((o-ze)/Oe)+.5)*Oe;re=Et(a-.95,a+.95,o),ye=Math.sign(ot-Math.hypot(i.x-ot,i.z))*(Wt.aspect<.87?-.98:t===xn?1.76:1.21),re=fv(oe,o,ye),(Wt.aspect>=.87||t===xn)&&(ln=t===kn?1.17:Hs()),Cp(),Lo(!1),Cn=!0,hn()}function Cp(){let n=oe,t=(Ne-n.hit)/n.tempo;if(t>2.1){oe=null;return}let e=ss(n,Ne),i=n.fish.body;Ne>=i.time&&Ne-i.time<.16&&e.point.add(i.shift);let s=Et(.035,.19,.105*Wt.aspect)*(n.fish.model===cn?.7:1),o=e.point.addScaledVector(e.forward,-s*n.fish.length+.47*(1-It(-2,0,t))).sub(me(re,ye,os)).normalize(),a=1-It(1.24,2.1,t),l=Math.atan2(-o.x,-o.z)+re/ot-.026-Je;Je=li=Je+a*Math.atan2(L(l),J(l)),$n=ci=Yt($n,Et(-1.43,1.34,Math.asin(o.y)-.17),a)}var pv=Ft(),Dd=Ft();function mv(){let n=1/0,t=-1/0,e=1/0,i=-1/0;for(let{o:s,length:r}of gp){Dd.set(.5*r,0,0).applyQuaternion(s.quaternion);for(let o=-1;o<=1;o+=2){let a=pv.copy(s.position).addScaledVector(Dd,o).sub(Wt.position),l=Math.atan2(-a.x,-a.z),c=Math.atan2(a.y,Math.hypot(a.x,a.z));n=Ee(n,l),t=se(t,l),e=Ee(e,c),i=se(i,c)}}Je=li=(n+t)/2+re/ot-.026,$n=ci=(e+i)/2-.17}function gv(n){if(n.model===Kn)mv();else{let t=n.o.position,e=n.body.shift,i=Ne-oe.time;oe.offset?i>=0&&i<.16?oe.offset.lerp(e,1-Ue(-i*8)):oe.offset.copy(e):oe.offset=e.clone(),oe.time=Ne;let s=t.x-Wt.position.x+oe.offset.x-e.x,r=t.y-os+oe.offset.y-e.y,o=t.z-Wt.position.z+oe.offset.z-e.z;Je=li=Math.atan2(-s,-o)+re/ot-.026,$n=ci=Math.atan2(r,Math.hypot(s,o))-.17}Wt.rotation.set(.17+$n,-re/ot+.026+Je,0,"YXZ")}function xv(n){let t={clown:Vs,marlin:Co,tuna:Ai}[n],e=t===Vs,i=e?0:t===Ai?-.66:.18,s=-1/0;for(let r of hs){if(r?.model!==t||e&&r.route!==xo.clown)continue;let o=r.route(Ne),a=ot*Math.atan2(-o.z,ot-o.x),l=ze+Oe*Math.round((a-ze)/Oe),c=Bt(a-l)+r.length*.91-Bt(o.y-3.12)*.62;c>s&&(s=c,oe={specimen:r,lead:i},re=e?ze+.5*Oe:a+i)}ye=e?1.78:Wt.aspect<.92?-.8:t===Ai?1.33:.71,ln=e?Hs():Et(1,Hs(),Wt.aspect*(t===Ai?1.47:1.22)),Cn=!0,hn()}function _v(n){if(oe=null,ls(!1),Pi(null),ln=1,n==="entry"){du();return}if(Do(!1),ye=rs=ts=es=0,n==="orca"){oe={specimen:gp[0]},re=ze+6.5*Oe,ye=Wt.aspect<1.28?1.64:-.48,ln=ji(),Cn=!0,hn();return}if(["clown","marlin","tuna"].includes(n)){xv(n);return}if(n.startsWith("hunt-")){dv(n.slice(5));return}let t;if(n==="ruin")re=6,t=Ft(-10.6,1.86,-7.19),ye=-1.51;else if(n==="bait")re=ze+5.5*Oe,t=me(31.7,-6.32,3.1),ye=-.45;else if(n==="reefFish")re=ze+.5*Oe,t=me(8.25,4.19,2.43),ye=.53;else if(n==="white"){let i=hv(Ne);re=i.station,ye=i.side,t=i.target}else{t=xo[n](Ne);let i=Math.atan2(-t.z,ot-t.x),s=ot-Math.hypot(t.x-ot,t.z);if(re=i*ot,(n==="puff"||n==="mola")&&(ye=1.74*Math.sign(s)),n==="oar"&&(ye=-1.67),["blue","whale","mega","liv"].includes(n)){re=ze+(Math.floor((re-ze)/Oe)+.5)*Oe,ye=(n==="mega"?-.23:.09)+.8*Et(0,1,(1.8-Wt.aspect)*3.2);let o=xo[n](Ne+.05).sub(t).normalize(),a=Ep.find(d=>d.route===xo[n]).length;if((n==="mega"||n==="liv")&&(n==="liv"&&(ye=Et(.42,1.74,.55+4*(1.86-Wt.aspect))),Wt.aspect<1.2)){let d=t.clone().addScaledVector(o,a*.405),g=ot*Math.atan2(-d.z,ot-d.x);re=ze+(Math.floor((g-ze)/Oe)+.5)*Oe}let l=me(re,ye,os),c=t.clone().addScaledVector(o,a*.5).distanceTo(l),h=t.clone().addScaledVector(o,-a*.5).distanceTo(l),u=.5*(h-c)/(c+h),f=Et(0,1,(1.55-Wt.aspect)*1.1);t.addScaledVector(o,Yt(u+(n==="mega"?.042:0),.389,f)*a)}["hammer","tip","ray"].includes(n)&&(ye=Et(-1.41,1.41,s*.6),Bt(s)<2.5&&(re-=1.76)),n==="mola"&&(ye=-.83),n==="turtle"&&(ye=Math.sign(s)*1.72,re-=1.09),n==="hammer"&&(re-=1.23),n==="tip"&&(ye=Et(-1.74,1.74,s*.79));let r=Math.round((re-ze)/Oe)*Oe+ze-re;Bt(r)<.61&&(re-=Math.sign(r||1)*(.61-Bt(r)))}fu();let e=t.clone().sub(me(re,ye,os));Je=li=Math.atan2(-e.x,-e.z)+re/ot-.026,$n=ci=Et(-1.43,1.34,Math.asin(e.y/e.length())-.17),Cn=!0,hn()}Pt("stops").onchange=n=>{let t=n.target.value;t&&_v(t),n.target.selectedIndex=0,n.target.blur()};Lo(Pr);uu();Promise.all([D_,En.compileAsync(Ii,Wt),En.compileAsync(jh,Od)]).then(([n])=>{for(let t of n)En.initTexture(t);Mo=performance.now(),Ap(Mo),Pt("loading").hidden=!0,hn()}).catch(n=>{Pt("loading").hidden=!0,Pt("fail").textContent="\uC7A5\uBA74\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uD398\uC774\uC9C0\uB97C \uC0C8\uB85C\uACE0\uCE68\uD574 \uC8FC\uC138\uC694.",Pt("fail").hidden=!1,console.error(n)});})();
