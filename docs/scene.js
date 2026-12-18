(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var tu=0,dc=1,eu=2;var pc=1,nu=2,Wn=3,si=0,tn=1,an=2,hi=0,os=1,fs=2,mc=3,gc=4,iu=5,Ci=100,su=101,ru=102,ou=103,au=104,lu=200,cu=201,hu=202,uu=203,Lo=204,Do=205,fu=206,du=207,pu=208,mu=209,gu=210,xu=211,_u=212,vu=213,yu=214,ia=0,sa=1,ra=2,as=3,oa=4,aa=5,la=6,ca=7,xc=0,Mu=1,bu=2,ui=0,Su=1,wu=2,Tu=3,Eu=4,Au=5,Cu=6,Ru=7;var _c=300,ds=301,ps=302,ha=303,ua=304,Gr=306,Ri=1e3,Ai=1001,Uo=1002,on=1003,Iu=1004;var Wr=1005;var xn=1006,fa=1007;var Ni=1008,da=1008,Xn=1009,vc=1010,yc=1011,er=1012,pa=1013,Fi=1014,Dn=1015,nr=1016,ma=1017,ga=1018,ir=1020,Mc=35902,bc=35899,Sc=1021,wc=1022,Tn=1023,qs=1026,sr=1027,xa=1028,_a=1029,Tc=1030,va=1031;var ya=1033,Xr=33776,qr=33777,Yr=33778,Zr=33779,Ma=35840,ba=35841,Sa=35842,wa=35843,Ta=36196,Ea=37492,Aa=37496,Ca=37808,Ra=37809,Ia=37810,Pa=37811,La=37812,Da=37813,Ua=37814,Na=37815,Fa=37816,Ba=37817,Oa=37818,za=37819,ka=37820,Va=37821,Ha=36492,Ga=36494,Wa=36495,Xa=36283,qa=36284,Ya=36285,Za=36286;var br=2300,No=2301,Io=2302,oc=2400,ac=2401,lc=2402;var Pu=3200,Lu=3201;var Du=0,Uu=1,fi="",gn="srgb",ls="srgb-linear",Sr="linear",fe="srgb";var ss=7680;var cc=519,Nu=512,Fu=513,Bu=514,Ec=515,Ou=516,zu=517,ku=518,Vu=519,hc=35044,$a=35048;var Ac="300 es",Ln=2e3,wr=2001;var ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ul=Math.PI/180,Fo=180/Math.PI;function $r(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]).toLowerCase()}function jt(n,t,e){return Math.max(t,Math.min(e,n))}function Ad(n,t){return(n%t+t)%t}function Nl(n,t,e){return(1-e)*n+e*t}function mr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function rn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ne=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*x,S=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let T=Math.sqrt(b),E=Math.atan2(T,p*S);m=Math.sin(m*E)/T,a=Math.sin(a*E)/T}let M=a*S;if(l=l*m+f*M,c=c*m+d*M,h=h*m+g*M,u=u*m+x*M,m===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Fl.copy(this).projectOnVector(t),this.sub(Fl)}reflect(t){return this.sub(Fl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fl=new F,Dh=new oi,Zt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],S=s[1],b=s[4],M=s[7],T=s[2],E=s[5],A=s[8];return r[0]=o*x+a*S+l*T,r[3]=o*m+a*b+l*E,r[6]=o*p+a*M+l*A,r[1]=c*x+h*S+u*T,r[4]=c*m+h*b+u*E,r[7]=c*p+h*M+u*A,r[2]=f*x+d*S+g*T,r[5]=f*m+d*b+g*E,r[8]=f*p+d*M+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Bl.makeScale(t,e)),this}rotate(t){return this.premultiply(Bl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Bl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bl=new Zt;function Cc(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ys(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Hu(){let n=Ys("canvas");return n.style.display="block",n}var Uh={};function Zs(n){n in Uh||(Uh[n]=!0,console.warn(n))}function Gu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Nh=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fh=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cd(){let n={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fe&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fe&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?Sr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Zs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Zs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ls]:{primaries:t,whitePoint:i,transfer:Sr,toXYZ:Nh,fromXYZ:Fh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:t,whitePoint:i,transfer:fe,toXYZ:Nh,fromXYZ:Fh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),n}var oe=Cd();function ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ps,Bo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ps===void 0&&(Ps=Ys("canvas")),Ps.width=t.width,Ps.height=t.height;let s=Ps.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ps}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ys("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ii(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ii(e[i]/255)*255):e[i]=ii(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rd=0,$s=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=$r(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ol(s[o].image)):r.push(Ol(s[o]))}else r=Ol(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ol(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Id=0,zl=new F,Qe=class n extends ri{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ai,s=Ai,r=xn,o=Ni,a=Tn,l=Xn,c=n.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=$r(),this.name="",this.source=new $s(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(zl).x}get height(){return this.source.getSize(zl).y}get depth(){return this.source.getSize(zl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_c)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ri:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case Uo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ri:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case Uo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=_c;Qe.DEFAULT_ANISOTROPY=1;var ge=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(d+1)/2,T=(p+1)/2,E=(h+f)/4,A=(u+x)/4,R=(g+m)/4;return b>M&&b>T?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=E/i,r=A/i):M>T?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=E/s,r=R/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=A/r,s=R/r),this.set(i,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-x)/S,this.z=(f-h)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oo=class extends ri{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Qe(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new $s(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Oo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Tr=class extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zo=class extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Rn):Rn.fromBufferAttribute(r,o),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ao.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ao.copy(i.boundingBox)),ao.applyMatrix4(t.matrixWorld),this.union(ao)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gr),lo.subVectors(this.max,gr),Ls.subVectors(t.a,gr),Ds.subVectors(t.b,gr),Us.subVectors(t.c,gr),yi.subVectors(Ds,Ls),Mi.subVectors(Us,Ds),ts.subVectors(Ls,Us);let e=[0,-yi.z,yi.y,0,-Mi.z,Mi.y,0,-ts.z,ts.y,yi.z,0,-yi.x,Mi.z,0,-Mi.x,ts.z,0,-ts.x,-yi.y,yi.x,0,-Mi.y,Mi.x,0,-ts.y,ts.x,0];return!kl(e,Ls,Ds,Us,lo)||(e=[1,0,0,0,1,0,0,0,1],!kl(e,Ls,Ds,Us,lo))?!1:(co.crossVectors(yi,Mi),e=[co.x,co.y,co.z],kl(e,Ls,Ds,Us,lo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},jn=[new F,new F,new F,new F,new F,new F,new F,new F],Rn=new F,ao=new Hn,Ls=new F,Ds=new F,Us=new F,yi=new F,Mi=new F,ts=new F,gr=new F,lo=new F,co=new F,es=new F;function kl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){es.fromArray(n,r);let a=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),l=t.dot(es),c=e.dot(es),h=i.dot(es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Pd=new Hn,xr=new F,Vl=new F,ai=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Pd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(xr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(Vl)),this.expandByPoint(xr.copy(t.center).sub(Vl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qn=new F,Hl=new F,ho=new F,bi=new F,Gl=new F,uo=new F,Wl=new F,Er=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qn.copy(this.origin).addScaledVector(this.direction,e),Qn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Hl.copy(t).add(e).multiplyScalar(.5),ho.copy(e).sub(t).normalize(),bi.copy(this.origin).sub(Hl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ho),a=bi.dot(this.direction),l=-bi.dot(ho),c=bi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Hl).addScaledVector(ho,f),d}intersectSphere(t,e){Qn.subVectors(t.center,this.origin);let i=Qn.dot(this.direction),s=Qn.dot(Qn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Qn)!==null}intersectTriangle(t,e,i,s,r){Gl.subVectors(e,t),uo.subVectors(i,t),Wl.crossVectors(Gl,uo);let o=this.direction.dot(Wl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bi.subVectors(this.origin,t);let l=a*this.direction.dot(uo.crossVectors(bi,uo));if(l<0)return null;let c=a*this.direction.dot(Gl.cross(bi));if(c<0||l+c>o)return null;let h=-a*bi.dot(Wl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,g,x,m)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ns.setFromMatrixColumn(t,0).length(),r=1/Ns.setFromMatrixColumn(t,1).length(),o=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ld,t,Dd)}lookAt(t,e,i){let s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Si.crossVectors(i,pn),Si.lengthSq()===0&&(Math.abs(i.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Si.crossVectors(i,pn)),Si.normalize(),fo.crossVectors(pn,Si),s[0]=Si.x,s[4]=fo.x,s[8]=pn.x,s[1]=Si.y,s[5]=fo.y,s[9]=pn.y,s[2]=Si.z,s[6]=fo.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],S=i[3],b=i[7],M=i[11],T=i[15],E=s[0],A=s[4],R=s[8],_=s[12],v=s[1],I=s[5],U=s[9],k=s[13],V=s[2],$=s[6],q=s[10],tt=s[14],X=s[3],ht=s[7],ut=s[11],wt=s[15];return r[0]=o*E+a*v+l*V+c*X,r[4]=o*A+a*I+l*$+c*ht,r[8]=o*R+a*U+l*q+c*ut,r[12]=o*_+a*k+l*tt+c*wt,r[1]=h*E+u*v+f*V+d*X,r[5]=h*A+u*I+f*$+d*ht,r[9]=h*R+u*U+f*q+d*ut,r[13]=h*_+u*k+f*tt+d*wt,r[2]=g*E+x*v+m*V+p*X,r[6]=g*A+x*I+m*$+p*ht,r[10]=g*R+x*U+m*q+p*ut,r[14]=g*_+x*k+m*tt+p*wt,r[3]=S*E+b*v+M*V+T*X,r[7]=S*A+b*I+M*$+T*ht,r[11]=S*R+b*U+M*q+T*ut,r[15]=S*_+b*k+M*tt+T*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],S=u*m*c-x*f*c+x*l*d-a*m*d-u*l*p+a*f*p,b=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,M=h*x*c-g*u*c+g*a*d-o*x*d-h*a*p+o*u*p,T=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,E=e*S+i*b+s*M+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=S*A,t[1]=(x*f*r-u*m*r-x*s*d+i*m*d+u*s*p-i*f*p)*A,t[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*p+i*l*p)*A,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*A,t[4]=b*A,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*A,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*A,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*A,t[8]=M*A,t[9]=(g*u*r-h*x*r-g*i*d+e*x*d+h*i*p-e*u*p)*A,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*p+e*a*p)*A,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*d-e*a*d)*A,t[12]=T*A,t[13]=(h*x*s-g*u*s+g*i*f-e*x*f-h*i*m+e*u*m)*A,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*m-e*a*m)*A,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,S=l*c,b=l*h,M=l*u,T=i.x,E=i.y,A=i.z;return s[0]=(1-(x+p))*T,s[1]=(d+M)*T,s[2]=(g-b)*T,s[3]=0,s[4]=(d-M)*E,s[5]=(1-(f+p))*E,s[6]=(m+S)*E,s[7]=0,s[8]=(g+b)*A,s[9]=(m-S)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ns.set(s[0],s[1],s[2]).length(),o=Ns.set(s[4],s[5],s[6]).length(),a=Ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],In.copy(this);let c=1/r,h=1/o,u=1/a;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=u,In.elements[9]*=u,In.elements[10]*=u,e.setFromRotationMatrix(In),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ln,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Ln)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===wr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ln,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Ln)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===wr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ns=new F,In=new Ae,Ld=new F(0,0,0),Dd=new F(1,1,1),Si=new F,fo=new F,pn=new F,Bh=new Ae,Oh=new oi,Gn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Bh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Oh.setFromEuler(this),this.setFromQuaternion(Oh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ud=0,zh=new F,Fs=new oi,ti=new Ae,po=new F,_r=new F,Nd=new F,Fd=new oi,kh=new F(1,0,0),Vh=new F(0,1,0),Hh=new F(0,0,1),Gh={type:"added"},Bd={type:"removed"},Bs={type:"childadded",child:null},Xl={type:"childremoved",child:null},Ze=class n extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=$r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new Gn,i=new oi,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new Zt}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.premultiply(Fs),this}rotateX(t){return this.rotateOnAxis(kh,t)}rotateY(t){return this.rotateOnAxis(Vh,t)}rotateZ(t){return this.rotateOnAxis(Hh,t)}translateOnAxis(t,e){return zh.copy(t).applyQuaternion(this.quaternion),this.position.add(zh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kh,t)}translateY(t){return this.translateOnAxis(Vh,t)}translateZ(t){return this.translateOnAxis(Hh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?po.copy(t):po.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(_r,po,this.up):ti.lookAt(po,_r,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(ti),this.quaternion.premultiply(Fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gh),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bd),Xl.child=t,this.dispatchEvent(Xl),Xl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gh),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,Nd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,Fd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ze.DEFAULT_UP=new F(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new F,ei=new F,ql=new F,ni=new F,Os=new F,zs=new F,Wh=new F,Yl=new F,Zl=new F,$l=new F,Jl=new ge,Kl=new ge,jl=new ge,Ei=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Pn.subVectors(t,e),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Pn.subVectors(s,e),ei.subVectors(i,e),ql.subVectors(t,e);let o=Pn.dot(Pn),a=Pn.dot(ei),l=Pn.dot(ql),c=ei.dot(ei),h=ei.dot(ql),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(o,ni.y),l.addScaledVector(a,ni.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Jl.setScalar(0),Kl.setScalar(0),jl.setScalar(0),Jl.fromBufferAttribute(t,e),Kl.fromBufferAttribute(t,i),jl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Jl,r.x),o.addScaledVector(Kl,r.y),o.addScaledVector(jl,r.z),o}static isFrontFacing(t,e,i,s){return Pn.subVectors(i,e),ei.subVectors(t,e),Pn.cross(ei).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Pn.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Os.subVectors(s,i),zs.subVectors(r,i),Yl.subVectors(t,i);let l=Os.dot(Yl),c=zs.dot(Yl);if(l<=0&&c<=0)return e.copy(i);Zl.subVectors(t,s);let h=Os.dot(Zl),u=zs.dot(Zl);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Os,o);$l.subVectors(t,r);let d=Os.dot($l),g=zs.dot($l);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(zs,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Wh.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Wh,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(i).addScaledVector(Os,o).addScaledVector(zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},mo={h:0,s:0,l:0};function Ql(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ce=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=oe.workingColorSpace){if(t=Ad(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ql(o,r,t+1/3),this.g=Ql(o,r,t),this.b=Ql(o,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=gn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=gn){let i=Wu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gn){return oe.workingToColorSpace(qe.copy(this),t),Math.round(jt(qe.r*255,0,255))*65536+Math.round(jt(qe.g*255,0,255))*256+Math.round(jt(qe.b*255,0,255))}getHexString(t=gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(qe.copy(this),e);let i=qe.r,s=qe.g,r=qe.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=gn){oe.workingToColorSpace(qe.copy(this),t);let e=qe.r,i=qe.g,s=qe.b;return t!==gn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(mo);let i=Nl(wi.h,mo.h,e),s=Nl(wi.s,mo.s,e),r=Nl(wi.l,mo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new ce;ce.NAMES=Wu;var Od=0,Ii=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=$r(),this.name="",this.type="Material",this.blending=os,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lo,this.blendDst=Do,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(i.blending=this.blending),this.side!==si&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Lo&&(i.blendSrc=this.blendSrc),this.blendDst!==Do&&(i.blendDst=this.blendDst),this.blendEquation!==Ci&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Cr=class extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ue=new F,go=new ne,zd=0,Fe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=hc,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)go.fromBufferAttribute(this,e),go.applyMatrix3(t),this.setXY(e,go.x,go.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=mr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=rn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mr(e,this.array)),e}setX(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mr(e,this.array)),e}setY(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mr(e,this.array)),e}setW(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),i=rn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),i=rn(i,this.array),s=rn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),i=rn(i,this.array),s=rn(s,this.array),r=rn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hc&&(t.usage=this.usage),t}};var Rr=class extends Fe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ir=class extends Fe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Qt=class extends Fe{constructor(t,e,i){super(new Float32Array(t),e,i)}},kd=0,wn=new Ae,tc=new Ze,ks=new F,mn=new Hn,vr=new Hn,ze=new F,Ne=class n extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=$r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cc(t)?Ir:Rr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,i){return wn.makeTranslation(t,e,i),this.applyMatrix4(wn),this}scale(t,e,i){return wn.makeScale(t,e,i),this.applyMatrix4(wn),this}lookAt(t){return tc.lookAt(t),tc.updateMatrix(),this.applyMatrix4(tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(mn.min,vr.min),mn.expandByPoint(ze),ze.addVectors(mn.max,vr.max),mn.expandByPoint(ze)):(mn.expandByPoint(vr.min),mn.expandByPoint(vr.max))}mn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)ze.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ze.fromBufferAttribute(a,c),l&&(ks.fromBufferAttribute(t,c),ze.add(ks)),s=Math.max(s,i.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new F,l[R]=new F;let c=new F,h=new F,u=new F,f=new ne,d=new ne,g=new ne,x=new F,m=new F;function p(R,_,v){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,_),u.fromBufferAttribute(i,v),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,_),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(I),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(I),a[R].add(x),a[_].add(x),a[v].add(x),l[R].add(m),l[_].add(m),l[v].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,_=S.length;R<_;++R){let v=S[R],I=v.start,U=v.count;for(let k=I,V=I+U;k<V;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let b=new F,M=new F,T=new F,E=new F;function A(R){T.fromBufferAttribute(s,R),E.copy(T);let _=a[R];b.copy(_),b.sub(T.multiplyScalar(T.dot(_))).normalize(),M.crossVectors(E,_);let I=M.dot(l[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,I)}for(let R=0,_=S.length;R<_;++R){let v=S[R],I=v.start,U=v.count;for(let k=I,V=I+U;k<V;k+=3)A(t.getX(k+0)),A(t.getX(k+1)),A(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Fe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xh=new Ae,ns=new Er,xo=new ai,qh=new F,_o=new F,vo=new F,yo=new F,ec=new F,Mo=new F,Yh=new F,bo=new F,$e=class extends Ze{constructor(t=new Ne,e=new Cr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Mo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ec.fromBufferAttribute(u,t),o?Mo.addScaledVector(ec,h):Mo.addScaledVector(ec.sub(e),h))}e.add(Mo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xo.copy(i.boundingSphere),xo.applyMatrix4(r),ns.copy(t.ray).recast(t.near),!(xo.containsPoint(ns.origin)===!1&&(ns.intersectSphere(xo,qh)===null||ns.origin.distanceToSquared(qh)>(t.far-t.near)**2))&&(Xh.copy(r).invert(),ns.copy(t.ray).applyMatrix4(Xh),!(i.boundingBox!==null&&ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=S,T=b;M<T;M+=3){let E=a.getX(M),A=a.getX(M+1),R=a.getX(M+2);s=So(this,p,t,i,c,h,u,E,A,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let S=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);s=So(this,o,t,i,c,h,u,S,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=S,T=b;M<T;M+=3){let E=M,A=M+1,R=M+2;s=So(this,p,t,i,c,h,u,E,A,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let S=m,b=m+1,M=m+2;s=So(this,o,t,i,c,h,u,S,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Vd(n,t,e,i,s,r,o,a){let l;if(t.side===tn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===si,a),l===null)return null;bo.copy(a),bo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(bo);return c<e.near||c>e.far?null:{distance:c,point:bo.clone(),object:n}}function So(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,_o),n.getVertexPosition(l,vo),n.getVertexPosition(c,yo);let h=Vd(n,t,e,i,_o,vo,yo,Yh);if(h){let u=new F;Ei.getBarycoord(Yh,_o,vo,yo,u),s&&(h.uv=Ei.getInterpolatedAttribute(s,a,l,c,u,new ne)),r&&(h.uv1=Ei.getInterpolatedAttribute(r,a,l,c,u,new ne)),o&&(h.normal=Ei.getInterpolatedAttribute(o,a,l,c,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new F,materialIndex:0};Ei.getNormal(_o,vo,yo,f.normal),h.face=f,h.barycoord=u}return h}var li=class n extends Ne{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function g(x,m,p,S,b,M,T,E,A,R,_){let v=M/A,I=T/R,U=M/2,k=T/2,V=E/2,$=A+1,q=R+1,tt=0,X=0,ht=new F;for(let ut=0;ut<q;ut++){let wt=ut*I-k;for(let Wt=0;Wt<$;Wt++){let re=Wt*v-U;ht[x]=re*S,ht[m]=wt*b,ht[p]=V,c.push(ht.x,ht.y,ht.z),ht[x]=0,ht[m]=0,ht[p]=E>0?1:-1,h.push(ht.x,ht.y,ht.z),u.push(Wt/A),u.push(1-ut/R),tt+=1}}for(let ut=0;ut<R;ut++)for(let wt=0;wt<A;wt++){let Wt=f+wt+$*ut,re=f+wt+$*(ut+1),he=f+(wt+1)+$*(ut+1),et=f+(wt+1)+$*ut;l.push(Wt,re,et),l.push(re,he,et),X+=6}a.addGroup(d,X,_),d+=X,f+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ms(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ke(n){let t={};for(let e=0;e<n.length;e++){let i=ms(n[e]);for(let s in i)t[s]=i[s]}return t}function Hd(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Rc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Xu={clone:ms,merge:Ke},Gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Je=class extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gd,this.fragmentShader=Wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=Hd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},cs=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ti=new F,Zh=new ne,$h=new ne,Ye=class extends cs{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ul*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fo*2*Math.atan(Math.tan(Ul*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,Zh,$h),e.subVectors($h,Zh)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ul*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Vs=-90,Hs=1,ko=class extends Ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ye(Vs,Hs,t,e);s.layers=this.layers,this.add(s);let r=new Ye(Vs,Hs,t,e);r.layers=this.layers,this.add(r);let o=new Ye(Vs,Hs,t,e);o.layers=this.layers,this.add(o);let a=new Ye(Vs,Hs,t,e);a.layers=this.layers,this.add(a);let l=new Ye(Vs,Hs,t,e);l.layers=this.layers,this.add(l);let c=new Ye(Vs,Hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ln)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Pr=class extends Qe{constructor(t=[],e=ds,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Vo=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Pr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new li(5,5,5),r=new Je({name:"CubemapFromEquirect",uniforms:ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:hi});r.uniforms.tEquirect.value=e;let o=new $e(s,r),a=e.minFilter;return e.minFilter===Ni&&(e.minFilter=xn),new ko(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},rs=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xd={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new rs;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Ks=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var js=class extends Qe{constructor(t=null,e=1,i=1,s,r,o,a,l,c=on,h=on,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pi=class extends Fe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gs=new Ae,Jh=new Ae,wo=[],Kh=new Hn,qd=new Ae,yr=new $e,Mr=new ai,Lr=class extends $e{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Pi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,qd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Gs),Kh.copy(t.boundingBox).applyMatrix4(Gs),this.boundingBox.union(Kh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Gs),Mr.copy(t.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(i),t.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gs),Jh.multiplyMatrices(i,Gs),yr.matrixWorld=Jh,yr.raycast(t,wo);for(let o=0,a=wo.length;o<a;o++){let l=wo[o];l.instanceId=r,l.object=this,e.push(l)}wo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new js(new Float32Array(s*this.count),s,this.count,xa,Dn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},nc=new F,Yd=new F,Zd=new Zt,Vn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=nc.subVectors(i,e).cross(Yd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(nc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Zd.getNormalMatrix(t),s=this.coplanarPoint(nc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},is=new ai,$d=new ne(.5,.5),To=new F,Dr=class{constructor(t=new Vn,e=new Vn,i=new Vn,s=new Vn,r=new Vn,o=new Vn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ln,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],S=r[12],b=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-o,d-h,p-g,T-S).normalize(),s[1].setComponents(c+o,d+h,p+g,T+S).normalize(),s[2].setComponents(c+a,d+u,p+x,T+b).normalize(),s[3].setComponents(c-a,d-u,p-x,T-b).normalize(),i)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,d-f,p-m,T-M).normalize();else if(s[4].setComponents(c-l,d-f,p-m,T-M).normalize(),e===Ln)s[5].setComponents(c+l,d+f,p+m,T+M).normalize();else if(e===wr)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){is.center.set(0,0,0);let e=$d.distanceTo(t.center);return is.radius=.7071067811865476+e,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(To.x=s.normal.x>0?t.max.x:t.min.x,To.y=s.normal.y>0?t.max.y:t.min.y,To.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(To)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ho=class extends Ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jh=new Ae,uc=new Er,Eo=new ai,Ao=new F,Qs=class extends Ze{constructor(t=new Ne,e=new Ho){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Eo.copy(i.boundingSphere),Eo.applyMatrix4(s),Eo.radius+=r,t.ray.intersectsSphere(Eo)===!1)return;jh.copy(s).invert(),uc.copy(t.ray).applyMatrix4(jh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=c.getX(g);Ao.fromBufferAttribute(u,m),Qh(Ao,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Ao.fromBufferAttribute(u,g),Qh(Ao,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qh(n,t,e,i,s,r,o){let a=uc.distanceSqToPoint(n);if(a<e){let l=new F;uc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ur=class extends Qe{constructor(t,e,i=Fi,s,r,o,a=on,l=on,c,h=qs,u=1){if(h!==qs&&h!==sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $s(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Nr=class extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ci=class n extends Ne{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=i/2,p=0;S(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function S(){let M=new F,T=new F,E=0,A=(e-t)/i;for(let R=0;R<=r;R++){let _=[],v=R/r,I=v*(e-t)+t;for(let U=0;U<=s;U++){let k=U/s,V=k*l+a,$=Math.sin(V),q=Math.cos(V);T.x=I*$,T.y=-v*i+m,T.z=I*q,u.push(T.x,T.y,T.z),M.set($,A,q).normalize(),f.push(M.x,M.y,M.z),d.push(k,1-v),_.push(g++)}x.push(_)}for(let R=0;R<s;R++)for(let _=0;_<r;_++){let v=x[_][R],I=x[_+1][R],U=x[_+1][R+1],k=x[_][R+1];(t>0||_!==0)&&(h.push(v,I,k),E+=3),(e>0||_!==r-1)&&(h.push(I,U,k),E+=3)}c.addGroup(p,E,0),p+=E}function b(M){let T=g,E=new ne,A=new F,R=0,_=M===!0?t:e,v=M===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*v,0),f.push(0,v,0),d.push(.5,.5),g++;let I=g;for(let U=0;U<=s;U++){let V=U/s*l+a,$=Math.cos(V),q=Math.sin(V);A.x=_*q,A.y=m*v,A.z=_*$,u.push(A.x,A.y,A.z),f.push(0,v,0),E.x=$*.5+.5,E.y=q*.5*v+.5,d.push(E.x,E.y),g++}for(let U=0;U<s;U++){let k=T+U,V=I+U;M===!0?h.push(V,V+1,k):h.push(V+1,V,k),R+=3}c.addGroup(p,R,M===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Fr=class n extends Ne{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let b=new F,M=new F,T=new F;for(let E=0;E<e.length;E+=3)d(e[E+0],b),d(e[E+1],M),d(e[E+2],T),l(b,M,T,S)}function l(S,b,M,T){let E=T+1,A=[];for(let R=0;R<=E;R++){A[R]=[];let _=S.clone().lerp(M,R/E),v=b.clone().lerp(M,R/E),I=E-R;for(let U=0;U<=I;U++)U===0&&R===E?A[R][U]=_:A[R][U]=_.clone().lerp(v,U/I)}for(let R=0;R<E;R++)for(let _=0;_<2*(E-R)-1;_++){let v=Math.floor(_/2);_%2===0?(f(A[R][v+1]),f(A[R+1][v]),f(A[R][v])):(f(A[R][v+1]),f(A[R+1][v+1]),f(A[R+1][v]))}}function c(S){let b=new F;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(S),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let S=new F;for(let b=0;b<r.length;b+=3){S.x=r[b+0],S.y=r[b+1],S.z=r[b+2];let M=m(S)/2/Math.PI+.5,T=p(S)/Math.PI+.5;o.push(M,1-T)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){let b=o[S+0],M=o[S+2],T=o[S+4],E=Math.max(b,M,T),A=Math.min(b,M,T);E>.9&&A<.1&&(b<.2&&(o[S+0]+=1),M<.2&&(o[S+2]+=1),T<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,b){let M=S*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function g(){let S=new F,b=new F,M=new F,T=new F,E=new ne,A=new ne,R=new ne;for(let _=0,v=0;_<r.length;_+=9,v+=6){S.set(r[_+0],r[_+1],r[_+2]),b.set(r[_+3],r[_+4],r[_+5]),M.set(r[_+6],r[_+7],r[_+8]),E.set(o[v+0],o[v+1]),A.set(o[v+2],o[v+3]),R.set(o[v+4],o[v+5]),T.copy(S).add(b).add(M).divideScalar(3);let I=m(T);x(E,v+0,S,I),x(A,v+2,b,I),x(R,v+4,M,I)}}function x(S,b,M,T){T<0&&S.x===1&&(o[b]=S.x-1),M.x===0&&M.z===0&&(o[b]=T/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},Br=class n extends Fr{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Go=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ne:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new F,s=[],r=[],o=[],a=new F,l=new Ae;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(jt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Ic(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Co=new F,ic=new Ic,sc=new Ic,rc=new Ic,Or=class extends Go{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Co.subVectors(s[0],s[1]).add(s[0]),c=Co);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Co.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Co),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ic.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),sc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),rc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(ic.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),sc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),rc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(ic.calc(l),sc.calc(l),rc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var zr=class n extends Fr{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Li=class n extends Ne{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let S=p*f-o;for(let b=0;b<c;b++){let M=b*u-r;g.push(M,-S,0),x.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let b=S+c*p,M=S+c*(p+1),T=S+1+c*(p+1),E=S+1+c*p;d.push(b,M,E),d.push(M,T,E)}this.setIndex(d),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var hs=class n extends Ne{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,f=new F,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let S=[],b=p/i,M=0;p===0&&o===0?M=.5/e:p===i&&l===Math.PI&&(M=-.5/e);for(let T=0;T<=e;T++){let E=T/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(E+M,1-b),S.push(c++)}h.push(S)}for(let p=0;p<i;p++)for(let S=0;S<e;S++){let b=h[p][S+1],M=h[p][S],T=h[p+1][S],E=h[p+1][S+1];(p!==0||o>0)&&d.push(b,M,E),(p!==i-1||l<Math.PI)&&d.push(M,T,E)}this.setIndex(d),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var kr=class n extends Ne{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new F,u=new F,f=new F;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,S=(s+1)*d+g;o.push(x,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Wo=class extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xo=class extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ro(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Jd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var us=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},qo=class extends us{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oc,endingEnd:oc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ac:r=t,a=2*e-i;break;case lc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ac:o=t,l=2*i-e;break;case lc:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,S=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,b=(-1-d)*m+(1.5+d)*x+.5*g,M=d*m-d*x;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+S*o[c+T]+b*o[l+T]+M*o[u+T];return r}},Yo=class extends us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Zo=class extends us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ro(e,this.TimeBufferType),this.values=Ro(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ro(t.times,Array),values:Ro(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case br:e=this.InterpolantFactoryMethodDiscrete;break;case No:e=this.InterpolantFactoryMethodLinear;break;case Io:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return No;case this.InterpolantFactoryMethodSmooth:return Io}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Jd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Io,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=No;var Di=class extends vn{constructor(t,e,i){super(t,e,i)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=br;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends vn{constructor(t,e,i,s){super(t,e,i,s)}};$o.prototype.ValueTypeName="color";var Jo=class extends vn{constructor(t,e,i,s){super(t,e,i,s)}};Jo.prototype.ValueTypeName="number";var Ko=class extends us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)oi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Vr=class extends vn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ko(this.times,this.values,this.getValueSize(),t)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends vn{constructor(t,e,i){super(t,e,i)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=br;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends vn{constructor(t,e,i,s){super(t,e,i,s)}};jo.prototype.ValueTypeName="vector";var Po={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Qo=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},qu=new Qo,tr=class{constructor(t){this.manager=t!==void 0?t:qu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};tr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ws=new WeakMap,ta=class extends tr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Po.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Ws.get(o);u===void 0&&(u=[],Ws.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=Ys("img");function l(){h(),e&&e(this);let u=Ws.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Ws.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Po.remove(`image:${t}`);let f=Ws.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}Ws.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Po.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var Hr=class extends tr{constructor(t){super(t)}load(t,e,i,s){let r=new Qe,o=new ta(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}};var ea=class extends cs{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var na=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Pc="\\[\\]\\.:\\/",Kd=new RegExp("["+Pc+"]","g"),Lc="[^"+Pc+"]",jd="[^"+Pc.replace("\\.","")+"]",Qd=/((?:WC+[\/:])*)/.source.replace("WC",Lc),tp=/(WCOD+)?/.source.replace("WCOD",jd),ep=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lc),np=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lc),ip=new RegExp("^"+Qd+tp+ep+np+"$"),sp=["material","materials","bones","map"],fc=class{constructor(t,e,i){let s=i||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},we=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kd,"")}static parseTrackName(t){let e=ip.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);sp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=fc;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e_=new Float32Array(1);function Dc(n,t,e,i){let s=rp(i);switch(e){case Sc:return n*t;case xa:return n*t/s.components*s.byteLength;case _a:return n*t/s.components*s.byteLength;case Tc:return n*t*2/s.components*s.byteLength;case va:return n*t*2/s.components*s.byteLength;case wc:return n*t*3/s.components*s.byteLength;case Tn:return n*t*4/s.components*s.byteLength;case ya:return n*t*4/s.components*s.byteLength;case Xr:case qr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Yr:case Zr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ba:case wa:return Math.max(n,16)*Math.max(t,8)/4;case Ma:case Sa:return Math.max(n,8)*Math.max(t,8)/2;case Ta:case Ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case La:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Da:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Na:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Fa:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case za:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ka:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Va:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ha:case Ga:case Wa:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Xa:case qa:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ya:case Za:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rp(n){switch(n){case Xn:case vc:return{byteLength:1,components:1};case er:case yc:case nr:return{byteLength:2,components:1};case ma:case ga:return{byteLength:2,components:4};case Fi:case pa:case Dn:return{byteLength:4,components:1};case Mc:case bc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function xf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function dp(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var pp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mp=`#ifdef USE_ALPHAHASH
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
#endif`,gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_p=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yp=`#ifdef USE_AOMAP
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
#endif`,Mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bp=`#ifdef USE_BATCHING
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
#endif`,Sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ap=`#ifdef USE_IRIDESCENCE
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
#endif`,Cp=`#ifdef USE_BUMPMAP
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
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bp=`#define PI 3.141592653589793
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
} // validated`,Op=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zp=`vec3 transformedNormal = objectNormal;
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
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,em=`#ifdef USE_GRADIENTMAP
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
}`,nm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rm=`uniform bool receiveShadow;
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
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,um=`PhysicalMaterial material;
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
#endif`,fm=`struct PhysicalMaterial {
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
}`,dm=`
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
#endif`,pm=`#if defined( RE_IndirectDiffuse )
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sm=`#if defined( USE_POINTS_UV )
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
#endif`,wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Am=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rm=`#ifdef USE_MORPHTARGETS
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
#endif`,Im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fm=`#ifdef USE_NORMALMAP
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
#endif`,Bm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jm=`float getShadowMask() {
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
}`,Qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pg=`uniform sampler2D t2D;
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`#include <common>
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
}`,yg=`#if DEPTH_PACKING == 3200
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
}`,Mg=`#define DISTANCE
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
}`,bg=`#define DISTANCE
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`uniform float scale;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Rg=`#define LAMBERT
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
}`,Ig=`#define LAMBERT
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
}`,Pg=`#define MATCAP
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
}`,Lg=`#define MATCAP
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
}`,Dg=`#define NORMAL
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
}`,Ug=`#define NORMAL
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
}`,Ng=`#define PHONG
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
}`,Fg=`#define PHONG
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
}`,Bg=`#define STANDARD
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
}`,Og=`#define STANDARD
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
}`,zg=`#define TOON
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
}`,kg=`#define TOON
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
}`,Vg=`uniform float size;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Wg=`uniform vec3 color;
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
}`,Xg=`uniform float rotation;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:pp,alphahash_pars_fragment:mp,alphamap_fragment:gp,alphamap_pars_fragment:xp,alphatest_fragment:_p,alphatest_pars_fragment:vp,aomap_fragment:yp,aomap_pars_fragment:Mp,batching_pars_vertex:bp,batching_vertex:Sp,begin_vertex:wp,beginnormal_vertex:Tp,bsdfs:Ep,iridescence_fragment:Ap,bumpmap_pars_fragment:Cp,clipping_planes_fragment:Rp,clipping_planes_pars_fragment:Ip,clipping_planes_pars_vertex:Pp,clipping_planes_vertex:Lp,color_fragment:Dp,color_pars_fragment:Up,color_pars_vertex:Np,color_vertex:Fp,common:Bp,cube_uv_reflection_fragment:Op,defaultnormal_vertex:zp,displacementmap_pars_vertex:kp,displacementmap_vertex:Vp,emissivemap_fragment:Hp,emissivemap_pars_fragment:Gp,colorspace_fragment:Wp,colorspace_pars_fragment:Xp,envmap_fragment:qp,envmap_common_pars_fragment:Yp,envmap_pars_fragment:Zp,envmap_pars_vertex:$p,envmap_physical_pars_fragment:om,envmap_vertex:Jp,fog_vertex:Kp,fog_pars_vertex:jp,fog_fragment:Qp,fog_pars_fragment:tm,gradientmap_pars_fragment:em,lightmap_pars_fragment:nm,lights_lambert_fragment:im,lights_lambert_pars_fragment:sm,lights_pars_begin:rm,lights_toon_fragment:am,lights_toon_pars_fragment:lm,lights_phong_fragment:cm,lights_phong_pars_fragment:hm,lights_physical_fragment:um,lights_physical_pars_fragment:fm,lights_fragment_begin:dm,lights_fragment_maps:pm,lights_fragment_end:mm,logdepthbuf_fragment:gm,logdepthbuf_pars_fragment:xm,logdepthbuf_pars_vertex:_m,logdepthbuf_vertex:vm,map_fragment:ym,map_pars_fragment:Mm,map_particle_fragment:bm,map_particle_pars_fragment:Sm,metalnessmap_fragment:wm,metalnessmap_pars_fragment:Tm,morphinstance_vertex:Em,morphcolor_vertex:Am,morphnormal_vertex:Cm,morphtarget_pars_vertex:Rm,morphtarget_vertex:Im,normal_fragment_begin:Pm,normal_fragment_maps:Lm,normal_pars_fragment:Dm,normal_pars_vertex:Um,normal_vertex:Nm,normalmap_pars_fragment:Fm,clearcoat_normal_fragment_begin:Bm,clearcoat_normal_fragment_maps:Om,clearcoat_pars_fragment:zm,iridescence_pars_fragment:km,opaque_fragment:Vm,packing:Hm,premultiplied_alpha_fragment:Gm,project_vertex:Wm,dithering_fragment:Xm,dithering_pars_fragment:qm,roughnessmap_fragment:Ym,roughnessmap_pars_fragment:Zm,shadowmap_pars_fragment:$m,shadowmap_pars_vertex:Jm,shadowmap_vertex:Km,shadowmask_pars_fragment:jm,skinbase_vertex:Qm,skinning_pars_vertex:tg,skinning_vertex:eg,skinnormal_vertex:ng,specularmap_fragment:ig,specularmap_pars_fragment:sg,tonemapping_fragment:rg,tonemapping_pars_fragment:og,transmission_fragment:ag,transmission_pars_fragment:lg,uv_pars_fragment:cg,uv_pars_vertex:hg,uv_vertex:ug,worldpos_vertex:fg,background_vert:dg,background_frag:pg,backgroundCube_vert:mg,backgroundCube_frag:gg,cube_vert:xg,cube_frag:_g,depth_vert:vg,depth_frag:yg,distanceRGBA_vert:Mg,distanceRGBA_frag:bg,equirect_vert:Sg,equirect_frag:wg,linedashed_vert:Tg,linedashed_frag:Eg,meshbasic_vert:Ag,meshbasic_frag:Cg,meshlambert_vert:Rg,meshlambert_frag:Ig,meshmatcap_vert:Pg,meshmatcap_frag:Lg,meshnormal_vert:Dg,meshnormal_frag:Ug,meshphong_vert:Ng,meshphong_frag:Fg,meshphysical_vert:Bg,meshphysical_frag:Og,meshtoon_vert:zg,meshtoon_frag:kg,points_vert:Vg,points_frag:Hg,shadow_vert:Gg,shadow_frag:Wg,sprite_vert:Xg,sprite_frag:qg},dt={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},qn={basic:{uniforms:Ke([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:Ke([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new ce(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:Ke([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:Ke([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:Ke([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new ce(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:Ke([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:Ke([dt.points,dt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:Ke([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:Ke([dt.common,dt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:Ke([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:Ke([dt.sprite,dt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:Ke([dt.common,dt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:Ke([dt.lights,dt.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};qn.physical={uniforms:Ke([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var Ja={r:0,b:0,g:0},gs=new Gn,Yg=new Ae;function Zg(n,t,e,i,s,r,o){let a=new ce(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function x(b){let M=!1,T=g(b);T===null?p(a,l):T&&T.isColor&&(p(T,1),M=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,M){let T=g(M);T&&(T.isCubeTexture||T.mapping===Gr)?(h===void 0&&(h=new $e(new li(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:ms(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),gs.copy(M.backgroundRotation),gs.x*=-1,gs.y*=-1,gs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Yg.makeRotationFromEuler(gs)),h.material.toneMapped=oe.getTransfer(T.colorSpace)!==fe,(u!==T||f!==T.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new $e(new Li(2,2),new Je({name:"BackgroundMaterial",uniforms:ms(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=oe.getTransfer(T.colorSpace)!==fe,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=T,f=T.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,M){b.getRGB(Ja,Rc(n)),i.buffers.color.setClear(Ja.r,Ja.g,Ja.b,M,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:x,addToRenderList:m,dispose:S}}function $g(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(v,I,U,k,V){let $=!1,q=u(k,U,I);r!==q&&(r=q,c(r.object)),$=d(v,k,U,V),$&&g(v,k,U,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,M(v,I,U,k),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function u(v,I,U){let k=U.wireframe===!0,V=i[v.id];V===void 0&&(V={},i[v.id]=V);let $=V[I.id];$===void 0&&($={},V[I.id]=$);let q=$[k];return q===void 0&&(q=f(l()),$[k]=q),q}function f(v){let I=[],U=[],k=[];for(let V=0;V<e;V++)I[V]=0,U[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:k,object:v,attributes:{},index:null}}function d(v,I,U,k){let V=r.attributes,$=I.attributes,q=0,tt=U.getAttributes();for(let X in tt)if(tt[X].location>=0){let ut=V[X],wt=$[X];if(wt===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(wt=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(wt=v.instanceColor)),ut===void 0||ut.attribute!==wt||wt&&ut.data!==wt.data)return!0;q++}return r.attributesNum!==q||r.index!==k}function g(v,I,U,k){let V={},$=I.attributes,q=0,tt=U.getAttributes();for(let X in tt)if(tt[X].location>=0){let ut=$[X];ut===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(ut=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(ut=v.instanceColor));let wt={};wt.attribute=ut,ut&&ut.data&&(wt.data=ut.data),V[X]=wt,q++}r.attributes=V,r.attributesNum=q,r.index=k}function x(){let v=r.newAttributes;for(let I=0,U=v.length;I<U;I++)v[I]=0}function m(v){p(v,0)}function p(v,I){let U=r.newAttributes,k=r.enabledAttributes,V=r.attributeDivisors;U[v]=1,k[v]===0&&(n.enableVertexAttribArray(v),k[v]=1),V[v]!==I&&(n.vertexAttribDivisor(v,I),V[v]=I)}function S(){let v=r.newAttributes,I=r.enabledAttributes;for(let U=0,k=I.length;U<k;U++)I[U]!==v[U]&&(n.disableVertexAttribArray(U),I[U]=0)}function b(v,I,U,k,V,$,q){q===!0?n.vertexAttribIPointer(v,I,U,V,$):n.vertexAttribPointer(v,I,U,k,V,$)}function M(v,I,U,k){x();let V=k.attributes,$=U.getAttributes(),q=I.defaultAttributeValues;for(let tt in $){let X=$[tt];if(X.location>=0){let ht=V[tt];if(ht===void 0&&(tt==="instanceMatrix"&&v.instanceMatrix&&(ht=v.instanceMatrix),tt==="instanceColor"&&v.instanceColor&&(ht=v.instanceColor)),ht!==void 0){let ut=ht.normalized,wt=ht.itemSize,Wt=t.get(ht);if(Wt===void 0)continue;let re=Wt.buffer,he=Wt.type,et=Wt.bytesPerElement,z=he===n.INT||he===n.UNSIGNED_INT||ht.gpuType===pa;if(ht.isInterleavedBufferAttribute){let H=ht.data,j=H.stride,nt=ht.offset;if(H.isInstancedInterleavedBuffer){for(let rt=0;rt<X.locationSize;rt++)p(X.location+rt,H.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let rt=0;rt<X.locationSize;rt++)m(X.location+rt);n.bindBuffer(n.ARRAY_BUFFER,re);for(let rt=0;rt<X.locationSize;rt++)b(X.location+rt,wt/X.locationSize,he,ut,j*et,(nt+wt/X.locationSize*rt)*et,z)}else{if(ht.isInstancedBufferAttribute){for(let H=0;H<X.locationSize;H++)p(X.location+H,ht.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let H=0;H<X.locationSize;H++)m(X.location+H);n.bindBuffer(n.ARRAY_BUFFER,re);for(let H=0;H<X.locationSize;H++)b(X.location+H,wt/X.locationSize,he,ut,wt*et,wt/X.locationSize*H*et,z)}}else if(q!==void 0){let ut=q[tt];if(ut!==void 0)switch(ut.length){case 2:n.vertexAttrib2fv(X.location,ut);break;case 3:n.vertexAttrib3fv(X.location,ut);break;case 4:n.vertexAttrib4fv(X.location,ut);break;default:n.vertexAttrib1fv(X.location,ut)}}}}S()}function T(){R();for(let v in i){let I=i[v];for(let U in I){let k=I[U];for(let V in k)h(k[V].object),delete k[V];delete I[U]}delete i[v]}}function E(v){if(i[v.id]===void 0)return;let I=i[v.id];for(let U in I){let k=I[U];for(let V in k)h(k[V].object),delete k[V];delete I[U]}delete i[v.id]}function A(v){for(let I in i){let U=i[I];if(U[v.id]===void 0)continue;let k=U[v.id];for(let V in k)h(k[V].object),delete k[V];delete U[v.id]}}function R(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function Jg(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Kg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Tn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===nr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Xn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Dn&&!R)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:T,maxSamples:E}}function jg(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Vn,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let S=r?0:i,b=S*4,M=p.clippingState||null;l.value=M,M=h(g,f,b,d);for(let T=0;T!==b;++T)M[T]=e[T];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,M=d;b!==x;++b,M+=4)o.copy(u[b]).applyMatrix4(S,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Qg(n){let t=new WeakMap;function e(o,a){return a===ha?o.mapping=ds:a===ua&&(o.mapping=ps),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ha||a===ua)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Vo(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var or=4,Yu=[.125,.215,.35,.446,.526,.582],vs=20,Uc=new ea,Zu=new ce,Nc=null,Fc=0,Bc=0,Oc=!1,_s=(1+Math.sqrt(5))/2,rr=1/_s,$u=[new F(-_s,rr,0),new F(_s,rr,0),new F(-rr,0,_s),new F(rr,0,_s),new F(0,_s,-rr),new F(0,_s,rr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],t0=new F,Qa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=t0}=r;Nc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),Bc=this._renderer.getActiveMipmapLevel(),Oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nc,Fc,Bc),this._renderer.xr.enabled=Oc,t.scissorTest=!1,Ka(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ds||t.mapping===ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),Bc=this._renderer.getActiveMipmapLevel(),Oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:nr,format:Tn,colorSpace:ls,depthBuffer:!1},s=Ju(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ju(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=e0(r)),this._blurMaterial=n0(r,t,e)}return s}_compileMaterial(t){let e=new $e(this._lodPlanes[0],t);this._renderer.compile(e,Uc)}_sceneToCubeUV(t,e,i,s,r){let l=new Ye(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Zu),u.toneMapping=ui,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Cr({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new $e(new li,x),p=!1,S=t.background;S?S.isColor&&(x.color.copy(S),t.background=null,p=!0):(x.color.copy(Zu),p=!0);for(let b=0;b<6;b++){let M=b%3;M===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):M===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let T=this._cubeSize;Ka(s,M*T,b>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=S}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ds||t.mapping===ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ju()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ku());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ka(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Uc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=$u[(s-r-1)%$u.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $e(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*vs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):vs;m>vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vs}`);let p=[],S=0;for(let A=0;A<vs;++A){let R=A/x,_=Math.exp(-R*R/2);p.push(_),A===0?S+=_:A<m&&(S+=2*_)}for(let A=0;A<p.length;A++)p[A]=p[A]/S;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-i;let M=this._sizeLods[s],T=3*M*(s>b-or?s-b+or:0),E=4*(this._cubeSize-M);Ka(e,T,E,3*M,2*M),l.setRenderTarget(e),l.render(u,Uc)}};function e0(n){let t=[],e=[],i=[],s=n,r=n-or+1+Yu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-or?l=Yu[o-n+or-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,S=new Float32Array(x*g*d),b=new Float32Array(m*g*d),M=new Float32Array(p*g*d);for(let E=0;E<d;E++){let A=E%3*2/3-1,R=E>2?0:-1,_=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];S.set(_,x*g*E),b.set(f,m*g*E);let v=[E,E,E,E,E,E];M.set(v,p*g*E)}let T=new Ne;T.setAttribute("position",new Fe(S,x)),T.setAttribute("uv",new Fe(b,m)),T.setAttribute("faceIndex",new Fe(M,p)),t.push(T),s>or&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ju(n,t,e){let i=new _n(n,t,e);return i.texture.mapping=Gr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ka(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function n0(n,t,e){let i=new Float32Array(vs),s=new F(0,1,0);return new Je({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Ku(){return new Je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function ju(){return new Je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Zc(){return`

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
	`}function i0(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===ha||l===ua,h=l===ds||l===ps;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Qa(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Qa(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function s0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Zs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function r0(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let S=d.array;x=d.version;for(let b=0,M=S.length;b<M;b+=3){let T=S[b+0],E=S[b+1],A=S[b+2];f.push(T,E,E,A,A,T)}}else if(g!==void 0){let S=g.array;x=g.version;for(let b=0,M=S.length/3-1;b<M;b+=3){let T=b+0,E=b+1,A=b+2;f.push(T,E,E,A,A,T)}}else return;let m=new(Cc(f)?Ir:Rr)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function o0(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let p=0;for(let S=0;S<g;S++)p+=d[S]*x[S];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function a0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function l0(n,t,e){let i=new WeakMap,s=new ge;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let _=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let M=a.attributes.position.count*b,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*T*4*u),A=new Tr(E,M,T,u);A.type=Dn,A.needsUpdate=!0;let R=b*4;for(let v=0;v<u;v++){let I=m[v],U=p[v],k=S[v],V=M*T*4*v;for(let $=0;$<I.count;$++){let q=$*R;d===!0&&(s.fromBufferAttribute(I,$),E[V+q+0]=s.x,E[V+q+1]=s.y,E[V+q+2]=s.z,E[V+q+3]=0),g===!0&&(s.fromBufferAttribute(U,$),E[V+q+4]=s.x,E[V+q+5]=s.y,E[V+q+6]=s.z,E[V+q+7]=0),x===!0&&(s.fromBufferAttribute(k,$),E[V+q+8]=s.x,E[V+q+9]=s.y,E[V+q+10]=s.z,E[V+q+11]=k.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new ne(M,T)},i.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function c0(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var _f=new Qe,Qu=new Ur(1,1),vf=new Tr,yf=new zo,Mf=new Pr,tf=[],ef=[],nf=new Float32Array(16),sf=new Float32Array(9),rf=new Float32Array(4);function lr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=tf[s];if(r===void 0&&(r=new Float32Array(s),tf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Be(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Oe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function el(n,t){let e=ef[t];e===void 0&&(e=new Int32Array(t),ef[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function h0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function u0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2fv(this.addr,t),Oe(e,t)}}function f0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;n.uniform3fv(this.addr,t),Oe(e,t)}}function d0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4fv(this.addr,t),Oe(e,t)}}function p0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Be(e,i))return;rf.set(i),n.uniformMatrix2fv(this.addr,!1,rf),Oe(e,i)}}function m0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Be(e,i))return;sf.set(i),n.uniformMatrix3fv(this.addr,!1,sf),Oe(e,i)}}function g0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Be(e,i))return;nf.set(i),n.uniformMatrix4fv(this.addr,!1,nf),Oe(e,i)}}function x0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function _0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2iv(this.addr,t),Oe(e,t)}}function v0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3iv(this.addr,t),Oe(e,t)}}function y0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4iv(this.addr,t),Oe(e,t)}}function M0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function b0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2uiv(this.addr,t),Oe(e,t)}}function S0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3uiv(this.addr,t),Oe(e,t)}}function w0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4uiv(this.addr,t),Oe(e,t)}}function T0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Qu.compareFunction=Ec,r=Qu):r=_f,e.setTexture2D(t||r,s)}function E0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||yf,s)}function A0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Mf,s)}function C0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||vf,s)}function R0(n){switch(n){case 5126:return h0;case 35664:return u0;case 35665:return f0;case 35666:return d0;case 35674:return p0;case 35675:return m0;case 35676:return g0;case 5124:case 35670:return x0;case 35667:case 35671:return _0;case 35668:case 35672:return v0;case 35669:case 35673:return y0;case 5125:return M0;case 36294:return b0;case 36295:return S0;case 36296:return w0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return E0;case 35680:case 36300:case 36308:case 36293:return A0;case 36289:case 36303:case 36311:case 36292:return C0}}function I0(n,t){n.uniform1fv(this.addr,t)}function P0(n,t){let e=lr(t,this.size,2);n.uniform2fv(this.addr,e)}function L0(n,t){let e=lr(t,this.size,3);n.uniform3fv(this.addr,e)}function D0(n,t){let e=lr(t,this.size,4);n.uniform4fv(this.addr,e)}function U0(n,t){let e=lr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function N0(n,t){let e=lr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function F0(n,t){let e=lr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function B0(n,t){n.uniform1iv(this.addr,t)}function O0(n,t){n.uniform2iv(this.addr,t)}function z0(n,t){n.uniform3iv(this.addr,t)}function k0(n,t){n.uniform4iv(this.addr,t)}function V0(n,t){n.uniform1uiv(this.addr,t)}function H0(n,t){n.uniform2uiv(this.addr,t)}function G0(n,t){n.uniform3uiv(this.addr,t)}function W0(n,t){n.uniform4uiv(this.addr,t)}function X0(n,t,e){let i=this.cache,s=t.length,r=el(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||_f,r[o])}function q0(n,t,e){let i=this.cache,s=t.length,r=el(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||yf,r[o])}function Y0(n,t,e){let i=this.cache,s=t.length,r=el(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Mf,r[o])}function Z0(n,t,e){let i=this.cache,s=t.length,r=el(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||vf,r[o])}function $0(n){switch(n){case 5126:return I0;case 35664:return P0;case 35665:return L0;case 35666:return D0;case 35674:return U0;case 35675:return N0;case 35676:return F0;case 5124:case 35670:return B0;case 35667:case 35671:return O0;case 35668:case 35672:return z0;case 35669:case 35673:return k0;case 5125:return V0;case 36294:return H0;case 36295:return G0;case 36296:return W0;case 35678:case 36198:case 36298:case 36306:case 35682:return X0;case 35679:case 36299:case 36307:return q0;case 35680:case 36300:case 36308:case 36293:return Y0;case 36289:case 36303:case 36311:case 36292:return Z0}}var kc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=R0(e.type)}},Vc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$0(e.type)}},Hc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},zc=/(\w+)(\])?(\[|\.)?/g;function of(n,t){n.seq.push(t),n.map[t.id]=t}function J0(n,t,e){let i=n.name,s=i.length;for(zc.lastIndex=0;;){let r=zc.exec(i),o=zc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){of(e,c===void 0?new kc(a,n,t):new Vc(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Hc(a),of(e,u)),e=u}}}var ar=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);J0(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function af(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var K0=37297,j0=0;function Q0(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var lf=new Zt;function t1(n){oe._getMatrix(lf,oe.workingColorSpace,n);let t=`mat3( ${lf.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(n)){case Sr:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function cf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Q0(n.getShaderSource(t),a)}else return r}function e1(n,t){let e=t1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function n1(n,t){let e;switch(t){case Su:e="Linear";break;case wu:e="Reinhard";break;case Tu:e="Cineon";break;case Eu:e="ACESFilmic";break;case Cu:e="AgX";break;case Ru:e="Neutral";break;case Au:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ja=new F;function i1(){oe.getLuminanceCoefficients(ja);let n=ja.x.toFixed(4),t=ja.y.toFixed(4),e=ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jr).join(`
`)}function r1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function o1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Jr(n){return n!==""}function hf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function uf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gc(n){return n.replace(a1,c1)}var l1=new Map;function c1(n,t){let e=Kt[t];if(e===void 0){let i=l1.get(t);if(i!==void 0)e=Kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Gc(e)}var h1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ff(n){return n.replace(h1,u1)}function u1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function df(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function f1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===pc?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===nu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function d1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ds:case ps:t="ENVMAP_TYPE_CUBE";break;case Gr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function p1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ps&&(t="ENVMAP_MODE_REFRACTION"),t}function m1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case xc:t="ENVMAP_BLENDING_MULTIPLY";break;case Mu:t="ENVMAP_BLENDING_MIX";break;case bu:t="ENVMAP_BLENDING_ADD";break}return t}function g1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function x1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=f1(e),c=d1(e),h=p1(e),u=m1(e),f=g1(e),d=s1(e),g=r1(r),x=s.createProgram(),m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Jr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Jr).join(`
`),p.length>0&&(p+=`
`)):(m=[df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jr).join(`
`),p=[df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?Kt.tonemapping_pars_fragment:"",e.toneMapping!==ui?n1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,e1("linearToOutputTexel",e.outputColorSpace),i1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jr).join(`
`)),o=Gc(o),o=hf(o,e),o=uf(o,e),a=Gc(a),a=hf(a,e),a=uf(a,e),o=ff(o),a=ff(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=S+m+o,M=S+p+a,T=af(s,s.VERTEX_SHADER,b),E=af(s,s.FRAGMENT_SHADER,M);s.attachShader(x,T),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(I){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",k=s.getShaderInfoLog(T)||"",V=s.getShaderInfoLog(E)||"",$=U.trim(),q=k.trim(),tt=V.trim(),X=!0,ht=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,T,E);else{let ut=cf(s,T,"vertex"),wt=cf(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+$+`
`+ut+`
`+wt)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(q===""||tt==="")&&(ht=!1);ht&&(I.diagnostics={runnable:X,programLog:$,vertexShader:{log:q,prefix:m},fragmentShader:{log:tt,prefix:p}})}s.deleteShader(T),s.deleteShader(E),R=new ar(s,x),_=o1(s,x)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,K0)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=j0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=E,this}var _1=0,Wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Xc(t),e.set(t,i)),i}},Xc=class{constructor(t){this.id=_1++,this.code=t,this.usedTimes=0}};function v1(n,t,e,i,s,r,o){let a=new Ar,l=new Wc,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,v,I,U,k){let V=U.fog,$=k.geometry,q=_.isMeshStandardMaterial?U.environment:null,tt=(_.isMeshStandardMaterial?e:t).get(_.envMap||q),X=tt&&tt.mapping===Gr?tt.image.height:null,ht=g[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let ut=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,wt=ut!==void 0?ut.length:0,Wt=0;$.morphAttributes.position!==void 0&&(Wt=1),$.morphAttributes.normal!==void 0&&(Wt=2),$.morphAttributes.color!==void 0&&(Wt=3);let re,he,et,z;if(ht){let ue=qn[ht];re=ue.vertexShader,he=ue.fragmentShader}else re=_.vertexShader,he=_.fragmentShader,l.update(_),et=l.getVertexShaderID(_),z=l.getFragmentShaderID(_);let H=n.getRenderTarget(),j=n.state.buffers.depth.getReversed(),nt=k.isInstancedMesh===!0,rt=k.isBatchedMesh===!0,Mt=!!_.map,Jt=!!_.matcap,P=!!tt,Xt=!!_.aoMap,Ct=!!_.lightMap,yt=!!_.bumpMap,mt=!!_.normalMap,se=!!_.displacementMap,xt=!!_.emissiveMap,Ft=!!_.metalnessMap,Ee=!!_.roughnessMap,be=_.anisotropy>0,C=_.clearcoat>0,y=_.dispersion>0,O=_.iridescence>0,Y=_.sheen>0,Q=_.transmission>0,Z=be&&!!_.anisotropyMap,Rt=C&&!!_.clearcoatMap,lt=C&&!!_.clearcoatNormalMap,It=C&&!!_.clearcoatRoughnessMap,Dt=O&&!!_.iridescenceMap,ot=O&&!!_.iridescenceThicknessMap,vt=Y&&!!_.sheenColorMap,Vt=Y&&!!_.sheenRoughnessMap,Ut=!!_.specularMap,gt=!!_.specularColorMap,$t=!!_.specularIntensityMap,D=Q&&!!_.transmissionMap,at=Q&&!!_.thicknessMap,ft=!!_.gradientMap,St=!!_.alphaMap,it=_.alphaTest>0,K=!!_.alphaHash,At=!!_.extensions,qt=ui;_.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(qt=n.toneMapping);let ve={shaderID:ht,shaderType:_.type,shaderName:_.name,vertexShader:re,fragmentShader:he,defines:_.defines,customVertexShaderID:et,customFragmentShaderID:z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:rt,batchingColor:rt&&k._colorsTexture!==null,instancing:nt,instancingColor:nt&&k.instanceColor!==null,instancingMorph:nt&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:H===null?n.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ls,alphaToCoverage:!!_.alphaToCoverage,map:Mt,matcap:Jt,envMap:P,envMapMode:P&&tt.mapping,envMapCubeUVHeight:X,aoMap:Xt,lightMap:Ct,bumpMap:yt,normalMap:mt,displacementMap:f&&se,emissiveMap:xt,normalMapObjectSpace:mt&&_.normalMapType===Uu,normalMapTangentSpace:mt&&_.normalMapType===Du,metalnessMap:Ft,roughnessMap:Ee,anisotropy:be,anisotropyMap:Z,clearcoat:C,clearcoatMap:Rt,clearcoatNormalMap:lt,clearcoatRoughnessMap:It,dispersion:y,iridescence:O,iridescenceMap:Dt,iridescenceThicknessMap:ot,sheen:Y,sheenColorMap:vt,sheenRoughnessMap:Vt,specularMap:Ut,specularColorMap:gt,specularIntensityMap:$t,transmission:Q,transmissionMap:D,thicknessMap:at,gradientMap:ft,opaque:_.transparent===!1&&_.blending===os&&_.alphaToCoverage===!1,alphaMap:St,alphaTest:it,alphaHash:K,combine:_.combine,mapUv:Mt&&x(_.map.channel),aoMapUv:Xt&&x(_.aoMap.channel),lightMapUv:Ct&&x(_.lightMap.channel),bumpMapUv:yt&&x(_.bumpMap.channel),normalMapUv:mt&&x(_.normalMap.channel),displacementMapUv:se&&x(_.displacementMap.channel),emissiveMapUv:xt&&x(_.emissiveMap.channel),metalnessMapUv:Ft&&x(_.metalnessMap.channel),roughnessMapUv:Ee&&x(_.roughnessMap.channel),anisotropyMapUv:Z&&x(_.anisotropyMap.channel),clearcoatMapUv:Rt&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:lt&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&x(_.sheenRoughnessMap.channel),specularMapUv:Ut&&x(_.specularMap.channel),specularColorMapUv:gt&&x(_.specularColorMap.channel),specularIntensityMapUv:$t&&x(_.specularIntensityMap.channel),transmissionMapUv:D&&x(_.transmissionMap.channel),thicknessMapUv:at&&x(_.thicknessMap.channel),alphaMapUv:St&&x(_.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(mt||be),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!$.attributes.uv&&(Mt||St),fog:!!V,useFog:_.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:j,skinning:k.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Wt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:qt,decodeVideoTexture:Mt&&_.map.isVideoTexture===!0&&oe.getTransfer(_.map.colorSpace)===fe,decodeVideoTextureEmissive:xt&&_.emissiveMap.isVideoTexture===!0&&oe.getTransfer(_.emissiveMap.colorSpace)===fe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===an,flipSided:_.side===tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:At&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&_.extensions.multiDraw===!0||rt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ve.vertexUv1s=c.has(1),ve.vertexUv2s=c.has(2),ve.vertexUv3s=c.has(3),c.clear(),ve}function p(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)v.push(I),v.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(S(v,_),b(v,_),v.push(n.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function S(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function b(_,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),_.push(a.mask)}function M(_){let v=g[_.type],I;if(v){let U=qn[v];I=Xu.clone(U.uniforms)}else I=_.uniforms;return I}function T(_,v){let I;for(let U=0,k=h.length;U<k;U++){let V=h[U];if(V.cacheKey===v){I=V,++I.usedTimes;break}}return I===void 0&&(I=new x1(n,v,_,r),h.push(I)),I}function E(_){if(--_.usedTimes===0){let v=h.indexOf(_);h[v]=h[h.length-1],h.pop(),_.destroy()}}function A(_){l.remove(_)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:T,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:R}}function y1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function M1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function pf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function mf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,g,x,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||M1),i.length>1&&i.sort(f||pf),s.length>1&&s.sort(f||pf)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function b1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new mf,n.set(i,[o])):s>=r.length?(o=new mf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function S1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new ce};break;case"SpotLight":e={position:new F,direction:new F,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function w1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var T1=0;function E1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function A1(n){let t=new S1,e=w1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new Ae,o=new Ae;function a(c){let h=0,u=0,f=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,S=0,b=0,M=0,T=0,E=0,A=0;c.sort(E1);for(let _=0,v=c.length;_<v;_++){let I=c[_],U=I.color,k=I.intensity,V=I.distance,$=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=U.r*k,u+=U.g*k,f+=U.b*k;else if(I.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(I.sh.coefficients[q],k);A++}else if(I.isDirectionalLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let tt=I.shadow,X=e.get(I);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,i.directionalShadow[d]=X,i.directionalShadowMap[d]=$,i.directionalShadowMatrix[d]=I.shadow.matrix,S++}i.directional[d]=q,d++}else if(I.isSpotLight){let q=t.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(U).multiplyScalar(k),q.distance=V,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,i.spot[x]=q;let tt=I.shadow;if(I.map&&(i.spotLightMap[T]=I.map,T++,tt.updateMatrices(I),I.castShadow&&E++),i.spotLightMatrix[x]=tt.matrix,I.castShadow){let X=e.get(I);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,i.spotShadow[x]=X,i.spotShadowMap[x]=$,M++}x++}else if(I.isRectAreaLight){let q=t.get(I);q.color.copy(U).multiplyScalar(k),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=q,m++}else if(I.isPointLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){let tt=I.shadow,X=e.get(I);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,X.shadowCameraNear=tt.camera.near,X.shadowCameraFar=tt.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=$,i.pointShadowMatrix[g]=I.shadow.matrix,b++}i.point[g]=q,g++}else if(I.isHemisphereLight){let q=t.get(I);q.skyColor.copy(I.color).multiplyScalar(k),q.groundColor.copy(I.groundColor).multiplyScalar(k),i.hemi[p]=q,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=dt.LTC_FLOAT_1,i.rectAreaLTC2=dt.LTC_FLOAT_2):(i.rectAreaLTC1=dt.LTC_HALF_1,i.rectAreaLTC2=dt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==S||R.numPointShadows!==b||R.numSpotShadows!==M||R.numSpotMaps!==T||R.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=M+T-E,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,R.directionalLength=d,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=S,R.numPointShadows=b,R.numSpotShadows=M,R.numSpotMaps=T,R.numLightProbes=A,i.version=T1++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let b=c[p];if(b.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(b.isSpotLight){let M=i.spot[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let M=i.hemi[x];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function gf(n){let t=new A1(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function C1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new gf(n),t.set(s,[a])):r>=o.length?(a=new gf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var R1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I1=`uniform sampler2D shadow_pass;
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
}`;function P1(n,t,e){let i=new Dr,s=new ne,r=new ne,o=new ge,a=new Wo({depthPacking:Lu}),l=new Xo,c={},h=e.maxTextureSize,u={[si]:tn,[tn]:si,[an]:an},f=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:R1,fragmentShader:I1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ne;g.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $e(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pc;let p=this.type;this.render=function(E,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let _=n.getRenderTarget(),v=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),U=n.state;U.setBlending(hi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let k=p!==Wn&&this.type===Wn,V=p===Wn&&this.type!==Wn;for(let $=0,q=E.length;$<q;$++){let tt=E[$],X=tt.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ht=X.getFrameExtents();if(s.multiply(ht),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,X.mapSize.y=r.y)),X.map===null||k===!0||V===!0){let wt=this.type!==Wn?{minFilter:on,magFilter:on}:{};X.map!==null&&X.map.dispose(),X.map=new _n(s.x,s.y,wt),X.map.texture.name=tt.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();let ut=X.getViewportCount();for(let wt=0;wt<ut;wt++){let Wt=X.getViewport(wt);o.set(r.x*Wt.x,r.y*Wt.y,r.x*Wt.z,r.y*Wt.w),U.viewport(o),X.updateMatrices(tt,wt),i=X.getFrustum(),M(A,R,X.camera,tt,this.type)}X.isPointLightShadow!==!0&&this.type===Wn&&S(X,R),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(_,v,I)};function S(E,A){let R=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new _n(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,R,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,R,d,x,null)}function b(E,A,R,_){let v=null,I=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)v=I;else if(v=R.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let U=v.uuid,k=A.uuid,V=c[U];V===void 0&&(V={},c[U]=V);let $=V[k];$===void 0&&($=v.clone(),V[k]=$,A.addEventListener("dispose",T)),v=$}if(v.visible=A.visible,v.wireframe=A.wireframe,_===Wn?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:u[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let U=n.properties.get(v);U.light=R}return v}function M(E,A,R,_,v){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===Wn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let k=t.update(E),V=E.material;if(Array.isArray(V)){let $=k.groups;for(let q=0,tt=$.length;q<tt;q++){let X=$[q],ht=V[X.materialIndex];if(ht&&ht.visible){let ut=b(E,ht,_,v);E.onBeforeShadow(n,E,A,R,k,ut,X),n.renderBufferDirect(R,null,k,ut,E,X),E.onAfterShadow(n,E,A,R,k,ut,X)}}}else if(V.visible){let $=b(E,V,_,v);E.onBeforeShadow(n,E,A,R,k,$,null),n.renderBufferDirect(R,null,k,$,E,null),E.onAfterShadow(n,E,A,R,k,$,null)}}let U=E.children;for(let k=0,V=U.length;k<V;k++)M(U[k],A,R,_,v)}function T(E){E.target.removeEventListener("dispose",T);for(let R in c){let _=c[R],v=E.target.uuid;v in _&&(_[v].dispose(),delete _[v])}}}var L1={[ia]:sa,[ra]:la,[oa]:ca,[as]:aa,[sa]:ia,[la]:ra,[ca]:oa,[aa]:as};function D1(n,t){function e(){let D=!1,at=new ge,ft=null,St=new ge(0,0,0,0);return{setMask:function(it){ft!==it&&!D&&(n.colorMask(it,it,it,it),ft=it)},setLocked:function(it){D=it},setClear:function(it,K,At,qt,ve){ve===!0&&(it*=qt,K*=qt,At*=qt),at.set(it,K,At,qt),St.equals(at)===!1&&(n.clearColor(it,K,At,qt),St.copy(at))},reset:function(){D=!1,ft=null,St.set(-1,0,0,0)}}}function i(){let D=!1,at=!1,ft=null,St=null,it=null;return{setReversed:function(K){if(at!==K){let At=t.get("EXT_clip_control");K?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),at=K;let qt=it;it=null,this.setClear(qt)}},getReversed:function(){return at},setTest:function(K){K?H(n.DEPTH_TEST):j(n.DEPTH_TEST)},setMask:function(K){ft!==K&&!D&&(n.depthMask(K),ft=K)},setFunc:function(K){if(at&&(K=L1[K]),St!==K){switch(K){case ia:n.depthFunc(n.NEVER);break;case sa:n.depthFunc(n.ALWAYS);break;case ra:n.depthFunc(n.LESS);break;case as:n.depthFunc(n.LEQUAL);break;case oa:n.depthFunc(n.EQUAL);break;case aa:n.depthFunc(n.GEQUAL);break;case la:n.depthFunc(n.GREATER);break;case ca:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=K}},setLocked:function(K){D=K},setClear:function(K){it!==K&&(at&&(K=1-K),n.clearDepth(K),it=K)},reset:function(){D=!1,ft=null,St=null,it=null,at=!1}}}function s(){let D=!1,at=null,ft=null,St=null,it=null,K=null,At=null,qt=null,ve=null;return{setTest:function(ue){D||(ue?H(n.STENCIL_TEST):j(n.STENCIL_TEST))},setMask:function(ue){at!==ue&&!D&&(n.stencilMask(ue),at=ue)},setFunc:function(ue,Kn,kn){(ft!==ue||St!==Kn||it!==kn)&&(n.stencilFunc(ue,Kn,kn),ft=ue,St=Kn,it=kn)},setOp:function(ue,Kn,kn){(K!==ue||At!==Kn||qt!==kn)&&(n.stencilOp(ue,Kn,kn),K=ue,At=Kn,qt=kn)},setLocked:function(ue){D=ue},setClear:function(ue){ve!==ue&&(n.clearStencil(ue),ve=ue)},reset:function(){D=!1,at=null,ft=null,St=null,it=null,K=null,At=null,qt=null,ve=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,S=null,b=null,M=null,T=null,E=null,A=new ce(0,0,0),R=0,_=!1,v=null,I=null,U=null,k=null,V=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,tt=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(X)[1]),q=tt>=1):X.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),q=tt>=2);let ht=null,ut={},wt=n.getParameter(n.SCISSOR_BOX),Wt=n.getParameter(n.VIEWPORT),re=new ge().fromArray(wt),he=new ge().fromArray(Wt);function et(D,at,ft,St){let it=new Uint8Array(4),K=n.createTexture();n.bindTexture(D,K),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let At=0;At<ft;At++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(at,0,n.RGBA,1,1,St,0,n.RGBA,n.UNSIGNED_BYTE,it):n.texImage2D(at+At,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,it);return K}let z={};z[n.TEXTURE_2D]=et(n.TEXTURE_2D,n.TEXTURE_2D,1),z[n.TEXTURE_CUBE_MAP]=et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[n.TEXTURE_2D_ARRAY]=et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),z[n.TEXTURE_3D]=et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(n.DEPTH_TEST),o.setFunc(as),yt(!1),mt(dc),H(n.CULL_FACE),Xt(hi);function H(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function j(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function nt(D,at){return u[D]!==at?(n.bindFramebuffer(D,at),u[D]=at,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=at),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=at),!0):!1}function rt(D,at){let ft=d,St=!1;if(D){ft=f.get(at),ft===void 0&&(ft=[],f.set(at,ft));let it=D.textures;if(ft.length!==it.length||ft[0]!==n.COLOR_ATTACHMENT0){for(let K=0,At=it.length;K<At;K++)ft[K]=n.COLOR_ATTACHMENT0+K;ft.length=it.length,St=!0}}else ft[0]!==n.BACK&&(ft[0]=n.BACK,St=!0);St&&n.drawBuffers(ft)}function Mt(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let Jt={[Ci]:n.FUNC_ADD,[su]:n.FUNC_SUBTRACT,[ru]:n.FUNC_REVERSE_SUBTRACT};Jt[ou]=n.MIN,Jt[au]=n.MAX;let P={[lu]:n.ZERO,[cu]:n.ONE,[hu]:n.SRC_COLOR,[Lo]:n.SRC_ALPHA,[gu]:n.SRC_ALPHA_SATURATE,[pu]:n.DST_COLOR,[fu]:n.DST_ALPHA,[uu]:n.ONE_MINUS_SRC_COLOR,[Do]:n.ONE_MINUS_SRC_ALPHA,[mu]:n.ONE_MINUS_DST_COLOR,[du]:n.ONE_MINUS_DST_ALPHA,[xu]:n.CONSTANT_COLOR,[_u]:n.ONE_MINUS_CONSTANT_COLOR,[vu]:n.CONSTANT_ALPHA,[yu]:n.ONE_MINUS_CONSTANT_ALPHA};function Xt(D,at,ft,St,it,K,At,qt,ve,ue){if(D===hi){x===!0&&(j(n.BLEND),x=!1);return}if(x===!1&&(H(n.BLEND),x=!0),D!==iu){if(D!==m||ue!==_){if((p!==Ci||M!==Ci)&&(n.blendEquation(n.FUNC_ADD),p=Ci,M=Ci),ue)switch(D){case os:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fs:n.blendFunc(n.ONE,n.ONE);break;case mc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case os:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case mc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}S=null,b=null,T=null,E=null,A.set(0,0,0),R=0,m=D,_=ue}return}it=it||at,K=K||ft,At=At||St,(at!==p||it!==M)&&(n.blendEquationSeparate(Jt[at],Jt[it]),p=at,M=it),(ft!==S||St!==b||K!==T||At!==E)&&(n.blendFuncSeparate(P[ft],P[St],P[K],P[At]),S=ft,b=St,T=K,E=At),(qt.equals(A)===!1||ve!==R)&&(n.blendColor(qt.r,qt.g,qt.b,ve),A.copy(qt),R=ve),m=D,_=!1}function Ct(D,at){D.side===an?j(n.CULL_FACE):H(n.CULL_FACE);let ft=D.side===tn;at&&(ft=!ft),yt(ft),D.blending===os&&D.transparent===!1?Xt(hi):Xt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let St=D.stencilWrite;a.setTest(St),St&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),xt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?H(n.SAMPLE_ALPHA_TO_COVERAGE):j(n.SAMPLE_ALPHA_TO_COVERAGE)}function yt(D){v!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),v=D)}function mt(D){D!==tu?(H(n.CULL_FACE),D!==I&&(D===dc?n.cullFace(n.BACK):D===eu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):j(n.CULL_FACE),I=D}function se(D){D!==U&&(q&&n.lineWidth(D),U=D)}function xt(D,at,ft){D?(H(n.POLYGON_OFFSET_FILL),(k!==at||V!==ft)&&(n.polygonOffset(at,ft),k=at,V=ft)):j(n.POLYGON_OFFSET_FILL)}function Ft(D){D?H(n.SCISSOR_TEST):j(n.SCISSOR_TEST)}function Ee(D){D===void 0&&(D=n.TEXTURE0+$-1),ht!==D&&(n.activeTexture(D),ht=D)}function be(D,at,ft){ft===void 0&&(ht===null?ft=n.TEXTURE0+$-1:ft=ht);let St=ut[ft];St===void 0&&(St={type:void 0,texture:void 0},ut[ft]=St),(St.type!==D||St.texture!==at)&&(ht!==ft&&(n.activeTexture(ft),ht=ft),n.bindTexture(D,at||z[D]),St.type=D,St.texture=at)}function C(){let D=ut[ht];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function O(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Rt(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function lt(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function It(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Dt(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ot(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function vt(D){re.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),re.copy(D))}function Vt(D){he.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),he.copy(D))}function Ut(D,at){let ft=c.get(at);ft===void 0&&(ft=new WeakMap,c.set(at,ft));let St=ft.get(D);St===void 0&&(St=n.getUniformBlockIndex(at,D.name),ft.set(D,St))}function gt(D,at){let St=c.get(at).get(D);l.get(at)!==St&&(n.uniformBlockBinding(at,St,D.__bindingPointIndex),l.set(at,St))}function $t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ht=null,ut={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,S=null,b=null,M=null,T=null,E=null,A=new ce(0,0,0),R=0,_=!1,v=null,I=null,U=null,k=null,V=null,re.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:H,disable:j,bindFramebuffer:nt,drawBuffers:rt,useProgram:Mt,setBlending:Xt,setMaterial:Ct,setFlipSided:yt,setCullFace:mt,setLineWidth:se,setPolygonOffset:xt,setScissorTest:Ft,activeTexture:Ee,bindTexture:be,unbindTexture:C,compressedTexImage2D:y,compressedTexImage3D:O,texImage2D:Dt,texImage3D:ot,updateUBOMapping:Ut,uniformBlockBinding:gt,texStorage2D:lt,texStorage3D:It,texSubImage2D:Y,texSubImage3D:Q,compressedTexSubImage2D:Z,compressedTexSubImage3D:Rt,scissor:vt,viewport:Vt,reset:$t}}function U1(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,y){return d?new OffscreenCanvas(C,y):Ys("canvas")}function x(C,y,O){let Y=1,Q=be(C);if((Q.width>O||Q.height>O)&&(Y=O/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Z=Math.floor(Y*Q.width),Rt=Math.floor(Y*Q.height);u===void 0&&(u=g(Z,Rt));let lt=y?g(Z,Rt):u;return lt.width=Z,lt.height=Rt,lt.getContext("2d").drawImage(C,0,0,Z,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+Rt+")."),lt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(C,y,O,Y,Q=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=y;if(y===n.RED&&(O===n.FLOAT&&(Z=n.R32F),O===n.HALF_FLOAT&&(Z=n.R16F),O===n.UNSIGNED_BYTE&&(Z=n.R8)),y===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(Z=n.R8UI),O===n.UNSIGNED_SHORT&&(Z=n.R16UI),O===n.UNSIGNED_INT&&(Z=n.R32UI),O===n.BYTE&&(Z=n.R8I),O===n.SHORT&&(Z=n.R16I),O===n.INT&&(Z=n.R32I)),y===n.RG&&(O===n.FLOAT&&(Z=n.RG32F),O===n.HALF_FLOAT&&(Z=n.RG16F),O===n.UNSIGNED_BYTE&&(Z=n.RG8)),y===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(Z=n.RG8UI),O===n.UNSIGNED_SHORT&&(Z=n.RG16UI),O===n.UNSIGNED_INT&&(Z=n.RG32UI),O===n.BYTE&&(Z=n.RG8I),O===n.SHORT&&(Z=n.RG16I),O===n.INT&&(Z=n.RG32I)),y===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),O===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),O===n.UNSIGNED_INT&&(Z=n.RGB32UI),O===n.BYTE&&(Z=n.RGB8I),O===n.SHORT&&(Z=n.RGB16I),O===n.INT&&(Z=n.RGB32I)),y===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),O===n.UNSIGNED_INT&&(Z=n.RGBA32UI),O===n.BYTE&&(Z=n.RGBA8I),O===n.SHORT&&(Z=n.RGBA16I),O===n.INT&&(Z=n.RGBA32I)),y===n.RGB&&(O===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),y===n.RGBA){let Rt=Q?Sr:oe.getTransfer(Y);O===n.FLOAT&&(Z=n.RGBA32F),O===n.HALF_FLOAT&&(Z=n.RGBA16F),O===n.UNSIGNED_BYTE&&(Z=Rt===fe?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function M(C,y){let O;return C?y===null||y===Fi||y===ir?O=n.DEPTH24_STENCIL8:y===Dn?O=n.DEPTH32F_STENCIL8:y===er&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Fi||y===ir?O=n.DEPTH_COMPONENT24:y===Dn?O=n.DEPTH_COMPONENT32F:y===er&&(O=n.DEPTH_COMPONENT16),O}function T(C,y){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==on&&C.minFilter!==xn?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function E(C){let y=C.target;y.removeEventListener("dispose",E),R(y),y.isVideoTexture&&h.delete(y)}function A(C){let y=C.target;y.removeEventListener("dispose",A),v(y)}function R(C){let y=i.get(C);if(y.__webglInit===void 0)return;let O=C.source,Y=f.get(O);if(Y){let Q=Y[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&_(C),Object.keys(Y).length===0&&f.delete(O)}i.remove(C)}function _(C){let y=i.get(C);n.deleteTexture(y.__webglTexture);let O=C.source,Y=f.get(O);delete Y[y.__cacheKey],o.memory.textures--}function v(C){let y=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(y.__webglFramebuffer[Y]))for(let Q=0;Q<y.__webglFramebuffer[Y].length;Q++)n.deleteFramebuffer(y.__webglFramebuffer[Y][Q]);else n.deleteFramebuffer(y.__webglFramebuffer[Y]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[Y])}else{if(Array.isArray(y.__webglFramebuffer))for(let Y=0;Y<y.__webglFramebuffer.length;Y++)n.deleteFramebuffer(y.__webglFramebuffer[Y]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Y=0;Y<y.__webglColorRenderbuffer.length;Y++)y.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[Y]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let O=C.textures;for(let Y=0,Q=O.length;Y<Q;Y++){let Z=i.get(O[Y]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(O[Y])}i.remove(C)}let I=0;function U(){I=0}function k(){let C=I;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),I+=1,C}function V(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function $(C,y){let O=i.get(C);if(C.isVideoTexture&&Ft(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&O.__version!==C.version){let Y=C.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(O,C,y);return}}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+y)}function q(C,y){let O=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){z(O,C,y);return}e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+y)}function tt(C,y){let O=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){z(O,C,y);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+y)}function X(C,y){let O=i.get(C);if(C.version>0&&O.__version!==C.version){H(O,C,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+y)}let ht={[Ri]:n.REPEAT,[Ai]:n.CLAMP_TO_EDGE,[Uo]:n.MIRRORED_REPEAT},ut={[on]:n.NEAREST,[Iu]:n.NEAREST_MIPMAP_NEAREST,[Wr]:n.NEAREST_MIPMAP_LINEAR,[xn]:n.LINEAR,[fa]:n.LINEAR_MIPMAP_NEAREST,[Ni]:n.LINEAR_MIPMAP_LINEAR},wt={[Nu]:n.NEVER,[Vu]:n.ALWAYS,[Fu]:n.LESS,[Ec]:n.LEQUAL,[Bu]:n.EQUAL,[ku]:n.GEQUAL,[Ou]:n.GREATER,[zu]:n.NOTEQUAL};function Wt(C,y){if(y.type===Dn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===xn||y.magFilter===fa||y.magFilter===Wr||y.magFilter===Ni||y.minFilter===xn||y.minFilter===fa||y.minFilter===Wr||y.minFilter===Ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ht[y.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ht[y.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ht[y.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ut[y.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ut[y.minFilter]),y.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,wt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===on||y.minFilter!==Wr&&y.minFilter!==Ni||y.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function re(C,y){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",E));let Y=y.source,Q=f.get(Y);Q===void 0&&(Q={},f.set(Y,Q));let Z=V(y);if(Z!==C.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),Q[Z].usedTimes++;let Rt=Q[C.__cacheKey];Rt!==void 0&&(Q[C.__cacheKey].usedTimes--,Rt.usedTimes===0&&_(y)),C.__cacheKey=Z,C.__webglTexture=Q[Z].texture}return O}function he(C,y,O){return Math.floor(Math.floor(C/O)/y)}function et(C,y,O,Y){let Z=C.updateRanges;if(Z.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,O,Y,y.data);else{Z.sort((ot,vt)=>ot.start-vt.start);let Rt=0;for(let ot=1;ot<Z.length;ot++){let vt=Z[Rt],Vt=Z[ot],Ut=vt.start+vt.count,gt=he(Vt.start,y.width,4),$t=he(vt.start,y.width,4);Vt.start<=Ut+1&&gt===$t&&he(Vt.start+Vt.count-1,y.width,4)===gt?vt.count=Math.max(vt.count,Vt.start+Vt.count-vt.start):(++Rt,Z[Rt]=Vt)}Z.length=Rt+1;let lt=n.getParameter(n.UNPACK_ROW_LENGTH),It=n.getParameter(n.UNPACK_SKIP_PIXELS),Dt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let ot=0,vt=Z.length;ot<vt;ot++){let Vt=Z[ot],Ut=Math.floor(Vt.start/4),gt=Math.ceil(Vt.count/4),$t=Ut%y.width,D=Math.floor(Ut/y.width),at=gt,ft=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,$t),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),e.texSubImage2D(n.TEXTURE_2D,0,$t,D,at,ft,O,Y,y.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,lt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,It),n.pixelStorei(n.UNPACK_SKIP_ROWS,Dt)}}function z(C,y,O){let Y=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Y=n.TEXTURE_3D);let Q=re(C,y),Z=y.source;e.bindTexture(Y,C.__webglTexture,n.TEXTURE0+O);let Rt=i.get(Z);if(Z.version!==Rt.__version||Q===!0){e.activeTexture(n.TEXTURE0+O);let lt=oe.getPrimaries(oe.workingColorSpace),It=y.colorSpace===fi?null:oe.getPrimaries(y.colorSpace),Dt=y.colorSpace===fi||lt===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let ot=x(y.image,!1,s.maxTextureSize);ot=Ee(y,ot);let vt=r.convert(y.format,y.colorSpace),Vt=r.convert(y.type),Ut=b(y.internalFormat,vt,Vt,y.colorSpace,y.isVideoTexture);Wt(Y,y);let gt,$t=y.mipmaps,D=y.isVideoTexture!==!0,at=Rt.__version===void 0||Q===!0,ft=Z.dataReady,St=T(y,ot);if(y.isDepthTexture)Ut=M(y.format===sr,y.type),at&&(D?e.texStorage2D(n.TEXTURE_2D,1,Ut,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,Ut,ot.width,ot.height,0,vt,Vt,null));else if(y.isDataTexture)if($t.length>0){D&&at&&e.texStorage2D(n.TEXTURE_2D,St,Ut,$t[0].width,$t[0].height);for(let it=0,K=$t.length;it<K;it++)gt=$t[it],D?ft&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,gt.width,gt.height,vt,Vt,gt.data):e.texImage2D(n.TEXTURE_2D,it,Ut,gt.width,gt.height,0,vt,Vt,gt.data);y.generateMipmaps=!1}else D?(at&&e.texStorage2D(n.TEXTURE_2D,St,Ut,ot.width,ot.height),ft&&et(y,ot,vt,Vt)):e.texImage2D(n.TEXTURE_2D,0,Ut,ot.width,ot.height,0,vt,Vt,ot.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){D&&at&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,Ut,$t[0].width,$t[0].height,ot.depth);for(let it=0,K=$t.length;it<K;it++)if(gt=$t[it],y.format!==Tn)if(vt!==null)if(D){if(ft)if(y.layerUpdates.size>0){let At=Dc(gt.width,gt.height,y.format,y.type);for(let qt of y.layerUpdates){let ve=gt.data.subarray(qt*At/gt.data.BYTES_PER_ELEMENT,(qt+1)*At/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,qt,gt.width,gt.height,1,vt,ve)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,gt.width,gt.height,ot.depth,vt,gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,it,Ut,gt.width,gt.height,ot.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ft&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,gt.width,gt.height,ot.depth,vt,Vt,gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,it,Ut,gt.width,gt.height,ot.depth,0,vt,Vt,gt.data)}else{D&&at&&e.texStorage2D(n.TEXTURE_2D,St,Ut,$t[0].width,$t[0].height);for(let it=0,K=$t.length;it<K;it++)gt=$t[it],y.format!==Tn?vt!==null?D?ft&&e.compressedTexSubImage2D(n.TEXTURE_2D,it,0,0,gt.width,gt.height,vt,gt.data):e.compressedTexImage2D(n.TEXTURE_2D,it,Ut,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ft&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,gt.width,gt.height,vt,Vt,gt.data):e.texImage2D(n.TEXTURE_2D,it,Ut,gt.width,gt.height,0,vt,Vt,gt.data)}else if(y.isDataArrayTexture)if(D){if(at&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,Ut,ot.width,ot.height,ot.depth),ft)if(y.layerUpdates.size>0){let it=Dc(ot.width,ot.height,y.format,y.type);for(let K of y.layerUpdates){let At=ot.data.subarray(K*it/ot.data.BYTES_PER_ELEMENT,(K+1)*it/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,ot.width,ot.height,1,vt,Vt,At)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,vt,Vt,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ut,ot.width,ot.height,ot.depth,0,vt,Vt,ot.data);else if(y.isData3DTexture)D?(at&&e.texStorage3D(n.TEXTURE_3D,St,Ut,ot.width,ot.height,ot.depth),ft&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,vt,Vt,ot.data)):e.texImage3D(n.TEXTURE_3D,0,Ut,ot.width,ot.height,ot.depth,0,vt,Vt,ot.data);else if(y.isFramebufferTexture){if(at)if(D)e.texStorage2D(n.TEXTURE_2D,St,Ut,ot.width,ot.height);else{let it=ot.width,K=ot.height;for(let At=0;At<St;At++)e.texImage2D(n.TEXTURE_2D,At,Ut,it,K,0,vt,Vt,null),it>>=1,K>>=1}}else if($t.length>0){if(D&&at){let it=be($t[0]);e.texStorage2D(n.TEXTURE_2D,St,Ut,it.width,it.height)}for(let it=0,K=$t.length;it<K;it++)gt=$t[it],D?ft&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,vt,Vt,gt):e.texImage2D(n.TEXTURE_2D,it,Ut,vt,Vt,gt);y.generateMipmaps=!1}else if(D){if(at){let it=be(ot);e.texStorage2D(n.TEXTURE_2D,St,Ut,it.width,it.height)}ft&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,Vt,ot)}else e.texImage2D(n.TEXTURE_2D,0,Ut,vt,Vt,ot);m(y)&&p(Y),Rt.__version=Z.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function H(C,y,O){if(y.image.length!==6)return;let Y=re(C,y),Q=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+O);let Z=i.get(Q);if(Q.version!==Z.__version||Y===!0){e.activeTexture(n.TEXTURE0+O);let Rt=oe.getPrimaries(oe.workingColorSpace),lt=y.colorSpace===fi?null:oe.getPrimaries(y.colorSpace),It=y.colorSpace===fi||Rt===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let Dt=y.isCompressedTexture||y.image[0].isCompressedTexture,ot=y.image[0]&&y.image[0].isDataTexture,vt=[];for(let K=0;K<6;K++)!Dt&&!ot?vt[K]=x(y.image[K],!0,s.maxCubemapSize):vt[K]=ot?y.image[K].image:y.image[K],vt[K]=Ee(y,vt[K]);let Vt=vt[0],Ut=r.convert(y.format,y.colorSpace),gt=r.convert(y.type),$t=b(y.internalFormat,Ut,gt,y.colorSpace),D=y.isVideoTexture!==!0,at=Z.__version===void 0||Y===!0,ft=Q.dataReady,St=T(y,Vt);Wt(n.TEXTURE_CUBE_MAP,y);let it;if(Dt){D&&at&&e.texStorage2D(n.TEXTURE_CUBE_MAP,St,$t,Vt.width,Vt.height);for(let K=0;K<6;K++){it=vt[K].mipmaps;for(let At=0;At<it.length;At++){let qt=it[At];y.format!==Tn?Ut!==null?D?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,At,0,0,qt.width,qt.height,Ut,qt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,At,$t,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,At,0,0,qt.width,qt.height,Ut,gt,qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,At,$t,qt.width,qt.height,0,Ut,gt,qt.data)}}}else{if(it=y.mipmaps,D&&at){it.length>0&&St++;let K=be(vt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,St,$t,K.width,K.height)}for(let K=0;K<6;K++)if(ot){D?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,vt[K].width,vt[K].height,Ut,gt,vt[K].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,$t,vt[K].width,vt[K].height,0,Ut,gt,vt[K].data);for(let At=0;At<it.length;At++){let ve=it[At].image[K].image;D?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,At+1,0,0,ve.width,ve.height,Ut,gt,ve.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,At+1,$t,ve.width,ve.height,0,Ut,gt,ve.data)}}else{D?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ut,gt,vt[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,$t,Ut,gt,vt[K]);for(let At=0;At<it.length;At++){let qt=it[At];D?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,At+1,0,0,Ut,gt,qt.image[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,At+1,$t,Ut,gt,qt.image[K])}}}m(y)&&p(n.TEXTURE_CUBE_MAP),Z.__version=Q.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function j(C,y,O,Y,Q,Z){let Rt=r.convert(O.format,O.colorSpace),lt=r.convert(O.type),It=b(O.internalFormat,Rt,lt,O.colorSpace),Dt=i.get(y),ot=i.get(O);if(ot.__renderTarget=y,!Dt.__hasExternalTextures){let vt=Math.max(1,y.width>>Z),Vt=Math.max(1,y.height>>Z);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,Z,It,vt,Vt,y.depth,0,Rt,lt,null):e.texImage2D(Q,Z,It,vt,Vt,0,Rt,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),xt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,Q,ot.__webglTexture,0,se(y)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,Q,ot.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(C,y,O){if(n.bindRenderbuffer(n.RENDERBUFFER,C),y.depthBuffer){let Y=y.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,Z=M(y.stencilBuffer,Q),Rt=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=se(y);xt(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,Z,y.width,y.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,Z,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Z,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Rt,n.RENDERBUFFER,C)}else{let Y=y.textures;for(let Q=0;Q<Y.length;Q++){let Z=Y[Q],Rt=r.convert(Z.format,Z.colorSpace),lt=r.convert(Z.type),It=b(Z.internalFormat,Rt,lt,Z.colorSpace),Dt=se(y);O&&xt(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,It,y.width,y.height):xt(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt,It,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,It,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function rt(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(y.depthTexture);Y.__renderTarget=y,(!Y.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),$(y.depthTexture,0);let Q=Y.__webglTexture,Z=se(y);if(y.depthTexture.format===qs)xt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(y.depthTexture.format===sr)xt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Mt(C){let y=i.get(C),O=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let Y=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Y){let Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=Y}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let Y=C.texture.mipmaps;Y&&Y.length>0?rt(y.__webglFramebuffer[0],C):rt(y.__webglFramebuffer,C)}else if(O){y.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[Y]),y.__webglDepthbuffer[Y]===void 0)y.__webglDepthbuffer[Y]=n.createRenderbuffer(),nt(y.__webglDepthbuffer[Y],C,!1);else{let Q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=y.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,Z)}}else{let Y=C.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),nt(y.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,Z)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(C,y,O){let Y=i.get(C);y!==void 0&&j(Y.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Mt(C)}function P(C){let y=C.texture,O=i.get(C),Y=i.get(y);C.addEventListener("dispose",A);let Q=C.textures,Z=C.isWebGLCubeRenderTarget===!0,Rt=Q.length>1;if(Rt||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=y.version,o.memory.textures++),Z){O.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[lt]=[];for(let It=0;It<y.mipmaps.length;It++)O.__webglFramebuffer[lt][It]=n.createFramebuffer()}else O.__webglFramebuffer[lt]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let lt=0;lt<y.mipmaps.length;lt++)O.__webglFramebuffer[lt]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(Rt)for(let lt=0,It=Q.length;lt<It;lt++){let Dt=i.get(Q[lt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&xt(C)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let lt=0;lt<Q.length;lt++){let It=Q[lt];O.__webglColorRenderbuffer[lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[lt]);let Dt=r.convert(It.format,It.colorSpace),ot=r.convert(It.type),vt=b(It.internalFormat,Dt,ot,It.colorSpace,C.isXRRenderTarget===!0),Vt=se(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,vt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,O.__webglColorRenderbuffer[lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),nt(O.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Wt(n.TEXTURE_CUBE_MAP,y);for(let lt=0;lt<6;lt++)if(y.mipmaps&&y.mipmaps.length>0)for(let It=0;It<y.mipmaps.length;It++)j(O.__webglFramebuffer[lt][It],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,It);else j(O.__webglFramebuffer[lt],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(y)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let lt=0,It=Q.length;lt<It;lt++){let Dt=Q[lt],ot=i.get(Dt),vt=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(vt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(vt,ot.__webglTexture),Wt(vt,Dt),j(O.__webglFramebuffer,C,Dt,n.COLOR_ATTACHMENT0+lt,vt,0),m(Dt)&&p(vt)}e.unbindTexture()}else{let lt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(lt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,Y.__webglTexture),Wt(lt,y),y.mipmaps&&y.mipmaps.length>0)for(let It=0;It<y.mipmaps.length;It++)j(O.__webglFramebuffer[It],C,y,n.COLOR_ATTACHMENT0,lt,It);else j(O.__webglFramebuffer,C,y,n.COLOR_ATTACHMENT0,lt,0);m(y)&&p(lt),e.unbindTexture()}C.depthBuffer&&Mt(C)}function Xt(C){let y=C.textures;for(let O=0,Y=y.length;O<Y;O++){let Q=y[O];if(m(Q)){let Z=S(C),Rt=i.get(Q).__webglTexture;e.bindTexture(Z,Rt),p(Z),e.unbindTexture()}}}let Ct=[],yt=[];function mt(C){if(C.samples>0){if(xt(C)===!1){let y=C.textures,O=C.width,Y=C.height,Q=n.COLOR_BUFFER_BIT,Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=i.get(C),lt=y.length>1;if(lt)for(let Dt=0;Dt<y.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);let It=C.texture.mipmaps;It&&It.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Dt=0;Dt<y.length;Dt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[Dt]);let ot=i.get(y[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ot,0)}n.blitFramebuffer(0,0,O,Y,0,0,O,Y,Q,n.NEAREST),l===!0&&(Ct.length=0,yt.length=0,Ct.push(n.COLOR_ATTACHMENT0+Dt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ct.push(Z),yt.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,yt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ct))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),lt)for(let Dt=0;Dt<y.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[Dt]);let ot=i.get(y[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function se(C){return Math.min(s.maxSamples,C.samples)}function xt(C){let y=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ft(C){let y=o.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())}function Ee(C,y){let O=C.colorSpace,Y=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==ls&&O!==fi&&(oe.getTransfer(O)===fe?(Y!==Tn||Q!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),y}function be(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=U,this.setTexture2D=$,this.setTexture2DArray=q,this.setTexture3D=tt,this.setTextureCube=X,this.rebindTextures=Jt,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=j,this.useMultisampledRTT=xt}function N1(n,t){function e(i,s=fi){let r,o=oe.getTransfer(s);if(i===Xn)return n.UNSIGNED_BYTE;if(i===ma)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ga)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Mc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===bc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===vc)return n.BYTE;if(i===yc)return n.SHORT;if(i===er)return n.UNSIGNED_SHORT;if(i===pa)return n.INT;if(i===Fi)return n.UNSIGNED_INT;if(i===Dn)return n.FLOAT;if(i===nr)return n.HALF_FLOAT;if(i===Sc)return n.ALPHA;if(i===wc)return n.RGB;if(i===Tn)return n.RGBA;if(i===qs)return n.DEPTH_COMPONENT;if(i===sr)return n.DEPTH_STENCIL;if(i===xa)return n.RED;if(i===_a)return n.RED_INTEGER;if(i===Tc)return n.RG;if(i===va)return n.RG_INTEGER;if(i===ya)return n.RGBA_INTEGER;if(i===Xr||i===qr||i===Yr||i===Zr)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ma||i===ba||i===Sa||i===wa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ta||i===Ea||i===Aa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ta||i===Ea)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Aa)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ca||i===Ra||i===Ia||i===Pa||i===La||i===Da||i===Ua||i===Na||i===Fa||i===Ba||i===Oa||i===za||i===ka||i===Va)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ca)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ra)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ia)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pa)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===La)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Da)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ua)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Na)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fa)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ba)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oa)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===za)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ka)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Va)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ha||i===Ga||i===Wa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ha)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ga)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xa||i===qa||i===Ya||i===Za)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ir?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var F1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B1=`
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

}`,qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Nr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Je({vertexShader:F1,fragmentShader:B1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $e(new Li(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yc=class extends ri{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new qc,p={},S=e.getContextAttributes(),b=null,M=null,T=[],E=[],A=new ne,R=null,_=new Ye;_.viewport=new ge;let v=new Ye;v.viewport=new ge;let I=[_,v],U=new na,k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let H=T[z];return H===void 0&&(H=new Js,T[z]=H),H.getTargetRaySpace()},this.getControllerGrip=function(z){let H=T[z];return H===void 0&&(H=new Js,T[z]=H),H.getGripSpace()},this.getHand=function(z){let H=T[z];return H===void 0&&(H=new Js,T[z]=H),H.getHandSpace()};function $(z){let H=E.indexOf(z.inputSource);if(H===-1)return;let j=T[H];j!==void 0&&(j.update(z.inputSource,z.frame,c||o),j.dispatchEvent({type:z.type,data:z.inputSource}))}function q(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",tt);for(let z=0;z<T.length;z++){let H=E[z];H!==null&&(E[z]=null,T[z].disconnect(H))}k=null,V=null,m.reset();for(let z in p)delete p[z];t.setRenderTarget(b),d=null,f=null,u=null,s=null,M=null,et.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",q),s.addEventListener("inputsourceschange",tt),S.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,nt=null,rt=null;S.depth&&(rt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=S.stencil?sr:qs,nt=S.stencil?ir:Fi);let Mt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Mt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new _n(f.textureWidth,f.textureHeight,{format:Tn,type:Xn,depthTexture:new Ur(f.textureWidth,f.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let j={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new _n(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt(z){for(let H=0;H<z.removed.length;H++){let j=z.removed[H],nt=E.indexOf(j);nt>=0&&(E[nt]=null,T[nt].disconnect(j))}for(let H=0;H<z.added.length;H++){let j=z.added[H],nt=E.indexOf(j);if(nt===-1){for(let Mt=0;Mt<T.length;Mt++)if(Mt>=E.length){E.push(j),nt=Mt;break}else if(E[Mt]===null){E[Mt]=j,nt=Mt;break}if(nt===-1)break}let rt=T[nt];rt&&rt.connect(j)}}let X=new F,ht=new F;function ut(z,H,j){X.setFromMatrixPosition(H.matrixWorld),ht.setFromMatrixPosition(j.matrixWorld);let nt=X.distanceTo(ht),rt=H.projectionMatrix.elements,Mt=j.projectionMatrix.elements,Jt=rt[14]/(rt[10]-1),P=rt[14]/(rt[10]+1),Xt=(rt[9]+1)/rt[5],Ct=(rt[9]-1)/rt[5],yt=(rt[8]-1)/rt[0],mt=(Mt[8]+1)/Mt[0],se=Jt*yt,xt=Jt*mt,Ft=nt/(-yt+mt),Ee=Ft*-yt;if(H.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Ee),z.translateZ(Ft),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),rt[10]===-1)z.projectionMatrix.copy(H.projectionMatrix),z.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let be=Jt+Ft,C=P+Ft,y=se-Ee,O=xt+(nt-Ee),Y=Xt*P/C*be,Q=Ct*P/C*be;z.projectionMatrix.makePerspective(y,O,Y,Q,be,C),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function wt(z,H){H===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(H.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let H=z.near,j=z.far;m.texture!==null&&(m.depthNear>0&&(H=m.depthNear),m.depthFar>0&&(j=m.depthFar)),U.near=v.near=_.near=H,U.far=v.far=_.far=j,(k!==U.near||V!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),k=U.near,V=U.far),U.layers.mask=z.layers.mask|6,_.layers.mask=U.layers.mask&3,v.layers.mask=U.layers.mask&5;let nt=z.parent,rt=U.cameras;wt(U,nt);for(let Mt=0;Mt<rt.length;Mt++)wt(rt[Mt],nt);rt.length===2?ut(U,_,v):U.projectionMatrix.copy(_.projectionMatrix),Wt(z,U,nt)};function Wt(z,H,j){j===null?z.matrix.copy(H.matrixWorld):(z.matrix.copy(j.matrixWorld),z.matrix.invert(),z.matrix.multiply(H.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(H.projectionMatrix),z.projectionMatrixInverse.copy(H.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Fo*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(z){l=z,f!==null&&(f.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(z){return p[z]};let re=null;function he(z,H){if(h=H.getViewerPose(c||o),g=H,h!==null){let j=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let nt=!1;j.length!==U.cameras.length&&(U.cameras.length=0,nt=!0);for(let P=0;P<j.length;P++){let Xt=j[P],Ct=null;if(d!==null)Ct=d.getViewport(Xt);else{let mt=u.getViewSubImage(f,Xt);Ct=mt.viewport,P===0&&(t.setRenderTargetTextures(M,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(M))}let yt=I[P];yt===void 0&&(yt=new Ye,yt.layers.enable(P),yt.viewport=new ge,I[P]=yt),yt.matrix.fromArray(Xt.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(Xt.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),P===0&&(U.matrix.copy(yt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),nt===!0&&U.cameras.push(yt)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let P=u.getDepthInformation(j[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(rt&&rt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let P=0;P<j.length;P++){let Xt=j[P].camera;if(Xt){let Ct=p[Xt];Ct||(Ct=new Nr,p[Xt]=Ct);let yt=u.getCameraImage(Xt);Ct.sourceTexture=yt}}}}for(let j=0;j<T.length;j++){let nt=E[j],rt=T[j];nt!==null&&rt!==void 0&&rt.update(nt,H,c||o)}re&&re(z,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),g=null}let et=new xf;et.setAnimationLoop(he),this.setAnimationLoop=function(z){re=z},this.dispose=function(){}}},xs=new Gn,O1=new Ae;function z1(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Rc(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,b,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=t.get(p),b=S.envMap,M=S.envMapRotation;b&&(m.envMap.value=b,xs.copy(M),xs.x*=-1,xs.y*=-1,xs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),m.envMapRotation.value.setFromMatrix4(O1.makeRotationFromEuler(xs)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function k1(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,b){let M=b.program;i.uniformBlockBinding(S,M)}function c(S,b){let M=s[S.id];M===void 0&&(g(S),M=h(S),s[S.id]=M,S.addEventListener("dispose",m));let T=b.program;i.updateUBOMapping(S,T);let E=t.render.frame;r[S.id]!==E&&(f(S),r[S.id]=E)}function h(S){let b=u();S.__bindingPointIndex=b;let M=n.createBuffer(),T=S.__size,E=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,T,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,M),M}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let b=s[S.id],M=S.uniforms,T=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let E=0,A=M.length;E<A;E++){let R=Array.isArray(M[E])?M[E]:[M[E]];for(let _=0,v=R.length;_<v;_++){let I=R[_];if(d(I,E,_,T)===!0){let U=I.__offset,k=Array.isArray(I.value)?I.value:[I.value],V=0;for(let $=0;$<k.length;$++){let q=k[$],tt=x(q);typeof q=="number"||typeof q=="boolean"?(I.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,U+V,I.__data)):q.isMatrix3?(I.__data[0]=q.elements[0],I.__data[1]=q.elements[1],I.__data[2]=q.elements[2],I.__data[3]=0,I.__data[4]=q.elements[3],I.__data[5]=q.elements[4],I.__data[6]=q.elements[5],I.__data[7]=0,I.__data[8]=q.elements[6],I.__data[9]=q.elements[7],I.__data[10]=q.elements[8],I.__data[11]=0):(q.toArray(I.__data,V),V+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(S,b,M,T){let E=S.value,A=b+"_"+M;if(T[A]===void 0)return typeof E=="number"||typeof E=="boolean"?T[A]=E:T[A]=E.clone(),!0;{let R=T[A];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return T[A]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function g(S){let b=S.uniforms,M=0,T=16;for(let A=0,R=b.length;A<R;A++){let _=Array.isArray(b[A])?b[A]:[b[A]];for(let v=0,I=_.length;v<I;v++){let U=_[v],k=Array.isArray(U.value)?U.value:[U.value];for(let V=0,$=k.length;V<$;V++){let q=k[V],tt=x(q),X=M%T,ht=X%tt.boundary,ut=X+ht;M+=ht,ut!==0&&T-ut<tt.storage&&(M+=T-ut),U.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=tt.storage}}}let E=M%T;return E>0&&(M+=T-E),S.__size=M,S.__cache={},this}function x(S){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function m(S){let b=S.target;b.removeEventListener("dispose",m);let M=o.indexOf(b.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var tl=class{constructor(t={}){let{canvas:e=Hu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,S=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,T=!1;this._outputColorSpace=gn;let E=0,A=0,R=null,_=-1,v=null,I=new ge,U=new ge,k=null,V=new ce(0),$=0,q=e.width,tt=e.height,X=1,ht=null,ut=null,wt=new ge(0,0,q,tt),Wt=new ge(0,0,q,tt),re=!1,he=new Dr,et=!1,z=!1,H=new Ae,j=new F,nt=new ge,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mt=!1;function Jt(){return R===null?X:1}let P=i;function Xt(w,N){return e.getContext(w,N)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",it,!1),P===null){let N="webgl2";if(P=Xt(N,w),P===null)throw Xt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ct,yt,mt,se,xt,Ft,Ee,be,C,y,O,Y,Q,Z,Rt,lt,It,Dt,ot,vt,Vt,Ut,gt,$t;function D(){Ct=new s0(P),Ct.init(),Ut=new N1(P,Ct),yt=new Kg(P,Ct,t,Ut),mt=new D1(P,Ct),yt.reversedDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),se=new a0(P),xt=new y1,Ft=new U1(P,Ct,mt,xt,yt,Ut,se),Ee=new Qg(M),be=new i0(M),C=new dp(P),gt=new $g(P,C),y=new r0(P,C,se,gt),O=new c0(P,y,C,se),ot=new l0(P,yt,Ft),lt=new jg(xt),Y=new v1(M,Ee,be,Ct,yt,gt,lt),Q=new z1(M,xt),Z=new b1,Rt=new C1(Ct),Dt=new Zg(M,Ee,be,mt,O,d,l),It=new P1(M,O,yt),$t=new k1(P,se,yt,mt),vt=new Jg(P,Ct,se),Vt=new o0(P,Ct,se),se.programs=Y.programs,M.capabilities=yt,M.extensions=Ct,M.properties=xt,M.renderLists=Z,M.shadowMap=It,M.state=mt,M.info=se}D();let at=new Yc(M,P);this.xr=at,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let w=Ct.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ct.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(w){w!==void 0&&(X=w,this.setSize(q,tt,!1))},this.getSize=function(w){return w.set(q,tt)},this.setSize=function(w,N,G=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,tt=N,e.width=Math.floor(w*X),e.height=Math.floor(N*X),G===!0&&(e.style.width=w+"px",e.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(q*X,tt*X).floor()},this.setDrawingBufferSize=function(w,N,G){q=w,tt=N,X=G,e.width=Math.floor(w*G),e.height=Math.floor(N*G),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(wt)},this.setViewport=function(w,N,G,W){w.isVector4?wt.set(w.x,w.y,w.z,w.w):wt.set(w,N,G,W),mt.viewport(I.copy(wt).multiplyScalar(X).round())},this.getScissor=function(w){return w.copy(Wt)},this.setScissor=function(w,N,G,W){w.isVector4?Wt.set(w.x,w.y,w.z,w.w):Wt.set(w,N,G,W),mt.scissor(U.copy(Wt).multiplyScalar(X).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(w){mt.setScissorTest(re=w)},this.setOpaqueSort=function(w){ht=w},this.setTransparentSort=function(w){ut=w},this.getClearColor=function(w){return w.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,G=!0){let W=0;if(w){let B=!1;if(R!==null){let st=R.texture.format;B=st===ya||st===va||st===_a}if(B){let st=R.texture.type,_t=st===Xn||st===Fi||st===er||st===ir||st===ma||st===ga,Et=Dt.getClearColor(),bt=Dt.getClearAlpha(),kt=Et.r,Ht=Et.g,Bt=Et.b;_t?(g[0]=kt,g[1]=Ht,g[2]=Bt,g[3]=bt,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=kt,x[1]=Ht,x[2]=Bt,x[3]=bt,P.clearBufferiv(P.COLOR,0,x))}else W|=P.COLOR_BUFFER_BIT}N&&(W|=P.DEPTH_BUFFER_BIT),G&&(W|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",it,!1),Dt.dispose(),Z.dispose(),Rt.dispose(),xt.dispose(),Ee.dispose(),be.dispose(),O.dispose(),gt.dispose(),$t.dispose(),Y.dispose(),at.dispose(),at.removeEventListener("sessionstart",kn),at.removeEventListener("sessionend",Ah),ji.stop()};function ft(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let w=se.autoReset,N=It.enabled,G=It.autoUpdate,W=It.needsUpdate,B=It.type;D(),se.autoReset=w,It.enabled=N,It.autoUpdate=G,It.needsUpdate=W,It.type=B}function it(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function K(w){let N=w.target;N.removeEventListener("dispose",K),At(N)}function At(w){qt(w),xt.remove(w)}function qt(w){let N=xt.get(w).programs;N!==void 0&&(N.forEach(function(G){Y.releaseProgram(G)}),w.isShaderMaterial&&Y.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,G,W,B,st){N===null&&(N=rt);let _t=B.isMesh&&B.matrixWorld.determinant()<0,Et=Md(w,N,G,W,B);mt.setMaterial(W,_t);let bt=G.index,kt=1;if(W.wireframe===!0){if(bt=y.getWireframeAttribute(G),bt===void 0)return;kt=2}let Ht=G.drawRange,Bt=G.attributes.position,ee=Ht.start*kt,pe=(Ht.start+Ht.count)*kt;st!==null&&(ee=Math.max(ee,st.start*kt),pe=Math.min(pe,(st.start+st.count)*kt)),bt!==null?(ee=Math.max(ee,0),pe=Math.min(pe,bt.count)):Bt!=null&&(ee=Math.max(ee,0),pe=Math.min(pe,Bt.count));let Ie=pe-ee;if(Ie<0||Ie===1/0)return;gt.setup(B,W,Et,G,bt);let Se,me=vt;if(bt!==null&&(Se=C.get(bt),me=Vt,me.setIndex(Se)),B.isMesh)W.wireframe===!0?(mt.setLineWidth(W.wireframeLinewidth*Jt()),me.setMode(P.LINES)):me.setMode(P.TRIANGLES);else if(B.isLine){let zt=W.linewidth;zt===void 0&&(zt=1),mt.setLineWidth(zt*Jt()),B.isLineSegments?me.setMode(P.LINES):B.isLineLoop?me.setMode(P.LINE_LOOP):me.setMode(P.LINE_STRIP)}else B.isPoints?me.setMode(P.POINTS):B.isSprite&&me.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Zs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ct.get("WEBGL_multi_draw"))me.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let zt=B._multiDrawStarts,Ce=B._multiDrawCounts,le=B._multiDrawCount,fn=bt?C.get(bt).bytesPerElement:1,Is=xt.get(W).currentProgram.getUniforms();for(let dn=0;dn<le;dn++)Is.setValue(P,"_gl_DrawID",dn),me.render(zt[dn]/fn,Ce[dn])}else if(B.isInstancedMesh)me.renderInstances(ee,Ie,B.count);else if(G.isInstancedBufferGeometry){let zt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ce=Math.min(G.instanceCount,zt);me.renderInstances(ee,Ie,Ce)}else me.render(ee,Ie)};function ve(w,N,G){w.transparent===!0&&w.side===an&&w.forceSinglePass===!1?(w.side=tn,w.needsUpdate=!0,oo(w,N,G),w.side=si,w.needsUpdate=!0,oo(w,N,G),w.side=an):oo(w,N,G)}this.compile=function(w,N,G=null){G===null&&(G=w),p=Rt.get(G),p.init(N),b.push(p),G.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),w!==G&&w.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let W=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let st=B.material;if(st)if(Array.isArray(st))for(let _t=0;_t<st.length;_t++){let Et=st[_t];ve(Et,G,B),W.add(Et)}else ve(st,G,B),W.add(st)}),p=b.pop(),W},this.compileAsync=function(w,N,G=null){let W=this.compile(w,N,G);return new Promise(B=>{function st(){if(W.forEach(function(_t){xt.get(_t).currentProgram.isReady()&&W.delete(_t)}),W.size===0){B(w);return}setTimeout(st,10)}Ct.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let ue=null;function Kn(w){ue&&ue(w)}function kn(){ji.stop()}function Ah(){ji.start()}let ji=new xf;ji.setAnimationLoop(Kn),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(w){ue=w,at.setAnimationLoop(w),w===null?ji.stop():ji.start()},at.addEventListener("sessionstart",kn),at.addEventListener("sessionend",Ah),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(N),N=at.getCamera()),w.isScene===!0&&w.onBeforeRender(M,w,N,R),p=Rt.get(w,b.length),p.init(N),b.push(p),H.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),he.setFromProjectionMatrix(H,Ln,N.reversedDepth),z=this.localClippingEnabled,et=lt.init(this.clippingPlanes,z),m=Z.get(w,S.length),m.init(),S.push(m),at.enabled===!0&&at.isPresenting===!0){let st=M.xr.getDepthSensingMesh();st!==null&&Ll(st,N,-1/0,M.sortObjects)}Ll(w,N,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ht,ut),Mt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Mt&&Dt.addToRenderList(m,w),this.info.render.frame++,et===!0&&lt.beginShadows();let G=p.state.shadowsArray;It.render(G,w,N),et===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,B=m.transmissive;if(p.setupLights(),N.isArrayCamera){let st=N.cameras;if(B.length>0)for(let _t=0,Et=st.length;_t<Et;_t++){let bt=st[_t];Rh(W,B,w,bt)}Mt&&Dt.render(w);for(let _t=0,Et=st.length;_t<Et;_t++){let bt=st[_t];Ch(m,w,bt,bt.viewport)}}else B.length>0&&Rh(W,B,w,N),Mt&&Dt.render(w),Ch(m,w,N);R!==null&&A===0&&(Ft.updateMultisampleRenderTarget(R),Ft.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(M,w,N),gt.resetDefaultState(),_=-1,v=null,b.pop(),b.length>0?(p=b[b.length-1],et===!0&&lt.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Ll(w,N,G,W){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||he.intersectsSprite(w)){W&&nt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(H);let _t=O.update(w),Et=w.material;Et.visible&&m.push(w,_t,Et,G,nt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||he.intersectsObject(w))){let _t=O.update(w),Et=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),nt.copy(w.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),nt.copy(_t.boundingSphere.center)),nt.applyMatrix4(w.matrixWorld).applyMatrix4(H)),Array.isArray(Et)){let bt=_t.groups;for(let kt=0,Ht=bt.length;kt<Ht;kt++){let Bt=bt[kt],ee=Et[Bt.materialIndex];ee&&ee.visible&&m.push(w,_t,ee,G,nt.z,Bt)}}else Et.visible&&m.push(w,_t,Et,G,nt.z,null)}}let st=w.children;for(let _t=0,Et=st.length;_t<Et;_t++)Ll(st[_t],N,G,W)}function Ch(w,N,G,W){let B=w.opaque,st=w.transmissive,_t=w.transparent;p.setupLightsView(G),et===!0&&lt.setGlobalState(M.clippingPlanes,G),W&&mt.viewport(I.copy(W)),B.length>0&&ro(B,N,G),st.length>0&&ro(st,N,G),_t.length>0&&ro(_t,N,G),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Rh(w,N,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new _n(1,1,{generateMipmaps:!0,type:Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float")?nr:Xn,minFilter:Ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));let st=p.state.transmissionRenderTarget[W.id],_t=W.viewport||I;st.setSize(_t.z*M.transmissionResolutionScale,_t.w*M.transmissionResolutionScale);let Et=M.getRenderTarget(),bt=M.getActiveCubeFace(),kt=M.getActiveMipmapLevel();M.setRenderTarget(st),M.getClearColor(V),$=M.getClearAlpha(),$<1&&M.setClearColor(16777215,.5),M.clear(),Mt&&Dt.render(G);let Ht=M.toneMapping;M.toneMapping=ui;let Bt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),et===!0&&lt.setGlobalState(M.clippingPlanes,W),ro(w,G,W),Ft.updateMultisampleRenderTarget(st),Ft.updateRenderTargetMipmap(st),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let pe=0,Ie=N.length;pe<Ie;pe++){let Se=N[pe],me=Se.object,zt=Se.geometry,Ce=Se.material,le=Se.group;if(Ce.side===an&&me.layers.test(W.layers)){let fn=Ce.side;Ce.side=tn,Ce.needsUpdate=!0,Ih(me,G,W,zt,Ce,le),Ce.side=fn,Ce.needsUpdate=!0,ee=!0}}ee===!0&&(Ft.updateMultisampleRenderTarget(st),Ft.updateRenderTargetMipmap(st))}M.setRenderTarget(Et,bt,kt),M.setClearColor(V,$),Bt!==void 0&&(W.viewport=Bt),M.toneMapping=Ht}function ro(w,N,G){let W=N.isScene===!0?N.overrideMaterial:null;for(let B=0,st=w.length;B<st;B++){let _t=w[B],Et=_t.object,bt=_t.geometry,kt=_t.group,Ht=_t.material;Ht.allowOverride===!0&&W!==null&&(Ht=W),Et.layers.test(G.layers)&&Ih(Et,N,G,bt,Ht,kt)}}function Ih(w,N,G,W,B,st){w.onBeforeRender(M,N,G,W,B,st),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(M,N,G,W,w,st),B.transparent===!0&&B.side===an&&B.forceSinglePass===!1?(B.side=tn,B.needsUpdate=!0,M.renderBufferDirect(G,N,W,B,w,st),B.side=si,B.needsUpdate=!0,M.renderBufferDirect(G,N,W,B,w,st),B.side=an):M.renderBufferDirect(G,N,W,B,w,st),w.onAfterRender(M,N,G,W,B,st)}function oo(w,N,G){N.isScene!==!0&&(N=rt);let W=xt.get(w),B=p.state.lights,st=p.state.shadowsArray,_t=B.state.version,Et=Y.getParameters(w,B.state,st,N,G),bt=Y.getProgramCacheKey(Et),kt=W.programs;W.environment=w.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(w.isMeshStandardMaterial?be:Ee).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,kt===void 0&&(w.addEventListener("dispose",K),kt=new Map,W.programs=kt);let Ht=kt.get(bt);if(Ht!==void 0){if(W.currentProgram===Ht&&W.lightsStateVersion===_t)return Lh(w,Et),Ht}else Et.uniforms=Y.getUniforms(w),w.onBeforeCompile(Et,M),Ht=Y.acquireProgram(Et,bt),kt.set(bt,Ht),W.uniforms=Et.uniforms;let Bt=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Bt.clippingPlanes=lt.uniform),Lh(w,Et),W.needsLights=Sd(w),W.lightsStateVersion=_t,W.needsLights&&(Bt.ambientLightColor.value=B.state.ambient,Bt.lightProbe.value=B.state.probe,Bt.directionalLights.value=B.state.directional,Bt.directionalLightShadows.value=B.state.directionalShadow,Bt.spotLights.value=B.state.spot,Bt.spotLightShadows.value=B.state.spotShadow,Bt.rectAreaLights.value=B.state.rectArea,Bt.ltc_1.value=B.state.rectAreaLTC1,Bt.ltc_2.value=B.state.rectAreaLTC2,Bt.pointLights.value=B.state.point,Bt.pointLightShadows.value=B.state.pointShadow,Bt.hemisphereLights.value=B.state.hemi,Bt.directionalShadowMap.value=B.state.directionalShadowMap,Bt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Bt.spotShadowMap.value=B.state.spotShadowMap,Bt.spotLightMatrix.value=B.state.spotLightMatrix,Bt.spotLightMap.value=B.state.spotLightMap,Bt.pointShadowMap.value=B.state.pointShadowMap,Bt.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=Ht,W.uniformsList=null,Ht}function Ph(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=ar.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Lh(w,N){let G=xt.get(w);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function Md(w,N,G,W,B){N.isScene!==!0&&(N=rt),Ft.resetTextureUnits();let st=N.fog,_t=W.isMeshStandardMaterial?N.environment:null,Et=R===null?M.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ls,bt=(W.isMeshStandardMaterial?be:Ee).get(W.envMap||_t),kt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ht=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Bt=!!G.morphAttributes.position,ee=!!G.morphAttributes.normal,pe=!!G.morphAttributes.color,Ie=ui;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ie=M.toneMapping);let Se=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,me=Se!==void 0?Se.length:0,zt=xt.get(W),Ce=p.state.lights;if(et===!0&&(z===!0||w!==v)){let je=w===v&&W.id===_;lt.setState(W,w,je)}let le=!1;W.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Ce.state.version||zt.outputColorSpace!==Et||B.isBatchedMesh&&zt.batching===!1||!B.isBatchedMesh&&zt.batching===!0||B.isBatchedMesh&&zt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&zt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&zt.instancing===!1||!B.isInstancedMesh&&zt.instancing===!0||B.isSkinnedMesh&&zt.skinning===!1||!B.isSkinnedMesh&&zt.skinning===!0||B.isInstancedMesh&&zt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&zt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&zt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&zt.instancingMorph===!1&&B.morphTexture!==null||zt.envMap!==bt||W.fog===!0&&zt.fog!==st||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==lt.numPlanes||zt.numIntersection!==lt.numIntersection)||zt.vertexAlphas!==kt||zt.vertexTangents!==Ht||zt.morphTargets!==Bt||zt.morphNormals!==ee||zt.morphColors!==pe||zt.toneMapping!==Ie||zt.morphTargetsCount!==me)&&(le=!0):(le=!0,zt.__version=W.version);let fn=zt.currentProgram;le===!0&&(fn=oo(W,N,B));let Is=!1,dn=!1,pr=!1,Re=fn.getUniforms(),bn=zt.uniforms;if(mt.useProgram(fn.program)&&(Is=!0,dn=!0,pr=!0),W.id!==_&&(_=W.id,dn=!0),Is||v!==w){mt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Re.setValue(P,"projectionMatrix",w.projectionMatrix),Re.setValue(P,"viewMatrix",w.matrixWorldInverse);let sn=Re.map.cameraPosition;sn!==void 0&&sn.setValue(P,j.setFromMatrixPosition(w.matrixWorld)),yt.logarithmicDepthBuffer&&Re.setValue(P,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Re.setValue(P,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,dn=!0,pr=!0)}if(B.isSkinnedMesh){Re.setOptional(P,B,"bindMatrix"),Re.setOptional(P,B,"bindMatrixInverse");let je=B.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Re.setValue(P,"boneTexture",je.boneTexture,Ft))}B.isBatchedMesh&&(Re.setOptional(P,B,"batchingTexture"),Re.setValue(P,"batchingTexture",B._matricesTexture,Ft),Re.setOptional(P,B,"batchingIdTexture"),Re.setValue(P,"batchingIdTexture",B._indirectTexture,Ft),Re.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&Re.setValue(P,"batchingColorTexture",B._colorsTexture,Ft));let Sn=G.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&ot.update(B,G,fn),(dn||zt.receiveShadow!==B.receiveShadow)&&(zt.receiveShadow=B.receiveShadow,Re.setValue(P,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(bn.envMap.value=bt,bn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(bn.envMapIntensity.value=N.environmentIntensity),dn&&(Re.setValue(P,"toneMappingExposure",M.toneMappingExposure),zt.needsLights&&bd(bn,pr),st&&W.fog===!0&&Q.refreshFogUniforms(bn,st),Q.refreshMaterialUniforms(bn,W,X,tt,p.state.transmissionRenderTarget[w.id]),ar.upload(P,Ph(zt),bn,Ft)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ar.upload(P,Ph(zt),bn,Ft),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Re.setValue(P,"center",B.center),Re.setValue(P,"modelViewMatrix",B.modelViewMatrix),Re.setValue(P,"normalMatrix",B.normalMatrix),Re.setValue(P,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let je=W.uniformsGroups;for(let sn=0,Dl=je.length;sn<Dl;sn++){let Qi=je[sn];$t.update(Qi,fn),$t.bind(Qi,fn)}}return fn}function bd(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Sd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,N,G){let W=xt.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),xt.get(w.texture).__webglTexture=N,xt.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let G=xt.get(w);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0};let wd=P.createFramebuffer();this.setRenderTarget=function(w,N=0,G=0){R=w,E=N,A=G;let W=!0,B=null,st=!1,_t=!1;if(w){let bt=xt.get(w);if(bt.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(P.FRAMEBUFFER,null),W=!1;else if(bt.__webglFramebuffer===void 0)Ft.setupRenderTarget(w);else if(bt.__hasExternalTextures)Ft.rebindTextures(w,xt.get(w.texture).__webglTexture,xt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Bt=w.depthTexture;if(bt.__boundDepthTexture!==Bt){if(Bt!==null&&xt.has(Bt)&&(w.width!==Bt.image.width||w.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(w)}}let kt=w.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(_t=!0);let Ht=xt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ht[N])?B=Ht[N][G]:B=Ht[N],st=!0):w.samples>0&&Ft.useMultisampledRTT(w)===!1?B=xt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ht)?B=Ht[G]:B=Ht,I.copy(w.viewport),U.copy(w.scissor),k=w.scissorTest}else I.copy(wt).multiplyScalar(X).floor(),U.copy(Wt).multiplyScalar(X).floor(),k=re;if(G!==0&&(B=wd),mt.bindFramebuffer(P.FRAMEBUFFER,B)&&W&&mt.drawBuffers(w,B),mt.viewport(I),mt.scissor(U),mt.setScissorTest(k),st){let bt=xt.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,bt.__webglTexture,G)}else if(_t){let bt=N;for(let kt=0;kt<w.textures.length;kt++){let Ht=xt.get(w.textures[kt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+kt,Ht.__webglTexture,G,bt)}}else if(w!==null&&G!==0){let bt=xt.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,bt.__webglTexture,G)}_=-1},this.readRenderTargetPixels=function(w,N,G,W,B,st,_t,Et=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=xt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_t!==void 0&&(bt=bt[_t]),bt){mt.bindFramebuffer(P.FRAMEBUFFER,bt);try{let kt=w.textures[Et],Ht=kt.format,Bt=kt.type;if(!yt.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-W&&G>=0&&G<=w.height-B&&(w.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Et),P.readPixels(N,G,W,B,Ut.convert(Ht),Ut.convert(Bt),st))}finally{let kt=R!==null?xt.get(R).__webglFramebuffer:null;mt.bindFramebuffer(P.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(w,N,G,W,B,st,_t,Et=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=xt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_t!==void 0&&(bt=bt[_t]),bt)if(N>=0&&N<=w.width-W&&G>=0&&G<=w.height-B){mt.bindFramebuffer(P.FRAMEBUFFER,bt);let kt=w.textures[Et],Ht=kt.format,Bt=kt.type;if(!yt.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ee),P.bufferData(P.PIXEL_PACK_BUFFER,st.byteLength,P.STREAM_READ),w.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Et),P.readPixels(N,G,W,B,Ut.convert(Ht),Ut.convert(Bt),0);let pe=R!==null?xt.get(R).__webglFramebuffer:null;mt.bindFramebuffer(P.FRAMEBUFFER,pe);let Ie=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Gu(P,Ie,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ee),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,st),P.deleteBuffer(ee),P.deleteSync(Ie),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,G=0){let W=Math.pow(2,-G),B=Math.floor(w.image.width*W),st=Math.floor(w.image.height*W),_t=N!==null?N.x:0,Et=N!==null?N.y:0;Ft.setTexture2D(w,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,_t,Et,B,st),mt.unbindTexture()};let Td=P.createFramebuffer(),Ed=P.createFramebuffer();this.copyTextureToTexture=function(w,N,G=null,W=null,B=0,st=null){st===null&&(B!==0?(Zs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=B,B=0):st=0);let _t,Et,bt,kt,Ht,Bt,ee,pe,Ie,Se=w.isCompressedTexture?w.mipmaps[st]:w.image;if(G!==null)_t=G.max.x-G.min.x,Et=G.max.y-G.min.y,bt=G.isBox3?G.max.z-G.min.z:1,kt=G.min.x,Ht=G.min.y,Bt=G.isBox3?G.min.z:0;else{let Sn=Math.pow(2,-B);_t=Math.floor(Se.width*Sn),Et=Math.floor(Se.height*Sn),w.isDataArrayTexture?bt=Se.depth:w.isData3DTexture?bt=Math.floor(Se.depth*Sn):bt=1,kt=0,Ht=0,Bt=0}W!==null?(ee=W.x,pe=W.y,Ie=W.z):(ee=0,pe=0,Ie=0);let me=Ut.convert(N.format),zt=Ut.convert(N.type),Ce;N.isData3DTexture?(Ft.setTexture3D(N,0),Ce=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ft.setTexture2DArray(N,0),Ce=P.TEXTURE_2D_ARRAY):(Ft.setTexture2D(N,0),Ce=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);let le=P.getParameter(P.UNPACK_ROW_LENGTH),fn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Is=P.getParameter(P.UNPACK_SKIP_PIXELS),dn=P.getParameter(P.UNPACK_SKIP_ROWS),pr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Se.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Se.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,kt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ht),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Bt);let Re=w.isDataArrayTexture||w.isData3DTexture,bn=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let Sn=xt.get(w),je=xt.get(N),sn=xt.get(Sn.__renderTarget),Dl=xt.get(je.__renderTarget);mt.bindFramebuffer(P.READ_FRAMEBUFFER,sn.__webglFramebuffer),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Dl.__webglFramebuffer);for(let Qi=0;Qi<bt;Qi++)Re&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xt.get(w).__webglTexture,B,Bt+Qi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xt.get(N).__webglTexture,st,Ie+Qi)),P.blitFramebuffer(kt,Ht,_t,Et,ee,pe,_t,Et,P.DEPTH_BUFFER_BIT,P.NEAREST);mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||w.isRenderTargetTexture||xt.has(w)){let Sn=xt.get(w),je=xt.get(N);mt.bindFramebuffer(P.READ_FRAMEBUFFER,Td),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ed);for(let sn=0;sn<bt;sn++)Re?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Sn.__webglTexture,B,Bt+sn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Sn.__webglTexture,B),bn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,je.__webglTexture,st,Ie+sn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,je.__webglTexture,st),B!==0?P.blitFramebuffer(kt,Ht,_t,Et,ee,pe,_t,Et,P.COLOR_BUFFER_BIT,P.NEAREST):bn?P.copyTexSubImage3D(Ce,st,ee,pe,Ie+sn,kt,Ht,_t,Et):P.copyTexSubImage2D(Ce,st,ee,pe,kt,Ht,_t,Et);mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else bn?w.isDataTexture||w.isData3DTexture?P.texSubImage3D(Ce,st,ee,pe,Ie,_t,Et,bt,me,zt,Se.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(Ce,st,ee,pe,Ie,_t,Et,bt,me,Se.data):P.texSubImage3D(Ce,st,ee,pe,Ie,_t,Et,bt,me,zt,Se):w.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,st,ee,pe,_t,Et,me,zt,Se.data):w.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,st,ee,pe,Se.width,Se.height,me,Se.data):P.texSubImage2D(P.TEXTURE_2D,st,ee,pe,_t,Et,me,zt,Se);P.pixelStorei(P.UNPACK_ROW_LENGTH,le),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,fn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Is),P.pixelStorei(P.UNPACK_SKIP_ROWS,dn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,pr),st===0&&N.generateMipmaps&&P.generateMipmap(Ce),mt.unbindTexture()},this.initRenderTarget=function(w){xt.get(w).__webglFramebuffer===void 0&&Ft.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ft.setTextureCube(w,0):w.isData3DTexture?Ft.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ft.setTexture2DArray(w,0):Ft.setTexture2D(w,0),mt.unbindTexture()},this.resetState=function(){E=0,A=0,R=null,mt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};function Yn(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Ne,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=bf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=bf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function bf(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Fe(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Gt=n=>document.getElementById(n),xi=Gt("ocean"),Pf=xi.getContext("webgl2",{antialias:!0,alpha:!1,powerPreference:"high-performance"});if(!Pf)throw Gt("loading").hidden=!0,Gt("fail").hidden=!1,Error("WebGL 2");var Un=new tl({canvas:xi,context:Pf,antialias:!0}),Yi=new Ks,ie=new Ye(66,1,.035,85),{sin:L,cos:J,PI:xe,abs:Ot,pow:ln,sqrt:hn,exp:Le,max:ae,min:De}=Math,Nt=2*xe,H1=F,Lt=(...n)=>new H1(...n),sh=(...n)=>new ne(...n),G1=[1,1,1],Sf=113,yn=()=>(Sf=Math.imul(1664525,Sf)+1013904223>>>0)/4294967296,pt=(n,t)=>n+(t-n)*yn(),Ge=n=>n[Math.floor(yn()*n.length)],bl=(n,t)=>n.map(e=>e*t),Yt=(n,t,e)=>n+(t-n)*e,Pt=(n,t,e)=>ae(n,De(t,e)),ct=26,Te=ct*Nt,_e=(n,t,e)=>Lt(ct-(ct-t)*J(n/ct),e,-(ct-t)*L(n/ct));function Fn(n,t,e){let i=[],s=[],r=[],o=new Ne;for(let a=0;a<=t;a++)for(let l=0;l<=n;l++){let c=i.length/3;i.push(...e(l/n,a/t)),s.push(l/n,a/t),l*a&&r.push(c-n-2,c-n-1,c,c-n-2,c,c-1)}return o.setAttribute("position",new Qt(i,3)),o.setAttribute("uv",new Qt(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function An(n,t=G1){let e=n.attributes.position,i=[];for(let s=0;s<e.count;s++)i.push(...typeof t=="function"?t(e.getX(s),e.getY(s),e.getZ(s),s):t);return n.setAttribute("tint",new Qt(i,3)),n}function Ki(n,t,e=Yi){let i=new $e(n,t);return e.add(i),i}function W1(){let t=new Uint8Array(1048576);for(let i=0;i<t.length;i++)t[i]=yn()*256;let e=new js(t,512,512);return e.wrapS=e.wrapT=Ri,e.generateMipmaps=!0,e.minFilter=da,e.magFilter=xn,e.needsUpdate=!0,e}var X1=W1(),rh={value:0},Qc={value:sh(0,0)},eo={mood:Qc,t:rh,randomMap:{value:X1},lightMap:{value:null}},Lf=`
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
`,Df=new _n(768,768,{wrapS:Ri,wrapT:Ri,depthBuffer:!1,generateMipmaps:!0,minFilter:da}),Uf=new Ks,q1=new cs,Nf=new Je({uniforms:{t:rh,randomMap:eo.randomMap},vertexShader:Lf+`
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
}`,transparent:!0,blending:fs,side:an,depthWrite:!1});Nf.forceSinglePass=!0;Ki(new Li(2,2,300,300),Nf,Uf).frustumCulled=!1;eo.lightMap.value=Df.texture;var Y1=Lf+`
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
`,cl={value:0};function On(n,t="",e={},i={},s=""){return new Je({uniforms:{...eo,...i,picking:cl,pickKey:{value:0}},side:an,vertexShader:`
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
}`,fragmentShader:Y1+s+`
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
}`,...e})}var Z1=Ki(new hs(60,48,30),On(`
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
`)),$1=On(`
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
`),Ff=On(`
 float spec=pow(1.-abs(dot(norm,rd)),3.);
 vec3 r=reflect(rd,norm);
 float shine=pow(sat(dot(normalize(r),sun)),18.);
 float s=fb(P.xz*.8+P.y);
 col=vec3(.19,.68,.84)*(.13+s*.46)+vec3(.5,.87,1.)*shine;
 alpha=min(.64,.036+spec*.69+.13*shine);
`,"",{transparent:!0,depthWrite:!1,side:an});Ff.forceSinglePass=!0;var ur=[],wf=2.55,oh=.96,Bf=31,Ve=Te/Bf,He=3.44;function hr(n,t,e,i,s){ur.push(An(Fn(600,1,(a,l)=>_e(a*Te,Yt(n,e,l),Yt(t,i,l))),[s,0,0]));let r=ur.at(-1),o=r.attributes.uv;for(let a=0;a<o.count;a++)o.setXY(a,o.getX(a)*Te+1.2,o.getY(a)*Math.hypot(e-n,i-t))}hr(-2.32,0,2.32,0,0);function Tf(n,t,e,i,s,r,o,a){let l=new li(i,s,r).translate(n,t,e).rotateY(-a/ct);l.translate(..._e(a,0,0)),ur.push(An(l,[o,0,0]))}for(let n of[-1,1]){let t=2.27*n;hr(t,-.1,t,.92,.2),hr(t,.92,n*2.69,.92,.5),hr(n*2.69,.92,n*2.69,-3.8,.2),hr(t,.035,t-n*.018,.04,.5),hr(t,.86,t-n*.02,.876,.5);for(let[e,i,s]of[[2.27,.94,.042],[2.53,.97,.032],[2.635,.965,.042],[2.26,.064,.013]])ur.push(An(Fn(600,10,(r,o)=>_e(r*Te,n*e+s*J(o*Nt),i+s*L(o*Nt))),[.5,0,0]));for(let e=-1.2;e<Te-1.2;e+=4.4)Tf(t-n*.02,.29,0,.048,.17,.246,.6,e),Tf(t-n*.049,.29,0,.016,.103,.188,1,e)}for(let n=0;n<Bf;n++){let t=n*Ve+He;for(let[e,i,s,r]of[[2.545,0,.034,.042],[2.517,.036,.009,.009],[2.517,-.036,.009,.009]]){let o=Fn(90,10,(a,l)=>{let c=e+s*J(l*Nt);return _e(t+r*L(l*Nt),c*J(a*xe),oh+c*L(a*xe))});ur.push(An(o,[.5,0,0]))}}Ki(Yn(ur),$1);Ki(Fn(400,76,(n,t)=>_e(n*Te,2.55*J(t*xe),oh+2.55*L(t*xe))),Ff).renderOrder=5;function We(n){let t=new Or(n.map(([e,i,s=0])=>Lt(e,i,s)),!1,"catmullrom",.43);return e=>t.getPoint(e)}function J1(n,t,e,i,s,r,o,a,l=0){let c=new hs(1,18,12).scale(s,r,o).rotateZ(l).translate(t,e,i);n.push(An(c,a))}var K1=[.108,.206,.279];var j1=[.018,.044,.063],Of=(n,t,e)=>n.map((i,s)=>Yt(i,t[s],e)),Q1=`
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
`;function tx(){let n=[],t=We([[0,1.04,-.91],[.14,.993,-.84],[.28,.75,-.712],[.52,.377,-.51],[.73,-.022,-.395],[.94,-.379,-.47],[1,-.48,-.48]]);function e(o,a){let{x:l,y:c,z:h}=t(Ot(o)),u=Yt(h,c,.5+.5*J(a)),f=.022*(1-l)+.191*Le(-l*l*28)+.065*(1-l);return Lt(u,f*L(a)+.085*(1-l)*J(a)+.09*l*l,Math.sign(o)*1.79*l)}let i=196,s=208,r=Fn(i,s,(o,a)=>{let l=o*2-1,c=a*Nt,h=e(l*(.56+.44*l*l),c);if(L(c)<0&&h.x>.05){let u=Ot(h.z),f=h.x,d=f-(.775-.009*J(u*31)-.018*(u/.143)**2),g=ae(0,1-(u/.151)**2);h.y+=.025*Le(-(d*d)/76e-5)*g,h.y+=.016*Le(-((f-.848)**2/59e-5+(u-.106)**2/87e-5));for(let x=0;x<5;x++){let m=(u-(.213-.008*x))/(.108-.009*x),p=f-(.592-.091*x-.018*m+.013*m*m);h.y+=.009*Le(-p*p/32e-5)*ae(0,1-m*m)}}return h});n.push(An(r,(o,a,l,c)=>{let h=L(Nt*Math.floor(c/(i+1))/s);return Of([.843,.867,.816],[.082,.17,.221],Pt(0,1,.68+h*3.1+Ot(l)*.11))}));for(let o of[-1,1])J1(n,.739,.147,o*.242,.08,.055,.052,j1);return n.push(An(Fn(54,9,(o,a)=>Lt(-.56-o*2.93,-.092+.11*L(5*o)+.14*o,(.009+.076*ln(1-o,6))*L(a*Nt)+.17*L(6*o)*o).add(Lt(0,(.009+.076*ln(1-o,6))*J(a*Nt),0))),K1)),Yn(n)}var ex=tx(),th=On(`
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
 `+Q1,`
float a=abs(p.z)/1.79;
float arg=t*1.19-2.7*a+p.x*.72+modelMatrix[3].x*.11;
p.y+=.758*a*a*sin(arg);
norm.z-=sign(p.z)*norm.y*.424*(2.*a*sin(arg)-2.7*a*a*cos(arg));
p.z+=smoothstep(.9,3.6,-p.x)*.24*cos(t*1.2+p.x);
float trail=max(0.,-p.x);
p.z+=spine.w*trail*trail*.15;
p.y+=spine.z*trail*trail*.13;
norm.x+=.30*trail*(spine.w*norm.z+spine.z*norm.y);
`,{},{spine:{value:new ge}});th.vertexShader=`uniform vec4 spine;
`+th.vertexShader;var nx="./assets/tip.png",ix="./assets/reef.png",sx="./assets/sharks.png",rx="./assets/mola.png",ox="./assets/oceanic.png",zf=[],ax=new Hr;function zn(n,t,e){let i;return zf.push(new Promise((s,r)=>{i=ax.load(n,o=>{Gt("loaded").value++,s(o)},void 0,r)})),i.flipY=!1,i.anisotropy=4,{tex:i,w:t,h:e}}var kf=zn(ix,1254,1254),ah=zn(nx,2172,724),Vf=zn(sx,1774,887),Hf=zn(rx,1536,1024),Gf=zn(ox,2172,724),lx="./assets/turtle.png",cx="./assets/chelonia.png",hx=zn(cx,1254,1254),ux=zn(lx,1254,1254),fx="./assets/blue.png",dx=zn(fx,2172,724),px="./assets/giants.png",mx="./assets/liv.png",Wf=zn(px,1774,887),gx=zn(mx,2172,724),xx="./assets/livhead.png",_x=zn(xx,1536,1024),vx=Promise.all(zf);function Xf(n,t,e,i,s,r,o,a,l,c){let h={white:[.65,.045,[[144,308],[148,304],[156,300],[166,297],[180,293],[196,290],[210,287],[217,287.5],[229,292],[241,297],[254,301]]],hammer:[.58,.03,[[133,760],[139,756],[154,753],[171,751],[184,752],[197,754],[213,759],[225,763]]],tip:[.59,.032,[[135,474],[151,474],[170,475],[192,476],[216,480],[235,483],[253,486],[273,491],[288,495]]],mega:[.58,.052,[[114,739],[120,738],[145,734],[169,732],[184,733],[201,737],[218,744],[234,748]]]}[a],[u,f,d]=h,[g,x]=d[0],[m,p]=d.at(-1),S=(s-m)/o,b=(r-p)/o,M=[S,b,u,f,(s-g)/o,(r-x)/o,{white:.031,tip:.021,hammer:.014,mega:.021}[a],a==="mega"?.012:0],T=a==="mega";function E(et){let z=0,H=1;for(let j=0;j<24;j++){let nt=(z+H)/2;e(nt).x<et?z=nt:H=nt}return(z+H)/2}let A=E(g),R=E(m),_=32,v=_+48,I=[];for(let et=0;et<=v+l;et++){let z=et<_?A*et/_:et<=v?Yt(A,R,((et-_)/(v-_))**1.65):Yt(R,1,(et-v)/l),{x:H,y:j,z:nt}=e(z),rt=nt,Mt=H-g;if(Mt<0)T?rt=Yt(nt,x+.52*Mt,Tt(-62,0,Mt)):rt+=(x-e(A).z)*ae(0,1+Mt/38)**2;else if(Mt<78){let xt=Mt/78;rt=Yt(x+hn(Mt)*(T?7.5:a==="tip"?5.75:4.75),nt,xt*xt*(3-2*xt))}let Jt=1;for(;Jt<d.length-1&&d[Jt][0]<H;)Jt++;let[P,Xt]=d[Jt-1],[Ct,yt]=d[Jt],mt=Yt(Xt,yt,Pt(0,1,(H-P)/(Ct-P))),se=et<=_?.5:Yt(Math.acos(Pt(-1,1,1-2*(mt-j)/ae(.01,rt-j)))/Nt,.25,Pt(0,1,(H-m)/120));I.push({u:z,x:H,top:j,base:nt,bottom:rt,seam:mt,cut:se})}function U(et,z,H){let{u:j,x:nt,top:rt,base:Mt,bottom:Jt,seam:P}=I[et],Xt=i(j,z),Ct=Yt(rt,Jt,.5-.5*J(z*Nt)),yt=Ot(Ct-P),mt=et<_?0:Pt(0,1,(m+4-nt)/12),xt=(T&&et<_?Tt(g-27,g,nt):mt)*ae(0,1-yt/(T?22:6)),Ft=T?Pt(0,1,(nt-232)/225)*Pt(0,1,(1100-nt)/470):0;if(Xt[1]=Ct+(Ct-681)*Ft*.165,T&&H<0){let Ee=.53*yt*Le(-yt/23);Xt[0]-=Ee*(1-Tt(g,g+54,nt))}return Xt[6]=nt,Xt[7]=De(Mt-1,Ct-H*xt*(T?13:4.5)),T&&Ct>708&&nt<211&&(Xt[6]+=(211-nt)*Tt(708,734,Ct)*.91),Xt[4]=mt*ae(0,1-yt/(T?4.7:3.4)),Xt}let k=et=>{t.at(-1).userData.jaw=et},V=I.length-1;for(let et of[1,-1]){let z=et>0?0:_;n(V-z,c,(H,j)=>{let nt=z+Math.round((V-z)*H),rt=I[nt].cut;return U(nt,et>0?(2*j-1)*rt:rt+(1-2*rt)*j,et)},!1),k(et)}let $=t.at(-1),q=[],tt=$.attributes.position;for(let et=0;et<tt.count;et++){let z=Math.floor(et/(V-_+1))/c,H=tt.getX(et),j=Pt(0,1,(M[4]-H)/.054),nt=L(xe*z);q.push(ln(ae(0,nt),1.25)*j*j*(3-2*j))}$.userData.throat=q;let X=t.at(-2).attributes.normal,ht=t.at(-1).attributes.normal;for(let et=v;et<=V;et++)for(let z of[0,1]){let H=et+z*c*(V+1),j=et-_+(1-z)*c*(V-_+1),nt=Lt().fromBufferAttribute(X,H).add(Lt().fromBufferAttribute(ht,j)).normalize();X.setXYZ(H,...nt),ht.setXYZ(j,...nt)}let ut=[],wt=0;for(let et=_;et<=v;et++){let[z,H,j]=U(et,I[et].cut,1),nt=ut.at(-1);nt&&(wt+=Math.hypot(z-nt.x,j-nt.z)),ut.push({x:z,y:H,z:j,distance:wt})}for(let et of[1,-1])n(v-_,T?48:32,(z,H)=>{let{x:j,y:nt,z:rt}=ut[Math.round(z*(v-_))],Mt=2*H-1,Jt=(1-Mt*Mt)*L(xe*z),P=T?1.85*L(55*z+4.4*Mt*Mt)*Jt:0;return[j,nt-et*(Ot(rt)*.15*Jt+P),rt*Mt,5,z,Mt,s,r]},!1),k(et);for(let et of[1,-1])for(let z of[-1,1])n(v-_,T?8:12,(H,j)=>{let nt=Math.round(H*(v-_)),{x:rt,y:Mt,z:Jt,distance:P}=ut[nt],Xt=ut[ae(nt-1,0)],Ct=ut[De(nt+1,v-_)],yt=T&&nt===0?0:Math.atan2(Ct.x-Xt.x,Ct.z-Xt.z);if(T){let xt=1-.55*H*H,Ft=7.6*xt*j,Ee=.45*J(.38*P+.3*et)+.15*L(.83*P),be=L(xe*j)*(1.65+Ee)*xt;return[rt+Ft*J(yt),Mt+et*(be+.74*j),z*(Jt-Ft*L(yt)),7,H,j,s,r]}let mt=(a==="white"?3.6:2.5)*(1-.57*H*H),se=mt*(.62+J(Nt*j));return[rt+se*J(yt),Mt+et*mt*(.14+.78*L(Nt*j)),z*(Jt-se*L(yt)),7,H,L(Nt*j),s,r]},!1),k(et);let Wt=Math.round((v-_)*.44),re=ut.slice();for(let et=v+1;et<=v+2;et++){let[z,H,j]=U(et,I[et].cut,1);re.push({x:z,y:H,z:j})}for(let et of[-1,1])n(Wt+2,24,(z,H)=>{let j=Math.round(z*(Wt+2)),nt=4*H*(1-H),rt=.11*(v-_)*ln(nt,.56)*ae(0,1-j/Wt),Mt=v-_-Wt+j+rt,Jt=De(re.length-2,Math.floor(Mt)),P=re[Jt],Xt=re[Jt+1],Ct=Yt(P.x,Xt.x,Mt-Jt),yt=Yt(P.y,Xt.y,Mt-Jt),mt=Yt(P.z,Xt.z,Mt-Jt),se=nt*(.035+.021*L(z*18-5*H)),xt=.012*ae(0,j-Wt);return[Ct,yt,et*mt*(1-se-xt),8,H,z,s,r]},!1),k(2);let he=T?9:a==="hammer"?13:11;for(let et of[-1,1])for(let z=-he;z<=he;z++){let H=(z+(et<0?.42:0))*.74/(he+.5),j=Ot(H)*wt,nt=1;for(;nt<ut.length-1&&ut[nt].distance<j;)nt++;let rt=ut[nt-1],Mt=ut[nt],Jt=(j-rt.distance)/(Mt.distance-rt.distance),P=Yt(rt.x,Mt.x,Jt),Xt=Yt(rt.z,Mt.z,Jt),Ct=Yt(rt.y,Mt.y,Jt),yt=Math.atan2(Mt.x-rt.x,Mt.z-rt.z),mt=H<0?-1:1,se=et>0?1:.76,xt=ln(1-.72*Ot(H),1.15),Ft=wt*(T?.4:.39)/he*se*xt*(1+.068*L(z*2.4+et)),Ee=T?et>0?2.55:2.1:a==="white"?2.6:1.85,be=Ft*Ee*(.94+.11*J(2*z+.4*et)),C=T?1.62:1.68;T&&(n(14,6,(y,O)=>{let Y=Nt*y,Q=1-.14*O,Z=J(Y)*Ft*.97*Q,Rt=Ft*(C+.69*L(Y)*Q),lt=Ft*(.88*O-.15-.185*J(2*Y)*O);return[P+Z*L(yt)+Rt*J(yt),Ct+et*lt,mt*(Xt+Z*J(yt)-Rt*L(yt)),9,O,J(Y),s,r]},!1),k(et)),n(T?22:10,T?14:10,(y,O)=>{let Y=Ft*ln(1-y,T?.73:.81)*J(Nt*O)*(T?1+.031*L(y*59)+.16*L(y*xe):1),Q=Ft*(C+.35*L(Nt*O)*(1-y*y)+.8*y*y);return[P+Y*L(yt)+Q*J(yt)+(T?y*y*Ft*(.25+.56*Ot(H)):0),Ct+et*(y*be-Ft*.27),mt*(Xt+Y*J(yt)-Q*L(yt)),6,y,T?J(Nt*O):L(Nt*O),s,r]},!1),k(et)}return M}function hl(n,t,e,i,s,r,o=0){let[a,l,c,h,u,f,d,g]=n,x=u-a,m=rt=>(rt=Pt(0,1,rt),rt*rt*(3-2*rt)),p=Pt(0,1,(t-a)/x),S=m((t-a)/(x*.34)),b=Pt(0,1,Ot(i)/h),M=1-b*b,T=m((t-a+.068)/.108),E=h*2*r*T,A=a-.061,R=t-A,_=R*L(E)+e*(J(E)-1),v=R*(J(E)-1)-e*L(E),I=1-m((e-f-.006)/.038),U=r*I*p,k=Pt(0,1,(t-u)/(.5-u)),V=d*.55*r*U*(1-.97*k),$=v+V,q=_+(h*.14*M-d*.35)*U,tt=c*r,X=t-a,ht=e-l,ut=g*r*(2.7-1.7*r),wt=(d*.22+h*.06)*r-ut,Wt=X*(J(tt)-1)+ht*L(tt),re=Yt(v,Wt+wt*p,S),he=Yt(_,-X*L(tt)+ht*(J(tt)-1)+h*.09*b*b*r,S),et=a-.185,z=Pt(0,1,(t-et)/(u-et)),H=z*z*(1.84-.84*z),j=z*(wt+x*(J(tt)-1))*.62,nt=-H*(x*L(tt)+h*.036*r);return[Yt(Yt($,re,s),j,o),Yt(Yt(q,he,s),nt,o),i*r*(.04*p+.105*z*o)]}function qf(n,t){for(let i of n){let s=i.userData.jaw||0,{position:r,tint:o,normal:a}=i.attributes,l=new Float32Array(r.count*3),c=l.slice();if(s)for(let u=0;u<r.count;u++){let f=s===2?o.getY(u):s<0?1:0,d=r.getX(u),g=r.getY(u),x=r.getZ(u);if(d<t[0]-.19)continue;let m=i.userData.throat?.[u]||0,p=hl(t,d,g,x,f,1,m),S=hl(t,d,g,x,f,.5,m);l.set(p,u*3);for(let b=0;b<3;b++)c[u*3+b]=4*S[b]-2*p[b]}i.setAttribute("jawTravel",new Fe(l,3)),i.setAttribute("jawArc",new Fe(c,3));let h=a.clone();if(s){let u=r.clone();for(let f=0;f<l.length;f++)u.array[f]+=l[f];i.setAttribute("position",u),i.setAttribute("normal",h),i.computeVertexNormals(),i.setAttribute("position",r),i.setAttribute("normal",a);for(let f=0;f<r.count;f++)r.getX(f)<t[0]-.18&&h.copyAt(f,a,f)}i.setAttribute("jawNormal",h)}let e=Yn(n);return e.userData.jaw=t,e}var Yf=`
 p+=(jawTravel+jawArc*(1.-attack.x))*attack.x;
 norm=normalize(mix(norm,jawNormal,attack.x)+vec3(0.,.00001,0.));
`,yx=`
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
`;function Zf(n){return n.uniforms.attack={value:Lt()},n.vertexShader=`attribute vec3 jawTravel,jawArc,jawNormal; uniform vec3 attack;
`+n.vertexShader,n.fragmentShader=`uniform vec3 attack;
`+n.fragmentShader,n}var $c=new Map;function Mx(n,t){let e=n.tex.uuid+t;if($c.has(e))return $c.get(e);let i=["whale","blue"].includes(t),s={shark:2.42,reef:7.3,mola:1.78,puff:11.7,blue:.66,whale:.89,oar:2.74}[t],r={shark:.104,reef:.154,mola:.016,puff:.032,blue:.071,whale:.099,oar:.086}[t],a=On(`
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
   float joint=${n===ah?".23":"(U.y<.5?.278:.222)"};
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
 ${t==="shark"?yx:""}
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
 ${Yf}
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
 `,{alphaToCoverage:!0},{pattern:{value:n.tex}},"uniform sampler2D pattern;");return t==="shark"&&(Zf(a),a.uniforms.spine={value:new ge},a.vertexShader=`uniform vec4 spine;
`+a.vertexShader),$c.set(e,a),a}function vi(n,t,e,i,s=[],r=[],o){let[a,l,c]=e,h=[],u=t==="reef"||t==="puff";function f(p,S,b){let M=[],T=[],E=Fn(p,S,(A,R)=>{let[_,v,I=0,U=0,k=0,V=0,$=_,q=v]=b(A,R);return M.push($/n.w,q/n.h),T.push(U,k,V),Lt((a-_)/c,(l-v)/c,I/c)});E.setAttribute("uv",new Qt(M,2)),E.setAttribute("tint",new Qt(T,3)),h.push(E)}let d=We(i),g=We(i.map(p=>[p[3],0])),x=(p,S)=>{let{x:b,y:M,z:T}=d(p),E=g(p).x,A=Yt(M,T,.5-.5*J(S*Nt)),R=E*L(S*Nt);return[b,A,R,0,0,["shark","blue","whale"].includes(t)?-J(S*Nt):0]},m;t==="shark"?m=Xf(f,h,d,x,a,l,c,n===ah?"tip":l>500?"hammer":"white",168,36):f(u?33:104,u?18:44,x);for(let[p,S,b=0]of s){let M=We(p),T=We(S);f(u?9:42,u?8:22,(E,A)=>{let R=M(E).lerp(T(E),.5-.5*J(Nt*A));return[R.x,R.y,R.z+c*(u?.006:.011)*L(Nt*A)*ln(1-E,.58),1,0,b*E*E]})}for(let[p,S,b,M]of r)for(let T of[-1,1]){let E=We(p),A=We(S);f(u?8:23,u?8:14,(_,v)=>{let I=.5-.5*J(Nt*v),U=E(_).lerp(A(_),I),k=L(Nt*v)*c*(u?.005:.009)*hn(1-_),V=T*(U.z+b*_+k);return[U.x,U.y,V,2,T*_,t==="shark"?-L(Nt*v):0]});let R=h.at(-1).attributes.position;for(let _=0;_<R.count;_++){let v=_%((u?8:23)+1)/(u?8:23),I=L(Nt*Math.floor(_/(u?9:24))/(u?8:14));t==="shark"&&R.setY(_,R.getY(_)+.011*I*hn(1-v)),R.setY(_,R.getY(_)*(1-v*(1-M))+L(v*xe)*.009-(t==="shark"?.078:0)*v)}h.at(-1).computeVertexNormals()}if(o){let p=h.length;if(o(f),m)for(let S of h.slice(p))S.userData.jaw=1}return[m?qf(h,m):Yn(h),Mx(n,t)]}var Mn=vi(ah,"shark",[1085,400,2150],[[14,408,413,1],[41,389,438,49],[180,341,494,97],[436,269,529,137],[680,234,540,149],[840,227,543,152],[1120,261,513,112],[1430,309,469,68],[1708,359,446,41],[1810,357,448,18],[1901,402,410,1]],[[[[698,253],[785,188],[906,56],[978,15]],[[1056,262],[985,169],[981,56],[978,15]]],[[[1430,327],[1510,292],[1579,252]],[[1620,353],[1584,311],[1579,252]]],[[[1454,458],[1556,526]],[[1620,448],[1556,526]]],[[[1674,386],[1869,273],[2144,121]],[[1891,447],[2012,298],[2144,121]]],[[[1696,427],[1843,570],[1970,652]],[[1894,409],[1901,492],[1970,652]]]],[[[[522,491,111],[642,615,116],[787,703,111]],[[753,518,75],[769,617,100],[787,703,111]],425,.48],[[[1156,494,57],[1301,555,54]],[[1327,477,45],[1301,555,54]],104,.76]]),Bn=vi(Vf,"shark",[887,242,1730],[[26,246,254,1],[55,232,272,54],[147,198,309,91],[273,162,355,126],[458,122,370,143],[657,111,375,138],[835,121,369,133],[1090,173,339,92],[1272,205,296,48],[1425,218,269,29],[1530,207,287,15],[1586,245,249,1]],[[[[646,139],[738,75],[802,22],[842,6]],[[908,155],[857,92],[846,45],[842,6]]],[[[1234,213],[1319,181]],[[1337,218],[1319,181]]],[[[1234,290],[1289,310]],[[1320,285],[1289,310]]],[[[1405,240],[1518,154],[1647,76],[1738,34]],[[1586,273],[1610,183],[1671,100],[1738,34]]],[[[1425,250],[1516,334],[1651,429]],[[1584,227],[1602,338],[1651,429]]]],[[[[502,316,112],[600,391,118],[701,428,134]],[[684,323,91],[681,381,124],[701,428,134]],337,.55],[[[1042,330,42],[1144,366,40]],[[1165,302,47],[1144,366,40]],102,.65]]),$n=vi(Vf,"shark",[883,724,1745],[[34,719,725,1],[89,697,747,41],[206,688,782,62],[337,654,808,83],[534,620,813,97],[741,636,811,83],[900,661,781,57],[1091,670,769,44],[1257,690,740,27],[1345,699,730,8],[1358,710,718,1]],[[[[486,652],[595,565],[699,463],[775,435]],[[785,649],[721,567],[747,486],[775,435]]],[[[1077,682],[1170,630]],[[1199,692],[1170,630]]],[[[1079,764],[1146,796]],[[1180,751],[1146,796]]],[[[1224,713],[1398,615],[1612,525],[1754,475]],[[1354,740],[1487,644],[1630,538],[1754,475]]],[[[1241,725],[1312,794],[1385,847]],[[1365,691],[1363,787],[1385,847]]]],[[[[412,777,69],[493,841,72],[565,870,76]],[[557,791,48],[547,833,55],[565,870,76]],303,.61],[[[855,768,38],[991,821,34]],[[1012,757,30],[991,821,34]],104,.65]],n=>{for(let t of[-1,1])n(44,32,(e,i)=>{let s=i*Nt,r=1-.095*L(xe*e)-.97*ln(e,35),o=84+18*L(xe*(e+.3))-17*e;return[108+24*e+J(s)*o*r,721-31*e*e+L(s)*31*r,t*245*e,0,0,3+L(s),213+J(s)*27,721+L(s)*36]}),n(32,22,(e,i)=>{let s=L(i*xe),r=14*J(e*Nt)*s,o=14*L(e*Nt)*s;return[133+r,691+o,t*(235+15*J(i*xe))]})}),lh=vi(Hf,"mola",[381,511,711],[[31,475,521,2],[64,431,577,52],[136,375,656,84],[250,313,721,106],[404,278,751,110],[539,298,721,71],[615,321,706,33],[686,394,655,14],[706,470,554,2]],[[[[380,303],[457,234],[516,115],[584,25]],[[586,327],[592,237],[597,94],[584,25]],1],[[[369,727],[417,789],[461,932],[512,998]],[[573,690],[561,846],[537,961],[512,998]],-1],[[[582,349],[668,360],[705,409],[733,464],[734,537]],[[571,681],[647,694],[686,651],[723,595],[734,537]]]],[[[[279,534,94],[344,460,101]],[[315,545,92],[364,520,105],[344,460,101]],64,1]]),ch=vi(Hf,"puff",[1156,535,720],[[801,534,554,1],[829,506,579,52],[899,458,610,97],[1048,421,653,124],[1173,435,630,103],[1306,494,583,48],[1387,509,572,16],[1416,527,551,2]],[[[[1360,514],[1456,460],[1483,454],[1515,538]],[[1366,568],[1463,626],[1482,632],[1515,538]]],[[[1205,472],[1289,384]],[[1315,490],[1316,418],[1289,384]]],[[[1201,612],[1289,672]],[[1304,578],[1310,637],[1289,672]]]],[[[[1026,524,111],[1088,483,112],[1111,535,114]],[[1026,572,110],[1088,589,117],[1111,535,114]],62,1]]),Sl=vi(Gf,"whale",[1081,197,2160],[[8,170,186,5],[60,134,237,91],[214,105,259,156],[515,65,352,190],[754,44,375,180],[987,35,358,164],[1281,53,316,118],[1651,120,256,70],[1897,182,233,39],[2016,198,215,5]],[[[[1275,69],[1419,5]],[[1460,86],[1411,38],[1419,5]]]],[[[[609,211,150],[745,356,184],[914,448,186],[1111,501,178]],[[753,231,142],[872,296,166],[1006,421,179],[1111,501,178]],481,.69]],n=>{for(let t of[-1,1])n(32,14,(e,i)=>{let s=Nt*i,r=(1-J(s))*.5,o=1891+171*e+94*e*e+199*r*(1-e*e),a=206-11*e+13*(1-e)*L(s);return[o,a,t*413*e,0,0,0,De(2132,o),207+t*(8+102*e)]})}),hh=vi(Gf,"oar",[1090,622,2160],[[20,635,645,2],[67,596,662,36],[168,582,675,39],[384,591,677,35],[958,606,659,27],[1488,622,650,20],[1940,638,645,4],[2130,638,640,1]],[[[[45,597],[201,551],[942,581],[1506,604],[2121,637]],[[51,611],[209,607],[941,615],[1506,632],[2121,641]]],[[[46,590],[144,491],[326,472],[501,518]],[[95,594],[157,529],[321,492],[501,518]]]]),ul=[];function fr(n,t,e,i,s,r=[]){ul.push(vi(kf,"reef",[n,t,604],e,[i,...s],r))}fr(323,233,[[27,259,274,1],[67,200,313,37],[153,137,351,59],[268,104,363,65],[373,129,334,51],[465,207,262,20],[503,218,242,4]],[[[451,231],[553,196],[613,166],[612,230]],[[452,240],[547,264],[611,299],[612,230]]],[[[[119,166],[202,85],[312,74],[438,122],[496,185]],[[148,165],[208,126],[312,126],[442,165],[496,185]]],[[[245,342],[372,380],[501,268]],[[252,349],[378,319],[501,268]]]],[[[[174,276,59],[246,210,58]],[[194,290,58],[233,282,63],[246,210,58]],32,1]]);fr(938,237,[[644,279,286,2],[718,274,291,14],[758,244,304,29],[822,148,333,55],[917,84,351,66],[1011,72,362,57],[1086,177,317,27],[1114,229,264,9]],[[[1100,231],[1210,167],[1229,244]],[[1102,263],[1193,325],[1229,244]]],[[[[831,158],[931,51],[1112,70],[1123,215]],[[858,180],[968,117],[1052,118],[1123,215]]],[[[850,328],[1014,384],[1130,380],[1121,275]],[[863,303],[1031,311],[1107,302],[1121,275]]]]);fr(319,619,[[20,636,659,2],[54,602,678,34],[131,558,700,56],[247,528,711,67],[359,538,690,57],[458,591,650,23],[509,603,648,11]],[[[476,605],[557,572],[612,531],[589,629]],[[475,639],[549,672],[615,716],[589,629]]],[[[[145,575],[249,490],[409,514],[474,578]],[[164,567],[274,539],[394,559],[474,578]]],[[[341,680],[467,714]],[[444,647],[467,714]]],[[[206,700],[282,759]],[[256,699],[282,759]]]]);fr(936,615,[[635,632,651,2],[700,566,691,47],[801,524,707,58],[905,509,714,55],[1004,559,659,36],[1089,601,619,12],[1121,605,616,5]],[[[1072,605],[1157,560],[1234,496]],[[1102,618],[1165,594],[1234,496]]],[[[[1085,606],[1156,636],[1236,741]],[[1091,619],[1158,681],[1236,741]]],[[[862,524],[969,452]],[[1043,580],[958,490],[969,452]]],[[[876,685],[993,762]],[[1065,629],[976,711],[993,762]]]]);fr(318,1010,[[21,1043,1064,2],[81,968,1110,38],[152,912,1141,61],[266,863,1159,75],[400,872,1118,55],[468,982,1052,16],[503,995,1040,9]],[[[458,992],[589,944],[617,1026]],[[465,1044],[593,1099],[617,1026]]],[[[[146,938],[274,839],[470,841],[532,878]],[[231,945],[388,938],[478,965],[532,878]]],[[[264,1120],[412,1190],[521,1151]],[[374,1086],[465,1064],[521,1151]]]]);fr(949,1020,[[655,1065,1081,3],[706,1018,1105,36],[825,886,1160,57],[945,853,1172,68],[1060,888,1129,47],[1126,997,1054,13]],[[[1112,1008],[1211,939],[1235,1019]],[[1115,1046],[1210,1110],[1235,1019]]],[[[[758,934],[891,821],[1062,855],[1130,988]],[[831,947],[979,894],[1091,972],[1130,988]]],[[[921,1144],[1082,1189],[1140,1104]],[[1003,1108],[1101,1025],[1140,1104]]]]);var uh=vi(dx,"blue",[1086,341,2172],[[5,298,310,6],[23,281,328,62],[92,263,373,112],[231,242,425,133],[441,222,469,147],[660,222,487,148],[877,223,490,137],[1120,224,477,126],[1358,225,445,100],[1534,228,406,72],[1678,238,381,46],[1842,278,366,28],[1950,320,354,15],[2010,332,348,3]],[[[[1532,232],[1580,220],[1627,207],[1652,206]],[[1677,241],[1640,227],[1642,214],[1652,206]]]],[[[[661,364,124],[735,426,136],[844,491,119],[960,519,101],[1010,528,88]],[[743,376,115],[827,427,113],[902,476,110],[958,509,96],[1010,528,88]],216,.89]],n=>{for(let t of[-1,1])n(48,20,(e,i)=>{let s=Nt*i,r=(1-J(s))*.5,o=1882+39*e+242*e*e,a=2057+80*hn(e)-51*e+77*e*e;return[Yt(o,a,r),337-21*e*e+16*(1-e)*L(s),t*311*e,3,0,J(s),1086+t*402*e,292+L(s)*32]})}),Tt=(n,t,e)=>{let i=Pt(0,1,(e-n)/(t-n));return i*i*(3-2*i)},te=n=>Le(-n*n);function fh(n,t,e,i,s,r,o,a){let l=[],c=We(r),h=We(r.map(p=>[p[3],0]));function u(p,S,b,M=!0){let T=[],E=[],A=Fn(p,S,(R,_)=>{let[v,I,U,k=0,V=0,$=0,q=v,tt=I]=b(R,_);return T.push(q/t.w,tt/t.h),E.push(k,V,$),Lt((e-v)/s,(i-I)/s,U/s)});if(M){let R=A.attributes.normal;for(let _=0;_<=p;_++){let v=_+(p+1)*S,I=Lt().fromBufferAttribute(R,_).add(Lt().fromBufferAttribute(R,v)).normalize();R.setXYZ(_,...I),R.setXYZ(v,...I)}}A.setAttribute("uv",new Qt(T,2)),A.setAttribute("tint",new Qt(E,3)),l.push(A)}let f=(p,S)=>{let{x:b,y:M,z:T}=c(p),E=h(p).x,A=J(Nt*S),R=L(Nt*S),_=Yt(M,T,.5-.5*A);return o(b,_,E,A,R,p)},d;n==="mega"?d=Xf(u,l,c,f,e,i,s,"mega",286,64):u(286,128,f);function g(p,S,b={}){let M=We(S),T=We(S.map(E=>[E[3],E[4]||0]));for(let E of p===1?[1]:[-1,1])u(50,24,(A,R)=>{let _=J(Nt*R),v=L(Nt*R),{x:I,y:U,z:k}=M(A),{x:V,y:$}=T(A),q=Yt(I,U,.5-.5*_),tt=V*v*(1+.29*_),X=p===1?k:k+tt,ht=p===1?tt:E*($-.24*tt);return p!==1&&(X+=A*(b.twist||0)*_*(U-I)/150),[q,X,ht,p,E*A,v,q,k]})}function x(p,S,b){for(let M of[-1,1])u(58,28,(T,E)=>{let A=J(Nt*E),R=L(Nt*E),_=p+b*(.22*T+.77*T*T-.052*L(T*xe)),v=p+b*(.635+.32*hn(T)+.035*T*T-.097*L(T*xe)),I=v-_,U=Yt(_,v,.5-.5*A),k=S+b*(.032*L(xe*T)-.119*T*T)+R*I*(.104+.043*A)+I*.036*A;return[U,k,M*T*b,3,M*T,R,e+b*T,i+.21*b*R]})}a(u,g,x,c,h,l);let m=Tx(n,t,e,i,s);return d?[qf(l,d),Zf(m)]:[Yn(l),m]}function dh(n,t,e,i,s,r){let o=(n-e)/s,a=(t-i)/s-o*r,l=Math.hypot(o,a*1.23);return s*(.3*te(l*.99)+.17*te((l-1.16)*3.45)-.26*te(l*.56)+.1*te((a+1.7)*2.75)*te(o*.49))}var bx=`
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
`,_i=24,fl=.25,ph=(fl+.5)/_i,Sx=`
 uniform vec3 backPoint[${_i+1}];
 uniform vec3 backAxis[${_i+1}];
 uniform vec2 finTrim;
`,wx=`
 ${Yf}
 float span=abs(B.y);
 float station=p.x;
 if(B.x>1.5 && B.x<2.5 && p.x>-.17){
   // The paired fins trim the turn from their roots at the shoulder.
   float trim=span*span*(.016*sin(t*.83-span)+.041*sign(B.y)*finTrim.y);
   p.y+=trim;
   p.x-=span*span*(.008*finTrim.x+.005*cos(t*1.57-.5*span));
   norm.z-=sign(B.y)*trim*6.*norm.y;
   station=mix(p.x,max(.18,p.x),smoothstep(.08,.75,span));
 }
 if(station<${fl}){
   float index=clamp((${fl}-station)/${ph},0.,${_i}.);
   int i=min(${_i-1},int(index));
   float f=index-float(i);
   vec3 centre=mix(backPoint[i],backPoint[i+1],f);
   vec3 forward=normalize(mix(backAxis[i],backAxis[i+1],f));
   vec3 side=normalize(cross(forward,vec3(0.,1.,0.)));
   mat3 frame=mat3(forward,cross(side,forward),side);
   p=centre+frame*vec3(p.x-station,p.y,p.z);
   norm=frame*norm;
 }
`;function Tx(n,t,e,i,s){let r=n==="mega",o=n==="orca",a=n==="liv"?`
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
 `,l=On(`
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
 ${r?bx:""}
 `,r?wx:`
 float u=.5-p.x;
 float phase=t*${o?"1.65":".92"}+.54*sin(t*.53)+${o?"1.3":".7"};
 float strength=${o?".102":".078"}*(.74+.26*cos(.47*t));
 float trailing=max(0.,u-.22);
 float arg=phase-u*5.5;
 float sway=strength*trailing*trailing*sin(arg);
 float slope=strength*trailing*(2.*sin(arg)-5.5*trailing*cos(arg));
 float span=abs(B.y);
 if(B.x>1.5&&B.x<2.5){
   float roll=.68*sin(.67*phase+sign(B.y)*.46)+.32*sin(phase-1.3*span);
   p.y+=span*span*roll*.027;
   p.x+=.009*span*span*cos(phase-.4);
   norm.z-=sign(B.y)*span*roll*.22*norm.y;
 }
 p.y+=sway;p.x+=.14*trailing*slope*slope;norm.x+=norm.y*slope;
 if(B.x>2.5)p.y+=.016*span*span*sin(arg-.8);
 p.z+=.009*trailing*sin(.54*phase-4.*u);
 `,{},{pattern:{value:t.tex},portrait:{value:_x.tex}},"uniform sampler2D pattern,portrait;");return r&&(l.vertexShader=Sx+l.vertexShader,l.uniforms.backPoint={value:Array.from({length:_i+1},(c,h)=>Lt(fl-ph*h,0,0))},l.uniforms.backAxis={value:Array.from({length:_i+1},()=>Lt(1,0,0))},l.uniforms.finTrim={value:sh(0,0)}),l}var wl=fh("orca",Wf,901,309,1690,[[56,324,324,0],[60,309,340,26],[72,288,359,48],[98,265,376,69],[152,241,395,91],[209,228,409,105],[297,211,422,120],[395,198,432,128],[556,188,435,134],[734,183,432,128],[845,185,427,116],[981,198,423,104],[1136,218,405,82],[1260,242,387,66],[1389,265,370,48],[1491,296,355,32],[1578,320,346,20],[1630,333,333,0]],(n,t,e,i,s)=>{let r=t-343+6*te((n-158)/56),o=te(r/3.8)*Tt(222,170,n),a=dh(n,t,216,320,9,0)+3.5*te((n-143)/61)*te((t-303)/16);return[n+3*o,t,(e+a-4.5*o)*s,0,i,o]},(n,t,e)=>{t(1,[[650,973,211,49],[748,904,168,33],[790,883,103,25],[838,879,42,13],[863,882,17,5],[880,880,11,0]]),t(2,[[296,445,355,37,73],[327,411,370,36,119],[348,476,396,28,167],[385,522,422,23,211],[435,547,449,16,243],[494,546,467,10,257],[526,526,473,0,261]],{twist:-9}),e(1484,333,267)}),un=fh("mega",Wf,887,681,1725,[[27,674,674,0],[33,665,689,26],[45,658,700,44],[56,651,711,52],[74,645,726,63],[99,637,741,86],[145,625,797,104],[197,615,804,123],[265,603,812,145],[356,587,818,157],[425,579,821,164],[505,569,823,167],[611,562,824,166],[771,558,816,148],[915,576,800,118],[1078,597,775,92],[1193,616,747,70],[1305,621,724,54],[1402,636,707,40],[1480,640,703,31],[1577,658,688,18],[1620,672,672,0]],(n,t,e,i,s)=>{let r=dh(n,t,137,668,11,-.1)+6*te((n-132)/30)*te((t-654)/6)-4*te((n-78)/5)*te((t-689)/7),o=0;for(let l of[386,416,445,472,498]){let c=n-l+.0021*(t-687)**2,h=Tt(608,643,t)*Tt(789,752,t);r+=h*(6.4*te((c+9)/8)-10.2*te(c/4.8)),o+=h*te(c/4)}let a=(e+r)*s;return[n,t,a,0,0,o,n,t]},(n,t,e,i,s,r)=>{t(1,[[640,964,591,51],[727,899,540,30],[801,885,477,17],[854,881,452,8],[874,874,450,0]]),t(1,[[1230,1362,643,19],[1292,1332,608,10],[1325,1325,599,0]]),t(1,[[1311,1383,712,13],[1355,1379,735,6],[1377,1377,737,0]]),t(1,[[1450,1643,676,31],[1524,1655,619,23],[1620,1697,535,15],[1703,1735,483,7],[1745,1745,472,0]]),t(1,[[1450,1643,676,31],[1531,1665,740,22],[1610,1701,811,15],[1691,1734,858,6],[1734,1734,870,0]]),t(2,[[486,679,744,44,74],[508,648,760,34,134],[578,731,786,27,240],[671,790,827,19,326],[777,843,856,8,406],[862,862,870,0,447]],{twist:-10}),t(2,[[1095,1190,745,21,31],[1153,1209,769,14,81],[1220,1220,793,0,139]])}),Tl=fh("liv",gx,1085,337,2150,[[10,291,291,0],[12,252,341,34],[20,219,390,66],[34,195,422,92],[52,182,460,115],[78,169,501,138],[115,163,523,153],[190,156,539,170],[290,148,555,183],[410,143,566,195],[514,135,572,206],[639,129,573,212],[755,130,572,208],[909,138,567,189],[1072,149,551,166],[1205,154,522,140],[1310,165,488,121],[1434,186,459,108],[1500,201,445,98],[1560,204,425,90],[1610,221,408,82],[1711,248,391,68],[1820,280,359,49],[1915,305,350,31],[1965,319,341,13],[1991,331,331,0]],(n,t,e,i,s)=>{let r=107+(692-20*te((n-382)/103)+35*Tt(402,516,n))/2.1,o=t-r,a=Tt(525,373,n),l=a*(14*te(o/6)+4*te(o/17)+10*Tt(-1,12,o)),c=dh(n,t,496,360,11,-.085)+8*te((t-333)/19)*te((n-486)/71),h=n+22*L(t/52);c-=Tt(410,560,n)*Tt(795,651,n)*(3*te((h-592)/7)+4*te((h-623)/8)+2.7*te((h-650)/10));let u=ln(Ot(s),.72+.31*Tt(520,1080,n))*(e+c-l);return[n+l*Tt(163,26,n),t,Math.sign(s)*u,0,i,a*te(o/3.6),n+Tt(158,26,n)*(62+22*te((t-460)/61)+.32*Ot(u)),t]},(n,t,e,i,s)=>{for(let r of[-1,1])for(let[o,a,l,c]of[[111,8,6.1,1],[144,6,3.2,-1],[191,7,2.6,1],[227,9.1,6.8,1],[282,8.4,6.1,-1],[342,5.4,3.1,-1]]){let h=0,u=.48;for(let m=0;m<16;m++){let p=(h+u)/2;i(p).x<o?h=p:u=p}let{y:f,z:d}=i(u),g=s(u).x,x=107+(692-20*te((o-382)/103))/2.1;n(14,16,(m,p)=>{let S=x+c*Yt(-14,l,m),b=1-2*(S-f)/(d-f),M=a*ln(1-m*m,.55),T=ln(1-b*b,.36)*(g-25+7.7*L(xe*m*.86))+.64*M*L(p*Nt);return[o+M*J(p*Nt)+2*m*m,S,r*T,4,m,J(p*Nt),o,S]})}t(1,[[1100,1441,202,64],[1192,1373,155,45],[1253,1346,119,25],[1305,1336,96,12],[1323,1323,93,0]]),t(2,[[670,845,425,51,131],[698,824,447,46,190],[729,881,484,36,247],[785,935,538,26,307],[846,956,587,17,354],[907,953,623,9,381],[940,940,632,0,387]],{twist:-12}),e(1850,330,314)}),no=[],ll={},dr=[null];function $f(n,t,e,i,s,r,o){let a=t(e+.35).sub(t(e-.35)).multiplyScalar(1.4285714285714286),l=Pt(.62,3.2,s*.46/ae(.3,a.length())),c=t(e+l).sub(i).normalize(),h=i.clone().sub(t(e-l)).normalize(),u=c.clone().add(h).normalize().lerp(a.normalize(),.46).normalize(),f=h.z*c.x-h.x*c.z,d=.316*Math.tanh(f*1.43)+.018*L(e*.45+s),g=Math.asin(Pt(-1,1,u.y))*.91;if(n.rotation.set(r+d,Math.atan2(-u.z,u.x),g,"YZX"),!o)return;let x=n.quaternion.clone().invert();c.applyQuaternion(x),h.applyQuaternion(x),o.set(.13*Math.tanh(c.y*4),.18*Math.tanh(c.z*4),-.23*Math.tanh(h.y*4),-.34*Math.tanh(h.z*4))}function Jf(n,t,e,i,s=0){let r=e-n.poseTime;if(n.heading||(n.heading=t.quaternion.clone(),n.lastPos=t.position.clone()),r>=0&&r<=.14){let o=n.heading.angleTo(t.quaternion),a=De(1-Le(-r*i*2.5),i*r/ae(o,1e-5));if(t.quaternion.copy(n.heading.slerp(t.quaternion,a)),s>0){t.position.lerp(n.lastPos,s*Le(-r*15));let l=t.position.distanceTo(n.lastPos),c=r*(n.chase?7.5:3.15);l>c&&t.position.lerp(n.lastPos,s*(1-c/l))}}n.poseTime=e,n.heading.copy(t.quaternion),n.lastPos.copy(t.position)}function Kf(n,t,e,i,s){let{route:r,length:o,tilt:a,hunt:l}=t,c=l?(e-l.hit)/l.tempo:-5,h=r(e+1.65),u=r(e-1.65);l&&c<-3.25&&h.lerp(t.basePath(e+1.65),1-Tt(-4.65,-3.25,c)),l&&c>12.6&&u.lerp(t.basePath(e-1.65),Tt(12.6,14,c)),h.sub(i).normalize(),u.sub(i).negate().normalize();let f=u.clone().lerp(h,.5).normalize(),d=u.z*h.x-u.x*h.z,g=-.31*Math.tanh(1.52*d),x=e*1.57+.46*L(.37*e)+.18*L(.83*e)+Nt*Tt(-1.65,1.1,c),m=Math.atan2(-f.z,f.x)+.43*d+.035*L(x),p=Pt(-.195,.195,.78*f.y+.12*h.y)+.012*L(.75*e);n.rotation.set(a+g+.024*L(x-.8),m,p,"YZX");let S=Lt(1,0,0).applyQuaternion(n.quaternion);if(n.position.copy(i).addScaledVector(f.sub(S),.19*o),!s)return;let b=t.basePath(e).sub(t.basePath(e-5.6)).normalize();b.applyQuaternion(n.quaternion.clone().invert());let M=.97*Math.tanh(Math.atan2(b.z,b.x)*1.2),T=.19*Math.tanh(b.y*4.1),E=n.userData.attack.y,A=.81+.16*J(.53*e-.4)+.09*L(.31*e)+.33*E,R=s.backPoint.value,_=s.backAxis.value;s.finTrim.value.set(E,g);for(let v=1;v<=_i;v++){let I=v/_i,U=(.1*I+.49*I*I)*A*L(x-5.4*I),k=M*I+U,V=T*I+.018*I*L(x-3.2*I);_[v].set(J(k)*J(V),L(V),L(k)*J(V)),R[v].addVectors(_[v-1],_[v]).setLength(-ph).add(R[v-1])}}function Me(n,t,e,i=0,s=""){let r=Ki(...n),o=r.geometry;o.boundingBox||o.computeBoundingBox();let a=o.boundingBox.getSize(Lt()),l=n===di||o.userData.naturalScale?t:t/a.x;r.scale.setScalar(l);let c=n===Bn||n===$n||n===Mn;(c||n===di)&&(r.userData.spine=new ge);let h=e,u={o:r,model:n,length:l*(n===di?a.z:a.x),basePath:h,tilt:i,jaw:o.userData.jaw};u.jaw&&(r.userData.attack=Lt(),e=f=>u.hunt?Bx(u.hunt,f):h(f)),u.route=e,r.userData.pickId=dr.push(u)-1,s&&(ll[s]=e),no.push(f=>{let d=e(f);if(u.jaw&&Ox(u,f),r.visible=d.distanceToSquared(ie.position)<(t>=6?44:28)**2,!r.visible)return;if(n===un){Kf(r,u,f,d,r.material.uniforms);return}if(r.position.copy(d),c||n===di){$f(r,e,f,d,u.length,i,r.userData.spine);return}let g=t<1?.15:.045,x=e(f+g).sub(e(f-g)).normalize(),m=.067*L(.72*f+t*27);if(n===wl||n===Tl){let p=e(f+1.6).sub(d).normalize();m=Pt(-.24,.24,(x.z*p.x-x.x*p.z)*1.42)+.029*L(.45*f+t)}r.rotation.set(i+m,Math.atan2(-x.z,x.x),Math.asin(Pt(-1,1,x.y)),"YZX"),t<1&&Jf(u,r,f,3.55)})}var di=[ex,th];function El(n,t,e,i,s,r,o,a=.24){return l=>_e(n+s*J(o+l*r),t+i*L(o+l*r),e+a*L(2*o+l*r*2.7)+.062*L(l*.78+o))}var Ex=Math.random()*Nt;function En(n,t,e,i,s,r=!1){return o=>{let a=r?.08*o+.16*L(.037*o)+.056*L(.103*o):e*o+.24*L(.061*o+s),l=Tt(0,19,o)*L(.052*o+Ex+s),c=i+a+(r?.037:.13)*L(.123*o+s)+(r?.028:.27)*l,h=r?c+.51*J(c):c,u=-L(h),f=J(h),d=n+t*f+.79*L(.054*o+s)+.29*L(.11*o+s*.73)+.66*l,x=(5.56+.53*L(.109*o+2.3*s)+.23*J(.041*o+s))*u*(1.36-.38*u*u),m=Tt(.42,.92,Ot(u)),p=L(4.65*h+.41*L(2*h+s)+s);x+=m*(r?.76:.88)*p;let S=Ot(ct*Math.atan2(L((d-4)/ct),J((d-4)/ct))),b=Tt(20,11,S);x*=1-.105*b*Tt(0,2,-x);let M=u*u*(1.55-.55*u*u),T=5.49+.18*J(o*.16+s),E=.32*L(.118*o+s)+.19*J(.069*o+2*s),A=x<0?(r?2.19:2.91)+E+.18*l:4.39+.68*E,R=Yt(T,A,M);return x<0&&(R+=M*Tt(10,20,S)*Tt(32,20,S)*1.29),R+=m*.23*L(3.1*h+s),_e(d,x,R)}}var Al=[En(-4.63,10.84,0,-.202,0,!0),En(75.43,11.46,0,-.202+Nt/3,2.97,!0),En(115.8,11.19,0,-.202+2*Nt/3,5.36,!0)];Me(Bn,4.64,Al[0],-.025,"white");Me(di,1.04,En(15.2,9.8,.085,3.42,2),.06,"ray");Me($n,4.14,En(36,9.46,.094,2.42,4.2),.04,"hammer");Me(Mn,1.7,En(133,8.62,-.117,1.83,2.74),-.04,"tip");Me(di,.82,En(103,7.41,.096,3.6,5),.02);Me(lh,1.65,El(31,-6.22,2.96,1.26,6.32,.073,1.48,1.06),.022,"mola");function jf(n){let t=86.2/ct;return e=>{let i=.068*e-(n?.81:.24),s=ct+(n?23.7:19.05)-(n?6.6:5.35)*J(i),r=(n?20.5:14.7)*L(i),o=n?1.76+.29*J(i*2):4.34+.71*L(i*2+.9)+.34*L(.115*e);return Lt(ct-s*J(t)+r*L(t),o,-s*L(t)-r*J(t))}}Me(Sl,16.6,jf(!1),-.098,"whale");Me(uh,28.4,n=>{let t=128.25/ct,e=.051*n-.18,i=ct+22.85-6.4*J(e),s=18.7*L(e);return Lt(ct-i*J(t)+s*L(t),3.86+.72*L(2*e+.8)+.22*L(.121*n),-i*L(t)-s*J(t))},.055,"blue");function Qf(n,t,e,i,s,r){return o=>{let a=n/ct,l=s*o+r,c=ct+t+4.2*(1-J(l)),h=e*L(l);return Lt(ct-c*J(a)+h*L(a),i+.78*L(2*l+.6)+.44*L(.097*o+r*3.4),-c*L(a)-h*J(a))}}Me(wl,7.6,Qf(39,8.9,9.5,3.56,.126,-.32),-.11,"orca");function Ax(n){let t=65.7/ct,e=.108*n-.65+.054*L(.31*n-.4)-.08*L(.216*n-1.3),i=ct+10.45+7.9*(1-J(e))+.44*L(2*e+.7),s=13.2*L(e),r=3.66+.72*L(2*e+.6)+.34*L(.087*n-2.4);return Lt(ct-i*J(t)+s*L(t),r,-i*L(t)-s*J(t))}Me(un,16,Ax,-.032,"mega");Me(Tl,20,Qf(108,10.8,11.6,3.63,.073,-.6),-.049,"liv");Me(hh,6.15,El(83,-7.61,2.02,2.55,9.16,.072,-.49,.78),.057,"oar");function td(n,t,e,i,s=!1){let r=s?1.34:1.78+.42*J(i),o=s?.57:.73+.09*L(i),a=(s?.192:.29)*(1+.13*L(i*5)),l=s?3.94:4.19;return c=>{let h=a*c+i,u=2*h+i*.87,f=h+.369*L(u)+.056*L(2*u)+.06*L(h*.79+i),d=n+r*L(f)+.18*L(f*.71+i),g=t*(l+o*L(2*f+.18)+.11*J(f+i)),x=e+.32*J(f+.31)+.16*L(2*f+i)+.036*L(1.27*c+i);return vh(_e(d,g,x),e)}}for(let n=0;n<11;n++)Me(ch,pt(.28,.435),td(4.8+Te*n/11,n%2?-1:1,1.68+L(2*n)*.54,2.46*n+1.57,!0),.015,n?"":"puff");function Cs(n,t,e,i,s,r,o,a,l=1){let c=yn()*6;for(let h=0;h<t;h++){let u=h*2.39996+c,f=hn(h/t),d=pt(-.34,.34),g=l*(.9*J(u)*f+d),x=l*(.77*L(u)*f+.48*d),m=l*(h/t-.5)*5.3,p=a*pt(.69,1.08);if((n===0||n===1||n===4||n===5)&&h%4!==3){let S=i+m*.58;Me(ul[n],p,td(S,e,Pt(1.35,3.58,s+x),u),.06*L(u));continue}Me(ul[n],p,S=>{let b=S*.47+u,M=i+m+o*S+.41*L(.43*S+c)+.113*L(.96*S+u),T=S*.215+M*.25,E=e*(r+g+.56*L(T)+.16*L(b)),A=ct*Math.atan2(L((M-6)/ct),J((M-6)/ct));E<0&&(E=Yt(E,ae(E,-4.82),Pt(0,1,(14-Ot(A))*.25)));let R=(M%Te+Te)%Te,_=E<0?ae(te((R-37)/6),te((R-61)/10),te((R-108)/6.4)):0,v=s+x+_*(s+x>3.15?1.39:-1.47);return E<0&&(v+=ae(te((R-75)/5),te(De(R,Te-R)/7))*(s+x>2.3?1.12:-1.24)),vh(_e(M,E,ae(.64,v)+.31*L(T*1.46+c)+.156*L(.88*b)+.038*L(1.84*S+u)),s+x)},.06*L(u))}}Cs(2,33,-1,9.2,3.15,5.66,-.68,.526,1.24);Cs(0,7,-1,5.41,1.89,4.35,.43,.476,.95);Cs(1,6,1,8.5,2.55,4.22,-.46,.475,.89);Cs(3,42,1,14.3,4.37,6.1,-.83,.54,1.76);Cs(4,7,1,3.98,1.53,4.52,.32,.325,.71);Cs(5,7,-1,14,1.58,4.13,-.37,.46,.74);for(let n=0;n<49;n++){let t=Ge([0,1,2,2,3,3,4,5]),e=t===3||t===2;Cs(t,e?19:7,n%2?-1:1,19+n*2.7,e?pt(2.74,5.58):pt(1.18,3.05),e?pt(5.48,8.65):4.18,Ge([-1,1])*pt(.43,.79),e?pt(.39,.79):pt(.28,.5),e?1.53:.81)}var Cx=On(`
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
`),Ts=[];function nl(n,t,e,i,s,r=3){let o=new zr(1,r+1),a=o.attributes.position,l=pt(0,50),c=pt(-.36,.36);for(let u=0;u<a.count;u++){let f=a.getX(u),d=a.getY(u),g=a.getZ(u),x=1+.124*L(5*f+l)*J(5*g-d)+.081*L(7*d-2*g)*L(7*g+l)+.042*J(f*21-d*11+g*9);a.setXYZ(u,f*t*x,(d*x*.91+.09*L(3*d)+f*c)*e,i*g*x)}o.rotateY(l).translate(...n),o.computeVertexNormals();let h=o.attributes.normal;for(let u=0;u<a.count;u++){let f=Lt().fromBufferAttribute(h,u),d=Lt().fromBufferAttribute(a,u).sub(n);f.lerp(Lt(d.x/(t*t),d.y/(e*e),d.z/(i*i)).normalize(),.51).normalize(),h.setXYZ(u,...f)}Ts.push(An(o,(u,f,d)=>bl(s,.72+.29*(f-n.y)/e+.15*L(u*6+d)*J(d*7))))}function mh(n,t,e,i){let s=[],r=[],o=[],a=[];function l(h,u,f,d,g){let x=h.clone().addScaledVector(u,f),m=s.length/3,p=u.clone().cross(Lt(0,0,1)).normalize(),S=u.clone().cross(p);for(let b=0;b<2;b++){let M=Of(e,[.94,.81,.53],g===0&&b?.54:.046*(4-g+b));for(let T=0;T<5;T++){let E=Nt*T/5,A=d*(b?.69:1);if(s.push(...(b?x:h).clone().addScaledVector(p,A*J(E)).addScaledVector(S,A*L(E))),r.push(...M),a.push(0,0),b){let R=m+T,_=m+(T+1)%5;o.push(R,_,_+5,_+5,R+5,R)}}}if(g>0){let b=g===4?4:2;for(let M=0;M<b;M++){let T=u.clone().add(Lt((M%2?1:-1)*pt(.19,.95),pt(-.18,.54),pt(-1,1)*(i?.19:.74))).normalize();l(x,T,f*pt(.65,.96),d*.68,g-1)}}else o.push(m+5,m+6,m+7,m+5,m+7,m+8,m+5,m+8,m+9)}l(Lt(),Lt(0,1,0),t*.25,t*(i?.036:.067),4);let c=new Ne;for(let[h,u,f]of[["position",s,3],["tint",r,3],["uv",a,2]])c.setAttribute(h,new Qt(u,f));c.setIndex(o),c.computeVertexNormals(),c.rotateY(pt(-1.6,1.6)).translate(...n),Ts.push(c.toNonIndexed())}function gh(n,t,e){let i=yn()*6,s=Fn(29,10,(r,o)=>{let a=L(xe*o),l=.052*J(xe*o)*(1.18-.54*a),c=r*Nt,h=a*t*(.92+.08*L(7*c+i)+.054*J(c*11));return Lt(h*J(c),t*(l+a*a*.19+.04*a*L(5*c)+.023*L(11*c)*a+.145*J(c)*a),h*L(c))});s.translate(...n),Ts.push(An(s,(r,o,a,l)=>bl(e,l>=180?.57:l>=120?1.14:.94)).toNonIndexed())}var il=[[.25,.347,.305],[.205,.331,.29],[.27,.28,.29],[.186,.24,.24],[.322,.304,.227]],jr=[[.95,.321,.145],[.901,.54,.169],[.8,.26,.292],[.81,.686,.392],[.34,.66,.398],[.62,.3,.47]];for(let n=0;n<7;n++){let t=Te*n/28;for(let i of[-1,1])if(!(i<0&&(n<=2||n===6))){for(let s=0;s<4;s++){let r=t+s*1.5,o=pt(2.8,5.4);nl(_e(r,i*pt(13.2,16.2),-.9),pt(2.8,4.1),o,3.71,Ge(il),4)}for(let s=0;s<5;s++){let r=t+pt(0,Te/28),o=pt(5.66,9.55),a=pt(-.43,2.16)+.87*L(r*.65+i),l=De(o-3.48,pt(1.24,2.18));n===1&&s===0&&(o=6.95,a=2.32,l=2.03);let c=_e(r,o*i,(a-3.8)*.5);nl(c,l,(a+3.8)*.5,l*.87,Ge(il),5);for(let h=0;h<5;h++){let u=pt(-.68,.68),f=pt(-.69,.69),d=pt(.42,1.17),g=a-.1-(u*u+f*f)*1.17,x=c.clone().add(Lt(l*u,0,l*f));if(x.y=g-.24,nl(x,d,.71*d,d*.87,Ge(il),3),x.y+=.45*d,h%3===0){let m=Ge(jr);for(let p=0;p<pt(4,10);p++)gh(x.clone().add(Lt(pt(-.35,.35),p*.055,pt(-.35,.35))),pt(.19,.54)*d,m)}else h<3&&mh(x,pt(.69,1.32),Ge(jr),yn()<.5)}}for(let s=0;s<18;s++){let r=_e(t+pt(0,6),i*pt(3.5,5.2),pt(-2.62,-1.51));nl(r,.678,pt(.4,.84),.61,Ge(il),2)}}let e=Yn(Ts).translate(-ct,0,0);Ts.length=0,e.computeBoundingSphere();for(let i=0;i<4;i++){let s=Ki(e,Cx);if(s.position.x=ct,s.rotation.y=-i*xe/2,i===0&&n>=4||i===1||i===2||i===3&&n<=4){let o=e.clone(),a=o.attributes.position;for(let l=0;l<a.count;l++)Math.hypot(a.getX(l),a.getZ(l))>ct&&a.setY(l,a.getY(l)*.4-1.78);s.geometry=o}let r=_e(t+3+Te*i/4,0,0);no.push(()=>s.visible=r.distanceTo(ie.position)<28)}}var Rx=On(`
 vec2 p=P.xz;
 float n1=fb(p*.73),l=caustic(P,1.87);
 float ripple=sin(p.x*16.+n1*12.+fb(p*1.6)*2.);
 float oc=smoothstep(2.51,4.5,abs(radial(P)));
 float grain=texture(randomMap,p*.31).r;
 col=vec3(.43,.796,.83)*(.716+grain*.29+n1*.44+.054*ripple+.87*l)*oc;
 col=mix(mist(col,rd,d),water(rd),smoothstep(16.,36.,d))+rays(rd,d);
`);Ki(An(new Li(125,125).rotateX(-xe/2).translate(26,-1.42,0)),Rx);var Ix=On(`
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
`),xh=[],Cl=[.515,.566,.552],_h=[.673,.417,.191];function pi(n,t,e,i,s=Cl,r=0){n.index?n=An(n.toNonIndexed(),s):n=An(n,s),xh.push(n.rotateY(r).translate(t,e,i))}function Qr(n,t,e,i,s,r,o=0){pi(new li(i,s,r),n,t,e,bl(Cl,pt(.77,1.13)),o)}function ed(n,t,e,i){Qr(n,-1.21,t,i*3.24,.5,i*3.24,.04);let s=-1;for(let[o,a,l]of[[1.46,1.45,.19],[1.39,1.17,.14],[1.17,1.08,.24],[1.21,1.21,.076]])pi(new ci(i*a,i*o,l,24),n,s+l/2,t),s+=l;let r=Math.ceil(e/.91);for(let o=0;o<r;o++){let a=e/r;pi(new ci(i*(.997-.075*(o+1)/r),i*(1-.075*o/r),a-.014,24),n,s+a*.5,t,bl(Cl,pt(.83,1.16))),s+=a}if(e>3.5){for(let[o,a,l]of[[1.05,1.05,.102],[1.025,1.36,.27],[1.38,1.38,.14]])pi(new ci(a*i,o*i,l,24),n,s+l*.5,t),s+=l;Qr(n,s+.11,t,2.86*i,.22,2.86*i)}}for(let n=0;n<9;n++){let t=(n+1)*.186;Qr(.29,t*.5-1.43,-5.67-n*.473,3.42,t,.476);for(let e of[-1,1])Qr(.29+1.934*e,.5*t-1.29,-5.64-n*.47,.45,t+.26,.49,.024*L(n))}Qr(.31,-.609,-11,6.74,1.69,3.24);for(let[n,t,e,i]of[[-5.83,-7.81,6.6,.51],[-3.9,-11.3,4.72,.496],[4.3,-9.6,5.95,.54],[6.86,-6.6,2.81,.43],[-2.67,-6.61,1.79,.41],[2.91,-6.45,1.33,.38],[7.49,-13,6.76,.49],[-7.56,-14.8,7.6,.54]])ed(n,t,e,i);for(let n=0;n<10;n++)ed(-14+n*3.17,-17.8+L(1.8*n),pt(2.7,7.6),pt(.37,.65));for(let n=0;n<3;n++)pi(new ci(1.12-n*.24,1.31-n*.24,.211,32),.34,.31+.21*n,-10.6);for(let n=0;n<5;n++){let t=new kr(1.49-n*.052,.046+n%2*.023,10,92);t.rotateX(n===4?1.16:n*.16).rotateY(n===4?.36:n*1.02).rotateZ(.42),pi(t,.34,2.15,-10.6,_h)}pi(new hs(.369,28,20),.34,2.15,-10.6,_h);pi(new ci(.053,.053,3.71,16).rotateZ(-.43),.34,2.15,-10.6,_h);for(let n=0;n<145;n++){let t=pt(2.79,11.9)*Ge([-1,1]),e=pt(-14.32,-3.97),i=yn()**2,s=new Br(.11+.73*i,1).scale(1,.42+yn()*.29,1).rotateZ(pt(-.39,.39));pi(s,t,-1.42+i*.18,e,Cl,yn()*6)}for(let n=0;n<48;n++){let t=Ge([-1,1])*pt(2.68,7.9),e=pt(-10.5,-4.08),i=Ge(jr),s=Lt(t,-1.36,e);if(n%2)mh(s,pt(.43,1.02),i,!0);else for(let r=0;r<5;r++)gh(s.clone().add(Lt(pt(-.22,.22),pt(.07,.46),pt(-.18,.18))),pt(.17,.37),i)}for(let n=0;n<9;n++){let t=Lt(.29+(n%2?1:-1)*1.97,(n+1)*.186-1.21,-5.66-.47*n);if(n%3===2)mh(t,.37,Ge(jr),!0);else for(let e=0;e<3;e++)gh(t.clone().add(Lt(.07*e,.048*e,.06*e)),.18,Ge(jr))}xh.push(...Ts);Ts.length=0;var nd=Ki(Yn(xh),Ix);nd.rotation.y=xe*.5;nd.position.z=-6.85;var id=new Ne,sd=[];for(let n=0;n<14800;n++){let t=pt(0,Te),e=pt(-2.3,8.8),i=pt(-15,15);Ot(i)<3&&e<4.2||sd.push(..._e(t,i,e))}id.setAttribute("position",new Qt(sd,3));var Px=new Qs(id,new Je({uniforms:eo,transparent:!0,depthWrite:!1,blending:fs,vertexShader:`uniform float t;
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
 gl_FragColor=vec4(.74,.96,1.,light*f);}`}));Yi.add(Px);var rd=[];for(let n=0;n<28;n++)for(let t=0;t<55;t++)rd.push(..._e(5.6+n*Te/28+pt(-.13,.13),(n%2?1:-1)*pt(4.8,5.12),pt(0,10)));var od=new Ne;od.setAttribute("position",new Qt(rd,3));var Lx=new Qs(od,new Je({uniforms:eo,transparent:!0,depthWrite:!1,blending:fs,vertexShader:`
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
 gl_FragColor=vec4(.53,.86,1.,l*v);}`}));Yi.add(Lx);function Dx(){let n=[];function t(l,c,h,u=46){let f=We(c),d=[],g=[],x=Fn(u,l===1?128:l===2?80:48,(m,p)=>{let S=Nt*p,b=J(S),M=L(S),[T,E,A,R=T,_=A,v=m]=h(f(m),b,M,m);return d.push(R/1254,(627+_)/1254),g.push(l,b,v),Lt((T-614)/1220,E/1220,A/1220)});x.setAttribute("uv",new Qt(d,2)),x.setAttribute("tint",new Qt(g,3)),n.push(x)}let e=[[[175,626],[191,573],[222,509],[267,471],[289,433],[362,380],[443,360],[505,339],[550,335],[631,342],[656,356],[708,356],[799,414],[839,474],[865,493],[892,546],[901,614]],[[175,626],[190,686],[221,744],[262,785],[289,822],[377,878],[445,901],[541,929],[627,922],[666,905],[712,899],[808,811],[842,753],[867,739],[896,684],[901,614]],[[191,573],[261,621],[198,692]],[[267,471],[304,510],[345,541],[310,584],[261,621],[262,642],[317,676],[345,707],[289,750],[262,785]],[[345,541],[376,559],[424,571],[411,610],[414,676],[374,688],[345,707]],[[443,360],[472,421],[497,504],[474,533],[424,571]],[[414,676],[475,709],[500,738],[474,839],[445,901]],[[497,504],[542,536],[606,556],[594,580],[602,641],[597,686],[545,711],[500,738]],[[656,356],[658,458],[676,509],[651,532],[606,556]],[[597,686],[648,705],[679,735],[668,811],[666,905]],[[676,509],[779,559],[839,474]],[[779,559],[795,613],[785,679],[842,753]],[[785,679],[679,735]]].flatMap(l=>l.slice(1).map(([c,h],u)=>{let[f,d]=l[u],g=c-f,x=h-d;return[f,d,g,x,1/(g*g+x*x)]}));function i(l,c){let h=8100;for(let[u,f,d,g,x]of e){let m=Pt(0,1,((l-u)*d+(c-f)*g)*x);h=De(h,(l-u-m*d)**2+(c-f-m*g)**2)}return hn(h)}t(1,[[82,.1,.1],[111,48,14],[150,101,28],[236,184,61],[353,256,101],[451,296,125],[549,312,136],[660,302,134],[749,266,117],[818,213,98],[878,156,72],[916,96,48],[938,51,23],[947,.1,.1]],({x:l,y:c,z:h},u,f,d)=>{let g=ln(Ot(f),18),x=1+g*(.005*J(d*71)+.0029*L(d*103)),m=c*f*x*(u<0?1-.125*(1-Le(u*7)):1),p=u>0?h*ln(u,1.62):-h*(.54*ln(-u,.73)+.035*De(1,-u*12)),S=527+(112+(l-82)*.94-527)*.966,b=m*1.006,M=u>0?i(S,b+627):90,T=6.7*(1-Le(-M*.041))-2.5*Le(-M*M/49),E=4*Le(-m*m/1760)*L(xe*d),A=p+7-19*d+5*g+2*J(d*14)+1.8*J(d*71)*g+De(1,ae(0,u)*3.5)*De(1,h/34)*(T+E+1.3*L(l*.032+m*.029));return[l,A,m,S,b,M]},155);let s=[[-660,311,922,27],[-510,233,1064,95],[-350,293,1051,88],[-165,310,1037,72],[0,276,1064,76],[154,288,1044,84],[357,279,1028,90],[547,271,1026,93],[730,288,985,86],[842,304,965,78],[941,339,929,67],[1050,384,894,55],[1134,431,833,42],[1184,488,764,32],[1211,561,777,23],[1232,644,732,12],[1242,686,690,.2]],r=We(s.map(([l,c,h,u])=>[l,u]));t(2,s.map(([l,c,h])=>[l,c,h]),({x:l,y:c,z:h},u,f,d)=>{let g=Yt(h,c,.5+.5*u),x=Math.hypot((l-840)/85,(g-505-.27*(l-840))/51),m=Math.hypot((l-1168)/24,(g-527)/30),p=3.1*Le(-(((x-1.17)*3)**2))-2.3*Le(-(((x-1.69)*2.7)**2))+3.6*Le(-x*x),S=(1.6*L(l*.12+g*.027)+1.2*L(l*.054+g*.019))*Pt(0,1,(226-l)/240),b=r(d).y+S+p-4.1*Le(-m*m),M=983+l*.214,T=(645-g)*.217+S*u+Pt(-27,15,(l-430)*.034),E=l<0?4+Ot(159*L(l*.009)):l;return[M,T,b*f,E,g-627]},126),t(5,[[36,.1,.1],[89,13,11],[127,23,19],[174,32,26]],({x:l,y:c,z:h},u,f)=>[l,h*u-13,c*f,l+10,c*f*.74],15);for(let l of[-1,1])for(let c of[!0,!1])t(c?3:4,c?[[68,823,25],[121,833,64],[168,861,82],[213,884,83],[282,889,86],[362,866,94],[449,826,88],[531,777,66],[590,738,32],[608,727,.1]]:[[29,231,23],[51,195,59],[94,166,73],[142,147,90],[180,135,92],[222,108,72],[244,87,44],[250,82,.1]],({x:u,y:f,z:d},g,x,m)=>{let p=f+x*d*(c?1.12:1),S=u,b;if(c){p+=36*L(xe*m)-53*m*m,S+=72*m*m;let M=d*(.69-.54*De(1,m*1.24))*(1+.25*x);b=-38+18*L(m*4.1)-22*m+M*g+x*d*(.3-.46*m)-6*x*x*De(1,d/18)}else b=-24-24*m+d*g*(.52-.32*m)+x*De(15,d*.35),p+=43*(1-m)-12*L(m*3);return[p,b,S*l,f+x*d*.875,-u*.974]},52);let a=On(`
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
 }`,{},{turtleSkin:{value:ux.tex},chelonia:{value:hx.tex}},"uniform sampler2D turtleSkin,chelonia;");return[Yn(n),a]}var Rl=Dx(),ad=[];Rl[0].userData.naturalScale=!0;function vh(n,t){for(let e of ad){let i=n.y-e.y;if(Ot(i)>2.14||Ot(n.x-e.x)>2.14)continue;let s=(n.x-e.x)**2+(n.z-e.z)**2;if(s>4.41)continue;let r=Pt(0,1,(4.41-s)/3.96),o=t<e.home?-1:1,a=ae(0,1.06-o*i)*(1-Tt(1.25,2.14,Ot(i)));n.y+=o*r*r*(3-2*r)*a}return n}function yh(n,t,e,i,s,r,o,a,l,c,h){let u=n*21,f=g=>{let x=g*(1.86+.093*J(u))+u,m=a+o*(g-.108*L(x)-.23*J(.296*x+.8));return _e(t+r*J(m),e+s*L(m),i+l*L(1.9*m+.13)+.023*L(x-.68))},d=Lt();d.home=i,ad.push(d),no.unshift(g=>d.copy(f(g))),Me(Rl,n,f,c,h)}yh(1.43,8.24,4.58,2.43,-.78,3.49,.115,1.72,.14,.098,"turtle");yh(1.12,51,4.66,3.25,1.01,5.2,-.122,2.1,.47,-.19);yh(1.57,91,-5.3,2.71,1.17,5.43,.093,3.71,.55,.16);Me(Bn,4.15,Al[1],-.07);Me($n,3.55,En(92,9.86,-.101,4.17,4.29),.05);Me(Mn,1.56,En(23.9,6.64,.116,2.13,7.83),.072);Me(Bn,3.79,Al[2],.11);Me($n,3.17,En(144,8.41,-.107,.71,7.1),-.059);Me(Mn,1.42,En(55.2,6.95,.128,3.61,3.5),.087);Me(di,.91,En(46.3,6.43,-.106,2.31,6.59),-.054);Me(Sl,13,jf(!0),.072);Me(lh,1.32,El(124.5,-5.98,3.02,1.14,5.31,-.091,2.62,1.05),-.037);Me(hh,4.76,El(75,-8.95,4.86,2.15,6.11,-.098,1.05,.59),.081);function Ux(){let n=[];function t(r,o,a){let l=[],c=Fn(r,o,(h,u)=>{let f=a(h,u);return l.push(f.x/1254,f.y/1254),Lt((936-f.x)/604,(615-f.y)/604,f.z/604)});c.setAttribute("uv",new Qt(l,2)),n.push(c)}let e=We([[637,631,650],[667,592,672],[724,555,696],[788,530,705],[870,510,710],[938,525,693],[1042,585,645],[1091,603,622],[1114,607,615]]),i=We([[3,0],[27,0],[47,0],[56,0],[54,0],[45,0],[22,0],[11,0],[2,0]]);t(13,8,(r,o)=>{let a=e(r);return Lt(a.x,Yt(a.y,a.z,.5-.5*J(Nt*o)),i(r).x*L(Nt*o))});function s(r,o){let a=We(r),l=We(o);t(4,4,(c,h)=>{let u=a(c).lerp(l(c),.5-.5*J(Nt*h));return u.z=4*L(Nt*h)*(1-c),u})}return s([[1067,604],[1143,574],[1228,501]],[[1110,619],[1164,589],[1228,501]]),s([[1070,604],[1153,637],[1231,739]],[[1098,618],[1157,675],[1231,739]]),s([[862,536],[969,452]],[[1037,581],[951,495],[969,452]]),s([[862,689],[987,756]],[[1065,628],[974,710],[987,756]]),Yn(n)}var Nx=On(`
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
`,{},{pattern:{value:kf.tex}},"uniform sampler2D pattern;"),Rs=[];function mi(n,t,e,i,s,r,o,a,l,c,h=!1){let u={s0:t,x0:e,y0:i,speed:s,span:o,depth:a,height:l,over:h,phase:pt(0,Nt),members:[]};for(let f=0;f<n;f++){let d=((f+yn())/n-.5)*2,g=f*2.399963+u.phase+pt(-.27,.27),x=hn(yn()*(1-d*d)),m=r*pt(.69,1.19);u.members.push({u:d*o,x:J(g)*x*a,y:L(g)*x*l,len:m,phase:pt(0,Nt),beat:pt(5.6,8.1)*(.78+.079/m),gold:c*pt(.83,1)})}Rs.push(u)}for(let n of[-1,1])for(let t=0;t<16;t++){let e=(t+.45)*Te/16+(n>0?2.86:0);mi(40,e,n*pt(4.76,6.4),pt(2.45,4.47),Ge([-1,1])*pt(.52,.81),pt(.245,.382),pt(3.11,4.93),1.02,.79,.18),mi(14,e+4.2,n*3.74,pt(1.35,2.91),Ge([-1,1])*pt(.43,.75),pt(.43,.648),3.29,.59,.73,.99),mi(17,e+2.19,n*3.43,pt(.02,.85),Ge([-1,1])*pt(.29,.47),pt(.209,.354),2.58,.46,.48,.59)}for(let n=0;n<12;n++)mi(47,Te*(n+.81)/12,0,5.23+1.57*yn(),Ge([-1,1])*pt(.74,.92),pt(.275,.439),4.16,.69,.74,n%3?.26:.91,!0);mi(57,85,-9.81,1.26,.57,.34,5.43,1.67,.97,.69);mi(43,7,-4.29,1.05,-.43,.27,3.71,.6,.54,.28);mi(74,12.36,0,5.57,-.37,.328,3.5,.81,.55,.44,!0);Rs.at(-1).crossing=!0;for(let n=0;n<10;n++)mi(13,16.34*n,-11.55,3.14+.88*L(n),n%2?.55:-.57,.68,5.2,1.37,1.11,.81);for(let[n,t,e,i,s=.322]of[[7.8,-5.78,3.94,75],[31.7,-6.32,3.1,93],[82.4,-7.35,3.05,98],[132.4,-6.56,3.2,86],[65.7,-20.5,3.36,24,.66]]){mi(i,n,t,e,0,s,2.18,1.15,1.02,.82);let r=Rs.at(-1);r.whirl=!0,r.members.forEach((o,a)=>{o.angle=a*2.399963,o.radius=.52+.52*hn(yn()),o.delay=.51*o.u+.32*o.x})}var Mh=Rs.reduce((n,t)=>n+t.members.length,0),ld=Ux(),dl=new Pi(new Float32Array(3*Mh),3);dl.setUsage($a);ld.setAttribute("tint",dl);var cd=new Float32Array(Mh),Hi=new Lr(ld,Nx,Mh);Hi.frustumCulled=!1;Hi.instanceMatrix.setUsage($a);Yi.add(Hi);var cr=new Ze,Bi=Lt(),Oi=Lt(),sl=Lt(),hd=[Bn,$n,Mn,di,Sl,uh,wl,un,Tl].flatMap(([n])=>Yi.children.filter(t=>t.geometry===n).map(t=>({o:t,axis:Lt(),predator:!!t.userData.attack,radius:t.userData.attack?Pt(1.45,3.8,.39*t.scale.x+.58):Pt(.87,2.32,.31*t.scale.x)}))),Pe=Lt();function Ef(n,t,e){for(let{o:i,axis:s,radius:r,predator:o}of hd){if(!i.visible)continue;Pe.subVectors(e,i.position);let a=i.scale.x;if(Pe.lengthSq()>(a*.65+r)**2)continue;let l=Pe.dot(s);Pe.addScaledVector(s,-Pt(-a*.38,a*(o?.65:.49),l));let c=Pe.length();if(c>=r)continue;let h=1-c/r,u=h*h*(3-2*h)*r*(o?1.05:.71);if(o){let f=.63*Math.tanh((Pe.x*s.z-Pe.z*s.x)*3+.51*J(t.phase));Pe.x+=s.z*f,Pe.z-=s.x*f}if(Pe.y+=.26*L(t.phase),Pe.multiplyScalar(u/hn(.19+Pe.lengthSq())),e.y+Pe.y<4.06){let f=Math.hypot(e.x+Pe.x-ct,e.z+Pe.z),d=1-(1-Tt(3.06,3.74,Ot(f-ct)))*(1-Tt(3.55,4.06,e.y+Pe.y));Pe.x*=d,Pe.z*=d,Pe.y<0&&(Pe.y*=d)}e.add(Pe)}}function eh(n,t,e,i,s=!1){let r=n.s0+n.speed*e+t.u,o=n.phase+.55*t.u+.34*e,a=.67*e+t.phase,l,c;if(n.whirl){let h=e-t.delay,u=.36*h+.17*L(.39*h+n.phase)+n.phase,f=u+t.angle+.045*L(t.phase+.69*e),d=t.radius+.073*L(.59*h+t.phase);r=n.s0+2.13*d*J(f)+.36*L(u*.78),l=n.x0+1.46*d*L(f)+.28*L(.51*h+n.phase),c=n.y0+t.y*.85+.5*L(f+.44*L(.21*h))+.17*J(o)}else if(n.over){let h=n.crossing?-.31+.124*e+.219*t.u:.139*e+.12*n.s0+.12*t.u;l=7.9*L(h)+t.x+.42*L(o)+.12*J(a),c=n.y0+t.y+.31*J(o)+.16*L(a),r+=.42*J(h)}else{let h=n.x0>0?1:-1,f=Math.abs(n.x0)>4.5?.83:.25;l=n.x0+t.x+f*J(o)+.092*L(a);let d=ct*Math.atan2(L((r-6)/ct),J((r-6)/ct));h<0&&Ot(d)<15&&(l=Yt(l,ae(-4.9,l),Pt(0,1,(15-Ot(d))*.25))),l=h*ae(3.04,Ot(l)),c=n.y0+t.y+.23*L(o*.93)+.115*J(a)+.047*L(t.phase*3+e*1.12)}if(r+=.127*L(a)+.19*L(o),!n.whirl&&l<0&&l>-10){let h=(r%Te+Te)%Te,u=ae(te((h-37)/6),te((h-61)/10),te((h-106)/9));u=ae(u,te((h-75)/6),te(De(h,Te-h)/6));let f=n.y0+t.y>2.61?1.51:-1.48;c=Yt(c,Pt(.51,7.65,c+f),u*Tt(-10,-8,l)*Tt(0,-3.8,l))}if(i.set(ct-(ct-l)*J(r/ct),c,-(ct-l)*L(r/ct)),vh(i,n.y0+t.y),!s){if(t.chase){Ef(n,t,i),Hx(t.chase,e,i);return}for(let h of gi)Gx(h,t,e,i);Ef(n,t,i)}}no.push(n=>{let t=0;for(let{o:e,axis:i}of hd)e.visible&&i.set(1,0,0).applyQuaternion(e.quaternion);ie.getWorldDirection(sl);for(let e of Rs){let i=(e.s0+e.speed*n)/ct,s=Bi.set(ct-(ct-e.x0)*J(i),e.y0,-(ct-e.x0)*L(i)).sub(ie.position);if((s.lengthSq()>1225||s.dot(sl)<-15)&&!gi.some(r=>r.group===e)){for(let r of e.members)r.eaten=!1;continue}for(let r of e.members){if(r.chase&&n>r.chase.caught+.29*r.chase.tempo)continue;if(eh(e,r,n,Bi),r.eaten){if(Bi.distanceToSquared(ie.position)<676&&Oi.copy(Bi).sub(ie.position).dot(sl)>-1)continue;r.eaten=!1}let o=Bi.distanceToSquared(ie.position);if(o>676||Oi.copy(Bi).sub(ie.position).dot(sl)<-.68)continue;eh(e,r,n+.099,Oi),Oi.sub(Bi).normalize();let a=r.chase,l=a?Tt(-2.5,-.8,(n-a.hit)/a.tempo)*(1-Tt(.35,2.7,(n-a.hit)/a.tempo)):0;a&&n+.1>=a.caught&&Oi.copy(a.forward),cr.position.copy(Bi),cr.rotation.set(.126*L(e.phase+r.u*.51+n*.69)+.074*L(r.phase+n*1.72),Math.atan2(-Oi.z,Oi.x),Math.asin(Oi.y),"YZX"),Jf(r,cr,n,a?6.4:3.85,1-l);let c=r.len*Pt(.01,1,(26-hn(o))*.24);cr.scale.set(c,c*(.64+.36*r.gold),c*.89),cr.updateMatrix(),Hi.setMatrixAt(t,cr.matrix),cd[t]=r.len,dl.setXYZ(t++,r.phase,r.beat,r.gold)}}Hi.count=t,Hi.instanceMatrix.needsUpdate=!0,dl.needsUpdate=!0});var pl=dr.filter(n=>n?.jaw),Fx={white:Bn,tip:Mn,hammer:$n,mega:un},ml=9,gl=0,en=null,gi=[];function ud(n,t){let e=t/n.tempo;return n.burst*(Tt(-1.25,.49,e)+.31*Tt(.12,2.75,e))*(1-Tt(2.8,14,e))}function Bx(n,t){let e=t-n.hit,i=e/n.tempo,s=n.fish.basePath(t+ud(n,e)),r=Tt(-4.4,-.28,i)*(1-Tt(.58,4.6,i));return s.addScaledVector(n.steer,r),s.addScaledVector(n.flank,n.sweep*Tt(-4.6,-2.35,i)*(1-Tt(-2.35,.05,i))),s.y+=n.lift*Tt(-1.5,.31,i)*(1-Tt(.31,3.5,i)),s}function nh(n,t,e){let i=n.model===un,s=0;if(i||n.model===Bn){let a=t*(i?.73:.92)+n.length*2.3;s=(i?.52:.46)+.024*L(a)+.009*L(.47*a)}if(e===void 0)return s;let r=i?e*.82:e;if(r<.075)return Yt(s,1,Tt(-.66,-.11,r));let o=De(.05,s);return r<.41?Yt(1,o,Tt(.075,.41,r)):Yt(o,s,Tt(.41,1.4,r))}function Ox(n,t){let e=n.hunt,i=n.o.userData.attack;if(!e){i.set(nh(n,t),0,0);return}let s=(t-e.hit)/e.tempo,r=Tt(-2,-.65,s)*(1-Tt(.15,1.85,s));i.set(nh(n,t,s),r,Nt*Tt(-1.65,1.1,s))}function Gi(n,t){let{fish:e}=n,i=e.route,[s,r,o,a,l,c]=e.jaw,h=new Ze,u=new ge,f=i(t),d=e.o.scale.x,g=nh(e,t,(t-n.hit)/n.tempo);e.model===un?(Kf(h,e,t,f),f.copy(h.position)):$f(h,i,t,f,e.length,e.tilt,u);let x=hl(e.jaw,l,c,0,0,g),m=hl(e.jaw,l,c,0,1,g),p=x[1]-m[1],S=l+(x[0]+m[0])*.5,b=Lt(S,c+(x[1]+m[1])*.5,0);if(e.model!==un){let M=t*2.42*(.92+.12*L(44*d))+d*188+.37*L(t*.99+d*22),T=(t-n.hit)/n.tempo,E=Nt*Tt(-1.65,1.1,T),A=Tt(-2,-.65,T)*(1-Tt(.15,1.85,T));b.z=.104*.035*(1+A*.63)*L(M-(.5-l)*5.5+E),b.x-=2*S*(u.x*b.y+u.y*b.z)+S*4*S*S*(u.x**2+u.y**2)/6,b.y+=u.x*S*S,b.z+=u.y*S*S}return{point:b.multiplyScalar(d).applyQuaternion(h.quaternion).add(f),rotation:h.quaternion,halfHeight:d*p*.5,halfWidth:d*a,forward:Lt(1,0,0).applyQuaternion(h.quaternion)}}function fd(n,t,e){let i=t-n.hit,s=i/n.tempo;return e.copy(n.aim).addScaledVector(n.forward,i*n.flee*(.44+.56*Tt(-1.8,-.1,s))),e.addScaledVector(n.flank,n.jink*Tt(-.54,.05,s)),e.y+=.21*L(i*2.35)*Tt(-.18,-1.8,s)+Ot(n.jink)*.59*Tt(-.51,.03,s),s>0&&(e.y+=Tt(0,1.22,s)*.91),e}function zx(n){for(let t=-18;t<=9;t++){let e=n.hit+n.tempo*t/60,i=Gi(n,e),s=fd(n,e,Lt());bh(s);let r=s.sub(i.point).applyQuaternion(i.rotation.invert());if(Ot(r.x)<.047*n.prey.len+.022&&Ot(r.y)+.06*n.prey.len<i.halfHeight&&Ot(r.z)<i.halfWidth*.68)return e}return 1/0}function dd(n,t,e){let i=n===un,s=n===Mn,r=n===$n,o=i?1.42:s?.76:1,a=t+4.65*o,l=pl.filter(A=>A.model===n&&!A.hunt);if(!l.length)return gi.find(A=>A.fish.model===n);let c=-1/0,h;for(let A of l){let R=A.basePath(a+2),_=ct-Math.hypot(R.x-ct,R.z),v=R.distanceTo(ie.position),I=(e===A?100:0)-.48*De(v,31)-(A.bites||0)*2.7-Ot(R.y-2.65)-.61*Ot(_+5.43);I>c&&(h=A,c=I)}let f={fish:h,tempo:o,hit:a,burst:i?3.35:s?1.86:2.79,steer:Lt(),flank:Lt(),sweep:0,lift:i?.37:s?.08:.19};h.hunt=f;let d=Gi(f,a);f.flank.crossVectors(d.forward,Lt(0,1,0)).normalize();let g=Gi(f,t),x=d.point.clone().addScaledVector(d.forward,-1.44*o),m=1/0,p=Lt();for(let A of Rs){let R=(A.s0+A.speed*t)/ct;if(!(_e(R*ct,A.x0,A.y0).distanceToSquared(x)>441))for(let _ of A.members){if(_.chase||_.eaten)continue;eh(A,_,t,p,!0);let v=i?.68:s?.23:r?.34:.46,I=p.distanceTo(g.point),U=p.distanceTo(x)+(i?15:8)*Ot(v-_.len)+ae(0,1.38-I)*3;U<m&&(m=U,f.group=A,f.prey=_,f.origin=p.clone())}}if(!f.prey)return h.hunt=null,null;f.prey.chase=f;let S=Pt(-1,1,f.origin.clone().sub(x).dot(f.flank)),b=Math.sign(S)||1;f.sweep=-b*(r?.69:s?.18:i?.48:.34),f.steer.addScaledVector(f.flank,S*(r?.53:i?.62:.27)),f.steer.y=Pt(-.29,.33,(f.origin.y-x.y)*.21);let M=Gi(f,a);f.aim=M.point,f.forward=M.forward,f.flee=s?.67:i?1.07:.79;let T=pl.reduce((A,R)=>A+(R.model===n&&R.bites||0),0),E=T>0&&(T%3===2||L(t*3.61+gl*4.02)>.86);return h.bites=(h.bites||0)+1,f.jink=b*(E?M.halfWidth+.49:.06*M.halfWidth),f.caught=zx(f),gi.push(f),gl++,f}function pd(n){for(let t=gi.length-1;t>=0;t--){let e=gi[t];n-e.hit>14*e.tempo&&(e.fish.hunt=null,e.prey.chase=null,isFinite(e.caught)&&(e.prey.eaten=!0),gi.splice(t,1))}}function kx(n){if(pd(n),n>=ml){let t=[Bn,$n,Mn,un,Bn,Mn,$n];dd(t[gl%t.length],n),ml=n+15+5*(.5+.5*L(n*7.73))}}function Vx(){for(let n of gi)n.prey.chase=null,n.fish.hunt=null;for(let n of Rs)for(let t of n.members)t.eaten=!1;for(let n of pl)n.bites=0;gi.length=0,en=null,gl=0,ml=9}function Hx(n,t,e){let i=(t-n.hit)/n.tempo;if(t>=n.caught){let r=Gi(n,t),o=Tt(0,.28*n.tempo,t-n.caught);return e.copy(r.point).addScaledVector(r.forward,-o*(.135*n.fish.length+.4*n.prey.len)),!0}if(i>=5)return!1;let s=Tt(-4.65,-1.15,i)*(1-Tt(.7,5,i));return e.lerp(fd(n,t,Lt()),s),bh(e),i<1}function bh(n){let t=Math.hypot(n.x-ct,n.z),e=ct-t;Ot(e)<3.07&&n.y<4.07&&(n.y=ae(n.y,.94+hn(ae(0,3.07**2-e**2)))),n.y=Pt(.28,8.82,n.y)}function Gx(n,t,e,i){let s=(e-n.hit)/n.tempo;if(s<-1.8||s>4.8)return;let r=i.distanceToSquared(n.aim),o=n.fish.model===un?7.34:5.42;if(r>o*o)return;let a=hn(r),l=.17*L(t.phase*13.1)+.09*a,h=Tt(-1.48+l,-.12+l,s)*(1-Tt(.56+l,4.6,s))*(1-Tt(.32,o,a))*(o*.52);if(h<=0)return;let u=Pe.subVectors(i,n.aim),f=u.dot(n.forward);u.addScaledVector(n.forward,.32-f*.75),u.y+=.55*L(t.phase+3*t.u);let d=u.dot(n.flank);u.addScaledVector(n.flank,.74*Math.tanh(d*3.2+.16*L(t.phase))),i.addScaledVector(u,h/hn(.28+u.lengthSq())),bh(i)}var Es=1.58,ye=0,nn=0,de=0,cn=0,Wi=0,zi=1,Jn=1;function Sh(){ie.aspect=innerWidth/innerHeight,ie.fov=60+ae(0,1.18-ie.aspect)*24,zi=Pt(1,vl(),zi),Jn=Pt(1,vl(),Jn),ie.zoom=zi,ie.updateProjectionMatrix(),Un.setPixelRatio(Ms*De(devicePixelRatio,Math.sqrt(4e6/(innerWidth*innerHeight)))),Un.setSize(innerWidth,innerHeight,!1)}addEventListener("resize",Sh);function Wx(){kx(nn),en&&yd(),wh(),ie.position.copy(_e(de,ye,Es)),ie.rotation.set(.17+Wi,-de/ct+.026+cn,0,"YXZ"),Z1.position.copy(ie.position),rh.value=nn;for(let n of no)n(nn);Zx(),Un.setRenderTarget(Df),Un.render(Uf,q1),Un.setRenderTarget(null),Un.render(Yi,ie)}var xl=new Map([[Bn,["\uBC31\uC0C1\uC544\uB9AC","\uBE60\uB978 \uC21C\uAC04 \uAC00\uC18D\uC73C\uB85C \uBB3C\uAC1C\uB098 \uBB3C\uACE0\uAE30\uC5D0 \uC811\uADFC\uD574\uC694. \uB4F1\uACFC \uBC30\uC758 \uC0C9\uC774 \uB2EC\uB77C \uC704\uC544\uB798\uC5D0\uC11C \uBAB8\uC744 \uC228\uAE30\uAE30 \uC88B\uC2B5\uB2C8\uB2E4."]],[$n,["\uADC0\uC0C1\uC5B4","\uB113\uC740 \uBA38\uB9AC \uC591\uB05D\uC5D0 \uB208\uC774 \uC788\uC5B4\uC694. \uBA38\uB9AC \uC544\uB798\uC758 \uAC10\uAC01 \uAE30\uAD00\uC73C\uB85C \uBAA8\uB798\uC5D0 \uC228\uC740 \uBA39\uC774\uC758 \uBBF8\uC57D\uD55C \uC804\uAE30 \uC2E0\uD638\uB3C4 \uAC10\uC9C0\uD569\uB2C8\uB2E4."]],[Mn,["\uBE14\uB799\uD301 \uC0C1\uC5B4","\uB4F1\uC9C0\uB290\uB7EC\uBBF8 \uB05D\uC758 \uAC80\uC740 \uBB34\uB2AC\uAC00 \uD2B9\uC9D5\uC778 \uAC80\uC740\uC9C0\uB290\uB7EC\uBBF8\uCD08\uC0C1\uC5B4\uC785\uB2C8\uB2E4. \uC595\uC740 \uC0B0\uD638\uCD08 \uC8FC\uBCC0\uC5D0\uC11C \uC791\uC740 \uBB3C\uACE0\uAE30\uB97C \uC0AC\uB0E5\uD574\uC694."]],[un,["\uBA54\uAC08\uB85C\uB3C8","\uBA78\uC885\uD55C \uAC70\uB300 \uC0C1\uC5B4\uC785\uB2C8\uB2E4. \uB0A8\uC544 \uC788\uB294 \uC774\uBE68\uACFC \uCC99\uCD94\uBF08\uB97C \uBC14\uD0D5\uC73C\uB85C \uD06C\uAE30\uC640 \uC0DD\uAE40\uC0C8\uB97C \uCD94\uC815\uD569\uB2C8\uB2E4.","\uCD94\uC815 \uBCF5\uC6D0"]],[Tl,["\uB9AC\uBE44\uC544\uD0C4","\uB9AC\uBE44\uC544\uD0C4 \uBA5C\uBE4C\uB808\uC774\uB294 \uD398\uB8E8\uC5D0\uC11C \uD654\uC11D\uC774 \uBC1C\uACAC\uB41C \uACE0\uB300 \uD5A5\uC720\uACE0\uB798\uB958\uC785\uB2C8\uB2E4. \uC704\uC544\uB798 \uD131\uC5D0 \uBAA8\uB450 \uD070 \uC774\uBE68\uC774 \uC788\uC5C8\uC5B4\uC694.","\uAC00\uC0C1 \uC804\uC2DC"]],[wl,["\uBC94\uACE0\uB798","\uB208\uCC98\uB7FC \uBCF4\uC774\uB294 \uD770 \uBC18\uC810 \uC55E\uCABD\uC5D0 \uC791\uC740 \uB208\uC774 \uC788\uC5B4\uC694. \uAC00\uC871 \uBB34\uB9AC\uC640 \uC18C\uB9AC\uB85C \uC5F0\uB77D\uD558\uACE0 \uD568\uAED8 \uC0AC\uB0E5\uD569\uB2C8\uB2E4."]],[Sl,["\uD639\uB4F1\uACE0\uB798","\uBAB8\uAE38\uC774\uC758 \uC57D 3\uBD84\uC758 1\uC5D0 \uC774\uB974\uB294 \uAE34 \uAC00\uC2B4\uC9C0\uB290\uB7EC\uBBF8\uAC00 \uD2B9\uC9D5\uC785\uB2C8\uB2E4. \uC218\uCEF7\uC740 \uAE34 \uB178\uB798\uB97C \uBC18\uBCF5\uD574\uC11C \uBD88\uB7EC\uC694."]],[uh,["\uD770\uAE34\uC218\uC5FC\uACE0\uB798","\uB300\uC655\uACE0\uB798\uB77C\uACE0\uB3C4 \uBD88\uB9BD\uB2C8\uB2E4. \uAC70\uB300\uD55C \uC785\uC73C\uB85C \uBC14\uB2F7\uBB3C\uACFC \uD06C\uB9B4\uC744 \uC0BC\uD0A8 \uB4A4 \uC218\uC5FC\uD310\uC73C\uB85C \uD06C\uB9B4\uC744 \uAC78\uB7EC \uBA39\uC5B4\uC694."]],[di,["\uAC00\uC624\uB9AC","\uB0A0\uAC1C\uCC98\uB7FC \uB113\uC740 \uAC00\uC2B4\uC9C0\uB290\uB7EC\uBBF8\uB97C \uC6C0\uC9C1\uC5EC \uD5E4\uC5C4\uCE69\uB2C8\uB2E4. \uBC30 \uCABD\uC5D0\uB294 \uBB3C\uC774 \uBE60\uC838\uB098\uAC00\uB294 \uC544\uAC00\uBBF8\uAD6C\uBA4D\uC774 \uC788\uC5B4\uC694.","\uB108\uBE44"]],[Rl,["\uBC14\uB2E4\uAC70\uBD81","\uD478\uB978\uBC14\uB2E4\uAC70\uBD81\uC740 \uC55E\uC9C0\uB290\uB7EC\uBBF8\uB85C \uBB3C\uC744 \uBC00\uACE0 \uB4B7\uC9C0\uB290\uB7EC\uBBF8\uB85C \uBC29\uD5A5\uC744 \uC7A1\uC2B5\uB2C8\uB2E4. \uC228\uC744 \uC26C\uB7EC \uC218\uBA74\uC5D0 \uC62C\uB77C\uC640\uC694."]],[lh,["\uAC1C\uBCF5\uCE58","\uB4F1\uC9C0\uB290\uB7EC\uBBF8\uC640 \uB4B7\uC9C0\uB290\uB7EC\uBBF8\uB97C \uD568\uAED8 \uC6C0\uC9C1\uC5EC \uD5E4\uC5C4\uCE69\uB2C8\uB2E4. \uD574\uD30C\uB9AC\uC640 \uC0B4\uD30C \uAC19\uC740 \uB3D9\uBB3C\uB3C4 \uBA39\uC5B4\uC694."]],[ch,["\uBCF5\uC5B4","\uC704\uD611\uC744 \uBC1B\uC73C\uBA74 \uBB3C\uC744 \uC0BC\uCF1C \uBAB8\uC744 \uD06C\uAC8C \uBD80\uD480\uB9BD\uB2C8\uB2E4. \uD3C9\uC18C\uC5D0\uB294 \uC791\uC740 \uC9C0\uB290\uB7EC\uBBF8\uB97C \uBE60\uB974\uAC8C \uC6C0\uC9C1\uC5EC\uC694."]],[hh,["\uC0B0\uAC08\uCE58","\uAC00\uB298\uACE0 \uAE34 \uC740\uBE5B \uBAB8 \uC704\uB85C \uBD89\uC740 \uB4F1\uC9C0\uB290\uB7EC\uBBF8\uAC00 \uC774\uC5B4\uC838\uC694. \uC774 \uC9C0\uB290\uB7EC\uBBF8\uB97C \uBB3C\uACB0\uCC98\uB7FC \uC6C0\uC9C1\uC5EC \uD5E4\uC5C4\uCE69\uB2C8\uB2E4."]],[Hi,["\uC804\uAC31\uC774\uB958","\uBB34\uB9AC\uB97C \uC9C0\uC5B4 \uC6C0\uC9C1\uC774\uBA70 \uC774\uC6C3\uD55C \uBB3C\uACE0\uAE30\uC640 \uAC04\uACA9\uACFC \uC9C4\uD589 \uBC29\uD5A5\uC744 \uB9DE\uCDA5\uB2C8\uB2E4."]],...ul.map((n,t)=>[n,[["\uB098\uBE44\uACE0\uAE30\uB958","\uC904\uBB34\uB2AC \uB098\uBE44\uACE0\uAE30\uB958","\uC740\uBE5B \uC804\uAC31\uC774\uB958","\uB178\uB791\uAF2C\uB9AC \uC804\uAC31\uC774\uB958","\uC8FC\uD669\uBE5B \uC0B0\uD638\uCD08 \uBB3C\uACE0\uAE30","\uD30C\uB780 \uC0B0\uD638\uCD08 \uBB3C\uACE0\uAE30"][t],t<2?"\uB0A9\uC791\uD55C \uBAB8\uACFC \uBFB0\uC871\uD55C \uC8FC\uB465\uC774\uAC00 \uC0B0\uD638 \uD2C8\uC5D0\uC11C \uBA39\uC774\uB97C \uCC3E\uB294 \uB370 \uC720\uB9AC\uD569\uB2C8\uB2E4.":t<4?"\uAC08\uB77C\uC9C4 \uAF2C\uB9AC\uC9C0\uB290\uB7EC\uBBF8\uB85C \uBB3C\uC744 \uBC00\uC5B4 \uBE60\uB974\uAC8C \uD5E4\uC5C4\uCE69\uB2C8\uB2E4.":"\uC0B0\uD638\uC640 \uBC14\uC704 \uC0AC\uC774\uB97C \uC624\uAC00\uBA70 \uBA39\uC774\uB97C \uCC3E\uACE0 \uBAB8\uC744 \uC228\uAE41\uB2C8\uB2E4."]])]),Af=Gt("guide"),Cf=new _n(7,7,{depthBuffer:!0}),Jc=new Uint8Array(196);for(let n of dr.slice(1)){let t=n.o;t.onBeforeRender=()=>{n.jaw&&(t.material.uniforms.attack.value.copy(t.userData.attack),t.material.uniformsNeedUpdate=!0),t.userData.spine&&(t.material.uniforms.spine.value.copy(t.userData.spine),t.material.uniformsNeedUpdate=!0),cl.value&&(t.material.uniforms.pickKey.value=t.userData.pickId,t.material.uniformsNeedUpdate=!0)}}function md(n,t){let e=ie.clone(),i=innerWidth,s=innerHeight;e.setViewOffset(i,s,Math.round(n)-3,Math.round(t)-3,7,7);let r=Yi.children.filter(c=>c.visible&&(c.material?.transparent||!c.material?.uniforms?.picking)),o=Un.getRenderTarget();try{r.forEach(c=>c.visible=!1),cl.value=1,Un.setRenderTarget(Cf),Un.render(Yi,e),Un.readRenderTargetPixels(Cf,0,0,7,7,Jc)}finally{Un.setRenderTarget(o),cl.value=0,r.forEach(c=>c.visible=!0)}let a=0,l=99;for(let c=0;c<49;c++){let h=Jc[c*4]+256*Jc[4*c+1],u=(c%7-3)**2+(Math.floor(c/7)-3)**2;h&&u<l&&(a=h,l=u)}return a>=4096?{model:Hi,length:cd[a-4096]}:dr[a]}function Zi(n){if(!n||!xl.has(n.model)){Af.hidden=!0;return}let[t,e,i]=xl.get(n.model);Gt("animal").textContent=t,Gt("facts").textContent=e,Gt("measure").textContent=(i==="\uCD94\uC815 \uBCF5\uC6D0"||i==="\uAC00\uC0C1 \uC804\uC2DC"?i+"  \xB7  ":"")+(i==="\uB108\uBE44"?"\uC591 \uB0A0\uAC1C \uB108\uBE44":"\uBAB8\uAE38\uC774")+" \uC57D "+(n.length<1?Math.round(n.length*100)+" cm":Math.round(n.length*100)/100+" m"),Af.hidden=!1}Gt("dismiss").onclick=()=>Zi(null);var ke=null;async function Xx(){if(!ke){let e=new AudioContext,i=e.createGain();i.gain.value=0,i.connect(e.destination);let s=e.createBuffer(2,e.sampleRate*6,e.sampleRate);for(let c=0;c<2;c++){let h=s.getChannelData(c),u=0;for(let f=0;f<h.length;f++)u=.977*u+.064*(Math.random()-.5),h[f]=u}let r=e.createBufferSource(),o=e.createBiquadFilter();o.type="lowpass",o.frequency.value=415,r.buffer=s,r.loop=!0,r.connect(o).connect(i),r.start();let a=e.createOscillator(),l=e.createGain();a.frequency.value=.077,l.gain.value=135,a.connect(l).connect(o.frequency),a.start(),ke={ctx:e,master:i,enabled:!1,next:0,call:0}}let{ctx:n,master:t}=ke;await n.resume(),ke.enabled=!ke.enabled,t.gain.setTargetAtTime(ke.enabled?.68:0,n.currentTime,.09),Gt("sound").setAttribute("aria-pressed",ke.enabled),Gt("sound").title=ke.enabled?"\uC18C\uB9AC \uB044\uAE30 (M)":"\uC18C\uB9AC \uCF1C\uAE30 (M)",Gt("soundWave").setAttribute("d",ke.enabled?"M16 8q4 4 0 8m3-11q7 7 0 14":"M16 9l6 6m0-6-6 6"),ke.enabled||setTimeout(()=>{ke.enabled||n.suspend()},420),Cn()}Gt("sound").onclick=()=>Xx().catch(()=>{Gt("sound").title="\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB294 \uC624\uB514\uC624\uB97C \uC7AC\uC0DD\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4"});function qx(){if(!ke?.enabled)return;let{ctx:n,master:t}=ke,e=n.currentTime;function i(s,r,o,a,l,c){let h=n.createOscillator(),u=n.createGain();h.frequency.setValueAtTime(o,s),h.frequency.exponentialRampToValueAtTime(a,s+r*.46),h.frequency.exponentialRampToValueAtTime(l,s+r),u.gain.setValueAtTime(1e-5,s),u.gain.linearRampToValueAtTime(c,s+r*.22),u.gain.exponentialRampToValueAtTime(1e-5,s+r),h.connect(u).connect(t),h.start(s),h.stop(s+r+.03)}if(e>ke.next){ke.next=e+1.4+Math.random()*4;for(let s=0;s<4;s++){let r=315+Math.random()*610;i(e+.16*s,.115,r,1.29*r,1.34*r,.012)}}if(e>ke.call){let s=Pt(0,1,1-ie.position.distanceTo(_e(86.2,-3,2))/23);if(s>.08){for(let r=1;r<=3;r++)i(e,4.85,112*r,183*r,81*r,.069*s/(r*r)),i(e+3.06,3.06,229*r,137*r,106*r,.035*s/(r*r));ke.call=e+12+Math.random()*8}}}var Kc=matchMedia("(prefers-reduced-motion: reduce)").matches,Xi=!1,Ss=!1,_l=performance.now(),Rf,qi=0,$i=0,Ji=0,Nn=!0,Il=Gt("keys");function As(n){Il.hidden=!n,Gt("help").setAttribute("aria-expanded",String(n)),n&&Zi(null),Cn()}Gt("help").onclick=()=>As(Il.hidden);function wh(){ye=Pt(-1.78,1.78,ye)}var bs=Gt("lightMode"),ih=sh();bs.onchange=()=>{ih.set(+(bs.value==="dusk"),+(bs.value==="night")),bs.blur(),Nn=!0,Cn()};var vl=()=>Math.tan(ie.fov*xe/360)/Math.tan(45*xe/360),Yx=dr.slice(1).filter(n=>n.length>1||n.model===Rl||n.model===ch),ys=null;Gt("nearby").onclick=()=>{As(!1),Zi(ys)};function Zx(){let n=(de%Te+Te)%Te,t=n<15||n>=151?"\uC0B0\uD638 \uC815\uC6D0":n<50?"\uC0C1\uC5B4 \uD130\uB110":n<75?"\uACE0\uB300 \uBC14\uB2E4":n<98?"\uBA3C\uBC14\uB2E4":n<117?"\uACE0\uB300 \uBC14\uB2E4":n<145?"\uACE0\uB798 \uD574\uC5ED":"\uC0B0\uD638 \uC815\uC6D0";Gt("zone").textContent!==t&&(Gt("zone").textContent=t);let e=null,i=0,s=ie.getWorldDirection(Lt()),r=Lt();for(let o of Yx){if(!o.o.visible||!xl.has(o.model))continue;r.copy(o.o.position).sub(ie.position);let a=r.length(),l=s.dot(r.normalize());if(l<.86||a>32)continue;let c=(l-.85)*Math.sqrt(o.length/a)*(o===ys?1.18:1);c>i&&(i=c,e=o)}ys!==e&&(ys=e,Gt("nearby").hidden=!ys,Gt("nearby").textContent=ys?xl.get(ys.model)[0]:"")}function Kr(n){Jn=Pt(1,vl(),Jn*n),Nn=!0,Cn()}var Pl=new Set,Zn=new Map;function Cn(){document.body.classList.remove("quiet"),clearTimeout(Rf),!Xi&&Il.hidden&&(Rf=setTimeout(()=>document.body.classList.add("quiet"),4600))}function io(n){Xi=n,Gt("pause").setAttribute("aria-label",n?"\uC7AC\uC0DD":"\uC77C\uC2DC \uC815\uC9C0"),Gt("pause").title=(n?"\uC7AC\uC0DD":"\uC77C\uC2DC \uC815\uC9C0")+" (Space)",Gt("pause").querySelector("path").setAttribute("d",n?"M7 5v14l11-7z":"M8 5v14M16 5v14"),Cn()}function so(n){n&&(en=null),Ss=n,Gt("walk").setAttribute("aria-pressed",n),Gt("walk").querySelector("span").textContent=n?"\uC0B0\uCC45 \uC911\uC9C0":"\uC790\uB3D9 \uC0B0\uCC45",n&&(qi=0,ki=Vi=0,io(!1),cn=Math.atan2(L(cn),J(cn)),$i=Ji=0,Eh=!0),Cn()}function Th(){Vx(),Zi(null),As(!1),Jn=1,so(!1),de=nn=qi=ki=Vi=ye=cn=Wi=$i=Ji=0,Nn=!0}Gt("walk").onclick=()=>so(!Ss);Gt("pause").onclick=()=>io(!Xi);Gt("reset").onclick=Th;Gt("full").hidden=!document.fullscreenEnabled;Gt("full").hidden||(Gt("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen(),document.addEventListener("fullscreenchange",()=>{let n=document.fullscreenElement?"\uC804\uCCB4 \uD654\uBA74 \uC885\uB8CC":"\uC804\uCCB4 \uD654\uBA74";Gt("full").setAttribute("aria-label",n),Gt("full").title=n+" (F)",Gt("full").querySelector("path").setAttribute("d",document.fullscreenElement?"M4 9h5V4m6 0v5h5M9 20v-5H4m16 0h-5v5":"M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5")}));var ki=0,Vi=0,yl=0,Ml=0,Eh=!1,to=null;function gd(n){en=null,Ss&&so(!1),qi=Pt(-3,3,qi+n)}var ws=Gt("pad");function xd(n){if(n.pointerId!==to)return;let t=ws.getBoundingClientRect(),e=n.clientX-t.left-t.width/2,i=t.top+t.height/2-n.clientY,s=ae(33,Math.hypot(e,i));yl=e/s,Ml=i/s,Gt("knob").style.transform="translate("+33*yl+"px,"+-33*Ml+"px)"}ws.onpointerdown=n=>{to=n.pointerId,ws.setPointerCapture(to),gd(0),xd(n)};ws.onpointermove=xd;ws.onlostpointercapture=ws.onpointercancel=ws.onpointerup=n=>{to===n.pointerId&&(yl=Ml=0,to=null,Gt("knob").style.transform="")};function $x(n,t){let e=.026+cn-de/ct,i=-L(e)*n+J(e)*t,s=-J(e)*n-L(e)*t,r=de/ct,o=ct-(ct-ye)*J(r)+i,a=-(ct-ye)*L(r)+s,l=Math.atan2(-a,ct-o),c=Math.atan2(L(l-r),J(l-r));de+=ct*c,cn+=c,$i+=c,ye=ct-Math.hypot(o-ct,a),wh(),Nn=!0}xi.onwheel=n=>{n.preventDefault(),Kr(Le(Pt(-.36,.36,-n.deltaY*(n.deltaMode===1?.044:n.deltaMode===2?.55:.00165))))};function If(){let[n,t]=Zn.values();return ae(3,Math.hypot(n.x-t.x,n.y-t.y))}xi.onpointerdown=n=>{if(n.button===0){if(xi.setPointerCapture(n.pointerId),Zn.set(n.pointerId,{x:n.clientX,y:n.clientY,x0:n.clientX,y0:n.clientY,moved:!1}),Zn.size>1)for(let t of Zn.values())t.moved=!0;Cn()}};xi.onpointermove=n=>{let t=Zn.get(n.pointerId);if(!t)return;let e=n.clientX-t.x,i=n.clientY-t.y,s=Zn.size>1?If():0;if(Math.hypot(n.clientX-t.x0,n.clientY-t.y0)>5&&(t.moved=!0),t.x=n.clientX,t.y=n.clientY,s)Kr(If()/s);else if(t.moved){en=null,Eh=!1;let r=1.94/(innerHeight*zi);$i+=e*r,Ji=Pt(-1.66,1.34,Ji+i*r)}};xi.onlostpointercapture=xi.onpointercancel=n=>Zn.delete(n.pointerId);xi.onpointerup=n=>{let t=Zn.get(n.pointerId);Zn.delete(n.pointerId),t&&!t.moved&&Math.hypot(t.x0-n.clientX,t.y0-n.clientY)<6&&(As(!1),Zi(md(n.clientX,n.clientY)))};addEventListener("pointermove",Cn);for(let n of document.querySelectorAll("button"))n.addEventListener("click",t=>{t.detail&&n.blur()});addEventListener("keydown",n=>{n.target.tagName!=="SELECT"&&(n.altKey||n.ctrlKey||n.metaKey||(Cn(),!(n.code==="Space"&&document.activeElement.tagName==="BUTTON")&&(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyW","KeyS","Space"].includes(n.code)&&n.preventDefault(),!n.repeat&&(Pl.add(n.code),["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyW","KeyS","KeyA","KeyD"].includes(n.code)&&(gd(0),["ArrowUp","ArrowDown","KeyW","KeyS"].includes(n.code)&&(Vi+=["ArrowUp","KeyW"].includes(n.code)?.36:-.36),["ArrowLeft","ArrowRight","KeyA","KeyD"].includes(n.code)&&(ki+=["ArrowRight","KeyD"].includes(n.code)?.36:-.36)),n.code==="Enter"&&n.target.tagName!=="BUTTON"&&Zi(md(innerWidth/2,innerHeight/2)),n.code==="KeyL"&&(bs.selectedIndex=(bs.selectedIndex+1)%3,bs.onchange()),n.code==="KeyM"&&Gt("sound").click(),n.code==="Slash"&&As(Il.hidden),n.code==="Escape"&&(en=null,Zi(null),As(!1)),(n.code==="Equal"||n.code==="NumpadAdd")&&Kr(1.22),(n.code==="Minus"||n.code==="NumpadSubtract")&&Kr(1/1.22),n.code==="Digit0"&&Kr(1/Jn),n.code==="KeyG"&&so(!Ss),n.code==="Space"&&io(!Xi),n.code==="KeyR"&&Th(),n.code==="KeyF"&&document.fullscreenEnabled&&Gt("full").click()))))});addEventListener("keyup",n=>Pl.delete(n.code));addEventListener("blur",()=>{Pl.clear(),Zn.clear()});addEventListener("resize",()=>Nn=!0);var jc=0,rl=0,Ms=1,ol=0,al=0;function _d(n){let t=Pt(0,.1,(n-_l)*.001);_l=n,(Xi||document.hidden||t>=.1)&&(al=0);let e=De(.046,t+De(.003,al));al=Xi||document.hidden?0:Pt(0,.07,al+t-e);let i=!Xi&&!document.hidden;if(i&&(nn+=e,Ss&&(de+=e*.68,ye*=Le(-e*2.1)),jc++>8&&(rl+=t),jc===85)){let h=Ms;rl>1.93?(Ms=ae(.55,Ms*.86),ol=0):rl<1.34?++ol>=4&&(Ms=De(1,Ms*1.08),ol=0):ol=0,h!==Ms&&Sh(),rl=jc=0}let s=h=>Number(Pl.has(h)),r=Ml+s("ArrowUp")+s("KeyW")-s("ArrowDown")-s("KeyS"),o=yl+s("ArrowRight")+s("KeyD")-s("ArrowLeft")-s("KeyA");(r||o)&&(en=null);let l=(s("ShiftLeft")||s("ShiftRight")?3.8:1.97)/ae(1,Math.hypot(r,o));if(!Ss){let h=1-Le(-e*14);Vi=Yt(Vi,r*l,h),ki=Yt(ki,o*l,h),Ot(Vi)+Ot(ki)+Ot(qi)>5e-4&&$x(Vi*e+qi*h,ki*e),qi*=1-h}Ot(Jn-zi)>1e-5&&(zi=Yt(zi,Jn,Kc?1:1-Le(-e*13)),ie.zoom=zi,ie.updateProjectionMatrix(),Nn=!0),Qc.value.distanceToSquared(ih)>1e-6&&(Qc.value.lerp(ih,Kc?1:1-Le(-e*5)),Nn=!0),qx();let c=Kc?1:1-Le(-e*(Ss&&Eh?2.4:15));(i||Nn||Ot($i-cn)+Ot(Ji-Wi)>5e-5)&&(cn+=($i-cn)*c,Wi+=(Ji-Wi)*c,Wx(),Nn=!1),requestAnimationFrame(_d)}function Jx(n){let t=-1/0,e;for(let i of Al){let s=i(n),r=i(n+1.9),o=r.clone().sub(s).normalize(),a=Math.atan2(-s.z,ct-s.x),l=ct*a,c=ct-Math.hypot(s.x-ct,s.z),h=He+(Math.floor((l-He)/Ve)+.5)*Ve,u=ie.aspect<.87?.56:1.14,f=Pt(h-u,h+u,l+.82*Math.sign(o.dot(Lt(L(a),0,-J(a))))),d=Pt(-.92,1.28,(1.35-ie.aspect)*2.2-.54),g=_e(f,d,Es),x=s.clone().sub(g).normalize(),m=-2.35*Ot(i(n+.12).sub(s).normalize().y)-1.62*Ot(o.y)-Ot(s.y-2.05)-.87*Ot(r.y-2.05)-2.7*Ot(o.dot(x))-.75*Ot(c+5.55);m>t&&(t=m,e={station:f,side:d,route:i,target:s.lerp(r,Pt(.08,.36,ie.aspect*.24))})}return e}var vd=dr.slice(1).filter(n=>n.length>2);function Kx(n){let t=n===un,e=n===Mn,i=t?1.42:e?.76:1,s=t?3.35:e?1.86:2.79,r=1/0,o;for(let a of pl)if(a.model===n)for(let l=0;l<=78;l+=2){let c=nn+l;if(a.hunt&&c<=a.hunt.hit+14*i)continue;let h=c+4.65*i,u=h+ud({burst:s,tempo:i},0),f=a.basePath(u),d=a.basePath(u+.25).sub(a.basePath(u-.25)).normalize(),g=f.clone().addScaledVector(d,a.length*.455),x=ct-Math.hypot(g.x-ct,g.z),m=ct*Math.atan2(-g.z,ct-g.x),p=He+(Math.floor((m-He)/Ve)+.5)*Ve,S=_e(Pt(p-.95,p+.95,m),Math.sign(x)*1.2,Es),b=g.clone().sub(S),M=b.length();b.normalize();let T=Ot(x+(t?11.5:5.25))*.65+Ot(g.y-2.5)+4*Ot(d.y)+5*Ot(d.dot(b))+.035*l;if(!(T>=r)){for(let E of vd){if(E===a)continue;let A=E.basePath(h).sub(S),R=E.basePath(h+.18).sub(E.basePath(h-.18)).normalize();for(let _ of[-.34,0,.34]){let v=A.clone().addScaledVector(R,_*E.length);v.addScaledVector(b,-Pt(0,M,v.dot(b))),T+=ae(0,1.15+.13*E.length-v.length())*3}}T<r&&(r=T,o={start:c,fish:a})}}return o}function jx(n,t,e){let i=Gi(n,n.hit-.41*n.tempo),s=[n.aim,i.point,i.point.clone().addScaledVector(i.forward,-.19*n.fish.length),Gi(n,n.hit+.27*n.tempo).point],r=1/0,o=t;for(let a=-32;a<=32;a++){let l=t+.12*a,c=_e(l,e,Es),h=Ot(a)*.022;for(let u of s){let f=Lt(),d=0,g=1;for(let p=0;p<11;p++){let S=.5*(d+g);f.lerpVectors(c,u,S);let b=ct-Math.hypot(f.x-ct,f.z);b*b+(f.y-oh)**2>wf*wf?g=S:d=S}let x=ct*Math.atan2(-f.z,ct-f.x),m=Ot(x-He-Ve*Math.round((x-He)/Ve));h+=ae(0,1.18-m)**2*3.3}h<r&&(r=h,o=l)}return o}function Qx(n){let t=Fx[n];if(!t)return;let e=Kx(t);if(!e||(nn=e.start,pd(nn),ml=nn+30,en=dd(t,nn,e.fish),!en))return;let{aim:i}=en,s=ct*Math.atan2(-i.z,ct-i.x),r=en.forward.dot(Lt(L(s/ct),0,-J(s/ct))),o=s+(t===un?Math.sign(r)*5.85:0),a=He+(Math.floor((o-He)/Ve)+.5)*Ve;de=Pt(a-.95,a+.95,o),ye=Math.sign(ct-Math.hypot(i.x-ct,i.z))*(ie.aspect<.87?-.98:t===Mn?1.76:1.21),de=jx(en,o,ye),(ie.aspect>=.87||t===Mn)&&(Jn=t===Bn?1.17:vl()),yd(),io(!1),Nn=!0,Cn()}function yd(){let n=en,t=(nn-n.hit)/n.tempo;if(t>2.1){en=null;return}let e=Gi(n,nn),i=Pt(.035,.19,.105*ie.aspect)*(n.fish.model===un?.7:1),r=e.point.addScaledVector(e.forward,-i*n.fish.length+.47*(1-Tt(-2,0,t))).sub(_e(de,ye,Es)).normalize(),o=1-Tt(1.24,2.1,t),a=Math.atan2(-r.x,-r.z)+de/ct-.026-cn;cn=$i=cn+o*Math.atan2(L(a),J(a)),Wi=Ji=Yt(Wi,Pt(-1.43,1.34,Math.asin(r.y)-.17),o)}function t_(n){if(en=null,As(!1),Zi(null),Jn=1,n==="entry"){Th();return}if(so(!1),ye=qi=ki=Vi=0,n.startsWith("hunt-")){Qx(n.slice(5));return}let t;if(n==="ruin")de=6,t=Lt(-10.6,1.86,-7.19),ye=-1.51;else if(n==="bait")de=He+5.5*Ve,t=_e(31.7,-6.32,3.1),ye=-.45;else if(n==="reefFish")de=He+.5*Ve,t=_e(8.25,4.19,2.43),ye=.53;else if(n==="white"){let i=Jx(nn);de=i.station,ye=i.side,t=i.target}else{t=ll[n](nn);let i=Math.atan2(-t.z,ct-t.x),s=ct-Math.hypot(t.x-ct,t.z);if(de=i*ct,(n==="puff"||n==="mola")&&(ye=1.74*Math.sign(s)),n==="oar"&&(ye=-1.67),["blue","whale","mega","liv","orca"].includes(n)){de=He+(Math.floor((de-He)/Ve)+.5)*Ve,ye=(n==="orca"?-.38:n==="mega"?-.23:.09)+.8*Pt(0,1,(1.8-ie.aspect)*3.2);let o=ll[n](nn+.05).sub(t).normalize(),a=vd.find(d=>d.route===ll[n]).length;if((n==="mega"||n==="liv")&&(n==="liv"&&(ye=Pt(.42,1.74,.55+4*(1.86-ie.aspect))),ie.aspect<1.2)){let d=t.clone().addScaledVector(o,a*.405),g=ct*Math.atan2(-d.z,ct-d.x);de=He+(Math.floor((g-He)/Ve)+.5)*Ve}let l=_e(de,ye,Es),c=t.clone().addScaledVector(o,a*.5).distanceTo(l),h=t.clone().addScaledVector(o,-a*.5).distanceTo(l),u=.5*(h-c)/(c+h),f=Pt(0,1,(1.55-ie.aspect)*1.1);t.addScaledVector(o,Yt(u+(n==="mega"?.042:0),.389,f)*a)}["hammer","tip","ray"].includes(n)&&(ye=Pt(-1.41,1.41,s*.6),Ot(s)<2.5&&(de-=1.76)),n==="mola"&&(ye=-.83),n==="turtle"&&(ye=Math.sign(s)*1.72,de-=1.09),n==="hammer"&&(de-=1.23),n==="tip"&&(ye=Pt(-1.74,1.74,s*.79));let r=Math.round((de-He)/Ve)*Ve+He-de;Ot(r)<.61&&(de-=Math.sign(r||1)*(.61-Ot(r)))}wh();let e=t.clone().sub(_e(de,ye,Es));cn=$i=Math.atan2(-e.x,-e.z)+de/ct-.026,Wi=Ji=Pt(-1.43,1.34,Math.asin(e.y/e.length())-.17),Nn=!0,Cn()}Gt("stops").onchange=n=>{let t=n.target.value;t&&t_(t),n.target.selectedIndex=0,n.target.blur()};io(Xi);Sh();vx.then(()=>{_l=performance.now(),_d(_l),Gt("loading").hidden=!0,Cn()}).catch(n=>{Gt("loading").hidden=!0,Gt("fail").textContent="\uC7A5\uBA74\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uD398\uC774\uC9C0\uB97C \uC0C8\uB85C\uACE0\uCE68\uD574 \uC8FC\uC138\uC694.",Gt("fail").hidden=!1,console.error(n)});})();
