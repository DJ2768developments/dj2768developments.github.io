(()=>{var Ah=0,fl=1,Ch=2;var ul=1,Rh=2,ai=3,_i=0,fn=1,ci=2,Ei=0,yi=1,ar=2,dl=3,pl=4,Ih=5,Oi=100,Ph=101,Lh=102,Dh=103,Uh=104,Nh=200,Fh=201,Oh=202,Bh=203,Bo=204,zo=205,zh=206,Vh=207,Hh=208,Gh=209,Wh=210,kh=211,Xh=212,qh=213,Yh=214,ga=0,xa=1,_a=2,tr=3,ya=4,va=5,ba=6,Ma=7,$s=0,Zh=1,Jh=2,Ti=0,$h=1,Kh=2,jh=3,Qh=4,tf=5,ef=6,wa=7;var ml=300,cr=301,lr=302,Sa=303,Ea=304,Ks=306,Vo=1e3,Fi=1001,Ho=1002,An=1003,nf=1004;var js=1005;var Zn=1006,Ta=1007;var Gi=1008;var $n=1009,gl=1010,xl=1011,Yr=1012,Aa=1013,Wi=1014,Kn=1015,Zr=1016,Ca=1017,Ra=1018,Jr=1020,_l=35902,yl=35899,vl=1021,bl=1022,Wn=1023,Br=1026,$r=1027,Ia=1028,Pa=1029,Ml=1030,La=1031;var Da=1033,Qs=33776,to=33777,eo=33778,no=33779,Ua=35840,Na=35841,Fa=35842,Oa=35843,Ba=36196,za=37492,Va=37496,Ha=37808,Ga=37809,Wa=37810,ka=37811,Xa=37812,qa=37813,Ya=37814,Za=37815,Ja=37816,$a=37817,Ka=37818,ja=37819,Qa=37820,tc=37821,ec=36492,nc=36494,ic=36495,rc=36283,sc=36284,oc=36285,ac=36286;var vs=2300,Go=2301,Oo=2302,Qc=2400,tl=2401,el=2402;var rf=3200,sf=3201;var io=0,of=1,Ai="",Nn="srgb",er="srgb-linear",bs="linear",Ae="srgb";var ji=7680;var nl=519,af=512,cf=513,lf=514,wl=515,hf=516,ff=517,uf=518,df=519,il=35044,Sl=35048;var El="300 es",Yn=2e3,Ms=2001;var vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ec=Math.PI/180,Wo=180/Math.PI;function Kr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function uu(i,t){return(i%t+t)%t}function Tc(i,t,e){return(1-e)*i+e*t}function ls(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function En(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var bt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bi=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],l=n[r+1],h=n[r+2],f=n[r+3],p=s[o+0],u=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=u,t[e+2]=g,t[e+3]=x;return}if(f!==x||c!==p||l!==u||h!==g){let m=1-a,d=c*p+l*u+h*g+f*x,y=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){let A=Math.sqrt(b),T=Math.atan2(A,d*y);m=Math.sin(m*T)/A,a=Math.sin(a*T)/A}let _=a*y;if(c=c*m+p*_,l=l*m+u*_,h=h*m+g*_,f=f*m+x*_,m===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=A,l*=A,h*=A,f*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],h=n[r+3],f=s[o],p=s[o+1],u=s[o+2],g=s[o+3];return t[e]=a*g+h*f+c*u-l*p,t[e+1]=c*g+h*p+l*f-a*u,t[e+2]=l*g+h*u+a*p-c*f,t[e+3]=h*g-a*f-c*p-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(r/2),f=a(s/2),p=c(n/2),u=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=p*h*f+l*u*g,this._y=l*u*f-p*h*g,this._z=l*h*g+p*u*f,this._w=l*h*f-p*u*g;break;case"YXZ":this._x=p*h*f+l*u*g,this._y=l*u*f-p*h*g,this._z=l*h*g-p*u*f,this._w=l*h*f+p*u*g;break;case"ZXY":this._x=p*h*f-l*u*g,this._y=l*u*f+p*h*g,this._z=l*h*g+p*u*f,this._w=l*h*f-p*u*g;break;case"ZYX":this._x=p*h*f-l*u*g,this._y=l*u*f+p*h*g,this._z=l*h*g-p*u*f,this._w=l*h*f+p*u*g;break;case"YZX":this._x=p*h*f+l*u*g,this._y=l*u*f+p*h*g,this._z=l*h*g-p*u*f,this._w=l*h*f-p*u*g;break;case"XZY":this._x=p*h*f-l*u*g,this._y=l*u*f-p*h*g,this._z=l*h*g+p*u*f,this._w=l*h*f+p*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],p=n+a+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-c)*u,this._y=(s-l)*u,this._z=(o-r)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(r+o)/u,this._z=(s+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(s-l)/u,this._x=(r+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-r)/u,this._x=(s+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-r*a,this._w=o*h-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*r+e*this._y,this._z=u*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=r*f+this._y*p,this._z=s*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*n),h=2*(a*e-s*r),f=2*(s*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-s*f,this.z=r+c*f+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ac.copy(this).projectOnVector(t),this.sub(Ac)}reflect(t){return this.sub(Ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ac=new U,eh=new bi,ae=class i{constructor(t,e,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l)}set(t,e,n,r,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],p=n[2],u=n[5],g=n[8],x=r[0],m=r[3],d=r[6],y=r[1],b=r[4],_=r[7],A=r[2],T=r[5],P=r[8];return s[0]=o*x+a*y+c*A,s[3]=o*m+a*b+c*T,s[6]=o*d+a*_+c*P,s[1]=l*x+h*y+f*A,s[4]=l*m+h*b+f*T,s[7]=l*d+h*_+f*P,s[2]=p*x+u*y+g*A,s[5]=p*m+u*b+g*T,s[8]=p*d+u*_+g*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*s*h+n*a*c+r*s*l-r*o*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,p=a*c-h*s,u=l*s-o*c,g=e*f+n*p+r*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(r*l-h*n)*x,t[2]=(a*n-r*o)*x,t[3]=p*x,t[4]=(h*e-r*c)*x,t[5]=(r*s-a*e)*x,t[6]=u*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Cc.makeScale(t,e)),this}rotate(t){return this.premultiply(Cc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Cc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Cc=new ae;function Tl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pf(){let i=ws("canvas");return i.style.display="block",i}var nh={};function zr(i){i in nh||(nh[i]=!0,console.warn(i))}function mf(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var ih=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rh=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function du(){let i={enabled:!0,workingColorSpace:er,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ae&&(r.r=xi(r.r),r.g=xi(r.g),r.b=xi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ae&&(r.r=Or(r.r),r.g=Or(r.g),r.b=Or(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ai?bs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return zr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return zr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[er]:{primaries:t,whitePoint:n,transfer:bs,toXYZ:ih,fromXYZ:rh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:ih,fromXYZ:rh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),i}var Me=du();function xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Sr,ko=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Sr===void 0&&(Sr=ws("canvas")),Sr.width=t.width,Sr.height=t.height;let r=Sr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Sr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ws("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=xi(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xi(e[n]/255)*255):e[n]=xi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pu=0,Vr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=Kr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Rc(r[o].image)):s.push(Rc(r[o]))}else s=Rc(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function Rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mu=0,Ic=new U,bn=class i extends vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Fi,r=Fi,s=Zn,o=Gi,a=Wn,c=$n,l=i.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=Kr(),this.name="",this.source=new Vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ic).x}get height(){return this.source.getSize(Ic).y}get depth(){return this.source.getSize(Ic).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ml)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vo:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case Ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vo:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case Ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=ml;bn.DEFAULT_ANISOTROPY=1;var Te=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,c=t.elements,l=c[0],h=c[4],f=c[8],p=c[1],u=c[5],g=c[9],x=c[2],m=c[6],d=c[10];if(Math.abs(h-p)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,_=(u+1)/2,A=(d+1)/2,T=(h+p)/4,P=(f+x)/4,D=(g+m)/4;return b>_&&b>A?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=T/n,s=P/n):_>A?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=T/r,s=D/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=P/s,r=D/s),this.set(n,r,s,e),this}let y=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-x)/y,this.z=(p-h)/y,this.w=Math.acos((l+u+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xo=class extends vi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);let r={width:t,height:e,depth:n.depth},s=new bn(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Vr(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends Xo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ss=class extends bn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qo=class extends bn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,kn):kn.fromBufferAttribute(s,o),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mo.copy(n.boundingBox)),mo.applyMatrix4(t.matrixWorld),this.union(mo)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hs),go.subVectors(this.max,hs),Er.subVectors(t.a,hs),Tr.subVectors(t.b,hs),Ar.subVectors(t.c,hs),Ri.subVectors(Tr,Er),Ii.subVectors(Ar,Tr),Zi.subVectors(Er,Ar);let e=[0,-Ri.z,Ri.y,0,-Ii.z,Ii.y,0,-Zi.z,Zi.y,Ri.z,0,-Ri.x,Ii.z,0,-Ii.x,Zi.z,0,-Zi.x,-Ri.y,Ri.x,0,-Ii.y,Ii.x,0,-Zi.y,Zi.x,0];return!Pc(e,Er,Tr,Ar,go)||(e=[1,0,0,0,1,0,0,0,1],!Pc(e,Er,Tr,Ar,go))?!1:(xo.crossVectors(Ri,Ii),e=[xo.x,xo.y,xo.z],Pc(e,Er,Tr,Ar,go))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ui=[new U,new U,new U,new U,new U,new U,new U,new U],kn=new U,mo=new ri,Er=new U,Tr=new U,Ar=new U,Ri=new U,Ii=new U,Zi=new U,hs=new U,go=new U,xo=new U,Ji=new U;function Pc(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ji.fromArray(i,s);let a=r.x*Math.abs(Ji.x)+r.y*Math.abs(Ji.y)+r.z*Math.abs(Ji.z),c=t.dot(Ji),l=e.dot(Ji),h=n.dot(Ji);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var gu=new ri,fs=new U,Lc=new U,Bi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):gu.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fs.subVectors(t,this.center);let e=fs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(fs,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fs.copy(t.center).add(Lc)),this.expandByPoint(fs.copy(t.center).sub(Lc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},di=new U,Dc=new U,_o=new U,Pi=new U,Uc=new U,yo=new U,Nc=new U,Yo=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Dc.copy(t).add(e).multiplyScalar(.5),_o.copy(e).sub(t).normalize(),Pi.copy(this.origin).sub(Dc);let s=t.distanceTo(e)*.5,o=-this.direction.dot(_o),a=Pi.dot(this.direction),c=-Pi.dot(_o),l=Pi.lengthSq(),h=Math.abs(1-o*o),f,p,u,g;if(h>0)if(f=o*c-a,p=o*a-c,g=s*h,f>=0)if(p>=-g)if(p<=g){let x=1/h;f*=x,p*=x,u=f*(f+o*p+2*a)+p*(o*f+p+2*c)+l}else p=s,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*c)+l;else p=-s,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*c)+l;else p<=-g?(f=Math.max(0,-(-o*s+a)),p=f>0?-s:Math.min(Math.max(-s,-c),s),u=-f*f+p*(p+2*c)+l):p<=g?(f=0,p=Math.min(Math.max(-s,-c),s),u=p*(p+2*c)+l):(f=Math.max(0,-(o*s+a)),p=f>0?s:Math.min(Math.max(-s,-c),s),u=-f*f+p*(p+2*c)+l);else p=o>0?-s:s,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Dc).addScaledVector(_o,p),u}intersectSphere(t,e){di.subVectors(t.center,this.origin);let n=di.dot(this.direction),r=di.dot(di)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,r=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,r=(t.min.x-p.x)*l),h>=0?(s=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(s=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,r,s){Uc.subVectors(e,t),yo.subVectors(n,t),Nc.crossVectors(Uc,yo);let o=this.direction.dot(Nc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Pi.subVectors(this.origin,t);let c=a*this.direction.dot(yo.crossVectors(Pi,yo));if(c<0)return null;let l=a*this.direction.dot(Uc.cross(Pi));if(l<0||c+l>o)return null;let h=-a*Pi.dot(Nc);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ce=class i{constructor(t,e,n,r,s,o,a,c,l,h,f,p,u,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l,h,f,p,u,g,x,m)}set(t,e,n,r,s,o,a,c,l,h,f,p,u,g,x,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=p,d[3]=u,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,r=1/Cr.setFromMatrixColumn(t,0).length(),s=1/Cr.setFromMatrixColumn(t,1).length(),o=1/Cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let p=o*h,u=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+g*l,e[5]=p-x*l,e[9]=-a*c,e[2]=x-p*l,e[6]=g+u*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*h,u=c*f,g=l*h,x=l*f;e[0]=p+x*a,e[4]=g*a-u,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=x+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*h,u=c*f,g=l*h,x=l*f;e[0]=p-x*a,e[4]=-o*f,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=x-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*h,u=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=g*l-u,e[8]=p*l+x,e[1]=c*f,e[5]=x*l+p,e[9]=u*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,u=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-p*f,e[8]=g*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+g,e[10]=p-x*f}else if(t.order==="XZY"){let p=o*c,u=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=p*f+x,e[5]=o*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=a*h,e[10]=x*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xu,t,_u)}lookAt(t,e,n){let r=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Li.crossVectors(n,Dn),Li.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Li.crossVectors(n,Dn)),Li.normalize(),vo.crossVectors(Dn,Li),r[0]=Li.x,r[4]=vo.x,r[8]=Dn.x,r[1]=Li.y,r[5]=vo.y,r[9]=Dn.y,r[2]=Li.z,r[6]=vo.z,r[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],p=n[9],u=n[13],g=n[2],x=n[6],m=n[10],d=n[14],y=n[3],b=n[7],_=n[11],A=n[15],T=r[0],P=r[4],D=r[8],w=r[12],M=r[1],I=r[5],O=r[9],G=r[13],K=r[2],Y=r[6],J=r[10],ht=r[14],k=r[3],at=r[7],gt=r[11],Et=r[15];return s[0]=o*T+a*M+c*K+l*k,s[4]=o*P+a*I+c*Y+l*at,s[8]=o*D+a*O+c*J+l*gt,s[12]=o*w+a*G+c*ht+l*Et,s[1]=h*T+f*M+p*K+u*k,s[5]=h*P+f*I+p*Y+u*at,s[9]=h*D+f*O+p*J+u*gt,s[13]=h*w+f*G+p*ht+u*Et,s[2]=g*T+x*M+m*K+d*k,s[6]=g*P+x*I+m*Y+d*at,s[10]=g*D+x*O+m*J+d*gt,s[14]=g*w+x*G+m*ht+d*Et,s[3]=y*T+b*M+_*K+A*k,s[7]=y*P+b*I+_*Y+A*at,s[11]=y*D+b*O+_*J+A*gt,s[15]=y*w+b*G+_*ht+A*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],p=t[10],u=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+s*c*f-r*l*f-s*a*p+n*l*p+r*a*u-n*c*u)+x*(+e*c*u-e*l*p+s*o*p-r*o*u+r*l*h-s*c*h)+m*(+e*l*f-e*a*u-s*o*f+n*o*u+s*a*h-n*l*h)+d*(-r*a*h-e*c*f+e*a*p+r*o*f-n*o*p+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],p=t[10],u=t[11],g=t[12],x=t[13],m=t[14],d=t[15],y=f*m*l-x*p*l+x*c*u-a*m*u-f*c*d+a*p*d,b=g*p*l-h*m*l-g*c*u+o*m*u+h*c*d-o*p*d,_=h*x*l-g*f*l+g*a*u-o*x*u-h*a*d+o*f*d,A=g*f*c-h*x*c-g*a*p+o*x*p+h*a*m-o*f*m,T=e*y+n*b+r*_+s*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/T;return t[0]=y*P,t[1]=(x*p*s-f*m*s-x*r*u+n*m*u+f*r*d-n*p*d)*P,t[2]=(a*m*s-x*c*s+x*r*l-n*m*l-a*r*d+n*c*d)*P,t[3]=(f*c*s-a*p*s-f*r*l+n*p*l+a*r*u-n*c*u)*P,t[4]=b*P,t[5]=(h*m*s-g*p*s+g*r*u-e*m*u-h*r*d+e*p*d)*P,t[6]=(g*c*s-o*m*s-g*r*l+e*m*l+o*r*d-e*c*d)*P,t[7]=(o*p*s-h*c*s+h*r*l-e*p*l-o*r*u+e*c*u)*P,t[8]=_*P,t[9]=(g*f*s-h*x*s-g*n*u+e*x*u+h*n*d-e*f*d)*P,t[10]=(o*x*s-g*a*s+g*n*l-e*x*l-o*n*d+e*a*d)*P,t[11]=(h*a*s-o*f*s-h*n*l+e*f*l+o*n*u-e*a*u)*P,t[12]=A*P,t[13]=(h*x*r-g*f*r+g*n*p-e*x*p-h*n*m+e*f*m)*P,t[14]=(g*a*r-o*x*r-g*n*c+e*x*c+o*n*m-e*a*m)*P,t[15]=(o*f*r-h*a*r+h*n*c-e*f*c-o*n*p+e*a*p)*P,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+n,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,f=a+a,p=s*l,u=s*h,g=s*f,x=o*h,m=o*f,d=a*f,y=c*l,b=c*h,_=c*f,A=n.x,T=n.y,P=n.z;return r[0]=(1-(x+d))*A,r[1]=(u+_)*A,r[2]=(g-b)*A,r[3]=0,r[4]=(u-_)*T,r[5]=(1-(p+d))*T,r[6]=(m+y)*T,r[7]=0,r[8]=(g+b)*P,r[9]=(m-y)*P,r[10]=(1-(p+x))*P,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements,s=Cr.set(r[0],r[1],r[2]).length(),o=Cr.set(r[4],r[5],r[6]).length(),a=Cr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Xn.copy(this);let l=1/s,h=1/o,f=1/a;return Xn.elements[0]*=l,Xn.elements[1]*=l,Xn.elements[2]*=l,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=f,Xn.elements[9]*=f,Xn.elements[10]*=f,e.setFromRotationMatrix(Xn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=Yn,c=!1){let l=this.elements,h=2*s/(e-t),f=2*s/(n-r),p=(e+t)/(e-t),u=(n+r)/(n-r),g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===Yn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Ms)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=Yn,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-r),p=-(e+t)/(e-t),u=-(n+r)/(n-r),g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===Yn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===Ms)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Cr=new U,Xn=new Ce,xu=new U(0,0,0),_u=new U(1,1,1),Li=new U,vo=new U,Dn=new U,sh=new Ce,oh=new bi,Fn=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],f=r[2],p=r[6],u=r[10];switch(e){case"XYZ":this._y=Math.asin(ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ue(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ue(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return oh.setFromEuler(this),this.setFromQuaternion(oh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Es=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yu=0,ah=new U,Rr=new bi,pi=new Ce,bo=new U,us=new U,vu=new U,bu=new bi,ch=new U(1,0,0),lh=new U(0,1,0),hh=new U(0,0,1),fh={type:"added"},Mu={type:"removed"},Ir={type:"childadded",child:null},Fc={type:"childremoved",child:null},Ke=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Fn,n=new bi,r=new U(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ce},normalMatrix:{value:new ae}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.premultiply(Rr),this}rotateX(t){return this.rotateOnAxis(ch,t)}rotateY(t){return this.rotateOnAxis(lh,t)}rotateZ(t){return this.rotateOnAxis(hh,t)}translateOnAxis(t,e){return ah.copy(t).applyQuaternion(this.quaternion),this.position.add(ah.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ch,t)}translateY(t){return this.translateOnAxis(lh,t)}translateZ(t){return this.translateOnAxis(hh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?bo.copy(t):bo.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(us,bo,this.up):pi.lookAt(bo,us,this.up),this.quaternion.setFromRotationMatrix(pi),r&&(pi.extractRotation(r.matrixWorld),Rr.setFromRotationMatrix(pi),this.quaternion.premultiply(Rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fh),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mu),Fc.child=t,this.dispatchEvent(Fc),Fc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fh),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,t,vu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,bu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),p=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};Ke.DEFAULT_UP=new U(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qn=new U,mi=new U,Oc=new U,gi=new U,Pr=new U,Lr=new U,uh=new U,Bc=new U,zc=new U,Vc=new U,Hc=new Te,Gc=new Te,Wc=new Te,Ni=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),qn.subVectors(t,e),r.cross(qn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){qn.subVectors(r,e),mi.subVectors(n,e),Oc.subVectors(t,e);let o=qn.dot(qn),a=qn.dot(mi),c=qn.dot(Oc),l=mi.dot(mi),h=mi.dot(Oc),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;let p=1/f,u=(l*c-a*h)*p,g=(o*h-a*c)*p;return s.set(1-u-g,g,u)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,gi.x),c.addScaledVector(o,gi.y),c.addScaledVector(a,gi.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return Hc.setScalar(0),Gc.setScalar(0),Wc.setScalar(0),Hc.fromBufferAttribute(t,e),Gc.fromBufferAttribute(t,n),Wc.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Hc,s.x),o.addScaledVector(Gc,s.y),o.addScaledVector(Wc,s.z),o}static isFrontFacing(t,e,n,r){return qn.subVectors(n,e),mi.subVectors(t,e),qn.cross(mi).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),qn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,a;Pr.subVectors(r,n),Lr.subVectors(s,n),Bc.subVectors(t,n);let c=Pr.dot(Bc),l=Lr.dot(Bc);if(c<=0&&l<=0)return e.copy(n);zc.subVectors(t,r);let h=Pr.dot(zc),f=Lr.dot(zc);if(h>=0&&f<=h)return e.copy(r);let p=c*f-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Pr,o);Vc.subVectors(t,s);let u=Pr.dot(Vc),g=Lr.dot(Vc);if(g>=0&&u<=g)return e.copy(s);let x=u*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Lr,a);let m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return uh.subVectors(s,r),a=(f-h)/(f-h+(u-g)),e.copy(r).addScaledVector(uh,a);let d=1/(m+x+p);return o=x*d,a=p*d,e.copy(n).addScaledVector(Pr,o).addScaledVector(Lr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function kc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Me.workingColorSpace){if(t=uu(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=kc(o,s,t+1/3),this.g=kc(o,s,t),this.b=kc(o,s,t-1/3)}return Me.colorSpaceToWorking(this,r),this}setStyle(t,e=Nn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){let n=gf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xi(t.r),this.g=xi(t.g),this.b=xi(t.b),this}copyLinearToSRGB(t){return this.r=Or(t.r),this.g=Or(t.g),this.b=Or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return Me.workingToColorSpace(pn.copy(this),t),Math.round(ue(pn.r*255,0,255))*65536+Math.round(ue(pn.g*255,0,255))*256+Math.round(ue(pn.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(pn.copy(this),e);let n=pn.r,r=pn.g,s=pn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Nn){Me.workingToColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,r=pn.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(Mo);let n=Tc(Di.h,Mo.h,e),r=Tc(Di.s,Mo.s,e),s=Tc(Di.l,Mo.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new te;te.NAMES=gf;var wu=0,si=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=Kr(),this.name="",this.type="Material",this.blending=yi,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bo,this.blendDst=zo,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==yi&&(n.blending=this.blending),this.side!==_i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Bo&&(n.blendSrc=this.blendSrc),this.blendDst!==zo&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==tr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},mn=class extends si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=$s,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var tn=new U,wo=new bt,Su=0,Tn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Su++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=il,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wo.fromBufferAttribute(this,e),wo.applyMatrix3(t),this.setXY(e,wo.x,wo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ls(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=En(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ls(e,this.array)),e}setX(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ls(e,this.array)),e}setY(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ls(e,this.array)),e}setZ(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ls(e,this.array)),e}setW(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=En(e,this.array),n=En(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=En(e,this.array),n=En(n,this.array),r=En(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=En(e,this.array),n=En(n,this.array),r=En(r,this.array),s=En(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==il&&(t.usage=this.usage),t}};var Ts=class extends Tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var As=class extends Tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var be=class extends Tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Eu=0,Gn=new Ce,Xc=new Ke,Dr=new U,Un=new ri,ds=new ri,ln=new U,hn=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tl(t)?As:Ts)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ae().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return Xc.lookAt(t),Xc.updateMatrix(),this.applyMatrix4(Xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new be(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];Un.setFromBufferAttribute(s),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];ds.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(Un.min,ds.min),Un.expandByPoint(ln),ln.addVectors(Un.max,ds.max),Un.expandByPoint(ln)):(Un.expandByPoint(ds.min),Un.expandByPoint(ds.max))}Un.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)ln.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(ln));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ln.fromBufferAttribute(a,l),c&&(Dr.fromBufferAttribute(t,l),ln.add(Dr)),r=Math.max(r,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new U,c[D]=new U;let l=new U,h=new U,f=new U,p=new bt,u=new bt,g=new bt,x=new U,m=new U;function d(D,w,M){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,M),p.fromBufferAttribute(s,D),u.fromBufferAttribute(s,w),g.fromBufferAttribute(s,M),h.sub(l),f.sub(l),u.sub(p),g.sub(p);let I=1/(u.x*g.y-g.x*u.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(I),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(I),a[D].add(x),a[w].add(x),a[M].add(x),c[D].add(m),c[w].add(m),c[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let D=0,w=y.length;D<w;++D){let M=y[D],I=M.start,O=M.count;for(let G=I,K=I+O;G<K;G+=3)d(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let b=new U,_=new U,A=new U,T=new U;function P(D){A.fromBufferAttribute(r,D),T.copy(A);let w=a[D];b.copy(w),b.sub(A.multiplyScalar(A.dot(w))).normalize(),_.crossVectors(T,w);let I=_.dot(c[D])<0?-1:1;o.setXYZW(D,b.x,b.y,b.z,I)}for(let D=0,w=y.length;D<w;++D){let M=y[D],I=M.start,O=M.count;for(let G=I,K=I+O;G<K;G+=3)P(t.getX(G+0)),P(t.getX(G+1)),P(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let r=new U,s=new U,o=new U,a=new U,c=new U,l=new U,h=new U,f=new U;if(t)for(let p=0,u=t.count;p<u;p+=3){let g=t.getX(p+0),x=t.getX(p+1),m=t.getX(p+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,u=e.count;p<u;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,p=new l.constructor(c.length*h),u=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?u=c[x]*a.data.stride+a.offset:u=c[x]*h;for(let d=0;d<h;d++)p[g++]=l[u++]}return new Tn(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=t(c,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,f=l.length;h<f;h++){let p=l[h],u=t(p,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,p=l.length;f<p;f++){let u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(r[c]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],f=s[l];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dh=new Ce,$i=new Yo,So=new Bi,ph=new U,Eo=new U,To=new U,Ao=new U,qc=new U,Co=new U,mh=new U,Ro=new U,pe=class extends Ke{constructor(t=new hn,e=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){Co.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],f=s[c];h!==0&&(qc.fromBufferAttribute(f,t),o?Co.addScaledVector(qc,h):Co.addScaledVector(qc.sub(e),h))}e.add(Co)}return e}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(s),$i.copy(t.ray).recast(t.near),!(So.containsPoint($i.origin)===!1&&($i.intersectSphere(So,ph)===null||$i.origin.distanceToSquared(ph)>(t.far-t.near)**2))&&(dh.copy(s).invert(),$i.copy(t.ray).applyMatrix4(dh),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,p=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=o[m.materialIndex],y=Math.max(m.start,u.start),b=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let _=y,A=b;_<A;_+=3){let T=a.getX(_),P=a.getX(_+1),D=a.getX(_+2);r=Io(this,d,t,n,l,h,f,T,P,D),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=g,d=x;m<d;m+=3){let y=a.getX(m),b=a.getX(m+1),_=a.getX(m+2);r=Io(this,o,t,n,l,h,f,y,b,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=o[m.materialIndex],y=Math.max(m.start,u.start),b=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let _=y,A=b;_<A;_+=3){let T=_,P=_+1,D=_+2;r=Io(this,d,t,n,l,h,f,T,P,D),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let m=g,d=x;m<d;m+=3){let y=m,b=m+1,_=m+2;r=Io(this,o,t,n,l,h,f,y,b,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function Tu(i,t,e,n,r,s,o,a){let c;if(t.side===fn?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===_i,a),c===null)return null;Ro.copy(a),Ro.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ro);return l<e.near||l>e.far?null:{distance:l,point:Ro.clone(),object:i}}function Io(i,t,e,n,r,s,o,a,c,l){i.getVertexPosition(a,Eo),i.getVertexPosition(c,To),i.getVertexPosition(l,Ao);let h=Tu(i,t,e,n,Eo,To,Ao,mh);if(h){let f=new U;Ni.getBarycoord(mh,Eo,To,Ao,f),r&&(h.uv=Ni.getInterpolatedAttribute(r,a,c,l,f,new bt)),s&&(h.uv1=Ni.getInterpolatedAttribute(s,a,c,l,f,new bt)),o&&(h.normal=Ni.getInterpolatedAttribute(o,a,c,l,f,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new U,materialIndex:0};Ni.getNormal(Eo,To,Ao,p.normal),h.face=p,h.barycoord=f}return h}var en=class i extends hn{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],f=[],p=0,u=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,r,o,2),g("x","z","y",1,-1,t,n,-e,r,o,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(f,2));function g(x,m,d,y,b,_,A,T,P,D,w){let M=_/P,I=A/D,O=_/2,G=A/2,K=T/2,Y=P+1,J=D+1,ht=0,k=0,at=new U;for(let gt=0;gt<J;gt++){let Et=gt*I-G;for(let Wt=0;Wt<Y;Wt++){let Yt=Wt*M-O;at[x]=Yt*y,at[m]=Et*b,at[d]=K,l.push(at.x,at.y,at.z),at[x]=0,at[m]=0,at[d]=T>0?1:-1,h.push(at.x,at.y,at.z),f.push(Wt/P),f.push(1-gt/D),ht+=1}}for(let gt=0;gt<D;gt++)for(let Et=0;Et<P;Et++){let Wt=p+Et+Y*gt,Yt=p+Et+Y*(gt+1),jt=p+(Et+1)+Y*(gt+1),kt=p+(Et+1)+Y*gt;c.push(Wt,Yt,kt),c.push(Yt,jt,kt),k+=6}a.addGroup(u,k,w),u+=k,p+=ht}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function hr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let n=hr(i[e]);for(let r in n)t[r]=n[r]}return t}function Au(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Al(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var xf={clone:hr,merge:gn},Cu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ru=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cu,this.fragmentShader=Ru,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hr(t.uniforms),this.uniformsGroups=Au(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Cs=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new U,gh=new bt,xh=new bt,rn=class extends Cs{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ec*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wo*2*Math.atan(Math.tan(Ec*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,gh,xh),e.subVectors(xh,gh)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ec*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ur=-90,Nr=1,Zo=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new rn(Ur,Nr,t,e);r.layers=this.layers,this.add(r);let s=new rn(Ur,Nr,t,e);s.layers=this.layers,this.add(s);let o=new rn(Ur,Nr,t,e);o.layers=this.layers,this.add(o);let a=new rn(Ur,Nr,t,e);a.layers=this.layers,this.add(a);let c=new rn(Ur,Nr,t,e);c.layers=this.layers,this.add(c);let l=new rn(Ur,Nr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ms)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,c),t.setRenderTarget(n,4,r),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,r),t.render(e,h),t.setRenderTarget(f,p,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Rs=class extends bn{constructor(t=[],e=cr,n,r,s,o,a,c,l,h){super(t,e,n,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jo=class extends ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Rs(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new en(5,5,5),s=new Jn({name:"CubemapFromEquirect",uniforms:hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Ei});s.uniforms.tEquirect.value=e;let o=new pe(r,s),a=e.minFilter;return e.minFilter===Gi&&(e.minFilter=Zn),new Zo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},$e=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Iu={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),d=this._getHandJoint(l,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,g=.005;l.inputState.pinching&&p>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Iu)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Is=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new te(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Mi=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var $o=class extends bn{constructor(t=null,e=1,n=1,r,s,o,a,c,l=An,h=An,f,p){super(null,o,a,c,l,h,r,s,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ps=class extends Tn{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fr=new Ce,_h=new Ce,Po=[],yh=new ri,Pu=new Ce,ps=new pe,ms=new Bi,nr=class extends pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ps(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Pu)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fr),yh.copy(t.boundingBox).applyMatrix4(Fr),this.boundingBox.union(yh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fr),ms.copy(t.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(ms)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(ps.geometry=this.geometry,ps.material=this.material,ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ms.copy(this.boundingSphere),ms.applyMatrix4(n),t.ray.intersectsSphere(ms)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Fr),_h.multiplyMatrices(n,Fr),ps.matrixWorld=_h,ps.raycast(t,Po);for(let o=0,a=Po.length;o<a;o++){let c=Po[o];c.instanceId=s,c.object=this,e.push(c)}Po.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new $o(new Float32Array(r*this.count),r,this.count,Ia,Kn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yc=new U,Lu=new U,Du=new ae,ni=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Yc.subVectors(n,e).cross(Lu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Yc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Du.getNormalMatrix(t),r=this.coplanarPoint(Yc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new Bi,Uu=new bt(.5,.5),Lo=new U,Gr=class{constructor(t=new ni,e=new ni,n=new ni,r=new ni,s=new ni,o=new ni){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],f=s[5],p=s[6],u=s[7],g=s[8],x=s[9],m=s[10],d=s[11],y=s[12],b=s[13],_=s[14],A=s[15];if(r[0].setComponents(l-o,u-h,d-g,A-y).normalize(),r[1].setComponents(l+o,u+h,d+g,A+y).normalize(),r[2].setComponents(l+a,u+f,d+x,A+b).normalize(),r[3].setComponents(l-a,u-f,d-x,A-b).normalize(),n)r[4].setComponents(c,p,m,_).normalize(),r[5].setComponents(l-c,u-p,d-m,A-_).normalize();else if(r[4].setComponents(l-c,u-p,d-m,A-_).normalize(),e===Yn)r[5].setComponents(l+c,u+p,d+m,A+_).normalize();else if(e===Ms)r[5].setComponents(c,p,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){Ki.center.set(0,0,0);let e=Uu.distanceTo(t.center);return Ki.radius=.7071067811865476+e,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Lo.x=r.normal.x>0?t.max.x:t.min.x,Lo.y=r.normal.y>0?t.max.y:t.min.y,Lo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Lo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var wi=class extends bn{constructor(t,e,n,r,s,o,a,c,l){super(t,e,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ls=class extends bn{constructor(t,e,n=Wi,r,s,o,a=An,c=An,l,h=Br,f=1){if(h!==Br&&h!==$r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,r,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ds=class extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Q=class i extends hn{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],p=[],u=[],g=0,x=[],m=n/2,d=0;y(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new be(f,3)),this.setAttribute("normal",new be(p,3)),this.setAttribute("uv",new be(u,2));function y(){let _=new U,A=new U,T=0,P=(e-t)/n;for(let D=0;D<=s;D++){let w=[],M=D/s,I=M*(e-t)+t;for(let O=0;O<=r;O++){let G=O/r,K=G*c+a,Y=Math.sin(K),J=Math.cos(K);A.x=I*Y,A.y=-M*n+m,A.z=I*J,f.push(A.x,A.y,A.z),_.set(Y,P,J).normalize(),p.push(_.x,_.y,_.z),u.push(G,1-M),w.push(g++)}x.push(w)}for(let D=0;D<r;D++)for(let w=0;w<s;w++){let M=x[w][D],I=x[w+1][D],O=x[w+1][D+1],G=x[w][D+1];(t>0||w!==0)&&(h.push(M,I,G),T+=3),(e>0||w!==s-1)&&(h.push(I,O,G),T+=3)}l.addGroup(d,T,0),d+=T}function b(_){let A=g,T=new bt,P=new U,D=0,w=_===!0?t:e,M=_===!0?1:-1;for(let O=1;O<=r;O++)f.push(0,m*M,0),p.push(0,M,0),u.push(.5,.5),g++;let I=g;for(let O=0;O<=r;O++){let K=O/r*c+a,Y=Math.cos(K),J=Math.sin(K);P.x=w*J,P.y=m*M,P.z=w*Y,f.push(P.x,P.y,P.z),p.push(0,M,0),T.x=Y*.5+.5,T.y=J*.5*M+.5,u.push(T.x,T.y),g++}for(let O=0;O<r;O++){let G=A+O,K=I+O;_===!0?h.push(K,K+1,G):h.push(K+1,K,G),D+=3}l.addGroup(d,D,_===!0?1:2),d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ue=class i extends Q{constructor(t=1,e=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wr=class i extends hn{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let s=[],o=[];a(r),l(n),h(),this.setAttribute("position",new be(s,3)),this.setAttribute("normal",new be(s.slice(),3)),this.setAttribute("uv",new be(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let b=new U,_=new U,A=new U;for(let T=0;T<e.length;T+=3)u(e[T+0],b),u(e[T+1],_),u(e[T+2],A),c(b,_,A,y)}function c(y,b,_,A){let T=A+1,P=[];for(let D=0;D<=T;D++){P[D]=[];let w=y.clone().lerp(_,D/T),M=b.clone().lerp(_,D/T),I=T-D;for(let O=0;O<=I;O++)O===0&&D===T?P[D][O]=w:P[D][O]=w.clone().lerp(M,O/I)}for(let D=0;D<T;D++)for(let w=0;w<2*(T-D)-1;w++){let M=Math.floor(w/2);w%2===0?(p(P[D][M+1]),p(P[D+1][M]),p(P[D][M])):(p(P[D][M+1]),p(P[D+1][M+1]),p(P[D+1][M]))}}function l(y){let b=new U;for(let _=0;_<s.length;_+=3)b.x=s[_+0],b.y=s[_+1],b.z=s[_+2],b.normalize().multiplyScalar(y),s[_+0]=b.x,s[_+1]=b.y,s[_+2]=b.z}function h(){let y=new U;for(let b=0;b<s.length;b+=3){y.x=s[b+0],y.y=s[b+1],y.z=s[b+2];let _=m(y)/2/Math.PI+.5,A=d(y)/Math.PI+.5;o.push(_,1-A)}g(),f()}function f(){for(let y=0;y<o.length;y+=6){let b=o[y+0],_=o[y+2],A=o[y+4],T=Math.max(b,_,A),P=Math.min(b,_,A);T>.9&&P<.1&&(b<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function p(y){s.push(y.x,y.y,y.z)}function u(y,b){let _=y*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function g(){let y=new U,b=new U,_=new U,A=new U,T=new bt,P=new bt,D=new bt;for(let w=0,M=0;w<s.length;w+=9,M+=6){y.set(s[w+0],s[w+1],s[w+2]),b.set(s[w+3],s[w+4],s[w+5]),_.set(s[w+6],s[w+7],s[w+8]),T.set(o[M+0],o[M+1]),P.set(o[M+2],o[M+3]),D.set(o[M+4],o[M+5]),A.copy(y).add(b).add(_).divideScalar(3);let I=m(A);x(T,M+0,y,I),x(P,M+2,b,I),x(D,M+4,_,I)}}function x(y,b,_,A){A<0&&y.x===1&&(o[b]=y.x-1),_.x===0&&_.z===0&&(o[b]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let h=n[r],p=n[r+1]-h,u=(o-h)/p;return(r+u)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new bt:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,r=[],s=[],o=[],a=new U,c=new Ce;for(let u=0;u<=t;u++){let g=u/t;r[u]=this.getTangentAt(g,new U)}s[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),f=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(r[u-1],r[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ue(r[u-1].dot(r[u]),-1,1));s[u].applyMatrix4(c.makeRotationAxis(a,g))}o[u].crossVectors(r[u],s[u])}if(e===!0){let u=Math.acos(ue(s[0].dot(s[t]),-1,1));u/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(u=-u);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],u*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},kr=class extends On{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new bt){let n=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,u=l-this.aY;c=p*h-u*f+this.aX,l=p*f+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ko=class extends kr{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Cl(){let i=0,t=0,e=0,n=0;function r(s,o,a,c){i=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,f){let p=(o-s)/l-(a-s)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+f)+(c-a)/f;p*=h,u*=h,r(o,a,p,u)},calc:function(s){let o=s*s,a=o*s;return i+t*s+e*o+n*a}}}var Do=new U,Zc=new Cl,Jc=new Cl,$c=new Cl,jo=class extends On{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new U){let n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(Do.subVectors(r[0],r[1]).add(r[0]),l=Do);let f=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Do.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Do),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(p),u),m=Math.pow(p.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Zc.initNonuniformCatmullRom(l.x,f.x,p.x,h.x,g,x,m),Jc.initNonuniformCatmullRom(l.y,f.y,p.y,h.y,g,x,m),$c.initNonuniformCatmullRom(l.z,f.z,p.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Zc.initCatmullRom(l.x,f.x,p.x,h.x,this.tension),Jc.initCatmullRom(l.y,f.y,p.y,h.y,this.tension),$c.initCatmullRom(l.z,f.z,p.z,h.z,this.tension));return n.set(Zc.calc(c),Jc.calc(c),$c.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new U().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function vh(i,t,e,n,r){let s=(n-t)*.5,o=(r-e)*.5,a=i*i,c=i*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*i+e}function Nu(i,t){let e=1-i;return e*e*t}function Fu(i,t){return 2*(1-i)*i*t}function Ou(i,t){return i*i*t}function _s(i,t,e,n){return Nu(i,t)+Fu(i,e)+Ou(i,n)}function Bu(i,t){let e=1-i;return e*e*e*t}function zu(i,t){let e=1-i;return 3*e*e*i*t}function Vu(i,t){return 3*(1-i)*i*i*t}function Hu(i,t){return i*i*i*t}function ys(i,t,e,n,r){return Bu(i,t)+zu(i,e)+Vu(i,n)+Hu(i,r)}var Us=class extends On{constructor(t=new bt,e=new bt,n=new bt,r=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new bt){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ys(t,r.x,s.x,o.x,a.x),ys(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qo=class extends On{constructor(t=new U,e=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new U){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ys(t,r.x,s.x,o.x,a.x),ys(t,r.y,s.y,o.y,a.y),ys(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ns=class extends On{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends On{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fs=class extends On{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(_s(t,r.x,s.x,o.x),_s(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends On{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(_s(t,r.x,s.x,o.x),_s(t,r.y,s.y,o.y),_s(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Os=class extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(vh(a,c.x,l.x,h.x,f.x),vh(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new bt().fromArray(r))}return this}},rl=Object.freeze({__proto__:null,ArcCurve:Ko,CatmullRomCurve3:jo,CubicBezierCurve:Us,CubicBezierCurve3:Qo,EllipseCurve:kr,LineCurve:Ns,LineCurve3:ta,QuadraticBezierCurve:Fs,QuadraticBezierCurve3:ea,SplineCurve:Os}),na=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new rl[r.type]().fromJSON(r))}return this}},Bs=class extends na{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ns(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new Fs(this.currentPoint.clone(),new bt(t,e),new bt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,o){let a=new Us(this.currentPoint.clone(),new bt(t,e),new bt(n,r),new bt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Os(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,r,s,o),this}absarc(t,e,n,r,s,o){return this.absellipse(t,e,n,n,r,s,o),this}ellipse(t,e,n,r,s,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,r,s,o,a,c),this}absellipse(t,e,n,r,s,o,a,c){let l=new kr(t,e,n,r,s,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Cn=class extends Bs{constructor(t){super(t),this.uuid=Kr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new Bs().fromJSON(r))}return this}};function Gu(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=_f(i,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=Yu(i,t,s,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,f=-1/0;for(let p=e;p<r;p+=e){let u=i[p],g=i[p+1];u<a&&(a=u),g<c&&(c=g),u>h&&(h=u),g>f&&(f=g)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return zs(s,o,e,a,c,l,0),o}function _f(i,t,e,n,r){let s;if(r===rd(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=bh(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=bh(o/n|0,i[o],i[o+1],s);return s&&Xr(s,s.next)&&(Hs(s),s=s.next),s}function ir(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Xr(e,e.next)||ke(e.prev,e,e.next)===0)){if(Hs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function zs(i,t,e,n,r,s,o){if(!i)return;!o&&s&&ju(i,n,r,s);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?ku(i,n,r,s):Wu(i)){t.push(c.i,i.i,l.i),Hs(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Xu(ir(i),t),zs(i,t,e,n,r,s,2)):o===2&&qu(i,t,e,n,r,s):zs(ir(i),t,e,n,r,s,1);break}}}function Wu(i){let t=i.prev,e=i,n=i.next;if(ke(t,e,n)>=0)return!1;let r=t.x,s=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(r,s,o),f=Math.min(a,c,l),p=Math.max(r,s,o),u=Math.max(a,c,l),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=f&&g.y<=u&&xs(r,a,s,c,o,l,g.x,g.y)&&ke(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ku(i,t,e,n){let r=i.prev,s=i,o=i.next;if(ke(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,h=r.y,f=s.y,p=o.y,u=Math.min(a,c,l),g=Math.min(h,f,p),x=Math.max(a,c,l),m=Math.max(h,f,p),d=sl(u,g,t,e,n),y=sl(x,m,t,e,n),b=i.prevZ,_=i.nextZ;for(;b&&b.z>=d&&_&&_.z<=y;){if(b.x>=u&&b.x<=x&&b.y>=g&&b.y<=m&&b!==r&&b!==o&&xs(a,h,c,f,l,p,b.x,b.y)&&ke(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=u&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&xs(a,h,c,f,l,p,_.x,_.y)&&ke(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=d;){if(b.x>=u&&b.x<=x&&b.y>=g&&b.y<=m&&b!==r&&b!==o&&xs(a,h,c,f,l,p,b.x,b.y)&&ke(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=y;){if(_.x>=u&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&xs(a,h,c,f,l,p,_.x,_.y)&&ke(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Xu(i,t){let e=i;do{let n=e.prev,r=e.next.next;!Xr(n,r)&&vf(n,e,e.next,r)&&Vs(n,r)&&Vs(r,n)&&(t.push(n.i,e.i,r.i),Hs(e),Hs(e.next),e=i=r),e=e.next}while(e!==i);return ir(e)}function qu(i,t,e,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ed(o,a)){let c=bf(o,a);o=ir(o,o.next),c=ir(c,c.next),zs(o,t,e,n,r,s,0),zs(c,t,e,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Yu(i,t,e,n){let r=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*n,c=s<o-1?t[s+1]*n:i.length,l=_f(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(td(l))}r.sort(Zu);for(let s=0;s<r.length;s++)e=Ju(r[s],e);return e}function Zu(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function Ju(i,t){let e=$u(i,t);if(!e)return t;let n=bf(e,i);return ir(n,n.next),ir(e,e.next)}function $u(i,t){let e=t,n=i.x,r=i.y,s=-1/0,o;if(Xr(i,e))return e;do{if(Xr(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>s&&(s=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&yf(r<l?n:s,r,c,l,r<l?s:n,r,e.x,e.y)){let f=Math.abs(r-e.y)/(n-e.x);Vs(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Ku(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Ku(i,t){return ke(i.prev,i,t.prev)<0&&ke(t.next,i,i.next)<0}function ju(i,t,e,n){let r=i;do r.z===0&&(r.z=sl(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Qu(r)}function Qu(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function sl(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function td(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function yf(i,t,e,n,r,s,o,a){return(r-o)*(t-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(n-a)}function xs(i,t,e,n,r,s,o,a){return!(i===o&&t===a)&&yf(i,t,e,n,r,s,o,a)}function ed(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!nd(i,t)&&(Vs(i,t)&&Vs(t,i)&&id(i,t)&&(ke(i.prev,i,t.prev)||ke(i,t.prev,t))||Xr(i,t)&&ke(i.prev,i,i.next)>0&&ke(t.prev,t,t.next)>0)}function ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Xr(i,t){return i.x===t.x&&i.y===t.y}function vf(i,t,e,n){let r=No(ke(i,t,e)),s=No(ke(i,t,n)),o=No(ke(e,n,i)),a=No(ke(e,n,t));return!!(r!==s&&o!==a||r===0&&Uo(i,e,t)||s===0&&Uo(i,n,t)||o===0&&Uo(e,i,n)||a===0&&Uo(e,t,n))}function Uo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function No(i){return i>0?1:i<0?-1:0}function nd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&vf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Vs(i,t){return ke(i.prev,i,i.next)<0?ke(i,t,i.next)>=0&&ke(i,i.prev,t)>=0:ke(i,t,i.prev)<0||ke(i,i.next,t)<0}function id(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function bf(i,t){let e=ol(i.i,i.x,i.y),n=ol(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function bh(i,t,e,n){let r=ol(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Hs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ol(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rd(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var al=class{static triangulate(t,e,n=2){return Gu(t,e,n)}},Qi=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];Mh(t),wh(n,t);let o=t.length;e.forEach(Mh);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,wh(n,e[c]);let a=al.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function Mh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function wh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Rn=class i extends hn{constructor(t=new Cn([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new be(r,3)),this.setAttribute("uv",new be(s,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:sd,b,_=!1,A,T,P,D;d&&(b=d.getSpacedPoints(h),_=!0,p=!1,A=d.computeFrenetFrames(h,!1),T=new U,P=new U,D=new U),p||(m=0,u=0,g=0,x=0);let w=a.extractPoints(l),M=w.shape,I=w.holes;if(!Qi.isClockWise(M)){M=M.reverse();for(let ut=0,lt=I.length;ut<lt;ut++){let rt=I[ut];Qi.isClockWise(rt)&&(I[ut]=rt.reverse())}}function G(ut){let rt=10000000000000001e-36,et=ut[0];for(let yt=1;yt<=ut.length;yt++){let ct=yt%ut.length,xt=ut[ct],Gt=xt.x-et.x,Zt=xt.y-et.y,E=Gt*Gt+Zt*Zt,v=Math.max(Math.abs(xt.x),Math.abs(xt.y),Math.abs(et.x),Math.abs(et.y)),V=rt*v*v;if(E<=V){ut.splice(ct,1),yt--;continue}et=xt}}G(M),I.forEach(G);let K=I.length,Y=M;for(let ut=0;ut<K;ut++){let lt=I[ut];M=M.concat(lt)}function J(ut,lt,rt){return lt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(lt,rt)}let ht=M.length;function k(ut,lt,rt){let et,yt,ct,xt=ut.x-lt.x,Gt=ut.y-lt.y,Zt=rt.x-ut.x,E=rt.y-ut.y,v=xt*xt+Gt*Gt,V=xt*E-Gt*Zt;if(Math.abs(V)>Number.EPSILON){let X=Math.sqrt(v),pt=Math.sqrt(Zt*Zt+E*E),j=lt.x-Gt/X,Ft=lt.y+xt/X,wt=rt.x-E/pt,Ot=rt.y+Zt/pt,Nt=((wt-j)*E-(Ot-Ft)*Zt)/(xt*E-Gt*Zt);et=j+xt*Nt-ut.x,yt=Ft+Gt*Nt-ut.y;let vt=et*et+yt*yt;if(vt<=2)return new bt(et,yt);ct=Math.sqrt(vt/2)}else{let X=!1;xt>Number.EPSILON?Zt>Number.EPSILON&&(X=!0):xt<-Number.EPSILON?Zt<-Number.EPSILON&&(X=!0):Math.sign(Gt)===Math.sign(E)&&(X=!0),X?(et=-Gt,yt=xt,ct=Math.sqrt(v)):(et=xt,yt=Gt,ct=Math.sqrt(v/2))}return new bt(et/ct,yt/ct)}let at=[];for(let ut=0,lt=Y.length,rt=lt-1,et=ut+1;ut<lt;ut++,rt++,et++)rt===lt&&(rt=0),et===lt&&(et=0),at[ut]=k(Y[ut],Y[rt],Y[et]);let gt=[],Et,Wt=at.concat();for(let ut=0,lt=K;ut<lt;ut++){let rt=I[ut];Et=[];for(let et=0,yt=rt.length,ct=yt-1,xt=et+1;et<yt;et++,ct++,xt++)ct===yt&&(ct=0),xt===yt&&(xt=0),Et[et]=k(rt[et],rt[ct],rt[xt]);gt.push(Et),Wt=Wt.concat(Et)}let Yt;if(m===0)Yt=Qi.triangulateShape(Y,I);else{let ut=[],lt=[];for(let rt=0;rt<m;rt++){let et=rt/m,yt=u*Math.cos(et*Math.PI/2),ct=g*Math.sin(et*Math.PI/2)+x;for(let xt=0,Gt=Y.length;xt<Gt;xt++){let Zt=J(Y[xt],at[xt],ct);Vt(Zt.x,Zt.y,-yt),et===0&&ut.push(Zt)}for(let xt=0,Gt=K;xt<Gt;xt++){let Zt=I[xt];Et=gt[xt];let E=[];for(let v=0,V=Zt.length;v<V;v++){let X=J(Zt[v],Et[v],ct);Vt(X.x,X.y,-yt),et===0&&E.push(X)}et===0&&lt.push(E)}}Yt=Qi.triangulateShape(ut,lt)}let jt=Yt.length,kt=g+x;for(let ut=0;ut<ht;ut++){let lt=p?J(M[ut],Wt[ut],kt):M[ut];_?(P.copy(A.normals[0]).multiplyScalar(lt.x),T.copy(A.binormals[0]).multiplyScalar(lt.y),D.copy(b[0]).add(P).add(T),Vt(D.x,D.y,D.z)):Vt(lt.x,lt.y,0)}for(let ut=1;ut<=h;ut++)for(let lt=0;lt<ht;lt++){let rt=p?J(M[lt],Wt[lt],kt):M[lt];_?(P.copy(A.normals[ut]).multiplyScalar(rt.x),T.copy(A.binormals[ut]).multiplyScalar(rt.y),D.copy(b[ut]).add(P).add(T),Vt(D.x,D.y,D.z)):Vt(rt.x,rt.y,f/h*ut)}for(let ut=m-1;ut>=0;ut--){let lt=ut/m,rt=u*Math.cos(lt*Math.PI/2),et=g*Math.sin(lt*Math.PI/2)+x;for(let yt=0,ct=Y.length;yt<ct;yt++){let xt=J(Y[yt],at[yt],et);Vt(xt.x,xt.y,f+rt)}for(let yt=0,ct=I.length;yt<ct;yt++){let xt=I[yt];Et=gt[yt];for(let Gt=0,Zt=xt.length;Gt<Zt;Gt++){let E=J(xt[Gt],Et[Gt],et);_?Vt(E.x,E.y+b[h-1].y,b[h-1].x+rt):Vt(E.x,E.y,f+rt)}}}it(),ft();function it(){let ut=r.length/3;if(p){let lt=0,rt=ht*lt;for(let et=0;et<jt;et++){let yt=Yt[et];Ut(yt[2]+rt,yt[1]+rt,yt[0]+rt)}lt=h+m*2,rt=ht*lt;for(let et=0;et<jt;et++){let yt=Yt[et];Ut(yt[0]+rt,yt[1]+rt,yt[2]+rt)}}else{for(let lt=0;lt<jt;lt++){let rt=Yt[lt];Ut(rt[2],rt[1],rt[0])}for(let lt=0;lt<jt;lt++){let rt=Yt[lt];Ut(rt[0]+ht*h,rt[1]+ht*h,rt[2]+ht*h)}}n.addGroup(ut,r.length/3-ut,0)}function ft(){let ut=r.length/3,lt=0;Mt(Y,lt),lt+=Y.length;for(let rt=0,et=I.length;rt<et;rt++){let yt=I[rt];Mt(yt,lt),lt+=yt.length}n.addGroup(ut,r.length/3-ut,1)}function Mt(ut,lt){let rt=ut.length;for(;--rt>=0;){let et=rt,yt=rt-1;yt<0&&(yt=ut.length-1);for(let ct=0,xt=h+m*2;ct<xt;ct++){let Gt=ht*ct,Zt=ht*(ct+1),E=lt+et+Gt,v=lt+yt+Gt,V=lt+yt+Zt,X=lt+et+Zt;re(E,v,V,X)}}}function Vt(ut,lt,rt){c.push(ut),c.push(lt),c.push(rt)}function Ut(ut,lt,rt){ve(ut),ve(lt),ve(rt);let et=r.length/3,yt=y.generateTopUV(n,r,et-3,et-2,et-1);R(yt[0]),R(yt[1]),R(yt[2])}function re(ut,lt,rt,et){ve(ut),ve(lt),ve(et),ve(lt),ve(rt),ve(et);let yt=r.length/3,ct=y.generateSideWallUV(n,r,yt-6,yt-3,yt-2,yt-1);R(ct[0]),R(ct[1]),R(ct[3]),R(ct[1]),R(ct[2]),R(ct[3])}function ve(ut){r.push(c[ut*3+0]),r.push(c[ut*3+1]),r.push(c[ut*3+2])}function R(ut){s.push(ut.x),s.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return od(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new rl[r.type]().fromJSON(r)),new i(n,t.options)}},sd={generateTopUV:function(i,t,e,n,r){let s=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[r*3],h=t[r*3+1];return[new bt(s,o),new bt(a,c),new bt(l,h)]},generateSideWallUV:function(i,t,e,n,r,s){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],p=t[r*3],u=t[r*3+1],g=t[r*3+2],x=t[s*3],m=t[s*3+1],d=t[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new bt(o,1-c),new bt(l,1-f),new bt(p,1-g),new bt(x,1-d)]:[new bt(a,1-c),new bt(h,1-f),new bt(u,1-g),new bt(m,1-d)]}};function od(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Bn=class i extends Wr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},oi=class i extends hn{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=ue(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/e,f=new U,p=new bt,u=new U,g=new U,x=new U,m=0,d=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,u.x=d*1,u.y=-m,u.z=d*0,x.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,u.x=d*1,u.y=-m,u.z=d*0,g.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),c.push(u.x,u.y,u.z),x.copy(g)}for(let y=0;y<=e;y++){let b=n+y*h*r,_=Math.sin(b),A=Math.cos(b);for(let T=0;T<=t.length-1;T++){f.x=t[T].x*_,f.y=t[T].y,f.z=t[T].x*A,o.push(f.x,f.y,f.z),p.x=y/e,p.y=T/(t.length-1),a.push(p.x,p.y);let P=c[3*T+0]*_,D=c[3*T+1],w=c[3*T+0]*A;l.push(P,D,w)}}for(let y=0;y<e;y++)for(let b=0;b<t.length-1;b++){let _=b+y*t.length,A=_,T=_+t.length,P=_+t.length+1,D=_+1;s.push(A,T,D),s.push(P,D,T)}this.setIndex(s),this.setAttribute("position",new be(o,3)),this.setAttribute("uv",new be(a,2)),this.setAttribute("normal",new be(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Gs=class i extends Wr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ee=class i extends hn{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),l=a+1,h=c+1,f=t/a,p=e/c,u=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let y=d*p-o;for(let b=0;b<l;b++){let _=b*f-s;g.push(_,-y,0),x.push(0,0,1),m.push(b/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<a;y++){let b=y+l*d,_=y+l*(d+1),A=y+1+l*(d+1),T=y+1+l*d;u.push(b,_,T),u.push(_,A,T)}this.setIndex(u),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(x,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ws=class i extends hn{constructor(t=.5,e=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],c=[],l=[],h=[],f=t,p=(e-t)/r,u=new U,g=new bt;for(let x=0;x<=r;x++){for(let m=0;m<=n;m++){let d=s+m/n*o;u.x=f*Math.cos(d),u.y=f*Math.sin(d),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}f+=p}for(let x=0;x<r;x++){let m=x*(n+1);for(let d=0;d<n;d++){let y=d+m,b=y,_=y+n+1,A=y+n+2,T=y+1;a.push(b,_,T),a.push(_,A,T)}}this.setIndex(a),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var $t=class i extends hn{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new U,p=new U,u=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){let y=[],b=d/n,_=0;d===0&&o===0?_=.5/e:d===n&&c===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){let T=A/e;f.x=-t*Math.cos(r+T*s)*Math.sin(o+b*a),f.y=t*Math.cos(o+b*a),f.z=t*Math.sin(r+T*s)*Math.sin(o+b*a),g.push(f.x,f.y,f.z),p.copy(f).normalize(),x.push(p.x,p.y,p.z),m.push(T+_,1-b),y.push(l++)}h.push(y)}for(let d=0;d<n;d++)for(let y=0;y<e;y++){let b=h[d][y+1],_=h[d][y],A=h[d+1][y],T=h[d+1][y+1];(d!==0||o>0)&&u.push(b,_,T),(d!==n-1||c<Math.PI)&&u.push(_,A,T)}this.setIndex(u),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(x,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ks=class i extends Wr{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],r=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,r,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},me=class i extends hn{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],c=[],l=[],h=new U,f=new U,p=new U;for(let u=0;u<=n;u++)for(let g=0;g<=r;g++){let x=g/r*s,m=u/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),p.subVectors(f,h).normalize(),c.push(p.x,p.y,p.z),l.push(g/r),l.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=r;g++){let x=(r+1)*u+g-1,m=(r+1)*(u-1)+g-1,d=(r+1)*(u-1)+g,y=(r+1)*u+g;o.push(x,m,y),o.push(m,d,y)}this.setIndex(o),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Si=class extends si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=io,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},rr=class extends Si{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ue(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Xs=class extends si{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new te(16777215),this.specular=new te(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=io,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=$s,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var sr=class extends si{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=io,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=$s,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ia=class extends si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ra=class extends si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ad(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var or=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sa=class extends or{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qc,endingEnd:Qc}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case tl:s=t,a=2*e-n;break;case el:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case tl:o=t,c=2*n-e;break;case el:o=1,c=n+r[1]-r[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,g=(n-e)/(r-e),x=g*g,m=x*g,d=-p*m+2*p*x-p*g,y=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*g+1,b=(-1-u)*m+(1.5+u)*x+.5*g,_=u*m-u*x;for(let A=0;A!==a;++A)s[A]=d*o[h+A]+y*o[l+A]+b*o[c+A]+_*o[f+A];return s}},oa=class extends or{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(r-e),f=1-h;for(let p=0;p!==a;++p)s[p]=o[l+p]*f+o[c+p]*h;return s}},aa=class extends or{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},zn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fo(e,this.TimeBufferType),this.values=Fo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fo(t.times,Array),values:Fo(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case vs:e=this.InterpolantFactoryMethodDiscrete;break;case Go:e=this.InterpolantFactoryMethodLinear;break;case Oo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vs;case this.InterpolantFactoryMethodLinear:return Go;case this.InterpolantFactoryMethodSmooth:return Oo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(r!==void 0&&ad(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Oo,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(r)c=!0;else{let f=a*n,p=f-n,u=f+n;for(let g=0;g!==n;++g){let x=e[f+g];if(x!==e[p+g]||x!==e[u+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,p=o*n;for(let u=0;u!==n;++u)e[p+u]=e[f+u]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Go;var zi=class extends zn{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=vs;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ca=class extends zn{constructor(t,e,n,r){super(t,e,n,r)}};ca.prototype.ValueTypeName="color";var la=class extends zn{constructor(t,e,n,r){super(t,e,n,r)}};la.prototype.ValueTypeName="number";var ha=class extends or{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(r-e),l=t*a;for(let h=l+a;l!==h;l+=4)bi.slerpFlat(s,0,o,l-a,o,l,c);return s}},qs=class extends zn{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new ha(this.times,this.values,this.getValueSize(),t)}};qs.prototype.ValueTypeName="quaternion";qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends zn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=vs;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends zn{constructor(t,e,n,r){super(t,e,n,r)}};fa.prototype.ValueTypeName="vector";var ua=class{constructor(t,e,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=l.length;f<p;f+=2){let u=l[f],g=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Mf=new ua,da=class{constructor(t){this.manager=t!==void 0?t:Mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};da.DEFAULT_MATERIAL_NAME="__DEFAULT";var qr=class extends Ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ys=class extends qr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Kc=new Ce,Sh=new U,Eh=new U,pa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gr,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Sh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sh),Eh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Eh),e.updateMatrixWorld(),Kc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Kc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Th=new Ce,gs=new U,jc=new U,cl=class extends pa{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new bt(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),gs.setFromMatrixPosition(t.matrixWorld),n.position.copy(gs),jc.copy(n.position),jc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(jc),n.updateMatrixWorld(),r.makeTranslation(-gs.x,-gs.y,-gs.z),Th.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Th,n.coordinateSystem,n.reversedDepth)}},Zs=class extends qr{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new cl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Js=class extends Cs{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ll=class extends pa{constructor(){super(new Js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hi=class extends qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new ll}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ma=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Rl="\\[\\]\\.:\\/",cd=new RegExp("["+Rl+"]","g"),Il="[^"+Rl+"]",ld="[^"+Rl.replace("\\.","")+"]",hd=/((?:WC+[\/:])*)/.source.replace("WC",Il),fd=/(WCOD+)?/.source.replace("WCOD",ld),ud=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Il),dd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Il),pd=new RegExp("^"+hd+fd+ud+dd+"$"),md=["material","materials","bones","map"],hl=class{constructor(t,e,n){let r=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cd,"")}static parseTrackName(t){let e=pd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);md.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[r];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=hl;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tg=new Float32Array(1);function Pl(i,t,e,n){let r=gd(n);switch(e){case vl:return i*t;case Ia:return i*t/r.components*r.byteLength;case Pa:return i*t/r.components*r.byteLength;case Ml:return i*t*2/r.components*r.byteLength;case La:return i*t*2/r.components*r.byteLength;case bl:return i*t*3/r.components*r.byteLength;case Wn:return i*t*4/r.components*r.byteLength;case Da:return i*t*4/r.components*r.byteLength;case Qs:case to:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case eo:case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Na:case Oa:return Math.max(i,16)*Math.max(t,8)/4;case Ua:case Fa:return Math.max(i,8)*Math.max(t,8)/2;case Ba:case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Wa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case qa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Za:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case $a:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ja:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Qa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ec:case nc:case ic:return Math.ceil(i/4)*Math.ceil(t/4)*16;case rc:case sc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case oc:case ac:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gd(i){switch(i){case $n:case gl:return{byteLength:1,components:1};case Yr:case xl:case Zr:return{byteLength:2,components:1};case Ca:case Ra:return{byteLength:2,components:4};case Wi:case Aa:case Kn:return{byteLength:4,components:1};case _l:case yl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function qf(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function _d(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((u,g)=>u.start-g.start);let p=0;for(let u=1;u<f.length;u++){let g=f[p],x=f[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,f[p]=x)}f.length=p+1;for(let u=0,g=f.length;u<g;u++){let x=f[u];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vd=`#ifdef USE_ALPHAHASH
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
#endif`,bd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Md=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ed=`#ifdef USE_AOMAP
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
#endif`,Td=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ad=`#ifdef USE_BATCHING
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
#endif`,Cd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Id=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ld=`#ifdef USE_IRIDESCENCE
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
#endif`,Dd=`#ifdef USE_BUMPMAP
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
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gd=`#define PI 3.141592653589793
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
} // validated`,Wd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kd=`vec3 transformedNormal = objectNormal;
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
#endif`,Xd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jd="gl_FragColor = linearToOutputTexel( gl_FragColor );",$d=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kd=`#ifdef USE_ENVMAP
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
#endif`,jd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qd=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ip=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,op=`#ifdef USE_GRADIENTMAP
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
}`,ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hp=`uniform bool receiveShadow;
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
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gp=`PhysicalMaterial material;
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
#endif`,xp=`struct PhysicalMaterial {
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
}`,_p=`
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
#endif`,yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,vp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ep=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cp=`#if defined( USE_POINTS_UV )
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
#endif`,Rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ip=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`#ifdef USE_MORPHTARGETS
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
#endif`,Np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hp=`#ifdef USE_NORMALMAP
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
#endif`,Gp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,im=`float getShadowMask() {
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
}`,rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,um=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ym=`uniform sampler2D t2D;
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
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`#include <common>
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
}`,Em=`#if DEPTH_PACKING == 3200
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
}`,Tm=`#define DISTANCE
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
}`,Am=`#define DISTANCE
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Im=`uniform float scale;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Lm=`#include <common>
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Um=`#define LAMBERT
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
}`,Nm=`#define LAMBERT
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
}`,Fm=`#define MATCAP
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
}`,Om=`#define MATCAP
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
}`,Bm=`#define NORMAL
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
}`,zm=`#define NORMAL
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
}`,Vm=`#define PHONG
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
}`,Hm=`#define PHONG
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
}`,Gm=`#define STANDARD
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
}`,Wm=`#define STANDARD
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
}`,km=`#define TOON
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
}`,Xm=`#define TOON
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
}`,qm=`uniform float size;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Zm=`#include <common>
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
}`,Jm=`uniform vec3 color;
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
}`,$m=`uniform float rotation;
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
}`,Km=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:yd,alphahash_pars_fragment:vd,alphamap_fragment:bd,alphamap_pars_fragment:Md,alphatest_fragment:wd,alphatest_pars_fragment:Sd,aomap_fragment:Ed,aomap_pars_fragment:Td,batching_pars_vertex:Ad,batching_vertex:Cd,begin_vertex:Rd,beginnormal_vertex:Id,bsdfs:Pd,iridescence_fragment:Ld,bumpmap_pars_fragment:Dd,clipping_planes_fragment:Ud,clipping_planes_pars_fragment:Nd,clipping_planes_pars_vertex:Fd,clipping_planes_vertex:Od,color_fragment:Bd,color_pars_fragment:zd,color_pars_vertex:Vd,color_vertex:Hd,common:Gd,cube_uv_reflection_fragment:Wd,defaultnormal_vertex:kd,displacementmap_pars_vertex:Xd,displacementmap_vertex:qd,emissivemap_fragment:Yd,emissivemap_pars_fragment:Zd,colorspace_fragment:Jd,colorspace_pars_fragment:$d,envmap_fragment:Kd,envmap_common_pars_fragment:jd,envmap_pars_fragment:Qd,envmap_pars_vertex:tp,envmap_physical_pars_fragment:fp,envmap_vertex:ep,fog_vertex:np,fog_pars_vertex:ip,fog_fragment:rp,fog_pars_fragment:sp,gradientmap_pars_fragment:op,lightmap_pars_fragment:ap,lights_lambert_fragment:cp,lights_lambert_pars_fragment:lp,lights_pars_begin:hp,lights_toon_fragment:up,lights_toon_pars_fragment:dp,lights_phong_fragment:pp,lights_phong_pars_fragment:mp,lights_physical_fragment:gp,lights_physical_pars_fragment:xp,lights_fragment_begin:_p,lights_fragment_maps:yp,lights_fragment_end:vp,logdepthbuf_fragment:bp,logdepthbuf_pars_fragment:Mp,logdepthbuf_pars_vertex:wp,logdepthbuf_vertex:Sp,map_fragment:Ep,map_pars_fragment:Tp,map_particle_fragment:Ap,map_particle_pars_fragment:Cp,metalnessmap_fragment:Rp,metalnessmap_pars_fragment:Ip,morphinstance_vertex:Pp,morphcolor_vertex:Lp,morphnormal_vertex:Dp,morphtarget_pars_vertex:Up,morphtarget_vertex:Np,normal_fragment_begin:Fp,normal_fragment_maps:Op,normal_pars_fragment:Bp,normal_pars_vertex:zp,normal_vertex:Vp,normalmap_pars_fragment:Hp,clearcoat_normal_fragment_begin:Gp,clearcoat_normal_fragment_maps:Wp,clearcoat_pars_fragment:kp,iridescence_pars_fragment:Xp,opaque_fragment:qp,packing:Yp,premultiplied_alpha_fragment:Zp,project_vertex:Jp,dithering_fragment:$p,dithering_pars_fragment:Kp,roughnessmap_fragment:jp,roughnessmap_pars_fragment:Qp,shadowmap_pars_fragment:tm,shadowmap_pars_vertex:em,shadowmap_vertex:nm,shadowmask_pars_fragment:im,skinbase_vertex:rm,skinning_pars_vertex:sm,skinning_vertex:om,skinnormal_vertex:am,specularmap_fragment:cm,specularmap_pars_fragment:lm,tonemapping_fragment:hm,tonemapping_pars_fragment:fm,transmission_fragment:um,transmission_pars_fragment:dm,uv_pars_fragment:pm,uv_pars_vertex:mm,uv_vertex:gm,worldpos_vertex:xm,background_vert:_m,background_frag:ym,backgroundCube_vert:vm,backgroundCube_frag:bm,cube_vert:Mm,cube_frag:wm,depth_vert:Sm,depth_frag:Em,distanceRGBA_vert:Tm,distanceRGBA_frag:Am,equirect_vert:Cm,equirect_frag:Rm,linedashed_vert:Im,linedashed_frag:Pm,meshbasic_vert:Lm,meshbasic_frag:Dm,meshlambert_vert:Um,meshlambert_frag:Nm,meshmatcap_vert:Fm,meshmatcap_frag:Om,meshnormal_vert:Bm,meshnormal_frag:zm,meshphong_vert:Vm,meshphong_frag:Hm,meshphysical_vert:Gm,meshphysical_frag:Wm,meshtoon_vert:km,meshtoon_frag:Xm,points_vert:qm,points_frag:Ym,shadow_vert:Zm,shadow_frag:Jm,sprite_vert:$m,sprite_frag:Km},Rt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},li={basic:{uniforms:gn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:gn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new te(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:gn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:gn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:gn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new te(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:gn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:gn([Rt.points,Rt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:gn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:gn([Rt.common,Rt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:gn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:gn([Rt.sprite,Rt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:gn([Rt.common,Rt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:gn([Rt.lights,Rt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};li.physical={uniforms:gn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var cc={r:0,b:0,g:0},fr=new Fn,jm=new Ce;function Qm(i,t,e,n,r,s,o){let a=new te(0),c=s===!0?0:1,l,h,f=null,p=0,u=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?e:t).get(_)),_}function x(b){let _=!1,A=g(b);A===null?d(a,c):A&&A.isColor&&(d(A,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,_){let A=g(_);A&&(A.isCubeTexture||A.mapping===Ks)?(h===void 0&&(h=new pe(new en(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:hr(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,P,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),fr.copy(_.backgroundRotation),fr.x*=-1,fr.y*=-1,fr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jm.makeRotationFromEuler(fr)),h.material.toneMapped=Me.getTransfer(A.colorSpace)!==Ae,(f!==A||p!==A.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=A,p=A.version,u=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new pe(new Ee(2,2),new Jn({name:"BackgroundMaterial",uniforms:hr(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Me.getTransfer(A.colorSpace)!==Ae,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||p!==A.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=A,p=A.version,u=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function d(b,_){b.getRGB(cc,Al(i)),n.buffers.color.setClear(cc.r,cc.g,cc.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),c=_,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,d(a,c)},render:x,addToRenderList:m,dispose:y}}function t0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,o=!1;function a(M,I,O,G,K){let Y=!1,J=f(G,O,I);s!==J&&(s=J,l(s.object)),Y=u(M,G,O,K),Y&&g(M,G,O,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,_(M,I,O,G),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,I,O){let G=O.wireframe===!0,K=n[M.id];K===void 0&&(K={},n[M.id]=K);let Y=K[I.id];Y===void 0&&(Y={},K[I.id]=Y);let J=Y[G];return J===void 0&&(J=p(c()),Y[G]=J),J}function p(M){let I=[],O=[],G=[];for(let K=0;K<e;K++)I[K]=0,O[K]=0,G[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:G,object:M,attributes:{},index:null}}function u(M,I,O,G){let K=s.attributes,Y=I.attributes,J=0,ht=O.getAttributes();for(let k in ht)if(ht[k].location>=0){let gt=K[k],Et=Y[k];if(Et===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(Et=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(Et=M.instanceColor)),gt===void 0||gt.attribute!==Et||Et&&gt.data!==Et.data)return!0;J++}return s.attributesNum!==J||s.index!==G}function g(M,I,O,G){let K={},Y=I.attributes,J=0,ht=O.getAttributes();for(let k in ht)if(ht[k].location>=0){let gt=Y[k];gt===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(gt=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(gt=M.instanceColor));let Et={};Et.attribute=gt,gt&&gt.data&&(Et.data=gt.data),K[k]=Et,J++}s.attributes=K,s.attributesNum=J,s.index=G}function x(){let M=s.newAttributes;for(let I=0,O=M.length;I<O;I++)M[I]=0}function m(M){d(M,0)}function d(M,I){let O=s.newAttributes,G=s.enabledAttributes,K=s.attributeDivisors;O[M]=1,G[M]===0&&(i.enableVertexAttribArray(M),G[M]=1),K[M]!==I&&(i.vertexAttribDivisor(M,I),K[M]=I)}function y(){let M=s.newAttributes,I=s.enabledAttributes;for(let O=0,G=I.length;O<G;O++)I[O]!==M[O]&&(i.disableVertexAttribArray(O),I[O]=0)}function b(M,I,O,G,K,Y,J){J===!0?i.vertexAttribIPointer(M,I,O,K,Y):i.vertexAttribPointer(M,I,O,G,K,Y)}function _(M,I,O,G){x();let K=G.attributes,Y=O.getAttributes(),J=I.defaultAttributeValues;for(let ht in Y){let k=Y[ht];if(k.location>=0){let at=K[ht];if(at===void 0&&(ht==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),ht==="instanceColor"&&M.instanceColor&&(at=M.instanceColor)),at!==void 0){let gt=at.normalized,Et=at.itemSize,Wt=t.get(at);if(Wt===void 0)continue;let Yt=Wt.buffer,jt=Wt.type,kt=Wt.bytesPerElement,it=jt===i.INT||jt===i.UNSIGNED_INT||at.gpuType===Aa;if(at.isInterleavedBufferAttribute){let ft=at.data,Mt=ft.stride,Vt=at.offset;if(ft.isInstancedInterleavedBuffer){for(let Ut=0;Ut<k.locationSize;Ut++)d(k.location+Ut,ft.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Ut=0;Ut<k.locationSize;Ut++)m(k.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let Ut=0;Ut<k.locationSize;Ut++)b(k.location+Ut,Et/k.locationSize,jt,gt,Mt*kt,(Vt+Et/k.locationSize*Ut)*kt,it)}else{if(at.isInstancedBufferAttribute){for(let ft=0;ft<k.locationSize;ft++)d(k.location+ft,at.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let ft=0;ft<k.locationSize;ft++)m(k.location+ft);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let ft=0;ft<k.locationSize;ft++)b(k.location+ft,Et/k.locationSize,jt,gt,Et*kt,Et/k.locationSize*ft*kt,it)}}else if(J!==void 0){let gt=J[ht];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(k.location,gt);break;case 3:i.vertexAttrib3fv(k.location,gt);break;case 4:i.vertexAttrib4fv(k.location,gt);break;default:i.vertexAttrib1fv(k.location,gt)}}}}y()}function A(){D();for(let M in n){let I=n[M];for(let O in I){let G=I[O];for(let K in G)h(G[K].object),delete G[K];delete I[O]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let O in I){let G=I[O];for(let K in G)h(G[K].object),delete G[K];delete I[O]}delete n[M.id]}function P(M){for(let I in n){let O=n[I];if(O[M.id]===void 0)continue;let G=O[M.id];for(let K in G)h(G[K].object),delete G[K];delete O[M.id]}}function D(){w(),o=!0,s!==r&&(s=r,l(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:D,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function e0(i,t,e){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];e.update(u,n,1)}function c(l,h,f,p){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)o(l[g],h[g],p[g]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*p[x];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function n0(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(P){return!(P!==Wn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let D=P===Zr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==$n&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Kn&&!D)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:A,maxSamples:T}}function i0(i){let t=this,e=null,n=0,r=!1,s=!1,o=new ni,a=new ae,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||n!==0||r;return r=p,n=f.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,u){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{let y=s?0:n,b=y*4,_=d.clippingState||null;c.value=_,_=h(g,p,b,u);for(let A=0;A!==b;++A)_[A]=e[A];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,p,u,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let d=u+x*4,y=p.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,_=u;b!==x;++b,_+=4)o.copy(f[b]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function r0(i){let t=new WeakMap;function e(o,a){return a===Sa?o.mapping=cr:a===Ea&&(o.mapping=lr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Sa||a===Ea)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Jo(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var Qr=4,wf=[.125,.215,.35,.446,.526,.582],pr=20,Ll=new Js,Sf=new te,Dl=null,Ul=0,Nl=0,Fl=!1,dr=(1+Math.sqrt(5))/2,jr=1/dr,Ef=[new U(-dr,jr,0),new U(dr,jr,0),new U(-jr,0,dr),new U(jr,0,dr),new U(0,dr,-jr),new U(0,dr,jr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],s0=new U,es=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:a=s0}=s;Dl=this._renderer.getRenderTarget(),Ul=this._renderer.getActiveCubeFace(),Nl=this._renderer.getActiveMipmapLevel(),Fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Af(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Dl,Ul,Nl),this._renderer.xr.enabled=Fl,t.scissorTest=!1,lc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===cr||t.mapping===lr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Dl=this._renderer.getRenderTarget(),Ul=this._renderer.getActiveCubeFace(),Nl=this._renderer.getActiveMipmapLevel(),Fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Zn,minFilter:Zn,generateMipmaps:!1,type:Zr,format:Wn,colorSpace:er,depthBuffer:!1},r=Tf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tf(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=o0(s)),this._blurMaterial=a0(s,t,e)}return r}_compileMaterial(t){let e=new pe(this._lodPlanes[0],t);this._renderer.compile(e,Ll)}_sceneToCubeUV(t,e,n,r,s){let c=new rn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,u=f.toneMapping;f.getClearColor(Sf),f.toneMapping=Ti,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let x=new mn({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),m=new pe(new en,x),d=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,d=!0):(x.color.copy(Sf),d=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[b],s.y,s.z)):_===1?(c.up.set(0,0,l[b]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[b],s.z)):(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[b]));let A=this._cubeSize;lc(r,_*A,b>2?A:0,A,A),f.setRenderTarget(r),d&&f.render(m,c),f.render(t,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=u,f.autoClear=p,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===cr||t.mapping===lr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Af());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new pe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;lc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ll)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ef[(r-s-1)%Ef.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new pe(this._lodPlanes[r],l),p=l.uniforms,u=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*pr-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):pr;m>pr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${pr}`);let d=[],y=0;for(let P=0;P<pr;++P){let D=P/x,w=Math.exp(-D*D/2);d.push(w),P===0?y+=w:P<m&&(y+=2*w)}for(let P=0;P<d.length;P++)d[P]=d[P]/y;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:b}=this;p.dTheta.value=g,p.mipInt.value=b-n;let _=this._sizeLods[r],A=3*_*(r>b-Qr?r-b+Qr:0),T=4*(this._cubeSize-_);lc(e,A,T,3*_,2*_),c.setRenderTarget(e),c.render(f,Ll)}};function o0(i){let t=[],e=[],n=[],r=i,s=i-Qr+1+wf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let c=1/a;o>i-Qr?c=wf[o-i+Qr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,p=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,x=3,m=2,d=1,y=new Float32Array(x*g*u),b=new Float32Array(m*g*u),_=new Float32Array(d*g*u);for(let T=0;T<u;T++){let P=T%3*2/3-1,D=T>2?0:-1,w=[P,D,0,P+2/3,D,0,P+2/3,D+1,0,P,D,0,P+2/3,D+1,0,P,D+1,0];y.set(w,x*g*T),b.set(p,m*g*T);let M=[T,T,T,T,T,T];_.set(M,d*g*T)}let A=new hn;A.setAttribute("position",new Tn(y,x)),A.setAttribute("uv",new Tn(b,m)),A.setAttribute("faceIndex",new Tn(_,d)),t.push(A),r>Qr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Tf(i,t,e){let n=new ii(i,t,e);return n.texture.mapping=Ks,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function lc(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function a0(i,t,e){let n=new Float32Array(pr),r=new U(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:pr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ql(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Af(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ql(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Cf(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function ql(){return`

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
	`}function c0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Sa||c===Ea,h=c===cr||c===lr;if(l||h){let f=t.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new es(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return l&&u&&u.height>0||h&&u&&r(u)?(e===null&&(e=new es(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function l0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&zr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function h0(i,t,e,n){let r={},s=new WeakMap;function o(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id];let u=s.get(p);u&&(t.remove(u),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,e.memory.geometries++),p}function c(f){let p=f.attributes;for(let u in p)t.update(p[u],i.ARRAY_BUFFER)}function l(f){let p=[],u=f.index,g=f.attributes.position,x=0;if(u!==null){let y=u.array;x=u.version;for(let b=0,_=y.length;b<_;b+=3){let A=y[b+0],T=y[b+1],P=y[b+2];p.push(A,T,T,P,P,A)}}else if(g!==void 0){let y=g.array;x=g.version;for(let b=0,_=y.length/3-1;b<_;b+=3){let A=b+0,T=b+1,P=b+2;p.push(A,T,T,P,P,A)}}else return;let m=new(Tl(p)?As:Ts)(p,1);m.version=x;let d=s.get(f);d&&t.remove(d),s.set(f,m)}function h(f){let p=s.get(f);if(p){let u=f.index;u!==null&&p.version<u.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function f0(i,t,e){let n;function r(p){n=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function c(p,u){i.drawElements(n,u,s,p*o),e.update(u,n,1)}function l(p,u,g){g!==0&&(i.drawElementsInstanced(n,u,s,p*o,g),e.update(u,n,g))}function h(p,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,p,0,g);let m=0;for(let d=0;d<g;d++)m+=u[d];e.update(m,n,1)}function f(p,u,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)l(p[d]/o,u[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,s,p,0,x,0,g);let d=0;for(let y=0;y<g;y++)d+=u[y]*x[y];e.update(d,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function u0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function d0(i,t,e){let n=new WeakMap,r=new Te;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==f){let w=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;u===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let _=a.attributes.position.count*b,A=1;_>t.maxTextureSize&&(A=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*A*4*f),P=new Ss(T,_,A,f);P.type=Kn,P.needsUpdate=!0;let D=b*4;for(let M=0;M<f;M++){let I=m[M],O=d[M],G=y[M],K=_*A*4*M;for(let Y=0;Y<I.count;Y++){let J=Y*D;u===!0&&(r.fromBufferAttribute(I,Y),T[K+J+0]=r.x,T[K+J+1]=r.y,T[K+J+2]=r.z,T[K+J+3]=0),g===!0&&(r.fromBufferAttribute(O,Y),T[K+J+4]=r.x,T[K+J+5]=r.y,T[K+J+6]=r.z,T[K+J+7]=0),x===!0&&(r.fromBufferAttribute(G,Y),T[K+J+8]=r.x,T[K+J+9]=r.y,T[K+J+10]=r.z,T[K+J+11]=G.itemSize===4?r.w:1)}}p={count:f,texture:P,size:new bt(_,A)},n.set(a,p),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<l.length;x++)u+=l[x];let g=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function p0(i,t,e,n){let r=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==l&&(t.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return f}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}var Yf=new bn,Rf=new Ls(1,1),Zf=new Ss,Jf=new qo,$f=new Rs,If=[],Pf=[],Lf=new Float32Array(16),Df=new Float32Array(9),Uf=new Float32Array(4);function is(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=If[r];if(s===void 0&&(s=new Float32Array(r),If[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fc(i,t){let e=Pf[t];e===void 0&&(e=new Int32Array(t),Pf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function m0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function g0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function x0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function _0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function y0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(sn(e,n))return;Uf.set(n),i.uniformMatrix2fv(this.addr,!1,Uf),on(e,n)}}function v0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(sn(e,n))return;Df.set(n),i.uniformMatrix3fv(this.addr,!1,Df),on(e,n)}}function b0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(sn(e,n))return;Lf.set(n),i.uniformMatrix4fv(this.addr,!1,Lf),on(e,n)}}function M0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function w0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function S0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function E0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function T0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function A0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function C0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function R0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function I0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Rf.compareFunction=wl,s=Rf):s=Yf,e.setTexture2D(t||s,r)}function P0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Jf,r)}function L0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||$f,r)}function D0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Zf,r)}function U0(i){switch(i){case 5126:return m0;case 35664:return g0;case 35665:return x0;case 35666:return _0;case 35674:return y0;case 35675:return v0;case 35676:return b0;case 5124:case 35670:return M0;case 35667:case 35671:return w0;case 35668:case 35672:return S0;case 35669:case 35673:return E0;case 5125:return T0;case 36294:return A0;case 36295:return C0;case 36296:return R0;case 35678:case 36198:case 36298:case 36306:case 35682:return I0;case 35679:case 36299:case 36307:return P0;case 35680:case 36300:case 36308:case 36293:return L0;case 36289:case 36303:case 36311:case 36292:return D0}}function N0(i,t){i.uniform1fv(this.addr,t)}function F0(i,t){let e=is(t,this.size,2);i.uniform2fv(this.addr,e)}function O0(i,t){let e=is(t,this.size,3);i.uniform3fv(this.addr,e)}function B0(i,t){let e=is(t,this.size,4);i.uniform4fv(this.addr,e)}function z0(i,t){let e=is(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function V0(i,t){let e=is(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function H0(i,t){let e=is(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function G0(i,t){i.uniform1iv(this.addr,t)}function W0(i,t){i.uniform2iv(this.addr,t)}function k0(i,t){i.uniform3iv(this.addr,t)}function X0(i,t){i.uniform4iv(this.addr,t)}function q0(i,t){i.uniform1uiv(this.addr,t)}function Y0(i,t){i.uniform2uiv(this.addr,t)}function Z0(i,t){i.uniform3uiv(this.addr,t)}function J0(i,t){i.uniform4uiv(this.addr,t)}function $0(i,t,e){let n=this.cache,r=t.length,s=fc(e,r);sn(n,s)||(i.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Yf,s[o])}function K0(i,t,e){let n=this.cache,r=t.length,s=fc(e,r);sn(n,s)||(i.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Jf,s[o])}function j0(i,t,e){let n=this.cache,r=t.length,s=fc(e,r);sn(n,s)||(i.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||$f,s[o])}function Q0(i,t,e){let n=this.cache,r=t.length,s=fc(e,r);sn(n,s)||(i.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Zf,s[o])}function t1(i){switch(i){case 5126:return N0;case 35664:return F0;case 35665:return O0;case 35666:return B0;case 35674:return z0;case 35675:return V0;case 35676:return H0;case 5124:case 35670:return G0;case 35667:case 35671:return W0;case 35668:case 35672:return k0;case 35669:case 35673:return X0;case 5125:return q0;case 36294:return Y0;case 36295:return Z0;case 36296:return J0;case 35678:case 36198:case 36298:case 36306:case 35682:return $0;case 35679:case 36299:case 36307:return K0;case 35680:case 36300:case 36308:case 36293:return j0;case 36289:case 36303:case 36311:case 36292:return Q0}}var Bl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=U0(e.type)}},zl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=t1(e.type)}},Vl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],n)}}},Ol=/(\w+)(\])?(\[|\.)?/g;function Nf(i,t){i.seq.push(t),i.map[t.id]=t}function e1(i,t,e){let n=i.name,r=n.length;for(Ol.lastIndex=0;;){let s=Ol.exec(n),o=Ol.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Nf(e,l===void 0?new Bl(a,i,t):new zl(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Vl(a),Nf(e,f)),e=f}}}var ts=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);e1(s,o,this)}}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};function Ff(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var n1=37297,i1=0;function r1(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Of=new ae;function s1(i){Me._getMatrix(Of,Me.workingColorSpace,i);let t=`mat3( ${Of.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case bs:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Bf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+r1(i.getShaderSource(t),a)}else return s}function o1(i,t){let e=s1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function a1(i,t){let e;switch(t){case $h:e="Linear";break;case Kh:e="Reinhard";break;case jh:e="Cineon";break;case Qh:e="ACESFilmic";break;case ef:e="AgX";break;case wa:e="Neutral";break;case tf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hc=new U;function c1(){Me.getLuminanceCoefficients(hc);let i=hc.x.toFixed(4),t=hc.y.toFixed(4),e=hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function h1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function f1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ro(i){return i!==""}function zf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hl(i){return i.replace(u1,p1)}var d1=new Map;function p1(i,t){let e=he[t];if(e===void 0){let n=d1.get(t);if(n!==void 0)e=he[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Hl(e)}var m1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hf(i){return i.replace(m1,g1)}function g1(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Gf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function x1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ul?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Rh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ai&&(t="SHADOWMAP_TYPE_VSM"),t}function _1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case cr:case lr:t="ENVMAP_TYPE_CUBE";break;case Ks:t="ENVMAP_TYPE_CUBE_UV";break}return t}function y1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===lr&&(t="ENVMAP_MODE_REFRACTION"),t}function v1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $s:t="ENVMAP_BLENDING_MULTIPLY";break;case Zh:t="ENVMAP_BLENDING_MIX";break;case Jh:t="ENVMAP_BLENDING_ADD";break}return t}function b1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function M1(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=x1(e),l=_1(e),h=y1(e),f=v1(e),p=b1(e),u=l1(e),g=h1(s),x=r.createProgram(),m,d,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ro).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ro).join(`
`),d.length>0&&(d+=`
`)):(m=[Gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),d=[Gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?he.tonemapping_pars_fragment:"",e.toneMapping!==Ti?a1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,o1("linearToOutputTexel",e.outputColorSpace),c1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ro).join(`
`)),o=Hl(o),o=zf(o,e),o=Vf(o,e),a=Hl(a),a=zf(a,e),a=Vf(a,e),o=Hf(o),a=Hf(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===El?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===El?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=y+m+o,_=y+d+a,A=Ff(r,r.VERTEX_SHADER,b),T=Ff(r,r.FRAGMENT_SHADER,_);r.attachShader(x,A),r.attachShader(x,T),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function P(I){if(i.debug.checkShaderErrors){let O=r.getProgramInfoLog(x)||"",G=r.getShaderInfoLog(A)||"",K=r.getShaderInfoLog(T)||"",Y=O.trim(),J=G.trim(),ht=K.trim(),k=!0,at=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,A,T);else{let gt=Bf(r,A,"vertex"),Et=Bf(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Y+`
`+gt+`
`+Et)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(J===""||ht==="")&&(at=!1);at&&(I.diagnostics={runnable:k,programLog:Y,vertexShader:{log:J,prefix:m},fragmentShader:{log:ht,prefix:d}})}r.deleteShader(A),r.deleteShader(T),D=new ts(r,x),w=f1(r,x)}let D;this.getUniforms=function(){return D===void 0&&P(this),D};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(x,n1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=i1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=T,this}var w1=0,Gl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wl(t),e.set(t,n)),n}},Wl=class{constructor(t){this.id=w1++,this.code=t,this.usedTimes=0}};function S1(i,t,e,n,r,s,o){let a=new Es,c=new Gl,l=new Set,h=[],f=r.logarithmicDepthBuffer,p=r.vertexTextures,u=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,M,I,O,G){let K=O.fog,Y=G.geometry,J=w.isMeshStandardMaterial?O.environment:null,ht=(w.isMeshStandardMaterial?e:t).get(w.envMap||J),k=ht&&ht.mapping===Ks?ht.image.height:null,at=g[w.type];w.precision!==null&&(u=r.getMaxPrecision(w.precision),u!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",u,"instead."));let gt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Et=gt!==void 0?gt.length:0,Wt=0;Y.morphAttributes.position!==void 0&&(Wt=1),Y.morphAttributes.normal!==void 0&&(Wt=2),Y.morphAttributes.color!==void 0&&(Wt=3);let Yt,jt,kt,it;if(at){let Pt=li[at];Yt=Pt.vertexShader,jt=Pt.fragmentShader}else Yt=w.vertexShader,jt=w.fragmentShader,c.update(w),kt=c.getVertexShaderID(w),it=c.getFragmentShaderID(w);let ft=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Vt=G.isInstancedMesh===!0,Ut=G.isBatchedMesh===!0,re=!!w.map,ve=!!w.matcap,R=!!ht,ut=!!w.aoMap,lt=!!w.lightMap,rt=!!w.bumpMap,et=!!w.normalMap,yt=!!w.displacementMap,ct=!!w.emissiveMap,xt=!!w.metalnessMap,Gt=!!w.roughnessMap,Zt=w.anisotropy>0,E=w.clearcoat>0,v=w.dispersion>0,V=w.iridescence>0,X=w.sheen>0,pt=w.transmission>0,j=Zt&&!!w.anisotropyMap,Ft=E&&!!w.clearcoatMap,wt=E&&!!w.clearcoatNormalMap,Ot=E&&!!w.clearcoatRoughnessMap,Nt=V&&!!w.iridescenceMap,vt=V&&!!w.iridescenceThicknessMap,Ct=X&&!!w.sheenColorMap,L=X&&!!w.sheenRoughnessMap,z=!!w.specularMap,F=!!w.specularColorMap,nt=!!w.specularIntensityMap,C=pt&&!!w.transmissionMap,W=pt&&!!w.thicknessMap,$=!!w.gradientMap,mt=!!w.alphaMap,st=w.alphaTest>0,tt=!!w.alphaHash,N=!!w.extensions,ot=Ti;w.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(ot=i.toneMapping);let _t={shaderID:at,shaderType:w.type,shaderName:w.name,vertexShader:Yt,fragmentShader:jt,defines:w.defines,customVertexShaderID:kt,customFragmentShaderID:it,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:u,batching:Ut,batchingColor:Ut&&G._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&G.instanceColor!==null,instancingMorph:Vt&&G.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ft===null?i.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:er,alphaToCoverage:!!w.alphaToCoverage,map:re,matcap:ve,envMap:R,envMapMode:R&&ht.mapping,envMapCubeUVHeight:k,aoMap:ut,lightMap:lt,bumpMap:rt,normalMap:et,displacementMap:p&&yt,emissiveMap:ct,normalMapObjectSpace:et&&w.normalMapType===of,normalMapTangentSpace:et&&w.normalMapType===io,metalnessMap:xt,roughnessMap:Gt,anisotropy:Zt,anisotropyMap:j,clearcoat:E,clearcoatMap:Ft,clearcoatNormalMap:wt,clearcoatRoughnessMap:Ot,dispersion:v,iridescence:V,iridescenceMap:Nt,iridescenceThicknessMap:vt,sheen:X,sheenColorMap:Ct,sheenRoughnessMap:L,specularMap:z,specularColorMap:F,specularIntensityMap:nt,transmission:pt,transmissionMap:C,thicknessMap:W,gradientMap:$,opaque:w.transparent===!1&&w.blending===yi&&w.alphaToCoverage===!1,alphaMap:mt,alphaTest:st,alphaHash:tt,combine:w.combine,mapUv:re&&x(w.map.channel),aoMapUv:ut&&x(w.aoMap.channel),lightMapUv:lt&&x(w.lightMap.channel),bumpMapUv:rt&&x(w.bumpMap.channel),normalMapUv:et&&x(w.normalMap.channel),displacementMapUv:yt&&x(w.displacementMap.channel),emissiveMapUv:ct&&x(w.emissiveMap.channel),metalnessMapUv:xt&&x(w.metalnessMap.channel),roughnessMapUv:Gt&&x(w.roughnessMap.channel),anisotropyMapUv:j&&x(w.anisotropyMap.channel),clearcoatMapUv:Ft&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:wt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ot&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:L&&x(w.sheenRoughnessMap.channel),specularMapUv:z&&x(w.specularMap.channel),specularColorMapUv:F&&x(w.specularColorMap.channel),specularIntensityMapUv:nt&&x(w.specularIntensityMap.channel),transmissionMapUv:C&&x(w.transmissionMap.channel),thicknessMapUv:W&&x(w.thicknessMap.channel),alphaMapUv:mt&&x(w.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(et||Zt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!Y.attributes.uv&&(re||mt),fog:!!K,useFog:w.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Mt,skinning:G.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Wt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:re&&w.map.isVideoTexture===!0&&Me.getTransfer(w.map.colorSpace)===Ae,decodeVideoTextureEmissive:ct&&w.emissiveMap.isVideoTexture===!0&&Me.getTransfer(w.emissiveMap.colorSpace)===Ae,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ci,flipSided:w.side===fn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:N&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(N&&w.extensions.multiDraw===!0||Ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return _t.vertexUv1s=l.has(1),_t.vertexUv2s=l.has(2),_t.vertexUv3s=l.has(3),l.clear(),_t}function d(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)M.push(I),M.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(y(M,w),b(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function b(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){let M=g[w.type],I;if(M){let O=li[M];I=xf.clone(O.uniforms)}else I=w.uniforms;return I}function A(w,M){let I;for(let O=0,G=h.length;O<G;O++){let K=h[O];if(K.cacheKey===M){I=K,++I.usedTimes;break}}return I===void 0&&(I=new M1(i,M,w,s),h.push(I)),I}function T(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function P(w){c.remove(w)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:A,releaseProgram:T,releaseShaderCache:P,programs:h,dispose:D}}function E1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function T1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Wf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kf(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(f,p,u,g,x,m){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:p,material:u,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},i[t]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=u,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=x,d.group=m),t++,d}function a(f,p,u,g,x,m){let d=o(f,p,u,g,x,m);u.transmission>0?n.push(d):u.transparent===!0?r.push(d):e.push(d)}function c(f,p,u,g,x,m){let d=o(f,p,u,g,x,m);u.transmission>0?n.unshift(d):u.transparent===!0?r.unshift(d):e.unshift(d)}function l(f,p){e.length>1&&e.sort(f||T1),n.length>1&&n.sort(p||Wf),r.length>1&&r.sort(p||Wf)}function h(){for(let f=t,p=i.length;f<p;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function A1(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new kf,i.set(n,[o])):r>=s.length?(o=new kf,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function C1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new te};break;case"SpotLight":e={position:new U,direction:new U,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function R1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var I1=0;function P1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function L1(i){let t=new C1,e=R1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let r=new U,s=new Ce,o=new Ce;function a(l){let h=0,f=0,p=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let u=0,g=0,x=0,m=0,d=0,y=0,b=0,_=0,A=0,T=0,P=0;l.sort(P1);for(let w=0,M=l.length;w<M;w++){let I=l[w],O=I.color,G=I.intensity,K=I.distance,Y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=O.r*G,f+=O.g*G,p+=O.b*G;else if(I.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(I.sh.coefficients[J],G);P++}else if(I.isDirectionalLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ht=I.shadow,k=e.get(I);k.shadowIntensity=ht.intensity,k.shadowBias=ht.bias,k.shadowNormalBias=ht.normalBias,k.shadowRadius=ht.radius,k.shadowMapSize=ht.mapSize,n.directionalShadow[u]=k,n.directionalShadowMap[u]=Y,n.directionalShadowMatrix[u]=I.shadow.matrix,y++}n.directional[u]=J,u++}else if(I.isSpotLight){let J=t.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(O).multiplyScalar(G),J.distance=K,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,n.spot[x]=J;let ht=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,ht.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[x]=ht.matrix,I.castShadow){let k=e.get(I);k.shadowIntensity=ht.intensity,k.shadowBias=ht.bias,k.shadowNormalBias=ht.normalBias,k.shadowRadius=ht.radius,k.shadowMapSize=ht.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=Y,_++}x++}else if(I.isRectAreaLight){let J=t.get(I);J.color.copy(O).multiplyScalar(G),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=J,m++}else if(I.isPointLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),J.distance=I.distance,J.decay=I.decay,I.castShadow){let ht=I.shadow,k=e.get(I);k.shadowIntensity=ht.intensity,k.shadowBias=ht.bias,k.shadowNormalBias=ht.normalBias,k.shadowRadius=ht.radius,k.shadowMapSize=ht.mapSize,k.shadowCameraNear=ht.camera.near,k.shadowCameraFar=ht.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=I.shadow.matrix,b++}n.point[g]=J,g++}else if(I.isHemisphereLight){let J=t.get(I);J.skyColor.copy(I.color).multiplyScalar(G),J.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[d]=J,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;let D=n.hash;(D.directionalLength!==u||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==m||D.hemiLength!==d||D.numDirectionalShadows!==y||D.numPointShadows!==b||D.numSpotShadows!==_||D.numSpotMaps!==A||D.numLightProbes!==P)&&(n.directional.length=u,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=P,D.directionalLength=u,D.pointLength=g,D.spotLength=x,D.rectAreaLength=m,D.hemiLength=d,D.numDirectionalShadows=y,D.numPointShadows=b,D.numSpotShadows=_,D.numSpotMaps=A,D.numLightProbes=P,n.version=I1++)}function c(l,h){let f=0,p=0,u=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,y=l.length;d<y;d++){let b=l[d];if(b.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),f++}else if(b.isSpotLight){let _=n.spot[u];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),u++}else if(b.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(b.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let _=n.point[p];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Xf(i){let t=new L1(i),e=[],n=[];function r(h){l.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function D1(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new Xf(i),t.set(r,[a])):s>=o.length?(a=new Xf(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var U1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N1=`uniform sampler2D shadow_pass;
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
}`;function F1(i,t,e){let n=new Gr,r=new bt,s=new bt,o=new Te,a=new ia({depthPacking:sf}),c=new ra,l={},h=e.maxTextureSize,f={[_i]:fn,[fn]:_i,[ci]:ci},p=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:U1,fragmentShader:N1}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let g=new hn;g.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new pe(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ul;let d=this.type;this.render=function(T,P,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let w=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ei),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let G=d!==ai&&this.type===ai,K=d===ai&&this.type!==ai;for(let Y=0,J=T.length;Y<J;Y++){let ht=T[Y],k=ht.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",ht,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let at=k.getFrameExtents();if(r.multiply(at),s.copy(k.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/at.x),r.x=s.x*at.x,k.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/at.y),r.y=s.y*at.y,k.mapSize.y=s.y)),k.map===null||G===!0||K===!0){let Et=this.type!==ai?{minFilter:An,magFilter:An}:{};k.map!==null&&k.map.dispose(),k.map=new ii(r.x,r.y,Et),k.map.texture.name=ht.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let gt=k.getViewportCount();for(let Et=0;Et<gt;Et++){let Wt=k.getViewport(Et);o.set(s.x*Wt.x,s.y*Wt.y,s.x*Wt.z,s.y*Wt.w),O.viewport(o),k.updateMatrices(ht,Et),n=k.getFrustum(),_(P,D,k.camera,ht,this.type)}k.isPointLightShadow!==!0&&this.type===ai&&y(k,D),k.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(w,M,I)};function y(T,P){let D=t.update(x);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ii(r.x,r.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(P,null,D,p,x,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(P,null,D,u,x,null)}function b(T,P,D,w){let M=null,I=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)M=I;else if(M=D.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let O=M.uuid,G=P.uuid,K=l[O];K===void 0&&(K={},l[O]=K);let Y=K[G];Y===void 0&&(Y=M.clone(),K[G]=Y,P.addEventListener("dispose",A)),M=Y}if(M.visible=P.visible,M.wireframe=P.wireframe,w===ai?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:f[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let O=i.properties.get(M);O.light=D}return M}function _(T,P,D,w,M){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===ai)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);let G=t.update(T),K=T.material;if(Array.isArray(K)){let Y=G.groups;for(let J=0,ht=Y.length;J<ht;J++){let k=Y[J],at=K[k.materialIndex];if(at&&at.visible){let gt=b(T,at,w,M);T.onBeforeShadow(i,T,P,D,G,gt,k),i.renderBufferDirect(D,null,G,gt,T,k),T.onAfterShadow(i,T,P,D,G,gt,k)}}}else if(K.visible){let Y=b(T,K,w,M);T.onBeforeShadow(i,T,P,D,G,Y,null),i.renderBufferDirect(D,null,G,Y,T,null),T.onAfterShadow(i,T,P,D,G,Y,null)}}let O=T.children;for(let G=0,K=O.length;G<K;G++)_(O[G],P,D,w,M)}function A(T){T.target.removeEventListener("dispose",A);for(let D in l){let w=l[D],M=T.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var O1={[ga]:xa,[_a]:ba,[ya]:Ma,[tr]:va,[xa]:ga,[ba]:_a,[Ma]:ya,[va]:tr};function B1(i,t){function e(){let C=!1,W=new Te,$=null,mt=new Te(0,0,0,0);return{setMask:function(st){$!==st&&!C&&(i.colorMask(st,st,st,st),$=st)},setLocked:function(st){C=st},setClear:function(st,tt,N,ot,_t){_t===!0&&(st*=ot,tt*=ot,N*=ot),W.set(st,tt,N,ot),mt.equals(W)===!1&&(i.clearColor(st,tt,N,ot),mt.copy(W))},reset:function(){C=!1,$=null,mt.set(-1,0,0,0)}}}function n(){let C=!1,W=!1,$=null,mt=null,st=null;return{setReversed:function(tt){if(W!==tt){let N=t.get("EXT_clip_control");tt?N.clipControlEXT(N.LOWER_LEFT_EXT,N.ZERO_TO_ONE_EXT):N.clipControlEXT(N.LOWER_LEFT_EXT,N.NEGATIVE_ONE_TO_ONE_EXT),W=tt;let ot=st;st=null,this.setClear(ot)}},getReversed:function(){return W},setTest:function(tt){tt?ft(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(tt){$!==tt&&!C&&(i.depthMask(tt),$=tt)},setFunc:function(tt){if(W&&(tt=O1[tt]),mt!==tt){switch(tt){case ga:i.depthFunc(i.NEVER);break;case xa:i.depthFunc(i.ALWAYS);break;case _a:i.depthFunc(i.LESS);break;case tr:i.depthFunc(i.LEQUAL);break;case ya:i.depthFunc(i.EQUAL);break;case va:i.depthFunc(i.GEQUAL);break;case ba:i.depthFunc(i.GREATER);break;case Ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=tt}},setLocked:function(tt){C=tt},setClear:function(tt){st!==tt&&(W&&(tt=1-tt),i.clearDepth(tt),st=tt)},reset:function(){C=!1,$=null,mt=null,st=null,W=!1}}}function r(){let C=!1,W=null,$=null,mt=null,st=null,tt=null,N=null,ot=null,_t=null;return{setTest:function(Pt){C||(Pt?ft(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(Pt){W!==Pt&&!C&&(i.stencilMask(Pt),W=Pt)},setFunc:function(Pt,Lt,le){($!==Pt||mt!==Lt||st!==le)&&(i.stencilFunc(Pt,Lt,le),$=Pt,mt=Lt,st=le)},setOp:function(Pt,Lt,le){(tt!==Pt||N!==Lt||ot!==le)&&(i.stencilOp(Pt,Lt,le),tt=Pt,N=Lt,ot=le)},setLocked:function(Pt){C=Pt},setClear:function(Pt){_t!==Pt&&(i.clearStencil(Pt),_t=Pt)},reset:function(){C=!1,W=null,$=null,mt=null,st=null,tt=null,N=null,ot=null,_t=null}}}let s=new e,o=new n,a=new r,c=new WeakMap,l=new WeakMap,h={},f={},p=new WeakMap,u=[],g=null,x=!1,m=null,d=null,y=null,b=null,_=null,A=null,T=null,P=new te(0,0,0),D=0,w=!1,M=null,I=null,O=null,G=null,K=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ht=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(k)[1]),J=ht>=1):k.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),J=ht>=2);let at=null,gt={},Et=i.getParameter(i.SCISSOR_BOX),Wt=i.getParameter(i.VIEWPORT),Yt=new Te().fromArray(Et),jt=new Te().fromArray(Wt);function kt(C,W,$,mt){let st=new Uint8Array(4),tt=i.createTexture();i.bindTexture(C,tt),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let N=0;N<$;N++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(W,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,st):i.texImage2D(W+N,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,st);return tt}let it={};it[i.TEXTURE_2D]=kt(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=kt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=kt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=kt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ft(i.DEPTH_TEST),o.setFunc(tr),rt(!1),et(fl),ft(i.CULL_FACE),ut(Ei);function ft(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Mt(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Vt(C,W){return f[C]!==W?(i.bindFramebuffer(C,W),f[C]=W,C===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=W),C===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=W),!0):!1}function Ut(C,W){let $=u,mt=!1;if(C){$=p.get(W),$===void 0&&($=[],p.set(W,$));let st=C.textures;if($.length!==st.length||$[0]!==i.COLOR_ATTACHMENT0){for(let tt=0,N=st.length;tt<N;tt++)$[tt]=i.COLOR_ATTACHMENT0+tt;$.length=st.length,mt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,mt=!0);mt&&i.drawBuffers($)}function re(C){return g!==C?(i.useProgram(C),g=C,!0):!1}let ve={[Oi]:i.FUNC_ADD,[Ph]:i.FUNC_SUBTRACT,[Lh]:i.FUNC_REVERSE_SUBTRACT};ve[Dh]=i.MIN,ve[Uh]=i.MAX;let R={[Nh]:i.ZERO,[Fh]:i.ONE,[Oh]:i.SRC_COLOR,[Bo]:i.SRC_ALPHA,[Wh]:i.SRC_ALPHA_SATURATE,[Hh]:i.DST_COLOR,[zh]:i.DST_ALPHA,[Bh]:i.ONE_MINUS_SRC_COLOR,[zo]:i.ONE_MINUS_SRC_ALPHA,[Gh]:i.ONE_MINUS_DST_COLOR,[Vh]:i.ONE_MINUS_DST_ALPHA,[kh]:i.CONSTANT_COLOR,[Xh]:i.ONE_MINUS_CONSTANT_COLOR,[qh]:i.CONSTANT_ALPHA,[Yh]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(C,W,$,mt,st,tt,N,ot,_t,Pt){if(C===Ei){x===!0&&(Mt(i.BLEND),x=!1);return}if(x===!1&&(ft(i.BLEND),x=!0),C!==Ih){if(C!==m||Pt!==w){if((d!==Oi||_!==Oi)&&(i.blendEquation(i.FUNC_ADD),d=Oi,_=Oi),Pt)switch(C){case yi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ar:i.blendFunc(i.ONE,i.ONE);break;case dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}y=null,b=null,A=null,T=null,P.set(0,0,0),D=0,m=C,w=Pt}return}st=st||W,tt=tt||$,N=N||mt,(W!==d||st!==_)&&(i.blendEquationSeparate(ve[W],ve[st]),d=W,_=st),($!==y||mt!==b||tt!==A||N!==T)&&(i.blendFuncSeparate(R[$],R[mt],R[tt],R[N]),y=$,b=mt,A=tt,T=N),(ot.equals(P)===!1||_t!==D)&&(i.blendColor(ot.r,ot.g,ot.b,_t),P.copy(ot),D=_t),m=C,w=!1}function lt(C,W){C.side===ci?Mt(i.CULL_FACE):ft(i.CULL_FACE);let $=C.side===fn;W&&($=!$),rt($),C.blending===yi&&C.transparent===!1?ut(Ei):ut(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),s.setMask(C.colorWrite);let mt=C.stencilWrite;a.setTest(mt),mt&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ct(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(C){M!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),M=C)}function et(C){C!==Ah?(ft(i.CULL_FACE),C!==I&&(C===fl?i.cullFace(i.BACK):C===Ch?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),I=C}function yt(C){C!==O&&(J&&i.lineWidth(C),O=C)}function ct(C,W,$){C?(ft(i.POLYGON_OFFSET_FILL),(G!==W||K!==$)&&(i.polygonOffset(W,$),G=W,K=$)):Mt(i.POLYGON_OFFSET_FILL)}function xt(C){C?ft(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function Gt(C){C===void 0&&(C=i.TEXTURE0+Y-1),at!==C&&(i.activeTexture(C),at=C)}function Zt(C,W,$){$===void 0&&(at===null?$=i.TEXTURE0+Y-1:$=at);let mt=gt[$];mt===void 0&&(mt={type:void 0,texture:void 0},gt[$]=mt),(mt.type!==C||mt.texture!==W)&&(at!==$&&(i.activeTexture($),at=$),i.bindTexture(C,W||it[C]),mt.type=C,mt.texture=W)}function E(){let C=gt[at];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function X(){try{i.texSubImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function pt(){try{i.texSubImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Ft(){try{i.compressedTexSubImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function wt(){try{i.texStorage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Ot(){try{i.texStorage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Nt(){try{i.texImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function vt(){try{i.texImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Ct(C){Yt.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Yt.copy(C))}function L(C){jt.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),jt.copy(C))}function z(C,W){let $=l.get(W);$===void 0&&($=new WeakMap,l.set(W,$));let mt=$.get(C);mt===void 0&&(mt=i.getUniformBlockIndex(W,C.name),$.set(C,mt))}function F(C,W){let mt=l.get(W).get(C);c.get(W)!==mt&&(i.uniformBlockBinding(W,mt,C.__bindingPointIndex),c.set(W,mt))}function nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},at=null,gt={},f={},p=new WeakMap,u=[],g=null,x=!1,m=null,d=null,y=null,b=null,_=null,A=null,T=null,P=new te(0,0,0),D=0,w=!1,M=null,I=null,O=null,G=null,K=null,Yt.set(0,0,i.canvas.width,i.canvas.height),jt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ft,disable:Mt,bindFramebuffer:Vt,drawBuffers:Ut,useProgram:re,setBlending:ut,setMaterial:lt,setFlipSided:rt,setCullFace:et,setLineWidth:yt,setPolygonOffset:ct,setScissorTest:xt,activeTexture:Gt,bindTexture:Zt,unbindTexture:E,compressedTexImage2D:v,compressedTexImage3D:V,texImage2D:Nt,texImage3D:vt,updateUBOMapping:z,uniformBlockBinding:F,texStorage2D:wt,texStorage3D:Ot,texSubImage2D:X,texSubImage3D:pt,compressedTexSubImage2D:j,compressedTexSubImage3D:Ft,scissor:Ct,viewport:L,reset:nt}}function z1(i,t,e,n,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new bt,h=new WeakMap,f,p=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return u?new OffscreenCanvas(E,v):ws("canvas")}function x(E,v,V){let X=1,pt=Zt(E);if((pt.width>V||pt.height>V)&&(X=V/Math.max(pt.width,pt.height)),X<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let j=Math.floor(X*pt.width),Ft=Math.floor(X*pt.height);f===void 0&&(f=g(j,Ft));let wt=v?g(j,Ft):f;return wt.width=j,wt.height=Ft,wt.getContext("2d").drawImage(E,0,0,j,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+j+"x"+Ft+")."),wt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),E;return E}function m(E){return E.generateMipmaps}function d(E){i.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(E,v,V,X,pt=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let j=v;if(v===i.RED&&(V===i.FLOAT&&(j=i.R32F),V===i.HALF_FLOAT&&(j=i.R16F),V===i.UNSIGNED_BYTE&&(j=i.R8)),v===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.R8UI),V===i.UNSIGNED_SHORT&&(j=i.R16UI),V===i.UNSIGNED_INT&&(j=i.R32UI),V===i.BYTE&&(j=i.R8I),V===i.SHORT&&(j=i.R16I),V===i.INT&&(j=i.R32I)),v===i.RG&&(V===i.FLOAT&&(j=i.RG32F),V===i.HALF_FLOAT&&(j=i.RG16F),V===i.UNSIGNED_BYTE&&(j=i.RG8)),v===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RG8UI),V===i.UNSIGNED_SHORT&&(j=i.RG16UI),V===i.UNSIGNED_INT&&(j=i.RG32UI),V===i.BYTE&&(j=i.RG8I),V===i.SHORT&&(j=i.RG16I),V===i.INT&&(j=i.RG32I)),v===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGB8UI),V===i.UNSIGNED_SHORT&&(j=i.RGB16UI),V===i.UNSIGNED_INT&&(j=i.RGB32UI),V===i.BYTE&&(j=i.RGB8I),V===i.SHORT&&(j=i.RGB16I),V===i.INT&&(j=i.RGB32I)),v===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),V===i.UNSIGNED_INT&&(j=i.RGBA32UI),V===i.BYTE&&(j=i.RGBA8I),V===i.SHORT&&(j=i.RGBA16I),V===i.INT&&(j=i.RGBA32I)),v===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),v===i.RGBA){let Ft=pt?bs:Me.getTransfer(X);V===i.FLOAT&&(j=i.RGBA32F),V===i.HALF_FLOAT&&(j=i.RGBA16F),V===i.UNSIGNED_BYTE&&(j=Ft===Ae?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(E,v){let V;return E?v===null||v===Wi||v===Jr?V=i.DEPTH24_STENCIL8:v===Kn?V=i.DEPTH32F_STENCIL8:v===Yr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Wi||v===Jr?V=i.DEPTH_COMPONENT24:v===Kn?V=i.DEPTH_COMPONENT32F:v===Yr&&(V=i.DEPTH_COMPONENT16),V}function A(E,v){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==An&&E.minFilter!==Zn?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function T(E){let v=E.target;v.removeEventListener("dispose",T),D(v),v.isVideoTexture&&h.delete(v)}function P(E){let v=E.target;v.removeEventListener("dispose",P),M(v)}function D(E){let v=n.get(E);if(v.__webglInit===void 0)return;let V=E.source,X=p.get(V);if(X){let pt=X[v.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&w(E),Object.keys(X).length===0&&p.delete(V)}n.remove(E)}function w(E){let v=n.get(E);i.deleteTexture(v.__webglTexture);let V=E.source,X=p.get(V);delete X[v.__cacheKey],o.memory.textures--}function M(E){let v=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(v.__webglFramebuffer[X]))for(let pt=0;pt<v.__webglFramebuffer[X].length;pt++)i.deleteFramebuffer(v.__webglFramebuffer[X][pt]);else i.deleteFramebuffer(v.__webglFramebuffer[X]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[X])}else{if(Array.isArray(v.__webglFramebuffer))for(let X=0;X<v.__webglFramebuffer.length;X++)i.deleteFramebuffer(v.__webglFramebuffer[X]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let X=0;X<v.__webglColorRenderbuffer.length;X++)v.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[X]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let V=E.textures;for(let X=0,pt=V.length;X<pt;X++){let j=n.get(V[X]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(V[X])}n.remove(E)}let I=0;function O(){I=0}function G(){let E=I;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),I+=1,E}function K(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function Y(E,v){let V=n.get(E);if(E.isVideoTexture&&xt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let X=E.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(V,E,v);return}}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+v)}function J(E,v){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){it(V,E,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+v)}function ht(E,v){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){it(V,E,v);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+v)}function k(E,v){let V=n.get(E);if(E.version>0&&V.__version!==E.version){ft(V,E,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+v)}let at={[Vo]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[Ho]:i.MIRRORED_REPEAT},gt={[An]:i.NEAREST,[nf]:i.NEAREST_MIPMAP_NEAREST,[js]:i.NEAREST_MIPMAP_LINEAR,[Zn]:i.LINEAR,[Ta]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},Et={[af]:i.NEVER,[df]:i.ALWAYS,[cf]:i.LESS,[wl]:i.LEQUAL,[lf]:i.EQUAL,[uf]:i.GEQUAL,[hf]:i.GREATER,[ff]:i.NOTEQUAL};function Wt(E,v){if(v.type===Kn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Zn||v.magFilter===Ta||v.magFilter===js||v.magFilter===Gi||v.minFilter===Zn||v.minFilter===Ta||v.minFilter===js||v.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,at[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,at[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,at[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,gt[v.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,gt[v.minFilter]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Et[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===An||v.minFilter!==js&&v.minFilter!==Gi||v.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Yt(E,v){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",T));let X=v.source,pt=p.get(X);pt===void 0&&(pt={},p.set(X,pt));let j=K(v);if(j!==E.__cacheKey){pt[j]===void 0&&(pt[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),pt[j].usedTimes++;let Ft=pt[E.__cacheKey];Ft!==void 0&&(pt[E.__cacheKey].usedTimes--,Ft.usedTimes===0&&w(v)),E.__cacheKey=j,E.__webglTexture=pt[j].texture}return V}function jt(E,v,V){return Math.floor(Math.floor(E/V)/v)}function kt(E,v,V,X){let j=E.updateRanges;if(j.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,V,X,v.data);else{j.sort((vt,Ct)=>vt.start-Ct.start);let Ft=0;for(let vt=1;vt<j.length;vt++){let Ct=j[Ft],L=j[vt],z=Ct.start+Ct.count,F=jt(L.start,v.width,4),nt=jt(Ct.start,v.width,4);L.start<=z+1&&F===nt&&jt(L.start+L.count-1,v.width,4)===F?Ct.count=Math.max(Ct.count,L.start+L.count-Ct.start):(++Ft,j[Ft]=L)}j.length=Ft+1;let wt=i.getParameter(i.UNPACK_ROW_LENGTH),Ot=i.getParameter(i.UNPACK_SKIP_PIXELS),Nt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let vt=0,Ct=j.length;vt<Ct;vt++){let L=j[vt],z=Math.floor(L.start/4),F=Math.ceil(L.count/4),nt=z%v.width,C=Math.floor(z/v.width),W=F,$=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),i.pixelStorei(i.UNPACK_SKIP_ROWS,C),e.texSubImage2D(i.TEXTURE_2D,0,nt,C,W,$,V,X,v.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,wt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ot),i.pixelStorei(i.UNPACK_SKIP_ROWS,Nt)}}function it(E,v,V){let X=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(X=i.TEXTURE_3D);let pt=Yt(E,v),j=v.source;e.bindTexture(X,E.__webglTexture,i.TEXTURE0+V);let Ft=n.get(j);if(j.version!==Ft.__version||pt===!0){e.activeTexture(i.TEXTURE0+V);let wt=Me.getPrimaries(Me.workingColorSpace),Ot=v.colorSpace===Ai?null:Me.getPrimaries(v.colorSpace),Nt=v.colorSpace===Ai||wt===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let vt=x(v.image,!1,r.maxTextureSize);vt=Gt(v,vt);let Ct=s.convert(v.format,v.colorSpace),L=s.convert(v.type),z=b(v.internalFormat,Ct,L,v.colorSpace,v.isVideoTexture);Wt(X,v);let F,nt=v.mipmaps,C=v.isVideoTexture!==!0,W=Ft.__version===void 0||pt===!0,$=j.dataReady,mt=A(v,vt);if(v.isDepthTexture)z=_(v.format===$r,v.type),W&&(C?e.texStorage2D(i.TEXTURE_2D,1,z,vt.width,vt.height):e.texImage2D(i.TEXTURE_2D,0,z,vt.width,vt.height,0,Ct,L,null));else if(v.isDataTexture)if(nt.length>0){C&&W&&e.texStorage2D(i.TEXTURE_2D,mt,z,nt[0].width,nt[0].height);for(let st=0,tt=nt.length;st<tt;st++)F=nt[st],C?$&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,F.width,F.height,Ct,L,F.data):e.texImage2D(i.TEXTURE_2D,st,z,F.width,F.height,0,Ct,L,F.data);v.generateMipmaps=!1}else C?(W&&e.texStorage2D(i.TEXTURE_2D,mt,z,vt.width,vt.height),$&&kt(v,vt,Ct,L)):e.texImage2D(i.TEXTURE_2D,0,z,vt.width,vt.height,0,Ct,L,vt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){C&&W&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,z,nt[0].width,nt[0].height,vt.depth);for(let st=0,tt=nt.length;st<tt;st++)if(F=nt[st],v.format!==Wn)if(Ct!==null)if(C){if($)if(v.layerUpdates.size>0){let N=Pl(F.width,F.height,v.format,v.type);for(let ot of v.layerUpdates){let _t=F.data.subarray(ot*N/F.data.BYTES_PER_ELEMENT,(ot+1)*N/F.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,ot,F.width,F.height,1,Ct,_t)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,F.width,F.height,vt.depth,Ct,F.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,z,F.width,F.height,vt.depth,0,F.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else C?$&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,F.width,F.height,vt.depth,Ct,L,F.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,z,F.width,F.height,vt.depth,0,Ct,L,F.data)}else{C&&W&&e.texStorage2D(i.TEXTURE_2D,mt,z,nt[0].width,nt[0].height);for(let st=0,tt=nt.length;st<tt;st++)F=nt[st],v.format!==Wn?Ct!==null?C?$&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,F.width,F.height,Ct,F.data):e.compressedTexImage2D(i.TEXTURE_2D,st,z,F.width,F.height,0,F.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):C?$&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,F.width,F.height,Ct,L,F.data):e.texImage2D(i.TEXTURE_2D,st,z,F.width,F.height,0,Ct,L,F.data)}else if(v.isDataArrayTexture)if(C){if(W&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,z,vt.width,vt.height,vt.depth),$)if(v.layerUpdates.size>0){let st=Pl(vt.width,vt.height,v.format,v.type);for(let tt of v.layerUpdates){let N=vt.data.subarray(tt*st/vt.data.BYTES_PER_ELEMENT,(tt+1)*st/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,vt.width,vt.height,1,Ct,L,N)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Ct,L,vt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,z,vt.width,vt.height,vt.depth,0,Ct,L,vt.data);else if(v.isData3DTexture)C?(W&&e.texStorage3D(i.TEXTURE_3D,mt,z,vt.width,vt.height,vt.depth),$&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Ct,L,vt.data)):e.texImage3D(i.TEXTURE_3D,0,z,vt.width,vt.height,vt.depth,0,Ct,L,vt.data);else if(v.isFramebufferTexture){if(W)if(C)e.texStorage2D(i.TEXTURE_2D,mt,z,vt.width,vt.height);else{let st=vt.width,tt=vt.height;for(let N=0;N<mt;N++)e.texImage2D(i.TEXTURE_2D,N,z,st,tt,0,Ct,L,null),st>>=1,tt>>=1}}else if(nt.length>0){if(C&&W){let st=Zt(nt[0]);e.texStorage2D(i.TEXTURE_2D,mt,z,st.width,st.height)}for(let st=0,tt=nt.length;st<tt;st++)F=nt[st],C?$&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Ct,L,F):e.texImage2D(i.TEXTURE_2D,st,z,Ct,L,F);v.generateMipmaps=!1}else if(C){if(W){let st=Zt(vt);e.texStorage2D(i.TEXTURE_2D,mt,z,st.width,st.height)}$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,L,vt)}else e.texImage2D(i.TEXTURE_2D,0,z,Ct,L,vt);m(v)&&d(X),Ft.__version=j.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function ft(E,v,V){if(v.image.length!==6)return;let X=Yt(E,v),pt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+V);let j=n.get(pt);if(pt.version!==j.__version||X===!0){e.activeTexture(i.TEXTURE0+V);let Ft=Me.getPrimaries(Me.workingColorSpace),wt=v.colorSpace===Ai?null:Me.getPrimaries(v.colorSpace),Ot=v.colorSpace===Ai||Ft===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let Nt=v.isCompressedTexture||v.image[0].isCompressedTexture,vt=v.image[0]&&v.image[0].isDataTexture,Ct=[];for(let tt=0;tt<6;tt++)!Nt&&!vt?Ct[tt]=x(v.image[tt],!0,r.maxCubemapSize):Ct[tt]=vt?v.image[tt].image:v.image[tt],Ct[tt]=Gt(v,Ct[tt]);let L=Ct[0],z=s.convert(v.format,v.colorSpace),F=s.convert(v.type),nt=b(v.internalFormat,z,F,v.colorSpace),C=v.isVideoTexture!==!0,W=j.__version===void 0||X===!0,$=pt.dataReady,mt=A(v,L);Wt(i.TEXTURE_CUBE_MAP,v);let st;if(Nt){C&&W&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,nt,L.width,L.height);for(let tt=0;tt<6;tt++){st=Ct[tt].mipmaps;for(let N=0;N<st.length;N++){let ot=st[N];v.format!==Wn?z!==null?C?$&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,N,0,0,ot.width,ot.height,z,ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,N,nt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):C?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,N,0,0,ot.width,ot.height,z,F,ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,N,nt,ot.width,ot.height,0,z,F,ot.data)}}}else{if(st=v.mipmaps,C&&W){st.length>0&&mt++;let tt=Zt(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,nt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(vt){C?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ct[tt].width,Ct[tt].height,z,F,Ct[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,nt,Ct[tt].width,Ct[tt].height,0,z,F,Ct[tt].data);for(let N=0;N<st.length;N++){let _t=st[N].image[tt].image;C?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,N+1,0,0,_t.width,_t.height,z,F,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,N+1,nt,_t.width,_t.height,0,z,F,_t.data)}}else{C?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,z,F,Ct[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,nt,z,F,Ct[tt]);for(let N=0;N<st.length;N++){let ot=st[N];C?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,N+1,0,0,z,F,ot.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,N+1,nt,z,F,ot.image[tt])}}}m(v)&&d(i.TEXTURE_CUBE_MAP),j.__version=pt.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Mt(E,v,V,X,pt,j){let Ft=s.convert(V.format,V.colorSpace),wt=s.convert(V.type),Ot=b(V.internalFormat,Ft,wt,V.colorSpace),Nt=n.get(v),vt=n.get(V);if(vt.__renderTarget=v,!Nt.__hasExternalTextures){let Ct=Math.max(1,v.width>>j),L=Math.max(1,v.height>>j);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,j,Ot,Ct,L,v.depth,0,Ft,wt,null):e.texImage2D(pt,j,Ot,Ct,L,0,Ft,wt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),ct(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,pt,vt.__webglTexture,0,yt(v)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,pt,vt.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(E,v,V){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){let X=v.depthTexture,pt=X&&X.isDepthTexture?X.type:null,j=_(v.stencilBuffer,pt),Ft=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=yt(v);ct(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,j,v.width,v.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,j,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,j,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ft,i.RENDERBUFFER,E)}else{let X=v.textures;for(let pt=0;pt<X.length;pt++){let j=X[pt],Ft=s.convert(j.format,j.colorSpace),wt=s.convert(j.type),Ot=b(j.internalFormat,Ft,wt,j.colorSpace),Nt=yt(v);V&&ct(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,Ot,v.width,v.height):ct(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt,Ot,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Ot,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(E,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(v.depthTexture);X.__renderTarget=v,(!X.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Y(v.depthTexture,0);let pt=X.__webglTexture,j=yt(v);if(v.depthTexture.format===Br)ct(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0);else if(v.depthTexture.format===$r)ct(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function re(E){let v=n.get(E),V=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let X=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),X){let pt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,X.removeEventListener("dispose",pt)};X.addEventListener("dispose",pt),v.__depthDisposeCallback=pt}v.__boundDepthTexture=X}if(E.depthTexture&&!v.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let X=E.texture.mipmaps;X&&X.length>0?Ut(v.__webglFramebuffer[0],E):Ut(v.__webglFramebuffer,E)}else if(V){v.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[X]),v.__webglDepthbuffer[X]===void 0)v.__webglDepthbuffer[X]=i.createRenderbuffer(),Vt(v.__webglDepthbuffer[X],E,!1);else{let pt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=v.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,j)}}else{let X=E.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Vt(v.__webglDepthbuffer,E,!1);else{let pt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,j)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(E,v,V){let X=n.get(E);v!==void 0&&Mt(X.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&re(E)}function R(E){let v=E.texture,V=n.get(E),X=n.get(v);E.addEventListener("dispose",P);let pt=E.textures,j=E.isWebGLCubeRenderTarget===!0,Ft=pt.length>1;if(Ft||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=v.version,o.memory.textures++),j){V.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer[wt]=[];for(let Ot=0;Ot<v.mipmaps.length;Ot++)V.__webglFramebuffer[wt][Ot]=i.createFramebuffer()}else V.__webglFramebuffer[wt]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer=[];for(let wt=0;wt<v.mipmaps.length;wt++)V.__webglFramebuffer[wt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ft)for(let wt=0,Ot=pt.length;wt<Ot;wt++){let Nt=n.get(pt[wt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&ct(E)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let wt=0;wt<pt.length;wt++){let Ot=pt[wt];V.__webglColorRenderbuffer[wt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[wt]);let Nt=s.convert(Ot.format,Ot.colorSpace),vt=s.convert(Ot.type),Ct=b(Ot.internalFormat,Nt,vt,Ot.colorSpace,E.isXRRenderTarget===!0),L=yt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,L,Ct,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,V.__webglColorRenderbuffer[wt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Vt(V.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),Wt(i.TEXTURE_CUBE_MAP,v);for(let wt=0;wt<6;wt++)if(v.mipmaps&&v.mipmaps.length>0)for(let Ot=0;Ot<v.mipmaps.length;Ot++)Mt(V.__webglFramebuffer[wt][Ot],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ot);else Mt(V.__webglFramebuffer[wt],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);m(v)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let wt=0,Ot=pt.length;wt<Ot;wt++){let Nt=pt[wt],vt=n.get(Nt),Ct=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Ct=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ct,vt.__webglTexture),Wt(Ct,Nt),Mt(V.__webglFramebuffer,E,Nt,i.COLOR_ATTACHMENT0+wt,Ct,0),m(Nt)&&d(Ct)}e.unbindTexture()}else{let wt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(wt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,X.__webglTexture),Wt(wt,v),v.mipmaps&&v.mipmaps.length>0)for(let Ot=0;Ot<v.mipmaps.length;Ot++)Mt(V.__webglFramebuffer[Ot],E,v,i.COLOR_ATTACHMENT0,wt,Ot);else Mt(V.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,wt,0);m(v)&&d(wt),e.unbindTexture()}E.depthBuffer&&re(E)}function ut(E){let v=E.textures;for(let V=0,X=v.length;V<X;V++){let pt=v[V];if(m(pt)){let j=y(E),Ft=n.get(pt).__webglTexture;e.bindTexture(j,Ft),d(j),e.unbindTexture()}}}let lt=[],rt=[];function et(E){if(E.samples>0){if(ct(E)===!1){let v=E.textures,V=E.width,X=E.height,pt=i.COLOR_BUFFER_BIT,j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ft=n.get(E),wt=v.length>1;if(wt)for(let Nt=0;Nt<v.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer);let Ot=E.texture.mipmaps;Ot&&Ot.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Nt=0;Nt<v.length;Nt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),wt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[Nt]);let vt=n.get(v[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,vt,0)}i.blitFramebuffer(0,0,V,X,0,0,V,X,pt,i.NEAREST),c===!0&&(lt.length=0,rt.length=0,lt.push(i.COLOR_ATTACHMENT0+Nt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(lt.push(j),rt.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,rt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),wt)for(let Nt=0;Nt<v.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[Nt]);let vt=n.get(v[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function yt(E){return Math.min(r.maxSamples,E.samples)}function ct(E){let v=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function xt(E){let v=o.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function Gt(E,v){let V=E.colorSpace,X=E.format,pt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==er&&V!==Ai&&(Me.getTransfer(V)===Ae?(X!==Wn||pt!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),v}function Zt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=O,this.setTexture2D=Y,this.setTexture2DArray=J,this.setTexture3D=ht,this.setTextureCube=k,this.rebindTextures=ve,this.setupRenderTarget=R,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=ct}function V1(i,t){function e(n,r=Ai){let s,o=Me.getTransfer(r);if(n===$n)return i.UNSIGNED_BYTE;if(n===Ca)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ra)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_l)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gl)return i.BYTE;if(n===xl)return i.SHORT;if(n===Yr)return i.UNSIGNED_SHORT;if(n===Aa)return i.INT;if(n===Wi)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===Zr)return i.HALF_FLOAT;if(n===vl)return i.ALPHA;if(n===bl)return i.RGB;if(n===Wn)return i.RGBA;if(n===Br)return i.DEPTH_COMPONENT;if(n===$r)return i.DEPTH_STENCIL;if(n===Ia)return i.RED;if(n===Pa)return i.RED_INTEGER;if(n===Ml)return i.RG;if(n===La)return i.RG_INTEGER;if(n===Da)return i.RGBA_INTEGER;if(n===Qs||n===to||n===eo||n===no)if(o===Ae)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Qs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===to)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Qs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===to)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===eo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===no)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ua||n===Na||n===Fa||n===Oa)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ua)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Na)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ba||n===za||n===Va)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ba||n===za)return o===Ae?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Va)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ha||n===Ga||n===Wa||n===ka||n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===ja||n===Qa||n===tc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ha)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ga)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wa)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ka)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xa)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qa)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ya)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Za)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ja)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$a)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ka)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ja)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qa)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tc)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ec||n===nc||n===ic)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===ec)return o===Ae?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ic)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rc||n===sc||n===oc||n===ac)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===rc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===sc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ac)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Jr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var H1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G1=`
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

}`,kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ds(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Jn({vertexShader:H1,fragmentShader:G1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new Ee(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xl=class extends vi{constructor(t,e){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,p=null,u=null,g=null,x=typeof XRWebGLBinding<"u",m=new kl,d={},y=e.getContextAttributes(),b=null,_=null,A=[],T=[],P=new bt,D=null,w=new rn;w.viewport=new Te;let M=new rn;M.viewport=new Te;let I=[w,M],O=new ma,G=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let ft=A[it];return ft===void 0&&(ft=new Hr,A[it]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(it){let ft=A[it];return ft===void 0&&(ft=new Hr,A[it]=ft),ft.getGripSpace()},this.getHand=function(it){let ft=A[it];return ft===void 0&&(ft=new Hr,A[it]=ft),ft.getHandSpace()};function Y(it){let ft=T.indexOf(it.inputSource);if(ft===-1)return;let Mt=A[ft];Mt!==void 0&&(Mt.update(it.inputSource,it.frame,l||o),Mt.dispatchEvent({type:it.type,data:it.inputSource}))}function J(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",J),r.removeEventListener("inputsourceschange",ht);for(let it=0;it<A.length;it++){let ft=T[it];ft!==null&&(T[it]=null,A[it].disconnect(ft))}G=null,K=null,m.reset();for(let it in d)delete d[it];t.setRenderTarget(b),u=null,p=null,f=null,r=null,_=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){s=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(it){l=it},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,e)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(it){if(r=it,r!==null){if(b=t.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",J),r.addEventListener("inputsourceschange",ht),y.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(P),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Vt=null,Ut=null;y.depth&&(Ut=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=y.stencil?$r:Br,Vt=y.stencil?Jr:Wi);let re={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:s};f=this.getBinding(),p=f.createProjectionLayer(re),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),_=new ii(p.textureWidth,p.textureHeight,{format:Wn,type:$n,depthTexture:new Ls(p.textureWidth,p.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let Mt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,e,Mt),r.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new ii(u.framebufferWidth,u.framebufferHeight,{format:Wn,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),kt.setContext(r),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ht(it){for(let ft=0;ft<it.removed.length;ft++){let Mt=it.removed[ft],Vt=T.indexOf(Mt);Vt>=0&&(T[Vt]=null,A[Vt].disconnect(Mt))}for(let ft=0;ft<it.added.length;ft++){let Mt=it.added[ft],Vt=T.indexOf(Mt);if(Vt===-1){for(let re=0;re<A.length;re++)if(re>=T.length){T.push(Mt),Vt=re;break}else if(T[re]===null){T[re]=Mt,Vt=re;break}if(Vt===-1)break}let Ut=A[Vt];Ut&&Ut.connect(Mt)}}let k=new U,at=new U;function gt(it,ft,Mt){k.setFromMatrixPosition(ft.matrixWorld),at.setFromMatrixPosition(Mt.matrixWorld);let Vt=k.distanceTo(at),Ut=ft.projectionMatrix.elements,re=Mt.projectionMatrix.elements,ve=Ut[14]/(Ut[10]-1),R=Ut[14]/(Ut[10]+1),ut=(Ut[9]+1)/Ut[5],lt=(Ut[9]-1)/Ut[5],rt=(Ut[8]-1)/Ut[0],et=(re[8]+1)/re[0],yt=ve*rt,ct=ve*et,xt=Vt/(-rt+et),Gt=xt*-rt;if(ft.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(Gt),it.translateZ(xt),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),Ut[10]===-1)it.projectionMatrix.copy(ft.projectionMatrix),it.projectionMatrixInverse.copy(ft.projectionMatrixInverse);else{let Zt=ve+xt,E=R+xt,v=yt-Gt,V=ct+(Vt-Gt),X=ut*R/E*Zt,pt=lt*R/E*Zt;it.projectionMatrix.makePerspective(v,V,X,pt,Zt,E),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function Et(it,ft){ft===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(ft.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(r===null)return;let ft=it.near,Mt=it.far;m.texture!==null&&(m.depthNear>0&&(ft=m.depthNear),m.depthFar>0&&(Mt=m.depthFar)),O.near=M.near=w.near=ft,O.far=M.far=w.far=Mt,(G!==O.near||K!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),G=O.near,K=O.far),O.layers.mask=it.layers.mask|6,w.layers.mask=O.layers.mask&3,M.layers.mask=O.layers.mask&5;let Vt=it.parent,Ut=O.cameras;Et(O,Vt);for(let re=0;re<Ut.length;re++)Et(Ut[re],Vt);Ut.length===2?gt(O,w,M):O.projectionMatrix.copy(w.projectionMatrix),Wt(it,O,Vt)};function Wt(it,ft,Mt){Mt===null?it.matrix.copy(ft.matrixWorld):(it.matrix.copy(Mt.matrixWorld),it.matrix.invert(),it.matrix.multiply(ft.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(ft.projectionMatrix),it.projectionMatrixInverse.copy(ft.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=Wo*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(p===null&&u===null))return c},this.setFoveation=function(it){c=it,p!==null&&(p.fixedFoveation=it),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=it)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(it){return d[it]};let Yt=null;function jt(it,ft){if(h=ft.getViewerPose(l||o),g=ft,h!==null){let Mt=h.views;u!==null&&(t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_));let Vt=!1;Mt.length!==O.cameras.length&&(O.cameras.length=0,Vt=!0);for(let R=0;R<Mt.length;R++){let ut=Mt[R],lt=null;if(u!==null)lt=u.getViewport(ut);else{let et=f.getViewSubImage(p,ut);lt=et.viewport,R===0&&(t.setRenderTargetTextures(_,et.colorTexture,et.depthStencilTexture),t.setRenderTarget(_))}let rt=I[R];rt===void 0&&(rt=new rn,rt.layers.enable(R),rt.viewport=new Te,I[R]=rt),rt.matrix.fromArray(ut.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(ut.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(lt.x,lt.y,lt.width,lt.height),R===0&&(O.matrix.copy(rt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Vt===!0&&O.cameras.push(rt)}let Ut=r.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let R=f.getDepthInformation(Mt[0]);R&&R.isValid&&R.texture&&m.init(R,r.renderState)}if(Ut&&Ut.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let R=0;R<Mt.length;R++){let ut=Mt[R].camera;if(ut){let lt=d[ut];lt||(lt=new Ds,d[ut]=lt);let rt=f.getCameraImage(ut);lt.sourceTexture=rt}}}}for(let Mt=0;Mt<A.length;Mt++){let Vt=T[Mt],Ut=A[Mt];Vt!==null&&Ut!==void 0&&Ut.update(Vt,ft,l||o)}Yt&&Yt(it,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),g=null}let kt=new qf;kt.setAnimationLoop(jt),this.setAnimationLoop=function(it){Yt=it},this.dispose=function(){}}},ur=new Fn,W1=new Ce;function k1(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Al(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,y,b,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),f(m,d)):d.isMeshPhongMaterial?(s(m,d),h(m,d)):d.isMeshStandardMaterial?(s(m,d),p(m,d),d.isMeshPhysicalMaterial&&u(m,d,_)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),x(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,y,b):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===fn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===fn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=t.get(d),b=y.envMap,_=y.envMapRotation;b&&(m.envMap.value=b,ur.copy(_),ur.x*=-1,ur.y*=-1,ur.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),m.envMapRotation.value.setFromMatrix4(W1.makeRotationFromEuler(ur)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,y,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=b*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function u(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===fn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let y=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function X1(i,t,e,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,b){let _=b.program;n.uniformBlockBinding(y,_)}function l(y,b){let _=r[y.id];_===void 0&&(g(y),_=h(y),r[y.id]=_,y.addEventListener("dispose",m));let A=b.program;n.updateUBOMapping(y,A);let T=t.render.frame;s[y.id]!==T&&(p(y),s[y.id]=T)}function h(y){let b=f();y.__bindingPointIndex=b;let _=i.createBuffer(),A=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){let b=r[y.id],_=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,P=_.length;T<P;T++){let D=Array.isArray(_[T])?_[T]:[_[T]];for(let w=0,M=D.length;w<M;w++){let I=D[w];if(u(I,T,w,A)===!0){let O=I.__offset,G=Array.isArray(I.value)?I.value:[I.value],K=0;for(let Y=0;Y<G.length;Y++){let J=G[Y],ht=x(J);typeof J=="number"||typeof J=="boolean"?(I.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,O+K,I.__data)):J.isMatrix3?(I.__data[0]=J.elements[0],I.__data[1]=J.elements[1],I.__data[2]=J.elements[2],I.__data[3]=0,I.__data[4]=J.elements[3],I.__data[5]=J.elements[4],I.__data[6]=J.elements[5],I.__data[7]=0,I.__data[8]=J.elements[6],I.__data[9]=J.elements[7],I.__data[10]=J.elements[8],I.__data[11]=0):(J.toArray(I.__data,K),K+=ht.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,b,_,A){let T=y.value,P=b+"_"+_;if(A[P]===void 0)return typeof T=="number"||typeof T=="boolean"?A[P]=T:A[P]=T.clone(),!0;{let D=A[P];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return A[P]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function g(y){let b=y.uniforms,_=0,A=16;for(let P=0,D=b.length;P<D;P++){let w=Array.isArray(b[P])?b[P]:[b[P]];for(let M=0,I=w.length;M<I;M++){let O=w[M],G=Array.isArray(O.value)?O.value:[O.value];for(let K=0,Y=G.length;K<Y;K++){let J=G[K],ht=x(J),k=_%A,at=k%ht.boundary,gt=k+at;_+=at,gt!==0&&A-gt<ht.storage&&(_+=A-gt),O.__data=new Float32Array(ht.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=ht.storage}}}let T=_%A;return T>0&&(_+=A-T),y.__size=_,y.__cache={},this}function x(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function m(y){let b=y.target;b.removeEventListener("dispose",m);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function d(){for(let y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:c,update:l,dispose:d}}var ns=class{constructor(t={}){let{canvas:e=pf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,y=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,A=!1;this._outputColorSpace=Nn;let T=0,P=0,D=null,w=-1,M=null,I=new Te,O=new Te,G=null,K=new te(0),Y=0,J=e.width,ht=e.height,k=1,at=null,gt=null,Et=new Te(0,0,J,ht),Wt=new Te(0,0,J,ht),Yt=!1,jt=new Gr,kt=!1,it=!1,ft=new Ce,Mt=new U,Vt=new Te,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function ve(){return D===null?k:1}let R=n;function ut(S,B){return e.getContext(S,B)}try{let S={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",st,!1),R===null){let B="webgl2";if(R=ut(B,S),R===null)throw ut(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let lt,rt,et,yt,ct,xt,Gt,Zt,E,v,V,X,pt,j,Ft,wt,Ot,Nt,vt,Ct,L,z,F,nt;function C(){lt=new l0(R),lt.init(),z=new V1(R,lt),rt=new n0(R,lt,t,z),et=new B1(R,lt),rt.reversedDepthBuffer&&p&&et.buffers.depth.setReversed(!0),yt=new u0(R),ct=new E1,xt=new z1(R,lt,et,ct,rt,z,yt),Gt=new r0(_),Zt=new c0(_),E=new _d(R),F=new t0(R,E),v=new h0(R,E,yt,F),V=new p0(R,v,E,yt),vt=new d0(R,rt,xt),wt=new i0(ct),X=new S1(_,Gt,Zt,lt,rt,F,wt),pt=new k1(_,ct),j=new A1,Ft=new D1(lt),Nt=new Qm(_,Gt,Zt,et,V,u,c),Ot=new F1(_,V,rt),nt=new X1(R,yt,rt,et),Ct=new e0(R,lt,yt),L=new f0(R,lt,yt),yt.programs=X.programs,_.capabilities=rt,_.extensions=lt,_.properties=ct,_.renderLists=j,_.shadowMap=Ot,_.state=et,_.info=yt}C();let W=new Xl(_,R);this.xr=W,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let S=lt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=lt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(S){S!==void 0&&(k=S,this.setSize(J,ht,!1))},this.getSize=function(S){return S.set(J,ht)},this.setSize=function(S,B,q=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=S,ht=B,e.width=Math.floor(S*k),e.height=Math.floor(B*k),q===!0&&(e.style.width=S+"px",e.style.height=B+"px"),this.setViewport(0,0,S,B)},this.getDrawingBufferSize=function(S){return S.set(J*k,ht*k).floor()},this.setDrawingBufferSize=function(S,B,q){J=S,ht=B,k=q,e.width=Math.floor(S*q),e.height=Math.floor(B*q),this.setViewport(0,0,S,B)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(Et)},this.setViewport=function(S,B,q,Z){S.isVector4?Et.set(S.x,S.y,S.z,S.w):Et.set(S,B,q,Z),et.viewport(I.copy(Et).multiplyScalar(k).round())},this.getScissor=function(S){return S.copy(Wt)},this.setScissor=function(S,B,q,Z){S.isVector4?Wt.set(S.x,S.y,S.z,S.w):Wt.set(S,B,q,Z),et.scissor(O.copy(Wt).multiplyScalar(k).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(S){et.setScissorTest(Yt=S)},this.setOpaqueSort=function(S){at=S},this.setTransparentSort=function(S){gt=S},this.getClearColor=function(S){return S.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(S=!0,B=!0,q=!0){let Z=0;if(S){let H=!1;if(D!==null){let St=D.texture.format;H=St===Da||St===La||St===Pa}if(H){let St=D.texture.type,Dt=St===$n||St===Wi||St===Yr||St===Jr||St===Ca||St===Ra,Ht=Nt.getClearColor(),Bt=Nt.getClearAlpha(),Qt=Ht.r,ee=Ht.g,Jt=Ht.b;Dt?(g[0]=Qt,g[1]=ee,g[2]=Jt,g[3]=Bt,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=Qt,x[1]=ee,x[2]=Jt,x[3]=Bt,R.clearBufferiv(R.COLOR,0,x))}else Z|=R.COLOR_BUFFER_BIT}B&&(Z|=R.DEPTH_BUFFER_BIT),q&&(Z|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),Nt.dispose(),j.dispose(),Ft.dispose(),ct.dispose(),Gt.dispose(),Zt.dispose(),V.dispose(),F.dispose(),nt.dispose(),X.dispose(),W.dispose(),W.removeEventListener("sessionstart",le),W.removeEventListener("sessionend",fe),nn.stop()};function $(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let S=yt.autoReset,B=Ot.enabled,q=Ot.autoUpdate,Z=Ot.needsUpdate,H=Ot.type;C(),yt.autoReset=S,Ot.enabled=B,Ot.autoUpdate=q,Ot.needsUpdate=Z,Ot.type=H}function st(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function tt(S){let B=S.target;B.removeEventListener("dispose",tt),N(B)}function N(S){ot(S),ct.remove(S)}function ot(S){let B=ct.get(S).programs;B!==void 0&&(B.forEach(function(q){X.releaseProgram(q)}),S.isShaderMaterial&&X.releaseShaderCache(S))}this.renderBufferDirect=function(S,B,q,Z,H,St){B===null&&(B=Ut);let Dt=H.isMesh&&H.matrixWorld.determinant()<0,Ht=wn(S,B,q,Z,H);et.setMaterial(Z,Dt);let Bt=q.index,Qt=1;if(Z.wireframe===!0){if(Bt=v.getWireframeAttribute(q),Bt===void 0)return;Qt=2}let ee=q.drawRange,Jt=q.attributes.position,xe=ee.start*Qt,Pe=(ee.start+ee.count)*Qt;St!==null&&(xe=Math.max(xe,St.start*Qt),Pe=Math.min(Pe,(St.start+St.count)*Qt)),Bt!==null?(xe=Math.max(xe,0),Pe=Math.min(Pe,Bt.count)):Jt!=null&&(xe=Math.max(xe,0),Pe=Math.min(Pe,Jt.count));let Ye=Pe-xe;if(Ye<0||Ye===1/0)return;F.setup(H,Z,Ht,q,Bt);let Be,De=Ct;if(Bt!==null&&(Be=E.get(Bt),De=L,De.setIndex(Be)),H.isMesh)Z.wireframe===!0?(et.setLineWidth(Z.wireframeLinewidth*ve()),De.setMode(R.LINES)):De.setMode(R.TRIANGLES);else if(H.isLine){let Kt=Z.linewidth;Kt===void 0&&(Kt=1),et.setLineWidth(Kt*ve()),H.isLineSegments?De.setMode(R.LINES):H.isLineLoop?De.setMode(R.LINE_LOOP):De.setMode(R.LINE_STRIP)}else H.isPoints?De.setMode(R.POINTS):H.isSprite&&De.setMode(R.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)zr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),De.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))De.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Kt=H._multiDrawStarts,Ge=H._multiDrawCounts,Se=H._multiDrawCount,Pn=Bt?E.get(Bt).bytesPerElement:1,wr=ct.get(Z).currentProgram.getUniforms();for(let Ln=0;Ln<Se;Ln++)wr.setValue(R,"_gl_DrawID",Ln),De.render(Kt[Ln]/Pn,Ge[Ln])}else if(H.isInstancedMesh)De.renderInstances(xe,Ye,H.count);else if(q.isInstancedBufferGeometry){let Kt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ge=Math.min(q.instanceCount,Kt);De.renderInstances(xe,Ye,Ge)}else De.render(xe,Ye)};function _t(S,B,q){S.transparent===!0&&S.side===ci&&S.forceSinglePass===!1?(S.side=fn,S.needsUpdate=!0,Ie(S,B,q),S.side=_i,S.needsUpdate=!0,Ie(S,B,q),S.side=ci):Ie(S,B,q)}this.compile=function(S,B,q=null){q===null&&(q=S),d=Ft.get(q),d.init(B),b.push(d),q.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(d.pushLight(H),H.castShadow&&d.pushShadow(H))}),S!==q&&S.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(d.pushLight(H),H.castShadow&&d.pushShadow(H))}),d.setupLights();let Z=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let St=H.material;if(St)if(Array.isArray(St))for(let Dt=0;Dt<St.length;Dt++){let Ht=St[Dt];_t(Ht,q,H),Z.add(Ht)}else _t(St,q,H),Z.add(St)}),d=b.pop(),Z},this.compileAsync=function(S,B,q=null){let Z=this.compile(S,B,q);return new Promise(H=>{function St(){if(Z.forEach(function(Dt){ct.get(Dt).currentProgram.isReady()&&Z.delete(Dt)}),Z.size===0){H(S);return}setTimeout(St,10)}lt.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Pt=null;function Lt(S){Pt&&Pt(S)}function le(){nn.stop()}function fe(){nn.start()}let nn=new qf;nn.setAnimationLoop(Lt),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(S){Pt=S,W.setAnimationLoop(S),S===null?nn.stop():nn.start()},W.addEventListener("sessionstart",le),W.addEventListener("sessionend",fe),this.render=function(S,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(B),B=W.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,B,D),d=Ft.get(S,b.length),d.init(B),b.push(d),ft.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),jt.setFromProjectionMatrix(ft,Yn,B.reversedDepth),it=this.localClippingEnabled,kt=wt.init(this.clippingPlanes,it),m=j.get(S,y.length),m.init(),y.push(m),W.enabled===!0&&W.isPresenting===!0){let St=_.xr.getDepthSensingMesh();St!==null&&je(St,B,-1/0,_.sortObjects)}je(S,B,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(at,gt),re=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,re&&Nt.addToRenderList(m,S),this.info.render.frame++,kt===!0&&wt.beginShadows();let q=d.state.shadowsArray;Ot.render(q,S,B),kt===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,H=m.transmissive;if(d.setupLights(),B.isArrayCamera){let St=B.cameras;if(H.length>0)for(let Dt=0,Ht=St.length;Dt<Ht;Dt++){let Bt=St[Dt];Je(Z,H,S,Bt)}re&&Nt.render(S);for(let Dt=0,Ht=St.length;Dt<Ht;Dt++){let Bt=St[Dt];Qe(m,S,Bt,Bt.viewport)}}else H.length>0&&Je(Z,H,S,B),re&&Nt.render(S),Qe(m,S,B);D!==null&&P===0&&(xt.updateMultisampleRenderTarget(D),xt.updateRenderTargetMipmap(D)),S.isScene===!0&&S.onAfterRender(_,S,B),F.resetDefaultState(),w=-1,M=null,b.pop(),b.length>0?(d=b[b.length-1],kt===!0&&wt.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function je(S,B,q,Z){if(S.visible===!1)return;if(S.layers.test(B.layers)){if(S.isGroup)q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(B);else if(S.isLight)d.pushLight(S),S.castShadow&&d.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||jt.intersectsSprite(S)){Z&&Vt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ft);let Dt=V.update(S),Ht=S.material;Ht.visible&&m.push(S,Dt,Ht,q,Vt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||jt.intersectsObject(S))){let Dt=V.update(S),Ht=S.material;if(Z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Vt.copy(S.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),Vt.copy(Dt.boundingSphere.center)),Vt.applyMatrix4(S.matrixWorld).applyMatrix4(ft)),Array.isArray(Ht)){let Bt=Dt.groups;for(let Qt=0,ee=Bt.length;Qt<ee;Qt++){let Jt=Bt[Qt],xe=Ht[Jt.materialIndex];xe&&xe.visible&&m.push(S,Dt,xe,q,Vt.z,Jt)}}else Ht.visible&&m.push(S,Dt,Ht,q,Vt.z,null)}}let St=S.children;for(let Dt=0,Ht=St.length;Dt<Ht;Dt++)je(St[Dt],B,q,Z)}function Qe(S,B,q,Z){let H=S.opaque,St=S.transmissive,Dt=S.transparent;d.setupLightsView(q),kt===!0&&wt.setGlobalState(_.clippingPlanes,q),Z&&et.viewport(I.copy(Z)),H.length>0&&dt(H,B,q),St.length>0&&dt(St,B,q),Dt.length>0&&dt(Dt,B,q),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function Je(S,B,q,Z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Z.id]===void 0&&(d.state.transmissionRenderTarget[Z.id]=new ii(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Zr:$n,minFilter:Gi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Me.workingColorSpace}));let St=d.state.transmissionRenderTarget[Z.id],Dt=Z.viewport||I;St.setSize(Dt.z*_.transmissionResolutionScale,Dt.w*_.transmissionResolutionScale);let Ht=_.getRenderTarget(),Bt=_.getActiveCubeFace(),Qt=_.getActiveMipmapLevel();_.setRenderTarget(St),_.getClearColor(K),Y=_.getClearAlpha(),Y<1&&_.setClearColor(16777215,.5),_.clear(),re&&Nt.render(q);let ee=_.toneMapping;_.toneMapping=Ti;let Jt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),d.setupLightsView(Z),kt===!0&&wt.setGlobalState(_.clippingPlanes,Z),dt(S,q,Z),xt.updateMultisampleRenderTarget(St),xt.updateRenderTargetMipmap(St),lt.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let Pe=0,Ye=B.length;Pe<Ye;Pe++){let Be=B[Pe],De=Be.object,Kt=Be.geometry,Ge=Be.material,Se=Be.group;if(Ge.side===ci&&De.layers.test(Z.layers)){let Pn=Ge.side;Ge.side=fn,Ge.needsUpdate=!0,oe(De,q,Z,Kt,Ge,Se),Ge.side=Pn,Ge.needsUpdate=!0,xe=!0}}xe===!0&&(xt.updateMultisampleRenderTarget(St),xt.updateRenderTargetMipmap(St))}_.setRenderTarget(Ht,Bt,Qt),_.setClearColor(K,Y),Jt!==void 0&&(Z.viewport=Jt),_.toneMapping=ee}function dt(S,B,q){let Z=B.isScene===!0?B.overrideMaterial:null;for(let H=0,St=S.length;H<St;H++){let Dt=S[H],Ht=Dt.object,Bt=Dt.geometry,Qt=Dt.group,ee=Dt.material;ee.allowOverride===!0&&Z!==null&&(ee=Z),Ht.layers.test(q.layers)&&oe(Ht,B,q,Bt,ee,Qt)}}function oe(S,B,q,Z,H,St){S.onBeforeRender(_,B,q,Z,H,St),S.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(_,B,q,Z,S,St),H.transparent===!0&&H.side===ci&&H.forceSinglePass===!1?(H.side=fn,H.needsUpdate=!0,_.renderBufferDirect(q,B,Z,H,S,St),H.side=_i,H.needsUpdate=!0,_.renderBufferDirect(q,B,Z,H,S,St),H.side=ci):_.renderBufferDirect(q,B,Z,H,S,St),S.onAfterRender(_,B,q,Z,H,St)}function Ie(S,B,q){B.isScene!==!0&&(B=Ut);let Z=ct.get(S),H=d.state.lights,St=d.state.shadowsArray,Dt=H.state.version,Ht=X.getParameters(S,H.state,St,B,q),Bt=X.getProgramCacheKey(Ht),Qt=Z.programs;Z.environment=S.isMeshStandardMaterial?B.environment:null,Z.fog=B.fog,Z.envMap=(S.isMeshStandardMaterial?Zt:Gt).get(S.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&S.envMap===null?B.environmentRotation:S.envMapRotation,Qt===void 0&&(S.addEventListener("dispose",tt),Qt=new Map,Z.programs=Qt);let ee=Qt.get(Bt);if(ee!==void 0){if(Z.currentProgram===ee&&Z.lightsStateVersion===Dt)return yn(S,Ht),ee}else Ht.uniforms=X.getUniforms(S),S.onBeforeCompile(Ht,_),ee=X.acquireProgram(Ht,Bt),Qt.set(Bt,ee),Z.uniforms=Ht.uniforms;let Jt=Z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Jt.clippingPlanes=wt.uniform),yn(S,Ht),Z.needsLights=qi(S),Z.lightsStateVersion=Dt,Z.needsLights&&(Jt.ambientLightColor.value=H.state.ambient,Jt.lightProbe.value=H.state.probe,Jt.directionalLights.value=H.state.directional,Jt.directionalLightShadows.value=H.state.directionalShadow,Jt.spotLights.value=H.state.spot,Jt.spotLightShadows.value=H.state.spotShadow,Jt.rectAreaLights.value=H.state.rectArea,Jt.ltc_1.value=H.state.rectAreaLTC1,Jt.ltc_2.value=H.state.rectAreaLTC2,Jt.pointLights.value=H.state.point,Jt.pointLightShadows.value=H.state.pointShadow,Jt.hemisphereLights.value=H.state.hemi,Jt.directionalShadowMap.value=H.state.directionalShadowMap,Jt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Jt.spotShadowMap.value=H.state.spotShadowMap,Jt.spotLightMatrix.value=H.state.spotLightMatrix,Jt.spotLightMap.value=H.state.spotLightMap,Jt.pointShadowMap.value=H.state.pointShadowMap,Jt.pointShadowMatrix.value=H.state.pointShadowMatrix),Z.currentProgram=ee,Z.uniformsList=null,ee}function cn(S){if(S.uniformsList===null){let B=S.currentProgram.getUniforms();S.uniformsList=ts.seqWithValue(B.seq,S.uniforms)}return S.uniformsList}function yn(S,B){let q=ct.get(S);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function wn(S,B,q,Z,H){B.isScene!==!0&&(B=Ut),xt.resetTextureUnits();let St=B.fog,Dt=Z.isMeshStandardMaterial?B.environment:null,Ht=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:er,Bt=(Z.isMeshStandardMaterial?Zt:Gt).get(Z.envMap||Dt),Qt=Z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ee=!!q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Jt=!!q.morphAttributes.position,xe=!!q.morphAttributes.normal,Pe=!!q.morphAttributes.color,Ye=Ti;Z.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ye=_.toneMapping);let Be=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,De=Be!==void 0?Be.length:0,Kt=ct.get(Z),Ge=d.state.lights;if(kt===!0&&(it===!0||S!==M)){let vn=S===M&&Z.id===w;wt.setState(Z,S,vn)}let Se=!1;Z.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==Ge.state.version||Kt.outputColorSpace!==Ht||H.isBatchedMesh&&Kt.batching===!1||!H.isBatchedMesh&&Kt.batching===!0||H.isBatchedMesh&&Kt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Kt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Kt.instancing===!1||!H.isInstancedMesh&&Kt.instancing===!0||H.isSkinnedMesh&&Kt.skinning===!1||!H.isSkinnedMesh&&Kt.skinning===!0||H.isInstancedMesh&&Kt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Kt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Kt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Kt.instancingMorph===!1&&H.morphTexture!==null||Kt.envMap!==Bt||Z.fog===!0&&Kt.fog!==St||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==wt.numPlanes||Kt.numIntersection!==wt.numIntersection)||Kt.vertexAlphas!==Qt||Kt.vertexTangents!==ee||Kt.morphTargets!==Jt||Kt.morphNormals!==xe||Kt.morphColors!==Pe||Kt.toneMapping!==Ye||Kt.morphTargetsCount!==De)&&(Se=!0):(Se=!0,Kt.__version=Z.version);let Pn=Kt.currentProgram;Se===!0&&(Pn=Ie(Z,B,H));let wr=!1,Ln=!1,cs=!1,We=Pn.getUniforms(),Vn=Kt.uniforms;if(et.useProgram(Pn.program)&&(wr=!0,Ln=!0,cs=!0),Z.id!==w&&(w=Z.id,Ln=!0),wr||M!==S){et.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),We.setValue(R,"projectionMatrix",S.projectionMatrix),We.setValue(R,"viewMatrix",S.matrixWorldInverse);let Sn=We.map.cameraPosition;Sn!==void 0&&Sn.setValue(R,Mt.setFromMatrixPosition(S.matrixWorld)),rt.logarithmicDepthBuffer&&We.setValue(R,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&We.setValue(R,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,Ln=!0,cs=!0)}if(H.isSkinnedMesh){We.setOptional(R,H,"bindMatrix"),We.setOptional(R,H,"bindMatrixInverse");let vn=H.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),We.setValue(R,"boneTexture",vn.boneTexture,xt))}H.isBatchedMesh&&(We.setOptional(R,H,"batchingTexture"),We.setValue(R,"batchingTexture",H._matricesTexture,xt),We.setOptional(R,H,"batchingIdTexture"),We.setValue(R,"batchingIdTexture",H._indirectTexture,xt),We.setOptional(R,H,"batchingColorTexture"),H._colorsTexture!==null&&We.setValue(R,"batchingColorTexture",H._colorsTexture,xt));let Hn=q.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&vt.update(H,q,Pn),(Ln||Kt.receiveShadow!==H.receiveShadow)&&(Kt.receiveShadow=H.receiveShadow,We.setValue(R,"receiveShadow",H.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Vn.envMap.value=Bt,Vn.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&B.environment!==null&&(Vn.envMapIntensity.value=B.environmentIntensity),Ln&&(We.setValue(R,"toneMappingExposure",_.toneMappingExposure),Kt.needsLights&&ei(Vn,cs),St&&Z.fog===!0&&pt.refreshFogUniforms(Vn,St),pt.refreshMaterialUniforms(Vn,Z,k,ht,d.state.transmissionRenderTarget[S.id]),ts.upload(R,cn(Kt),Vn,xt)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ts.upload(R,cn(Kt),Vn,xt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&We.setValue(R,"center",H.center),We.setValue(R,"modelViewMatrix",H.modelViewMatrix),We.setValue(R,"normalMatrix",H.normalMatrix),We.setValue(R,"modelMatrix",H.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let vn=Z.uniformsGroups;for(let Sn=0,Sc=vn.length;Sn<Sc;Sn++){let Yi=vn[Sn];nt.update(Yi,Pn),nt.bind(Yi,Pn)}}return Pn}function ei(S,B){S.ambientLightColor.needsUpdate=B,S.lightProbe.needsUpdate=B,S.directionalLights.needsUpdate=B,S.directionalLightShadows.needsUpdate=B,S.pointLights.needsUpdate=B,S.pointLightShadows.needsUpdate=B,S.spotLights.needsUpdate=B,S.spotLightShadows.needsUpdate=B,S.rectAreaLights.needsUpdate=B,S.hemisphereLights.needsUpdate=B}function qi(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(S,B,q){let Z=ct.get(S);Z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),ct.get(S.texture).__webglTexture=B,ct.get(S.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,B){let q=ct.get(S);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0};let Fe=R.createFramebuffer();this.setRenderTarget=function(S,B=0,q=0){D=S,T=B,P=q;let Z=!0,H=null,St=!1,Dt=!1;if(S){let Bt=ct.get(S);if(Bt.__useDefaultFramebuffer!==void 0)et.bindFramebuffer(R.FRAMEBUFFER,null),Z=!1;else if(Bt.__webglFramebuffer===void 0)xt.setupRenderTarget(S);else if(Bt.__hasExternalTextures)xt.rebindTextures(S,ct.get(S.texture).__webglTexture,ct.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Jt=S.depthTexture;if(Bt.__boundDepthTexture!==Jt){if(Jt!==null&&ct.has(Jt)&&(S.width!==Jt.image.width||S.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xt.setupDepthRenderbuffer(S)}}let Qt=S.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Dt=!0);let ee=ct.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ee[B])?H=ee[B][q]:H=ee[B],St=!0):S.samples>0&&xt.useMultisampledRTT(S)===!1?H=ct.get(S).__webglMultisampledFramebuffer:Array.isArray(ee)?H=ee[q]:H=ee,I.copy(S.viewport),O.copy(S.scissor),G=S.scissorTest}else I.copy(Et).multiplyScalar(k).floor(),O.copy(Wt).multiplyScalar(k).floor(),G=Yt;if(q!==0&&(H=Fe),et.bindFramebuffer(R.FRAMEBUFFER,H)&&Z&&et.drawBuffers(S,H),et.viewport(I),et.scissor(O),et.setScissorTest(G),St){let Bt=ct.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+B,Bt.__webglTexture,q)}else if(Dt){let Bt=B;for(let Qt=0;Qt<S.textures.length;Qt++){let ee=ct.get(S.textures[Qt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Qt,ee.__webglTexture,q,Bt)}}else if(S!==null&&q!==0){let Bt=ct.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Bt.__webglTexture,q)}w=-1},this.readRenderTargetPixels=function(S,B,q,Z,H,St,Dt,Ht=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=ct.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Dt!==void 0&&(Bt=Bt[Dt]),Bt){et.bindFramebuffer(R.FRAMEBUFFER,Bt);try{let Qt=S.textures[Ht],ee=Qt.format,Jt=Qt.type;if(!rt.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=S.width-Z&&q>=0&&q<=S.height-H&&(S.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ht),R.readPixels(B,q,Z,H,z.convert(ee),z.convert(Jt),St))}finally{let Qt=D!==null?ct.get(D).__webglFramebuffer:null;et.bindFramebuffer(R.FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(S,B,q,Z,H,St,Dt,Ht=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=ct.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Dt!==void 0&&(Bt=Bt[Dt]),Bt)if(B>=0&&B<=S.width-Z&&q>=0&&q<=S.height-H){et.bindFramebuffer(R.FRAMEBUFFER,Bt);let Qt=S.textures[Ht],ee=Qt.format,Jt=Qt.type;if(!rt.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,xe),R.bufferData(R.PIXEL_PACK_BUFFER,St.byteLength,R.STREAM_READ),S.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ht),R.readPixels(B,q,Z,H,z.convert(ee),z.convert(Jt),0);let Pe=D!==null?ct.get(D).__webglFramebuffer:null;et.bindFramebuffer(R.FRAMEBUFFER,Pe);let Ye=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await mf(R,Ye,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,xe),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,St),R.deleteBuffer(xe),R.deleteSync(Ye),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,B=null,q=0){let Z=Math.pow(2,-q),H=Math.floor(S.image.width*Z),St=Math.floor(S.image.height*Z),Dt=B!==null?B.x:0,Ht=B!==null?B.y:0;xt.setTexture2D(S,0),R.copyTexSubImage2D(R.TEXTURE_2D,q,0,0,Dt,Ht,H,St),et.unbindTexture()};let Mr=R.createFramebuffer(),wc=R.createFramebuffer();this.copyTextureToTexture=function(S,B,q=null,Z=null,H=0,St=null){St===null&&(H!==0?(zr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),St=H,H=0):St=0);let Dt,Ht,Bt,Qt,ee,Jt,xe,Pe,Ye,Be=S.isCompressedTexture?S.mipmaps[St]:S.image;if(q!==null)Dt=q.max.x-q.min.x,Ht=q.max.y-q.min.y,Bt=q.isBox3?q.max.z-q.min.z:1,Qt=q.min.x,ee=q.min.y,Jt=q.isBox3?q.min.z:0;else{let Hn=Math.pow(2,-H);Dt=Math.floor(Be.width*Hn),Ht=Math.floor(Be.height*Hn),S.isDataArrayTexture?Bt=Be.depth:S.isData3DTexture?Bt=Math.floor(Be.depth*Hn):Bt=1,Qt=0,ee=0,Jt=0}Z!==null?(xe=Z.x,Pe=Z.y,Ye=Z.z):(xe=0,Pe=0,Ye=0);let De=z.convert(B.format),Kt=z.convert(B.type),Ge;B.isData3DTexture?(xt.setTexture3D(B,0),Ge=R.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(xt.setTexture2DArray(B,0),Ge=R.TEXTURE_2D_ARRAY):(xt.setTexture2D(B,0),Ge=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,B.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,B.unpackAlignment);let Se=R.getParameter(R.UNPACK_ROW_LENGTH),Pn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),wr=R.getParameter(R.UNPACK_SKIP_PIXELS),Ln=R.getParameter(R.UNPACK_SKIP_ROWS),cs=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Be.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Be.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Qt),R.pixelStorei(R.UNPACK_SKIP_ROWS,ee),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Jt);let We=S.isDataArrayTexture||S.isData3DTexture,Vn=B.isDataArrayTexture||B.isData3DTexture;if(S.isDepthTexture){let Hn=ct.get(S),vn=ct.get(B),Sn=ct.get(Hn.__renderTarget),Sc=ct.get(vn.__renderTarget);et.bindFramebuffer(R.READ_FRAMEBUFFER,Sn.__webglFramebuffer),et.bindFramebuffer(R.DRAW_FRAMEBUFFER,Sc.__webglFramebuffer);for(let Yi=0;Yi<Bt;Yi++)We&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ct.get(S).__webglTexture,H,Jt+Yi),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ct.get(B).__webglTexture,St,Ye+Yi)),R.blitFramebuffer(Qt,ee,Dt,Ht,xe,Pe,Dt,Ht,R.DEPTH_BUFFER_BIT,R.NEAREST);et.bindFramebuffer(R.READ_FRAMEBUFFER,null),et.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||ct.has(S)){let Hn=ct.get(S),vn=ct.get(B);et.bindFramebuffer(R.READ_FRAMEBUFFER,Mr),et.bindFramebuffer(R.DRAW_FRAMEBUFFER,wc);for(let Sn=0;Sn<Bt;Sn++)We?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Hn.__webglTexture,H,Jt+Sn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Hn.__webglTexture,H),Vn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,vn.__webglTexture,St,Ye+Sn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,vn.__webglTexture,St),H!==0?R.blitFramebuffer(Qt,ee,Dt,Ht,xe,Pe,Dt,Ht,R.COLOR_BUFFER_BIT,R.NEAREST):Vn?R.copyTexSubImage3D(Ge,St,xe,Pe,Ye+Sn,Qt,ee,Dt,Ht):R.copyTexSubImage2D(Ge,St,xe,Pe,Qt,ee,Dt,Ht);et.bindFramebuffer(R.READ_FRAMEBUFFER,null),et.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Vn?S.isDataTexture||S.isData3DTexture?R.texSubImage3D(Ge,St,xe,Pe,Ye,Dt,Ht,Bt,De,Kt,Be.data):B.isCompressedArrayTexture?R.compressedTexSubImage3D(Ge,St,xe,Pe,Ye,Dt,Ht,Bt,De,Be.data):R.texSubImage3D(Ge,St,xe,Pe,Ye,Dt,Ht,Bt,De,Kt,Be):S.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,St,xe,Pe,Dt,Ht,De,Kt,Be.data):S.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,St,xe,Pe,Be.width,Be.height,De,Be.data):R.texSubImage2D(R.TEXTURE_2D,St,xe,Pe,Dt,Ht,De,Kt,Be);R.pixelStorei(R.UNPACK_ROW_LENGTH,Se),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Pn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,wr),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ln),R.pixelStorei(R.UNPACK_SKIP_IMAGES,cs),St===0&&B.generateMipmaps&&R.generateMipmap(Ge),et.unbindTexture()},this.initRenderTarget=function(S){ct.get(S).__webglFramebuffer===void 0&&xt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?xt.setTextureCube(S,0):S.isData3DTexture?xt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?xt.setTexture2DArray(S,0):xt.setTexture2D(S,0),et.unbindTexture()},this.resetState=function(){T=0,P=0,D=null,et.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var Ne=Math.PI/2,Zl="#14161d",zt="#0a0b10",ao="#0d1620",ne="#dfe5ee",Oe="#fff8e4",Ve="#ff1f2e",uc="#ff9a1f",rs=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),so=i=>(i=rs(i),i*i*(3-2*i));function Yl(i){i=[...i].sort((r,s)=>r[0]-s[0]);let t=i.length,e=[],n=[];for(let r=0;r<t-1;r++)e.push((i[r+1][1]-i[r][1])/(i[r+1][0]-i[r][0]));for(let r=0;r<t;r++)n.push(r===0?e[0]:r===t-1?e[t-2]:e[r-1]*e[r]<=0?0:2*e[r-1]*e[r]/(e[r-1]+e[r]));return r=>{if(r<=i[0][0])return i[0][1];if(r>=i[t-1][0])return i[t-1][1];let s=0;for(;r>i[s+1][0];)s++;let o=i[s+1][0]-i[s][0],a=(r-i[s][0])/o,c=a*a,l=c*a;return(2*l-3*c+1)*i[s][1]+(l-2*c+a)*o*n[s]+(-2*l+3*c)*i[s+1][1]+(l-c)*o*n[s+1]}}function oo(i,t,e){let n=t.length,r=t[0].length,s=t.map(c=>c.map(()=>[0,0,0])),o=[],a=(c,l,h,f)=>{let p=t[c[0]][c[1]],u=t[l[0]][l[1]],g=t[h[0]][h[1]],x=[u[0]-p[0],u[1]-p[1],u[2]-p[2]],m=[g[0]-p[0],g[1]-p[1],g[2]-p[2]],d=[x[1]*m[2]-x[2]*m[1],x[2]*m[0]-x[0]*m[2],x[0]*m[1]-x[1]*m[0]];if(!(Math.hypot(...d)<1e-9)){for(let y of[c,l,h])for(let b=0;b<3;b++)s[y[0]][y[1]][b]+=d[b];o.push([c,l,h,f])}};for(let c=0;c<n-1;c++)for(let l=0;l<r-1;l++){let h=e(c,l);h&&(a([c,l],[c+1,l],[c+1,l+1],h),a([c,l],[c+1,l+1],[c,l+1],h))}i.tris(o.map(([c,l,h,f])=>[[c,l,h].map(p=>t[p[0]][p[1]]),[c,l,h].map(p=>{let u=s[p[0]][p[1]],g=Math.hypot(...u)||1;return u.map(x=>x/g)}),f]))}var Kf=i=>i.sort((t,e)=>e-t).filter((t,e,n)=>!e||n[e-1]-t>.004);function de(i,t,e){let n=Yl(e.deck),r=Yl(e.wide),s=e.deck[0][0],o=e.deck[e.deck.length-1][0],[a,c]=e.wheels,l=e.r,h=e.arch,f=e.sill??.2,p=e.crown??.035,u=e.round??.1,g=e.flare??.03,x=e.tuck??.05,m=e.bowF??.2,d=e.bowB??.12,y=e.lift??.06,b=l,_=L=>L>0?so((L-(a+h))/(s-a-h)):-so((c-h-L)/(c-h-o)),A=(L,z)=>{let F=_(z),nt=Math.min(1.1,(L/r(z))**2);return z-(F>0?F*m:F*d)*nt},T=L=>f+y*Math.abs(_(L)),P=L=>{let z=T(L);for(let F of[a,c])Math.abs(L-F)<=h&&(z=Math.max(z,b+Math.sqrt(h*h-(L-F)**2)));return z},D=[a,c].map(L=>[L,Math.max(0,b+h+.035-(n(L)-p-u))]),w=L=>D.reduce((z,[F,nt])=>z-nt*Math.exp(-(((L-F)/.5)**2)),p),M=(L,z,F)=>{let nt=w(F),C=Math.min(L,z)/z;return nt*(nt<0?C*C*C:C*C)},I=L=>n(L)-w(L)-u,O=(L,z)=>{let F=rs((L-f)/(I(z)-f)),C=r(z)*(F<.55?1-.045*((.55-F)/.55)**2:1-x*((F-.55)/.45)**2);C-=.014*so((F-.6)/.05)*(e.crease??1);for(let W of[a,c])C+=g*Math.exp(-(((z-W)/.42)**2))*Math.sin(Math.PI*rs(F*.9+.05));return C},G=(L,z)=>{L=Math.abs(L);let F=O(I(z),z)-u,nt=n(z)-M(L,F,z);return L<=F?nt:nt-u*(1-Math.sqrt(Math.max(0,1-((L-F)/u)**2)))},K=(L,z,F)=>z<=G(L,F)&&(z>I(F)||Math.abs(L)<=O(z,F))&&z>=T(F)-.02,Y=[s,s-.03,s-.08,s-.15,o+.15,o+.08,o+.03,o];for(let L=1;L<34;L++)Y.push(s+(o-s)*L/34);for(let L of[a,c])for(let z=0;z<=12;z++)Y.push(L+h*Math.cos(Math.PI*z/12));for(let L of[a,c])Y.push(L+h+.006,L-h-.006);let J=e.doors||[];for(let L of J)Y.push(L+.007,L-.007);e.hood!=null&&Y.push(e.hood+.008,e.hood-.008),e.boot!=null&&Y.push(e.boot+.008,e.boot-.008);let ht=Kf(Y),k=[0,.1,.22,.36,.5,.6,.65,.8,1],at=L=>{let z=[],F=T(L),nt=P(L),C=I(L);for(let mt of k){let st=Math.max(nt,F+(C-F)*mt);z.push([O(Math.min(st,C),L),Math.min(st,Math.max(nt,C))])}let W=O(C,L)-u,$=n(L)-w(L);for(let mt=1;mt<=4;mt++){let st=Ne*mt/4;z.push([W+u*Math.cos(st),$-u*(1-Math.sin(st))])}for(let mt of[.8,.55,.28])z.push([W*mt,G(W*mt,L)]);return z.push([0,n(L)]),z.map(([mt,st])=>[mt,Math.max(st,nt)])},gt=L=>{let z=at(L);return[...z.map(([F,nt])=>[F,nt]),...z.slice(0,-1).reverse().map(([F,nt])=>[-F,nt])].map(([F,nt])=>[F,nt,-A(F,L)])},Et=k.length,Wt=ht.map(gt),Yt=Wt[0].length,jt=e.lower||e.paint,kt=(L,z)=>L-z<.02&&J.some(F=>Math.abs(F-(L+z)/2)<.006),it=(L,z,F)=>F!=null&&L-z<.02&&Math.abs(F-(L+z)/2)<.006;oo(i,Wt.map(L=>[...L].reverse()),(L,z)=>{let F=Math.min(z,Yt-2-z),nt=(ht[L]+ht[L+1])/2;return F>0&&F<Et+1&&kt(ht[L],ht[L+1])||F>=Et+1&&(it(ht[L],ht[L+1],e.hood)||it(ht[L],ht[L+1],e.boot))?zt:F===0?e.skirt||Zl:e.lower&&F<=e.lowerRows?e.lower:e.top&&F>=Et+2&&nt>=(e.topTo??-9)?e.top:e.paint});for(let[L,z]of[[s,1],[o,-1]]){let F=at(L),nt=8,C=F.map(([W,$])=>[...Array(nt+1)].map((mt,st)=>{let tt=W*(1-2*st/nt);return[tt,$,-A(tt,L)]}));oo(i,z>0?C.map(W=>[...W].reverse()):C,W=>W===0?Zl:e.paint)}let ft=r(0);for(let L=o+d+.08;L<s-m-.08;L+=.16){let z=Math.min(L+.16,s-m-.08),F=f+.03,nt=9,C=9;for(let W of[L,z,z+m,L-d]){let $=rs(W,o,s);nt=Math.min(nt,n($)-p-u*.6-.05),C=Math.min(C,r($)-.34)}nt>F+.02&&i.box(C*2,nt-F,z-L+.002,zt,0,(nt+F)/2,-(L+z)/2)}for(let L of[a,c])for(let z of[-1,1]){let F=[];for(let C=0;C<=12;C++){let W=Math.PI*C/12,$=L+h*Math.cos(W),mt=b+h*Math.sin(W);F.push([1,.55].map(st=>[z*O(Math.max(mt,T($)),$)*st,mt,-$]))}if(oo(i,z>0?F:F.map(C=>[...C].reverse()),()=>zt),e.clad)for(let C=0;C<12;C++){let W=Math.PI*(C+.5)/12,$=h+.035,mt=L+$*Math.cos(W),st=b+$*Math.sin(W);i.add(new en(.05,.085,$*Math.PI/12*1.15),e.clad,z*(O(st,mt)+.012),st,-mt,{rx:W-Ne})}}if(e.clad)for(let L of[-1,1])i.box(.05,.13,a-c-2*h,e.clad,L*(ft*.985),f+.06,-(a+c)/2);let Mt=e.cabin,Vt=Yl(Mt.roof),Ut=Mt.roof[0][0],re=Mt.roof[Mt.roof.length-1][0],ve=Mt.inset??.1,R=Mt.lean??.5,ut=Mt.round??.12,lt=Mt.bow??.2,[rt,et,yt,ct]=Mt.glass,xt=L=>n(L)-p-.03,Gt=L=>r(rs(L,o+.1,s))-ve,Zt=(L,z)=>{let F=Math.min(1,(L/Gt(z))**2);return z-(z>et?so((z-et)/(Ut-et))*lt*F:z<yt?-so((yt-z)/(yt-re))*(Mt.bowB??.1)*F:0)},E=[Ut,re,rt,et,yt,ct,...Mt.side||[],...(Mt.posts||[]).flatMap(L=>[L[0],L[1]])];for(let L=1;L<20;L++)E.push(Ut+(re-Ut)*L/20);for(let[L,z]of[[rt,et],[yt,ct]])for(let F=1;F<5;F++)E.push(L+(z-L)*F/5);let v=Kf(E),V=L=>{let z=xt(L),F=Math.max(.004,Vt(L)-z),nt=Math.min(ut,F*.5),C=tt=>Gt(L)-R*(tt-z)-.05*Math.sin(Math.PI*rs((tt-z)/F))*0,W=[];for(let tt of[0,.12,.5,1]){let N=z+(F-nt-.02*Math.min(1,F*4))*tt;W.push([C(N),N])}let $=W[3],mt=$[0]-nt*.9,st=z+F-.02*Math.min(1,F*4);for(let tt=1;tt<=3;tt++){let N=Ne*tt/3;W.push([mt+nt*.9*Math.cos(N),st-nt*(1-Math.sin(N))])}for(let tt of[.66,.33,0])W.push([mt*tt,st+.02*Math.min(1,F*4)*(1-tt*tt)]);return W};if(!Mt.open){let L=v.map(nt=>{let C=V(nt);return[...C,...C.slice(0,-1).reverse().map(([W,$])=>[-W,$])].map(([W,$])=>[W,$,-Zt(W,nt)])}),z=L[0].length,F=Mt.roofPaint||e.paint;oo(i,L.map(nt=>[...nt].reverse()),(nt,C)=>{let W=Math.min(C,z-2-C),$=(v[nt]+v[nt+1])/2;return W<3?W===0?Mt.trim||zt:$<Mt.side[0]&&$>Mt.side[1]?(Mt.posts||[]).some(mt=>$<mt[0]&&$>mt[1])?Mt.postPaint||zt:ao:$>=Mt.side[0]?F:Mt.rear||e.paint:W<6?$<yt-.02&&Mt.rear?Mt.rear:F:$<rt&&$>et||$<yt&&$>ct?ao:Mt.glassRoof&&$<=et&&$>=yt?"#0a1016":$>=rt?zt:F})}let X=(L,z,F)=>{let nt=F>0?s:o,C=0;for(;!K(L,z,nt)&&C++<60;)nt-=F*.03;if(C){let W=nt+F*.03,$=nt;for(let mt=0;mt<8;mt++){let st=(W+$)/2;K(L,z,st)?$=st:W=st}nt=$}return A(L,nt)},pt={front:(L,z)=>[L*1.006,z,-X(L,z,1)-.01],rear:(L,z)=>[L*1.006,z,-X(L,z,-1)+.01],side:(L,z)=>{let F=L;for(let nt=0;nt<6;nt++)F+=L-A(O(Math.min(z,I(F)),F),F);return[(z>I(F)?O(I(F),F):O(z,F))+.008,z,-L]},top:(L,z)=>[L,G(L,z)+.008,-A(L,z)],roof:(L,z)=>{let F=V(z),nt=F[F.length-1][1];return[L,nt-.02*(L/.5)**2+.009,-Zt(L,z)]}},j=(L,z)=>[...Array(z+1)].map((F,nt)=>{let C=nt/z*(L.length-1),W=Math.min(L.length-2,Math.floor(C)),$=C-W;return[L[W][0]+(L[W+1][0]-L[W][0])*$,L[W][1]+(L[W+1][1]-L[W][1])*$]}),Ft=(L,z,F,nt,{glow:C=!1,both:W=!0,n:$=8,m:mt=2,out:st=0}={})=>{let tt=j(z,$),N=j(F,$),ot=C?t:i;for(let _t of W?[1,-1]:[1]){let Pt=[...Array(mt+1)].map((oe,Ie)=>tt.map((cn,yn)=>{let wn=Ie/mt,ei=cn[0]+(N[yn][0]-cn[0])*wn,qi=cn[1]+(N[yn][1]-cn[1])*wn,Fe=pt[L](ei,qi);return Fe[L==="side"?0:L==="front"||L==="rear"?2:1]+=L==="front"?-st:st,[Fe[0]*_t,Fe[1],Fe[2]]})),Lt=$>>1,le=Pt[0][Lt],fe=Pt[mt][Lt],nn=Pt[0][Lt+1]||Pt[0][Lt-1],je=[fe[0]-le[0],fe[1]-le[1],fe[2]-le[2]],Qe=[nn[0]-le[0],nn[1]-le[1],nn[2]-le[2]],Je=[je[1]*Qe[2]-je[2]*Qe[1],je[2]*Qe[0]-je[0]*Qe[2],je[0]*Qe[1]-je[1]*Qe[0]],dt=L==="side"?Je[0]*_t:L==="front"?-Je[2]:L==="rear"?Je[2]:Je[1];oo(ot,dt>0?Pt:Pt.map(oe=>[...oe].reverse()),()=>nt)}},wt=(L,z,F,nt,C,W,$)=>Ft(L,[[z,nt],[F,nt]],[[z,C],[F,C]],W,$),Ot=(L,z,F,nt,C,W,$)=>{let mt=st=>[...Array(13)].map((tt,N)=>{let ot=Math.PI*N/12;return[z-nt*Math.cos(ot),F+st*C*Math.sin(ot)]});Ft(L,mt(1),mt(-1),W,{n:12,m:4,...$})},Nt=(L,z,F,nt=.17)=>{for(let C of[-1,1]){let W=Gt(L)+.02,$=new $t(1,12,8);$.scale(nt*.62,.075,.075),i.add($,F,C*(W+.13),z,-L),i.box(.14,.03,.05,zt,C*(W+.02),z-.05,-L)}},vt=(L,z,F=ne)=>{for(let nt of[-1,1])i.box(.02,.028,.17,F,nt*(O(z,L)+.012),z,-L)};return q1(i,e),{F:s,B:o,strip:Ft,patch:wt,oval:Ot,mirror:Nt,handle:vt,sideX:O,deck:n,wide:r,roof:Vt,edge:L=>V(L)[5],find:X,on:pt,ys:I}}function q1(i,t){let[e,n]=t.wheels,r=t.tyre||.25,s=t.rim||{},o=s.n||5;for(let[a,c]of[[e,t.r],[n,t.rb||t.r]])for(let l of[-1,1]){let h=l*(t.wide.reduce((g,x)=>Math.max(g,x[1]),0)-r/2-.015),f=c*(s.size||.7),p=r/2,u=h+l*(p-.03);if(i.add(new oi([[f,-p],[c*.93,-p],[c,-p*.62],[c,p*.62],[c*.93,p],[f,p],[f*.95,p*.7]].map(g=>new bt(g[0],g[1])),26),"#17181e",h,c,-a,{rz:Ne}),i.add(new Q(f*.97,f*.97,r*.5,22),"#1b1d24",h-l*.03,c,-a,{rz:Ne}),i.add(new Q(f*.66,f*.66,r*.56,20),"#8f96a3",h-l*.02,c,-a,{rz:Ne}),i.box(.05,f*.5,f*.34,s.caliper||"#c81e2a",h+l*r*.26,c+f*.38,-a-f*.36,{rx:.75}),i.add(new me(f*.95,.018,6,26),s.lip||s.c||ne,u,c,-a,{ry:Ne}),s.steel){i.add(new Q(f*.93,f*.93,.03,22),s.c,u-l*.02,c,-a,{rz:Ne});for(let g=0;g<o;g++){let x=g/o*Math.PI*2;i.add(new Q(f*.13,f*.13,.036,10),zt,u-l*.02,c+Math.cos(x)*f*.6,-a+Math.sin(x)*f*.6,{rz:Ne})}}else for(let g=0;g<o;g++)for(let x of s.twin?[-.13,.13]:[0]){let m=g/o*Math.PI*2+x,d=new en(.035,f*.86,f*(s.w||.2));d.translate(0,f*.5,0),i.add(d,s.c||"#cfd5df",u-l*.012,c,-a,{rx:m})}i.add(new Q(f*.2,f*.2,.05,12),s.hub||s.c||ne,u-l*.005,c,-a,{rz:Ne})}}var se=(i,t,e,n,r=.055)=>{i.add(new Q(r,r,.012,16),ne,t,e,n,{rx:Ne}),i.add(new Q(r*.8,r*.8,.016,16),"#15171f",t,e,n,{rx:Ne}),i.box(r*.8,r*.8,.022,"#f2b632",t,e,n,{rz:Ne/2})},we=(i,t)=>{i.patch("rear",-.27,.27,t-.075,t+.075,zt,{both:!1,n:6,out:.006}),i.patch("rear",-.245,.245,t-.055,t+.055,"#f4f4ee",{both:!1,n:6,out:.018})},In=(i,t,e,n,r=.05)=>{for(let s of e)for(let o of[-1,1]){let a=-t.find(s,n,-1)-.02;i.add(new Q(r,r,.16,14),ne,o*s,n,a-.02,{rx:Ne}),i.add(new Q(r*.75,r*.75,.165,14),zt,o*s,n,a-.018,{rx:Ne})}},ki=(i,t,e,n,r,s,o,a)=>{for(let c=0;c<s;c++){let l=n+(r-n)*(c+.5)/s;i.patch("front",t,e,l-.007,l+.007,o,{both:!1,out:.012,n:10,m:1,...a})}},jf={sedan(i,t){let e="#0f55d6",n=de(i,t,{paint:e,deck:[[2.2,.6],[2.12,.7],[1.7,.8],[.95,.89],[0,.93],[-1.3,.97],[-1.95,.98],[-2.12,.95],[-2.2,.84]],wide:[[2.2,.84],[1.75,.92],[0,.92],[-1.5,.94],[-2.2,.88]],wheels:[1.36,-1.32],r:.345,arch:.385,doors:[.72,-.22,-1.02],hood:.94,boot:-1.72,flare:.035,bowF:.24,cabin:{roof:[[.98,.87],[.55,1.12],[.12,1.31],[-.35,1.37],[-.85,1.32],[-1.3,1.15],[-1.72,.95]],glass:[.93,.16,-.86,-1.6],side:[.74,-1.32],posts:[[-.18,-.26],[-1.02,-1.07]],lean:.5,inset:.09},rim:{n:5,twin:!0,c:"#c9ced8",w:.13},tyre:.25});return n.strip("front",[[.44,.66],[.82,.7]],[[.46,.56],[.84,.62]],zt),n.strip("front",[[.47,.645],[.8,.685]],[[.47,.625],[.8,.665]],Oe,{glow:!0,out:.012}),n.strip("front",[[.52,.6],[.58,.606]],[[.52,.575],[.58,.58]],Oe,{glow:!0,out:.012}),n.strip("front",[[.66,.62],[.72,.626]],[[.66,.592],[.72,.598]],Oe,{glow:!0,out:.012}),n.strip("front",[[-.38,.64],[.38,.64]],[[-.3,.46],[.3,.46]],zt,{both:!1,n:10}),ki(n,-.32,.32,.48,.62,4,"#5b616e"),n.strip("front",[[-.4,.655],[.4,.655]],[[-.39,.635],[.39,.635]],ne,{both:!1,out:.01}),n.strip("front",[[.5,.44],[.8,.48]],[[.56,.32],[.8,.34]],zt),n.patch("front",-.44,.44,.3,.38,zt,{both:!1}),se(i,0,.685,-2.19,.04),n.strip("rear",[[.4,.86],[.84,.88]],[[.42,.75],[.84,.77]],"#3a0a10"),n.strip("rear",[[.42,.845],[.82,.862]],[[.42,.82],[.82,.835]],Ve,{glow:!0,out:.012}),n.strip("rear",[[.78,.84],[.82,.84]],[[.78,.78],[.82,.78]],Ve,{glow:!0,out:.012}),we(n,.62),n.strip("rear",[[-.72,.42],[.72,.42]],[[-.62,.29],[.62,.29]],zt,{both:!1,n:10}),In(i,n,[.5,.62],.36),se(i,0,.84,2.235,.045),i.box(1.3,.025,.13,e,0,1,2.03,{rx:.12}),n.mirror(.7,1,e),n.handle(-.05,.77,e),n.handle(-.86,.78,e),n.strip("side",[[.98,.62],[.78,.64]],[[.98,.52],[.82,.54]],zt,{n:3}),{h:1.95,jet:[2.2,.36],shine:1}},luxury(i,t){let e="#aeb6c2",n=de(i,t,{paint:e,deck:[[2.24,.64],[2.18,.76],[1.8,.85],[.85,.93],[0,.96],[-1.2,.98],[-1.95,.97],[-2.16,.92],[-2.24,.8]],wide:[[2.24,.84],[1.8,.92],[0,.93],[-1.6,.93],[-2.24,.85]],wheels:[1.42,-1.4],r:.35,arch:.39,doors:[.7,-.3,-1.12],hood:.84,boot:-1.86,flare:.015,bowF:.2,bowB:.16,round:.13,cabin:{roof:[[.9,.9],[.45,1.15],[0,1.35],[-.5,1.42],[-1.05,1.37],[-1.5,1.19],[-1.92,.95]],glass:[.84,.05,-1.05,-1.78],side:[.66,-1.5],posts:[[-.26,-.34],[-1.14,-1.19]],lean:.46,inset:.09,trim:ne},rim:{n:10,c:"#e3e7ee",w:.1,caliper:"#444"},tyre:.25,lower:null});n.strip("front",[[-.4,.74],[0,.77],[.4,.74]],[[-.34,.44],[0,.42],[.34,.44]],ne,{both:!1,n:12}),n.strip("front",[[-.36,.72],[0,.748],[.36,.72]],[[-.305,.46],[0,.44],[.305,.46]],zt,{both:!1,n:12,out:.012}),ki(n,-.33,.33,.47,.71,5,ne,{out:.022});for(let r of[-.16,0,.16])n.patch("front",r-.008,r+.008,.46,.73,ne,{both:!1,out:.024,n:1,m:3});n.strip("front",[[.47,.73],[.83,.77]],[[.49,.6],[.8,.62]],"#20242d"),n.strip("front",[[.49,.715],[.82,.752]],[[.49,.695],[.82,.73]],Oe,{glow:!0,out:.012});for(let r of[.56,.69])n.strip("front",[[r-.035,.675],[r+.035,.68]],[[r-.035,.63],[r+.035,.632]],Oe,{glow:!0,out:.012,n:2});return n.strip("front",[[.44,.4],[.8,.44]],[[.46,.31],[.8,.33]],zt),n.strip("front",[[-.8,.305],[.8,.305]],[[-.8,.29],[.8,.29]],ne,{both:!1,out:.012,n:14}),n.strip("rear",[[.36,.86],[.8,.89]],[[.4,.73],[.82,.77]],"#4a0a12"),n.strip("rear",[[.4,.84],[.79,.868]],[[.41,.81],[.8,.838]],Ve,{glow:!0,out:.012}),n.strip("rear",[[.43,.785],[.8,.812]],[[.43,.765],[.8,.79]],Ve,{glow:!0,out:.012}),n.patch("rear",-.4,.4,.845,.865,ne,{both:!1,out:.012,n:10}),we(n,.68),se(i,0,.79,2.265,.05),n.strip("rear",[[.42,.4],[.72,.4]],[[.44,.32],[.7,.32]],ne),n.strip("rear",[[.45,.385],[.69,.385]],[[.47,.335],[.67,.335]],zt,{out:.012}),n.strip("side",[[.98,.36],[-.98,.36]],[[.98,.34],[-.98,.34]],ne,{n:12,m:1}),n.mirror(.62,1.03,e),n.handle(-.1,.79),n.handle(-.96,.8),i.box(.012,.09,.05,ne,0,.87,-1.98),{h:2,jet:[2.25,.36],shine:1}},coupe(i,t){let e="#e9edf2",n=de(i,t,{paint:e,deck:[[2.08,.52],[2,.62],[1.6,.74],[.95,.8],[0,.86],[-.9,.93],[-1.6,.9],[-2,.78],[-2.1,.66]],wide:[[2.08,.76],[1.55,.88],[.3,.88],[-1.1,.96],[-1.7,.95],[-2.1,.84]],wheels:[1.24,-1.24],r:.34,arch:.38,doors:[.68,-.5],hood:.95,flare:.05,bowF:.3,bowB:.2,round:.15,crown:.02,tuck:.09,cabin:{roof:[[.95,.79],[.5,1.06],[.08,1.24],[-.32,1.28],[-.8,1.21],[-1.3,1.04],[-1.85,.8]],glass:[.9,.1,-.62,-1.35],side:[.72,-1.02],posts:[[-.5,-.55]],lean:.52,inset:.1,round:.16},rim:{n:5,c:"#d7dce5",w:.22,caliper:"#ffcf14"},tyre:.29});n.oval("front",.6,.66,.125,.105,ne),n.oval("front",.6,.66,.112,.093,"#1b2029",{out:.008});for(let[r,s]of[[-.045,.036],[.045,.036],[-.045,-.036],[.045,-.036]])n.oval("front",.6+r,.66+s,.03,.024,Oe,{glow:!0,out:.016});n.strip("front",[[-.72,.42],[.72,.42]],[[-.66,.3],[.66,.3]],zt,{both:!1,n:12}),n.strip("front",[[.4,.45],[.7,.47]],[[.4,.43],[.7,.45]],Oe,{glow:!0,out:.014}),se(i,0,.6,-2.075,.045),n.strip("rear",[[-.82,.74],[.82,.74]],[[-.83,.68],[.83,.68]],"#4a0a12",{both:!1,n:16}),n.strip("rear",[[-.81,.72],[.81,.72]],[[-.81,.7],[.81,.7]],Ve,{both:!1,glow:!0,out:.014,n:16});for(let r=0;r<6;r++)n.patch("top",-.34+.02*r,.34-.02*r,-1.5-.06*r,-1.53-.06*r,zt,{both:!1,n:4,m:1});i.box(1.3,.03,.22,e,0,1,1.95,{rx:-.1});for(let r of[-1,1])i.box(.03,.16,.12,Zl,r*.5,.92,1.93);return we(n,.54),n.strip("rear",[[-.7,.36],[.7,.36]],[[-.6,.28],[.6,.28]],zt,{both:!1,n:10}),In(i,n,[.12,.24],.36),n.mirror(.6,.92,e),n.handle(-.3,.72,e),n.strip("side",[[-.82,.72],[-1,.74]],[[-.86,.56],[-.98,.58]],zt,{n:3}),n.patch("top",.1,.24,1.95,1,"#c4122b",{n:3,m:10}),{h:1.85,jet:[2.12,.36],shine:1}},gt(i,t){let e="#0b5a3a",n=de(i,t,{paint:e,deck:[[2.24,.54],[2.14,.66],[1.6,.79],[.6,.87],[0,.9],[-1.1,.96],[-1.7,.93],[-2.08,.84],[-2.2,.7]],wide:[[2.24,.72],[1.7,.9],[.2,.89],[-1.2,.96],[-1.8,.92],[-2.2,.78]],wheels:[1.42,-1.24],r:.355,arch:.395,doors:[.42,-.68],hood:.55,flare:.05,bowF:.28,bowB:.2,round:.14,tuck:.08,cabin:{roof:[[.56,.86],[.12,1.1],[-.28,1.24],[-.62,1.27],[-1.05,1.19],[-1.5,1.03],[-1.98,.84]],glass:[.5,-.26,-.95,-1.72],side:[.32,-1.2],posts:[[-.7,-.74]],lean:.52,inset:.12,round:.14},rim:{n:6,twin:!0,c:"#b9bfca",w:.11},tyre:.29});n.strip("front",[[-.4,.6],[0,.63],[.4,.6]],[[-.34,.42],[0,.37],[.34,.42]],ne,{both:!1,n:12}),n.strip("front",[[-.37,.585],[0,.612],[.37,.585]],[[-.315,.43],[0,.385],[.315,.43]],zt,{both:!1,n:12,out:.012}),ki(n,-.3,.3,.44,.57,4,"#7d8492",{out:.02}),n.strip("front",[[.44,.66],[.66,.76]],[[.5,.57],[.72,.66]],"#161b22",{n:8}),n.strip("front",[[.46,.65],[.66,.742]],[[.475,.625],[.675,.715]],Oe,{glow:!0,out:.014}),n.strip("front",[[.44,.42],[.7,.48]],[[.5,.32],[.7,.34]],zt),se(i,0,.65,-2.225,.04),n.strip("rear",[[.3,.8],[.74,.83]],[[.34,.74],[.75,.76]],"#4a0a12"),n.strip("rear",[[.32,.785],[.73,.812]],[[.33,.765],[.74,.79]],Ve,{glow:!0,out:.014}),we(n,.6),n.strip("rear",[[-.62,.4],[.62,.4]],[[-.52,.28],[.52,.28]],zt,{both:!1}),In(i,n,[.44],.36,.07),n.strip("side",[[.98,.66],[.62,.68]],[[.96,.54],[.7,.56]],zt,{n:4}),n.strip("side",[[.98,.61],[.6,.625]],[[.98,.595],[.6,.61]],ne,{n:4,out:.012});for(let r of[-1,1])for(let s=0;s<4;s++)n.strip("top",[[r*(.26+.02*s),1.3-.07*s],[r*(.42+.02*s),1.32-.07*s]],[[r*(.26+.02*s),1.27-.07*s],[r*(.42+.02*s),1.29-.07*s]],zt,{both:!1,n:2,m:1});return n.mirror(.28,.98,e),n.handle(-.5,.76),{h:1.85,jet:[2.22,.36],shine:1}},electric(i,t){let e="#f4f6f8",n=de(i,t,{paint:e,deck:[[2.16,.6],[2.08,.71],[1.65,.82],[1.05,.9],[0,.94],[-1.3,1],[-1.9,1],[-2.1,.95],[-2.18,.82]],wide:[[2.16,.8],[1.65,.91],[0,.92],[-1.5,.93],[-2.18,.84]],wheels:[1.36,-1.36],r:.35,arch:.39,doors:[.78,-.2,-1.08],hood:1.08,boot:-1.76,flare:.03,bowF:.28,bowB:.18,round:.15,crease:.3,cabin:{roof:[[1.14,.88],[.6,1.15],[.12,1.34],[-.35,1.41],[-.9,1.35],[-1.4,1.18],[-1.88,.98]],glass:[1.08,.3,-.35,-1.7],side:[.84,-1.42],posts:[[-.18,-.23],[-1.12,-1.16]],lean:.5,inset:.09,glassRoof:!0,round:.13},rim:{n:5,c:"#2a2d36",w:.36,lip:"#8a90a0",hub:"#c9ced8"},tyre:.25,skirt:zt});return n.strip("front",[[.42,.67],[.82,.76]],[[.46,.6],[.82,.66]],"#161a21"),n.strip("front",[[.44,.66],[.81,.745]],[[.45,.64],[.81,.722]],Oe,{glow:!0,out:.014}),n.strip("front",[[-.42,.655],[.42,.655]],[[-.42,.647],[.42,.647]],"#bfefff",{both:!1,glow:!0,out:.012,n:10}),n.strip("front",[[-.6,.38],[.6,.38]],[[-.55,.3],[.55,.3]],zt,{both:!1,n:10}),se(i,0,.6,-2.165,.045),n.strip("rear",[[-.82,.89],[.82,.89]],[[-.83,.83],[.83,.83]],"#3a0a10",{both:!1,n:16}),n.strip("rear",[[-.81,.868],[.81,.868]],[[-.81,.85],[.81,.85]],Ve,{both:!1,glow:!0,out:.014,n:16}),n.strip("rear",[[.6,.83],[.83,.84]],[[.64,.74],[.82,.74]],"#5a0d16"),we(n,.62),n.strip("rear",[[-.74,.4],[.74,.4]],[[-.66,.29],[.66,.29]],zt,{both:!1,n:10}),n.mirror(.8,1.01,zt),n.handle(-.03,.79,"#cfd5dd"),n.handle(-.9,.8,"#cfd5dd"),t.box(.02,.02,.12,"#5ef0b0",.935,.74,1.62),{h:2,jet:[2.2,.5],shine:.6}},wedge(i,t){let e="#d9e80c",n=de(i,t,{paint:e,deck:[[2.2,.38],[2.12,.46],[1.6,.66],[.9,.79],[0,.88],[-1,.95],[-1.8,.93],[-2.08,.88],[-2.16,.76]],wide:[[2.2,.86],[1.6,.95],[.4,.93],[-.9,1],[-1.7,.99],[-2.16,.92]],wheels:[1.32,-1.28],r:.34,rb:.355,arch:.385,doors:[.72,-.42],sill:.16,flare:.035,bowF:.32,bowB:.08,round:.07,crown:.015,tuck:.1,crease:2.6,cabin:{roof:[[1.05,.72],[.5,.96],[0,1.12],[-.3,1.14],[-.75,1.09],[-1.25,1],[-1.75,.93]],glass:[1,-.02,-.5,-1],side:[.7,-.82],posts:[[-.44,-.5]],lean:.62,inset:.16,round:.09},rim:{n:5,twin:!0,c:"#1d2027",w:.13,lip:"#c9b40a",size:.74},tyre:.31,skirt:zt});n.strip("front",[[.46,.5],[.8,.62]],[[.5,.42],[.86,.5]],zt),n.strip("front",[[.5,.485],[.78,.585]],[[.52,.468],[.8,.565]],Oe,{glow:!0,out:.014}),n.strip("front",[[.62,.52],[.68,.47]],[[.645,.53],[.705,.48]],Oe,{glow:!0,out:.014,n:2}),n.strip("front",[[.24,.37],[.84,.42]],[[.4,.24],[.84,.24]],zt),n.strip("front",[[-.2,.32],[.2,.32]],[[-.3,.23],[.3,.23]],zt,{both:!1});for(let r of[-1,1])i.box(.03,.14,.1,e,r*.6,.31,-2.08,{rz:r*-.4});i.box(1.75,.03,.3,zt,0,.19,-2.03),n.strip("side",[[-.42,.82],[-.86,.86]],[[-.5,.42],[-.86,.5]],zt,{n:10,m:8,out:.016}),n.strip("side",[[.7,.3],[-.8,.4]],[[.7,.24],[-.8,.24]],zt,{n:8}),n.strip("rear",[[-.88,.82],[.88,.82]],[[-.86,.6],[.86,.6]],zt,{both:!1,n:14}),n.strip("rear",[[.44,.78],[.84,.78]],[[.46,.755],[.84,.755]],Ve,{glow:!0,out:.014}),n.strip("rear",[[.52,.755],[.6,.665]],[[.55,.755],[.63,.665]],Ve,{glow:!0,out:.014,n:3}),n.strip("rear",[[.74,.755],[.82,.665]],[[.77,.755],[.85,.665]],Ve,{glow:!0,out:.014,n:3}),n.strip("rear",[[-.8,.42],[.8,.42]],[[-.7,.24],[.7,.24]],zt,{both:!1});for(let r of[-.45,-.22,0,.22,.45])i.box(.025,.2,.34,"#262a33",r,.3,2.12);In(i,n,[.1,.22],.52,.06);for(let r=0;r<5;r++)i.box(.86-.07*r,.02,.13,zt,0,1.08-.034*r,.74+.2*r,{rx:.55});i.box(1.86,.035,.34,zt,0,1.27,2.02,{rx:-.1});for(let r of[-1,1])i.box(.035,.36,.2,zt,r*.6,1.1,1.98,{rx:-.2}),i.box(.025,.15,.4,e,r*.93,1.26,2.02);return se(i,0,.47,-2.12,.035),n.mirror(.62,.92,zt),we(n,.66),{h:1.9,jet:[2.2,.52],shine:1}},hyper(i,t){let e="#e2560f",n="#15161d",r=de(i,t,{paint:e,deck:[[2.14,.44],[2.06,.56],[1.6,.72],[.95,.8],[0,.87],[-.95,.94],[-1.6,.88],[-2,.78],[-2.12,.64]],wide:[[2.14,.78],[1.55,.94],[.45,.9],[-.9,1],[-1.6,.98],[-2.12,.86]],wheels:[1.28,-1.26],r:.345,rb:.36,arch:.39,sill:.16,flare:.055,bowF:.34,bowB:.2,round:.16,crown:.02,tuck:.1,cabin:{roof:[[1.05,.76],[.55,1],[.05,1.17],[-.25,1.19],[-.75,1.12],[-1.3,.99],[-1.9,.8]],glass:[1,.05,-.55,-1.05],side:[.76,-.7],posts:[],lean:.62,inset:.14,round:.16,rear:n,roofPaint:n},rim:{n:10,c:"#e8ecf3",w:.09,size:.74,caliper:"#e2560f"},tyre:.32,skirt:zt});r.strip("side",[[.5,.2],[.1,.32],[-.12,.52],[-.2,.7],[-.18,.8]],[[-.83,.2],[-.84,.35],[-.84,.52],[-.78,.7],[-.7,.8]],n,{n:18,m:10,out:.006}),r.strip("side",[[.52,.2],[.12,.32],[-.1,.52],[-.18,.7],[-.16,.8]],[[.56,.2],[.15,.32],[-.07,.52],[-.15,.7],[-.13,.8]],ne,{n:16,m:1,out:.01});for(let s=0;s<4;s++)r.strip("front",[[.56+.075*s,.6+.016*s],[.62+.075*s,.612+.016*s]],[[.565+.075*s,.565+.016*s],[.625+.075*s,.577+.016*s]],Oe,{glow:!0,out:.014,n:2});r.strip("front",[[-.22,.44],[0,.5],[.22,.44]],[[-.26,.28],[0,.27],[.26,.28]],ne,{both:!1,n:12}),r.strip("front",[[-.195,.43],[0,.485],[.195,.43]],[[-.235,.29],[0,.285],[.235,.29]],zt,{both:!1,n:12,out:.012}),r.strip("front",[[.34,.4],[.74,.46]],[[.38,.27],[.74,.29]],zt),se(i,0,.545,-2.125,.035),r.strip("rear",[[-.84,.7],[.84,.7]],[[-.82,.42],[.82,.42]],n,{both:!1,n:14}),r.strip("rear",[[-.82,.645],[.82,.645]],[[-.82,.625],[.82,.625]],Ve,{both:!1,glow:!0,out:.014,n:16}),r.strip("rear",[[-.66,.38],[.66,.38]],[[-.56,.24],[.56,.24]],zt,{both:!1}),In(i,r,[.09],.5,.08),i.box(1.72,.035,.36,n,0,1.16,1.9,{rx:-.08});for(let s of[-1,1])i.box(.05,.34,.16,ne,s*.42,1,1.84,{rx:-.2});for(let s=-.35;s>-1.7;s-=.09)i.box(.03,.05,.1,e,0,r.roof(s-.045)+.018,-s+.045,{rx:Math.atan((r.roof(s)-r.roof(s-.09))/.09)});return r.mirror(.68,.92,n),r.handle(.02,.66,e),{h:1.9,jet:[2.15,.5],shine:1}},suv(i,t){let e="#5a1420",n=de(i,t,{paint:e,deck:[[2.12,.98],[2.08,1.08],[1.75,1.16],[1.02,1.2],[0,1.2],[-1.6,1.22],[-2.04,1.2],[-2.1,1.12]],wide:[[2.12,.9],[1.7,.95],[0,.95],[-1.7,.95],[-2.1,.91]],wheels:[1.34,-1.3],r:.41,arch:.48,sill:.36,lift:.04,doors:[.78,-.18,-1],hood:1.08,flare:.03,bowF:.12,bowB:.05,round:.09,clad:"#191b21",tuck:.035,cabin:{roof:[[1.12,1.18],[.75,1.46],[.4,1.72],[.1,1.79],[-.8,1.81],[-1.75,1.78],[-1.96,1.66],[-2.06,1.2]],glass:[1.06,.42,-1.98,-1.99],side:[.86,-1.9],posts:[[-.14,-.22],[-.98,-1.06],[-1.36,-1.56]],lean:.24,inset:.07,round:.1,bow:.12,bowB:.03,trim:ne},rim:{n:6,twin:!0,c:"#c5cad4",w:.12,caliper:"#555"},tyre:.28,skirt:"#191b21"});n.strip("front",[[-.46,1],[.46,1]],[[-.42,.72],[.42,.72]],zt,{both:!1,n:10});for(let r=0;r<6;r++){let s=-.35+.14*r;n.patch("front",s-.022,s+.022,.75,.97,ne,{both:!1,out:.016,n:1,m:3})}n.strip("front",[[.5,1],[.88,1.03]],[[.52,.82],[.88,.86]],"#1a1e26");for(let r of[.6,.74])n.strip("front",[[r-.05,.965],[r+.05,.97]],[[r-.05,.885],[r+.05,.89]],Oe,{glow:!0,out:.014,n:3});n.strip("front",[[.52,.845],[.86,.875]],[[.52,.83],[.86,.86]],Oe,{glow:!0,out:.014}),n.strip("front",[[-.88,.64],[.88,.64]],[[-.84,.42],[.84,.42]],"#191b21",{both:!1,n:12,out:.02}),n.strip("front",[[-.4,.5],[.4,.5]],[[-.34,.41],[.34,.41]],"#c5cad4",{both:!1,out:.034});for(let r of[-1,1])t.add(new Q(.05,.05,.02,14),Oe,r*.7,.56,-2.1,{rx:Ne});se(i,0,1.045,-2.11,.045),i.box(1.42,.42,.02,ao,0,1.47,2.045,{rx:-.2}),n.strip("rear",[[.74,1.16],[.92,1.17]],[[.76,.78],[.92,.78]],"#4a0a12",{m:4}),n.strip("rear",[[.79,1.13],[.83,1.13]],[[.79,.81],[.83,.81]],Ve,{glow:!0,out:.014,n:2,m:4}),n.patch("rear",.84,.9,.94,1,uc,{glow:!0,out:.014,n:2}),n.patch("rear",-.72,.72,.98,1.02,ne,{both:!1,n:10,out:.012}),we(n,.86),n.strip("rear",[[-.88,.64],[.88,.64]],[[-.86,.4],[.86,.4]],"#191b21",{both:!1,n:12,out:.03}),n.strip("rear",[[-.38,.5],[.38,.5]],[[-.34,.4],[.34,.4]],"#c5cad4",{both:!1,out:.044}),i.box(1.4,.04,.2,e,0,1.79,2),i.box(.3,.02,.03,Ve,0,1.8,2.1);for(let r of[-1,1]){i.box(.045,.045,1.9,ne,r*.62,1.865,.78);for(let s of[-.1,.78,1.66])i.box(.04,.07,.06,ne,r*.62,1.83,s);i.box(.16,.04,1.5,"#23262e",r*.98,.36,.02)}return n.mirror(.82,1.3,e,.2),n.handle(0,1.02),n.handle(-.84,1.02),se(i,0,1.08,2.115,.045),{h:2.5,jet:[2.15,.5],shine:.8}},offroad(i,t){let e="#c4161c",n="#15171d",r=de(i,t,{paint:e,deck:[[1.9,1.06],[1.86,1.12],[1.4,1.15],[.62,1.17],[0,1.14],[-1.5,1.14],[-1.84,1.13],[-1.88,1.08]],wide:[[1.9,.66],[1.3,.68],[.7,.74],[.5,.78],[0,.79],[-1.88,.79]],wheels:[1.22,-1.18],r:.46,arch:.5,sill:.46,lift:0,doors:[.5,-.42],hood:.64,flare:0,bowF:.03,bowB:.02,round:.05,crown:.02,tuck:.01,crease:0,cabin:{roof:[[.66,1.16],[.6,1.3],[.42,1.74],[.32,1.83],[-.6,1.86],[-1.7,1.84],[-1.8,1.78],[-1.86,1.15]],glass:[.64,.43,-1.84,-1.85],side:[.46,-1.7],posts:[[-.4,-.5]],lean:.1,inset:.025,round:.05,bow:.03,bowB:.01,roofPaint:n,rear:n,trim:e,postPaint:n},rim:{n:6,steel:!1,c:"#23262f",w:.24,lip:"#8d94a3",hub:"#8d94a3",caliper:"#555",size:.62},tyre:.34});for(let s of[-1,1]){for(let o of[1.22,-1.18])for(let a=0;a<9;a++){let c=.25+(Math.PI-.5)*a/8,l=.56,h=o+l*Math.cos(c),f=.46+l*Math.sin(c)*.98;i.add(new en(.34,.045,.235),n,s*.83,f,-h,{rx:c-Ne})}i.box(.2,.05,1.36,n,s*.9,.42,-.02),i.box(.025,.1,.05,n,s*.8,.9,-.47),i.box(.025,.1,.05,n,s*.8,.66,-.47)}r.strip("front",[[-.62,1.02],[.62,1.02]],[[-.62,.66],[.62,.66]],n,{both:!1,n:8});for(let s=0;s<4;s++)i.box(.56,.035,.03,"#9aa1af",0,.74+.075*s,-1.925);for(let s of[-1,1])i.add(new Q(.135,.135,.08,22),ne,s*.45,.86,-1.9,{rx:Ne}),t.add(new Q(.105,.105,.02,20),Oe,s*.45,.86,-1.95,{rx:Ne}),i.box(.012,.21,.03,n,s*.45,.86,-1.955),t.box(.13,.07,.02,uc,s*.84,.99,-1.66);i.box(1.66,.2,.2,n,0,.56,-2);for(let s of[-1,1])i.box(.05,.12,.08,"#d8261c",s*.35,.52,-2.12),t.add(new Q(.05,.05,.02,12),Oe,s*.62,.58,-2.105,{rx:Ne});i.box(.5,.1,.14,"#9aa1af",0,.66,-2.05),se(i,0,1.075,-1.905,.04);for(let s of[-1,1])i.box(.03,.03,.9,n,s*.3,1.2,-1.1),i.box(.05,.05,.07,n,s*.62,1.17,-1);i.box(1.16,.4,.02,ao,0,1.5,1.865,{rx:-.06}),i.add(new oi([[.24,-.11],[.4,-.11],[.43,-.06],[.43,.06],[.4,.11],[.24,.11]].map(s=>new bt(...s)),26),"#17181e",.1,1.02,2.02,{rx:Ne}),i.add(new Q(.27,.27,.12,22),"#23262f",.1,1.02,2.04,{rx:Ne});for(let s=0;s<6;s++)i.box(.06,.44,.03,"#8d94a3",.1,1.02,2.1,{rz:s*Math.PI/6});se(i,.1,1.02,2.125,.07);for(let s of[-1,1])i.box(.13,.3,.06,"#4a0a12",s*.7,.88,1.9),t.box(.1,.12,.02,Ve,s*.7,.94,1.935),t.box(.1,.06,.02,uc,s*.7,.82,1.935);i.box(1.6,.17,.18,n,0,.56,1.96),r.patch("rear",-.72,-.38,.64,.74,"#f4f4ee",{both:!1,n:2,out:.02});for(let s of[-1,1])i.box(.05,.05,2,"#2a2e38",s*.56,1.9,.72),i.box(.14,.2,.07,n,s*.92,1.3,-.42);for(let s of[-.4,-.14,.14,.4])i.add(new Q(.07,.07,.08,14),n,s,1.92,-.26,{rx:Ne}),t.add(new Q(.055,.055,.01,14),"#fff3b0",s,1.92,-.305,{rx:Ne});return r.handle(-.26,1,n),{h:2.6,jet:[2.1,.56],shine:.5}},city(i,t){let e="#b5142b",n=de(i,t,{paint:e,deck:[[2.14,.66],[2.08,.77],[1.75,.87],[1,.95],[0,.98],[-1.2,1.02],[-1.9,1.02],[-2.08,.97],[-2.14,.84]],wide:[[2.14,.8],[1.7,.88],[0,.88],[-1.6,.88],[-2.14,.81]],wheels:[1.32,-1.3],r:.33,arch:.375,sill:.22,doors:[.74,-.22,-1.02],hood:.98,boot:-1.74,flare:.02,bowF:.2,bowB:.12,round:.11,cabin:{roof:[[1.04,.93],[.6,1.2],[.18,1.41],[-.3,1.48],[-.85,1.43],[-1.3,1.25],[-1.72,1]],glass:[.98,.24,-.88,-1.6],side:[.78,-1.34],posts:[[-.18,-.26],[-1.04,-1.09]],lean:.42,inset:.08,trim:ne},rim:{n:8,c:"#cfd4dd",w:.14,caliper:"#555"},tyre:.22});n.strip("front",[[-.5,.74],[0,.755],[.5,.74]],[[-.46,.66],[0,.67],[.46,.66]],ne,{both:!1,n:12,out:.01}),n.strip("front",[[-.42,.65],[.42,.65]],[[-.34,.52],[.34,.52]],zt,{both:!1,n:10}),ki(n,-.36,.36,.53,.64,3,"#5b616e"),n.strip("front",[[.48,.76],[.8,.8]],[[.48,.65],[.8,.69]],"#1a1e26");for(let r of[.55,.63,.71])n.strip("front",[[r-.028,.735],[r+.028,.742]],[[r-.028,.69],[r+.028,.695]],Oe,{glow:!0,out:.014,n:2});return n.strip("front",[[.49,.675],[.79,.71]],[[.49,.662],[.79,.697]],Oe,{glow:!0,out:.014}),n.strip("front",[[-.5,.42],[.5,.42]],[[-.44,.33],[.44,.33]],zt,{both:!1,n:10}),n.oval("front",.66,.42,.07,.045,zt),n.oval("front",.66,.42,.04,.032,Oe,{glow:!0,out:.014}),se(i,0,.715,-2.145,.045),n.strip("rear",[[.42,.92],[.79,.94]],[[.46,.76],[.8,.76]],"#4a0a12",{m:4}),n.strip("rear",[[.46,.895],[.78,.912]],[[.47,.87],[.78,.885]],Ve,{glow:!0,out:.014}),n.strip("rear",[[.72,.87],[.78,.87]],[[.73,.78],[.79,.78]],Ve,{glow:!0,out:.014,n:2}),n.patch("rear",-.42,.42,.86,.885,ne,{both:!1,n:10,out:.012}),we(n,.7),se(i,0,.935,2.13,.04),n.strip("rear",[[-.6,.42],[.6,.42]],[[-.54,.32],[.54,.32]],zt,{both:!1,n:10}),n.patch("rear",.62,.72,.4,.44,Ve,{glow:!0,out:.014,n:2}),n.mirror(.76,1.06,e),n.handle(-.05,.82),n.handle(-.87,.83),i.box(.03,.05,.14,zt,0,n.roof(-.72)+.015,.72,{rx:.12}),{h:2.05,jet:[2.15,.36],shine:.9}},fastback(i,t){let e="#0e7f88",n=de(i,t,{paint:e,deck:[[2.22,.6],[2.14,.73],[1.75,.84],[.95,.93],[0,.97],[-1.2,1.01],[-1.95,1.03],[-2.12,.99],[-2.2,.82]],wide:[[2.22,.82],[1.75,.91],[0,.9],[-1.5,.91],[-2.2,.83]],wheels:[1.38,-1.36],r:.345,arch:.39,doors:[.76,-.22,-1.06],hood:.98,flare:.03,bowF:.24,bowB:.16,round:.1,crease:1.8,cabin:{roof:[[1.04,.91],[.58,1.17],[.14,1.37],[-.3,1.43],[-.85,1.38],[-1.4,1.22],[-1.95,1.02]],glass:[.98,.2,-.92,-1.8],side:[.78,-1.56],posts:[[-.18,-.25],[-1.08,-1.13]],lean:.48,inset:.09,trim:ne},rim:{n:4,twin:!0,c:"#d3d8e1",w:.17,caliper:"#555"},tyre:.24});n.strip("front",[[-.8,.7],[.8,.7]],[[-.8,.672],[.8,.672]],"#dff3ff",{both:!1,glow:!0,out:.014,n:18}),n.strip("front",[[-.72,.64],[.72,.64]],[[-.42,.4],[.42,.4]],zt,{both:!1,n:18,m:10,out:.012});for(let r=0;r<4;r++){let s=.445+.05*r,o=.4+.075*r;for(let a=0;a<6;a++){let c=-o+.05+(2*o-.1)*(a+.5)/6;n.strip("front",[[c-.045,s+.012],[c+.03,s+.03]],[[c-.045,s],[c+.03,s+.018]],"#8b93a3",{both:!1,out:.024,n:2,m:1})}}n.strip("front",[[.62,.6],[.8,.62]],[[.56,.46],[.78,.48]],"#1a1e26");for(let r of[.565,.505])n.strip("front",[[.62,r],[.76,r+.01]],[[.61,r-.035],[.75,r-.025]],Oe,{glow:!0,out:.016,n:3});return se(i,0,.76,-2.16,.042),n.strip("front",[[-.6,.36],[.6,.36]],[[-.56,.3],[.56,.3]],"#aeb6c2",{both:!1,n:12}),n.strip("rear",[[-.82,.9],[.82,.9]],[[-.82,.86],[.82,.86]],"#4a0a12",{both:!1,n:16}),n.strip("rear",[[-.81,.889],[.81,.889]],[[-.81,.871],[.81,.871]],Ve,{both:!1,glow:!0,out:.014,n:16}),n.strip("rear",[[.52,.86],[.82,.86]],[[.68,.7],[.8,.7]],"#4a0a12"),n.strip("rear",[[.58,.85],[.64,.85]],[[.71,.72],[.77,.72]],Ve,{glow:!0,out:.014,n:2}),we(n,.62),n.strip("rear",[[-.7,.42],[.7,.42]],[[-.58,.29],[.58,.29]],zt,{both:!1,n:12}),n.strip("rear",[[.42,.38],[.6,.38]],[[.44,.32],[.58,.32]],ne,{out:.012}),se(i,0,.95,2.2,.04),n.mirror(.76,1.04,e),n.handle(-.05,.82),n.handle(-.9,.84),{h:2,jet:[2.22,.36],shine:1}},mpv(i,t){let e="#a9703c",n=de(i,t,{paint:e,deck:[[2.12,.78],[2.07,.9],[1.75,1],[1.2,1.06],[0,1.08],[-1.6,1.12],[-2.06,1.1],[-2.12,1.02]],wide:[[2.12,.82],[1.7,.89],[0,.89],[-1.7,.89],[-2.12,.84]],wheels:[1.36,-1.3],r:.34,arch:.39,sill:.25,doors:[.86,-.14,-1.02],hood:1.26,flare:.02,bowF:.18,bowB:.06,round:.1,tuck:.04,cabin:{roof:[[1.34,1.03],[.9,1.32],[.5,1.56],[.1,1.66],[-.8,1.68],[-1.65,1.62],[-1.94,1.5],[-2.08,1.1]],glass:[1.28,.52,-1.99,-2],side:[1,-1.86],posts:[[-.1,-.18],[-1,-1.08]],lean:.27,inset:.07,round:.12,bow:.18,bowB:.04},rim:{n:5,twin:!0,c:"#cdd2db",w:.14,caliper:"#555"},tyre:.22});n.strip("front",[[-.44,.84],[.44,.84]],[[-.38,.66],[.38,.66]],zt,{both:!1,n:10}),ki(n,-.4,.4,.68,.83,3,ne,{out:.016}),se(i,0,.755,-2.15,.055),n.strip("front",[[.46,.86],[.8,.94]],[[.46,.7],[.82,.78]],"#1a1e26",{m:4}),n.oval("front",.6,.81,.055,.05,Oe,{glow:!0,out:.016}),n.oval("front",.73,.84,.045,.045,Oe,{glow:!0,out:.016}),n.strip("front",[[.47,.72],[.81,.796]],[[.47,.706],[.81,.782]],Oe,{glow:!0,out:.016}),n.strip("front",[[-.56,.5],[.56,.5]],[[-.48,.34],[.48,.34]],zt,{both:!1,n:12}),n.oval("front",.69,.47,.075,.055,zt),n.oval("front",.69,.47,.042,.036,Oe,{glow:!0,out:.014}),i.box(1.24,.36,.02,ao,0,1.34,2.055,{rx:-.28}),n.strip("rear",[[.6,1.02],[.77,1]],[[.72,.8],[.82,.8]],"#4a0a12",{m:4}),n.strip("rear",[[.72,.985],[.76,.985]],[[.77,.82],[.81,.82]],Ve,{glow:!0,out:.014,n:2,m:4}),n.strip("rear",[[.62,1],[.75,.99]],[[.63,.975],[.75,.965]],Ve,{glow:!0,out:.014,n:3}),n.patch("rear",-.56,.56,.955,.985,ne,{both:!1,n:10,out:.012}),we(n,.82),se(i,0,1.04,2.125,.042),n.strip("rear",[[-.72,.46],[.72,.46]],[[-.64,.34],[.64,.34]],zt,{both:!1,n:12}),n.patch("rear",.68,.78,.52,.56,Ve,{glow:!0,out:.014,n:2}),i.box(1.2,.035,.18,e,0,1.63,1.9),i.box(.26,.02,.03,Ve,0,1.63,1.995);for(let r of[-1,1]){i.box(.035,.035,1.6,"#23262e",r*.57,1.71,.75);for(let s of[0,1.5])i.box(.035,.06,.06,"#23262e",r*.57,1.68,s)}return n.strip("side",[[.92,.42],[-.88,.42]],[[.92,.385],[-.88,.385]],ne,{n:12,m:1}),n.mirror(.98,1.18,e,.18),n.handle(.02,.92),n.handle(-.86,.93),{h:2.3,jet:[2.15,.4],shine:.9}},classic50(i,t){let e="#f3e7c4",n=de(i,t,{paint:e,deck:[[2.02,.74],[1.96,.9],[1.6,1.02],[.95,1.06],[.7,1.06],[0,1.03],[-1,1.02],[-1.6,.96],[-1.94,.8],[-2.04,.62]],wide:[[2.02,.66],[1.5,.84],[.6,.83],[-1.2,.85],[-1.8,.78],[-2.04,.64]],wheels:[1.22,-1.26],r:.35,arch:.4,sill:.26,doors:[.66,-.24,-.98],hood:.9,flare:.05,bowF:.2,bowB:.2,round:.2,crown:.05,tuck:.1,crease:.3,cabin:{roof:[[.86,1.04],[.6,1.28],[.3,1.47],[-.25,1.55],[-.85,1.5],[-1.3,1.28],[-1.66,.95]],glass:[.8,.33,-.92,-1.34],side:[.6,-1.1],posts:[[-.2,-.28]],lean:.34,inset:.09,round:.2,trim:ne,postPaint:e},rim:{steel:!0,n:8,c:e,lip:ne,hub:ne,size:.62},tyre:.2,skirt:e});for(let r of[-1,1]){let s=-n.find(.55,.8,1);i.add(new Q(.115,.13,.2,20),e,r*.55,.8,s+.06,{rx:-Ne}),i.add(new me(.105,.016,8,22),ne,r*.55,.8,s-.04);let o=new $t(.096,16,8);o.scale(1,1,.35),t.add(o,Oe,r*.55,.8,s-.035),t.add(new $t(.036,10,8),uc,r*.55,.6,-n.find(.55,.6,1)-.01);let a=-n.find(.5,.74,-1);i.add(new Q(.075,.075,.12,16),ne,r*.5,.74,a-.02,{rx:Ne}),t.add(new Q(.058,.058,.02,16),Ve,r*.5,.74,a+.045,{rx:Ne})}n.strip("front",[[-.34,.76],[0,.84],[.34,.76]],[[-.4,.54],[0,.5],[.4,.54]],zt,{both:!1,n:14,m:8,out:.008});for(let r=0;r<6;r++){let s=.55+.044*r;n.patch("front",-.34,.34,s,s+.016,ne,{both:!1,out:.016,n:8,m:1})}for(let[r,s]of[[-2.1,1.44],[2.1,1.36]]){i.box(s,.1,.07,ne,0,.42,r);for(let o of[-1,1])i.box(.07,.2,.09,ne,o*.34,.45,r*1.012),i.box(.07,.1,.3,ne,o*s/2,.42,r*.94)}return n.strip("side",[[1.75,.76],[-1.6,.72]],[[1.75,.742],[-1.6,.702]],ne,{n:16,m:1}),n.patch("top",-.014,.014,1.85,.95,ne,{both:!1,n:1,m:12,out:.012}),se(i,0,.9,-2.02,.04),we(n,.6),n.mirror(.62,1.12,ne,.13),n.handle(-.06,.86),n.handle(-.42,.86),i.add(new Q(.05,.05,.08,10),Ve,0,1.6,.35),{h:2.1,jet:[2.1,.34],shine:.6}}};var Mn=Math.PI/2,Xe="#0a0b10",iu="#14161d";var Xt="#dfe5ee",Ze="#fff8e4",Le="#ff1f2e",jn="#ff9a1f",xn="#4a0a12",hi="#8d94a3",_e=i=>{i(1),i(-1)},un=({p:i,F:t,B:e,ny:n,hy:r,by:s,ty:o,w:a,r:c,ws:l,t0:h,t1:f,rw:p,ry:u,wf:g,wb:x,x:m={},cab:d={},doors:y,...b})=>({paint:i,r:c,arch:c+.045,wheels:[g,x],doors:y,deck:[[t,n],[t-.06,n+(r-n)*.62],[t-.4,r],[l,s],[0,s+.02],[Math.max(p,e+.5),Math.max(o,s+.01)],[e+.12,o],[e,o-.13]],wide:[[t,a-.09],[t-.45,a-.01],[0,a],[e+.5,a],[e,a-.07]],cabin:{roof:[[l,s-.05],[(l+h)/2,s+(u-s)*.6],[h,u-.05],[(h+f)/2,u],[f,u-.04],[(f+p)/2,o+(u-o)*.62],[p,o-.02]],glass:[l-.05,h+.06,f-.02,p+.1],side:[l-.26,p+.36],posts:y&&y.length>1?[[y[1]+.02,y[1]-.06]]:[],lean:.4,inset:.08,...d},...b,...m}),dc=(i,t,e,n,r,s=.03,o={})=>{i.strip("front",[[t,r],[e,r+s]],[[t+.02,n],[e,n+s]],"#161a21"),i.strip("front",[[t+.03,r-.02],[e-.01,r+s-.02]],[[t+.03,r-.04],[e-.01,r+s-.042]],o.col||Ze,{glow:!0,out:.014});for(let a=0;a<(o.n??2);a++){let c=t+.07+(e-t-.12)*a/Math.max(1,(o.n??2)-1||1);i.oval("front",c,(n+r)/2+s*.4-.01,.03,.026,Ze,{glow:!0,out:.016})}},Jl=(i,t,e,n,r)=>{i.strip("rear",[[t,r],[e,r]],[[t+.02,n],[e,n]],xn,{m:4}),i.strip("rear",[[t+.03,r-.02],[e-.01,r-.02]],[[t+.03,r-.05],[e-.01,r-.05]],Le,{glow:!0,out:.014}),i.strip("rear",[[e-.06,r-.05],[e-.02,r-.05]],[[e-.06,n+.02],[e-.02,n+.02]],Le,{glow:!0,out:.014,n:2})},an=(i,t,e,n,r,s=0,o="#5b616e",a={})=>{i.strip("front",[[-e,r],[e,r]],[[-t,n],[t,n]],Xe,{both:!1,n:12,m:6,out:.006,...a}),s&&ki(i,-t,t,n+.01,r-.01,s,o,{out:.02})},fi=(i,t,e,n=.62,r=Xe)=>i.strip("rear",[[-n,e],[n,e]],[[-n+.08,t],[n-.08,t]],r,{both:!1,n:12}),$l=(i,t,e,n=.04)=>{i.oval("front",t,e,n*1.6,n*1.4,Xe),i.oval("front",t,e,n,n*.9,Ze,{glow:!0,out:.014})},mr=(i,t,e,n,r,s,o=Xt,a)=>{let c=-e.find(n,r,1);_e(l=>{a&&i.add(new Q(s*1.05,s*1.2,.2,18),a,l*n,r,c+.07,{rx:-Mn}),i.add(new Q(s*1.12,s*1.12,.05,20),o,l*n,r,c-.03,{rx:Mn});let h=new $t(s*.94,14,8);h.scale(1,1,.35),t.add(h,Ze,l*n,r,c-.045)})},Y1=(i,t,e,n,r,s,o=Le)=>{let a=-e.find(n,r,-1);_e(c=>{i.add(new Q(s*1.25,s*1.25,.06,14),Xt,c*n,r,a+0,{rx:Mn}),t.add(new Q(s,s,.02,14),o,c*n,r,a+.036,{rx:Mn})})},gr=(i,t,e,n,r=.1,s=Xt)=>{i.box(e,r,.08,s,0,n,t),_e(o=>{i.box(.06,r*1.9,.1,s,o*e*.24,n+.02,t*1.01),i.box(.07,r,.3,s,o*e/2,n,t-Math.sign(t)*.13)})},ss=(i,t,e,n,r=1.1)=>i.box(r,.04,.26,t,0,e.roof(-n)+0,n+.06,{rx:.06}),xr=(i,t,e,n,r=Xt)=>_e(s=>{let[o,a]=t.edge(-e+n/2),[c,l]=t.edge(-e-n/2),h=Math.min(o,c)-.02;i.box(.04,.035,Math.hypot(n,a-l),r,s*h,(a+l)/2+.09,e,{rx:Math.atan((a-l)/n)});for(let f of[-1,1])i.box(.045,.14,.08,r,s*h,t.edge(-e-f*n*.42)[1]+.03,e+f*n*.42)}),Qf=(i,t,e,n,r=.34)=>_e(s=>{i.box(.46,.14,.46,t,s*r,n,e),i.box(.46,.5,.13,t,s*r,n+.24,e+.27,{rx:-.18}),i.box(.26,.15,.1,t,s*r,n+.55,e+.34,{rx:-.18})}),tu=(i,t,e,n,r,s,o)=>{i.box(t,r,.025,"#22384a",0,e+r/2*Math.cos(s),n+r/2*Math.sin(s),{rx:s}),i.box(t+.06,.04,.045,o,0,e+r*Math.cos(s),n+r*Math.sin(s),{rx:s}),_e(a=>i.box(.045,r,.045,o,a*(t/2+.01),e+r/2*Math.cos(s),n+r/2*Math.sin(s),{rx:s}))},eu=(i,t,e,n)=>{i.add(new me(.16,.022,6,18),Xe,t,e,n,{rx:-.35}),i.box(.28,.03,.03,iu,t,e,n)},nu=(i,t,e,n,r,s)=>{i.add(new oi([[r*.55,-.1],[r*.94,-.1],[r,-.05],[r,.05],[r*.94,.1],[r*.55,.1]].map(o=>new bt(...o)),24),"#17181e",t,e,n,{rx:Mn}),i.add(new Q(r*.6,r*.6,.12,18),s,t,e,n+.03,{rx:Mn})},ru={chhotu(i,t){let e="#f7f7f2",n=de(i,t,un({p:e,F:1.72,B:-1.7,ny:.72,hy:.86,by:.93,ty:.95,w:.76,r:.29,ws:.86,t0:.42,t1:-1.28,rw:-1.66,ry:1.46,wf:1.1,wb:-1.1,doors:[.62,-.38],hood:.8,sill:.24,flare:.005,bowF:.06,bowB:.04,round:.05,crease:.6,tuck:.03,cab:{side:[.6,-1.4],lean:.28,round:.07,bow:.08},rim:{steel:!0,caliper:hi,n:8,c:"#c9ced8",hub:Xe,size:.64},tyre:.18}));return an(n,.62,.62,.6,.76,3,"#3a3f4a"),n.patch("front",.4,.6,.62,.75,Ze,{glow:!0,out:.024,n:3}),n.patch("front",.62,.68,.62,.75,jn,{glow:!0,out:.024,n:2}),n.patch("front",-.68,.68,.36,.46,"#23262e",{both:!1,n:10,out:.03}),se(i,0,.8,-1.725,.035),n.patch("rear",.5,.68,.66,.82,xn,{n:3}),n.patch("rear",.52,.66,.75,.81,Le,{glow:!0,out:.014,n:2}),n.patch("rear",.52,.66,.68,.73,jn,{glow:!0,out:.014,n:2}),we(n,.6),n.patch("rear",-.68,.68,.34,.44,"#23262e",{both:!1,n:10,out:.03}),n.strip("side",[[1.6,.62],[-1.6,.62]],[[1.6,.55],[-1.6,.55]],"#d8202c",{n:14,m:1}),n.mirror(.64,1,Xe,.13),n.handle(-.25,.8,Xe),i.box(1,.03,.7,Xt,0,1.53,.3),_e(r=>i.box(.04,.08,.04,Xt,r*.46,1.49,.02)),i.box(.6,.2,.5,"#9c5a2c",-.1,1.64,.3),i.box(.62,.03,.06,"#3a2414",-.1,1.68,.3),{h:2.35,jet:[1.72,.34],shine:.5}},dabba(i,t){let e="#39a9e0",n=de(i,t,un({p:e,F:1.8,B:-1.78,ny:.78,hy:.97,by:1.04,ty:1.06,w:.8,r:.31,ws:1.12,t0:.62,t1:-1.4,rw:-1.74,ry:1.68,wf:1.2,wb:-1.18,doors:[.86,-.06,-.9],hood:1.06,sill:.25,flare:.01,bowF:.12,bowB:.05,round:.08,tuck:.03,cab:{side:[.86,-1.56],posts:[[-.02,-.1],[-.86,-.94]],lean:.2,round:.09,bow:.12,postPaint:Xe},rim:{n:6,c:"#cfd4dd",w:.2,caliper:"#555"},tyre:.19}));return an(n,.36,.42,.66,.78,2,Xt),dc(n,.44,.7,.7,.86,.03,{n:1}),an(n,.5,.56,.36,.5,2),$l(n,.64,.44,.035),se(i,0,.86,-1.8,.045),Jl(n,.5,.7,.72,.94),we(n,.72),fi(n,.32,.42),ss(i,e,n,1.44,1),xr(i,n,.35,1.5),n.mirror(.9,1.14,e,.15),n.handle(.08,.9),n.handle(-.76,.9),{h:2.3,jet:[1.8,.36],shine:.8}},jugnu(i,t){let e="#ee2b1f",n="#12141b",r=de(i,t,un({p:e,F:1.95,B:-1.88,ny:.68,hy:.84,by:.95,ty:1,w:.88,r:.335,ws:1,t0:.42,t1:-1.05,rw:-1.72,ry:1.47,wf:1.24,wb:-1.24,doors:[.8,-.18,-.98],hood:.98,flare:.05,bowF:.22,bowB:.16,round:.12,tuck:.07,crease:1.4,cab:{roofPaint:n,rear:n,postPaint:n,side:[.74,-1.4],lean:.38,round:.13},rim:{n:5,twin:!0,c:"#d5dae3",w:.13,caliper:"#ee2b1f"},tyre:.23}));return an(r,.42,.54,.42,.66,3,"#444a57"),r.strip("front",[[-.5,.68],[.5,.68]],[[-.5,.655],[.5,.655]],Xt,{both:!1,out:.02,n:10}),dc(r,.52,.76,.6,.72,.04),$l(r,.7,.44),se(i,0,.62,-1.985,.045),Jl(r,.5,.76,.68,.86),we(r,.62),fi(r,.28,.42,.7),In(i,r,[.44],.33,.045),ss(i,n,r,1.36,1.1),r.mirror(.76,1.03,n),r.handle(-.04,.84),{h:2.05,jet:[1.95,.36],shine:1}},tiffin(i,t){let e="#ffc414",n="#15171f",r=de(i,t,un({p:e,F:1.86,B:-1.84,ny:.84,hy:.98,by:1.02,ty:1.04,w:.82,r:.31,ws:1.72,t0:1.2,t1:-1.6,rw:-1.8,ry:1.78,wf:1.26,wb:-1.22,doors:[1.3,.42,-.62],sill:.3,flare:.005,bowF:.12,bowB:.03,round:.05,tuck:.02,crease:.4,cab:{glass:[1.67,1.26,-1.6,-1.795],side:[1.42,-1.62],posts:[[.46,.38],[-.58,-.66]],lean:.13,inset:.04,round:.1,bow:.14,postPaint:e,trim:n},rim:{steel:!0,caliper:hi,n:8,c:"#e2e6ee",size:.62},tyre:.19}));return mr(i,t,r,.56,.76,.1,Xt),r.patch("front",.42,.7,.56,.62,jn,{glow:!0,out:.012,n:3}),r.patch("front",-.34,.34,.7,.78,n,{both:!1,n:8}),r.patch("front",-.76,.76,.4,.5,n,{both:!1,n:12,out:.03}),se(i,0,.9,-1.9,.05),r.strip("side",[[1.6,.9],[-1.76,.9]],[[1.6,.82],[-1.76,.82]],n,{n:16,m:1}),r.strip("side",[[1.6,.78],[-1.76,.78]],[[1.6,.755],[-1.76,.755]],n,{n:16,m:1}),r.patch("rear",.56,.7,.58,.88,xn,{n:2,m:4}),r.patch("rear",.58,.68,.74,.86,Le,{glow:!0,out:.014,n:2}),r.patch("rear",.58,.68,.61,.71,jn,{glow:!0,out:.014,n:2}),we(r,.68),r.patch("rear",-.76,.76,.38,.48,n,{both:!1,n:12,out:.03}),i.box(.9,.18,.1,n,0,1.88,-.95),i.box(.82,.11,.11,"#fff",0,1.88,-.95),_e(s=>t.add(new $t(.06,10,8),Le,s*.58,1.84,-1)),xr(i,r,.5,2.2,n),i.box(1,.24,.8,"#2f6fd6",0,1.92,.7),i.box(.6,.2,.5,"#e0392f",.1,2.12,.72),r.mirror(1.4,1.2,n,.15),{h:2.7,jet:[1.88,.4],shine:.5}},banjara(i,t){let e="#2f5f8f",n="#f2f4f7",r="#1a1c22",s=de(i,t,un({p:e,F:2.02,B:-1.94,ny:.9,hy:1.03,by:1.1,ty:1.14,w:.9,r:.375,ws:1.1,t0:.52,t1:-1.2,rw:-1.8,ry:1.66,wf:1.28,wb:-1.24,doors:[.84,-.14,-.98],hood:1.06,sill:.34,lift:.05,clad:r,flare:.03,bowF:.14,bowB:.08,round:.1,tuck:.04,skirt:r,cab:{roofPaint:n,side:[.86,-1.5],lean:.27,round:.12,postPaint:Xe},rim:{n:5,c:"#cfd4dd",w:.3,caliper:"#555"},tyre:.25}));an(s,.5,.56,.66,.86,0);for(let o=0;o<7;o++)s.oval("front",-.42+.14*o,.76,.045,.06,"#4b5160",{both:!1,out:.018});s.strip("front",[[-.84,.95],[.84,.95]],[[-.84,.925],[.84,.925]],"#eaf6ff",{both:!1,glow:!0,out:.014,n:14});for(let o of[.8,.7])s.strip("front",[[.62,o],[.8,o+.01]],[[.62,o-.06],[.8,o-.05]],Ze,{glow:!0,out:.016,n:3});return s.strip("front",[[-.8,.56],[.8,.56]],[[-.72,.4],[.72,.4]],r,{both:!1,n:12,out:.012}),s.strip("front",[[-.4,.46],[.4,.46]],[[-.36,.38],[.36,.38]],"#c5cad4",{both:!1,out:.03}),se(i,0,.89,-2.04,.045),s.strip("rear",[[-.84,1.02],[.84,1.02]],[[-.84,.95],[.84,.95]],xn,{both:!1,n:14}),s.strip("rear",[[-.83,.995],[.83,.995]],[[-.83,.975],[.83,.975]],Le,{both:!1,glow:!0,out:.014,n:14}),s.strip("rear",[[.66,.95],[.84,.95]],[[.7,.8],[.84,.8]],xn),s.strip("rear",[[.74,.94],[.8,.94]],[[.76,.82],[.82,.82]],Le,{glow:!0,out:.014,n:2}),we(s,.76),fi(s,.38,.58,.84,r),ss(i,n,s,1.38,1.1),xr(i,s,.4,1.5,"#23262e"),s.mirror(.9,1.2,n),s.handle(0,.95),s.handle(-.84,.95),{h:2.3,jet:[2,.45],shine:.9}},kisan(i,t){let e="#4f7a3a",n="#191b21",r=de(i,t,un({p:e,F:2.2,B:-2.2,ny:.98,hy:1.1,by:1.16,ty:1.12,w:.92,r:.42,ws:1.12,t0:.66,t1:-.32,rw:-.62,ry:1.82,wf:1.36,wb:-1.3,doors:[.86,-.12],hood:1.1,sill:.42,lift:.03,clad:n,flare:.02,bowF:.1,bowB:.02,round:.07,tuck:.03,skirt:n,cab:{side:[.88,-.44],glass:[1.06,.7,-.36,-.56],posts:[[-.06,-.14]],lean:.2,round:.1,bow:.1},rim:{steel:!0,caliper:hi,n:8,c:"#c9ced8",hub:hi,size:.6},tyre:.29}));an(r,.5,.54,.74,.96,3,Xt),r.patch("front",.58,.84,.76,.96,"#161a21",{n:3}),r.oval("front",.71,.86,.08,.075,Ze,{glow:!0,out:.016}),r.patch("front",.8,.85,.78,.94,jn,{glow:!0,out:.016,n:2}),i.box(1.8,.16,.14,"#c5cad4",0,.58,-2.2),_e(s=>i.add(new me(.26,.03,8,16,Math.PI),"#c5cad4",s*.3,.66,-2.24)),i.box(.6,.05,.05,"#c5cad4",0,.92,-2.24),se(i,0,1.03,-2.21,.05),i.box(1.5,.04,1.44,"#23262e",0,1.14,1.42),_e(s=>{i.box(.09,.2,1.56,e,s*.83,1.2,1.4),i.box(.05,.05,1.5,Xt,s*.83,1.34,1.4)}),i.box(1.74,.2,.08,e,0,1.2,2.16);for(let[s,o,a,c,l,h,f]of[[-.36,1.32,1.2,.62,.34,.9,"#e4b93c"],[.36,1.32,1.2,.62,.34,.9,"#d6a62c"],[0,1.64,1.2,.7,.32,.9,"#ecc750"],[0,1.3,1.86,1.2,.3,.4,"#d9ab34"]]){i.box(c,l,h,f,s,o,a);for(let p of[-.25,.25])i.box(c+.02,l+.02,.03,"#8a5a1c",s,o,a+h*p)}return i.box(1.4,.05,.05,n,0,1.9,.44),_e(s=>{i.box(.05,.72,.05,n,s*.68,1.52,.62),t.add(new Q(.06,.06,.02,12),"#fff3b0",s*.3,1.9,.38,{rx:Mn})}),r.patch("rear",.68,.82,.68,.94,xn,{n:2,m:4}),r.patch("rear",.7,.8,.82,.92,Le,{glow:!0,out:.014,n:2}),r.patch("rear",.7,.8,.71,.8,jn,{glow:!0,out:.014,n:2}),we(r,.72),i.box(1.7,.14,.14,"#c5cad4",0,.56,2.2),r.mirror(.9,1.3,n,.2),r.handle(0,1,n),{h:2.7,jet:[2.2,.5],shine:.5}},garuda(i,t){let e="#1d2b45",n="#101218",r=de(i,t,un({p:e,F:2.16,B:-2.1,ny:1,hy:1.12,by:1.18,ty:1.2,w:.97,r:.42,ws:1.12,t0:.5,t1:-1.3,rw:-1.94,ry:1.78,wf:1.36,wb:-1.32,doors:[.84,-.18,-1.04],hood:1.08,sill:.36,lift:.05,flare:.04,bowF:.16,bowB:.08,round:.1,tuck:.05,skirt:n,clad:n,crease:1.6,cab:{side:[.88,-1.66],posts:[[-.14,-.22],[-1,-1.08]],lean:.28,round:.13,roofPaint:n,bow:.16},rim:{n:5,twin:!0,c:"#d9dde6",w:.14,caliper:"#e8a33d"},tyre:.28}));r.strip("front",[[.54,.98],[.84,.99]],[[.56,.935],[.84,.945]],Ze,{glow:!0,out:.014}),r.strip("front",[[-.5,.98],[.5,.98]],[[-.42,.66],[.42,.66]],Xe,{both:!1,n:12,m:6});for(let s=0;s<5;s++)for(let o=0;o<7;o++)r.patch("front",-.4+.125*o-.03*(s%2),-.35+.125*o-.03*(s%2),.7+.055*s,.722+.055*s,"#aab2c2",{both:!1,out:.018,n:1,m:1});r.strip("front",[[.58,.86],[.86,.87]],[[.62,.6],[.86,.62]],"#161a21",{m:4});for(let s of[.8,.7])r.oval("front",.76,s,.06,.035,Ze,{glow:!0,out:.016});return r.strip("front",[[-.8,.54],[.8,.54]],[[-.72,.42],[.72,.42]],n,{both:!1,n:12,out:.02}),r.strip("front",[[-.5,.47],[.5,.47]],[[-.46,.42],[.46,.42]],"#c5cad4",{both:!1,out:.034}),se(i,0,1.05,-2.18,.05),r.strip("rear",[[-.84,1.06],[.84,1.06]],[[-.84,1],[.84,1]],xn,{both:!1,n:16}),r.strip("rear",[[-.83,1.04],[.83,1.04]],[[-.83,1.02],[.83,1.02]],Le,{both:!1,glow:!0,out:.014,n:16}),r.strip("rear",[[.72,1],[.78,1]],[[.76,.8],[.82,.8]],Le,{glow:!0,out:.014,n:2}),we(r,.86),fi(r,.4,.62,.9,n),_e(s=>i.box(.24,.07,.04,Xt,s*.6,.5,2.13)),ss(i,n,r,1.48,1.14),xr(i,r,.45,1.8,"#c5cad4"),r.mirror(.9,1.28,e,.19),r.handle(-.02,1.02),r.handle(-.88,1.02),{h:2.45,jet:[2.14,.5],shine:1}},weekend(i,t){let e="#8c2f39",n=de(i,t,un({p:e,F:2.16,B:-2.18,ny:.7,hy:.87,by:.96,ty:1.02,w:.9,r:.35,ws:.98,t0:.38,t1:-1.72,rw:-2.08,ry:1.46,wf:1.36,wb:-1.34,doors:[.74,-.22,-1.06],hood:.98,flare:.025,bowF:.18,bowB:.08,round:.09,tuck:.05,cab:{side:[.72,-1.86],posts:[[-.18,-.26],[-1.02,-1.1]],lean:.36,round:.11,trim:Xt},rim:{n:5,c:"#c9ced8",w:.22,caliper:"#555"},tyre:.24}));an(n,.36,.44,.54,.74,4,"#8b93a3"),n.strip("front",[[-.4,.73],[-.34,.73]],[[.34,.56],[.4,.56]],Xt,{both:!1,out:.026,n:10,m:1}),dc(n,.48,.82,.6,.76,.04),an(n,.6,.7,.34,.44),se(i,0,.645,-2.2,.05),Jl(n,.52,.8,.68,.88),we(n,.7),fi(n,.28,.4,.7),In(i,n,[.5],.32,.045),xr(i,n,.75,2.2);let r=new $t(1,18,10);r.scale(.5,.17,1),i.add(r,"#20232c",0,1.64,.65);for(let s of[.1,1.15])i.box(1,.03,.06,Xt,0,1.53,s);return n.mirror(.74,1.04,e),n.handle(-.06,.84),n.handle(-.9,.85),{h:2.3,jet:[2.2,.36],shine:.9}},laddoo(i,t){let e="#ff9d2e",n="#fff6e6",r=de(i,t,un({p:e,F:1.42,B:-1.4,ny:.74,hy:.9,by:.98,ty:1.02,w:.78,r:.31,ws:1.22,t0:.5,t1:-.7,rw:-1.34,ry:1.72,wf:.94,wb:-.92,doors:[.62,-.42],sill:.24,flare:.05,bowF:.3,bowB:.26,round:.2,tuck:.1,crease:.2,cab:{side:[.9,-1],posts:[[-.38,-.46]],glass:[1.16,.52,-.72,-1.22],lean:.3,round:.24,bow:.3,bowB:.22,roofPaint:n,rear:e,postPaint:n},rim:{n:4,c:n,w:.46,hub:e,caliper:"#555"},tyre:.19}));for(let[s,o]of[[.13,n],[.105,"#1a1e26"]])r.oval("front",.46,.78,s,s*.95,o,{out:s>.12?0:.01});r.oval("front",.46,.78,.07,.066,Ze,{glow:!0,out:.02}),r.strip("front",[[-.2,.6],[0,.55],[.2,.6]],[[-.17,.575],[0,.52],[.17,.575]],Xe,{both:!1,n:8}),se(i,0,.8,-1.45,.045);for(let s of[.1])r.oval("rear",.5,.8,s,s,xn);return r.oval("rear",.5,.8,.06,.06,Le,{glow:!0,out:.014}),we(r,.6),r.mirror(.96,1.06,n,.13),r.handle(-.26,.86,n),t.box(.02,.05,.14,"#5ef0b0",.8,.84,.98),{h:2.3,jet:[1.45,.4],shine:.7}},taxi(i,t){let e="#14151b",n="#ffc81e",r=de(i,t,un({p:e,F:1.98,B:-2,ny:.74,hy:.9,by:.96,ty:.94,w:.78,r:.33,ws:.8,t0:.4,t1:-.94,rw:-1.3,ry:1.46,wf:1.2,wb:-1.22,doors:[.62,-.24,-.98],hood:.84,boot:-1.36,sill:.26,flare:.01,bowF:.08,bowB:.06,round:.07,tuck:.05,crease:1.8,cab:{roofPaint:n,rear:n,postPaint:n,side:[.56,-1.1],posts:[[-.18,-.26]],lean:.3,round:.11,bow:.1,trim:Xt},rim:{steel:!0,caliper:hi,n:8,c:n,lip:Xt,hub:Xt,size:.6},tyre:.19}));return an(r,.6,.62,.56,.78,5,Xt),mr(i,t,r,.55,.67,.1),mr(i,t,r,.34,.67,.07),r.patch("front",.5,.64,.44,.49,jn,{glow:!0,out:.012,n:2}),gr(i,-2.04,1.5,.42,.08),r.patch("rear",.56,.7,.56,.86,xn,{n:2,m:4}),r.patch("rear",.58,.68,.72,.84,Le,{glow:!0,out:.014,n:2}),r.patch("rear",.58,.68,.6,.7,jn,{glow:!0,out:.014,n:2}),we(r,.64),gr(i,2.05,1.5,.42,.08),r.strip("side",[[1.86,.76],[-1.9,.76]],[[1.86,.745],[-1.9,.745]],Xt,{n:14,m:1}),i.box(.5,.17,.2,n,0,1.58,.12),t.box(.44,.1,.21,"#fff2b8",0,1.58,.12),xr(i,r,.4,1),i.box(.14,.18,.1,"#c9ced8",.76,1,-.86),i.box(.09,.08,.02,Le,.76,1.03,-.915),r.mirror(.6,1.04,Xt,.12),r.handle(-.08,.84),r.handle(-.82,.84),se(i,0,.84,-2,.035),{h:2.2,jet:[2.02,.36],shine:.7}},shehzada(i,t){let e="#5b1f3a",n=de(i,t,un({p:e,F:2.26,B:-2.24,ny:.74,hy:.88,by:.95,ty:.95,w:.92,r:.35,ws:.68,t0:.24,t1:-.9,rw:-1.34,ry:1.36,wf:1.42,wb:-1.34,doors:[.5,-.3,-1.04],hood:.72,boot:-1.42,flare:.02,bowF:.06,bowB:.05,round:.08,tuck:.08,crease:2.2,cab:{roofPaint:"#16131a",rear:"#16131a",side:[.44,-1.12],posts:[[-.24,-.32]],lean:.42,round:.11,trim:Xt},rim:{n:5,c:"#d9dde6",w:.34,lip:Xt,size:.68,caliper:"#555"},tyre:.27}));an(n,.76,.78,.5,.74,3,"#7d8492");for(let r of[.42,.64])mr(i,t,n,r,.62,.085);se(i,0,.62,-2.3,.05),gr(i,-2.3,1.76,.41,.08),_e(r=>n.patch("top",r>0?.2:-.25,r>0?.25:-.2,2.1,.74,"#e7c46a",{both:!1,n:1,m:10})),n.patch("rear",-.78,.78,.62,.8,Xe,{both:!1,n:14});for(let r of[.38,.54,.7])n.patch("rear",r-.065,r+.065,.65,.77,Le,{glow:!0,out:.014,n:2});return we(n,.5),gr(i,2.28,1.74,.36,.08),In(i,n,[.6],.3,.045),n.strip("side",[[2.1,.52],[-2.1,.52]],[[2.1,.5],[-2.1,.5]],Xt,{n:16,m:1}),n.mirror(.48,1.03,Xt,.13),n.handle(-.14,.82),n.handle(-.88,.82),{h:2,jet:[2.24,.34],shine:1}},ladybird(i,t){let e="#d8232a",n="#15171f",r=de(i,t,{paint:e,deck:[[1.92,.56],[1.86,.72],[1.55,.88],[1.1,.98],[.7,1.02],[0,1.02],[-1,1],[-1.5,.84],[-1.84,.62],[-1.94,.48]],wide:[[1.92,.5],[1.5,.76],[.9,.79],[-.9,.81],[-1.5,.76],[-1.94,.48]],wheels:[1.18,-1.16],r:.34,arch:.39,sill:.26,doors:[.64,-.42],hood:.86,flare:.1,bowF:.3,bowB:.34,round:.24,crown:.08,tuck:.14,crease:.1,cabin:{roof:[[.78,.98],[.5,1.26],[.18,1.46],[-.25,1.52],[-.75,1.42],[-1.25,1.14],[-1.66,.76]],glass:[.72,.22,-.72,-1.12],side:[.52,-.96],posts:[[-.38,-.46]],lean:.32,inset:.11,round:.24,bow:.14,trim:Xt,postPaint:e},rim:{steel:!0,caliper:hi,n:8,c:"#fff",lip:Xt,hub:Xt,size:.6},tyre:.2,skirt:n});mr(i,t,r,.52,.72,.115,Xt,e);for(let[s,o]of[[.26,1.35],[.3,.98]])_e(a=>r.oval("top",a*s,o,.09,.1,n,{both:!1}));for(let[s,o,a]of[[.3,.1,1.505],[.28,.55,1.47],[0,.32,1.525]])for(let c of s?[-1,1]:[1])i.add(new Q(.09,.09,.02,14),n,c*s,a,o,{rx:o>.4?.16:-.02});gr(i,-1.98,1.36,.4,.07),gr(i,1.98,1.36,.4,.07),Y1(i,t,r,.5,.6,.055);for(let s=0;s<4;s++)r.patch("rear",-.24,.24,.7+.035*s,.712+.035*s,n,{both:!1,n:4,m:1});return i.box(.42,.13,.03,"#f4f5f8",0,.52,2),r.mirror(.56,1.1,Xt,.11),r.handle(-.26,.88),se(i,0,.86,-1.72,.045),_e(s=>{i.box(.012,.24,.012,n,s*.14,1.6,-.12,{rz:s*-.3}),i.add(new $t(.035,8,6),n,s*.18,1.72,-.12)}),{h:2.2,jet:[1.94,.32],shine:.8}},teacup(i,t){let e="#0d5c46",n="#fff",r=de(i,t,un({p:e,F:1.6,B:-1.58,ny:.62,hy:.8,by:.88,ty:.86,w:.77,r:.28,ws:.82,t0:.42,t1:-1,rw:-1.34,ry:1.38,wf:1.08,wb:-1.08,doors:[.58,-.4],hood:.8,sill:.2,flare:.07,bowF:.16,bowB:.12,round:.13,tuck:.08,crease:.2,cab:{roofPaint:n,rear:n,postPaint:n,side:[.56,-1.1],posts:[[-.36,-.43]],lean:.28,round:.1,bow:.14},clad:"#15171f",rim:{n:8,c:"#fff",w:.14,size:.66,caliper:"#555"},tyre:.2}));r.strip("front",[[-.34,.68],[.34,.68]],[[-.4,.46],[.4,.46]],Xt,{both:!1,n:10}),r.strip("front",[[-.31,.66],[.31,.66]],[[-.365,.48],[.365,.48]],Xe,{both:!1,n:10,out:.012}),ki(r,-.31,.31,.49,.65,4,Xt,{out:.022}),mr(i,t,r,.52,.64,.105);for(let s of[.14,.32]){let o=-r.find(s,.5,1);_e(a=>{i.add(new Q(.06,.06,.07,14),Xt,a*s,.42,o-.07,{rx:Mn}),t.add(new Q(.05,.05,.01,14),"#fff3b0",a*s,.42,o-.11,{rx:Mn})})}_e(s=>r.patch("top",s>0?.14:-.24,s>0?.24:-.14,1.5,.86,n,{both:!1,n:1,m:8})),r.patch("rear",.52,.66,.52,.76,xn,{n:2,m:3}),r.patch("rear",.54,.64,.64,.74,Le,{glow:!0,out:.014,n:2}),we(r,.6),gr(i,1.63,1.3,.34,.05),In(i,r,[.08],.27,.035);for(let s=0;s<6;s++)for(let o=0;o<6;o++)(s+o)%2&&i.box(.15,.012,.15,e,-.375+.15*s,1.387-.01*Math.abs(s-2.5),-.1+.15*o);return r.mirror(.6,.96,n,.11),r.handle(-.28,.76),se(i,0,.74,-1.6,.035),{h:2,jet:[1.62,.28],shine:.9}},nineties(i,t){let e="#7f8fb8",n=de(i,t,un({p:e,F:2.06,B:-2.06,ny:.62,hy:.78,by:.88,ty:.95,w:.84,r:.32,ws:.86,t0:.34,t1:-.88,rw:-1.42,ry:1.36,wf:1.3,wb:-1.26,doors:[.66,-.24,-1],hood:.9,boot:-1.5,flare:.01,bowF:.12,bowB:.08,round:.09,tuck:.06,crease:1,lower:"#5d6b91",lowerRows:3,cab:{side:[.6,-1.14],posts:[[-.2,-.28]],lean:.4,round:.11},rim:{n:7,c:"#c9ced8",w:.18,size:.64,caliper:"#555"},tyre:.21}));return an(n,.34,.36,.56,.66,2,Xt),n.patch("front",.4,.69,.52,.63,"#dfe9f5",{n:4}),n.patch("front",.44,.62,.54,.61,Ze,{glow:!0,out:.014,n:3}),n.patch("front",.7,.745,.52,.63,jn,{glow:!0,out:.01,n:2}),an(n,.52,.58,.32,.42,1),se(i,0,.61,-2.09,.035),n.patch("rear",-.68,.68,.68,.84,xn,{both:!1,n:14}),n.patch("rear",.4,.67,.76,.83,Le,{glow:!0,out:.014,n:3}),n.patch("rear",.4,.67,.69,.745,jn,{glow:!0,out:.014,n:3}),we(n,.6),fi(n,.3,.38),ss(i,e,n,1.92,1.2),_e(r=>i.box(.04,.1,.1,e,r*.5,.98,1.9)),i.box(.012,.6,.012,Xe,-.5,1.5,1.2,{rx:.3}),n.mirror(.62,.97,e,.14),n.handle(-.08,.78,Xe),n.handle(-.84,.79,Xe),{h:1.95,jet:[2.08,.32],shine:.8}},colonel(i,t){let e="#5e6b3a",n="#23271a",r=de(i,t,{paint:e,deck:[[1.72,1],[1.68,1.05],[1.3,1.06],[.62,1.08],[.5,1.02],[-1,1],[-1.58,1],[-1.62,.96]],wide:[[1.72,.56],[1.1,.58],[.66,.64],[.5,.72],[0,.74],[-1.62,.74]],wheels:[1.12,-1.06],r:.42,arch:.46,sill:.46,lift:0,doors:[],hood:.6,flare:0,bowF:.02,bowB:.01,round:.04,crown:.015,tuck:.01,crease:0,cabin:{open:!0,roof:[[.6,1],[0,1.02],[-.6,1]],glass:[.5,.2,-.2,-.5],side:[.4,-.4]},rim:{steel:!0,caliper:hi,n:6,c:e,lip:n,hub:hi,size:.6},tyre:.24});_e(s=>{for(let o of[1.12])i.box(.34,.05,1,e,s*.75,.98,-o),i.box(.34,.05,.4,e,s*.75,.8,-o+.62,{rx:.95}),i.box(.34,.05,.24,e,s*.75,.92,-o-.58,{rx:-.5});i.box(.3,.05,.96,e,s*.76,.96,1.06),i.box(.2,.05,.9,n,s*.78,.5,-.05)}),i.box(1.26,.03,1.9,n,0,1.03,.55),Qf(i,"#8a7a4a",.2,1.05,.33),i.box(1.1,.12,.34,"#8a7a4a",0,1.06,1.18),i.box(1.1,.36,.1,"#8a7a4a",0,1.24,1.4),tu(i,1.24,1.06,-.5,.46,.1,e),eu(i,.33,1.28,-.2);for(let s=0;s<5;s++)r.patch("front",-.28,.28,.67+.058*s,.695+.058*s,n,{both:!1,out:.008,n:3,m:1});_e(s=>{i.add(new Q(.1,.1,.05,18),n,s*.45,.84,-1.73,{rx:Mn}),t.add(new Q(.085,.085,.02,18),Ze,s*.45,.84,-1.76,{rx:Mn})}),i.box(1.5,.14,.08,n,0,.56,-1.84);for(let[s,o,a,c]of[[.2,-.93,.035,.17],[.13,-1,.17,.035],[.075,-1.01,.035,.3],[-.1,-.88,.17,.035],[-.17,-1.01,.035,.3]])i.box(a,.02,c,"#fff",s,1.083,o);return nu(i,.25,.86,1.74,.36,e),i.box(.3,.42,.16,e,-.42,.82,1.74),i.box(.03,.3,.02,"#fff",-.42,.82,1.83),i.box(.04,.04,.9,"#8a5a3c",.76,.8,.2),i.box(.02,.18,.24,hi,.77,.8,-.32),_e(s=>t.box(.09,.06,.02,Le,s*.64,.88,1.64)),i.box(.012,1.1,.012,Xe,-.68,1.5,1.4,{rx:.12}),i.box(.24,.15,.01,"#ff9933",-.68,2.02,1.6),i.box(.24,.05,.012,"#fff",-.68,2.02,1.6),i.box(.24,.05,.012,"#138808",-.68,1.97,1.6),{h:2.3,jet:[1.8,.5],shine:.3}},monsoon(i,t){let e="#8fb6d6",n=de(i,t,{paint:e,deck:[[2.26,.5],[2.18,.6],[1.8,.73],[1,.84],[.4,.88],[-.4,.9],[-1.2,.9],[-1.8,.78],[-2.16,.6],[-2.24,.5]],wide:[[2.26,.42],[1.9,.72],[1.2,.8],[0,.78],[-1.1,.85],[-1.7,.76],[-2.24,.42]],wheels:[1.36,-1.2],r:.345,arch:.39,sill:.24,doors:[.14,-.82],hood:.42,flare:.06,bowF:.32,bowB:.34,round:.2,crown:.07,tuck:.14,crease:.1,cabin:{roof:[[.34,.86],[.1,1.06],[-.18,1.2],[-.5,1.23],[-.95,1.16],[-1.5,.98],[-2,.68]],glass:[.3,-.14,-.98,-1.56],side:[.12,-1.2],posts:[[-.74,-.78]],lean:.4,inset:.11,round:.18,trim:Xt},rim:{n:16,c:"#e8ecf3",w:.05,lip:Xt,hub:Xt,size:.72,caliper:"#555"},tyre:.2});n.oval("front",0,.56,.3,.1,Xt,{both:!1}),n.oval("front",0,.56,.275,.08,Xe,{both:!1,out:.012}),n.patch("front",-.27,.27,.553,.567,Xt,{both:!1,out:.022}),se(i,0,.56,-2.32,.04),mr(i,t,n,.52,.68,.09,Xt,e),i.box(.26,.05,1,e,0,.88,-1.2,{rx:-.1});for(let r=0;r<4;r++)_e(s=>n.strip("top",[[s*.24,1.5-.08*r],[s*.4,1.48-.08*r]],[[s*.24,1.47-.08*r],[s*.4,1.45-.08*r]],Xe,{both:!1,n:2,m:1}));return _e(r=>{i.box(.4,.05,.06,Xt,r*.4,.48,-2.13,{ry:r*-.42}),i.box(.4,.05,.06,Xt,r*.42,.48,2.09,{ry:r*.42})}),n.patch("rear",.34,.48,.6,.66,xn,{n:2}),n.patch("rear",.36,.47,.61,.65,Le,{glow:!0,out:.014,n:2}),we(n,.46),In(i,n,[.07],.36,.035),n.mirror(.2,.98,Xt,.1),n.handle(-.66,.74),{h:1.8,jet:[2.24,.36],shine:1}},maharani(i,t){let e="#1c1830",n="#c9c3b4",r=de(i,t,{...un({p:e,F:2.26,B:-2.26,ny:.94,hy:1.04,by:1.08,ty:1.02,w:.95,r:.4,ws:.66,t0:.24,t1:-1.12,rw:-1.62,ry:1.6,wf:1.5,wb:-1.4,doors:[.5,-.36,-1.16],hood:.72,boot:-1.7,sill:.26,flare:.02,bowF:.08,bowB:.1,round:.1,tuck:.05,crease:.6,cab:{roofPaint:n,rear:n,side:[.4,-1.3],posts:[[-.3,-.38]],lean:.32,round:.13,trim:Xt},rim:{n:12,c:"#e3e7ee",w:.09,hub:e,caliper:"#555"},tyre:.26}),top:n});r.strip("front",[[-.37,.9],[0,.94],[.37,.9]],[[-.24,.56],[0,.46],[.24,.56]],"#e0bd6a",{both:!1,n:12,m:6,out:.012}),r.strip("front",[[-.34,.88],[0,.918],[.34,.88]],[[-.22,.575],[0,.485],[.22,.575]],Xe,{both:!1,n:12,m:6,out:.02});for(let s=0;s<9;s++){let o=-.26+.065*s;r.strip("front",[[o-.009,.88],[o+.009,.88]],[[o*.75-.009,.51+Math.abs(o)*.22],[o*.75+.009,.51+Math.abs(o)*.22]],"#e0bd6a",{both:!1,n:1,m:5,out:.03})}for(let s of[-.7,-.35,0,.35,.7]){let o=new $t(.045,8,6);o.scale(.45,1.5,.45),i.add(o,"#e0bd6a",Math.sin(s)*.05,1.03+Math.cos(s)*.03,-2.12,{rz:-s})}return r.patch("front",.46,.84,.8,.92,"#161a21",{n:4}),r.patch("front",.49,.82,.83,.89,Ze,{glow:!0,out:.014,n:4}),r.oval("front",.65,.6,.08,.075,Xt),r.oval("front",.65,.6,.06,.056,Ze,{glow:!0,out:.014}),r.strip("front",[[-.88,.44],[.88,.44]],[[-.86,.38],[.86,.38]],Xt,{both:!1,n:12,out:.03}),r.strip("side",[[2,.82],[-2,.82]],[[2,.805],[-2,.805]],Xt,{n:16,m:1}),r.patch("rear",.72,.84,.68,.94,xn,{n:2,m:4}),r.patch("rear",.745,.815,.71,.91,Le,{glow:!0,out:.014,n:2,m:3}),we(r,.74),r.strip("rear",[[-.86,.46],[.86,.46]],[[-.84,.39],[.84,.39]],Xt,{both:!1,n:12,out:.03}),r.mirror(.5,1.16,e),r.handle(-.44,.94),r.handle(-.24,.94),se(i,0,.92,2.27,.05),{h:2.2,jet:[2.26,.4],shine:1}},nawab(i,t){let e="#6f7f6a",n="#14161d",r=de(i,t,un({p:e,F:2.16,B:-2.16,ny:1,hy:1.13,by:1.2,ty:1.22,w:.97,r:.43,ws:1,t0:.5,t1:-1.5,rw:-2.02,ry:1.8,wf:1.38,wb:-1.32,doors:[.74,-.22,-1.06],hood:1,sill:.34,lift:.05,flare:.02,bowF:.12,bowB:.1,round:.1,tuck:.05,crease:.2,skirt:n,cab:{roofPaint:n,rear:n,side:[.76,-1.78],posts:[[-.18,-.25],[-1.02,-1.09]],lean:.26,round:.13},rim:{n:7,twin:!0,c:"#d9dde6",w:.1,caliper:"#555"},tyre:.28}));an(r,.52,.54,.86,.99,3,"#8b93a3"),dc(r,.58,.92,.85,.99,.02),an(r,.6,.72,.46,.56,2),r.strip("front",[[-.88,.6],[.88,.6]],[[-.88,.585],[.88,.585]],"#c9b98a",{both:!1,out:.014,n:14}),se(i,0,1.06,-2.18,.04);for(let s of[-.3,-.18,-.06,.06,.18,.3])i.box(.07,.02,.03,"#c9b98a",s,1.13,-2.08);r.strip("side",[[.72,.96],[.58,.96]],[[.72,.62],[.58,.62]],"#c9b98a",{n:2,m:4});for(let s=0;s<3;s++)r.strip("side",[[.7,.9-.1*s],[.6,.9-.1*s]],[[.7,.86-.1*s],[.6,.86-.1*s]],n,{n:2,m:1,out:.01});return r.patch("rear",-.92,.92,.92,1.06,n,{both:!1,n:14}),r.patch("rear",.7,.84,.7,.99,xn,{n:2,m:4}),r.patch("rear",.74,.8,.73,.96,Le,{glow:!0,out:.014,n:2,m:4}),we(r,.78),fi(r,.4,.54,.86,n),_e(s=>i.box(.26,.07,.04,Xt,s*.58,.48,2.18)),ss(i,n,r,1.66,1.16),r.mirror(.78,1.3,n,.19),r.handle(-.06,1.02,e),r.handle(-.9,1.03,e),{h:2.4,jet:[2.18,.5],shine:1}},killa(i,t){let e="#3f444e",n="#111318",r=de(i,t,un({p:e,F:2.06,B:-1.96,ny:1.12,hy:1.24,by:1.27,ty:1.28,w:.9,r:.45,ws:1,t0:.78,t1:-1.8,rw:-1.94,ry:1.98,wf:1.3,wb:-1.24,doors:[.74,-.14,-1],hood:1,sill:.44,lift:0,clad:n,flare:.03,bowF:.03,bowB:.01,round:.05,crown:.015,tuck:.01,crease:.6,skirt:n,cab:{glass:[.95,.84,-1.81,-1.935],side:[.8,-1.72],posts:[[-.1,-.18],[-.96,-1.04]],lean:.09,inset:.03,round:.06,bow:.03,bowB:.01,trim:n},rim:{n:5,twin:!0,c:"#16181f",w:.16,lip:"#c9ced8",caliper:"#e01e2b"},tyre:.3}));return an(r,.4,.4,.82,1.06,3,Xt),se(i,0,.94,-2.1,.08),_e(s=>{i.add(new Q(.15,.15,.05,22),n,s*.62,.94,-2.07,{rx:Mn}),i.add(new me(.13,.014,6,22),Xt,s*.62,.94,-2.1),t.add(new me(.105,.02,6,22),Ze,s*.62,.94,-2.1),t.add(new Q(.055,.055,.02,14),Ze,s*.62,.94,-2.1,{rx:Mn}),i.box(.13,.06,.24,n,s*.72,1.3,-1.78),t.box(.1,.045,.03,jn,s*.72,1.3,-1.91)}),r.patch("front",-.88,.88,.5,.74,n,{both:!1,n:12,out:.05}),r.patch("front",-.36,.36,.5,.62,"#c5cad4",{both:!1,n:6,out:.064}),_e(s=>t.box(.24,.04,.02,Ze,s*.62,.66,-2.12)),nu(i,0,1.04,2.08,.36,e),se(i,0,1.04,2.175,.09),_e(s=>{i.box(.18,.1,.04,xn,s*.72,.72,2),t.box(.16,.05,.02,Le,s*.72,.735,2.025)}),r.patch("rear",-.86,.86,.48,.62,n,{both:!1,n:10,out:.04}),r.strip("side",[[1.8,.88],[-1.86,.88]],[[1.8,.82],[-1.86,.82]],n,{n:14,m:1,out:.012}),_e(s=>i.box(.16,.07,1.4,"#c5cad4",s*.98,.44,-.02)),_e(s=>i.add(new Q(.05,.05,.5,12),Xt,s*1,.52,.42,{rx:Mn})),xr(i,r,.55,2,n),r.mirror(.8,1.42,e,.19),r.handle(0,1.08,n),r.handle(-.86,1.08,n),{h:2.75,jet:[2.2,.56],shine:.8}},breeze(i,t){let e="#18b7b0",n=de(i,t,{paint:e,deck:[[2.04,.5],[1.96,.62],[1.5,.75],[.8,.83],[.4,.86],[-.5,.88],[-1.2,.9],[-1.8,.84],[-2,.72],[-2.06,.6]],wide:[[2.04,.72],[1.5,.87],[.2,.85],[-1.1,.9],[-1.7,.86],[-2.06,.74]],wheels:[1.26,-1.22],r:.335,arch:.38,sill:.2,doors:[.42,-.56],hood:.6,boot:-1.24,flare:.05,bowF:.3,bowB:.22,round:.15,tuck:.1,crease:1,cabin:{open:!0,roof:[[.6,.8],[0,.84],[-.9,.84]],glass:[.5,.2,-.2,-.5],side:[.4,-.4]},rim:{n:5,twin:!0,c:"#e3e7ee",w:.12,caliper:"#ff6b3d"},tyre:.25});return i.box(1.3,.02,1.24,iu,0,.885,.36),Qf(i,"#e9d3ab",.3,.72,.34),tu(i,1.26,.84,-.52,.4,.62,Xt),eu(i,.34,1.02,-.08),_e(r=>{i.add(new me(.17,.03,8,16,Math.PI),Xt,r*.34,1.04,.82);let s=new $t(1,12,8);s.scale(.24,.1,.5),i.add(s,e,r*.34,.92,1.06)}),an(n,.42,.36,.32,.5,2),n.strip("front",[[.44,.64],[.7,.74]],[[.5,.56],[.74,.64]],"#161b22",{n:8}),n.strip("front",[[.47,.635],[.69,.722]],[[.48,.612],[.7,.698]],Ze,{glow:!0,out:.014}),$l(n,.62,.4,.035),se(i,0,.58,-2.07,.04),n.oval("rear",.56,.72,.13,.075,xn),n.oval("rear",.62,.72,.05,.045,Le,{glow:!0,out:.014}),n.oval("rear",.5,.72,.035,.035,Le,{glow:!0,out:.014}),we(n,.55),fi(n,.26,.38),In(i,n,[.46],.32,.045),n.mirror(.5,.95,e,.14),n.handle(-.42,.72),i.box(.5,.28,.24,"#ff6b3d",0,1.05,1.5),i.box(.52,.03,.25,"#fff",0,1.08,1.5),{h:1.9,jet:[2.08,.36],shine:1}},dhamaka(i,t){let e="#ff6a13",n="#12131a",r=de(i,t,un({p:e,F:2.2,B:-2.12,ny:.74,hy:.88,by:.95,ty:1,w:.95,r:.365,ws:.7,t0:.12,t1:-.7,rw:-1.68,ry:1.34,wf:1.36,wb:-1.28,doors:[.46,-.62],hood:.76,flare:.06,bowF:.16,bowB:.08,round:.1,tuck:.09,crease:2.4,cab:{side:[.42,-1.16],posts:[[-.58,-.66]],lean:.46,round:.12},rim:{n:5,twin:!0,c:"#1b1d25",w:.14,lip:e,size:.73,caliper:"#ffd23f"},tyre:.3}));an(r,.62,.72,.5,.74,3,"#3a3f4a");for(let s of[.6,.72,.82])r.strip("front",[[s-.03,.7],[s+.01,.71]],[[s-.05,.58],[s-.01,.59]],Ze,{glow:!0,out:.024,n:2});an(r,.5,.66,.3,.42),i.box(1.3,.03,.2,n,0,.24,-2.06),se(i,0,.62,-2.24,.055),_e(s=>{r.patch("top",s>0?.1:-.34,s>0?.34:-.1,2.02,.78,n,{both:!1,n:2,m:14}),i.box(.24,.012,.76,n,s*.22,1.355,.3)}),i.box(.6,.09,.5,e,0,.98,-1.2,{rx:-.08}),i.box(.5,.05,.02,Xe,0,.99,-1.46);for(let s=0;s<4;s++)i.box(.92,.02,.13,n,0,1.32-.075*s,.94+.2*s,{rx:.42});r.patch("rear",-.79,.79,.67,.86,Xe,{both:!1,n:14});for(let s of[.42,.57,.72])r.patch("rear",s-.045,s+.045,.7,.86,Le,{glow:!0,out:.014,n:2,m:3});return we(r,.54),fi(r,.26,.42,.7),In(i,r,[.44,.58],.34,.055),i.box(1.6,.035,.26,n,0,1.16,2.02,{rx:-.08}),_e(s=>i.box(.04,.18,.14,n,s*.6,1.07,2)),r.mirror(.5,1.04,n),r.handle(-.46,.82),{h:1.95,jet:[2.16,.4],shine:1}},agni(i,t){let e="#d40f16",n="#101117",r=de(i,t,{paint:e,deck:[[2.2,.42],[2.1,.54],[1.6,.7],[.95,.79],[.2,.86],[-.9,.98],[-1.6,.95],[-2,.88],[-2.14,.74]],wide:[[2.2,.78],[1.6,.95],[.4,.9],[-.9,1],[-1.6,.98],[-2.14,.86]],wheels:[1.32,-1.24],r:.345,rb:.36,arch:.39,sill:.17,doors:[.66,-.44],flare:.05,bowF:.34,bowB:.16,round:.14,crown:.02,tuck:.12,crease:1.2,cabin:{roof:[[1,.76],[.5,1],[.06,1.15],[-.28,1.17],[-.8,1.09],[-1.3,1],[-1.8,.9]],glass:[.95,.08,-.5,-1.55],side:[.7,-.84],posts:[[-.42,-.5]],lean:.58,inset:.15,round:.14},rim:{n:5,c:"#d9dde6",w:.2,size:.74,caliper:"#ffd23f"},tyre:.31,skirt:n});r.strip("front",[[.5,.6],[.66,.78]],[[.6,.52],[.76,.7]],"#14171e",{n:8}),r.strip("front",[[.54,.6],[.67,.745]],[[.565,.58],[.69,.725]],Ze,{glow:!0,out:.014}),r.strip("front",[[.2,.42],[.76,.48]],[[.3,.26],[.76,.28]],Xe),i.box(1.1,.03,.2,n,0,.2,-1.98),se(i,0,.52,-2.2,.04),r.strip("side",[[-.44,.8],[-.88,.86]],[[-.58,.4],[-.88,.5]],n,{n:10,m:8,out:.014}),r.strip("side",[[.66,.32],[-.8,.36]],[[.66,.24],[-.8,.24]],n,{n:10}),_e(s=>{for(let o of[.44,.65]){let a=-r.find(s*o,.76,-1);i.add(new Q(.1,.1,.05,18),n,s*o,.76,a-0,{rx:Mn}),t.add(new me(.068,.02,6,18),Le,s*o,.76,a+.03)}}),r.strip("rear",[[-.84,.5],[.84,.5]],[[-.7,.24],[.7,.24]],n,{both:!1,n:12}),In(i,r,[.1,.24],.46,.055);for(let s of[-.45,-.15,.15,.45])i.box(.025,.14,.3,"#262a33",s,.27,1.98);return we(r,.62),r.mirror(.64,.95,e),r.handle(-.28,.7,n),{h:1.85,jet:[2.16,.46],shine:1}},origami(i,t){let e="#b4bac4",n="#14161c",r=de(i,t,{paint:e,deck:[[2.2,.88],[2.16,.96],[1.6,1.02],[.9,1.08],[0,1.12],[-1.2,1.16],[-2.1,1.18],[-2.18,1.14]],wide:[[2.2,.9],[1.6,.95],[0,.96],[-1.6,.96],[-2.18,.92]],wheels:[1.38,-1.34],r:.43,arch:.49,sill:.4,lift:.03,doors:[.72,-.26,-1],flare:0,bowF:.03,bowB:.01,round:.02,crown:.01,tuck:.09,crease:0,clad:n,skirt:n,cabin:{roof:[[1.72,1],[1,1.3],[.2,1.72],[.12,1.73],[-.6,1.6],[-1.4,1.36],[-2.1,1.15]],glass:[1.5,.3,-.5,-.52],side:[1,-1.1],posts:[[-.2,-.27]],lean:.42,inset:.06,round:.02,bow:.02,bowB:.01,glassRoof:!0},rim:{n:6,c:"#23262f",w:.5,lip:"#3a3f4a",hub:hi,size:.66,caliper:"#555"},tyre:.31});r.strip("front",[[-.88,.93],[.88,.93]],[[-.88,.905],[.88,.905]],"#eaf6ff",{both:!1,glow:!0,out:.014,n:12}),r.patch("front",-.86,.86,.5,.72,n,{both:!1,n:12,out:.02}),_e(s=>t.box(.28,.05,.02,Ze,s*.6,.62,-2.235)),r.strip("rear",[[-.8,1.08],[.8,1.08]],[[-.8,1.055],[.8,1.055]],Le,{both:!1,glow:!0,out:.014,n:12}),r.patch("rear",-.86,.86,.48,.7,n,{both:!1,n:12,out:.02}),we(r,.82),i.box(1.3,.012,1.4,"#8f96a2",0,1.37,1.32,{rx:.19});for(let s=0;s<9;s++)i.box(1.3,.014,.02,"#5b616e",0,1.51-.032*s,.7+.16*s,{rx:.19});return{h:2.3,jet:[2.2,.55],shine:1.6}},quark(i,t){let e="#8f7bea",n="#0f1118",r=de(i,t,{paint:e,deck:[[2.14,.72],[2.06,.82],[1.6,.92],[1.1,.98],[0,1],[-1.2,1.03],[-1.9,1],[-2.12,.9],[-2.18,.78]],wide:[[2.14,.8],[1.6,.9],[0,.91],[-1.5,.92],[-2.18,.8]],wheels:[1.4,-1.4],r:.37,arch:.41,doors:[.86,-.18,-1.1],sill:.24,flare:.03,bowF:.22,bowB:.2,round:.13,tuck:.08,crease:.2,skirt:n,cabin:{roof:[[1.36,.94],[.8,1.22],[.3,1.42],[-.2,1.48],[-.8,1.41],[-1.4,1.22],[-2.02,.92]],glass:[1.3,.4,-.5,-1.7],side:[1.04,-1.5],posts:[[-.16,-.2]],lean:.44,inset:.09,round:.15,glassRoof:!0},rim:{n:4,c:"#e9ecf3",w:.62,lip:"#c9ced8",hub:e,size:.76,caliper:"#555"},tyre:.24});for(let s=0;s<4;s++)for(let o=0;o<2;o++)r.patch("front",.42+.085*s,.49+.085*s,.6+.075*o,.66+.075*o,Ze,{glow:!0,out:.014,n:1,m:1});r.strip("front",[[-.4,.7],[.4,.7]],[[-.4,.685],[.4,.685]],"#d9ccff",{both:!1,glow:!0,out:.012,n:10}),an(r,.56,.62,.32,.42),se(i,0,.86,-2.12,.04);for(let s=0;s<20;s++)for(let o=0;o<2;o++){let a=-.74+.078*s;r.patch("rear",a-.031,a+.031,.72+.075*o,.78+.075*o,s<5||s>14?Le:"#7a1624",{both:!1,glow:!0,out:.014,n:1,m:1})}return we(r,.6),fi(r,.28,.4,.7),i.box(1.2,.03,.16,n,0,1.13,1.86),r.strip("side",[[.98,.4],[-.98,.4]],[[.98,.36],[-.98,.36]],"#d9ccff",{n:10,m:1,glow:!0}),_e(s=>{i.box(.16,.035,.05,n,s*.98,1.06,-.9),i.box(.05,.07,.09,n,s*1.06,1.07,-.9)}),{h:2.05,jet:[2.18,.5],shine:.9}}};var Ci=class{constructor(){this.p=[],this.n=[],this.c=[]}add(t,e,n=0,r=0,s=0,{rx:o=0,ry:a=0,rz:c=0,s:l=1}={}){t=t.index?t.toNonIndexed():t;let h=new $e;h.rotation.set(o,a,c);let f=new Ce().makeRotationFromEuler(h.rotation);f.scale(new U(l,l,l)),f.setPosition(n,r,s),t.applyMatrix4(f);let p=t.attributes.position,u=t.attributes.normal,g=new te(e);for(let x=0;x<p.count;x++)this.p.push(p.getX(x),p.getY(x),p.getZ(x)),this.n.push(u.getX(x),u.getY(x),u.getZ(x)),this.c.push(g.r,g.g,g.b);return this}tris(t){let e=new te;for(let[n,r,s]of t){e.set(s);for(let o=0;o<3;o++)this.p.push(...n[o]),this.n.push(...r[o]),this.c.push(e.r,e.g,e.b)}return this}box(t,e,n,r,s,o,a,c){return this.add(new en(t,e,n),r,s,o,a,c)}geo(){let t=new hn;return t.setAttribute("position",new be(this.p,3)),t.setAttribute("normal",new be(this.n,3)),t.setAttribute("color",new be(this.c,3)),t}},Ql=["#f0222e","#2476f5","#1fb35f","#ff9500","#8f45ff","#00b5b0","#ff4f9a","#9aa1b4"],ge="#1a1c26",ou="#14151c",Z1="#d9dee8",su="#22384f",ie=Math.PI/2;function ce(i,t,e,n,r=.08,s=0){let o=new Cn;t.forEach((c,l)=>l?c.length>2?o.quadraticCurveTo(c[2],c[3],c[0],c[1]):o.lineTo(c[0],c[1]):o.moveTo(c[0],c[1])),o.closePath();let a=new Rn(o,{depth:e-2*r,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelSegments:3,curveSegments:9});a.translate(0,0,-(e-2*r)/2),i.add(a,n,s,0,0,{ry:ie})}function Kl(i,t,e,n,r,s=.03){let o=new Cn;t.forEach((a,c)=>c?a.length>2?o.quadraticCurveTo(a[2],-a[3],a[0],-a[1]):o.lineTo(a[0],-a[1]):o.moveTo(a[0],-a[1])),o.closePath(),i.add(new Rn(o,{depth:e-2*s,bevelEnabled:s>0,bevelSize:s,bevelThickness:s,bevelSegments:2,curveSegments:9}),n,0,r+s,0,{rx:-ie})}var ye=(i,t,e,n,r)=>{let s=new U(...t),o=new U(...e),a=o.clone().sub(s),c=new Q(n,n,a.length(),7),l=new Ce,h=new $e;h.quaternion.setFromUnitVectors(new U(0,1,0),a.normalize()),l.makeRotationFromQuaternion(h.quaternion),c.applyMatrix4(l);let f=s.add(o).multiplyScalar(.5);i.add(c,r,f.x,f.y,f.z)};function co(i,t,e,n=.45,r=.36,{rim:s=Z1,hub:o,y:a=n}={}){let c=Math.sign(t)||1;i.add(new Q(n,n,r,20),ou,t,a,e,{rz:ie}),i.add(new Q(n*.66,n*.66,r+.03,16),"#2b2e3a",t,a,e,{rz:ie});for(let l=0;l<5;l++)i.box(.05,n*1.24,n*.2,s,t+c*r*.5,a,e,{rx:l*Math.PI/5});i.add(new Q(n*.2,n*.2,r+.12,8),o||s,t,a,e,{rz:ie})}var Qn=(i,t,e,n,r,s,o)=>{for(let a of[-1,1])co(i,a*t,e,r,s,o),co(i,a*t,n,o&&o.back||r,o&&o.wide||s,o)},qe=i=>{i(-1),i(1)},_r=(i,t,e,n,r,s,o="#3a3d4b")=>{i.add(new Q(s,s*.78,.5,14,1,!0),o,e,n,r,{rx:ie}),i.add(new Q(s*.74,s*.74,.5,14),"#15161d",e,n,r-.04,{rx:ie}),t.add(new Q(s*.6,s*.6,.02,14),"#ffb347",e,n,r+.23,{rx:ie})},jl=(i,t,e,n,r,s=0)=>i.add(new Q(t,t,.03,18),e,0,n,r,{rx:s}),th=[["#1657d9","#dff2ff","#7fd8ff"],["#e0245e","#ffd3e2","#ff8ab0"],["#ff4fa3","#ffe14d","#57f0c8"],["#12b886","#fff27a","#d5ff5c"],["#ff7a00","#fff1cf","#ffd23f"],["#0ea5b7","#ffe9b8","#8ffcff"],["#4338ca","#c7f0ff","#8fb8ff"],["#ff8a1f","#ffffff","#2bd46f"],["#b45309","#ffe08a","#ffc857"],["#c2185b","#ffb703","#ffe14d"],["#7c3aed","#ffb020","#ffd76a"],["#d61f2c","#f4fbff","#9be7ff"]],pc={classic(i,t,e){return ce(i,[[-2.05,.42],[-2.1,.86],[-1.75,1.08,-2.05,1.06],[-1.1,1.1],[.75,1.04],[2.05,.72,1.7,.96],[2.12,.38]],2,e,.09),ce(i,[[-1.55,1.05],[-.62,1.6,-1.1,1.55],[.02,1.58],[1.02,1.02,.5,1.5]],1.6,su,.1),i.box(1.42,.12,1.1,e,0,1.68,.3).box(.26,.03,1.1,"#fff",-.22,1.75,.3).box(.26,.03,1.1,"#fff",.22,1.75,.3).box(.24,.03,.9,"#fff",-.22,1.13,-1.1,{rx:-.08}).box(.24,.03,.9,"#fff",.22,1.13,-1.1,{rx:-.08}),i.box(2.05,.1,.5,e,0,1.5,1.95).box(.08,.4,.1,ge,-.62,1.28,1.9).box(.08,.4,.1,ge,.62,1.28,1.9),qe(n=>{i.box(.52,.2,.1,"#ff3b2e",n*.68,.86,2.17),i.box(.5,.2,.1,"#fff4c8",n*.68,.78,-2.16)}),i.box(1.7,.22,.12,ge,0,.5,2.15).box(.6,.2,.05,"#fff",0,.68,2.2),Qn(i,.92,-1.3,1.28,.45,.36),{h:2.4}},hatch(i,t){return ce(i,[[-1.62,.36],[-1.72,.95],[-1.5,1.14,-1.7,1.12],[.7,1.12],[1.62,.86,1.4,1.08],[1.72,.36]],1.86,"#ffc400",.14),ce(i,[[-1.52,1.08],[-1.36,1.72,-1.5,1.7],[.1,1.78],[.92,1.08,.6,1.6]],1.62,su,.12),ce(i,[[-1.42,1.72],[-1.36,1.86],[.06,1.9],[.24,1.74]],1.5,"#fff",.05),i.box(.34,.02,1.36,ge,-.3,1.95,.68).box(.34,.02,1.36,ge,.3,1.95,.68),i.box(.34,.03,.95,ge,-.3,1.16,-1.08,{rx:-.2}).box(.34,.03,.95,ge,.3,1.16,-1.08,{rx:-.2}),i.box(1.98,.1,.5,ge,0,2.36,1.62,{rx:-.12}),qe(n=>{i.box(.07,.62,.34,"#e5262c",n*.96,2.24,1.62),i.box(.08,.5,.14,ge,n*.5,2.12,1.5)}),qe(n=>{i.add(new Q(.24,.24,.12,16),"#fff",n*.62,.86,-1.72,{rx:ie}),t.add(new Q(.17,.17,.02,14),"#fff6cf",n*.62,.86,-1.8,{rx:ie}),t.add(new Q(.14,.14,.02,14),"#ff2a2a",n*.7,.94,1.79,{rx:ie}),t.add(new Q(.1,.1,.02,12),"#ffb347",n*.7,.62,1.8,{rx:ie})}),i.box(1.7,.24,.14,ge,0,.42,1.76).box(1.7,.2,.14,ge,0,.42,-1.76).box(.56,.17,.05,"#fff",0,.74,1.8),_r(i,t,0,.46,1.86,.2),Qn(i,.86,-1.08,1.06,.46,.34,{rim:"#fff",hub:"#e5262c"}),{h:2.7,jet:[1.9,.5]}},buggy(i,t){let e="#ff6a13",n="#fff";ce(i,[[-1.55,.55],[-1.5,.9],[-.4,.98],[.8,.95],[1.95,.72,1.6,.92],[2.02,.52],[.9,.42]],1.12,e,.1),Kl(i,[[-.42,-1.95],[.42,-1.95],[.62,-.9],[-.62,-.9]],.1,"#fff",.9),qe(r=>{let s=r*.78,o=r*.62;ye(i,[s,.6,-.95],[s,.62,1.35],.075,n),ye(i,[s,.62,-.85],[o,1.78,-.12],.075,n),ye(i,[o,1.78,-.12],[o,1.82,.75],.075,n),ye(i,[o,1.82,.75],[s,.7,1.5],.075,n),ye(i,[s,1.1,-.5],[s,1.12,1.1],.06,e),i.box(.44,.7,.16,ge,r*.3,1.22,.55,{rx:.2}).box(.44,.14,.5,ge,r*.3,.96,.28),ye(i,[r*.4,.6,-1.35],[r*1,.55,-1.4],.07,ge),ye(i,[r*.4,.68,1.3],[r*1,.66,1.35],.08,ge),i.add(new Q(.17,.17,.12,14),"#333",r*.36,1,-1.62,{rx:ie}),t.add(new Q(.13,.13,.02,14),"#fff6cf",r*.36,1,-1.69,{rx:ie})}),ye(i,[-.62,1.78,-.12],[.62,1.78,-.12],.075,n),ye(i,[-.62,1.82,.75],[.62,1.82,.75],.075,n),ye(i,[-.62,1.8,.3],[.62,1.8,.3],.06,n);for(let r of[-.45,-.15,.15,.45])i.add(new Q(.13,.13,.14,12),ge,r,1.98,-.12,{rx:ie}),t.add(new Q(.1,.1,.02,12),"#fff3b0",r,1.98,-.2,{rx:ie});return i.box(.8,.42,.62,"#555b6e",0,.98,1.42).box(.9,.1,.5,"#c9ceda",0,1.24,1.42),qe(r=>{ye(i,[r*.3,1.1,1.5],[r*.46,1.52,2.02],.09,"#e3e7ef"),t.box(.2,.12,.03,"#ff2a2a",r*.62,.84,1.62)}),i.add(new me(.42,.17,9,20),ou,0,1.62,1.32,{rx:.5}),ye(i,[.62,1.8,.7],[.72,3,.85],.025,"#ddd"),i.add(new Ue(.2,.55,3),"#ffd23f",.72,2.86,1.1,{rx:ie}),Qn(i,1.08,-1.38,1.32,.52,.4,{back:.66,wide:.56,rim:"#ffd23f",hub:e}),{h:2.6,jet:[2,.9]}},rickshaw(i,t){let e="#ffcf14",n="#0f8a43";ce(i,[[-1.6,.42],[-1.66,1.12],[-.2,1.16],[.35,.62],[.8,.6],[1.15,1.15],[1.5,.9,1.45,1.12],[1.62,.44]],1.7,n,.1),ce(i,[[-1.7,1.98],[-1.62,2.26],[-.6,2.42,-1.1,2.42],[.5,2.38],[1.02,2.06,.9,2.3],[.98,1.98]],1.86,e,.08),ce(i,[[-1.7,1.1],[-1.7,2],[-1.02,2],[-.92,1.1]],1.72,e,.05),i.box(.72,.44,.04,"#16202c",0,1.7,1.75).box(1.74,.12,.72,ge,0,1.14,1.34),ce(i,[[.98,1.12],[1.02,2.02],[.92,2.02],[.86,1.12]],1.5,"#bfe4f5",.02),qe(r=>{ye(i,[r*.78,1.1,-1.16],[r*.8,2.02,-.98],.06,ge),ye(i,[r*.82,1.1,.25],[r*.82,2.02,.25],.05,ge),i.box(.05,.34,1.5,"#ffcf14",r*.86,.86,.88),i.add(new Q(.1,.14,.1,10),"#ddd",r*1,1.42,-1.1,{rz:ie}),ye(i,[r*.8,1.3,-1.1],[r*.98,1.42,-1.1],.03,ge)}),i.box(1.3,.5,.4,"#7a1f2b",0,.96,.62).box(1.3,.62,.14,"#7a1f2b",0,1.4,.86),ye(i,[-.42,1.36,-.72],[.42,1.36,-.72],.045,ge),ye(i,[0,.9,-1.02],[0,1.36,-.72],.045,ge),i.add(new Q(.2,.2,.14,16),"#e8ecf2",0,1.02,-1.62,{rx:ie}),t.add(new Q(.15,.15,.02,16),"#fff6cf",0,1.02,-1.7,{rx:ie}),qe(r=>{i.add(new Q(.27,.27,1.05,16),"#e9edf4",r*.5,.84,1.98,{rx:ie}),i.add(new Q(.28,.28,.14,16),"#e5262c",r*.5,.84,1.62,{rx:ie}),_r(i,t,r*.5,.84,2.38,.27),t.box(.22,.12,.02,"#ff2a2a",r*.68,1.3,1.76)});for(let r=0;r<13;r++){let s=r/12,o=(s-.5)*1.5;i.add(new $t(.1,8,6),r%2?"#ff8a00":"#ffb700",o,2.06-Math.sin(s*Math.PI)*.2,1.8)}for(let r=0;r<11;r++){let s=r/10,o=(s-.5)*1.3;i.add(new $t(.085,8,6),r%2?"#ff8a00":"#fff3d0",o,1.96-Math.sin(s*Math.PI)*.16,-1.12)}return co(i,0,-1.42,.44,.26,{rim:"#fff"}),i.box(.36,.1,.84,n,0,.96,-1.4),qe(r=>co(i,r*.84,1.05,.44,.28,{rim:"#fff",hub:n})),{h:2.95,jet:[2.3,.84]}},muscle(i,t){let e="#1546d8",n="#fff";return ce(i,[[-2.1,.4],[-2.2,.98],[-2,1.18,-2.18,1.18],[-1.1,1.14],[.5,1.12],[1.95,1.02,1.4,1.12],[2.14,.86],[2.12,.4]],2.06,e,.09),ce(i,[[-1.72,1.1],[-.86,1.62,-1.2,1.56],[-.08,1.62],[.56,1.1]],1.66,"#141c2b",.09),ce(i,[[-1.08,1.58],[-.84,1.74],[-.12,1.74],[.06,1.58]],1.4,e,.05),qe(r=>{let s=r*.3;i.box(.28,.03,.76,n,s,1.79,.48).box(.28,.05,1.5,n,s,1.185,-1.26,{rx:-.04}).box(.28,.05,.42,n,s,1.24,1.9)}),i.box(.74,.3,.86,"#c5ccd8",0,1.3,-1.02).box(.6,.26,.62,"#3b3f4d",0,1.56,-1.02).box(.72,.2,.4,"#e8ecf3",0,1.78,-1.1),t.box(.6,.1,.02,"#ff7a1a",0,1.78,-1.31),qe(r=>{for(let s=0;s<4;s++)ye(i,[r*.34,1.34,-1.34+s*.2],[r*.6,1.2,-1.28+s*.2],.055,"#e3e7ef");ye(i,[r*1.08,.4,-.7],[r*1.08,.4,.72],.1,"#e3e7ef");for(let s=0;s<3;s++)t.box(.22,.2,.03,"#ff2430",r*(.36+s*.27),.94,2.29);t.add(new Q(.15,.15,.02,14),"#fff6cf",r*.72,.86,-2.24,{rx:ie}),i.box(.3,.14,.1,"#e3e7ef",r*.62,.42,2.26)}),i.box(1.5,.3,.05,ge,0,.86,-2.22).box(1.96,.1,.34,e,0,1.36,2.06,{rx:-.16}).box(1.9,.16,.12,ge,0,.52,2.24).box(.56,.18,.04,"#fff",0,.66,2.3).box(2,.08,.34,ge,0,.36,-2.14),Qn(i,.94,-1.36,1.3,.47,.36,{back:.54,wide:.46}),{h:2.5,jet:[2.25,.6]}},monster(i,t){let e="#7bdc1c",n="#5b1fc9";i.box(1.1,.24,3.1,"#3a3e4d",0,1.14,0),qe(r=>{ye(i,[r*.4,1.1,-1.35],[r*1,.98,-1.35],.12,"#c9ceda"),ye(i,[r*.4,1.1,1.35],[r*1,.98,1.35],.12,"#c9ceda");for(let s of[-1.35,1.35])for(let o of[-.16,.16])ye(i,[r*.78,1,s+o],[r*.55,1.8,s*.8+o],.06,"#ffd23f")}),ce(i,[[-2.1,1.62],[-2.12,2.26],[-.72,2.28],[1.1,2.24],[2.02,2.02,1.8,2.2],[2.06,1.6]],1.9,e,.1),ce(i,[[-.75,2.2],[-.62,2.88,-.72,2.86],[.2,2.88],[.86,2.2]],1.68,"#16202c",.08),ce(i,[[-.74,2.82],[-.66,3],[.16,3],[.3,2.82]],1.58,e,.05),i.box(1.5,.1,1.1,ge,0,2.36,1.42),qe(r=>{for(let[s,o]of[[n,0],["#ffd23f",.012]]){let a=o?.62:1;ce(i,[[1.9,1.7],[1.9,2.1*a+.76*(1-a)*2.2],[.9*a+.5*(1-a),2.02],[-.1*a+.9*(1-a),2.2*a+1.9*(1-a)],[.35*a+1*(1-a),1.94],[-1.1*a+.9*(1-a),1.98*a+1.86*(1-a)],[.1*a+1*(1-a),1.82],[-.7*a+1*(1-a),1.72]],.02,s,0,r*(1+o))}ye(i,[r*.72,2.3,.86],[r*.72,3.05,.98],.07,"#e3e7ef"),t.box(.2,.34,.03,"#ff2a2a",r*.8,1.98,2.17),t.add(new Q(.16,.16,.02,14),"#fff6cf",r*.66,1.96,-2.12,{rx:ie})}),ye(i,[-.72,3.05,.98],[.72,3.05,.98],.07,"#e3e7ef");for(let r of[-.54,-.18,.18,.54])i.add(new Q(.14,.14,.14,12),ge,r,3.12,-.12,{rx:ie}),t.add(new Q(.11,.11,.02,12),"#fff3b0",r,3.12,-.2,{rx:ie});i.box(1.9,.2,.16,"#c9ceda",0,1.66,-2.14).box(1.9,.2,.16,"#c9ceda",0,1.66,2.14).box(.9,.34,.04,n,0,1.98,2.2),i.box(1.1,.02,.9,n,0,2.34,-1.32,{rx:.1});for(let r of[-1.02,1.02])for(let s of[-1.35,1.35]){co(i,r,s,.94,.74,{rim:"#ffd23f",hub:n});for(let o=0;o<16;o++){let a=o*Math.PI/8;i.box(.78,.13,.13,"#23252f",r,.94+Math.cos(a)*.95,s+Math.sin(a)*.95,{rx:a})}}return{h:3.75,jet:[2.2,1.72]}},formula(i,t){let e="#e3172d",n="#fff",r="#12182c";ce(i,[[-1.95,.42],[-1.9,.82],[-.95,1.02],[-.35,.86],[.55,.78],[2.02,.42,1.4,.68],[2.05,.3],[.3,.24],[-1.9,.26]],.72,e,.08),ce(i,[[-1.7,.8],[-1,1.12],[-.42,1.5,-.6,1.42],[-.28,1.36],[-.3,.85]],.42,e,.06),i.box(.3,.2,.04,ge,0,1.36,.28),Kl(i,[[-.36,-.5],[.36,-.5],[.98,-.05,.9,-.4],[.96,.72],[.42,1.6],[-.42,1.6],[-.96,.72],[-.98,-.05,-.9,-.4]],.46,r,.3,.08),qe(o=>{i.box(.3,.26,.06,"#05070d",o*.72,.56,-.3),i.box(.5,.02,.9,n,o*.62,.78,.42),i.box(.06,.36,.62,e,o*1.12,.36,-1.98),i.box(.05,.82,.6,e,o*.86,1.12,2.02),ye(i,[o*.2,.62,-1.3],[o*1,.48,-1.38],.045,ge),ye(i,[o*.2,.5,-1.05],[o*1,.44,-1.36],.045,ge),ye(i,[o*.2,.62,1.3],[o*.95,.5,1.38],.05,ge)}),i.box(2.24,.05,.42,n,0,.24,-2.06).box(2.2,.05,.26,e,0,.36,-1.86,{rx:.18}),i.box(1.7,.06,.42,n,0,1.5,2.04,{rx:-.1}).box(1.7,.06,.26,e,0,1.34,2.2,{rx:-.3}).box(1.7,.05,.3,r,0,.78,2.12).box(.1,.72,.3,r,0,1.1,1.94),i.box(.44,.16,.7,"#0a0d16",0,.86,-.14),i.add(new $t(.22,16,12),"#ffd23f",0,1.04,.04),i.box(.32,.09,.12,"#111725",0,1.06,-.15);let s=new me(.34,.045,8,18,Math.PI);return i.add(s,r,0,1.18,.12,{rx:-ie}),ye(i,[0,1.18,-.22],[0,.86,-.5],.045,r),t.box(.16,.26,.03,"#ff2430",0,.56,2.24),jl(i,.2,n,.79,-1,.17),Qn(i,1.04,-1.38,1.4,.45,.42,{back:.5,wide:.54,rim:"#ffd23f"}),{h:2.2,jet:[2.2,.5]}},hover(i,t){let e="#f2f7ff",n="#17e0d0";ce(i,[[-1.95,.62],[-2.05,.9],[-.9,1.14,-1.6,1.12],[.6,1.06],[2.15,.62,1.6,.96],[1.6,.46],[-1.5,.46]],1.5,e,.16),Kl(i,[[-.5,-2],[.5,-2],[1.16,-.6,1.1,-1.6],[1.2,1.5],[.8,2,1.16,1.96],[-.8,2],[-1.2,1.5,-1.16,1.96],[-1.16,-.6],[-.5,-2,-1.1,-1.6]],.3,"#cfdcf0",.52,.1);let r=new $t(1,22,12,0,Math.PI*2,0,ie);return r.scale(.66,.62,1.18),i.add(r,"#123a52",0,1.02,.02),i.box(.1,.03,1.5,n,0,1.12,-1.3,{rx:-.2}),qe(s=>{ce(i,[[-2.1,.9],[-2.2,1.62],[-1.78,1.62],[-1.2,.95]],.1,e,.03,s*.86),t.box(.04,.5,.05,n,s*.86,1.28,2.19),t.box(.03,.07,2.6,n,s*1.2,.68,.3),t.box(.42,.07,.03,"#ff3b6b",s*.62,.76,2.1),t.box(.4,.07,.03,"#dffcff",s*.4,.72,-2.12,{ry:s*-.2});for(let o of[-1.12,1.2])i.add(new Q(.46,.38,.2,20),"#6e7c93",s*.72,.44,o),t.add(new me(.38,.07,8,24),n,s*.72,.33,o,{rx:ie}),t.add(new Q(.2,.2,.02,16),"#d8fffb",s*.72,.33,o)}),i.box(1.72,.06,.34,n,0,1.62,1.98),_r(i,t,0,.82,2.02,.24,"#6e7c93"),{h:2.35,y:.28,jet:[2.15,.8]}},rocket(i,t){let e="#f6f8fc",n="#e5262c",r="#1c2b6b",s=[[.02,-2.2],[.2,-2.02],[.4,-1.6],[.55,-1.1],[.64,-.4],[.66,.4],[.6,1.2],[.46,1.75]].map(c=>new bt(c[0],c[1])),o=(c,l,h)=>i.add(new oi(s.slice(c,l),26),h,0,1.02,0,{rx:ie});o(0,4,n),o(3,7,e),o(6,8,r),i.add(new Q(.663,.655,.2,26,1,!0),r,0,1.02,-.3,{rx:ie}),i.add(new Q(.655,.648,.12,26,1,!0),n,0,1.02,.78,{rx:ie});let a=new $t(1,18,12,0,Math.PI*2,0,ie);return a.scale(.36,.42,.66),i.add(a,"#123a52",0,1.5,-.5),qe(c=>{for(let f of[.1,.45])i.add(new Q(.17,.17,.08,16),"#c9ceda",c*.63,1.14,f,{rz:ie}),t.add(new Q(.12,.12,.1,16),"#8fe3ff",c*.63,1.14,f,{rz:ie});let l=new Cn;l.moveTo(0,0),l.lineTo(1.2,0),l.lineTo(1.55,.62),l.lineTo(.95,.62),l.closePath();let h=new Rn(l,{depth:.08,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:1});h.rotateY(-ie),h.translate(.04,0,0),h.rotateZ(c*-1.95),i.add(h,n,c*.5,.86,.62),i.box(.9,.12,.24,ge,c*.62,.52,-1.18).box(.9,.12,.24,ge,c*.62,.52,1.1)}),ce(i,[[-2.12,2.3],[-1.62,2.3],[-.5,1.58],[-1.7,1.42]],.1,n,.03),i.add(new Q(.62,.36,.56,22,1,!0),"#8b93a8",0,1.02,1.96,{rx:ie}),i.add(new Q(.6,.35,.55,22),"#22242e",0,1.02,1.95,{rx:ie}),t.add(new Q(.42,.42,.02,20),"#ff8a1f",0,1.02,2.24,{rx:ie}),t.add(new Q(.22,.22,.02,18),"#fff0a8",0,1.02,2.26,{rx:ie}),Qn(i,1.02,-1.18,1.1,.42,.3,{rim:"#fff",hub:n}),{h:2.75,jet:[2.2,1.02,1.25]}},super(i,t){let e="#ff5a00",n="#17121f";ce(i,[[-2.05,.36],[-2.16,.92],[-1.7,1.06],[-.7,1.04],[.62,.9],[2.12,.5],[2.18,.3]],1.96,e,.07),ce(i,[[-1.66,1],[-.52,1.4],[.02,1.4],[1.2,.84]],1.5,"#120f1c",.08),ce(i,[[-1.4,1.18],[-.6,1.47],[-.04,1.47],[.12,1.4],[-.6,1.38]],1.02,e,.03),qe(r=>{ce(i,[[-1.95,.5],[-1.9,1.16],[-1.2,1.2],[-.3,.86],[-.5,.5]],.3,e,.06,r*.92),i.box(.1,.34,.6,n,r*1.06,.78,.36,{ry:r*.16}),i.box(.12,.14,2.2,n,r*.98,.34,.05),ce(i,[[.5,.5],[.7,.94],[1.5,.86],[1.98,.5]],.32,e,.06,r*.86),t.box(.5,.05,.03,"#fff6cf",r*.66,.72,-2.02,{ry:r*-.12,rz:r*-.22}),t.box(.05,.2,.03,"#fff6cf",r*.9,.62,-1.98),t.box(.7,.05,.03,"#ff1e3c",r*.52,.92,2.26,{rz:r*.08}),t.box(.06,.24,.03,"#ff1e3c",r*.88,.86,2.24,{rz:r*-.4}),t.box(.32,.05,.03,"#ff1e3c",r*.7,.76,2.26,{rz:r*-.3}),i.box(.07,.46,.26,n,r*.56,1.36,1.92,{rx:-.3}),i.box(.05,.26,.5,n,r*1.04,1.66,2,{rx:-.08});for(let s of[.2,.44])i.box(.04,.26,.36,"#3b3444",r*s,.42,2.12)}),i.box(2.1,.06,.46,n,0,1.62,2,{rx:-.1}).box(2.1,.02,.16,e,0,1.66,1.86,{rx:-.1}).box(1.9,.3,.1,n,0,.5,2.18).box(1.6,.1,.4,n,0,.3,-2.1),i.box(.5,.16,.05,n,0,.56,-2.14);for(let r=0;r<4;r++)i.box(1.04-.12*r,.03,.12,n,0,1.38-.09*r,.92+.2*r,{rx:.4});return qe(r=>_r(i,t,r*.16,.64,2.12,.14)),Qn(i,.92,-1.34,1.3,.47,.36,{back:.5,wide:.42,rim:"#ffb12b",hub:"#fff"}),{h:2.45,jet:[2.2,.64]}},neon(i,t){let e="#10121f",n="#1c2036",r="#ff2bd6",s="#19e3ff";return ce(i,[[-2.1,.4],[-2.1,.9],[-1.4,1.12],[-.6,1],[.7,.92],[2.16,.5],[2.1,.34]],1.8,e,.05),ce(i,[[-1.5,1.06],[-.5,1.46],[.1,1.42],[1.1,.86]],1.26,"#070912",.05),qe(o=>{ce(i,[[-2,.42],[-2.06,1.02],[-1,1.12],[-.6,.72],[.6,.66],[.95,.96],[1.7,.84],[2.1,.42]],.34,n,.04,o*.88);let a=(c,l,h)=>{for(let f=1;f<c.length;f++)ye(t,[o*h,c[f-1][1],-c[f-1][0]],[o*h,c[f][1],-c[f][0]],.03,l)};a([[-2.06,1.05],[-1,1.16],[-.6,.75],[.6,.69],[.95,1],[1.7,.88],[2.12,.46]],s,1.07),a([[-1.5,1.1],[-.5,1.51],[.1,1.47],[1.12,.9]],r,.62),a([[-2,.3],[2,.3]],r,1),ye(t,[o*.3,.98,-.8],[o*.12,.62,-2.1],.026,s),t.add(new me(.36,.04,8,26),o>0?s:r,o*1.12,.47,-1.32,{ry:ie}),t.add(new me(.4,.045,8,26),o>0?s:r,o*1.14,.5,1.3,{ry:ie}),ce(i,[[-2.12,.95],[-2.3,1.62],[-1.9,1.6],[-1.3,1.05]],.07,e,.02,o*.74),ye(t,[o*.74,.98,2.14],[o*.74,1.62,2.3],.03,r)}),ye(t,[-.74,1.62,2.28],[.74,1.62,2.28],.035,r),ye(t,[-.84,.84,2.17],[.84,.84,2.17],.045,r),ye(t,[-.84,.62,2.17],[.84,.62,2.17],.025,s),ye(t,[-.8,.52,-2.16],[.8,.52,-2.16],.03,s),Qn(i,.92,-1.32,1.3,.47,.36,{back:.5,wide:.42,rim:"#2a2f4d",hub:"#111"}),{h:2.4,jet:[2.2,.7]}},galaxy(i,t){let e="#3b1a9e",n="#6a2be0";ce(i,[[-2,.42],[-2.12,.86],[-1.5,1.16,-2,1.16],[-.4,1.02],[.9,1,.2,.94],[2.1,.64,1.8,.98],[2.1,.38]],1.86,e,.14),qe(a=>{ce(i,[[-2.1,.6],[-2.2,1.3,-2.3,1],[-1,1.12,-1.5,1.3],[-.4,.7]],.32,n,.08,a*.9),ce(i,[[.4,.7],[1,1.04,.7,1.02],[1.8,.84,1.5,1.06],[2.02,.5]],.32,n,.08,a*.88),t.add(new $t(.15,12,8),"#fff6cf",a*.68,.78,-2.04),t.add(new me(.17,.045,8,18),"#ff5ad1",a*.62,.88,2.13),t.add(new $t(.08,8,6),"#ffd76a",a*.62,.88,2.13)}),i.add(new $t(.68,24,16),"#ff9d3c",0,1.38,.12);for(let[a,c,l]of[[1.66,.62,"#ffc46b"],[1.38,.69,"#ff7a4d"],[1.12,.64,"#ffc46b"]])i.add(new Q(c*.995,c*1.005,.1,26,1,!0),l,0,a,.12);i.add(new $t(.5,16,10),"#132a4d",0,1.44,-.2);let r=(a,c,l,h)=>{let f=new me(a,c,6,48);f.scale(1,1,.25),f.rotateX(ie-.26),f.rotateZ(.16),h.add(f,l,0,1.4,.12)};r(1.02,.1,"#ffe9b0",i),r(1.24,.07,"#8fe9ff",t);let s=5,o=()=>(s=s*16807%2147483647)/2147483647;for(let a=0;a<70;a++){let c=o()<.5?-1:1,l=-1.9+o()*3.9,h=.018+o()*.03,f=["#fff","#ffe9b0","#9ff0ff","#ffb3f0"][a%4];if(a%3)t.add(new $t(h,5,4),f,c*1.075,.55+o()*.45,l);else{let p=o()<.5?-1.9+o()*1:1.1+o()*.8;t.add(new $t(h,5,4),f,(o()-.5)*1.3,p<0?1+(p+.9)*.17:1.17,p)}}return i.box(1.8,.08,.42,n,0,1.62,2),qe(a=>i.box(.08,.5,.24,e,a*.6,1.36,1.92)),_r(i,t,0,.56,2.1,.2,"#8f7be0"),Qn(i,.92,-1.32,1.28,.47,.36,{rim:"#ffd76a",hub:"#ff5ad1"}),{h:2.7,jet:[2.2,.56]}},gold(i,t){let e="#ffc21a",n="#ffe48a",r="#8c1027";ce(i,[[-2.05,.38],[-2.2,.96],[-1.8,1.16,-2.14,1.16],[-.9,1.12],[.72,1.06],[2.12,.62,1.8,.98],[2.16,.36]],1.98,e,.1),ce(i,[[-1.62,1.08],[-.62,1.56,-1.1,1.54],[.02,1.54],[1.06,1.02,.6,1.44]],1.58,"#1b1420",.1),ce(i,[[-1,1.5],[-.6,1.66],[0,1.66],[.16,1.52]],1.36,e,.05),i.box(.42,.02,1.4,r,0,1.115,-1.36,{rx:-.17}).box(.42,.02,.7,r,0,1.2,1.7).box(.06,.025,1.4,n,-.24,1.12,-1.36,{rx:-.17}).box(.06,.025,1.4,n,.24,1.12,-1.36,{rx:-.17}),i.add(new Q(.4,.36,.2,20,1,!1),e,0,1.8,.34),i.add(new Q(.41,.41,.07,20),r,0,1.74,.34);for(let s=0;s<8;s++){let o=s*Math.PI/4;i.add(new Ue(.12,.36,6),e,Math.cos(o)*.34,2.04,.34+Math.sin(o)*.34),t.add(new $t(.055,8,6),["#ff3b5c","#fff","#4fd8ff"][s%3],Math.cos(o)*.34,2.26,.34+Math.sin(o)*.34)}qe(s=>{for(let o=0;o<4;o++)ce(i,[[-1.2,1+.1*o],[-2.2+.1*o,1.42+.2*o],[-1.95+.1*o,1.18+.2*o],[-1,.9+.1*o]],.07,o%2?n:e,.02,s*(.98-.03*o));t.box(.62,.1,.03,"#ff2430",s*.6,.98,2.3),t.add(new Q(.16,.16,.02,16),"#fff6cf",s*.7,.76,-2.18,{rx:ie}),i.add(new me(.18,.035,8,20),n,s*.7,.76,-2.17),i.box(.1,.12,2.3,n,s*.98,.36,0)}),i.box(.8,.26,.06,ge,0,.62,-2.2);for(let s=-3;s<4;s++)i.box(.04,.26,.08,n,s*.11,.62,-2.22);return i.box(1.8,.22,.12,ge,0,.46,2.2).box(.56,.18,.04,"#fff",0,.7,2.32),qe(s=>_r(i,t,s*.52,.46,2.24,.13,n)),Qn(i,.93,-1.34,1.3,.48,.36,{rim:n,hub:r}),{h:2.85,jet:[2.3,.46],metal:1}},cup(i,t,e){let[n,r,s]=th[(e||1)-1];ce(i,[[-2.12,.34],[-2.16,.78],[-.9,.86],[1.1,.76],[2.16,.44,1.8,.7],[2.2,.28]],1.2,n,.08),qe(a=>{ce(i,[[-2.14,.34],[-2.2,.9],[-1.3,1.1,-1.9,1.12],[-.55,.7,-.8,1],[.45,.62],[1.3,1,.8,.98],[2.1,.52,1.8,.96],[2.16,.3]],.56,n,.08,a*.8),i.box(.26,.06,.9,r,a*.8,1.12,1.5,{rx:-.1}),i.box(.26,.06,.6,r,a*.8,1.02,-1.12);for(let c=0;c<3;c++)t.box(.3,.05,.03,"#fff6cf",a*.8,.66+.09*c,-2.02+.06*c,{ry:a*-.15});t.box(.05,.4,.03,"#ff2430",a*1,.78,2.24),t.box(.4,.05,.03,"#ff2430",a*.8,.96,2.24),i.box(.05,.5,.7,r,a*1.04,1.44,1.98),t.box(.03,.05,1.7,s,a*1.09,.52,0)});let o=new $t(1,22,12,0,Math.PI*2,0,ie);return o.scale(.56,.72,1.15),i.add(o,"#101a2b",0,.78,-.1),i.box(.5,.05,.7,n,0,1.5,.12,{rx:-.05}),i.box(.16,.06,.72,r,0,1.52,.12,{rx:-.05}),ce(i,[[-2.2,.86],[-2.2,1.62],[-1.5,1.6],[-.4,1.42],[-.5,.9]],.09,r,.02),i.box(2.12,.06,.44,n,0,1.7,2,{rx:-.1}).box(2.12,.05,.2,r,0,1.6,2.2,{rx:-.4}).box(2.1,.06,.5,ge,0,.28,-2.02).box(1.9,.24,.1,ge,0,.46,2.2),jl(i,.32,"#fff",.8,-1.42,.1),jl(i,.25,n,.815,-1.42,.1),_r(i,t,0,.6,2.18,.17),Qn(i,.9,-1.34,1.34,.46,.34,{back:.5,wide:.4,rim:s,hub:r}),{h:2.6,jet:[2.3,.6]}}};for(let[i,t]of Object.entries({...jf,...ru}))pc["road_"+i]=t;var c_=Object.keys(pc);function mc(i,t){let e=new Ci,n=new Ci,r=/^cup(1[0-2]|[1-9])$/.exec(i||""),s=r?"cup":Object.hasOwn(pc,i||"")&&i!=="cup"?i:"classic",o=pc[s](e,n,r?+r[1]:t||Ql[0]);return{h:o.h,y:o.y||0,jet:o.jet||[2.15,.62],metal:o.metal||0,shine:o.shine||0,paint:e.geo(),glow:n.p.length?n.geo():null}}var au=[0],lo=[-.62,-.24,.24,.62],J1=["#ff5a12","#ffb020","#fff6c8"],xc={classic:{fire:J1,bits:"puff",cols:["#fff","#e6ebf5"],trail:"#ffb020",move:"nod"},road_classic50:{fire:["#c98a4b","#ffd9a0","#fff"],bits:"puff",cols:["#fff7e8","#f0d9b5","#fff"],up:2.4,trail:"#ffd9a0",move:"wobble"},road_city:{fire:["#ff2a3f","#ffb020","#fff"],bits:"ball",cols:["#ff3b3b","#ffc400","#2fd46a"],trail:"#ff4b5f",move:"hop"},road_sedan:{fire:["#1450ff","#38b6ff","#eaffff"],bits:"spark",cols:["#5cc8ff","#fff","#2f7bff"],trail:"#2f8bff",move:"drift"},road_fastback:{fire:["#00a896","#5cf2dc","#f0fffb"],bits:"ring",cols:["#5cf2dc","#b8fff2"],trail:"#19e0c8",move:"sway"},road_offroad:{fire:["#d9480f","#ff922b","#fff0c0"],bits:"blob",cols:["#7a4a22","#9a6231","#5b3516"],up:4,trail:"#c98a4b",move:"wheelie"},road_mpv:{fire:["#ff8a1f","#ffd23f","#fffbe0"],bits:"samosa",cols:["#e8a23c","#d98b27","#f5c56a"],up:4,trail:"#ffb347",move:"dance"},road_electric:{fire:["#00c97b","#4dffc3","#f0fff9"],bits:"leaf",cols:["#3ddc84","#8ef5b5","#1fae62"],trail:"#3dffb0",move:"float"},road_luxury:{fire:["#8fa3c7","#dfe9ff","#fff"],bits:"gem",cols:["#fff","#cfe0ff","#ffe9a8"],trail:"#dfe9ff",move:"bow"},road_suv:{fire:["#b3261e","#ff7a3d","#ffe9c0"],bits:"puff",cols:["#d9b98a","#c7a06b","#eed7b0"],trail:"#ff7a3d",move:"stomp",hit:"#ffd9a0"},road_gt:{fire:["#0a8f4f","#4dff9a","#f3fff0"],bits:"gem",cols:["#19d17a","#7dffb8","#0aa85c"],trail:"#2bff8f",move:"twirl"},road_coupe:{fire:["#7fb8ff","#d8ecff","#fff"],bits:"puff",cols:["#fff","#e3f1ff","#cfe6ff"],up:2.6,big:1.15,trail:"#cfe6ff",move:"cloud"},road_wedge:{fire:["#7a1fff","#d4ff1f","#fff"],bits:"bolt",cols:["#d4ff1f","#fff04d","#b46bff"],at:lo,big:.8,trail:"#d4ff1f",move:"tornado",hit:"#d4ff1f"},road_hyper:{fire:["#ff2d6f","#ff9a1f","#fff3b0"],bits:"spark",cols:["#ffd23f","#ff7a1f","#ff4f8b"],at:lo,big:.95,up:4.5,trail:"#ff6a3d",move:"roll",hit:"#ff9a1f"},road_chhotu:{fire:["#ff7a1f","#ffd9a0","#fff"],bits:"puff",cols:["#fff","#dfe4ee","#ffd0d0"],trail:"#ff5a5f",move:"hiccup"},road_taxi:{fire:["#d99a00","#ffd23f","#fffbe0"],bits:"coin",cols:["#ffc81e","#c9ced8","#ffe27a"],trail:"#ffc81e",move:"uturn"},road_dabba:{fire:["#1b9be0","#8fe0ff","#fff"],bits:"bubble",cols:["#bfefff","#ffd1f0","#d7ffd9"],trail:"#5cc8ff",move:"stretch"},road_nineties:{fire:["#e0559a","#ffb3d9","#fff"],bits:"note",cols:["#ff6ab0","#ffd23f","#7de0ff","#fff"],up:4,trail:"#ff8ac4",trail2:"#7de0ff",move:"rewind"},road_jugnu:{fire:["#b6d400","#f4ff6b","#fff"],bits:"ball",cols:["#f4ff3d","#d9ff5c","#fff9b0"],up:3.8,trail:"#e4ff3d",move:"zigzag"},road_banjara:{fire:["#ff6a3d","#ffc46b","#fff3d9"],bits:"kite",cols:["#ff4b5f","#ffd23f","#38b6ff","#5fd12a"],up:5,trail:"#ffa04d",move:"tilt"},road_garuda:{fire:["#c98200","#ffcf4d","#fff8dc"],bits:"leaf",cols:["#ffcf4d","#e8a33d","#fff0b8"],up:4.4,trail:"#ffcf4d",move:"swoop",hit:"#ffcf4d"},road_dhamaka:{fire:["#ff3b00","#ffb300","#fff"],bits:"spark",cols:["#ff3d3d","#ffe04d","#4dff88","#ff7af0"],up:5,big:1.25,trail:"#ff6a13",move:"burnout"},road_quark:{fire:["#6a4dff","#c3b5ff","#fff"],bits:"cube",cols:["#c3b5ff","#8f7bea","#fff"],up:4.2,trail:"#b7a6ff",move:"gyro"},road_nawab:{fire:["#c2557a","#ffc2d4","#fff"],bits:"petal",cols:["#ff8fb0","#ffc2d4","#e0557f"],up:3,trail:"#ffb3c9",move:"adaab"},road_agni:{fire:["#d40f16","#ff7a1f","#ffe98a"],bits:"ring",cols:["#ff5a1f","#ffb020","#ff2a2a"],at:lo,big:.95,trail:"#ff2a1f",trail2:"#ffb020",move:"corkscrew",hit:"#ff7a1f"},road_maharani:{fire:["#6b4bb8","#d9c6ff","#fff"],bits:"ball",cols:["#fff","#fdf3e0","#efe6ff"],up:3.8,trail:"#e0bd6a",trail2:"#d9c6ff",move:"waltz"},road_tiffin:{fire:["#ffb300","#ffe27a","#fff"],bits:"samosa",cols:["#e8a23c","#6fcf5c","#fff1c9"],up:4.4,trail:"#ffc414",move:"bell"},road_ladybird:{fire:["#d8232a","#ff9aa5","#fff"],bits:"heart",cols:["#ff3b5c","#ff8fa6","#ffd1da"],up:4,trail:"#ff4b5f",move:"flutter"},road_kisan:{fire:["#d99000","#ffe07a","#fff8dc"],bits:"straw",cols:["#ecc750","#d6a62c","#fff0a8"],up:4.6,trail:"#d9b13a",move:"tug"},road_colonel:{fire:["#ff7a1f","#ffd9b0","#fff"],bits:"puff",cols:["#ff9933","#fff","#4fae4a"],up:3.6,trail:"#ff9933",trail2:"#4fae4a",move:"salute"},road_origami:{fire:["#38b6c9","#d9fbff","#fff"],bits:"plane",cols:["#fff","#dfe6f2","#a8f0ff"],up:4.8,trail:"#a8f0ff",move:"fold"},road_teacup:{fire:["#0d8c66","#9affd6","#fff"],bits:"sugar",cols:["#fff","#fff7e6","#f0f4ff"],up:4.4,trail:"#8affc9",move:"saucer"},road_laddoo:{fire:["#ff8a00","#ffcf5c","#fff6dc"],bits:"blob",cols:["#ff9d2e","#ffb84d","#f58a1c"],up:5,trail:"#ffa93d",move:"tumble"},road_shehzada:{fire:["#8a1f5b","#ff7ac0","#ffe9a0"],bits:"star",cols:["#ffd97a","#fff","#ff9ad0"],trail:"#ffc46b",move:"swagger"},road_breeze:{fire:["#00a7a0","#8ffcf2","#fff"],bits:"drop",cols:["#8fefff","#e6fdff","#4fd8e8"],up:4.4,trail:"#5cf0e4",move:"surf"},road_monsoon:{fire:["#4a86b8","#c4e4ff","#fff"],bits:"drop",cols:["#a9d4ff","#6fb0ea","#fff"],up:5.2,trail:"#9fd0ff",move:"eight"},road_killa:{fire:["#a83200","#ff8a3d","#ffe0c0"],bits:"puff",cols:["#8d94a3","#c9ced8","#5b616e"],up:2.6,big:1.25,trail:"#ff7a3d",move:"quake",hit:"#ff8a3d"},road_weekend:{fire:["#ff5a5f","#ffc2a1","#fff"],bits:"card",cols:["#ffd9a0","#8fe0ff","#ffb0c0","#fff"],up:4.4,trail:"#ff9a8a",move:"wave"},hatch:{fire:["#ff8a00","#ffe04d","#fff"],bits:"corn",cols:["#fff8dc","#ffe9a0","#fff"],up:5,trail:"#ffe04d",move:"bounce"},muscle:{fire:["#1e6bff","#ffe04d","#fff"],bits:"bolt",cols:["#ffe04d","#fff","#7fb8ff"],big:1.15,trail:"#ffe04d",move:"wheelie"},monster:{fire:["#2fae1f","#b6ff3d","#f6ffd9"],bits:"puff",cols:["#9dff3d","#5fd12a","#d0ff8a"],big:1.3,trail:"#8aff2f",move:"stomp",hit:"#b6ff3d"},formula:{fire:["#e01e2b","#ffd23f","#fff"],bits:"spark",cols:["#ffd23f","#fff","#ff9a1f"],at:au,big:1.2,trail:"#ffd23f",move:"donut"},buggy:{fire:["#ff7a1f","#ffcf6b","#fff6dc"],bits:"blob",cols:["#f0c987","#e2b066","#ffe2ad"],up:4.5,trail:"#ffcf6b",move:"flip",hit:"#ffe2ad"},rickshaw:{fire:["#ff7a00","#ffc21f","#fff3c0"],bits:"petal",cols:["#ff9a1f","#ffc21f","#ff6a00"],up:4,trail:"#ffb01f",move:"tango"},hover:{fire:["#12b5cb","#7df9ff","#fff"],bits:"ring",cols:["#7df9ff","#b8fffb","#fff"],trail:"#5cf2ff",move:"fly"},rocket:{fire:["#ff3b1f","#ffb020","#fff"],bits:"puff",cols:["#fff","#ffd9b0","#e6ebf5"],at:au,big:1.7,trail:"#ff7a2f",move:"launch",hit:"#ffb020"},super:{fire:["#ff3d00","#ffd23f","#fff"],bits:"star",cols:["#ffd23f","#ff7a1f","#fff"],at:lo,big:.85,up:4,trail:"#ff9a1f",move:"spin"},neon:{fire:["#ff1fd0","#1fe5ff","#fff"],bits:"cube",cols:["#ff2fd6","#1fe5ff","#a34dff"],trail:"#ff2fd6",trail2:"#1fe5ff",move:"ghost"},galaxy:{fire:["#6a2cff","#ff6ad5","#fff"],bits:"star",cols:["#c9a7ff","#fff","#ff9ae6","#7de0ff"],up:3.6,trail:"#a96bff",trail2:"#ff6ad5",move:"orbit"},gold:{fire:["#d99000","#ffe066","#fff"],bits:"coin",cols:["#ffd23f","#ffb800","#ffe98a"],at:lo,big:.9,up:5.5,trail:"#ffd23f",move:"crown",hit:"#ffe066"}};for(let i=0;i<12;i++){let[t,e]=th[i];xc["cup"+(i+1)]={fire:[t,e,"#fff"],bits:"cube",cols:[t,e,"#ffd23f","#fff"],up:5,trail:t,trail2:e,move:"parade"}}var _c=i=>Object.hasOwn(xc,i||"")?xc[i]:xc.classic,It=Math.sin,Tt=Math.PI,He=i=>i*i*(3-2*i),_n=(i,t)=>4*t*i*(1-i),Re=(i,t=.2)=>He(Math.min(1,i/t,(1-i)/t)),ho={nod:{d:1,f(i,t){t.rx=-.07*It(i*Tt*4)*(1-i),t.pz=0}},wobble:{d:1.6,n:14,f(i,t){t.rz=.13*It(i*Tt*8)*(1-i),t.y=.05*Math.abs(It(i*Tt*8))}},hop:{d:1.3,n:20,f(i,t){let e=i*2%1;t.y=_n(e,i<.5?.95:.6),t.rx=(.5-e)*.24,t.sy=e<.1||e>.92?.9:1}},bounce:{d:1.6,n:26,f(i,t){let e=i*4%1;t.y=_n(e,1.15-i*.8),t.rz=(Math.floor(i*4)%2?1:-1)*.12*It(e*Tt),t.sy=e<.12||e>.9?.84:1}},drift:{d:1.7,n:40,f(i,t){t.ry=.72*It(i*Tt*2),t.x=-.75*It(i*Tt*2),t.rz=.05*It(i*Tt*2),t.pz=-1.2}},sway:{d:1.9,n:24,f(i,t){t.x=.95*It(i*Tt*2),t.ry=-.26*Math.cos(i*Tt*2)*Re(i),t.rz=-.09*It(i*Tt*2)}},wheelie:{d:1.9,n:26,f(i,t){t.rx=.62*Re(i,.28)+.03*It(i*40)*Re(i),t.pz=1.45,t.py=.4}},dance:{d:2,n:22,f(i,t){let e=i*6%1,n=Math.floor(i*6)%2?1:-1;t.rz=n*.2*It(e*Tt),t.y=.16*It(e*Tt),t.ry=n*.1*It(e*Tt)}},float:{d:2,n:22,ring:1,f(i,t){let e=Re(i,.35);t.y=1.25*e+.08*It(i*14)*e,t.rx=.07*It(i*Tt*2)*e}},bow:{d:1.8,n:18,f(i,t){t.rx=-.17*Re(i,.35),t.pz=-1.4,t.py=.3}},stomp:{d:1.7,n:20,hits:[.42,.98],f(i,t){if(i<.42){let e=i/.42;t.y=_n(e,1.5),t.rx=.32*It(e*Tt)}else if(i<.56)t.sy=.86+.14*(i-.42)/.14;else{let e=(i-.56)/.42;e<1?(t.y=_n(e,.95),t.rx=-.14*It(e*Tt)):t.sy=.9}}},twirl:{d:1.5,n:26,f(i,t){t.ry=Tt*2*He(i),t.y=_n(i,.75)}},cloud:{d:2,n:34,ring:1,f(i,t){t.y=_n(i,2.1),t.rx=.34*It(i*Tt*2),t.rz=.12*It(i*Tt*2)}},tornado:{d:1.9,n:44,ring:1,hits:[.98],f(i,t){t.ry=Tt*6*He(i),t.y=_n(i,1.7),t.rz=.14*It(i*Tt*4)}},roll:{d:1.4,n:40,hits:[.98],f(i,t){t.rz=Tt*2*He(i),t.y=_n(i,2),t.py=.65}},donut:{d:2,n:50,f(i,t){t.ry=Tt*4*He(i),t.x=.7*It(i*Tt*4)*(1-i),t.pz=-1.4}},flip:{d:1.4,n:26,hits:[.98],f(i,t){t.rx=-Tt*2*He(i),t.y=_n(i,2.5),t.py=.8}},tango:{d:2.1,n:34,f(i,t){let e=i<.5?1:-1,n=i*2%1;t.rz=e*.38*Re(n,.3),t.ry=e*.3*It(n*Tt),t.x=-e*.25*It(n*Tt),t.pz=0}},fly:{d:2.2,n:24,ring:1,f(i,t){let e=Re(i,.4);t.y=2.1*e,t.x=.9*It(i*Tt*2),t.rz=-.42*It(i*Tt*2),t.rx=.1*Math.cos(i*Tt*2)*e}},launch:{d:2.1,n:60,hits:[.98],f(i,t){let e=He(Math.min(1,i/.55))*He(Math.min(1,(1-i)/.4));t.y=3.6*e,t.rx=.5*It(Math.min(1,i/.6)*Tt)-.2*It(Math.max(0,(i-.6)/.4)*Tt),t.x=.05*It(i*90)*e}},spin:{d:1.6,n:44,ring:1,f(i,t){t.ry=Tt*2*He(i),t.y=_n(i,1.5),t.rz=.5*It(i*Tt)}},ghost:{d:1.7,n:44,ring:1,f(i,t){let e=It(i*Tt);t.x=(Math.floor(i*5)%2?.7:-.7)*e,t.hide=i>.12&&i<.88&&i*5%1<.4,t.sy=1-.12*e}},orbit:{d:2.4,n:40,ring:1,f(i,t){let e=Re(i,.3);t.y=1.3*e,t.ry=Tt*2*He(i),t.rz=.16*It(i*Tt*4)*e}},crown:{d:2.4,n:60,ring:1,hits:[.98],f(i,t){let e=Re(i,.3);t.y=1.6*e,t.ry=Tt*4*He(i),t.rx=.1*e}},hiccup:{d:1.7,n:16,f(i,t){let e=i*4%1,n=1-i*.6;t.rx=.17*It(e*Tt*2)*(1-e)*n,t.y=.2*It(e*Tt)*(e<.5?1:.3)*n,t.pz=1}},uturn:{d:1.9,n:34,f(i,t){let e=i<.5?He(Math.min(1,i/.4)):1+He(Math.max(0,(i-.6)/.4));t.ry=Tt*e,t.rz=.12*It(i*Tt*4)*Re(i),t.pz=-1}},stretch:{d:1.8,n:18,f(i,t){let e=i*2%1;t.sy=1+.42*It(e*Tt)-.16*Math.max(0,It(e*Tt*2-Tt))*(e>.5?1:0),t.rz=(i<.5?.07:-.07)*It(e*Tt)}},rewind:{d:2,n:30,ring:1,f(i,t){t.ry=i<.4?Tt*2*He(i/.4):i<.5?0:-Tt*4*He((i-.5)/.5),t.y=.45*Re(i)}},zigzag:{d:1.8,n:30,f(i,t){let e=i*Tt*6;t.x=1*It(e)*Re(i,.15),t.ry=-.4*Math.cos(e)*Re(i,.15),t.rz=-.12*It(e)*Re(i,.15),t.y=.3*Math.abs(Math.cos(e))*Re(i,.15)}},tilt:{d:2.2,n:22,f(i,t){let e=Re(i,.25);t.rz=.6*e+.04*It(i*30)*e,t.y=.52*e,t.x=.3*It(i*Tt*2)*e,t.pz=0}},swoop:{d:2.2,n:34,ring:1,hits:[.98],f(i,t){let e=i<.55?He(i/.55):1-((i-.55)/.45)**2;t.y=2.7*e,t.rx=i<.55?.35*It(i/.55*Tt):-.4*It((i-.55)/.45*Tt),t.rz=.3*It(i*Tt*2)}},burnout:{d:2.2,n:62,f(i,t){if(i<.55){let e=Re(i/.55,.2);t.x=.1*It(i*70)*e,t.ry=.16*It(i*24)*e,t.rx=-.05*e}else{let e=(i-.55)/.45;t.rx=.5*Re(e,.35),t.pz=1.35,t.py=.4}}},gyro:{d:2.3,n:36,ring:1,f(i,t){let e=He(i);t.y=_n(i,2.3),t.ry=Tt*2*e,t.rx=Tt*2*e,t.py=.7}},adaab:{d:2.1,n:20,ring:1,f(i,t){let e=Re(i,.35);t.rx=-.13*e,t.rz=.12*e,t.sy=1-.1*e,t.ry=.3*e,t.pz=-1.2,t.py=.25}},corkscrew:{d:1.8,n:56,ring:1,hits:[.98],f(i,t){t.rz=Tt*4*He(i),t.y=_n(i,2.4),t.x=.8*It(i*Tt*2),t.rx=.18*It(i*Tt*2),t.py=.6}},waltz:{d:2.6,n:30,ring:1,f(i,t){let e=He(i)*Tt*2,n=Re(i,.25);t.x=.75*It(e),t.y=.35*Math.abs(It(i*Tt*3))*n,t.ry=e,t.rz=.1*It(i*Tt*6)*n}},bell:{d:2,n:22,f(i,t){t.rz=.42*It(i*Tt*6)*(1-i),t.py=2.3,t.y=.25*Re(i)}},flutter:{d:2,n:26,ring:1,f(i,t){let e=Re(i,.3);t.y=1.35*e+.12*It(i*40)*e,t.rz=.1*It(i*34)*e,t.ry=.35*It(i*Tt*2)*e,t.x=.5*It(i*Tt*4)*e}},tug:{d:2.1,n:30,f(i,t){let e=i*3%1;t.rx=[.26,.38,.5][Math.min(2,Math.floor(i*3))]*It(e*Tt),t.pz=1.4,t.py=.4}},salute:{d:2,n:20,f(i,t){let e=Re(i,.18);t.rx=.85*e,t.pz=1.35,t.py=.4,t.ry=.12*It(Math.max(0,Math.min(1,(i-.35)/.3))*Tt*2)}},fold:{d:2.2,n:26,f(i,t){let e=i*4,n=Math.min(3,Math.floor(e)),r=e-n;t.ry=Tt/2*(n+He(Math.min(1,r/.55))),t.y=.6*It(Math.min(1,r/.55)*Tt),t.sy=r>.55&&r<.72?.9:1}},saucer:{d:2.2,n:28,ring:1,f(i,t){let e=Re(i,.25),n=i*Tt*6;t.ry=Tt*4*He(i),t.rz=.2*It(n)*e,t.rx=.2*Math.cos(n)*e,t.y=.5*e}},tumble:{d:1.9,n:34,hits:[.98],f(i,t){let e=i<.5?1:-1,n=i<.5?He(i*2):He(i*2-1);t.rz=-e*Tt*2*n,t.x=(i<.5?n:1-n)*1.1,t.y=.55+_n(i*2%1,.55)-.55*(1-Re(i,.12)),t.py=.75}},swagger:{d:2.4,n:20,f(i,t){let e=Re(i,.2);t.rz=.16*It(i*Tt*4)*e,t.rx=.09*It(i*Tt*8)*e,t.y=.24*Math.abs(It(i*Tt*4))*e,t.ry=.18*It(i*Tt*2)*e}},surf:{d:2.2,n:34,f(i,t){let e=Re(i,.25);t.y=(.75+.45*It(i*Tt*4))*e,t.rx=.22*Math.cos(i*Tt*4)*e,t.rz=-.3*It(i*Tt*2)*e,t.x=.85*It(i*Tt*2),t.ry=-.3*Math.cos(i*Tt*2)*e}},eight:{d:2.4,n:34,f(i,t){let e=i*Tt*2;t.x=1*It(e),t.ry=-.55*Math.cos(e)*Re(i)+Tt*2*He(i),t.rz=-.1*It(e)}},quake:{d:2,n:26,hits:[.62,.98],f(i,t){if(i<.4){let e=i/.4;t.x=.07*It(i*110)*e,t.rz=.04*It(i*95)*e}else i<.62?t.y=_n((i-.4)/.22,1.3):i<.7?t.sy=.84:t.y=_n((i-.7)/.28>1?1:(i-.7)/.28,.6)}},wave:{d:2.1,n:22,f(i,t){let e=Re(i,.2),n=i*Tt*4;t.y=(.45-.45*Math.cos(n))*e,t.rx=.26*It(n)*e}},parade:{d:2,n:44,f(i,t){t.y=_n(i*2%1,.9),t.ry=Tt*2*He(i),t.sy=i*2%1<.07?.9:1}}},gc=new Ke;function vr(i,t,e){let n={x:0,y:0,rx:0,ry:0,rz:0,py:.5,pz:0,sy:1,hide:!1};t&&ho[t].f(Math.min(1,e),n),i.rotation.set(n.rx,n.ry,n.rz),i.scale.set(1,n.sy,1),gc.position.set(0,-n.py,-n.pz).applyEuler(i.rotation),i.position.set(n.x+gc.position.x,n.y+n.py+gc.position.y,n.pz+gc.position.z),t||i.position.set(0,0,0),i.visible=!n.hide,i.userData.up=n.y}var yr=(i,t=.05)=>{let e=new Cn;i.forEach(([r,s],o)=>o?e.lineTo(r,s):e.moveTo(r,s));let n=new Rn(e,{depth:t,bevelEnabled:!1});return n.translate(0,0,-t/2),n},$1={puff:()=>new Bn(.3,1),blob:()=>new Bn(.17,0),ball:()=>new $t(.15,8,6),spark:()=>new en(.05,.05,.42),cube:()=>new en(.2,.2,.05),ring:()=>new me(.3,.045,6,16),coin:()=>new Q(.19,.19,.05,12),gem:()=>new Gs(.17,0),samosa:()=>new ks(.25,0),corn:()=>new Bn(.15,0),petal:()=>{let i=new $t(.17,7,5);return i.scale(1,.3,.65),i},leaf:()=>yr([[0,-.26],[.13,-.06],[.11,.1],[0,.28],[-.11,.1],[-.13,-.06]],.03),star:()=>yr([...Array(10)].map((i,t)=>{let e=t*Tt/5+Tt/2,n=t%2?.11:.26;return[Math.cos(e)*n,It(e)*n]})),bubble:()=>new $t(.2,10,8),sugar:()=>new en(.18,.18,.18),straw:()=>new en(.04,.04,.4),card:()=>new en(.34,.24,.02),drop:()=>{let i=new $t(.1,7,6);return i.scale(1,1.7,1),i},heart:()=>yr([[0,-.24],[.2,.02],[.21,.13],[.12,.21],[0,.12],[-.12,.21],[-.21,.13],[-.2,.02]]),kite:()=>yr([[0,-.34],[.19,.06],[0,.24],[-.19,.06]],.03),plane:()=>yr([[0,.32],[.2,-.22],[0,-.1],[-.2,-.22]],.03),note:()=>yr([[-.18,-.26],[-.02,-.28],[.02,-.16],[.02,.14],[.2,.06],[.2,.18],[-.04,.3],[-.05,-.12],[-.17,-.13]]),bolt:()=>yr([[.02,.34],[-.17,-.04],[-.02,-.04],[-.07,-.34],[.17,.07],[.02,.07],[.12,.34]])},K1=new Set(["puff","ring","bubble"]);function cu(i,t){let e={},n=new Ke,r=new te,s=80,o=(c,l)=>c+(l-c)*Math.random(),a=c=>e[c]??=(()=>{let l=new nr($1[c](),t,s);l.instanceMatrix.setUsage(Sl),l.frustumCulled=!1,l.count=0;for(let h=0;h<s;h++)l.setColorAt(h,r);return i.add(l),{m:l,list:[]}})();return{add(c,l,h,f,p,u){let g=a(c.bits),x=K1.has(c.bits);for(let m=0;m<l;m++){g.list.length>=s&&g.list.shift();let d=o(0,6.283),y=u?1.7:.5;g.list.push({x:h+(u?Math.cos(d)*y:o(-.6,.6)),y:f+o(0,.4),z:p+(u?It(d)*y*1.3-2:0),vx:u?Math.cos(d)*1.6:o(-1.5,1.5),vy:(c.up||3.2)*o(.55,1.1)*(x?.45:1),vz:o(1,5),s:o(.75,1.25),t:0,d:x?o(.7,1.1):o(.75,1.2),rx:o(0,6),ry:o(0,6),q:o(-7,7),c:c.cols[Math.floor(Math.random()*c.cols.length)],fl:x})}},step(c,l){for(let h in e){let{m:f,list:p}=e[h];for(let u=p.length-1;u>=0;u--)(p[u].t+=c)>=p[u].d&&p.splice(u,1);p.forEach((u,g)=>{u.x+=u.vx*c,u.z+=u.vz*c+l*.35,u.y+=u.vy*c,u.fl||(u.vy-=9*c),u.y<.12&&(u.y=.12,u.vy=Math.abs(u.vy)*.4);let x=u.t/u.d,m=u.s*(u.fl?(.5+x*1.7)*(x>.6?(1-x)/.4:1):x>.7?(1-x)/.3:1);n.position.set(u.x,u.y,u.z),h==="spark"?n.rotation.set(0,u.vx*.1,0):h==="ring"?n.rotation.set(0,0,0):n.rotation.set(u.rx+u.q*u.t,u.ry+u.q*u.t,0),n.scale.setScalar(Math.max(.001,m)),n.updateMatrix(),f.setMatrixAt(g,n.matrix),f.setColorAt(g,r.set(u.c))}),f.count=p.length,f.visible=!!p.length,f.instanceMatrix.needsUpdate=!0,f.instanceColor.needsUpdate=!0}},clear(){for(let c in e)e[c].list.length=0,e[c].m.count=0},warm(c){a(c.bits)}}}var yc=class extends Mi{constructor(){super();let t=new en;t.deleteAttribute("uv");let e=new Si({side:fn}),n=new Si,r=new Zs(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new pe(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new nr(t,n,6),a=new Ke;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new pe(t,os(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new pe(t,os(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new pe(t,os(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new pe(t,os(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let p=new pe(t,os(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let u=new pe(t,os(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function os(i){return new sr({color:0,emissive:16777215,emissiveIntensity:i})}window.Garage3D=(i,{calm:t=!1,photo:e=!1}={})=>{let n=new ns({canvas:i,alpha:!0,antialias:!0,preserveDrawingBuffer:e}),r=new Mi,s=new rn(30,1,.1,60);n.toneMapping=wa,n.toneMappingExposure=1;let o=new es(n);r.environment=o.fromScene(new yc,.04).texture,r.environmentIntensity=.55;let a=new Hi("#fff6e6",2.4);a.position.set(5,8,6),r.add(a);let c=new Hi("#8fb4ff",1.6);c.position.set(-6,4,-6),r.add(c);let l=new rr({vertexColors:!0,roughness:.45,metalness:.05,clearcoat:.7,clearcoatRoughness:.12}),h=new mn({vertexColors:!0,toneMapped:!1}),f=(at,gt)=>{let Et=document.createElement("canvas");Et.width=Et.height=128;let Wt=Et.getContext("2d"),Yt=Wt.createRadialGradient(64,64,6,64,64,64);return Yt.addColorStop(0,at),Yt.addColorStop(1,gt),Wt.fillStyle=Yt,Wt.fillRect(0,0,128,128),new mn({map:new wi(Et),transparent:!0,depthWrite:!1})},p=new $e,u=new $e,g=new $e;r.add(p),p.add(g);let x=null,m=new pe(new Ee(4.4,6.6),f("#000d","#0000"));m.rotation.x=-Math.PI/2,m.position.y=.012,p.add(m);let d=new mn({color:"#ffd23f",toneMapped:!1});if(!e){let at=new pe(new Q(3.3,3.42,.22,72),new Si({color:"#222c40",roughness:.42,metalness:.55}));at.position.y=-.11,u.add(at);let gt=new pe(new Ws(3.12,3.2,80),d);gt.rotation.x=-Math.PI/2,gt.position.y=.008,u.add(gt),r.add(u)}let y=null,b=0,_=-.72,A=0,T=0,P=0,D=!0,w=null,M=0,I=0,O=!0,G=0,K=new Map;function Y(){let at=i.clientWidth,gt=i.clientHeight;if(!at||!gt||at===M&&gt===I)return;M=at,I=gt,n.setPixelRatio(Math.min(devicePixelRatio||1,2)),n.setSize(at,gt,!1),s.aspect=at/gt;let Et=e?11.4:Math.max(12.2,3.75/Math.tan(s.fov*Math.PI/360)/Math.min(1,s.aspect));s.position.set(0,Et*(e?.32:.33),Et*.95),s.lookAt(0,e?.95:.75,0),s.updateProjectionMatrix()}function J(at){if(e)return;if(requestAnimationFrame(J),!D||document.hidden){P=0;return}let gt=P?Math.min(.05,(at-P)/1e3):.016;if(P=at,Y(),!!M){if(w||(_+=A*gt,A*=Math.exp(-gt*2.5),G+=gt,!t&&G>1.2&&(_+=gt*.42)),T=Math.max(0,T-gt*2.6),p.rotation.y=_,p.position.y=t?0:T*T*1.6,y&&(y.position.y=b+(b?Math.sin(at*.002)*.06:0)),x){x.t+=gt;let Et=x.t/ho[x.k].d;vr(g,Et<1?x.k:null,Et),Et>=1&&(x=null)}n.render(r,s)}}i.addEventListener("pointerdown",at=>{w={x:at.clientX,a:_},A=0,G=0,i.setPointerCapture(at.pointerId)}),i.addEventListener("pointermove",at=>{if(!w)return;let gt=w.a+(at.clientX-w.x)*.011;A=(gt-_)*40,_=gt});let ht=()=>{w&&(w=null,A=Math.max(-5,Math.min(5,A)),G=0)};i.addEventListener("pointerup",ht),i.addEventListener("pointercancel",ht);let k={on(at){D=at},act(at){t||(x={k:_c(at).move,t:0})},spin(at){_+=at,G=0},show(at,{colour:gt,ring:Et,locked:Wt}={}){let Yt=at+(gt||""),jt=K.get(Yt);if(!jt){let kt=mc(at,gt);jt=new $e;let it=kt.shine?new rr({vertexColors:!0,roughness:.34,metalness:.18*kt.shine,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.5}):kt.metal?new rr({vertexColors:!0,roughness:.28,metalness:.55,clearcoat:.6,clearcoatRoughness:.1}):l;jt.add(new pe(kt.paint,it)),kt.glow&&jt.add(new pe(kt.glow,h)),jt.lift=kt.y,kt.shine&&!e&&jt.scale.setScalar(1.18),K.set(Yt,jt)}y!==jt&&(x=null,vr(g,null),y&&g.remove(y),y=jt,g.add(jt),T=1,b=jt.lift,jt.position.y=b),Et&&d.color.set(Et)},shoot(at,gt,Et,Wt,Yt,jt){return M=0,i.style.width=Wt+"px",i.style.height=Yt+"px",s.fov=jt||s.fov,k.show(at,{colour:gt}),Y(),p.rotation.y=Et,p.position.y=0,n.render(r,s),i.toDataURL("image/png")}};return requestAnimationFrame(J),k};var po={value:new bt(0,-.0011)},Xi=i=>(i.onBeforeCompile=t=>{t.uniforms.uB=po,t.vertexShader=`uniform vec2 uB;
`+t.vertexShader.replace("#include <project_vertex>",`vec4 lp=vec4(transformed,1.);
#ifdef USE_INSTANCING
lp=instanceMatrix*lp;
#endif
vec4 wp=modelMatrix*lp;float dz=max(0.,-wp.z);wp.x+=uB.x*dz*dz;wp.y+=uB.y*dz*dz;vec4 mvPosition=viewMatrix*wp;gl_Position=projectionMatrix*mvPosition;`)},i),Mc=7,At=(i=0,t=1)=>(Mc=Mc*16807%2147483647,i+(t-i)*(Mc/2147483647)),qt=i=>i[Math.floor(At(0,i.length))],ti=48,lu=5;function j1(i,t){Mc=11+i*97;let e=new Ci,n=new Ci,r=(o,a,c,l,h,f)=>e.add(new Ee(o,a).rotateX(-Math.PI/2),c,l,h,f),s=8;for(let o=0;o<s;o++){let a=-ti/s*(o+.5),c=ti/s;r(200,c,t.ground[o%2],0,-.06,a),r(12.6,c,t.road,0,0,a);for(let l of[-1,1])r(.7,c/2,"#fff",l*6.5,.03,a-c/4),r(.7,c/2,t.kerb,l*6.5,.03,a+c/4),r(5,c,t.walk,l*9.4,.02,a);for(let l of[-3,0,3])r(.16,c*.5,"#ffffff",l,.02,a)}for(let o of[-1,1])for(let a=0;a<4;a++){let c=-ti/4*(a+.5);Q1[t.scene](e,n,o,c,a,t,i),(t.scene!=="beach"||o<0||a%2)&&(br[t.plant]||br.round)(e,o*9.6,c+ti/8,t),a%2&&(e.add(new Q(.09,.12,6,6),t.pole||"#40435a",o*7.6,3,c),e.box(1.8,.12,.2,t.pole||"#40435a",o*6.9,6,c),n.box(.9,.14,.34,"#fff3c4",o*6.3,5.9,c))}return[e.geo(),n.geo()]}var br={round(i,t,e,n){i.add(new Q(.16,.22,2,6),"#8a5a3c",t,1,e),i.add(new Bn(1.5,0),qt(n.tree),t,3,e),i.add(new Bn(1,0),qt(n.tree),t+.5,4.1,e+.2)},blossom(i,t,e,n){i.add(new Q(.16,.28,2.6,6),"#6d4a4a",t,1.3,e);for(let[r,s,o,a]of[[0,3.6,0,1.6],[1.1,3.1,.5,1.1],[-1.1,3.3,-.3,1.15],[.2,4.8,.1,1.05]])i.add(new Bn(a,0),qt(n.tree),t+r,s,e+o)},pine(i,t,e,n,r=1){i.add(new Q(.18*r,.24*r,1.4*r,6),"#6b4a35",t,.7*r,e),[[1.9,2.4,2.2],[1.5,2.1,3.6],[1,1.8,4.9]].forEach(([s,o,a])=>i.add(new Ue(s*r,o*r,7),qt(n.tree),t,a*r,e))},palm(i,t,e,n){for(let o=0;o<5;o++)i.add(new Q(.17,.21,1.2,6),o%2?"#a9794d":"#97693f",t+o*o*.045,.6+o*1.1,e);let r=t+.95,s=6;for(let o=0;o<7;o++){let a=o/7*Math.PI*2,c=new Ue(.5,2.9,4);c.scale(1,1,.25),c.rotateZ(-Math.PI/2-.42),c.translate(1.3,-.35,0),c.rotateY(a),i.add(c,qt(n.tree),r,s,e)}i.add(new $t(.24,6,5),"#7a4a24",r+.2,s-.3,e+.2).add(new $t(.24,6,5),"#7a4a24",r-.2,s-.35,e)},cypress(i,t,e,n){i.add(new Q(.14,.18,1,6),"#7a5138",t,.5,e),i.add(new Ue(.95,5.6,8),qt(n.tree),t,3.6,e)},cactus(i,t,e,n){let r=qt(n.tree);i.add(new Q(.42,.46,3.4,7),r,t,1.7,e),i.box(1.5,.4,.4,r,t,1.7,e).box(.4,1.2,.4,r,t+.75,2.3,e).box(.4,.9,.4,r,t-.75,2.1,e)},lolly(i,t,e,n){i.add(new Q(.12,.12,2.6,6),"#fff",t,1.3,e),i.add(new $t(1.35,10,8),qt(n.tree),t,3.5,e)}},as=(i,t,e,n,r,s,o,a=.34)=>{let l=Math.floor(s/2.4);for(let h=0;h<4;h++)for(let f=0;f<l;f++)if(At()>a){let p=1.7+f*2.2;i.add(new Ee(1.05,1.25).rotateY(-t*Math.PI/2),qt(o.win),e-t*(r/2+.04),p,n+(h-3/2)*r/4*.92),i.add(new Ee(1.05,1.25),qt(o.win),e+(h-3/2)*r/4*.92,p,n+r/2+.04)}},vc=(i,t,e,n,r,s,o,a)=>{let c=new Cn;c.moveTo(-t/2,0),c.lineTo(0,e),c.lineTo(t/2,0),c.lineTo(-t/2,0);let l=new Rn(c,{depth:n,bevelEnabled:!1});l.translate(0,0,-n/2),i.add(l,r,s,o,a)},fo=(i,t,e,n,r,s,o)=>{i.add(new $t(t,12,6,0,Math.PI*2,0,Math.PI/2),e,n,r,s),i.add(new Ue(t*.12,t*.7,6),o||"#ffd76a",n,r+t*1.25,s)},bc=(i,t,e,n,r,s)=>{let o=new $t(1,9,5,0,Math.PI*2,0,Math.PI/2);o.scale(t,e,t),i.add(o,n,r,-.1,s)},Q1={city(i,t,e,n,r,s){let o=At(7,10),a=At(8,24)*(s.tall||1),c=e*(18+At(0,3)),l=qt(s.house);if(i.box(o,a,o,l,c,a/2,n),i.box(o*.5,1.2,o*.5,s.roof,c,a+.6,n),as(t,e,c,n,o,a,s),At()>.25){let h=a+At(8,18);i.box(9,h,8,qt(s.house),e*(32+At(0,5)),h/2,n)}},glass(i,t,e,n,r,s){let o=At(7,9),a=At(16,34),c=e*(18.5+At(0,3)),l=qt(s.house);i.box(o,a,o,l,c,a/2,n),i.box(o*.7,3,o*.7,l,c,a+1.5,n).box(.25,5,.25,s.roof,c,a+5,n);for(let f=1.6;f<a-1;f+=2.1)t.add(new Ee(o*.86,1.25).rotateY(-e*Math.PI/2),qt(s.win),c-e*(o/2+.04),f,n),t.add(new Ee(o*.86,1.25),qt(s.win),c,f,n+o/2+.04);let h=a+At(4,16);i.box(9,h,8,qt(s.house),e*(33+At(0,4)),h/2,n)},garden(i,t,e,n,r,s){if(bc(i,At(10,15),At(5,9),qt(s.hill),e*(38+At(0,8)),n),(r+(e>0?1:0))%2){let o=e*18;i.box(8,3.4,8,"#fff",o,1.7,n),vc(i,8.6,2.6,8.4,s.roof,o,3.4,n);for(let a=-1;a<2;a++)t.add(new Ee(1.5,1.8).rotateY(-e*Math.PI/2),qt(s.win),o-e*4.04,1.8,n+a*2.4),t.add(new Ee(1.5,1.8),qt(s.win),o+a*2.4,1.8,n+4.04)}else for(let[o,a]of[[15,-2.5],[20,1],[26,-1],[16.5,3.5]])br.blossom(i,e*(o+At(0,1.5)),n+a,s);for(let o=0;o<3;o++)i.add(new Bn(.5,0),qt(s.flower),e*(12.6+At(0,1.4)),.4,n+At(-5,5))},school(i,t,e,n,r,s){let o=e*(18+At(0,2));if(r%2===(e>0?1:0)){let a=qt(s.house),c=At(11,17),l=1.7;i.add(new Q(l,l,c,6),a,o-e*2,c/2+1.4,n),i.add(new Q(l*1.03,l*1.03,1.1,6),"#dfe4ee",o-e*2,1.4,n),i.add(new Q(l,l*.94,1.2,6),"#ff8fa3",o-e*2,.5,n),i.add(new Ue(l,3,6),"#ffe2b8",o-e*2,c+2.9,n),i.add(new Ue(l*.36,1.08,6),"#2b2f3d",o-e*2,c+3.88,n)}else{let c=At(4.5,8),l=qt(s.house);i.box(8.4,c,8.4,l,o,c/2,n),vc(i,8.4+1,3.4,8.4+.6,s.roof,o,c,n),as(t,e,o,n,8.4,c,s,.1)}if(At()>.3){let a=At(8,15);i.box(9,a,8,qt(s.house),e*(33+At(0,4)),a/2,n),vc(i,10,3,8.6,s.roof,e*33.5,a,n)}},blocks(i,t,e,n,r,s){let o=e*(17+At(0,2)),a=()=>qt(s.house),c=At(4.6,6);i.box(c,c,c,a(),o,c/2,n,{ry:At(-.3,.3)});let l=Math.floor(At(0,4));if(l===0?i.add(new $t(2.1,12,9),a(),o,c+2,n):l===1?i.add(new Ue(2.6,3.8,4),a(),o,c+1.9,n,{ry:.78}):l===2?(i.box(3.6,3.6,3.6,a(),o,c+1.8,n,{ry:.5}),i.add(new Ue(1.9,2.8,12),a(),o,c+5,n)):i.add(new Q(1.9,1.9,3.8,12),a(),o,c+1.9,n),r%2){let h=At(4.6,5.4);i.add(new me(h*.8,1.15,8,18),a(),e*(31+At(0,4)),h,n,{ry:e*.7})}else{let h=At(9,18);i.add(new Q(3.2,3.2,h,14),a(),e*(31+At(0,4)),h/2,n),i.add(new $t(3.2,14,8),a(),e*32.5,h+1.6,n)}t.add(new Ee(c*.5,c*.5).rotateY(-e*Math.PI/2),"#fff",o-e*(c/2+.35),c/2,n)},court(i,t,e,n,r,s){let o=e*20.5;if((r+(e>0?1:0))%2===0){let c=s.house[0],l=8,h=10,f=6.2;i.box(l+2.4,.5,h+2.4,s.house[1],o,.25,n).box(l+1.4,.5,h+1.4,c,o,.75,n).box(l-2,f,h-2,s.house[2],o+e*.6,1+f/2,n);for(let x=0;x<5;x++)i.add(new Q(.42,.5,f,9),"#fffaf0",o-e*(l/2-.2),1+f/2,n+(x-2)*h/4.3);for(let x=1;x<4;x++)i.add(new Q(.42,.5,f,9),"#fffaf0",o+(x-2)*2.4,1+f/2,n+h/2-.2);i.box(l+.8,.9,h+.8,c,o,f+1.4,n);let p=new Ci,u=new Cn;u.moveTo(-(h+.8)/2,0),u.lineTo(0,2.6),u.lineTo((h+.8)/2,0),u.lineTo(-(h+.8)/2,0);let g=new Rn(u,{depth:l+.8,bevelEnabled:!1});g.translate(0,0,-(l+.8)/2),g.rotateY(Math.PI/2),i.add(g,s.roof,o,f+1.85,n)}else{let l=At(8,14),h=qt(s.house);i.box(8,l,8,h,o-e,l/2,n),i.box(8+.8,.7,8+.8,s.roof,o-e,l,n),as(t,e,o-e,n,8,l-1,s,.2),At()>.4&&fo(i,2.6,s.dome,o-e,l+.3,n)}let a=At(12,24);i.box(9,a,8,qt(s.house),e*(35+At(0,4)),a/2,n)},library(i,t,e,n,r,s){let o=e*19,a="#fff6e0",c=(r+(e>0?1:0))%4,l=(p,u,g,x,m,d)=>{i.box(g,x,m,d,p,x/2,u),i.box(g-.5,.3,m-.5,a,p+e*.3,x+.02,u);for(let y of[.14,.8])i.box(.12,x*.05,m+.04,"#ffd76a",p-e*g/2,x*y,u);t.add(new Ee(m*.5,x*.26).rotateY(-e*Math.PI/2),a,p-e*(g/2+.04),x*.5,u)};if(c===0){let p=n-4.6;for(;p<n+4;){let u=At(1.5,2.5);l(o,p+u/2,6.4,At(7,12.5),u-.12,qt(s.house)),p+=u}}else if(c===1){let p=0;for(let u=0;u<5;u++){let g=At(1.3,1.9),x=8.4-u*.7,m=qt(s.house),d=At(-.16,.16);i.box(x,.24,x+1.4,m,o,p+.12,n,{ry:d}).box(x,.24,x+1.4,m,o,p+g-.12,n,{ry:d}).box(x-.5,g-.4,x+.9,a,o,p+g/2,n,{ry:d}).box(x*.94,g,.4,m,o,p+g/2,n-(x+1)/2,{ry:d}),p+=g}i.add(new Q(1.1,1.4,.5,10),"#3c3558",o,p+.25,n),i.add(new Q(.14,.14,3,6),"#ffd76a",o,p+1.8,n),i.add(new Ue(1.9,1.7,12,1,!0),"#2fae7c",o,p+3.7,n),t.add(new $t(.8,10,8),"#fff3b8",o,p+3,n)}else if(c===2)for(let[p,u,g]of[[-1.8,-2.8,10],[.8,.2,13],[-1.2,3,8.5]]){let x=qt(s.house),m=o+e*p,d=.95;i.add(new Q(d,d,g,6),x,m,g/2,n+u),i.add(new Q(d*1.05,d*1.05,.7,6),"#dfe4ee",m,1.3,n+u),i.add(new Q(d,d*.92,1,6),"#ff8fa3",m,.5,n+u),i.add(new Ue(d,2.2,6),"#ffe2b8",m,g+1.1,n+u),i.add(new Ue(d*.36,.8,6),"#2b2f3d",m,g+1.82,n+u)}else{let p=qt(s.house),u=5,g=.95;i.box(1,8,10,p,o+e*1.6,4,n);for(let x of[-1,1]){i.box(.7,7.2,u,a,o,4,n+x*u*.49,{ry:-e*x*.2});for(let m=0;m<5;m++)t.box(.06,.2,u*(m===4?.4:.7),"#8d84b5",o-e*.42+e*.12*g,6.6-m*1.15,n+x*u*.49,{ry:-e*x*.2})}}let h=At(6,9),f=At(14,25);l(e*(34+At(0,5)),n+At(-1,1),8,f,h,qt(s.house))},lab(i,t,e,n,r,s,o){let a=e*18.5,c=(r+(e>0?2:0)+o)%4,l="#e6fbff",h=qt(s.house),f=qt(s.house),p=(x,m,d,y,b,_=i)=>_.add(new $t(x,12,9),m,d,y,b);if(c===0){i.add(new Q(3.05,4.7,4,18),h,a,2,n),i.add(new Q(1.25,3.05,4.4,18),l,a,6.2,n),i.add(new Q(1.25,1.25,3,14),l,a,9.9,n),i.add(new me(1.35,.28,6,16).rotateX(Math.PI/2),"#fff",a,11.4,n);for(let x=0;x<3;x++)i.box(.12,.16,1.5,"#fff",a-e*(4.35-x*.42),1.3+x,n+.4);for(let[x,m,d,y]of[[0,.2,12.6,.8],[.7,-.6,14.2,.6],[-.5,.5,15.6,.95]])p(y,h,a+x,d,n+m,t)}else if(c===1){for(let x of[1.2,5.2])i.box(3.4,.5,11,"#c98d52",a,x,n);for(let x of[-5.3,5.3])i.box(3.4,6.2,.5,"#b57a42",a,3.1,n+x);for(let x=0;x<4;x++){let m=At(3,6.4),d=s.house[(x+r)%s.house.length],y=n+(x-1.5)*2.5;i.add(new Q(.92,.92,m,12),d,a,1.6+m/2,y),i.add(new Q(.92,.92,8.6-m,12),l,a,1.6+m+(8.6-m)/2,y),i.add(new me(.95,.2,6,14).rotateX(Math.PI/2),"#fff",a,10.3,y)}}else if(c===2){i.add(new Q(2.6,3.2,1.2,14),"#fff",a,.6,n),i.add(new Q(.3,.4,4,8),"#cfd9e6",a,3,n);let x=9;for(let[m,d,y,b]of[[.7,0,.3,0],[-.6,.5,.3,1],[0,-.7,-.4,0],[.1,.5,-.7,1],[-.3,-.2,.9,0]])p(1.05,b?"#fff":"#ff5a5f",a+m,x+d,n+y);for(let m=0;m<3;m++){let d=m*Math.PI/3,y=new me(4.6,.17,6,40);y.scale(1,.36,1),y.rotateZ(d),y.rotateY(-e*1.15),i.add(y,h,a,x,n);let b=new $t(.6,10,8);b.translate(4.6,0,0),b.rotateZ(d),b.rotateY(-e*1.15),t.add(b,"#ffe14d",a,x,n)}}else if(o%2){i.add(new Q(3.4,3.8,1,16),"#8b98ab",a,.5,n),i.add(new Q(1.7,1.9,9,16),"#fff",a,6.8,n),i.add(new Ue(1.7,3.6,16),"#ff5a5f",a,13.1,n),i.add(new Q(1.74,1.74,1,16),"#ff5a5f",a,8.8,n),i.add(new Q(1.1,1.5,1.4,12),"#4a5568",a,1.7,n);for(let x=0;x<4;x++){let m=x*Math.PI/2+.78;i.box(2.2,3,.3,"#ff5a5f",a+Math.cos(m)*2.3,3.4,n+Math.sin(m)*2.3,{ry:-m})}p(.75,"#8fe9ff",a-e*1.35,7.2,n,t)}else for(let x=0;x<15;x++){let m=x*.5,d=.8+x*.95,y=Math.cos(m)*2.3,b=Math.sin(m)*2.3;i.box(4.4,.24,.24,"#fff",a,d,n,{ry:-m}),p(.72,h,a+y,d,n+b),p(.72,f,a-y,d,n-b)}let u=e*(34+At(0,4)),g=At(9,18);if(r%2)i.add(new Q(4.6,4.8,g,16),"#f4fbff",u,g/2,n),i.add(new $t(5,16,8,0,Math.PI*2,0,Math.PI/2),f,u,g,n),i.box(3.2,3.4,1.5,"#223a55",u-e*3.2,g+2.6,n+1);else{i.box(9,g,8.4,"#f4fbff",u,g/2,n).box(9.6,.7,9,h,u,g,n);for(let x=2.4;x<g-1;x+=3)t.add(new Ee(7,1.3).rotateY(-e*Math.PI/2),qt(s.win),u-e*4.55,x,n),t.add(new Ee(7.4,1.3),qt(s.win),u,x,n+4.25)}},stadium(i,t,e,n,r,s,o){let a=e*18.5,c=(r+(e>0?3:0)+o*2)%6,l="#f4f7fb",h=(m,d,y,b,_,A,T,P)=>i.add(new Q(m,d,y,12),b,_,A,T,P),f=(m,d,y,b,_)=>i.add(new $t(m,18,12),d,y,b,_),p=(m,d,y)=>{h(m,m+.35,d,y,a,d/2,n),h(m+.12,m+.12,.3,"#fff",a,d,n)},u=(m,d,y,b,_,A)=>{let T=new $t(m*1.012,10,3,0,Math.PI*2,0,b);T.rotateZ(-d),T.rotateY(y),i.add(T,_,a,A,n)};if(c===0){p(2.5,1.5,s.kerb);let m=3.7,d=5;f(m,"#fff",a,d,n),u(m,0,0,.36,"#1b1d27",d),u(m,Math.PI,0,.36,"#1b1d27",d);for(let y=0;y<5;y++)u(m,1.107,y*1.2566+.3,.36,"#1b1d27",d),u(m,2.034,y*1.2566+.93,.36,"#1b1d27",d)}else if(c===1){let m=a-e*.6;i.box(5,.5,9.4,"#d9b877",m,.25,n);for(let d of[-1.7,0,1.7])h(.42,.42,9,"#f3c877",m,4.9,n+d),i.add(new $t(.42,10,6),"#f3c877",m,9.4,n+d);for(let d of[-.86,.86])i.box(.5,.42,1.5,"#d8432f",m,9.75,n+d);i.box(.7,6.4,1.9,"#e9bd7a",m-e*1.5,3.9,n+3.1,{rx:.2}),h(.3,.3,3.2,"#2456c9",m-e*1.5,8.55,n+4.05,{rx:.2}),f(1.15,"#c91f2d",m-e*1.9,1.4,n-2.7),i.add(new me(1.16,.1,5,20).rotateY(Math.PI/2),"#fff",m-e*1.9,1.4,n-2.7)}else if(c===2){let y=a-e*2.4,b=e*3.4;for(let _ of[-1,1])h(.24,.24,5.2,"#fff",y,5.2/2,n+_*9.4/2),h(.13,.13,5.2,l,y+b,5.2/2,n+_*9.4/2),i.box(3.4,.2,.2,l,y+b/2,5.2,n+_*9.4/2);i.box(.46,.46,9.4+.4,"#fff",y,5.2,n).box(.2,.2,9.4,l,y+b,5.2,n);for(let _=1;_<10;_++)i.box(.07,5.2,.07,l,y+b,5.2/2,n-9.4/2+_*9.4/10);for(let _=1;_<6;_++)i.box(.07,.07,9.4,l,y+b,_*5.2/6,n);f(1,"#fff",y-e*.8,1,n+1.6),i.box(10,.05,13,"#4fbf4c",a,.02,n)}else if(c===3){p(2.4,2.2,"#2c3350");let m=2.3;h(1.5,1.9,.8,"#ffe169",a,m+.4,n),h(.4,.8,2,"#ffd040",a,m+1.8,n);let d=new $t(2.6,18,9,0,Math.PI*2,Math.PI/2,Math.PI/2);d.scale(1,1.35,1),i.add(d,"#ffe169",a,m+6.1,n),h(2.7,2.6,1.3,"#ffe169",a,m+6.7,n),h(2.4,2.4,.1,"#d99a10",a,m+7.38,n);for(let y of[-1,1])i.add(new me(1.25,.28,7,16).rotateY(Math.PI/2),"#ffd040",a,m+5.5,n+y*3);t.box(.1,.9,.9,"#fff",a-e*2.75,m+6.6,n,{rx:.78})}else if(c===4){let m=a+e*.6;h(.42,.5,10,"#2c3350",m+e*1.6,5,n),i.box(2.2,.5,.5,"#2c3350",m+e*.6,9,n).box(.35,4.6,7,"#fff",m-e*.5,9.6,n).box(.1,.22,3,"#ff5a2b",m-e*.72,10.2,n).box(.1,.22,3,"#ff5a2b",m-e*.72,8.2,n);for(let b of[-1.4,1.4])i.box(.1,2.2,.22,"#ff5a2b",m-e*.72,9.2,n+b);let d=m-e*2.3;i.add(new me(1.5,.16,7,20).rotateX(Math.PI/2),"#ff5a2b",d,8,n);for(let b=0;b<9;b++){let _=b/9*Math.PI*2;i.box(.09,2.1,.09,"#fff",d+Math.cos(_)*1.25,6.95,n+Math.sin(_)*1.25,{rz:Math.cos(_)*-.2,rx:Math.sin(_)*.2})}let y=2;f(y,"#f07a24",m-e*2.4,y,n+2.9);for(let b of[{},{ry:Math.PI/2},{rx:Math.PI/2}])i.add(new me(y+.01,.07,5,26),"#33231c",m-e*2.4,y,n+2.9,b)}else if(o%2){p(2.2,1.3,"#7a3ff2"),i.add(new $t(1.5,16,8),"#fff",a,2.8,n),h(1.54,1.54,.5,"#e63946",a,3.3,n),i.add(new Q(3.2,1.35,5.6,14,1,!0),"#fff",a,6.3,n),i.add(new Q(3.1,1.25,5.6,14,1,!0).scale(-1,1,1),"#dfe9f2",a,6.3,n);for(let m=0;m<14;m++){let d=m/14*Math.PI*2,y=new Ue(.72,1.5,4);y.scale(1,1,.2),y.translate(0,.7,3.15),y.rotateY(d),i.add(y,"#fff",a,9.1,n)}for(let[m,d]of[[1.98,5],[2.55,6.7]])i.add(new me(m,.12,5,22).rotateX(Math.PI/2),"#58c1ff",a,d,n)}else{let d=new me(3,.34,8,28);d.scale(1,1.22,1),d.rotateY(Math.PI/2),i.add(d,"#e6336b",a,8.6,n);for(let y=-3;y<4;y++)i.box(.07,6.6*Math.sqrt(1-(y/4)**2),.07,"#fff",a,8.6,n+y*.74).box(.07,.07,5.6*Math.sqrt(1-(y/4)**2),"#fff",a,8.6+y*.92,n);h(.42,.42,4.8,"#2c3350",a,2.6,n),f(1.6,"#d8f23c",a-e*2.6,1.6,n+2.6),i.add(new me(1.6,.09,5,24),"#fff",a-e*2.6,1.6,n+2.6,{ry:.9,rx:.5})}let g=ti/4,x=e*29;i.box(.5,2,g,s.board[(r+o)%s.board.length],x-e*1.4,1,n);for(let m=0;m<4;m++)i.box(1,.34,1.9,"#fff",x-e*1.68,1.1,n+(m-1.5)*2.9);for(let m=0;m<7;m++){let d=m>3?2.6:0,y=2.2+m*1.35+d,b=x+e*m*1.7;i.box(1.8,y,g,m%2?"#dfe6ee":"#cfd8e3",b,y/2,n);for(let _=0;_<9;_++)if(At()>.12){let A=n+(_-4)*g/9+At(-.2,.2);i.box(.75,1,.9,qt(s.crowd),b-e*.2,y+.5,A),i.box(.5,.5,.5,qt(["#f0c39a","#c98d62","#8f5a3b"]),b-e*.2,y+1.25,A)}}if(i.box(.6,2.6,g,s.kerb,x+e*5.9,8.2,n),i.box(13,.6,g,"#fff",x+e*8.6,18.4,n,{rz:e*.1}),i.box(1,18,1,l,x+e*13.6,9,n+g/2),r===(e>0?1:3)){let m=e*26.6;h(.35,.6,25,"#8b98ab",m,12.5,n+5.4),i.box(1,5,7,"#59677c",m,26,n+5.4);for(let d=0;d<4;d++)for(let y=0;y<3;y++)t.add(new $t(.62,8,6),"#fffbe0",m-e*.5,24.4+y*1.6,n+5.4+(d-1.5)*1.65);for(let d=0;d<4;d++)for(let y=0;y<3;y++)t.add(new $t(.6,8,6),"#fffbe0",m-e*.2+(d>1?.3:-.3),24.4+y*1.6,n+9)}},avenue(i,t,e,n,r,s){let o=e*21,a=s.house[0];if(r===0&&e<0||r===2&&e>0){for(let c of[-3.4,3.4])i.box(4.6,11,3,a,o,5.5,n+c);i.box(4.6,3.4,9.8,a,o,12.6,n).box(5.4,.7,10.6,s.house[1],o,14.5,n).box(3.6,1.4,6.4,a,o,15.5,n).box(4.8,.5,10,s.house[1],o,10.9,n),i.add(new Q(1.7,1.7,.4,10),s.house[1],o,16.3,n)}else if(r===2){i.box(9,5.4,12,a,o+e,2.7,n).box(9.8,.7,12.8,s.house[1],o+e,5.6,n).box(5,2.2,5,a,o+e,7,n),fo(i,2.9,s.dome,o+e,8,n);for(let c=0;c<6;c++)i.add(new Q(.34,.4,5,8),"#fffaf0",o+e-e*5,2.5,n+(c-2.5)*2);as(t,e,o+e,n,9,5,s,.1)}else for(let[c,l]of[[15,-3],[19,2],[24,-1],[27,4]])br.round(i,e*(c+At(0,2)),n+l,s);bc(i,At(12,16),At(6,10),qt(s.hill),e*(42+At(0,6)),n),i.box(1.1,.9,8,qt(s.tree),e*12.6,.45,n)},mountain(i,t,e,n,r,s){for(let[o,a,c]of[[14.5,-3,1.05],[18,2,1.35],[23,-1,1.6],[15.5,4.5,.9]])br.pine(i,e*(o+At(0,1.5)),n+a,s,c);if(r%2){let o=At(24,36),a=o*.62,c=e*(46+At(0,8));i.add(new Ue(a,o,6),qt(s.hill),c,o/2-.5,n,{ry:At(0,1)}),i.add(new Ue(a*.36,o*.36,6),"#fff",c,o*.82-.4,n,{ry:.5})}if(r===1&&e>0||r===3&&e<0){let o=e*20;i.box(6,3.4,6,"#b9794d",o,1.7,n),vc(i,8,3.8,7,s.roof,o,3.2,n),as(t,e,o,n,6,3.4,s,0)}i.add(new Bn(At(.6,1.1),0),"#9fb3b5",e*(12.8+At(0,1)),.4,n+At(-4,4))},beach(i,t,e,n,r,s){if(e>0){if(i.add(new Ee(130,ti/4+.02).rotateX(-Math.PI/2),s.sea[r%2],82,.05,n),i.add(new Ee(1.5,ti/4+.02).rotateX(-Math.PI/2),"#fff",16.8+r%2*.7,.08,n),r%2){let a=qt(s.house);i.add(new Q(.08,.08,2.8,5),"#fff",14,1.4,n),i.add(new Ue(1.8,.9,8),a,14,3,n),i.box(.9,.18,2.2,"#fff",14+.4,.35,n+2)}if(r===1||r===2){let o=At(28,48),a=.5;i.box(1.6,.9,4.6,"#fff",o,a,n).box(1.7,.3,4.7,qt(s.house),o,a+.4,n).box(.14,6,.14,"#7a5138",o,3.6,n);let c=new Cn;c.moveTo(0,0),c.lineTo(0,5),c.lineTo(2.6,0),c.lineTo(0,0);let l=new Rn(c,{depth:.08,bevelEnabled:!1});i.add(l,"#fff",o+.12,1.4,n);let h=new Rn(c,{depth:.08,bevelEnabled:!1});h.scale(-.6,.8,1),i.add(h,qt(s.house),o-.12,1.4,n)}r===3&&bc(i,At(8,12),At(5,8),qt(s.hill),76,n)}else{if(r%2===0){let a=qt(s.house);i.box(7,3.8,6.4,a,-19,1.9,n);let c=new Ue(6.4,3.6,4);c.rotateY(Math.PI/4),i.add(c,s.roof,-19,5.5,n),as(t,e,-19,n,6.4,4,s,0)}else br.palm(i,-15,n-2,s),br.palm(i,-20,n+2,s);bc(i,At(12,17),At(9,16),qt(s.hill),-(42+At(0,8)),n)}},fort(i,t,e,n,r,s){let o=s.house[0],a=s.house[1];if((r+(e>0?1:0))%2===0){let f=e*19;i.box(4,7,12.2,o,f,3.5,n);for(let p=0;p<6;p++)i.box(1,1.1,1.1,a,f-e*1.5,7.5,n+(p-2.5)*2);for(let p of[-6]){i.add(new Q(2.6,3,10,10),a,f-e*.6,5,n+p),i.add(new Q(3,3,.8,10),o,f-e*.6,10.2,n+p);for(let u=0;u<4;u++){let g=u*Math.PI/2+.78;i.box(.3,1.8,.3,"#fff3dc",f-e*.6+Math.cos(g)*1.7,11.4,n+p+Math.sin(g)*1.7)}fo(i,2.3,s.dome,f-e*.6,12.2,n+p)}for(let p=0;p<3;p++)t.add(new Ee(1.1,2.2).rotateY(-e*Math.PI/2),qt(s.win),f-e*2.05,3,n+(p-.6)*3)}else{let f=e*20,p=5;i.box(7,p,7,"#fff0dc",f,p/2,n).box(7.8,.6,7.8,a,f,p,n),fo(i,2.9,s.dome,f,p+.3,n);for(let u of[-1,1])for(let g of[-1,1])i.add(new Q(.4,.45,7.6,8),"#fff0dc",f+u*4.2,3.8,n+g*4.2),fo(i,.62,s.dome,f+u*4.2,7.6,n+g*4.2);t.add(new Ee(2.2,3.2).rotateY(-e*Math.PI/2),s.win[0],f-e*3.55,1.6,n),t.add(new Ee(2.2,3.2),s.win[0],f,1.6,n+3.55)}let c=At(12,18),l=At(8,17),h=e*(46+At(0,8));i.add(new Q(c*.55,c*.8,l,7),qt(s.hill),h,l/2,n).add(new Q(c*.57,c*.57,1.4,7),a,h,l*.86,n)},market(i,t,e,n,r,s,o){let a=e*18.5,c=(r+(e>0?1:0))%2,l="#c98a1b";if(c){let u=At(7,8.6),g=At(13,24),x=qt(s.house);i.box(u,g,u,x,a,g/2,n).box(u+.7,.8,u+.7,s.roof,a,g,n).box(u*.55,2,u*.55,x,a,g+1.2,n),i.add(new Ue(u*.3,3.2,4),s.roof,a,g+3.7,n,{ry:.78});for(let m=5.4;m<g-1;m+=2.3)for(let d=-1;d<2;d++)t.add(new Ee(1.5,1.3).rotateY(-e*Math.PI/2),qt(s.win),a-e*(u/2+.04),m,n+d*2.2),t.add(new Ee(1.5,1.3),qt(s.win),a+d*2.2,m,n+u/2+.04);i.box(.5,2.3,u+.5,"#0d1f2a",a-e*(u/2+.2),2.9,n);for(let m=0;m<7;m++){let d=At()>.35;t.add(new Ee(.5,At(.5,1.5)).rotateY(-e*Math.PI/2),d?"#3cf08a":"#ff5a52",a-e*(u/2+.48),2.9+At(-.25,.25),n+(m-3)*u/7.6)}}else if(r===(e>0?1:2)&&o!==1){let u=e*16.4,g=1.7,x=(m,d,y,b,_,A,T=0)=>i.box(y,d,m,l,u-e*A,g+_,n+b,{rz:e*T});i.box(8.4,1.5,5.4,"#f3ead6",u,.75,n).box(8.9,.4,5.9,"#8a3f2a",u,1.5,n),x(2.1,2.1,4.4,0,2.5,0),x(2.5,2.3,1.9,0,2.9,1.5);for(let m of[-.75,.75])for(let d of[-1.6,1.8])x(.6,1.7,.7,m,.8,d);x(1.3,1.35,1.5,0,3.1,3,.35),x(.9,.7,.6,0,2.6,3.8);for(let m of[-1,1])i.add(new Ue(.3,1.9,6),"#fff6dd",u-e*3,g+4.5,n+m*1.05,{rx:m*.5}),i.box(.1,.26,.26,"#15151c",u-e*3.8,g+3.35,n+m*.42);x(.22,1.9,.22,0,3,-2.5,-.6)}else{for(let u=0;u<4;u++){let g=At(3,5),x=1.4+u*1.7,m=n+4-u*2.7,d=u===1?"#ff5a52":"#22c878";i.box(1.7,g,1.7,d,a+e*.4,x+g/2,m).box(.26,g+3.4,.26,"#fff",a+e*.4,x+g/2,m)}for(let[u,g,x]of[[-3.6,-1.5,3],[-3.4,1.2,5],[-2,3.6,2]])for(let m=0;m<x;m++)i.add(new Q(1,1,.42,14),m%2?"#ffd23f":"#f2b01e",a+e*u,.24+m*.44,n+g)}let h=At(20,38),f=At(8,10),p=e*(33+At(0,5));i.box(f,h,8,qt(s.house),p,h/2,n).box(f*.6,3,5,qt(s.house),p,h+1.5,n);for(let u=6;u<h-1;u+=4)t.add(new Ee(f*.8,.8),qt(s.win),p,u,n+4.05)}},hu=["#fff0b0","#ffe27a","#d9ccff"],uo=["#eaf7ff","#c4e6ff","#fff"],fu={jee:{scene:"city",sky:["#5b34d6","#b05cf0","#ffb3d9"],fog:"#e59be6",ground:["#7a5bd8","#7354d0"],road:"#4a4468",kerb:"#ff4f8b",walk:"#c9b8f7",house:["#8d6bf0","#6f8df5","#b678ee","#ff8fb8","#5fa7f7"],roof:"#4b379e",win:hu,tree:["#35c98f","#2bb37d","#5ddba6"]},home:{scene:"city",sky:["#1a90f5","#74c8ff","#e4f7ff"],fog:"#d3effc",ground:["#7ed15c","#74c853"],road:"#50556a",kerb:"#ff4b3e",walk:"#f3ead9",house:["#ff9d5c","#ffd05c","#6fb7ff","#ff8f8f","#9d8cff"],roof:"#fff4e2",win:uo,tree:["#36b35a","#2b9f4e","#57c974"]},neet:{scene:"garden",plant:"blossom",sky:["#ff7aa8","#ffb3c9","#fff0e6"],fog:"#ffd9e0",ground:["#a5dc86","#9bd57c"],road:"#5a5068",kerb:"#ff3f7f",walk:"#ffe6ee",house:["#fff"],roof:"#ff6f9f",win:["#c9f2ff","#e6fbff"],tree:["#ff9fc2","#ffb8d2","#ff86b1","#ffd0e0"],hill:["#8fd07a","#a8dd8b","#ffb8cf"],flower:["#ff4f8b","#fff","#ffd23f","#c07bff"]},maths:{scene:"school",sky:["#2f9df0","#8bd3ff","#fff3c4"],fog:"#fbeec2",ground:["#a6d957","#9cd04d"],road:"#565b6e",kerb:"#ff5a36",walk:"#fff0c4",house:["#ffc21f","#ff7d4d","#4fb2ff","#ff9ec0","#63cf86"],roof:"#d8492b",win:uo,tree:["#4fb648","#3ea33c","#77cc5a"]},iq:{scene:"blocks",plant:"lolly",sky:["#23b5a5","#8fe0a8","#f4ffd0"],fog:"#e0f7bd",ground:["#b4e86c","#a9df60"],road:"#4d5568",kerb:"#8a3ffc",walk:"#f3ffdc",house:["#ff5a5f","#ffb52e","#3f8cff","#8a5cff","#16bfa6","#ff7ec0"],roof:"#fff",win:uo,tree:["#ff7ec0","#ffc93d","#7a5cff","#ff6b4a"]},cat:{scene:"glass",sky:["#0f5fd0","#4fa8ff","#d6f0ff"],fog:"#bfe2ff",ground:["#7fb6d9","#77aed2"],road:"#465067",kerb:"#1f7bff",walk:"#dceaf6",house:["#3f7fc4","#5a9bdc","#2f68a8","#6fb0d8","#4a78b8"],roof:"#e8f4ff",win:["#d3f1ff","#a5dcff","#fff","#8fd0ff"],tree:["#3fb87a","#2fa56a","#63cf94"]},law:{scene:"court",plant:"cypress",sky:["#e8792e","#ffb65c","#ffeec2"],fog:"#ffdfa6",ground:["#d9c06f","#d1b765"],road:"#5b5260",kerb:"#b3261e",walk:"#fbe9c4",house:["#fff0d2","#ecd2a0","#f6dfb4","#e2b878"],roof:"#b8652f",win:["#7a4a2a","#8d5a33","#ffe9a8"],dome:"#4fa39a",tree:["#4c8a4a","#3d7a40","#5f9c52"]},english:{scene:"library",sky:["#1f4e9e","#7d86dc","#ffd9c7"],fog:"#e8cfd9",ground:["#8fc4a4","#86bb9b"],road:"#4d4a63",kerb:"#ff5a5f",walk:"#ffeeda",house:["#e2474f","#2c7fb8","#f2a33a","#2fa183","#7a57c2","#f07f8e"],roof:"#7d2f43",win:hu,tree:["#ff9b54","#f4b942","#e9724c"]},sports:{scene:"stadium",plant:"lolly",sky:["#1478e0","#5cbcf5","#eafbe0"],fog:"#cdeee0",ground:["#48b649","#3fa942"],road:"#4a4f5c",kerb:"#ff7a1f",walk:"#f2f6ec",house:["#ff7a1f","#ffffff"],roof:"#ff7a1f",win:uo,tree:["#ff7a1f","#ffcf33","#ffffff"],board:["#ff7a1f","#1c6fe0","#e6336b","#12a150"],crowd:["#ff7a1f","#1c6fe0","#ffcf33","#ffffff","#e63946","#12a150","#ff9f4a","#4fb3ff"]},science:{scene:"lab",sky:["#1668c7","#4cc9e0","#e2fff2"],fog:"#c8f3ea",ground:["#7fdcb4","#75d3aa"],road:"#46506a",kerb:"#12b5a6",walk:"#eefcf8",house:["#ff5fa2","#28c3e8","#ffb42e","#7b61ff","#3ccf6e"],roof:"#fff",win:["#c9f6ff","#fff","#9fe8ff"],tree:["#25b28a","#1fa07b","#55cfa4"]},upsc:{scene:"avenue",sky:["#1f8fc9","#7fd0dc","#eefbe4"],fog:"#d8f2dc",ground:["#63bf6f","#5ab566"],road:"#4c5563",kerb:"#ff8a1f",walk:"#eee3c8",house:["#f0d3a4","#d9ac74","#f7e4c4"],roof:"#c98d56",win:["#8a5b36","#a46f43"],dome:"#e9efe9",tree:["#2f9e55","#24894a","#49b368"],hill:["#58b877","#6cc588","#4aa96a"]},csat:{scene:"mountain",plant:"pine",sky:["#0f8f96","#6fd3cf","#eafcf2"],fog:"#c9f1ea",ground:["#5fbf9d","#57b594"],road:"#46545f",kerb:"#ff7a2f",walk:"#dff3e8",house:["#b9794d"],roof:"#8a3f2a",win:["#ffe27a","#fff0b0"],tree:["#1f7f6a","#1a705e","#2f957c"],hill:["#5f9aa8","#4f8a9a","#74abb5"],pole:"#5a4637"},geo:{scene:"beach",plant:"palm",sky:["#1583d8","#5cc4f2","#fff1d0"],fog:"#d6f1f5",ground:["#f3dca4","#eed596"],road:"#5a6070",kerb:"#ff6b3d",walk:"#fdf0cf",house:["#ff7d5c","#ffd05c","#4fc3c9","#ff9ec0"],roof:"#b98349",win:uo,tree:["#2fa866","#259257","#4fc07a"],hill:["#4fb37a","#64c188","#3f9f6c"],sea:["#25b4d8","#2bbce0"]},hstry:{scene:"fort",plant:"cactus",sky:["#c8452f","#ff9456","#ffe0a8"],fog:"#ffcb96",ground:["#e8a968","#e2a160"],road:"#5e4c55",kerb:"#8f2f1d",walk:"#f8d9a6",house:["#c9603f","#a94a30"],roof:"#7c3323",win:["#5e2418","#ffd98a"],dome:"#fff3dc",tree:["#5d9a55","#4d8a4a"],hill:["#d07a4c","#c06a42","#dd8f5c"]},fmm:{scene:"market",sky:["#0b4a5e","#3fae9c","#ffe39a"],fog:"#d9dfa6",ground:["#4fb08a","#48a681"],road:"#3f4b57",kerb:"#e0a81c",walk:"#f4e8c6",house:["#14586b","#1b6d74","#0f4660","#2a8580"],roof:"#f0b62c",win:["#ffe9a0","#ffd45e","#fff6d6","#9ff0da"],tree:["#2f9e63","#248a55","#59bd7c"]}};window.Road3D=(i,t,e)=>{let n=fu[e.home?"home":e.scene]||fu.jee,r=new ns({canvas:i,alpha:!0,antialias:!0,powerPreference:"high-performance"});i.parentElement.style.background=`linear-gradient(${n.sky[0]},${n.sky[1]} 32%,${n.sky[2]} 62%)`;let s=Math.min(devicePixelRatio||1,1.75),o=new Mi;o.fog=new Is(n.fog,60,185);let a=new rn(50,1,.5,320);o.add(new Ys("#ffffff",n.ground[0],2.1));let c=new Hi("#fff3dc",2.2);c.position.set(-14,26,20),o.add(c);let l=Xi(new sr({vertexColors:!0})),h=Xi(new mn({vertexColors:!0})),f=Xi(new Xs({vertexColors:!0,shininess:70,specular:"#777"})),p=[0,1,2].map(N=>j1(N,n)),u=[];for(let N=0;N<lu;N++){let ot=new $e,[_t,Pt]=p[N%3];for(let[Lt,le]of[[_t,l],[Pt,h]]){let fe=new pe(Lt,le);fe.frustumCulled=!1,ot.add(fe)}o.add(ot),u.push(ot)}let g=N=>{let ot=new Ci;for(let Pt of[-1,1])ot.box(.8,8,.8,N?"#fff":n.kerb,Pt*7.6,4,0);if(N)for(let Pt=0;Pt<16;Pt++)for(let Lt=0;Lt<2;Lt++)ot.box(1,1,.7,(Pt+Lt)%2?"#fff":"#15151c",-7.5+Pt,7.2+Lt,0);else ot.box(16,1.9,.8,"#ffd23f",0,7.6,0);let _t=new pe(ot.geo(),l);return _t.frustumCulled=!1,_t.visible=!1,o.add(_t),_t},x=g(!1),m=g(!0),d=document.createElement("canvas");d.width=d.height=64;{let N=d.getContext("2d"),ot=N.createRadialGradient(32,32,8,32,32,32);ot.addColorStop(0,"#000a"),ot.addColorStop(1,"#0000"),N.fillStyle=ot,N.fillRect(0,0,64,64)}let y=Xi(new mn({map:new wi(d),transparent:!0,depthWrite:!1})),b=new Ee(3.6,6).rotateX(-Math.PI/2),_={},A=(N,ot)=>{let _t=N||"classic"+ot%8;return _[_t]??=mc(N,Ql[ot%8])},T=(N,ot)=>Xi(new mn({color:N,transparent:!0,opacity:ot,blending:ar,depthWrite:!1})),P=new Ue(.42,2.6,9,1,!0).rotateX(Math.PI/2).translate(0,0,1.3),D=new $e,w=[],M=[T("#fff",.62),T("#fff",.75),T("#fff",.9)];M[0].blending=M[1].blending=yi;for(let N=0;N<4;N++)[1.25,.85,.42].forEach((ot,_t)=>{let Pt=new pe(P,M[_t]);Pt.q=ot,Pt.n=N,Pt.frustumCulled=!1,D.add(Pt),w.push(Pt)});let I=new $e;I.visible=!1;let O=null,G=new pe(new Ee(5,9).rotateX(-Math.PI/2),Xi(new mn({map:(()=>{let N=document.createElement("canvas");N.width=N.height=64;let ot=N.getContext("2d"),_t=ot.createRadialGradient(32,32,2,32,32,32);return _t.addColorStop(0,"#fff"),_t.addColorStop(1,"#000"),ot.fillStyle=_t,ot.fillRect(0,0,64,64),new wi(N)})(),transparent:!0,blending:ar,depthWrite:!1})));G.position.set(0,.06,3.4),G.frustumCulled=!1,I.add(G),D.visible=!1;let K=(()=>{let N=document.createElement("canvas");N.width=16,N.height=64;let ot=N.getContext("2d"),_t=ot.createLinearGradient(0,0,0,64);return _t.addColorStop(0,"#fff"),_t.addColorStop(.25,"#aaa"),_t.addColorStop(1,"#000"),ot.fillStyle=_t,ot.fillRect(0,0,16,64),new wi(N)})(),Y=[-.82,.82].map(N=>{let ot=new pe(new Ee(.34,1,1,8).rotateX(-Math.PI/2).translate(0,0,.5),Xi(new mn({map:K,transparent:!0,blending:ar,depthWrite:!1})));return ot.position.set(N,.05,1.2),ot.frustumCulled=!1,I.add(ot),ot}),J=cu(o,Xi(new mn)),ht=(N,ot,_t)=>{if(e.calm||N.gone)return;let Pt=N.m.position,Lt=N.m.scale.x;J.add(N.st,ot,Pt.x+N.body.position.x*Lt,Pt.y+N.body.position.y*Lt+(_t?.5:N.b.jet[1]),Pt.z+(_t?0:N.b.jet[0]*Lt),_t)},k=new pe(new me(1,.09,4,36).rotateX(Math.PI/2).scale(1,.2,1),T("#fff",.9));k.frustumCulled=!1,k.visible=!1,o.add(k);let at=1,gt=N=>{k.position.set(N.m.position.x,.1,N.m.position.z),k.material.color.set(N.st.hit||N.st.fire[1]),at=0,ht(N,12,!0)},Et=(N,ot=1)=>{e.calm||!N||N.move||(N.move={k:N.st.move,t:0,times:ot,hit:0,out:0})};function Wt(N,ot){let _t=N.move;if(!_t)return;let Pt=ho[_t.k];_t.t+=ot;let Lt=_t.t/Pt.d;if(Lt>=1){vr(N.body,null),--_t.times>0?(_t.t=0,_t.hit=0):N.move=null;return}vr(N.body,_t.k,Lt),_t.out+=ot*(Pt.n||0);let le=Math.floor(_t.out);le&&(_t.out-=le,ht(N,le,Pt.ring)),Pt.hits&&Lt>=Pt.hits[_t.hit]&&(_t.hit++,gt(N))}let Yt=0,jt=!1,kt=0,it=0,ft=new Map,Mt=!1,Vt=17.5,Ut=0,re=!1,ve=0,R=0,ut=0,lt=0,rt=0,et=!0,yt="home",ct=0,xt=0,Gt=!0,Zt=0,E=0,v=0,V=[-1.5,1.5,-4.5,4.5],X=1.45,pt=20,j=9,Ft=0,wt=0,Ot=0,Nt=0,vt=0,Ct=0,L=0;function z(){let N=i.parentElement,ot=N.clientWidth,_t=N.clientHeight;!ot||!_t||ot===ct&&_t===xt||(ct=ot,xt=_t,r.setPixelRatio(s),r.setSize(ot,_t,!1),a.aspect=ot/_t,a.fov=ot/_t<.75?62:ot/_t<1.3?52:ot/_t<1.9?44:38,F())}function F(){let N=e.side&&ct>900?e.side:0,ot=ct/xt<.8;Vt=ot?22:17.5,j=ot?11.5:9.2,a.position.set(0,j,Vt),a.lookAt(0,1.4,-9),Ft=a.rotation.x,e.centre?a.clearViewOffset():ct>900?a.setViewOffset(ct,xt,-ct*.2,xt*(e.home?0:.05),ct,xt):e.home?a.setViewOffset(ct,xt,0,xt*(xt<620?.2:.13),ct,xt):a.clearViewOffset(),a.updateProjectionMatrix()}let nt=new U;function C(){let N=ct<=900&&e.home&&document.getElementById("q"),ot=i.getBoundingClientRect(),_t=N&&N.getBoundingClientRect();return _t&&_t.height&&_t.top<ot.bottom?Math.max(120,_t.top-ot.top-6):xt-6}function W(N){a.position.z=Vt+N,a.position.y=j+N*.4,a.rotation.x=Ft-N*.0045}function $(){L=C();let N=0;for(;N<44&&(W(N),a.updateMatrixWorld(),nt.set(0,0,Ct+2.6).project(a),!(nt.z<1&&(1-nt.y)/2*xt<=L-4));N+=.5);W(Nt),a.updateMatrixWorld(),vt=N}function mt(N){if(!et||document.hidden){rt=0,requestAnimationFrame(mt);return}if(z(),!ct){requestAnimationFrame(mt);return}let ot=rt?(N-rt)/1e3:.016,_t=Math.min(.05,ot);rt=N,++E>30&&s>.8&&(Zt=Zt*.95+ot*.05,Zt>.03&&(s=Math.max(.8,s*.75),ct=0,Zt=.016,E=0)),ut=Math.max(0,ut-_t*42),ve+=((e.calm?R*.25:R)+ut-ve)*Math.min(1,_t*2.6);let Pt=ve*_t;lt+=Pt,u.forEach((dt,oe)=>{let Ie=lu*ti;dt.position.z=((lt-oe*ti-52-ti)%Ie+Ie)%Ie-Ie+ti+52});let Lt=Math.sin(lt*.0052)+.6*Math.sin(lt*.0021+1);if(v+=(Lt-v)*_t,po.value.x=v*.0017,po.value.y=-.0011+6e-4*Math.sin(lt*.0037),x.visible&&(x.position.z+=Pt,x.position.z>20&&(x.visible=!1)),(E%20===1||Gt)&&$(),Nt+=(vt-Nt)*(Gt?1:Math.min(1,_t*1.8)),wt+=(Ot-wt)*(Gt?1:Math.min(1,_t*1.5)),ft.forEach(dt=>{Wt(dt,_t);let oe=Math.min(1,_t*3);dt.s+=(dt.d-dt.s)*(Gt?1:oe),dt.o+=(dt.to-dt.o)*(Gt?1:oe),dt.z=(wt-dt.s)*X+dt.o,dt.x+=(dt.tx-dt.x)*(Gt?1:oe);let Ie=dt.m;Ie.position.set(dt.x+Math.sin(N*.0011+dt.i*2)*.12,(ve>1?Math.abs(Math.sin(N*.02+dt.i))*.03:0)+(dt.b.y?dt.b.y+Math.sin(N*.003+dt.i)*.07:0),dt.z),Ie.rotation.y=-v*.05+(dt.x-dt.tx)*.05,Ie.rotation.z=(dt.tx-dt.x)*.03;let cn=1+Math.min(.4,Nt*.03);Ie.scale.setScalar(cn),nt.set(dt.x,(dt.b.h+(dt.body.userData.up||0))*cn,dt.z);let yn=Math.max(0,-nt.z);nt.x+=po.value.x*yn*yn,nt.y+=po.value.y*yn*yn,nt.project(a),dt.lx=(nt.x+1)/2*ct,dt.ly=Math.max(e.home&&ct<=900?158:yt==="race"?ct>900?88:78:26,(1-nt.y)/2*xt);let wn=dt.z>a.position.z-4||(1-nt.y)/2*xt>L-2;wn!==dt.gone&&(dt.gone=wn,dt.e.classList.toggle("gone",wn),dt.w=0)}),Yt=Math.max(0,Yt-_t),kt+=((Yt>0?1.35:jt?.5:0)-kt)*Math.min(1,_t*7),D.visible=kt>.04,D.visible){let dt=[...ft.values()].find(oe=>oe.me);if(dt){let oe=dt.st,[Ie,cn,yn=1]=dt.b.jet,wn=oe.at||[-.55,.55],ei=yn*(oe.big||1);D.parent!==dt.body&&(dt.body.add(D),dt.m.add(I)),O!==oe&&(O=oe,oe.fire.forEach((Fe,Mr)=>M[Mr].color.set(Fe)),G.material.color.set(oe.fire[1]),Y[0].material.color.set(oe.trail),Y[1].material.color.set(oe.trail2||oe.trail)),w.forEach((Fe,Mr)=>{if(Fe.visible=Fe.n<wn.length,!Fe.visible)return;Fe.position.set(wn[Fe.n],cn,Ie);let wc=e.calm?1:.82+.3*Math.abs(Math.sin(N*.031+Mr*1.7))+.12*Math.sin(N*.083+Mr);Fe.scale.set(Fe.q*ei*(.7+kt*.45),Fe.q*ei*(.7+kt*.45),Fe.q*kt*wc*1.5)}),I.position.y=-dt.b.y,G.material.opacity=Math.min(1,kt*.42);let qi=Math.max(0,kt-.45);if(Y.forEach(Fe=>{Fe.visible=qi>.02,Fe.scale.z=.01+qi*13,Fe.material.opacity=Math.min(.95,qi*1.3)}),Yt>0){it+=_t*30;let Fe=Math.floor(it);Fe&&(it-=Fe,ht(dt,Fe))}}else D.visible=!1}I.visible=D.visible,J.step(_t,Pt),at<1&&(at+=_t*1.8,k.visible=at<1,k.scale.setScalar(1+at*4.5),k.material.opacity=.9*(1-at),k.position.z+=Pt*.1);let le=[...ft.values()],fe=[],nn=le.filter(dt=>!dt.gone).sort((dt,oe)=>oe.ly-dt.ly||dt.lx-oe.lx),je=le.filter(dt=>dt.gone).sort((dt,oe)=>oe.d-dt.d),Qe=8,Je=L-4;if(je.forEach(dt=>{dt.w=dt.w||dt.e.offsetWidth,Qe+dt.w>ct-8&&(Qe=8,Je-=28),dt.gx=Qe+dt.w/2,dt.gy=Je,Qe+=dt.w+6}),ct>900&&je.length){let dt=Qe-14,oe=ct*.7;je.forEach(Ie=>Ie.gx+=oe-dt/2-8)}je.forEach(dt=>{fe.push({x:dt.gx,y:dt.gy,w:dt.w/2+3}),dt.dy=null,dt.e.style.transform=`translate(${dt.gx.toFixed(1)}px,${dt.gy.toFixed(1)}px) translate(-50%,-100%)`,dt.e.style.zIndex=300}),nn.forEach(dt=>{dt.w=dt.w||dt.e.offsetWidth;let oe=dt.w/2+3,Ie=Math.max(oe,Math.min(ct-oe,dt.lx+(dt.tx<0?-1:1)*oe*Math.min(.75,Nt*.06))),cn=dt.ly;for(let yn=0;yn<4;yn++){let wn=fe.find(ei=>Math.abs(ei.x-Ie)<ei.w+oe-3&&Math.abs(ei.y-cn)<25);if(!wn)break;cn=wn.y-26}fe.push({x:Ie,y:cn,w:oe}),dt.dy=dt.dy==null?cn-dt.ly:dt.dy+(cn-dt.ly-dt.dy)*.15,dt.e.style.transform=`translate(${Ie.toFixed(1)}px,${(dt.ly+dt.dy).toFixed(1)}px) translate(-50%,-100%)`,dt.e.style.zIndex=100+Math.round(dt.z)}),m.visible&&(m.position.z=re?m.position.z+Pt:Math.min(-(100-wt)*X-6,m.position.z+Pt)),Gt=!1,a.position.x=Math.sin(N*4e-4)*.25,W(Nt+ut*.03),r.render(o,a),requestAnimationFrame(mt)}let st=()=>[...ft.values()].find(N=>N.me),tt={on(N){et=N},mode(N){yt=N,Mt=N==="home"||N==="lobby",ct&&F(),Gt=!0,x.visible=m.visible=!1,Ut=0,re=!1,Yt=0,jt=!1,kt=0,J.clear(),ft.forEach(ot=>{ot.move&&(ot.move=null,vr(ot.body,null))}),R=N==="home"?26:0,N==="lobby"&&(ve=0)},speed(N){R=yt==="race"?20+Math.min(3,N)*13:yt==="home"?26+N*12:0},burst(){ut=46;let N=st();N&&ht(N,9)},show(N){Et(st(),N)},turbo(){Yt=3.4,ut=100;let N=st();N&&ht(N,16)},hot(N){jt=N,N||(Yt=0)},cars(N){let ot=N.find(Lt=>Lt.me)||[...N].sort((Lt,le)=>le.d-Lt.d)[0];if(!ot)return;let _t=new Set(N.map(Lt=>Lt.key));ft.forEach((Lt,le)=>{_t.has(le)||(o.remove(Lt.m),Lt.e.remove(),ft.delete(le))});let Pt={};if([...N].sort((Lt,le)=>le.d-Lt.d).forEach(Lt=>{let le=N.indexOf(Lt),fe=ft.get(Lt.key);if(!fe){let Je=new $e,dt=new pe(b,y);dt.renderOrder=1,dt.frustumCulled=!1,Je.add(dt);let oe=new $e;Je.add(oe),o.add(Je);let Ie=document.createElement("span");Ie.innerHTML="<i></i><b></b><em></em>",t.append(Ie),fe={m:Je,body:oe,e:Ie,i:le,s:Lt.d,d:Lt.d,o:0,to:0,z:0,x:V[le%4]},ft.set(Lt.key,fe)}let nn=A(Lt.car,Lt.c);if(fe.b!==nn){fe.b=nn,fe.st=_c(Lt.car),fe.body.children.slice().forEach(Je=>Je!==D&&fe.body.remove(Je)),fe.m.children[0].position.y=.04-nn.y;for(let[Je,dt]of[[nn.paint,f],[nn.glow,h]])if(Je){let oe=new pe(Je,dt);oe.frustumCulled=!1,fe.body.add(oe)}}yt==="race"&&Lt.d>fe.d&&(Lt.me||ht(fe,6),Lt.d>=100&&fe.d<100&&Et(fe,2));let je=le%4,Qe=(ot.d-Lt.d)*X;Pt[je]!=null&&(Qe=Math.max(Qe,Pt[je]+4.6)),Pt[je]=Qe,fe.to=Qe-(ot.d-Lt.d)*X,fe.d=Lt.d,fe.me=!!Lt.me,fe.tx=V[je],fe.e.className=(Lt.me?"me":"")+(Lt.out?" stop":"")+(fe.gone?" gone":""),fe.e.firstChild.textContent=Lt.place,fe.e.firstChild.className="m"+Lt.place,fe.e.children[1].textContent=Lt.n,fe.e.lastChild.textContent=Lt.d+" m",fe.w=0}),Ot=ot.d,Ct=0,ft.forEach(Lt=>{let le=(ot.d-Lt.d)*X+Lt.to;le>0&&ot.d-Lt.d<=pt&&(Ct=Math.max(Ct,le))}),$(),yt==="race"){let Lt=Math.floor(ot.d/25);Lt>Ut&&ot.d<100&&(Ut=Lt,x.visible=!0,x.position.z=-70),ot.d>=88&&!m.visible&&(m.visible=!0,m.position.z=-150),re=ot.d>=100,ot.out&&(R=0)}Gt=Gt||N.every(Lt=>!Lt.d)}};return F(),requestAnimationFrame(mt),tt};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
