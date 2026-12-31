(()=>{var Ch=0,fl=1,Rh=2;var ul=1,Ih=2,ai=3,_i=0,fn=1,ci=2,Ei=0,yi=1,ar=2,dl=3,pl=4,Ph=5,Oi=100,Lh=101,Dh=102,Uh=103,Nh=104,Fh=200,Oh=201,Bh=202,zh=203,zo=204,Vo=205,Vh=206,Hh=207,Gh=208,Wh=209,kh=210,Xh=211,qh=212,Yh=213,Zh=214,xa=0,_a=1,ya=2,er=3,va=4,ba=5,Ma=6,wa=7,Ks=0,Jh=1,$h=2,Ti=0,Kh=1,jh=2,Qh=3,ef=4,tf=5,nf=6,Sa=7;var ml=300,cr=301,lr=302,Ea=303,Ta=304,js=306,Ho=1e3,Fi=1001,Go=1002,An=1003,rf=1004;var Qs=1005;var Zn=1006,Aa=1007;var Gi=1008;var $n=1009,gl=1010,xl=1011,Zr=1012,Ca=1013,Wi=1014,Kn=1015,Jr=1016,Ra=1017,Ia=1018,$r=1020,_l=35902,yl=35899,vl=1021,bl=1022,Wn=1023,zr=1026,Kr=1027,Pa=1028,La=1029,Ml=1030,Da=1031;var Ua=1033,eo=33776,to=33777,no=33778,io=33779,Na=35840,Fa=35841,Oa=35842,Ba=35843,za=36196,Va=37492,Ha=37496,Ga=37808,Wa=37809,ka=37810,Xa=37811,qa=37812,Ya=37813,Za=37814,Ja=37815,$a=37816,Ka=37817,ja=37818,Qa=37819,ec=37820,tc=37821,nc=36492,ic=36494,rc=36495,sc=36283,oc=36284,ac=36285,cc=36286;var bs=2300,Wo=2301,Bo=2302,Qc=2400,el=2401,tl=2402;var sf=3200,of=3201;var ro=0,af=1,Ai="",Nn="srgb",tr="srgb-linear",Ms="linear",At="srgb";var ji=7680;var nl=519,cf=512,lf=513,hf=514,wl=515,ff=516,uf=517,df=518,pf=519,il=35044,Sl=35048;var El="300 es",Yn=2e3,ws=2001;var vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ec=Math.PI/180,ko=180/Math.PI;function jr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function uu(i,e){return(i%e+e)%e}function Tc(i,e,t){return(1-t)*i+t*e}function hs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function En(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],h=n[r+2],f=n[r+3],d=s[o+0],u=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=u,e[t+2]=g,e[t+3]=x;return}if(f!==x||c!==d||l!==u||h!==g){let m=1-a,p=c*d+l*u+h*g+f*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let A=Math.sqrt(v),T=Math.atan2(A,p*y);m=Math.sin(m*T)/A,a=Math.sin(a*T)/A}let _=a*y;if(c=c*m+d*_,l=l*m+u*_,h=h*m+g*_,f=f*m+x*_,m===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=A,l*=A,h*=A,f*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],h=n[r+3],f=s[o],d=s[o+1],u=s[o+2],g=s[o+3];return e[t]=a*g+h*f+c*u-l*d,e[t+1]=c*g+h*d+l*f-a*u,e[t+2]=l*g+h*u+a*d-c*f,e[t+3]=h*g-a*f-c*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(r/2),f=a(s/2),d=c(n/2),u=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"YZX":this._x=d*h*f+l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f-d*u*g;break;case"XZY":this._x=d*h*f-l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f+d*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(s-l)*u,this._z=(o-r)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(r+o)/u,this._z=(s+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(s-l)/u,this._x=(r+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-r)/u,this._x=(s+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-r*a,this._w=o*h-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-t;return this._w=u*o+t*this._w,this._x=u*n+t*this._x,this._y=u*r+t*this._y,this._z=u*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),h=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+c*l+o*f-a*h,this.y=n+c*h+a*l-s*f,this.z=r+c*f+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ac.copy(this).projectOnVector(e),this.sub(Ac)}reflect(e){return this.sub(Ac.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ac=new U,nh=new bi,at=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],u=n[5],g=n[8],x=r[0],m=r[3],p=r[6],y=r[1],v=r[4],_=r[7],A=r[2],T=r[5],P=r[8];return s[0]=o*x+a*y+c*A,s[3]=o*m+a*v+c*T,s[6]=o*p+a*_+c*P,s[1]=l*x+h*y+f*A,s[4]=l*m+h*v+f*T,s[7]=l*p+h*_+f*P,s[2]=d*x+u*y+g*A,s[5]=d*m+u*v+g*T,s[8]=d*p+u*_+g*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*s*h+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,d=a*c-h*s,u=l*s-o*c,g=t*f+n*d+r*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(r*l-h*n)*x,e[2]=(a*n-r*o)*x,e[3]=d*x,e[4]=(h*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=u*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Cc.makeScale(e,t)),this}rotate(e){return this.premultiply(Cc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Cc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cc=new at;function Tl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ss(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mf(){let i=Ss("canvas");return i.style.display="block",i}var ih={};function Vr(i){i in ih||(ih[i]=!0,console.warn(i))}function gf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var rh=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sh=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function du(){let i={enabled:!0,workingColorSpace:tr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===At&&(r.r=xi(r.r),r.g=xi(r.g),r.b=xi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(r.r=Br(r.r),r.g=Br(r.g),r.b=Br(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ai?Ms:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Vr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Vr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[tr]:{primaries:e,whitePoint:n,transfer:Ms,toXYZ:rh,fromXYZ:sh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:e,whitePoint:n,transfer:At,toXYZ:rh,fromXYZ:sh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),i}var Mt=du();function xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Er,Xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Er===void 0&&(Er=Ss("canvas")),Er.width=e.width,Er.height=e.height;let r=Er.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ss("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=xi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(xi(t[n]/255)*255):t[n]=xi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pu=0,Hr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=jr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Rc(r[o].image)):s.push(Rc(r[o]))}else s=Rc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mu=0,Ic=new U,bn=class i extends vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Fi,r=Fi,s=Zn,o=Gi,a=Wn,c=$n,l=i.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=jr(),this.name="",this.source=new Hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ic).x}get height(){return this.source.getSize(Ic).y}get depth(){return this.source.getSize(Ic).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ml)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ho:e.x=e.x-Math.floor(e.x);break;case Fi:e.x=e.x<0?0:1;break;case Go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ho:e.y=e.y-Math.floor(e.y);break;case Fi:e.y=e.y<0?0:1;break;case Go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=ml;bn.DEFAULT_ANISOTROPY=1;var Tt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,_=(u+1)/2,A=(p+1)/2,T=(h+d)/4,P=(f+x)/4,L=(g+m)/4;return v>_&&v>A?v<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(v),r=T/n,s=P/n):_>A?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=T/r,s=L/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=P/s,r=L/s),this.set(n,r,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-x)/y,this.z=(d-h)/y,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qo=class extends vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new bn(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Hr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends qo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Es=class extends bn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yo=class extends bn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,kn):kn.fromBufferAttribute(s,o),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),go.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),go.copy(n.boundingBox)),go.applyMatrix4(e.matrixWorld),this.union(go)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fs),xo.subVectors(this.max,fs),Tr.subVectors(e.a,fs),Ar.subVectors(e.b,fs),Cr.subVectors(e.c,fs),Ri.subVectors(Ar,Tr),Ii.subVectors(Cr,Ar),Zi.subVectors(Tr,Cr);let t=[0,-Ri.z,Ri.y,0,-Ii.z,Ii.y,0,-Zi.z,Zi.y,Ri.z,0,-Ri.x,Ii.z,0,-Ii.x,Zi.z,0,-Zi.x,-Ri.y,Ri.x,0,-Ii.y,Ii.x,0,-Zi.y,Zi.x,0];return!Pc(t,Tr,Ar,Cr,xo)||(t=[1,0,0,0,1,0,0,0,1],!Pc(t,Tr,Ar,Cr,xo))?!1:(_o.crossVectors(Ri,Ii),t=[_o.x,_o.y,_o.z],Pc(t,Tr,Ar,Cr,xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ui=[new U,new U,new U,new U,new U,new U,new U,new U],kn=new U,go=new ri,Tr=new U,Ar=new U,Cr=new U,Ri=new U,Ii=new U,Zi=new U,fs=new U,xo=new U,_o=new U,Ji=new U;function Pc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ji.fromArray(i,s);let a=r.x*Math.abs(Ji.x)+r.y*Math.abs(Ji.y)+r.z*Math.abs(Ji.z),c=e.dot(Ji),l=t.dot(Ji),h=n.dot(Ji);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var gu=new ri,us=new U,Lc=new U,Bi=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):gu.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;us.subVectors(e,this.center);let t=us.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(us,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(us.copy(e.center).add(Lc)),this.expandByPoint(us.copy(e.center).sub(Lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},di=new U,Dc=new U,yo=new U,Pi=new U,Uc=new U,vo=new U,Nc=new U,Zo=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Dc.copy(e).add(t).multiplyScalar(.5),yo.copy(t).sub(e).normalize(),Pi.copy(this.origin).sub(Dc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(yo),a=Pi.dot(this.direction),c=-Pi.dot(yo),l=Pi.lengthSq(),h=Math.abs(1-o*o),f,d,u,g;if(h>0)if(f=o*c-a,d=o*a-c,g=s*h,f>=0)if(d>=-g)if(d<=g){let x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d=-s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-c),s),u=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-s,-c),s),u=d*(d+2*c)+l):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-c),s),u=-f*f+d*(d+2*c)+l);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Dc).addScaledVector(yo,d),u}intersectSphere(e,t){di.subVectors(e.center,this.origin);let n=di.dot(this.direction),r=di.dot(di)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,n,r,s){Uc.subVectors(t,e),vo.subVectors(n,e),Nc.crossVectors(Uc,vo);let o=this.direction.dot(Nc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Pi.subVectors(this.origin,e);let c=a*this.direction.dot(vo.crossVectors(Pi,vo));if(c<0)return null;let l=a*this.direction.dot(Uc.cross(Pi));if(l<0||c+l>o)return null;let h=-a*Pi.dot(Nc);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ct=class i{constructor(e,t,n,r,s,o,a,c,l,h,f,d,u,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,h,f,d,u,g,x,m)}set(e,t,n,r,s,o,a,c,l,h,f,d,u,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Rr.setFromMatrixColumn(e,0).length(),s=1/Rr.setFromMatrixColumn(e,1).length(),o=1/Rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*h,u=o*f,g=a*h,x=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=u+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+u*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,u=c*f,g=l*h,x=l*f;t[0]=d+x*a,t[4]=g*a-u,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=u*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,u=c*f,g=l*h,x=l*f;t[0]=d-x*a,t[4]=-o*f,t[8]=g+u*a,t[1]=u+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,u=o*f,g=a*h,x=a*f;t[0]=c*h,t[4]=g*l-u,t[8]=d*l+x,t[1]=c*f,t[5]=x*l+d,t[9]=u*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,u=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-d*f,t[8]=g*f+u,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=u*f+g,t[10]=d-x*f}else if(e.order==="XZY"){let d=o*c,u=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=d*f+x,t[5]=o*h,t[9]=u*f-g,t[2]=g*f-u,t[6]=a*h,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xu,e,_u)}lookAt(e,t,n){let r=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Li.crossVectors(n,Dn),Li.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Li.crossVectors(n,Dn)),Li.normalize(),bo.crossVectors(Dn,Li),r[0]=Li.x,r[4]=bo.x,r[8]=Dn.x,r[1]=Li.y,r[5]=bo.y,r[9]=Dn.y,r[2]=Li.z,r[6]=bo.z,r[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],u=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],v=n[7],_=n[11],A=n[15],T=r[0],P=r[4],L=r[8],w=r[12],M=r[1],I=r[5],O=r[9],G=r[13],K=r[2],Y=r[6],J=r[10],he=r[14],k=r[3],ae=r[7],ge=r[11],Ee=r[15];return s[0]=o*T+a*M+c*K+l*k,s[4]=o*P+a*I+c*Y+l*ae,s[8]=o*L+a*O+c*J+l*ge,s[12]=o*w+a*G+c*he+l*Ee,s[1]=h*T+f*M+d*K+u*k,s[5]=h*P+f*I+d*Y+u*ae,s[9]=h*L+f*O+d*J+u*ge,s[13]=h*w+f*G+d*he+u*Ee,s[2]=g*T+x*M+m*K+p*k,s[6]=g*P+x*I+m*Y+p*ae,s[10]=g*L+x*O+m*J+p*ge,s[14]=g*w+x*G+m*he+p*Ee,s[3]=y*T+v*M+_*K+A*k,s[7]=y*P+v*I+_*Y+A*ae,s[11]=y*L+v*O+_*J+A*ge,s[15]=y*w+v*G+_*he+A*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],d=e[10],u=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*c*f-r*l*f-s*a*d+n*l*d+r*a*u-n*c*u)+x*(+t*c*u-t*l*d+s*o*d-r*o*u+r*l*h-s*c*h)+m*(+t*l*f-t*a*u-s*o*f+n*o*u+s*a*h-n*l*h)+p*(-r*a*h-t*c*f+t*a*d+r*o*f-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],d=e[10],u=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=f*m*l-x*d*l+x*c*u-a*m*u-f*c*p+a*d*p,v=g*d*l-h*m*l-g*c*u+o*m*u+h*c*p-o*d*p,_=h*x*l-g*f*l+g*a*u-o*x*u-h*a*p+o*f*p,A=g*f*c-h*x*c-g*a*d+o*x*d+h*a*m-o*f*m,T=t*y+n*v+r*_+s*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/T;return e[0]=y*P,e[1]=(x*d*s-f*m*s-x*r*u+n*m*u+f*r*p-n*d*p)*P,e[2]=(a*m*s-x*c*s+x*r*l-n*m*l-a*r*p+n*c*p)*P,e[3]=(f*c*s-a*d*s-f*r*l+n*d*l+a*r*u-n*c*u)*P,e[4]=v*P,e[5]=(h*m*s-g*d*s+g*r*u-t*m*u-h*r*p+t*d*p)*P,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*p-t*c*p)*P,e[7]=(o*d*s-h*c*s+h*r*l-t*d*l-o*r*u+t*c*u)*P,e[8]=_*P,e[9]=(g*f*s-h*x*s-g*n*u+t*x*u+h*n*p-t*f*p)*P,e[10]=(o*x*s-g*a*s+g*n*l-t*x*l-o*n*p+t*a*p)*P,e[11]=(h*a*s-o*f*s-h*n*l+t*f*l+o*n*u-t*a*u)*P,e[12]=A*P,e[13]=(h*x*r-g*f*r+g*n*d-t*x*d-h*n*m+t*f*m)*P,e[14]=(g*a*r-o*x*r-g*n*c+t*x*c+o*n*m-t*a*m)*P,e[15]=(o*f*r-h*a*r+h*n*c-t*f*c-o*n*d+t*a*d)*P,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+n,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,f=a+a,d=s*l,u=s*h,g=s*f,x=o*h,m=o*f,p=a*f,y=c*l,v=c*h,_=c*f,A=n.x,T=n.y,P=n.z;return r[0]=(1-(x+p))*A,r[1]=(u+_)*A,r[2]=(g-v)*A,r[3]=0,r[4]=(u-_)*T,r[5]=(1-(d+p))*T,r[6]=(m+y)*T,r[7]=0,r[8]=(g+v)*P,r[9]=(m-y)*P,r[10]=(1-(d+x))*P,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Rr.set(r[0],r[1],r[2]).length(),o=Rr.set(r[4],r[5],r[6]).length(),a=Rr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Xn.copy(this);let l=1/s,h=1/o,f=1/a;return Xn.elements[0]*=l,Xn.elements[1]*=l,Xn.elements[2]*=l,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=f,Xn.elements[9]*=f,Xn.elements[10]*=f,t.setFromRotationMatrix(Xn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Yn,c=!1){let l=this.elements,h=2*s/(t-e),f=2*s/(n-r),d=(t+e)/(t-e),u=(n+r)/(n-r),g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===Yn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===ws)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Yn,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-r),d=-(t+e)/(t-e),u=-(n+r)/(n-r),g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===Yn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===ws)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Rr=new U,Xn=new Ct,xu=new U(0,0,0),_u=new U(1,1,1),Li=new U,bo=new U,Dn=new U,oh=new Ct,ah=new bi,Fn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],f=r[2],d=r[6],u=r[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ut(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return oh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ah.setFromEuler(this),this.setFromQuaternion(ah,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Ts=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yu=0,ch=new U,Ir=new bi,pi=new Ct,Mo=new U,ds=new U,vu=new U,bu=new bi,lh=new U(1,0,0),hh=new U(0,1,0),fh=new U(0,0,1),uh={type:"added"},Mu={type:"removed"},Pr={type:"childadded",child:null},Fc={type:"childremoved",child:null},Kt=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Fn,n=new bi,r=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ct},normalMatrix:{value:new at}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.premultiply(Ir),this}rotateX(e){return this.rotateOnAxis(lh,e)}rotateY(e){return this.rotateOnAxis(hh,e)}rotateZ(e){return this.rotateOnAxis(fh,e)}translateOnAxis(e,t){return ch.copy(e).applyQuaternion(this.quaternion),this.position.add(ch.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lh,e)}translateY(e){return this.translateOnAxis(hh,e)}translateZ(e){return this.translateOnAxis(fh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Mo.copy(e):Mo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(ds,Mo,this.up):pi.lookAt(Mo,ds,this.up),this.quaternion.setFromRotationMatrix(pi),r&&(pi.extractRotation(r.matrixWorld),Ir.setFromRotationMatrix(pi),this.quaternion.premultiply(Ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uh),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mu),Fc.child=e,this.dispatchEvent(Fc),Fc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uh),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,e,vu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,bu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),u=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Kt.DEFAULT_UP=new U(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qn=new U,mi=new U,Oc=new U,gi=new U,Lr=new U,Dr=new U,dh=new U,Bc=new U,zc=new U,Vc=new U,Hc=new Tt,Gc=new Tt,Wc=new Tt,Ni=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),qn.subVectors(e,t),r.cross(qn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){qn.subVectors(r,t),mi.subVectors(n,t),Oc.subVectors(e,t);let o=qn.dot(qn),a=qn.dot(mi),c=qn.dot(Oc),l=mi.dot(mi),h=mi.dot(Oc),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,u=(l*c-a*h)*d,g=(o*h-a*c)*d;return s.set(1-u-g,g,u)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,gi.x),c.addScaledVector(o,gi.y),c.addScaledVector(a,gi.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return Hc.setScalar(0),Gc.setScalar(0),Wc.setScalar(0),Hc.fromBufferAttribute(e,t),Gc.fromBufferAttribute(e,n),Wc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Hc,s.x),o.addScaledVector(Gc,s.y),o.addScaledVector(Wc,s.z),o}static isFrontFacing(e,t,n,r){return qn.subVectors(n,t),mi.subVectors(e,t),qn.cross(mi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),qn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Lr.subVectors(r,n),Dr.subVectors(s,n),Bc.subVectors(e,n);let c=Lr.dot(Bc),l=Dr.dot(Bc);if(c<=0&&l<=0)return t.copy(n);zc.subVectors(e,r);let h=Lr.dot(zc),f=Dr.dot(zc);if(h>=0&&f<=h)return t.copy(r);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Lr,o);Vc.subVectors(e,s);let u=Lr.dot(Vc),g=Dr.dot(Vc);if(g>=0&&u<=g)return t.copy(s);let x=u*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Dr,a);let m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return dh.subVectors(s,r),a=(f-h)/(f-h+(u-g)),t.copy(r).addScaledVector(dh,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(Lr,o).addScaledVector(Dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},wo={h:0,s:0,l:0};function kc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Mt.workingColorSpace){if(e=uu(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=kc(o,s,e+1/3),this.g=kc(o,s,e),this.b=kc(o,s,e-1/3)}return Mt.colorSpaceToWorking(this,r),this}setStyle(e,t=Nn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nn){let n=xf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=Br(e.r),this.g=Br(e.g),this.b=Br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nn){return Mt.workingToColorSpace(pn.copy(this),e),Math.round(ut(pn.r*255,0,255))*65536+Math.round(ut(pn.g*255,0,255))*256+Math.round(ut(pn.b*255,0,255))}getHexString(e=Nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(pn.copy(this),t);let n=pn.r,r=pn.g,s=pn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Nn){Mt.workingToColorSpace(pn.copy(this),e);let t=pn.r,n=pn.g,r=pn.b;return e!==Nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(wo);let n=Tc(Di.h,wo.h,t),r=Tc(Di.s,wo.s,t),s=Tc(Di.l,wo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new et;et.NAMES=xf;var wu=0,si=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=jr(),this.name="",this.type="Material",this.blending=yi,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zo,this.blendDst=Vo,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==yi&&(n.blending=this.blending),this.side!==_i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zo&&(n.blendSrc=this.blendSrc),this.blendDst!==Vo&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==er&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},mn=class extends si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Ks,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var en=new U,So=new be,Su=0,Tn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Su++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=il,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyMatrix3(e),this.setXY(t,So.x,So.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=En(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hs(t,this.array)),t}setX(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hs(t,this.array)),t}setY(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hs(t,this.array)),t}setW(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),n=En(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),n=En(n,this.array),r=En(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),n=En(n,this.array),r=En(r,this.array),s=En(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==il&&(e.usage=this.usage),e}};var As=class extends Tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Cs=class extends Tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var bt=class extends Tn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Eu=0,Gn=new Ct,Xc=new Kt,Ur=new U,Un=new ri,ps=new ri,ln=new U,hn=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tl(e)?Cs:As)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new at().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return Xc.lookAt(e),Xc.updateMatrix(),this.applyMatrix4(Xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new bt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Un.setFromBufferAttribute(s),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ps.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(Un.min,ps.min),Un.expandByPoint(ln),ln.addVectors(Un.max,ps.max),Un.expandByPoint(ln)):(Un.expandByPoint(ps.min),Un.expandByPoint(ps.max))}Un.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)ln.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(ln));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ln.fromBufferAttribute(a,l),c&&(Ur.fromBufferAttribute(e,l),ln.add(Ur)),r=Math.max(r,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new U,c[L]=new U;let l=new U,h=new U,f=new U,d=new be,u=new be,g=new be,x=new U,m=new U;function p(L,w,M){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,M),d.fromBufferAttribute(s,L),u.fromBufferAttribute(s,w),g.fromBufferAttribute(s,M),h.sub(l),f.sub(l),u.sub(d),g.sub(d);let I=1/(u.x*g.y-g.x*u.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(I),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(I),a[L].add(x),a[w].add(x),a[M].add(x),c[L].add(m),c[w].add(m),c[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,w=y.length;L<w;++L){let M=y[L],I=M.start,O=M.count;for(let G=I,K=I+O;G<K;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let v=new U,_=new U,A=new U,T=new U;function P(L){A.fromBufferAttribute(r,L),T.copy(A);let w=a[L];v.copy(w),v.sub(A.multiplyScalar(A.dot(w))).normalize(),_.crossVectors(T,w);let I=_.dot(c[L])<0?-1:1;o.setXYZW(L,v.x,v.y,v.z,I)}for(let L=0,w=y.length;L<w;++L){let M=y[L],I=M.start,O=M.count;for(let G=I,K=I+O;G<K;G+=3)P(e.getX(G+0)),P(e.getX(G+1)),P(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let r=new U,s=new U,o=new U,a=new U,c=new U,l=new U,h=new U,f=new U;if(e)for(let d=0,u=e.count;d<u;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),u=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?u=c[x]*a.data.stride+a.offset:u=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[u++]}return new Tn(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=e(d,n);c.push(u)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],f=s[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ph=new Ct,$i=new Zo,Eo=new Bi,mh=new U,To=new U,Ao=new U,Co=new U,qc=new U,Ro=new U,gh=new U,Io=new U,pt=class extends Kt{constructor(e=new hn,t=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ro.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],f=s[c];h!==0&&(qc.fromBufferAttribute(f,e),o?Ro.addScaledVector(qc,h):Ro.addScaledVector(qc.sub(t),h))}t.add(Ro)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(s),$i.copy(e.ray).recast(e.near),!(Eo.containsPoint($i.origin)===!1&&($i.intersectSphere(Eo,mh)===null||$i.origin.distanceToSquared(mh)>(e.far-e.near)**2))&&(ph.copy(s).invert(),$i.copy(e.ray).applyMatrix4(ph),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$i)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,u.start),v=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let _=y,A=v;_<A;_+=3){let T=a.getX(_),P=a.getX(_+1),L=a.getX(_+2);r=Po(this,p,e,n,l,h,f,T,P,L),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);r=Po(this,o,e,n,l,h,f,y,v,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,u.start),v=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let _=y,A=v;_<A;_+=3){let T=_,P=_+1,L=_+2;r=Po(this,p,e,n,l,h,f,T,P,L),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let y=m,v=m+1,_=m+2;r=Po(this,o,e,n,l,h,f,y,v,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Tu(i,e,t,n,r,s,o,a){let c;if(e.side===fn?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===_i,a),c===null)return null;Io.copy(a),Io.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Io);return l<t.near||l>t.far?null:{distance:l,point:Io.clone(),object:i}}function Po(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,To),i.getVertexPosition(c,Ao),i.getVertexPosition(l,Co);let h=Tu(i,e,t,n,To,Ao,Co,gh);if(h){let f=new U;Ni.getBarycoord(gh,To,Ao,Co,f),r&&(h.uv=Ni.getInterpolatedAttribute(r,a,c,l,f,new be)),s&&(h.uv1=Ni.getInterpolatedAttribute(s,a,c,l,f,new be)),o&&(h.normal=Ni.getInterpolatedAttribute(o,a,c,l,f,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new U,materialIndex:0};Ni.getNormal(To,Ao,Co,d.normal),h.face=d,h.barycoord=f}return h}var tn=class i extends hn{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,u=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(f,2));function g(x,m,p,y,v,_,A,T,P,L,w){let M=_/P,I=A/L,O=_/2,G=A/2,K=T/2,Y=P+1,J=L+1,he=0,k=0,ae=new U;for(let ge=0;ge<J;ge++){let Ee=ge*I-G;for(let Xe=0;Xe<Y;Xe++){let Ze=Xe*M-O;ae[x]=Ze*y,ae[m]=Ee*v,ae[p]=K,l.push(ae.x,ae.y,ae.z),ae[x]=0,ae[m]=0,ae[p]=T>0?1:-1,h.push(ae.x,ae.y,ae.z),f.push(Xe/P),f.push(1-ge/L),he+=1}}for(let ge=0;ge<L;ge++)for(let Ee=0;Ee<P;Ee++){let Xe=d+Ee+Y*ge,Ze=d+Ee+Y*(ge+1),je=d+(Ee+1)+Y*(ge+1),qe=d+(Ee+1)+Y*ge;c.push(Xe,Ze,qe),c.push(Ze,je,qe),k+=6}a.addGroup(u,k,w),u+=k,d+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function hr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=hr(i[t]);for(let r in n)e[r]=n[r]}return e}function Au(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Al(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var _f={clone:hr,merge:gn},Cu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ru=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cu,this.fragmentShader=Ru,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hr(e.uniforms),this.uniformsGroups=Au(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Rs=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new U,xh=new be,_h=new be,rn=class extends Rs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ko*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ec*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(Ec*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,xh,_h),t.subVectors(_h,xh)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ec*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Nr=-90,Fr=1,Jo=class extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new rn(Nr,Fr,e,t);r.layers=this.layers,this.add(r);let s=new rn(Nr,Fr,e,t);s.layers=this.layers,this.add(s);let o=new rn(Nr,Fr,e,t);o.layers=this.layers,this.add(o);let a=new rn(Nr,Fr,e,t);a.layers=this.layers,this.add(a);let c=new rn(Nr,Fr,e,t);c.layers=this.layers,this.add(c);let l=new rn(Nr,Fr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Is=class extends bn{constructor(e=[],t=cr,n,r,s,o,a,c,l,h){super(e,t,n,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$o=class extends ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Is(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new tn(5,5,5),s=new Jn({name:"CubemapFromEquirect",uniforms:hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Ei});s.uniforms.tEquirect.value=t;let o=new pt(r,s),a=t.minFilter;return t.minFilter===Gi&&(t.minFilter=Zn),new Jo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},$t=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Iu={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;l.inputState.pinching&&d>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Iu)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ps=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new et(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Mi=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ko=class extends bn{constructor(e=null,t=1,n=1,r,s,o,a,c,l=An,h=An,f,d){super(null,o,a,c,l,h,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ls=class extends Tn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Or=new Ct,yh=new Ct,Lo=[],vh=new ri,Pu=new Ct,ms=new pt,gs=new Bi,nr=class extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Pu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Or),vh.copy(e.boundingBox).applyMatrix4(Or),this.boundingBox.union(vh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Or),gs.copy(e.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(gs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(n),e.ray.intersectsSphere(gs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Or),yh.multiplyMatrices(n,Or),ms.matrixWorld=yh,ms.raycast(e,Lo);for(let o=0,a=Lo.length;o<a;o++){let c=Lo[o];c.instanceId=s,c.object=this,t.push(c)}Lo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ko(new Float32Array(r*this.count),r,this.count,Pa,Kn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yc=new U,Lu=new U,Du=new at,ni=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Yc.subVectors(n,t).cross(Lu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Yc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Du.getNormalMatrix(e),r=this.coplanarPoint(Yc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new Bi,Uu=new be(.5,.5),Do=new U,Wr=class{constructor(e=new ni,t=new ni,n=new ni,r=new ni,s=new ni,o=new ni){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yn,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],f=s[5],d=s[6],u=s[7],g=s[8],x=s[9],m=s[10],p=s[11],y=s[12],v=s[13],_=s[14],A=s[15];if(r[0].setComponents(l-o,u-h,p-g,A-y).normalize(),r[1].setComponents(l+o,u+h,p+g,A+y).normalize(),r[2].setComponents(l+a,u+f,p+x,A+v).normalize(),r[3].setComponents(l-a,u-f,p-x,A-v).normalize(),n)r[4].setComponents(c,d,m,_).normalize(),r[5].setComponents(l-c,u-d,p-m,A-_).normalize();else if(r[4].setComponents(l-c,u-d,p-m,A-_).normalize(),t===Yn)r[5].setComponents(l+c,u+d,p+m,A+_).normalize();else if(t===ws)r[5].setComponents(c,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){Ki.center.set(0,0,0);let t=Uu.distanceTo(e.center);return Ki.radius=.7071067811865476+t,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Do.x=r.normal.x>0?e.max.x:e.min.x,Do.y=r.normal.y>0?e.max.y:e.min.y,Do.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Do)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var wi=class extends bn{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ds=class extends bn{constructor(e,t,n=Wi,r,s,o,a=An,c=An,l,h=zr,f=1){if(h!==zr&&h!==Kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,r,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Us=class extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Q=class i extends hn{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],d=[],u=[],g=0,x=[],m=n/2,p=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new bt(f,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(u,2));function y(){let _=new U,A=new U,T=0,P=(t-e)/n;for(let L=0;L<=s;L++){let w=[],M=L/s,I=M*(t-e)+e;for(let O=0;O<=r;O++){let G=O/r,K=G*c+a,Y=Math.sin(K),J=Math.cos(K);A.x=I*Y,A.y=-M*n+m,A.z=I*J,f.push(A.x,A.y,A.z),_.set(Y,P,J).normalize(),d.push(_.x,_.y,_.z),u.push(G,1-M),w.push(g++)}x.push(w)}for(let L=0;L<r;L++)for(let w=0;w<s;w++){let M=x[w][L],I=x[w+1][L],O=x[w+1][L+1],G=x[w][L+1];(e>0||w!==0)&&(h.push(M,I,G),T+=3),(t>0||w!==s-1)&&(h.push(I,O,G),T+=3)}l.addGroup(p,T,0),p+=T}function v(_){let A=g,T=new be,P=new U,L=0,w=_===!0?e:t,M=_===!0?1:-1;for(let O=1;O<=r;O++)f.push(0,m*M,0),d.push(0,M,0),u.push(.5,.5),g++;let I=g;for(let O=0;O<=r;O++){let K=O/r*c+a,Y=Math.cos(K),J=Math.sin(K);P.x=w*J,P.y=m*M,P.z=w*Y,f.push(P.x,P.y,P.z),d.push(0,M,0),T.x=Y*.5+.5,T.y=J*.5*M+.5,u.push(T.x,T.y),g++}for(let O=0;O<r;O++){let G=A+O,K=I+O;_===!0?h.push(K,K+1,G):h.push(K+1,K,G),L+=3}l.addGroup(p,L,_===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Lt=class i extends Q{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},kr=class i extends hn{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),l(n),h(),this.setAttribute("position",new bt(s,3)),this.setAttribute("normal",new bt(s.slice(),3)),this.setAttribute("uv",new bt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new U,_=new U,A=new U;for(let T=0;T<t.length;T+=3)u(t[T+0],v),u(t[T+1],_),u(t[T+2],A),c(v,_,A,y)}function c(y,v,_,A){let T=A+1,P=[];for(let L=0;L<=T;L++){P[L]=[];let w=y.clone().lerp(_,L/T),M=v.clone().lerp(_,L/T),I=T-L;for(let O=0;O<=I;O++)O===0&&L===T?P[L][O]=w:P[L][O]=w.clone().lerp(M,O/I)}for(let L=0;L<T;L++)for(let w=0;w<2*(T-L)-1;w++){let M=Math.floor(w/2);w%2===0?(d(P[L][M+1]),d(P[L+1][M]),d(P[L][M])):(d(P[L][M+1]),d(P[L+1][M+1]),d(P[L+1][M]))}}function l(y){let v=new U;for(let _=0;_<s.length;_+=3)v.x=s[_+0],v.y=s[_+1],v.z=s[_+2],v.normalize().multiplyScalar(y),s[_+0]=v.x,s[_+1]=v.y,s[_+2]=v.z}function h(){let y=new U;for(let v=0;v<s.length;v+=3){y.x=s[v+0],y.y=s[v+1],y.z=s[v+2];let _=m(y)/2/Math.PI+.5,A=p(y)/Math.PI+.5;o.push(_,1-A)}g(),f()}function f(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],A=o[y+4],T=Math.max(v,_,A),P=Math.min(v,_,A);T>.9&&P<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function u(y,v){let _=y*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){let y=new U,v=new U,_=new U,A=new U,T=new be,P=new be,L=new be;for(let w=0,M=0;w<s.length;w+=9,M+=6){y.set(s[w+0],s[w+1],s[w+2]),v.set(s[w+3],s[w+4],s[w+5]),_.set(s[w+6],s[w+7],s[w+8]),T.set(o[M+0],o[M+1]),P.set(o[M+2],o[M+3]),L.set(o[M+4],o[M+5]),A.copy(y).add(v).add(_).divideScalar(3);let I=m(A);x(T,M+0,y,I),x(P,M+2,v,I),x(L,M+4,_,I)}}function x(y,v,_,A){A<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let h=n[r],d=n[r+1]-h,u=(o-h)/d;return(r+u)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new be:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],s=[],o=[],a=new U,c=new Ct;for(let u=0;u<=e;u++){let g=u/e;r[u]=this.getTangentAt(g,new U)}s[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(r[u-1],r[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ut(r[u-1].dot(r[u]),-1,1));s[u].applyMatrix4(c.makeRotationAxis(a,g))}o[u].crossVectors(r[u],s[u])}if(t===!0){let u=Math.acos(ut(s[0].dot(s[e]),-1,1));u/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(u=-u);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],u*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Xr=class extends On{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new be){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},jo=class extends Xr{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Cl(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,f){let d=(o-s)/l-(a-s)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,u*=h,r(o,a,d,u)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var Uo=new U,Zc=new Cl,Jc=new Cl,$c=new Cl,Qo=class extends On{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(Uo.subVectors(r[0],r[1]).add(r[0]),l=Uo);let f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Uo.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Uo),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Zc.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,g,x,m),Jc.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,g,x,m),$c.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Zc.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Jc.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),$c.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set(Zc.calc(c),Jc.calc(c),$c.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bh(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function Nu(i,e){let t=1-i;return t*t*e}function Fu(i,e){return 2*(1-i)*i*e}function Ou(i,e){return i*i*e}function ys(i,e,t,n){return Nu(i,e)+Fu(i,t)+Ou(i,n)}function Bu(i,e){let t=1-i;return t*t*t*e}function zu(i,e){let t=1-i;return 3*t*t*i*e}function Vu(i,e){return 3*(1-i)*i*i*e}function Hu(i,e){return i*i*i*e}function vs(i,e,t,n,r){return Bu(i,e)+zu(i,t)+Vu(i,n)+Hu(i,r)}var Ns=class extends On{constructor(e=new be,t=new be,n=new be,r=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new be){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(vs(e,r.x,s.x,o.x,a.x),vs(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ea=class extends On{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(vs(e,r.x,s.x,o.x,a.x),vs(e,r.y,s.y,o.y,a.y),vs(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fs=class extends On{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends On{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Os=class extends On{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(ys(e,r.x,s.x,o.x),ys(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends On{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(ys(e,r.x,s.x,o.x),ys(e,r.y,s.y,o.y),ys(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bs=class extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(bh(a,c.x,l.x,h.x,f.x),bh(a,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new be().fromArray(r))}return this}},rl=Object.freeze({__proto__:null,ArcCurve:jo,CatmullRomCurve3:Qo,CubicBezierCurve:Ns,CubicBezierCurve3:ea,EllipseCurve:Xr,LineCurve:Fs,LineCurve3:ta,QuadraticBezierCurve:Os,QuadraticBezierCurve3:na,SplineCurve:Bs}),ia=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new rl[r.type]().fromJSON(r))}return this}},zs=class extends ia{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Fs(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Os(this.currentPoint.clone(),new be(e,t),new be(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Ns(this.currentPoint.clone(),new be(e,t),new be(n,r),new be(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Bs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){let l=new Xr(e,t,n,r,s,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Cn=class extends zs{constructor(e){super(e),this.uuid=jr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new zs().fromJSON(r))}return this}};function Gu(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=yf(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=Yu(i,e,s,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,f=-1/0;for(let d=t;d<r;d+=t){let u=i[d],g=i[d+1];u<a&&(a=u),g<c&&(c=g),u>h&&(h=u),g>f&&(f=g)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return Vs(s,o,t,a,c,l,0),o}function yf(i,e,t,n,r){let s;if(r===rd(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Mh(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Mh(o/n|0,i[o],i[o+1],s);return s&&qr(s,s.next)&&(Gs(s),s=s.next),s}function ir(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(qr(t,t.next)||kt(t.prev,t,t.next)===0)){if(Gs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Vs(i,e,t,n,r,s,o){if(!i)return;!o&&s&&ju(i,n,r,s);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?ku(i,n,r,s):Wu(i)){e.push(c.i,i.i,l.i),Gs(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Xu(ir(i),e),Vs(i,e,t,n,r,s,2)):o===2&&qu(i,e,t,n,r,s):Vs(ir(i),e,t,n,r,s,1);break}}}function Wu(i){let e=i.prev,t=i,n=i.next;if(kt(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(r,s,o),f=Math.min(a,c,l),d=Math.max(r,s,o),u=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=u&&_s(r,a,s,c,o,l,g.x,g.y)&&kt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ku(i,e,t,n){let r=i.prev,s=i,o=i.next;if(kt(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,h=r.y,f=s.y,d=o.y,u=Math.min(a,c,l),g=Math.min(h,f,d),x=Math.max(a,c,l),m=Math.max(h,f,d),p=sl(u,g,e,t,n),y=sl(x,m,e,t,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=p&&_&&_.z<=y;){if(v.x>=u&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&_s(a,h,c,f,l,d,v.x,v.y)&&kt(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=u&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&_s(a,h,c,f,l,d,_.x,_.y)&&kt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=u&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&_s(a,h,c,f,l,d,v.x,v.y)&&kt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=u&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&_s(a,h,c,f,l,d,_.x,_.y)&&kt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Xu(i,e){let t=i;do{let n=t.prev,r=t.next.next;!qr(n,r)&&bf(n,t,t.next,r)&&Hs(n,r)&&Hs(r,n)&&(e.push(n.i,t.i,r.i),Gs(t),Gs(t.next),t=i=r),t=t.next}while(t!==i);return ir(t)}function qu(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&td(o,a)){let c=Mf(o,a);o=ir(o,o.next),c=ir(c,c.next),Vs(o,e,t,n,r,s,0),Vs(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Yu(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=yf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(ed(l))}r.sort(Zu);for(let s=0;s<r.length;s++)t=Ju(r[s],t);return t}function Zu(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Ju(i,e){let t=$u(i,e);if(!t)return e;let n=Mf(t,i);return ir(n,n.next),ir(t,t.next)}function $u(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(qr(i,t))return t;do{if(qr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&vf(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){let f=Math.abs(r-t.y)/(n-t.x);Hs(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&Ku(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function Ku(i,e){return kt(i.prev,i,e.prev)<0&&kt(e.next,i,i.next)<0}function ju(i,e,t,n){let r=i;do r.z===0&&(r.z=sl(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Qu(r)}function Qu(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function sl(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ed(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function vf(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function _s(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&vf(i,e,t,n,r,s,o,a)}function td(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!nd(i,e)&&(Hs(i,e)&&Hs(e,i)&&id(i,e)&&(kt(i.prev,i,e.prev)||kt(i,e.prev,e))||qr(i,e)&&kt(i.prev,i,i.next)>0&&kt(e.prev,e,e.next)>0)}function kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function qr(i,e){return i.x===e.x&&i.y===e.y}function bf(i,e,t,n){let r=Fo(kt(i,e,t)),s=Fo(kt(i,e,n)),o=Fo(kt(t,n,i)),a=Fo(kt(t,n,e));return!!(r!==s&&o!==a||r===0&&No(i,t,e)||s===0&&No(i,n,e)||o===0&&No(t,i,n)||a===0&&No(t,e,n))}function No(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Fo(i){return i>0?1:i<0?-1:0}function nd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&bf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Hs(i,e){return kt(i.prev,i,i.next)<0?kt(i,e,i.next)>=0&&kt(i,i.prev,e)>=0:kt(i,e,i.prev)<0||kt(i,i.next,e)<0}function id(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Mf(i,e){let t=ol(i.i,i.x,i.y),n=ol(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Mh(i,e,t,n){let r=ol(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Gs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ol(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rd(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var al=class{static triangulate(e,t,n=2){return Gu(e,t,n)}},Qi=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];wh(e),Sh(n,e);let o=e.length;t.forEach(wh);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,Sh(n,t[c]);let a=al.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function wh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Sh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Rn=class i extends hn{constructor(e=new Cn([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new bt(r,3)),this.setAttribute("uv",new bt(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:sd,v,_=!1,A,T,P,L;p&&(v=p.getSpacedPoints(h),_=!0,d=!1,A=p.computeFrenetFrames(h,!1),T=new U,P=new U,L=new U),d||(m=0,u=0,g=0,x=0);let w=a.extractPoints(l),M=w.shape,I=w.holes;if(!Qi.isClockWise(M)){M=M.reverse();for(let ue=0,le=I.length;ue<le;ue++){let re=I[ue];Qi.isClockWise(re)&&(I[ue]=re.reverse())}}function G(ue){let re=10000000000000001e-36,te=ue[0];for(let ye=1;ye<=ue.length;ye++){let ce=ye%ue.length,xe=ue[ce],ke=xe.x-te.x,Je=xe.y-te.y,E=ke*ke+Je*Je,b=Math.max(Math.abs(xe.x),Math.abs(xe.y),Math.abs(te.x),Math.abs(te.y)),V=re*b*b;if(E<=V){ue.splice(ce,1),ye--;continue}te=xe}}G(M),I.forEach(G);let K=I.length,Y=M;for(let ue=0;ue<K;ue++){let le=I[ue];M=M.concat(le)}function J(ue,le,re){return le||console.error("THREE.ExtrudeGeometry: vec does not exist"),ue.clone().addScaledVector(le,re)}let he=M.length;function k(ue,le,re){let te,ye,ce,xe=ue.x-le.x,ke=ue.y-le.y,Je=re.x-ue.x,E=re.y-ue.y,b=xe*xe+ke*ke,V=xe*E-ke*Je;if(Math.abs(V)>Number.EPSILON){let X=Math.sqrt(b),pe=Math.sqrt(Je*Je+E*E),j=le.x-ke/X,Fe=le.y+xe/X,we=re.x-E/pe,Oe=re.y+Je/pe,Ne=((we-j)*E-(Oe-Fe)*Je)/(xe*E-ke*Je);te=j+xe*Ne-ue.x,ye=Fe+ke*Ne-ue.y;let ve=te*te+ye*ye;if(ve<=2)return new be(te,ye);ce=Math.sqrt(ve/2)}else{let X=!1;xe>Number.EPSILON?Je>Number.EPSILON&&(X=!0):xe<-Number.EPSILON?Je<-Number.EPSILON&&(X=!0):Math.sign(ke)===Math.sign(E)&&(X=!0),X?(te=-ke,ye=xe,ce=Math.sqrt(b)):(te=xe,ye=ke,ce=Math.sqrt(b/2))}return new be(te/ce,ye/ce)}let ae=[];for(let ue=0,le=Y.length,re=le-1,te=ue+1;ue<le;ue++,re++,te++)re===le&&(re=0),te===le&&(te=0),ae[ue]=k(Y[ue],Y[re],Y[te]);let ge=[],Ee,Xe=ae.concat();for(let ue=0,le=K;ue<le;ue++){let re=I[ue];Ee=[];for(let te=0,ye=re.length,ce=ye-1,xe=te+1;te<ye;te++,ce++,xe++)ce===ye&&(ce=0),xe===ye&&(xe=0),Ee[te]=k(re[te],re[ce],re[xe]);ge.push(Ee),Xe=Xe.concat(Ee)}let Ze;if(m===0)Ze=Qi.triangulateShape(Y,I);else{let ue=[],le=[];for(let re=0;re<m;re++){let te=re/m,ye=u*Math.cos(te*Math.PI/2),ce=g*Math.sin(te*Math.PI/2)+x;for(let xe=0,ke=Y.length;xe<ke;xe++){let Je=J(Y[xe],ae[xe],ce);He(Je.x,Je.y,-ye),te===0&&ue.push(Je)}for(let xe=0,ke=K;xe<ke;xe++){let Je=I[xe];Ee=ge[xe];let E=[];for(let b=0,V=Je.length;b<V;b++){let X=J(Je[b],Ee[b],ce);He(X.x,X.y,-ye),te===0&&E.push(X)}te===0&&le.push(E)}}Ze=Qi.triangulateShape(ue,le)}let je=Ze.length,qe=g+x;for(let ue=0;ue<he;ue++){let le=d?J(M[ue],Xe[ue],qe):M[ue];_?(P.copy(A.normals[0]).multiplyScalar(le.x),T.copy(A.binormals[0]).multiplyScalar(le.y),L.copy(v[0]).add(P).add(T),He(L.x,L.y,L.z)):He(le.x,le.y,0)}for(let ue=1;ue<=h;ue++)for(let le=0;le<he;le++){let re=d?J(M[le],Xe[le],qe):M[le];_?(P.copy(A.normals[ue]).multiplyScalar(re.x),T.copy(A.binormals[ue]).multiplyScalar(re.y),L.copy(v[ue]).add(P).add(T),He(L.x,L.y,L.z)):He(re.x,re.y,f/h*ue)}for(let ue=m-1;ue>=0;ue--){let le=ue/m,re=u*Math.cos(le*Math.PI/2),te=g*Math.sin(le*Math.PI/2)+x;for(let ye=0,ce=Y.length;ye<ce;ye++){let xe=J(Y[ye],ae[ye],te);He(xe.x,xe.y,f+re)}for(let ye=0,ce=I.length;ye<ce;ye++){let xe=I[ye];Ee=ge[ye];for(let ke=0,Je=xe.length;ke<Je;ke++){let E=J(xe[ke],Ee[ke],te);_?He(E.x,E.y+v[h-1].y,v[h-1].x+re):He(E.x,E.y,f+re)}}}ie(),fe();function ie(){let ue=r.length/3;if(d){let le=0,re=he*le;for(let te=0;te<je;te++){let ye=Ze[te];Ue(ye[2]+re,ye[1]+re,ye[0]+re)}le=h+m*2,re=he*le;for(let te=0;te<je;te++){let ye=Ze[te];Ue(ye[0]+re,ye[1]+re,ye[2]+re)}}else{for(let le=0;le<je;le++){let re=Ze[le];Ue(re[2],re[1],re[0])}for(let le=0;le<je;le++){let re=Ze[le];Ue(re[0]+he*h,re[1]+he*h,re[2]+he*h)}}n.addGroup(ue,r.length/3-ue,0)}function fe(){let ue=r.length/3,le=0;Me(Y,le),le+=Y.length;for(let re=0,te=I.length;re<te;re++){let ye=I[re];Me(ye,le),le+=ye.length}n.addGroup(ue,r.length/3-ue,1)}function Me(ue,le){let re=ue.length;for(;--re>=0;){let te=re,ye=re-1;ye<0&&(ye=ue.length-1);for(let ce=0,xe=h+m*2;ce<xe;ce++){let ke=he*ce,Je=he*(ce+1),E=le+te+ke,b=le+ye+ke,V=le+ye+Je,X=le+te+Je;rt(E,b,V,X)}}}function He(ue,le,re){c.push(ue),c.push(le),c.push(re)}function Ue(ue,le,re){vt(ue),vt(le),vt(re);let te=r.length/3,ye=y.generateTopUV(n,r,te-3,te-2,te-1);R(ye[0]),R(ye[1]),R(ye[2])}function rt(ue,le,re,te){vt(ue),vt(le),vt(te),vt(le),vt(re),vt(te);let ye=r.length/3,ce=y.generateSideWallUV(n,r,ye-6,ye-3,ye-2,ye-1);R(ce[0]),R(ce[1]),R(ce[3]),R(ce[1]),R(ce[2]),R(ce[3])}function vt(ue){r.push(c[ue*3+0]),r.push(c[ue*3+1]),r.push(c[ue*3+2])}function R(ue){s.push(ue.x),s.push(ue.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return od(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new rl[r.type]().fromJSON(r)),new i(n,e.options)}},sd={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[r*3],h=e[r*3+1];return[new be(s,o),new be(a,c),new be(l,h)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[r*3],u=e[r*3+1],g=e[r*3+2],x=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new be(o,1-c),new be(l,1-f),new be(d,1-g),new be(x,1-p)]:[new be(a,1-c),new be(h,1-f),new be(u,1-g),new be(m,1-p)]}};function od(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Bn=class i extends kr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},oi=class i extends hn{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ut(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/t,f=new U,d=new be,u=new U,g=new U,x=new U,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,u.x=p*1,u.y=-m,u.z=p*0,x.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),c.push(u.x,u.y,u.z),x.copy(g)}for(let y=0;y<=t;y++){let v=n+y*h*r,_=Math.sin(v),A=Math.cos(v);for(let T=0;T<=e.length-1;T++){f.x=e[T].x*_,f.y=e[T].y,f.z=e[T].x*A,o.push(f.x,f.y,f.z),d.x=y/t,d.y=T/(e.length-1),a.push(d.x,d.y);let P=c[3*T+0]*_,L=c[3*T+1],w=c[3*T+0]*A;l.push(P,L,w)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let _=v+y*e.length,A=_,T=_+e.length,P=_+e.length+1,L=_+1;s.push(A,T,L),s.push(P,L,T)}this.setIndex(s),this.setAttribute("position",new bt(o,3)),this.setAttribute("uv",new bt(a,2)),this.setAttribute("normal",new bt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Ws=class i extends kr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},wt=class i extends hn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,h=c+1,f=e/a,d=t/c,u=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*d-o;for(let v=0;v<l;v++){let _=v*f-s;g.push(_,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let v=y+l*p,_=y+l*(p+1),A=y+1+l*(p+1),T=y+1+l*p;u.push(v,_,T),u.push(_,A,T)}this.setIndex(u),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(x,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ks=class i extends hn{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],c=[],l=[],h=[],f=e,d=(t-e)/r,u=new U,g=new be;for(let x=0;x<=r;x++){for(let m=0;m<=n;m++){let p=s+m/n*o;u.x=f*Math.cos(p),u.y=f*Math.sin(p),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,h.push(g.x,g.y)}f+=d}for(let x=0;x<r;x++){let m=x*(n+1);for(let p=0;p<n;p++){let y=p+m,v=y,_=y+n+1,A=y+n+2,T=y+1;a.push(v,_,T),a.push(_,A,T)}}this.setIndex(a),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(l,3)),this.setAttribute("uv",new bt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ze=class i extends hn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new U,d=new U,u=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let y=[],v=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){let T=A/t;f.x=-e*Math.cos(r+T*s)*Math.sin(o+v*a),f.y=e*Math.cos(o+v*a),f.z=e*Math.sin(r+T*s)*Math.sin(o+v*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(T+_,1-v),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let v=h[p][y+1],_=h[p][y],A=h[p+1][y],T=h[p+1][y+1];(p!==0||o>0)&&u.push(v,_,T),(p!==n-1||c<Math.PI)&&u.push(_,A,T)}this.setIndex(u),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(x,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Xs=class i extends kr{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],r=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,r,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},mt=class i extends hn{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],c=[],l=[],h=new U,f=new U,d=new U;for(let u=0;u<=n;u++)for(let g=0;g<=r;g++){let x=g/r*s,m=u/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=r;g++){let x=(r+1)*u+g-1,m=(r+1)*(u-1)+g-1,p=(r+1)*(u-1)+g,y=(r+1)*u+g;o.push(x,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new bt(a,3)),this.setAttribute("normal",new bt(c,3)),this.setAttribute("uv",new bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Si=class extends si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ro,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rr=class extends Si{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},qs=class extends si{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new et(16777215),this.specular=new et(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ro,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Ks,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var sr=class extends si{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ro,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Ks,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ra=class extends si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sa=class extends si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Oo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ad(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var or=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oa=class extends or{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qc,endingEnd:Qc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case el:s=e,a=2*t-n;break;case tl:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case el:o=e,c=2*n-t;break;case tl:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-u)*m+(1.5+u)*x+.5*g,_=u*m-u*x;for(let A=0;A!==a;++A)s[A]=p*o[h+A]+y*o[l+A]+v*o[c+A]+_*o[f+A];return s}},aa=class extends or{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(r-t),f=1-h;for(let d=0;d!==a;++d)s[d]=o[l+d]*f+o[c+d]*h;return s}},ca=class extends or{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},zn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Oo(t,this.TimeBufferType),this.values=Oo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Oo(e.times,Array),values:Oo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case bs:t=this.InterpolantFactoryMethodDiscrete;break;case Wo:t=this.InterpolantFactoryMethodLinear;break;case Bo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bs;case this.InterpolantFactoryMethodLinear:return Wo;case this.InterpolantFactoryMethodSmooth:return Bo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&ad(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Bo,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let f=a*n,d=f-n,u=f+n;for(let g=0;g!==n;++g){let x=t[f+g];if(x!==t[d+g]||x!==t[u+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let u=0;u!==n;++u)t[d+u]=t[f+u]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Wo;var zi=class extends zn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=bs;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var la=class extends zn{constructor(e,t,n,r){super(e,t,n,r)}};la.prototype.ValueTypeName="color";var ha=class extends zn{constructor(e,t,n,r){super(e,t,n,r)}};ha.prototype.ValueTypeName="number";var fa=class extends or{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)bi.slerpFlat(s,0,o,l-a,o,l,c);return s}},Ys=class extends zn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new fa(this.times,this.values,this.getValueSize(),e)}};Ys.prototype.ValueTypeName="quaternion";Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends zn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=bs;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var ua=class extends zn{constructor(e,t,n,r){super(e,t,n,r)}};ua.prototype.ValueTypeName="vector";var da=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],g=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},wf=new da,pa=class{constructor(e){this.manager=e!==void 0?e:wf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};pa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yr=class extends Kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Zs=class extends Yr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Kc=new Ct,Eh=new U,Th=new U,ma=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wr,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Eh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Eh),Th.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Th),t.updateMatrixWorld(),Kc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Kc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ah=new Ct,xs=new U,jc=new U,cl=class extends ma{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new Tt(2,1,1,1),new Tt(0,1,1,1),new Tt(3,1,1,1),new Tt(1,1,1,1),new Tt(3,0,1,1),new Tt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),xs.setFromMatrixPosition(e.matrixWorld),n.position.copy(xs),jc.copy(n.position),jc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(jc),n.updateMatrixWorld(),r.makeTranslation(-xs.x,-xs.y,-xs.z),Ah.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ah,n.coordinateSystem,n.reversedDepth)}},Js=class extends Yr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new cl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},$s=class extends Rs{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ll=class extends ma{constructor(){super(new $s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hi=class extends Yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new ll}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ga=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Rl="\\[\\]\\.:\\/",cd=new RegExp("["+Rl+"]","g"),Il="[^"+Rl+"]",ld="[^"+Rl.replace("\\.","")+"]",hd=/((?:WC+[\/:])*)/.source.replace("WC",Il),fd=/(WCOD+)?/.source.replace("WCOD",ld),ud=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Il),dd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Il),pd=new RegExp("^"+hd+fd+ud+dd+"$"),md=["material","materials","bones","map"],hl=class{constructor(e,t,n){let r=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cd,"")}static parseTrackName(e){let t=pd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);md.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=hl;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eg=new Float32Array(1);function Pl(i,e,t,n){let r=gd(n);switch(t){case vl:return i*e;case Pa:return i*e/r.components*r.byteLength;case La:return i*e/r.components*r.byteLength;case Ml:return i*e*2/r.components*r.byteLength;case Da:return i*e*2/r.components*r.byteLength;case bl:return i*e*3/r.components*r.byteLength;case Wn:return i*e*4/r.components*r.byteLength;case Ua:return i*e*4/r.components*r.byteLength;case eo:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case no:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fa:case Ba:return Math.max(i,16)*Math.max(e,8)/4;case Na:case Oa:return Math.max(i,8)*Math.max(e,8)/2;case za:case Va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ka:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Za:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ja:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ec:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case nc:case ic:case rc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sc:case oc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ac:case cc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gd(i){switch(i){case $n:case gl:return{byteLength:1,components:1};case Zr:case xl:case Jr:return{byteLength:2,components:1};case Ra:case Ia:return{byteLength:2,components:4};case Wi:case Ca:case Kn:return{byteLength:4,components:1};case _l:case yl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Yf(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function _d(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<f.length;u++){let g=f[d],x=f[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,g=f.length;u<g;u++){let x=f[u];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var yd=`#ifdef USE_ALPHAHASH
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
#endif`,ep=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
}`,ht={alphahash_fragment:yd,alphahash_pars_fragment:vd,alphamap_fragment:bd,alphamap_pars_fragment:Md,alphatest_fragment:wd,alphatest_pars_fragment:Sd,aomap_fragment:Ed,aomap_pars_fragment:Td,batching_pars_vertex:Ad,batching_vertex:Cd,begin_vertex:Rd,beginnormal_vertex:Id,bsdfs:Pd,iridescence_fragment:Ld,bumpmap_pars_fragment:Dd,clipping_planes_fragment:Ud,clipping_planes_pars_fragment:Nd,clipping_planes_pars_vertex:Fd,clipping_planes_vertex:Od,color_fragment:Bd,color_pars_fragment:zd,color_pars_vertex:Vd,color_vertex:Hd,common:Gd,cube_uv_reflection_fragment:Wd,defaultnormal_vertex:kd,displacementmap_pars_vertex:Xd,displacementmap_vertex:qd,emissivemap_fragment:Yd,emissivemap_pars_fragment:Zd,colorspace_fragment:Jd,colorspace_pars_fragment:$d,envmap_fragment:Kd,envmap_common_pars_fragment:jd,envmap_pars_fragment:Qd,envmap_pars_vertex:ep,envmap_physical_pars_fragment:fp,envmap_vertex:tp,fog_vertex:np,fog_pars_vertex:ip,fog_fragment:rp,fog_pars_fragment:sp,gradientmap_pars_fragment:op,lightmap_pars_fragment:ap,lights_lambert_fragment:cp,lights_lambert_pars_fragment:lp,lights_pars_begin:hp,lights_toon_fragment:up,lights_toon_pars_fragment:dp,lights_phong_fragment:pp,lights_phong_pars_fragment:mp,lights_physical_fragment:gp,lights_physical_pars_fragment:xp,lights_fragment_begin:_p,lights_fragment_maps:yp,lights_fragment_end:vp,logdepthbuf_fragment:bp,logdepthbuf_pars_fragment:Mp,logdepthbuf_pars_vertex:wp,logdepthbuf_vertex:Sp,map_fragment:Ep,map_pars_fragment:Tp,map_particle_fragment:Ap,map_particle_pars_fragment:Cp,metalnessmap_fragment:Rp,metalnessmap_pars_fragment:Ip,morphinstance_vertex:Pp,morphcolor_vertex:Lp,morphnormal_vertex:Dp,morphtarget_pars_vertex:Up,morphtarget_vertex:Np,normal_fragment_begin:Fp,normal_fragment_maps:Op,normal_pars_fragment:Bp,normal_pars_vertex:zp,normal_vertex:Vp,normalmap_pars_fragment:Hp,clearcoat_normal_fragment_begin:Gp,clearcoat_normal_fragment_maps:Wp,clearcoat_pars_fragment:kp,iridescence_pars_fragment:Xp,opaque_fragment:qp,packing:Yp,premultiplied_alpha_fragment:Zp,project_vertex:Jp,dithering_fragment:$p,dithering_pars_fragment:Kp,roughnessmap_fragment:jp,roughnessmap_pars_fragment:Qp,shadowmap_pars_fragment:em,shadowmap_pars_vertex:tm,shadowmap_vertex:nm,shadowmask_pars_fragment:im,skinbase_vertex:rm,skinning_pars_vertex:sm,skinning_vertex:om,skinnormal_vertex:am,specularmap_fragment:cm,specularmap_pars_fragment:lm,tonemapping_fragment:hm,tonemapping_pars_fragment:fm,transmission_fragment:um,transmission_pars_fragment:dm,uv_pars_fragment:pm,uv_pars_vertex:mm,uv_vertex:gm,worldpos_vertex:xm,background_vert:_m,background_frag:ym,backgroundCube_vert:vm,backgroundCube_frag:bm,cube_vert:Mm,cube_frag:wm,depth_vert:Sm,depth_frag:Em,distanceRGBA_vert:Tm,distanceRGBA_frag:Am,equirect_vert:Cm,equirect_frag:Rm,linedashed_vert:Im,linedashed_frag:Pm,meshbasic_vert:Lm,meshbasic_frag:Dm,meshlambert_vert:Um,meshlambert_frag:Nm,meshmatcap_vert:Fm,meshmatcap_frag:Om,meshnormal_vert:Bm,meshnormal_frag:zm,meshphong_vert:Vm,meshphong_frag:Hm,meshphysical_vert:Gm,meshphysical_frag:Wm,meshtoon_vert:km,meshtoon_frag:Xm,points_vert:qm,points_frag:Ym,shadow_vert:Zm,shadow_frag:Jm,sprite_vert:$m,sprite_frag:Km},Re={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},li={basic:{uniforms:gn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:gn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new et(0)}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:gn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:gn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:gn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new et(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:gn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:gn([Re.points,Re.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:gn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:gn([Re.common,Re.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:gn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:gn([Re.sprite,Re.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distanceRGBA:{uniforms:gn([Re.common,Re.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distanceRGBA_vert,fragmentShader:ht.distanceRGBA_frag},shadow:{uniforms:gn([Re.lights,Re.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};li.physical={uniforms:gn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var lc={r:0,b:0,g:0},fr=new Fn,jm=new Ct;function Qm(i,e,t,n,r,s,o){let a=new et(0),c=s===!0?0:1,l,h,f=null,d=0,u=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1,A=g(v);A===null?p(a,c):A&&A.isColor&&(p(A,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,_){let A=g(_);A&&(A.isCubeTexture||A.mapping===js)?(h===void 0&&(h=new pt(new tn(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:hr(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),fr.copy(_.backgroundRotation),fr.x*=-1,fr.y*=-1,fr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jm.makeRotationFromEuler(fr)),h.material.toneMapped=Mt.getTransfer(A.colorSpace)!==At,(f!==A||d!==A.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=A,d=A.version,u=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new pt(new wt(2,2),new Jn({name:"BackgroundMaterial",uniforms:hr(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Mt.getTransfer(A.colorSpace)!==At,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||d!==A.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=A,d=A.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(lc,Al(i)),n.buffers.color.setClear(lc.r,lc.g,lc.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:m,dispose:y}}function e0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,o=!1;function a(M,I,O,G,K){let Y=!1,J=f(G,O,I);s!==J&&(s=J,l(s.object)),Y=u(M,G,O,K),Y&&g(M,G,O,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,_(M,I,O,G),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,I,O){let G=O.wireframe===!0,K=n[M.id];K===void 0&&(K={},n[M.id]=K);let Y=K[I.id];Y===void 0&&(Y={},K[I.id]=Y);let J=Y[G];return J===void 0&&(J=d(c()),Y[G]=J),J}function d(M){let I=[],O=[],G=[];for(let K=0;K<t;K++)I[K]=0,O[K]=0,G[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:G,object:M,attributes:{},index:null}}function u(M,I,O,G){let K=s.attributes,Y=I.attributes,J=0,he=O.getAttributes();for(let k in he)if(he[k].location>=0){let ge=K[k],Ee=Y[k];if(Ee===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(Ee=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(Ee=M.instanceColor)),ge===void 0||ge.attribute!==Ee||Ee&&ge.data!==Ee.data)return!0;J++}return s.attributesNum!==J||s.index!==G}function g(M,I,O,G){let K={},Y=I.attributes,J=0,he=O.getAttributes();for(let k in he)if(he[k].location>=0){let ge=Y[k];ge===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(ge=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(ge=M.instanceColor));let Ee={};Ee.attribute=ge,ge&&ge.data&&(Ee.data=ge.data),K[k]=Ee,J++}s.attributes=K,s.attributesNum=J,s.index=G}function x(){let M=s.newAttributes;for(let I=0,O=M.length;I<O;I++)M[I]=0}function m(M){p(M,0)}function p(M,I){let O=s.newAttributes,G=s.enabledAttributes,K=s.attributeDivisors;O[M]=1,G[M]===0&&(i.enableVertexAttribArray(M),G[M]=1),K[M]!==I&&(i.vertexAttribDivisor(M,I),K[M]=I)}function y(){let M=s.newAttributes,I=s.enabledAttributes;for(let O=0,G=I.length;O<G;O++)I[O]!==M[O]&&(i.disableVertexAttribArray(O),I[O]=0)}function v(M,I,O,G,K,Y,J){J===!0?i.vertexAttribIPointer(M,I,O,K,Y):i.vertexAttribPointer(M,I,O,G,K,Y)}function _(M,I,O,G){x();let K=G.attributes,Y=O.getAttributes(),J=I.defaultAttributeValues;for(let he in Y){let k=Y[he];if(k.location>=0){let ae=K[he];if(ae===void 0&&(he==="instanceMatrix"&&M.instanceMatrix&&(ae=M.instanceMatrix),he==="instanceColor"&&M.instanceColor&&(ae=M.instanceColor)),ae!==void 0){let ge=ae.normalized,Ee=ae.itemSize,Xe=e.get(ae);if(Xe===void 0)continue;let Ze=Xe.buffer,je=Xe.type,qe=Xe.bytesPerElement,ie=je===i.INT||je===i.UNSIGNED_INT||ae.gpuType===Ca;if(ae.isInterleavedBufferAttribute){let fe=ae.data,Me=fe.stride,He=ae.offset;if(fe.isInstancedInterleavedBuffer){for(let Ue=0;Ue<k.locationSize;Ue++)p(k.location+Ue,fe.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ue=0;Ue<k.locationSize;Ue++)m(k.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let Ue=0;Ue<k.locationSize;Ue++)v(k.location+Ue,Ee/k.locationSize,je,ge,Me*qe,(He+Ee/k.locationSize*Ue)*qe,ie)}else{if(ae.isInstancedBufferAttribute){for(let fe=0;fe<k.locationSize;fe++)p(k.location+fe,ae.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let fe=0;fe<k.locationSize;fe++)m(k.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let fe=0;fe<k.locationSize;fe++)v(k.location+fe,Ee/k.locationSize,je,ge,Ee*qe,Ee/k.locationSize*fe*qe,ie)}}else if(J!==void 0){let ge=J[he];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(k.location,ge);break;case 3:i.vertexAttrib3fv(k.location,ge);break;case 4:i.vertexAttrib4fv(k.location,ge);break;default:i.vertexAttrib1fv(k.location,ge)}}}}y()}function A(){L();for(let M in n){let I=n[M];for(let O in I){let G=I[O];for(let K in G)h(G[K].object),delete G[K];delete I[O]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let O in I){let G=I[O];for(let K in G)h(G[K].object),delete G[K];delete I[O]}delete n[M.id]}function P(M){for(let I in n){let O=n[I];if(O[M.id]===void 0)continue;let G=O[M.id];for(let K in G)h(G[K].object),delete G[K];delete O[M.id]}}function L(){w(),o=!0,s!==r&&(s=r,l(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function t0(i,e,t){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function a(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];t.update(u,n,1)}function c(l,h,f,d){if(f===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function n0(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(P){return!(P!==Wn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let L=P===Jr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==$n&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Kn&&!L)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:A,maxSamples:T}}function i0(i){let e=this,t=null,n=0,r=!1,s=!1,o=new ni,a=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||r;return r=d,n=f.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{let y=s?0:n,v=y*4,_=p.clippingState||null;c.value=_,_=h(g,d,v,u);for(let A=0;A!==v;++A)_[A]=t[A];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,u,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=u+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=u;v!==x;++v,_+=4)o.copy(f[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function r0(i){let e=new WeakMap;function t(o,a){return a===Ea?o.mapping=cr:a===Ta&&(o.mapping=lr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ea||a===Ta)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new $o(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var es=4,Sf=[.125,.215,.35,.446,.526,.582],pr=20,Ll=new $s,Ef=new et,Dl=null,Ul=0,Nl=0,Fl=!1,dr=(1+Math.sqrt(5))/2,Qr=1/dr,Tf=[new U(-dr,Qr,0),new U(dr,Qr,0),new U(-Qr,0,dr),new U(Qr,0,dr),new U(0,dr,-Qr),new U(0,dr,Qr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],s0=new U,ns=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=s0}=s;Dl=this._renderer.getRenderTarget(),Ul=this._renderer.getActiveCubeFace(),Nl=this._renderer.getActiveMipmapLevel(),Fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dl,Ul,Nl),this._renderer.xr.enabled=Fl,e.scissorTest=!1,hc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cr||e.mapping===lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dl=this._renderer.getRenderTarget(),Ul=this._renderer.getActiveCubeFace(),Nl=this._renderer.getActiveMipmapLevel(),Fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Zn,minFilter:Zn,generateMipmaps:!1,type:Jr,format:Wn,colorSpace:tr,depthBuffer:!1},r=Af(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Af(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=o0(s)),this._blurMaterial=a0(s,e,t)}return r}_compileMaterial(e){let t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,Ll)}_sceneToCubeUV(e,t,n,r,s){let c=new rn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(Ef),f.toneMapping=Ti,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let x=new mn({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),m=new pt(new tn,x),p=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,p=!0):(x.color.copy(Ef),p=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[v],s.y,s.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[v],s.z)):(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[v]));let A=this._cubeSize;hc(r,_*A,v>2?A:0,A,A),f.setRenderTarget(r),p&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=u,f.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===cr||e.mapping===lr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new pt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;hc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ll)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Tf[(r-s-1)%Tf.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new pt(this._lodPlanes[r],l),d=l.uniforms,u=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*pr-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):pr;m>pr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${pr}`);let p=[],y=0;for(let P=0;P<pr;++P){let L=P/x,w=Math.exp(-L*L/2);p.push(w),P===0?y+=w:P<m&&(y+=2*w)}for(let P=0;P<p.length;P++)p[P]=p[P]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let _=this._sizeLods[r],A=3*_*(r>v-es?r-v+es:0),T=4*(this._cubeSize-_);hc(t,A,T,3*_,2*_),c.setRenderTarget(t),c.render(f,Ll)}};function o0(i){let e=[],t=[],n=[],r=i,s=i-es+1+Sf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>i-es?c=Sf[o-i+es-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*u),v=new Float32Array(m*g*u),_=new Float32Array(p*g*u);for(let T=0;T<u;T++){let P=T%3*2/3-1,L=T>2?0:-1,w=[P,L,0,P+2/3,L,0,P+2/3,L+1,0,P,L,0,P+2/3,L+1,0,P,L+1,0];y.set(w,x*g*T),v.set(d,m*g*T);let M=[T,T,T,T,T,T];_.set(M,p*g*T)}let A=new hn;A.setAttribute("position",new Tn(y,x)),A.setAttribute("uv",new Tn(v,m)),A.setAttribute("faceIndex",new Tn(_,p)),e.push(A),r>es&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Af(i,e,t){let n=new ii(i,e,t);return n.texture.mapping=js,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function a0(i,e,t){let n=new Float32Array(pr),r=new U(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:pr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ql(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Cf(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ql(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Rf(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ql(),fragmentShader:`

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
	`}function c0(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ea||c===Ta,h=c===cr||c===lr;if(l||h){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ns(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return l&&u&&u.height>0||h&&u&&r(u)?(t===null&&(t=new ns(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function l0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Vr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function h0(i,e,t,n){let r={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let u=s.get(d);u&&(e.remove(u),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let u in d)e.update(d[u],i.ARRAY_BUFFER)}function l(f){let d=[],u=f.index,g=f.attributes.position,x=0;if(u!==null){let y=u.array;x=u.version;for(let v=0,_=y.length;v<_;v+=3){let A=y[v+0],T=y[v+1],P=y[v+2];d.push(A,T,T,P,P,A)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let A=v+0,T=v+1,P=v+2;d.push(A,T,T,P,P,A)}}else return;let m=new(Tl(d)?Cs:As)(d,1);m.version=x;let p=s.get(f);p&&e.remove(p),s.set(f,m)}function h(f){let d=s.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function f0(i,e,t){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,u){i.drawElements(n,u,s,d*o),t.update(u,n,1)}function l(d,u,g){g!==0&&(i.drawElementsInstanced(n,u,s,d*o,g),t.update(u,n,g))}function h(d,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];t.update(m,n,1)}function f(d,u,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,u[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,s,d,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=u[y]*x[y];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function u0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function d0(i,e,t){let n=new WeakMap,r=new Tt;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let w=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;u===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*A*4*f),P=new Es(T,_,A,f);P.type=Kn,P.needsUpdate=!0;let L=v*4;for(let M=0;M<f;M++){let I=m[M],O=p[M],G=y[M],K=_*A*4*M;for(let Y=0;Y<I.count;Y++){let J=Y*L;u===!0&&(r.fromBufferAttribute(I,Y),T[K+J+0]=r.x,T[K+J+1]=r.y,T[K+J+2]=r.z,T[K+J+3]=0),g===!0&&(r.fromBufferAttribute(O,Y),T[K+J+4]=r.x,T[K+J+5]=r.y,T[K+J+6]=r.z,T[K+J+7]=0),x===!0&&(r.fromBufferAttribute(G,Y),T[K+J+8]=r.x,T[K+J+9]=r.y,T[K+J+10]=r.z,T[K+J+11]=G.itemSize===4?r.w:1)}}d={count:f,texture:P,size:new be(_,A)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let u=0;for(let x=0;x<l.length;x++)u+=l[x];let g=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function p0(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return f}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var Zf=new bn,If=new Ds(1,1),Jf=new Es,$f=new Yo,Kf=new Is,Pf=[],Lf=[],Df=new Float32Array(16),Uf=new Float32Array(9),Nf=new Float32Array(4);function rs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Pf[r];if(s===void 0&&(s=new Float32Array(r),Pf[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function uc(i,e){let t=Lf[e];t===void 0&&(t=new Int32Array(e),Lf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function m0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function g0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function x0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function _0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function y0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(sn(t,n))return;Nf.set(n),i.uniformMatrix2fv(this.addr,!1,Nf),on(t,n)}}function v0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(sn(t,n))return;Uf.set(n),i.uniformMatrix3fv(this.addr,!1,Uf),on(t,n)}}function b0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(sn(t,n))return;Df.set(n),i.uniformMatrix4fv(this.addr,!1,Df),on(t,n)}}function M0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function w0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function S0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function E0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function T0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function A0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function C0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function R0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function I0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(If.compareFunction=wl,s=If):s=Zf,t.setTexture2D(e||s,r)}function P0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||$f,r)}function L0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Kf,r)}function D0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Jf,r)}function U0(i){switch(i){case 5126:return m0;case 35664:return g0;case 35665:return x0;case 35666:return _0;case 35674:return y0;case 35675:return v0;case 35676:return b0;case 5124:case 35670:return M0;case 35667:case 35671:return w0;case 35668:case 35672:return S0;case 35669:case 35673:return E0;case 5125:return T0;case 36294:return A0;case 36295:return C0;case 36296:return R0;case 35678:case 36198:case 36298:case 36306:case 35682:return I0;case 35679:case 36299:case 36307:return P0;case 35680:case 36300:case 36308:case 36293:return L0;case 36289:case 36303:case 36311:case 36292:return D0}}function N0(i,e){i.uniform1fv(this.addr,e)}function F0(i,e){let t=rs(e,this.size,2);i.uniform2fv(this.addr,t)}function O0(i,e){let t=rs(e,this.size,3);i.uniform3fv(this.addr,t)}function B0(i,e){let t=rs(e,this.size,4);i.uniform4fv(this.addr,t)}function z0(i,e){let t=rs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function V0(i,e){let t=rs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function H0(i,e){let t=rs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function G0(i,e){i.uniform1iv(this.addr,e)}function W0(i,e){i.uniform2iv(this.addr,e)}function k0(i,e){i.uniform3iv(this.addr,e)}function X0(i,e){i.uniform4iv(this.addr,e)}function q0(i,e){i.uniform1uiv(this.addr,e)}function Y0(i,e){i.uniform2uiv(this.addr,e)}function Z0(i,e){i.uniform3uiv(this.addr,e)}function J0(i,e){i.uniform4uiv(this.addr,e)}function $0(i,e,t){let n=this.cache,r=e.length,s=uc(t,r);sn(n,s)||(i.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Zf,s[o])}function K0(i,e,t){let n=this.cache,r=e.length,s=uc(t,r);sn(n,s)||(i.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||$f,s[o])}function j0(i,e,t){let n=this.cache,r=e.length,s=uc(t,r);sn(n,s)||(i.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Kf,s[o])}function Q0(i,e,t){let n=this.cache,r=e.length,s=uc(t,r);sn(n,s)||(i.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Jf,s[o])}function e1(i){switch(i){case 5126:return N0;case 35664:return F0;case 35665:return O0;case 35666:return B0;case 35674:return z0;case 35675:return V0;case 35676:return H0;case 5124:case 35670:return G0;case 35667:case 35671:return W0;case 35668:case 35672:return k0;case 35669:case 35673:return X0;case 5125:return q0;case 36294:return Y0;case 36295:return Z0;case 36296:return J0;case 35678:case 36198:case 36298:case 36306:case 35682:return $0;case 35679:case 36299:case 36307:return K0;case 35680:case 36300:case 36308:case 36293:return j0;case 36289:case 36303:case 36311:case 36292:return Q0}}var Bl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=U0(t.type)}},zl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=e1(t.type)}},Vl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Ol=/(\w+)(\])?(\[|\.)?/g;function Ff(i,e){i.seq.push(e),i.map[e.id]=e}function t1(i,e,t){let n=i.name,r=n.length;for(Ol.lastIndex=0;;){let s=Ol.exec(n),o=Ol.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Ff(t,l===void 0?new Bl(a,i,e):new zl(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Vl(a),Ff(t,f)),t=f}}}var ts=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);t1(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Of(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var n1=37297,i1=0;function r1(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Bf=new at;function s1(i){Mt._getMatrix(Bf,Mt.workingColorSpace,i);let e=`mat3( ${Bf.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(i)){case Ms:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+r1(i.getShaderSource(e),a)}else return s}function o1(i,e){let t=s1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function a1(i,e){let t;switch(e){case Kh:t="Linear";break;case jh:t="Reinhard";break;case Qh:t="Cineon";break;case ef:t="ACESFilmic";break;case nf:t="AgX";break;case Sa:t="Neutral";break;case tf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var fc=new U;function c1(){Mt.getLuminanceCoefficients(fc);let i=fc.x.toFixed(4),e=fc.y.toFixed(4),t=fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function h1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function f1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function so(i){return i!==""}function Vf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var u1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hl(i){return i.replace(u1,p1)}var d1=new Map;function p1(i,e){let t=ht[e];if(t===void 0){let n=d1.get(e);if(n!==void 0)t=ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Hl(t)}var m1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gf(i){return i.replace(m1,g1)}function g1(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Wf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function x1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ul?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ih?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ai&&(e="SHADOWMAP_TYPE_VSM"),e}function _1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case cr:case lr:e="ENVMAP_TYPE_CUBE";break;case js:e="ENVMAP_TYPE_CUBE_UV";break}return e}function y1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===lr&&(e="ENVMAP_MODE_REFRACTION"),e}function v1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ks:e="ENVMAP_BLENDING_MULTIPLY";break;case Jh:e="ENVMAP_BLENDING_MIX";break;case $h:e="ENVMAP_BLENDING_ADD";break}return e}function b1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function M1(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=x1(t),l=_1(t),h=y1(t),f=v1(t),d=b1(t),u=l1(t),g=h1(s),x=r.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(so).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(so).join(`
`),p.length>0&&(p+=`
`)):(m=[Wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),p=[Wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?ht.tonemapping_pars_fragment:"",t.toneMapping!==Ti?a1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,o1("linearToOutputTexel",t.outputColorSpace),c1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(so).join(`
`)),o=Hl(o),o=Vf(o,t),o=Hf(o,t),a=Hl(a),a=Vf(a,t),a=Hf(a,t),o=Gf(o),a=Gf(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===El?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===El?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+m+o,_=y+p+a,A=Of(r,r.VERTEX_SHADER,v),T=Of(r,r.FRAGMENT_SHADER,_);r.attachShader(x,A),r.attachShader(x,T),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function P(I){if(i.debug.checkShaderErrors){let O=r.getProgramInfoLog(x)||"",G=r.getShaderInfoLog(A)||"",K=r.getShaderInfoLog(T)||"",Y=O.trim(),J=G.trim(),he=K.trim(),k=!0,ae=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,A,T);else{let ge=zf(r,A,"vertex"),Ee=zf(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Y+`
`+ge+`
`+Ee)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(J===""||he==="")&&(ae=!1);ae&&(I.diagnostics={runnable:k,programLog:Y,vertexShader:{log:J,prefix:m},fragmentShader:{log:he,prefix:p}})}r.deleteShader(A),r.deleteShader(T),L=new ts(r,x),w=f1(r,x)}let L;this.getUniforms=function(){return L===void 0&&P(this),L};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(x,n1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=i1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=T,this}var w1=0,Gl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wl(e),t.set(e,n)),n}},Wl=class{constructor(e){this.id=w1++,this.code=e,this.usedTimes=0}};function S1(i,e,t,n,r,s,o){let a=new Ts,c=new Gl,l=new Set,h=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures,u=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,M,I,O,G){let K=O.fog,Y=G.geometry,J=w.isMeshStandardMaterial?O.environment:null,he=(w.isMeshStandardMaterial?t:e).get(w.envMap||J),k=he&&he.mapping===js?he.image.height:null,ae=g[w.type];w.precision!==null&&(u=r.getMaxPrecision(w.precision),u!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",u,"instead."));let ge=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ee=ge!==void 0?ge.length:0,Xe=0;Y.morphAttributes.position!==void 0&&(Xe=1),Y.morphAttributes.normal!==void 0&&(Xe=2),Y.morphAttributes.color!==void 0&&(Xe=3);let Ze,je,qe,ie;if(ae){let Pe=li[ae];Ze=Pe.vertexShader,je=Pe.fragmentShader}else Ze=w.vertexShader,je=w.fragmentShader,c.update(w),qe=c.getVertexShaderID(w),ie=c.getFragmentShaderID(w);let fe=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),He=G.isInstancedMesh===!0,Ue=G.isBatchedMesh===!0,rt=!!w.map,vt=!!w.matcap,R=!!he,ue=!!w.aoMap,le=!!w.lightMap,re=!!w.bumpMap,te=!!w.normalMap,ye=!!w.displacementMap,ce=!!w.emissiveMap,xe=!!w.metalnessMap,ke=!!w.roughnessMap,Je=w.anisotropy>0,E=w.clearcoat>0,b=w.dispersion>0,V=w.iridescence>0,X=w.sheen>0,pe=w.transmission>0,j=Je&&!!w.anisotropyMap,Fe=E&&!!w.clearcoatMap,we=E&&!!w.clearcoatNormalMap,Oe=E&&!!w.clearcoatRoughnessMap,Ne=V&&!!w.iridescenceMap,ve=V&&!!w.iridescenceThicknessMap,Ce=X&&!!w.sheenColorMap,D=X&&!!w.sheenRoughnessMap,z=!!w.specularMap,F=!!w.specularColorMap,ne=!!w.specularIntensityMap,C=pe&&!!w.transmissionMap,W=pe&&!!w.thicknessMap,$=!!w.gradientMap,me=!!w.alphaMap,se=w.alphaTest>0,ee=!!w.alphaHash,N=!!w.extensions,oe=Ti;w.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(oe=i.toneMapping);let _e={shaderID:ae,shaderType:w.type,shaderName:w.name,vertexShader:Ze,fragmentShader:je,defines:w.defines,customVertexShaderID:qe,customFragmentShaderID:ie,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:u,batching:Ue,batchingColor:Ue&&G._colorsTexture!==null,instancing:He,instancingColor:He&&G.instanceColor!==null,instancingMorph:He&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:tr,alphaToCoverage:!!w.alphaToCoverage,map:rt,matcap:vt,envMap:R,envMapMode:R&&he.mapping,envMapCubeUVHeight:k,aoMap:ue,lightMap:le,bumpMap:re,normalMap:te,displacementMap:d&&ye,emissiveMap:ce,normalMapObjectSpace:te&&w.normalMapType===af,normalMapTangentSpace:te&&w.normalMapType===ro,metalnessMap:xe,roughnessMap:ke,anisotropy:Je,anisotropyMap:j,clearcoat:E,clearcoatMap:Fe,clearcoatNormalMap:we,clearcoatRoughnessMap:Oe,dispersion:b,iridescence:V,iridescenceMap:Ne,iridescenceThicknessMap:ve,sheen:X,sheenColorMap:Ce,sheenRoughnessMap:D,specularMap:z,specularColorMap:F,specularIntensityMap:ne,transmission:pe,transmissionMap:C,thicknessMap:W,gradientMap:$,opaque:w.transparent===!1&&w.blending===yi&&w.alphaToCoverage===!1,alphaMap:me,alphaTest:se,alphaHash:ee,combine:w.combine,mapUv:rt&&x(w.map.channel),aoMapUv:ue&&x(w.aoMap.channel),lightMapUv:le&&x(w.lightMap.channel),bumpMapUv:re&&x(w.bumpMap.channel),normalMapUv:te&&x(w.normalMap.channel),displacementMapUv:ye&&x(w.displacementMap.channel),emissiveMapUv:ce&&x(w.emissiveMap.channel),metalnessMapUv:xe&&x(w.metalnessMap.channel),roughnessMapUv:ke&&x(w.roughnessMap.channel),anisotropyMapUv:j&&x(w.anisotropyMap.channel),clearcoatMapUv:Fe&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:we&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:D&&x(w.sheenRoughnessMap.channel),specularMapUv:z&&x(w.specularMap.channel),specularColorMapUv:F&&x(w.specularColorMap.channel),specularIntensityMapUv:ne&&x(w.specularIntensityMap.channel),transmissionMapUv:C&&x(w.transmissionMap.channel),thicknessMapUv:W&&x(w.thicknessMap.channel),alphaMapUv:me&&x(w.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(te||Je),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!Y.attributes.uv&&(rt||me),fog:!!K,useFog:w.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Me,skinning:G.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Xe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:rt&&w.map.isVideoTexture===!0&&Mt.getTransfer(w.map.colorSpace)===At,decodeVideoTextureEmissive:ce&&w.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(w.emissiveMap.colorSpace)===At,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ci,flipSided:w.side===fn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:N&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(N&&w.extensions.multiDraw===!0||Ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return _e.vertexUv1s=l.has(1),_e.vertexUv2s=l.has(2),_e.vertexUv3s=l.has(3),l.clear(),_e}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)M.push(I),M.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(y(M,w),v(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function v(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){let M=g[w.type],I;if(M){let O=li[M];I=_f.clone(O.uniforms)}else I=w.uniforms;return I}function A(w,M){let I;for(let O=0,G=h.length;O<G;O++){let K=h[O];if(K.cacheKey===M){I=K,++I.usedTimes;break}}return I===void 0&&(I=new M1(i,M,w,s),h.push(I)),I}function T(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function P(w){c.remove(w)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:T,releaseShaderCache:P,programs:h,dispose:L}}function E1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function T1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function kf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xf(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f,d,u,g,x,m){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},i[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),e++,p}function a(f,d,u,g,x,m){let p=o(f,d,u,g,x,m);u.transmission>0?n.push(p):u.transparent===!0?r.push(p):t.push(p)}function c(f,d,u,g,x,m){let p=o(f,d,u,g,x,m);u.transmission>0?n.unshift(p):u.transparent===!0?r.unshift(p):t.unshift(p)}function l(f,d){t.length>1&&t.sort(f||T1),n.length>1&&n.sort(d||kf),r.length>1&&r.sort(d||kf)}function h(){for(let f=e,d=i.length;f<d;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function A1(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Xf,i.set(n,[o])):r>=s.length?(o=new Xf,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function C1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new et};break;case"SpotLight":t={position:new U,direction:new U,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function R1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var I1=0;function P1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function L1(i){let e=new C1,t=R1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let r=new U,s=new Ct,o=new Ct;function a(l){let h=0,f=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let u=0,g=0,x=0,m=0,p=0,y=0,v=0,_=0,A=0,T=0,P=0;l.sort(P1);for(let w=0,M=l.length;w<M;w++){let I=l[w],O=I.color,G=I.intensity,K=I.distance,Y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=O.r*G,f+=O.g*G,d+=O.b*G;else if(I.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(I.sh.coefficients[J],G);P++}else if(I.isDirectionalLight){let J=e.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let he=I.shadow,k=t.get(I);k.shadowIntensity=he.intensity,k.shadowBias=he.bias,k.shadowNormalBias=he.normalBias,k.shadowRadius=he.radius,k.shadowMapSize=he.mapSize,n.directionalShadow[u]=k,n.directionalShadowMap[u]=Y,n.directionalShadowMatrix[u]=I.shadow.matrix,y++}n.directional[u]=J,u++}else if(I.isSpotLight){let J=e.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(O).multiplyScalar(G),J.distance=K,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,n.spot[x]=J;let he=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,he.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[x]=he.matrix,I.castShadow){let k=t.get(I);k.shadowIntensity=he.intensity,k.shadowBias=he.bias,k.shadowNormalBias=he.normalBias,k.shadowRadius=he.radius,k.shadowMapSize=he.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=Y,_++}x++}else if(I.isRectAreaLight){let J=e.get(I);J.color.copy(O).multiplyScalar(G),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=J,m++}else if(I.isPointLight){let J=e.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),J.distance=I.distance,J.decay=I.decay,I.castShadow){let he=I.shadow,k=t.get(I);k.shadowIntensity=he.intensity,k.shadowBias=he.bias,k.shadowNormalBias=he.normalBias,k.shadowRadius=he.radius,k.shadowMapSize=he.mapSize,k.shadowCameraNear=he.camera.near,k.shadowCameraFar=he.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=I.shadow.matrix,v++}n.point[g]=J,g++}else if(I.isHemisphereLight){let J=e.get(I);J.skyColor.copy(I.color).multiplyScalar(G),J.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[p]=J,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==u||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==y||L.numPointShadows!==v||L.numSpotShadows!==_||L.numSpotMaps!==A||L.numLightProbes!==P)&&(n.directional.length=u,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=P,L.directionalLength=u,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=y,L.numPointShadows=v,L.numSpotShadows=_,L.numSpotMaps=A,L.numLightProbes=P,n.version=I1++)}function c(l,h){let f=0,d=0,u=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let v=l[p];if(v.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),f++}else if(v.isSpotLight){let _=n.spot[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),u++}else if(v.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function qf(i){let e=new L1(i),t=[],n=[];function r(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function D1(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new qf(i),e.set(r,[a])):s>=o.length?(a=new qf(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var U1=`void main() {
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
}`;function F1(i,e,t){let n=new Wr,r=new be,s=new be,o=new Tt,a=new ra({depthPacking:of}),c=new sa,l={},h=t.maxTextureSize,f={[_i]:fn,[fn]:_i,[ci]:ci},d=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:U1,fragmentShader:N1}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new hn;g.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new pt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ul;let p=this.type;this.render=function(T,P,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let w=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ei),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let G=p!==ai&&this.type===ai,K=p===ai&&this.type!==ai;for(let Y=0,J=T.length;Y<J;Y++){let he=T[Y],k=he.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let ae=k.getFrameExtents();if(r.multiply(ae),s.copy(k.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ae.x),r.x=s.x*ae.x,k.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ae.y),r.y=s.y*ae.y,k.mapSize.y=s.y)),k.map===null||G===!0||K===!0){let Ee=this.type!==ai?{minFilter:An,magFilter:An}:{};k.map!==null&&k.map.dispose(),k.map=new ii(r.x,r.y,Ee),k.map.texture.name=he.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let ge=k.getViewportCount();for(let Ee=0;Ee<ge;Ee++){let Xe=k.getViewport(Ee);o.set(s.x*Xe.x,s.y*Xe.y,s.x*Xe.z,s.y*Xe.w),O.viewport(o),k.updateMatrices(he,Ee),n=k.getFrustum(),_(P,L,k.camera,he,this.type)}k.isPointLightShadow!==!0&&this.type===ai&&y(k,L),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,M,I)};function y(T,P){let L=e.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ii(r.x,r.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(P,null,L,d,x,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(P,null,L,u,x,null)}function v(T,P,L,w){let M=null,I=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)M=I;else if(M=L.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let O=M.uuid,G=P.uuid,K=l[O];K===void 0&&(K={},l[O]=K);let Y=K[G];Y===void 0&&(Y=M.clone(),K[G]=Y,P.addEventListener("dispose",A)),M=Y}if(M.visible=P.visible,M.wireframe=P.wireframe,w===ai?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:f[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let O=i.properties.get(M);O.light=L}return M}function _(T,P,L,w,M){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===ai)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);let G=e.update(T),K=T.material;if(Array.isArray(K)){let Y=G.groups;for(let J=0,he=Y.length;J<he;J++){let k=Y[J],ae=K[k.materialIndex];if(ae&&ae.visible){let ge=v(T,ae,w,M);T.onBeforeShadow(i,T,P,L,G,ge,k),i.renderBufferDirect(L,null,G,ge,T,k),T.onAfterShadow(i,T,P,L,G,ge,k)}}}else if(K.visible){let Y=v(T,K,w,M);T.onBeforeShadow(i,T,P,L,G,Y,null),i.renderBufferDirect(L,null,G,Y,T,null),T.onAfterShadow(i,T,P,L,G,Y,null)}}let O=T.children;for(let G=0,K=O.length;G<K;G++)_(O[G],P,L,w,M)}function A(T){T.target.removeEventListener("dispose",A);for(let L in l){let w=l[L],M=T.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var O1={[xa]:_a,[ya]:Ma,[va]:wa,[er]:ba,[_a]:xa,[Ma]:ya,[wa]:va,[ba]:er};function B1(i,e){function t(){let C=!1,W=new Tt,$=null,me=new Tt(0,0,0,0);return{setMask:function(se){$!==se&&!C&&(i.colorMask(se,se,se,se),$=se)},setLocked:function(se){C=se},setClear:function(se,ee,N,oe,_e){_e===!0&&(se*=oe,ee*=oe,N*=oe),W.set(se,ee,N,oe),me.equals(W)===!1&&(i.clearColor(se,ee,N,oe),me.copy(W))},reset:function(){C=!1,$=null,me.set(-1,0,0,0)}}}function n(){let C=!1,W=!1,$=null,me=null,se=null;return{setReversed:function(ee){if(W!==ee){let N=e.get("EXT_clip_control");ee?N.clipControlEXT(N.LOWER_LEFT_EXT,N.ZERO_TO_ONE_EXT):N.clipControlEXT(N.LOWER_LEFT_EXT,N.NEGATIVE_ONE_TO_ONE_EXT),W=ee;let oe=se;se=null,this.setClear(oe)}},getReversed:function(){return W},setTest:function(ee){ee?fe(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(ee){$!==ee&&!C&&(i.depthMask(ee),$=ee)},setFunc:function(ee){if(W&&(ee=O1[ee]),me!==ee){switch(ee){case xa:i.depthFunc(i.NEVER);break;case _a:i.depthFunc(i.ALWAYS);break;case ya:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case va:i.depthFunc(i.EQUAL);break;case ba:i.depthFunc(i.GEQUAL);break;case Ma:i.depthFunc(i.GREATER);break;case wa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=ee}},setLocked:function(ee){C=ee},setClear:function(ee){se!==ee&&(W&&(ee=1-ee),i.clearDepth(ee),se=ee)},reset:function(){C=!1,$=null,me=null,se=null,W=!1}}}function r(){let C=!1,W=null,$=null,me=null,se=null,ee=null,N=null,oe=null,_e=null;return{setTest:function(Pe){C||(Pe?fe(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(Pe){W!==Pe&&!C&&(i.stencilMask(Pe),W=Pe)},setFunc:function(Pe,Le,lt){($!==Pe||me!==Le||se!==lt)&&(i.stencilFunc(Pe,Le,lt),$=Pe,me=Le,se=lt)},setOp:function(Pe,Le,lt){(ee!==Pe||N!==Le||oe!==lt)&&(i.stencilOp(Pe,Le,lt),ee=Pe,N=Le,oe=lt)},setLocked:function(Pe){C=Pe},setClear:function(Pe){_e!==Pe&&(i.clearStencil(Pe),_e=Pe)},reset:function(){C=!1,W=null,$=null,me=null,se=null,ee=null,N=null,oe=null,_e=null}}}let s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap,h={},f={},d=new WeakMap,u=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,A=null,T=null,P=new et(0,0,0),L=0,w=!1,M=null,I=null,O=null,G=null,K=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,he=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(k)[1]),J=he>=1):k.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),J=he>=2);let ae=null,ge={},Ee=i.getParameter(i.SCISSOR_BOX),Xe=i.getParameter(i.VIEWPORT),Ze=new Tt().fromArray(Ee),je=new Tt().fromArray(Xe);function qe(C,W,$,me){let se=new Uint8Array(4),ee=i.createTexture();i.bindTexture(C,ee),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let N=0;N<$;N++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(W,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,se):i.texImage2D(W+N,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,se);return ee}let ie={};ie[i.TEXTURE_2D]=qe(i.TEXTURE_2D,i.TEXTURE_2D,1),ie[i.TEXTURE_CUBE_MAP]=qe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[i.TEXTURE_2D_ARRAY]=qe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ie[i.TEXTURE_3D]=qe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(i.DEPTH_TEST),o.setFunc(er),re(!1),te(fl),fe(i.CULL_FACE),ue(Ei);function fe(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Me(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function He(C,W){return f[C]!==W?(i.bindFramebuffer(C,W),f[C]=W,C===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=W),C===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=W),!0):!1}function Ue(C,W){let $=u,me=!1;if(C){$=d.get(W),$===void 0&&($=[],d.set(W,$));let se=C.textures;if($.length!==se.length||$[0]!==i.COLOR_ATTACHMENT0){for(let ee=0,N=se.length;ee<N;ee++)$[ee]=i.COLOR_ATTACHMENT0+ee;$.length=se.length,me=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,me=!0);me&&i.drawBuffers($)}function rt(C){return g!==C?(i.useProgram(C),g=C,!0):!1}let vt={[Oi]:i.FUNC_ADD,[Lh]:i.FUNC_SUBTRACT,[Dh]:i.FUNC_REVERSE_SUBTRACT};vt[Uh]=i.MIN,vt[Nh]=i.MAX;let R={[Fh]:i.ZERO,[Oh]:i.ONE,[Bh]:i.SRC_COLOR,[zo]:i.SRC_ALPHA,[kh]:i.SRC_ALPHA_SATURATE,[Gh]:i.DST_COLOR,[Vh]:i.DST_ALPHA,[zh]:i.ONE_MINUS_SRC_COLOR,[Vo]:i.ONE_MINUS_SRC_ALPHA,[Wh]:i.ONE_MINUS_DST_COLOR,[Hh]:i.ONE_MINUS_DST_ALPHA,[Xh]:i.CONSTANT_COLOR,[qh]:i.ONE_MINUS_CONSTANT_COLOR,[Yh]:i.CONSTANT_ALPHA,[Zh]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(C,W,$,me,se,ee,N,oe,_e,Pe){if(C===Ei){x===!0&&(Me(i.BLEND),x=!1);return}if(x===!1&&(fe(i.BLEND),x=!0),C!==Ph){if(C!==m||Pe!==w){if((p!==Oi||_!==Oi)&&(i.blendEquation(i.FUNC_ADD),p=Oi,_=Oi),Pe)switch(C){case yi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ar:i.blendFunc(i.ONE,i.ONE);break;case dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}y=null,v=null,A=null,T=null,P.set(0,0,0),L=0,m=C,w=Pe}return}se=se||W,ee=ee||$,N=N||me,(W!==p||se!==_)&&(i.blendEquationSeparate(vt[W],vt[se]),p=W,_=se),($!==y||me!==v||ee!==A||N!==T)&&(i.blendFuncSeparate(R[$],R[me],R[ee],R[N]),y=$,v=me,A=ee,T=N),(oe.equals(P)===!1||_e!==L)&&(i.blendColor(oe.r,oe.g,oe.b,_e),P.copy(oe),L=_e),m=C,w=!1}function le(C,W){C.side===ci?Me(i.CULL_FACE):fe(i.CULL_FACE);let $=C.side===fn;W&&($=!$),re($),C.blending===yi&&C.transparent===!1?ue(Ei):ue(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),s.setMask(C.colorWrite);let me=C.stencilWrite;a.setTest(me),me&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ce(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(C){M!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),M=C)}function te(C){C!==Ch?(fe(i.CULL_FACE),C!==I&&(C===fl?i.cullFace(i.BACK):C===Rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),I=C}function ye(C){C!==O&&(J&&i.lineWidth(C),O=C)}function ce(C,W,$){C?(fe(i.POLYGON_OFFSET_FILL),(G!==W||K!==$)&&(i.polygonOffset(W,$),G=W,K=$)):Me(i.POLYGON_OFFSET_FILL)}function xe(C){C?fe(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function ke(C){C===void 0&&(C=i.TEXTURE0+Y-1),ae!==C&&(i.activeTexture(C),ae=C)}function Je(C,W,$){$===void 0&&(ae===null?$=i.TEXTURE0+Y-1:$=ae);let me=ge[$];me===void 0&&(me={type:void 0,texture:void 0},ge[$]=me),(me.type!==C||me.texture!==W)&&(ae!==$&&(i.activeTexture($),ae=$),i.bindTexture(C,W||ie[C]),me.type=C,me.texture=W)}function E(){let C=ge[ae];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function X(){try{i.texSubImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function pe(){try{i.texSubImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function we(){try{i.texStorage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Oe(){try{i.texStorage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Ne(){try{i.texImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ve(){try{i.texImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Ce(C){Ze.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Ze.copy(C))}function D(C){je.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),je.copy(C))}function z(C,W){let $=l.get(W);$===void 0&&($=new WeakMap,l.set(W,$));let me=$.get(C);me===void 0&&(me=i.getUniformBlockIndex(W,C.name),$.set(C,me))}function F(C,W){let me=l.get(W).get(C);c.get(W)!==me&&(i.uniformBlockBinding(W,me,C.__bindingPointIndex),c.set(W,me))}function ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ae=null,ge={},f={},d=new WeakMap,u=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,A=null,T=null,P=new et(0,0,0),L=0,w=!1,M=null,I=null,O=null,G=null,K=null,Ze.set(0,0,i.canvas.width,i.canvas.height),je.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:fe,disable:Me,bindFramebuffer:He,drawBuffers:Ue,useProgram:rt,setBlending:ue,setMaterial:le,setFlipSided:re,setCullFace:te,setLineWidth:ye,setPolygonOffset:ce,setScissorTest:xe,activeTexture:ke,bindTexture:Je,unbindTexture:E,compressedTexImage2D:b,compressedTexImage3D:V,texImage2D:Ne,texImage3D:ve,updateUBOMapping:z,uniformBlockBinding:F,texStorage2D:we,texStorage3D:Oe,texSubImage2D:X,texSubImage3D:pe,compressedTexSubImage2D:j,compressedTexSubImage3D:Fe,scissor:Ce,viewport:D,reset:ne}}function z1(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new be,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,b){return u?new OffscreenCanvas(E,b):Ss("canvas")}function x(E,b,V){let X=1,pe=Je(E);if((pe.width>V||pe.height>V)&&(X=V/Math.max(pe.width,pe.height)),X<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let j=Math.floor(X*pe.width),Fe=Math.floor(X*pe.height);f===void 0&&(f=g(j,Fe));let we=b?g(j,Fe):f;return we.width=j,we.height=Fe,we.getContext("2d").drawImage(E,0,0,j,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+j+"x"+Fe+")."),we}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(E,b,V,X,pe=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let j=b;if(b===i.RED&&(V===i.FLOAT&&(j=i.R32F),V===i.HALF_FLOAT&&(j=i.R16F),V===i.UNSIGNED_BYTE&&(j=i.R8)),b===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.R8UI),V===i.UNSIGNED_SHORT&&(j=i.R16UI),V===i.UNSIGNED_INT&&(j=i.R32UI),V===i.BYTE&&(j=i.R8I),V===i.SHORT&&(j=i.R16I),V===i.INT&&(j=i.R32I)),b===i.RG&&(V===i.FLOAT&&(j=i.RG32F),V===i.HALF_FLOAT&&(j=i.RG16F),V===i.UNSIGNED_BYTE&&(j=i.RG8)),b===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RG8UI),V===i.UNSIGNED_SHORT&&(j=i.RG16UI),V===i.UNSIGNED_INT&&(j=i.RG32UI),V===i.BYTE&&(j=i.RG8I),V===i.SHORT&&(j=i.RG16I),V===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGB8UI),V===i.UNSIGNED_SHORT&&(j=i.RGB16UI),V===i.UNSIGNED_INT&&(j=i.RGB32UI),V===i.BYTE&&(j=i.RGB8I),V===i.SHORT&&(j=i.RGB16I),V===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),V===i.UNSIGNED_INT&&(j=i.RGBA32UI),V===i.BYTE&&(j=i.RGBA8I),V===i.SHORT&&(j=i.RGBA16I),V===i.INT&&(j=i.RGBA32I)),b===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),b===i.RGBA){let Fe=pe?Ms:Mt.getTransfer(X);V===i.FLOAT&&(j=i.RGBA32F),V===i.HALF_FLOAT&&(j=i.RGBA16F),V===i.UNSIGNED_BYTE&&(j=Fe===At?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function _(E,b){let V;return E?b===null||b===Wi||b===$r?V=i.DEPTH24_STENCIL8:b===Kn?V=i.DEPTH32F_STENCIL8:b===Zr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Wi||b===$r?V=i.DEPTH_COMPONENT24:b===Kn?V=i.DEPTH_COMPONENT32F:b===Zr&&(V=i.DEPTH_COMPONENT16),V}function A(E,b){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==An&&E.minFilter!==Zn?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function T(E){let b=E.target;b.removeEventListener("dispose",T),L(b),b.isVideoTexture&&h.delete(b)}function P(E){let b=E.target;b.removeEventListener("dispose",P),M(b)}function L(E){let b=n.get(E);if(b.__webglInit===void 0)return;let V=E.source,X=d.get(V);if(X){let pe=X[b.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&w(E),Object.keys(X).length===0&&d.delete(V)}n.remove(E)}function w(E){let b=n.get(E);i.deleteTexture(b.__webglTexture);let V=E.source,X=d.get(V);delete X[b.__cacheKey],o.memory.textures--}function M(E){let b=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(b.__webglFramebuffer[X]))for(let pe=0;pe<b.__webglFramebuffer[X].length;pe++)i.deleteFramebuffer(b.__webglFramebuffer[X][pe]);else i.deleteFramebuffer(b.__webglFramebuffer[X]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[X])}else{if(Array.isArray(b.__webglFramebuffer))for(let X=0;X<b.__webglFramebuffer.length;X++)i.deleteFramebuffer(b.__webglFramebuffer[X]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let X=0;X<b.__webglColorRenderbuffer.length;X++)b.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[X]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let V=E.textures;for(let X=0,pe=V.length;X<pe;X++){let j=n.get(V[X]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(V[X])}n.remove(E)}let I=0;function O(){I=0}function G(){let E=I;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),I+=1,E}function K(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function Y(E,b){let V=n.get(E);if(E.isVideoTexture&&xe(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let X=E.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(V,E,b);return}}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+b)}function J(E,b){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){ie(V,E,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+b)}function he(E,b){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){ie(V,E,b);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+b)}function k(E,b){let V=n.get(E);if(E.version>0&&V.__version!==E.version){fe(V,E,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+b)}let ae={[Ho]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[Go]:i.MIRRORED_REPEAT},ge={[An]:i.NEAREST,[rf]:i.NEAREST_MIPMAP_NEAREST,[Qs]:i.NEAREST_MIPMAP_LINEAR,[Zn]:i.LINEAR,[Aa]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},Ee={[cf]:i.NEVER,[pf]:i.ALWAYS,[lf]:i.LESS,[wl]:i.LEQUAL,[hf]:i.EQUAL,[df]:i.GEQUAL,[ff]:i.GREATER,[uf]:i.NOTEQUAL};function Xe(E,b){if(b.type===Kn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Zn||b.magFilter===Aa||b.magFilter===Qs||b.magFilter===Gi||b.minFilter===Zn||b.minFilter===Aa||b.minFilter===Qs||b.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ae[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ae[b.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ae[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ge[b.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ge[b.minFilter]),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ee[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===An||b.minFilter!==Qs&&b.minFilter!==Gi||b.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ze(E,b){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",T));let X=b.source,pe=d.get(X);pe===void 0&&(pe={},d.set(X,pe));let j=K(b);if(j!==E.__cacheKey){pe[j]===void 0&&(pe[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),pe[j].usedTimes++;let Fe=pe[E.__cacheKey];Fe!==void 0&&(pe[E.__cacheKey].usedTimes--,Fe.usedTimes===0&&w(b)),E.__cacheKey=j,E.__webglTexture=pe[j].texture}return V}function je(E,b,V){return Math.floor(Math.floor(E/V)/b)}function qe(E,b,V,X){let j=E.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,V,X,b.data);else{j.sort((ve,Ce)=>ve.start-Ce.start);let Fe=0;for(let ve=1;ve<j.length;ve++){let Ce=j[Fe],D=j[ve],z=Ce.start+Ce.count,F=je(D.start,b.width,4),ne=je(Ce.start,b.width,4);D.start<=z+1&&F===ne&&je(D.start+D.count-1,b.width,4)===F?Ce.count=Math.max(Ce.count,D.start+D.count-Ce.start):(++Fe,j[Fe]=D)}j.length=Fe+1;let we=i.getParameter(i.UNPACK_ROW_LENGTH),Oe=i.getParameter(i.UNPACK_SKIP_PIXELS),Ne=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let ve=0,Ce=j.length;ve<Ce;ve++){let D=j[ve],z=Math.floor(D.start/4),F=Math.ceil(D.count/4),ne=z%b.width,C=Math.floor(z/b.width),W=F,$=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,C),t.texSubImage2D(i.TEXTURE_2D,0,ne,C,W,$,V,X,b.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,we),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Oe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function ie(E,b,V){let X=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(X=i.TEXTURE_3D);let pe=Ze(E,b),j=b.source;t.bindTexture(X,E.__webglTexture,i.TEXTURE0+V);let Fe=n.get(j);if(j.version!==Fe.__version||pe===!0){t.activeTexture(i.TEXTURE0+V);let we=Mt.getPrimaries(Mt.workingColorSpace),Oe=b.colorSpace===Ai?null:Mt.getPrimaries(b.colorSpace),Ne=b.colorSpace===Ai||we===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let ve=x(b.image,!1,r.maxTextureSize);ve=ke(b,ve);let Ce=s.convert(b.format,b.colorSpace),D=s.convert(b.type),z=v(b.internalFormat,Ce,D,b.colorSpace,b.isVideoTexture);Xe(X,b);let F,ne=b.mipmaps,C=b.isVideoTexture!==!0,W=Fe.__version===void 0||pe===!0,$=j.dataReady,me=A(b,ve);if(b.isDepthTexture)z=_(b.format===Kr,b.type),W&&(C?t.texStorage2D(i.TEXTURE_2D,1,z,ve.width,ve.height):t.texImage2D(i.TEXTURE_2D,0,z,ve.width,ve.height,0,Ce,D,null));else if(b.isDataTexture)if(ne.length>0){C&&W&&t.texStorage2D(i.TEXTURE_2D,me,z,ne[0].width,ne[0].height);for(let se=0,ee=ne.length;se<ee;se++)F=ne[se],C?$&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,F.width,F.height,Ce,D,F.data):t.texImage2D(i.TEXTURE_2D,se,z,F.width,F.height,0,Ce,D,F.data);b.generateMipmaps=!1}else C?(W&&t.texStorage2D(i.TEXTURE_2D,me,z,ve.width,ve.height),$&&qe(b,ve,Ce,D)):t.texImage2D(i.TEXTURE_2D,0,z,ve.width,ve.height,0,Ce,D,ve.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){C&&W&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,z,ne[0].width,ne[0].height,ve.depth);for(let se=0,ee=ne.length;se<ee;se++)if(F=ne[se],b.format!==Wn)if(Ce!==null)if(C){if($)if(b.layerUpdates.size>0){let N=Pl(F.width,F.height,b.format,b.type);for(let oe of b.layerUpdates){let _e=F.data.subarray(oe*N/F.data.BYTES_PER_ELEMENT,(oe+1)*N/F.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,oe,F.width,F.height,1,Ce,_e)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,F.width,F.height,ve.depth,Ce,F.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,z,F.width,F.height,ve.depth,0,F.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else C?$&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,F.width,F.height,ve.depth,Ce,D,F.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,z,F.width,F.height,ve.depth,0,Ce,D,F.data)}else{C&&W&&t.texStorage2D(i.TEXTURE_2D,me,z,ne[0].width,ne[0].height);for(let se=0,ee=ne.length;se<ee;se++)F=ne[se],b.format!==Wn?Ce!==null?C?$&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,F.width,F.height,Ce,F.data):t.compressedTexImage2D(i.TEXTURE_2D,se,z,F.width,F.height,0,F.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):C?$&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,F.width,F.height,Ce,D,F.data):t.texImage2D(i.TEXTURE_2D,se,z,F.width,F.height,0,Ce,D,F.data)}else if(b.isDataArrayTexture)if(C){if(W&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,z,ve.width,ve.height,ve.depth),$)if(b.layerUpdates.size>0){let se=Pl(ve.width,ve.height,b.format,b.type);for(let ee of b.layerUpdates){let N=ve.data.subarray(ee*se/ve.data.BYTES_PER_ELEMENT,(ee+1)*se/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,ve.width,ve.height,1,Ce,D,N)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Ce,D,ve.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,z,ve.width,ve.height,ve.depth,0,Ce,D,ve.data);else if(b.isData3DTexture)C?(W&&t.texStorage3D(i.TEXTURE_3D,me,z,ve.width,ve.height,ve.depth),$&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Ce,D,ve.data)):t.texImage3D(i.TEXTURE_3D,0,z,ve.width,ve.height,ve.depth,0,Ce,D,ve.data);else if(b.isFramebufferTexture){if(W)if(C)t.texStorage2D(i.TEXTURE_2D,me,z,ve.width,ve.height);else{let se=ve.width,ee=ve.height;for(let N=0;N<me;N++)t.texImage2D(i.TEXTURE_2D,N,z,se,ee,0,Ce,D,null),se>>=1,ee>>=1}}else if(ne.length>0){if(C&&W){let se=Je(ne[0]);t.texStorage2D(i.TEXTURE_2D,me,z,se.width,se.height)}for(let se=0,ee=ne.length;se<ee;se++)F=ne[se],C?$&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Ce,D,F):t.texImage2D(i.TEXTURE_2D,se,z,Ce,D,F);b.generateMipmaps=!1}else if(C){if(W){let se=Je(ve);t.texStorage2D(i.TEXTURE_2D,me,z,se.width,se.height)}$&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,D,ve)}else t.texImage2D(i.TEXTURE_2D,0,z,Ce,D,ve);m(b)&&p(X),Fe.__version=j.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function fe(E,b,V){if(b.image.length!==6)return;let X=Ze(E,b),pe=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+V);let j=n.get(pe);if(pe.version!==j.__version||X===!0){t.activeTexture(i.TEXTURE0+V);let Fe=Mt.getPrimaries(Mt.workingColorSpace),we=b.colorSpace===Ai?null:Mt.getPrimaries(b.colorSpace),Oe=b.colorSpace===Ai||Fe===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let Ne=b.isCompressedTexture||b.image[0].isCompressedTexture,ve=b.image[0]&&b.image[0].isDataTexture,Ce=[];for(let ee=0;ee<6;ee++)!Ne&&!ve?Ce[ee]=x(b.image[ee],!0,r.maxCubemapSize):Ce[ee]=ve?b.image[ee].image:b.image[ee],Ce[ee]=ke(b,Ce[ee]);let D=Ce[0],z=s.convert(b.format,b.colorSpace),F=s.convert(b.type),ne=v(b.internalFormat,z,F,b.colorSpace),C=b.isVideoTexture!==!0,W=j.__version===void 0||X===!0,$=pe.dataReady,me=A(b,D);Xe(i.TEXTURE_CUBE_MAP,b);let se;if(Ne){C&&W&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,ne,D.width,D.height);for(let ee=0;ee<6;ee++){se=Ce[ee].mipmaps;for(let N=0;N<se.length;N++){let oe=se[N];b.format!==Wn?z!==null?C?$&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,N,0,0,oe.width,oe.height,z,oe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,N,ne,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):C?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,N,0,0,oe.width,oe.height,z,F,oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,N,ne,oe.width,oe.height,0,z,F,oe.data)}}}else{if(se=b.mipmaps,C&&W){se.length>0&&me++;let ee=Je(Ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,ne,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ve){C?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ce[ee].width,Ce[ee].height,z,F,Ce[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ne,Ce[ee].width,Ce[ee].height,0,z,F,Ce[ee].data);for(let N=0;N<se.length;N++){let _e=se[N].image[ee].image;C?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,N+1,0,0,_e.width,_e.height,z,F,_e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,N+1,ne,_e.width,_e.height,0,z,F,_e.data)}}else{C?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,z,F,Ce[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ne,z,F,Ce[ee]);for(let N=0;N<se.length;N++){let oe=se[N];C?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,N+1,0,0,z,F,oe.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,N+1,ne,z,F,oe.image[ee])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),j.__version=pe.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Me(E,b,V,X,pe,j){let Fe=s.convert(V.format,V.colorSpace),we=s.convert(V.type),Oe=v(V.internalFormat,Fe,we,V.colorSpace),Ne=n.get(b),ve=n.get(V);if(ve.__renderTarget=b,!Ne.__hasExternalTextures){let Ce=Math.max(1,b.width>>j),D=Math.max(1,b.height>>j);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,j,Oe,Ce,D,b.depth,0,Fe,we,null):t.texImage2D(pe,j,Oe,Ce,D,0,Fe,we,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),ce(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,pe,ve.__webglTexture,0,ye(b)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,pe,ve.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(E,b,V){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer){let X=b.depthTexture,pe=X&&X.isDepthTexture?X.type:null,j=_(b.stencilBuffer,pe),Fe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=ye(b);ce(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,j,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,j,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,j,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Fe,i.RENDERBUFFER,E)}else{let X=b.textures;for(let pe=0;pe<X.length;pe++){let j=X[pe],Fe=s.convert(j.format,j.colorSpace),we=s.convert(j.type),Oe=v(j.internalFormat,Fe,we,j.colorSpace),Ne=ye(b);V&&ce(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,Oe,b.width,b.height):ce(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne,Oe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Oe,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(b.depthTexture);X.__renderTarget=b,(!X.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);let pe=X.__webglTexture,j=ye(b);if(b.depthTexture.format===zr)ce(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0);else if(b.depthTexture.format===Kr)ce(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function rt(E){let b=n.get(E),V=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let X=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),X){let pe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,X.removeEventListener("dispose",pe)};X.addEventListener("dispose",pe),b.__depthDisposeCallback=pe}b.__boundDepthTexture=X}if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let X=E.texture.mipmaps;X&&X.length>0?Ue(b.__webglFramebuffer[0],E):Ue(b.__webglFramebuffer,E)}else if(V){b.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[X]),b.__webglDepthbuffer[X]===void 0)b.__webglDepthbuffer[X]=i.createRenderbuffer(),He(b.__webglDepthbuffer[X],E,!1);else{let pe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,j)}}else{let X=E.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),He(b.__webglDepthbuffer,E,!1);else{let pe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(E,b,V){let X=n.get(E);b!==void 0&&Me(X.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&rt(E)}function R(E){let b=E.texture,V=n.get(E),X=n.get(b);E.addEventListener("dispose",P);let pe=E.textures,j=E.isWebGLCubeRenderTarget===!0,Fe=pe.length>1;if(Fe||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=b.version,o.memory.textures++),j){V.__webglFramebuffer=[];for(let we=0;we<6;we++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[we]=[];for(let Oe=0;Oe<b.mipmaps.length;Oe++)V.__webglFramebuffer[we][Oe]=i.createFramebuffer()}else V.__webglFramebuffer[we]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let we=0;we<b.mipmaps.length;we++)V.__webglFramebuffer[we]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Fe)for(let we=0,Oe=pe.length;we<Oe;we++){let Ne=n.get(pe[we]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&ce(E)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let we=0;we<pe.length;we++){let Oe=pe[we];V.__webglColorRenderbuffer[we]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[we]);let Ne=s.convert(Oe.format,Oe.colorSpace),ve=s.convert(Oe.type),Ce=v(Oe.internalFormat,Ne,ve,Oe.colorSpace,E.isXRRenderTarget===!0),D=ye(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,D,Ce,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,V.__webglColorRenderbuffer[we])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),He(V.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,b);for(let we=0;we<6;we++)if(b.mipmaps&&b.mipmaps.length>0)for(let Oe=0;Oe<b.mipmaps.length;Oe++)Me(V.__webglFramebuffer[we][Oe],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Oe);else Me(V.__webglFramebuffer[we],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);m(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let we=0,Oe=pe.length;we<Oe;we++){let Ne=pe[we],ve=n.get(Ne),Ce=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Ce=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ce,ve.__webglTexture),Xe(Ce,Ne),Me(V.__webglFramebuffer,E,Ne,i.COLOR_ATTACHMENT0+we,Ce,0),m(Ne)&&p(Ce)}t.unbindTexture()}else{let we=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(we=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,X.__webglTexture),Xe(we,b),b.mipmaps&&b.mipmaps.length>0)for(let Oe=0;Oe<b.mipmaps.length;Oe++)Me(V.__webglFramebuffer[Oe],E,b,i.COLOR_ATTACHMENT0,we,Oe);else Me(V.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,we,0);m(b)&&p(we),t.unbindTexture()}E.depthBuffer&&rt(E)}function ue(E){let b=E.textures;for(let V=0,X=b.length;V<X;V++){let pe=b[V];if(m(pe)){let j=y(E),Fe=n.get(pe).__webglTexture;t.bindTexture(j,Fe),p(j),t.unbindTexture()}}}let le=[],re=[];function te(E){if(E.samples>0){if(ce(E)===!1){let b=E.textures,V=E.width,X=E.height,pe=i.COLOR_BUFFER_BIT,j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=n.get(E),we=b.length>1;if(we)for(let Ne=0;Ne<b.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);let Oe=E.texture.mipmaps;Oe&&Oe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ne=0;Ne<b.length;Ne++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),we){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ne]);let ve=n.get(b[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ve,0)}i.blitFramebuffer(0,0,V,X,0,0,V,X,pe,i.NEAREST),c===!0&&(le.length=0,re.length=0,le.push(i.COLOR_ATTACHMENT0+Ne),E.depthBuffer&&E.resolveDepthBuffer===!1&&(le.push(j),re.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,re)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),we)for(let Ne=0;Ne<b.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ne]);let ve=n.get(b[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ye(E){return Math.min(r.maxSamples,E.samples)}function ce(E){let b=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function xe(E){let b=o.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function ke(E,b){let V=E.colorSpace,X=E.format,pe=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==tr&&V!==Ai&&(Mt.getTransfer(V)===At?(X!==Wn||pe!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function Je(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=O,this.setTexture2D=Y,this.setTexture2DArray=J,this.setTexture3D=he,this.setTextureCube=k,this.rebindTextures=vt,this.setupRenderTarget=R,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ce}function V1(i,e){function t(n,r=Ai){let s,o=Mt.getTransfer(r);if(n===$n)return i.UNSIGNED_BYTE;if(n===Ra)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ia)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_l)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gl)return i.BYTE;if(n===xl)return i.SHORT;if(n===Zr)return i.UNSIGNED_SHORT;if(n===Ca)return i.INT;if(n===Wi)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===Jr)return i.HALF_FLOAT;if(n===vl)return i.ALPHA;if(n===bl)return i.RGB;if(n===Wn)return i.RGBA;if(n===zr)return i.DEPTH_COMPONENT;if(n===Kr)return i.DEPTH_STENCIL;if(n===Pa)return i.RED;if(n===La)return i.RED_INTEGER;if(n===Ml)return i.RG;if(n===Da)return i.RG_INTEGER;if(n===Ua)return i.RGBA_INTEGER;if(n===eo||n===to||n===no||n===io)if(o===At)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===eo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===to)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===eo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===to)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Na||n===Fa||n===Oa||n===Ba)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Na)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ba)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===za||n===Va||n===Ha)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===za||n===Va)return o===At?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ha)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ga||n===Wa||n===ka||n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===ja||n===Qa||n===ec||n===tc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ga)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wa)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ka)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xa)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qa)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ya)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Za)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ja)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$a)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ka)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ja)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qa)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ec)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tc)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nc||n===ic||n===rc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===nc)return o===At?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ic)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sc||n===oc||n===ac||n===cc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===sc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===oc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ac)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var H1=`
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

}`,kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Us(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Jn({vertexShader:H1,fragmentShader:G1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new wt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xl=class extends vi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,g=null,x=typeof XRWebGLBinding<"u",m=new kl,p={},y=t.getContextAttributes(),v=null,_=null,A=[],T=[],P=new be,L=null,w=new rn;w.viewport=new Tt;let M=new rn;M.viewport=new Tt;let I=[w,M],O=new ga,G=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let fe=A[ie];return fe===void 0&&(fe=new Gr,A[ie]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(ie){let fe=A[ie];return fe===void 0&&(fe=new Gr,A[ie]=fe),fe.getGripSpace()},this.getHand=function(ie){let fe=A[ie];return fe===void 0&&(fe=new Gr,A[ie]=fe),fe.getHandSpace()};function Y(ie){let fe=T.indexOf(ie.inputSource);if(fe===-1)return;let Me=A[fe];Me!==void 0&&(Me.update(ie.inputSource,ie.frame,l||o),Me.dispatchEvent({type:ie.type,data:ie.inputSource}))}function J(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",J),r.removeEventListener("inputsourceschange",he);for(let ie=0;ie<A.length;ie++){let fe=T[ie];fe!==null&&(T[ie]=null,A[ie].disconnect(fe))}G=null,K=null,m.reset();for(let ie in p)delete p[ie];e.setRenderTarget(v),u=null,d=null,f=null,r=null,_=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){s=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){a=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ie){l=ie},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(ie){if(r=ie,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",J),r.addEventListener("inputsourceschange",he),y.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(P),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,He=null,Ue=null;y.depth&&(Ue=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=y.stencil?Kr:zr,He=y.stencil?$r:Wi);let rt={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(rt),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new ii(d.textureWidth,d.textureHeight,{format:Wn,type:$n,depthTexture:new Ds(d.textureWidth,d.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Me={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,t,Me),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new ii(u.framebufferWidth,u.framebufferHeight,{format:Wn,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),qe.setContext(r),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function he(ie){for(let fe=0;fe<ie.removed.length;fe++){let Me=ie.removed[fe],He=T.indexOf(Me);He>=0&&(T[He]=null,A[He].disconnect(Me))}for(let fe=0;fe<ie.added.length;fe++){let Me=ie.added[fe],He=T.indexOf(Me);if(He===-1){for(let rt=0;rt<A.length;rt++)if(rt>=T.length){T.push(Me),He=rt;break}else if(T[rt]===null){T[rt]=Me,He=rt;break}if(He===-1)break}let Ue=A[He];Ue&&Ue.connect(Me)}}let k=new U,ae=new U;function ge(ie,fe,Me){k.setFromMatrixPosition(fe.matrixWorld),ae.setFromMatrixPosition(Me.matrixWorld);let He=k.distanceTo(ae),Ue=fe.projectionMatrix.elements,rt=Me.projectionMatrix.elements,vt=Ue[14]/(Ue[10]-1),R=Ue[14]/(Ue[10]+1),ue=(Ue[9]+1)/Ue[5],le=(Ue[9]-1)/Ue[5],re=(Ue[8]-1)/Ue[0],te=(rt[8]+1)/rt[0],ye=vt*re,ce=vt*te,xe=He/(-re+te),ke=xe*-re;if(fe.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(ke),ie.translateZ(xe),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),Ue[10]===-1)ie.projectionMatrix.copy(fe.projectionMatrix),ie.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{let Je=vt+xe,E=R+xe,b=ye-ke,V=ce+(He-ke),X=ue*R/E*Je,pe=le*R/E*Je;ie.projectionMatrix.makePerspective(b,V,X,pe,Je,E),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function Ee(ie,fe){fe===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(fe.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(r===null)return;let fe=ie.near,Me=ie.far;m.texture!==null&&(m.depthNear>0&&(fe=m.depthNear),m.depthFar>0&&(Me=m.depthFar)),O.near=M.near=w.near=fe,O.far=M.far=w.far=Me,(G!==O.near||K!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),G=O.near,K=O.far),O.layers.mask=ie.layers.mask|6,w.layers.mask=O.layers.mask&3,M.layers.mask=O.layers.mask&5;let He=ie.parent,Ue=O.cameras;Ee(O,He);for(let rt=0;rt<Ue.length;rt++)Ee(Ue[rt],He);Ue.length===2?ge(O,w,M):O.projectionMatrix.copy(w.projectionMatrix),Xe(ie,O,He)};function Xe(ie,fe,Me){Me===null?ie.matrix.copy(fe.matrixWorld):(ie.matrix.copy(Me.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(fe.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(fe.projectionMatrix),ie.projectionMatrixInverse.copy(fe.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=ko*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(ie){c=ie,d!==null&&(d.fixedFoveation=ie),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=ie)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(ie){return p[ie]};let Ze=null;function je(ie,fe){if(h=fe.getViewerPose(l||o),g=fe,h!==null){let Me=h.views;u!==null&&(e.setRenderTargetFramebuffer(_,u.framebuffer),e.setRenderTarget(_));let He=!1;Me.length!==O.cameras.length&&(O.cameras.length=0,He=!0);for(let R=0;R<Me.length;R++){let ue=Me[R],le=null;if(u!==null)le=u.getViewport(ue);else{let te=f.getViewSubImage(d,ue);le=te.viewport,R===0&&(e.setRenderTargetTextures(_,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(_))}let re=I[R];re===void 0&&(re=new rn,re.layers.enable(R),re.viewport=new Tt,I[R]=re),re.matrix.fromArray(ue.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(ue.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(le.x,le.y,le.width,le.height),R===0&&(O.matrix.copy(re.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),He===!0&&O.cameras.push(re)}let Ue=r.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let R=f.getDepthInformation(Me[0]);R&&R.isValid&&R.texture&&m.init(R,r.renderState)}if(Ue&&Ue.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let R=0;R<Me.length;R++){let ue=Me[R].camera;if(ue){let le=p[ue];le||(le=new Us,p[ue]=le);let re=f.getCameraImage(ue);le.sourceTexture=re}}}}for(let Me=0;Me<A.length;Me++){let He=T[Me],Ue=A[Me];He!==null&&Ue!==void 0&&Ue.update(He,fe,l||o)}Ze&&Ze(ie,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),g=null}let qe=new Yf;qe.setAnimationLoop(je),this.setAnimationLoop=function(ie){Ze=ie},this.dispose=function(){}}},ur=new Fn,W1=new Ct;function k1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Al(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&u(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===fn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===fn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,ur.copy(_),ur.x*=-1,ur.y*=-1,ur.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),m.envMapRotation.value.setFromMatrix4(W1.makeRotationFromEuler(ur)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function X1(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let _=v.program;n.uniformBlockBinding(y,_)}function l(y,v){let _=r[y.id];_===void 0&&(g(y),_=h(y),r[y.id]=_,y.addEventListener("dispose",m));let A=v.program;n.updateUBOMapping(y,A);let T=e.render.frame;s[y.id]!==T&&(d(y),s[y.id]=T)}function h(y){let v=f();y.__bindingPointIndex=v;let _=i.createBuffer(),A=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=r[y.id],_=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,P=_.length;T<P;T++){let L=Array.isArray(_[T])?_[T]:[_[T]];for(let w=0,M=L.length;w<M;w++){let I=L[w];if(u(I,T,w,A)===!0){let O=I.__offset,G=Array.isArray(I.value)?I.value:[I.value],K=0;for(let Y=0;Y<G.length;Y++){let J=G[Y],he=x(J);typeof J=="number"||typeof J=="boolean"?(I.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,O+K,I.__data)):J.isMatrix3?(I.__data[0]=J.elements[0],I.__data[1]=J.elements[1],I.__data[2]=J.elements[2],I.__data[3]=0,I.__data[4]=J.elements[3],I.__data[5]=J.elements[4],I.__data[6]=J.elements[5],I.__data[7]=0,I.__data[8]=J.elements[6],I.__data[9]=J.elements[7],I.__data[10]=J.elements[8],I.__data[11]=0):(J.toArray(I.__data,K),K+=he.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,v,_,A){let T=y.value,P=v+"_"+_;if(A[P]===void 0)return typeof T=="number"||typeof T=="boolean"?A[P]=T:A[P]=T.clone(),!0;{let L=A[P];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return A[P]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function g(y){let v=y.uniforms,_=0,A=16;for(let P=0,L=v.length;P<L;P++){let w=Array.isArray(v[P])?v[P]:[v[P]];for(let M=0,I=w.length;M<I;M++){let O=w[M],G=Array.isArray(O.value)?O.value:[O.value];for(let K=0,Y=G.length;K<Y;K++){let J=G[K],he=x(J),k=_%A,ae=k%he.boundary,ge=k+ae;_+=ae,ge!==0&&A-ge<he.storage&&(_+=A-ge),O.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=he.storage}}}let T=_%A;return T>0&&(_+=A-T),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function p(){for(let y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var is=class{constructor(e={}){let{canvas:t=mf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,A=!1;this._outputColorSpace=Nn;let T=0,P=0,L=null,w=-1,M=null,I=new Tt,O=new Tt,G=null,K=new et(0),Y=0,J=t.width,he=t.height,k=1,ae=null,ge=null,Ee=new Tt(0,0,J,he),Xe=new Tt(0,0,J,he),Ze=!1,je=new Wr,qe=!1,ie=!1,fe=new Ct,Me=new U,He=new Tt,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function vt(){return L===null?k:1}let R=n;function ue(S,B){return t.getContext(S,B)}try{let S={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",$,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",se,!1),R===null){let B="webgl2";if(R=ue(B,S),R===null)throw ue(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let le,re,te,ye,ce,xe,ke,Je,E,b,V,X,pe,j,Fe,we,Oe,Ne,ve,Ce,D,z,F,ne;function C(){le=new l0(R),le.init(),z=new V1(R,le),re=new n0(R,le,e,z),te=new B1(R,le),re.reversedDepthBuffer&&d&&te.buffers.depth.setReversed(!0),ye=new u0(R),ce=new E1,xe=new z1(R,le,te,ce,re,z,ye),ke=new r0(_),Je=new c0(_),E=new _d(R),F=new e0(R,E),b=new h0(R,E,ye,F),V=new p0(R,b,E,ye),ve=new d0(R,re,xe),we=new i0(ce),X=new S1(_,ke,Je,le,re,F,we),pe=new k1(_,ce),j=new A1,Fe=new D1(le),Ne=new Qm(_,ke,Je,te,V,u,c),Oe=new F1(_,V,re),ne=new X1(R,ye,re,te),Ce=new t0(R,le,ye),D=new f0(R,le,ye),ye.programs=X.programs,_.capabilities=re,_.extensions=le,_.properties=ce,_.renderLists=j,_.shadowMap=Oe,_.state=te,_.info=ye}C();let W=new Xl(_,R);this.xr=W,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let S=le.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=le.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(S){S!==void 0&&(k=S,this.setSize(J,he,!1))},this.getSize=function(S){return S.set(J,he)},this.setSize=function(S,B,q=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=S,he=B,t.width=Math.floor(S*k),t.height=Math.floor(B*k),q===!0&&(t.style.width=S+"px",t.style.height=B+"px"),this.setViewport(0,0,S,B)},this.getDrawingBufferSize=function(S){return S.set(J*k,he*k).floor()},this.setDrawingBufferSize=function(S,B,q){J=S,he=B,k=q,t.width=Math.floor(S*q),t.height=Math.floor(B*q),this.setViewport(0,0,S,B)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(Ee)},this.setViewport=function(S,B,q,Z){S.isVector4?Ee.set(S.x,S.y,S.z,S.w):Ee.set(S,B,q,Z),te.viewport(I.copy(Ee).multiplyScalar(k).round())},this.getScissor=function(S){return S.copy(Xe)},this.setScissor=function(S,B,q,Z){S.isVector4?Xe.set(S.x,S.y,S.z,S.w):Xe.set(S,B,q,Z),te.scissor(O.copy(Xe).multiplyScalar(k).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(S){te.setScissorTest(Ze=S)},this.setOpaqueSort=function(S){ae=S},this.setTransparentSort=function(S){ge=S},this.getClearColor=function(S){return S.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(S=!0,B=!0,q=!0){let Z=0;if(S){let H=!1;if(L!==null){let Se=L.texture.format;H=Se===Ua||Se===Da||Se===La}if(H){let Se=L.texture.type,De=Se===$n||Se===Wi||Se===Zr||Se===$r||Se===Ra||Se===Ia,Ge=Ne.getClearColor(),Be=Ne.getClearAlpha(),Qe=Ge.r,tt=Ge.g,$e=Ge.b;De?(g[0]=Qe,g[1]=tt,g[2]=$e,g[3]=Be,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=Qe,x[1]=tt,x[2]=$e,x[3]=Be,R.clearBufferiv(R.COLOR,0,x))}else Z|=R.COLOR_BUFFER_BIT}B&&(Z|=R.DEPTH_BUFFER_BIT),q&&(Z|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",se,!1),Ne.dispose(),j.dispose(),Fe.dispose(),ce.dispose(),ke.dispose(),Je.dispose(),V.dispose(),F.dispose(),ne.dispose(),X.dispose(),W.dispose(),W.removeEventListener("sessionstart",lt),W.removeEventListener("sessionend",ft),nn.stop()};function $(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let S=ye.autoReset,B=Oe.enabled,q=Oe.autoUpdate,Z=Oe.needsUpdate,H=Oe.type;C(),ye.autoReset=S,Oe.enabled=B,Oe.autoUpdate=q,Oe.needsUpdate=Z,Oe.type=H}function se(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ee(S){let B=S.target;B.removeEventListener("dispose",ee),N(B)}function N(S){oe(S),ce.remove(S)}function oe(S){let B=ce.get(S).programs;B!==void 0&&(B.forEach(function(q){X.releaseProgram(q)}),S.isShaderMaterial&&X.releaseShaderCache(S))}this.renderBufferDirect=function(S,B,q,Z,H,Se){B===null&&(B=Ue);let De=H.isMesh&&H.matrixWorld.determinant()<0,Ge=wn(S,B,q,Z,H);te.setMaterial(Z,De);let Be=q.index,Qe=1;if(Z.wireframe===!0){if(Be=b.getWireframeAttribute(q),Be===void 0)return;Qe=2}let tt=q.drawRange,$e=q.attributes.position,xt=tt.start*Qe,Pt=(tt.start+tt.count)*Qe;Se!==null&&(xt=Math.max(xt,Se.start*Qe),Pt=Math.min(Pt,(Se.start+Se.count)*Qe)),Be!==null?(xt=Math.max(xt,0),Pt=Math.min(Pt,Be.count)):$e!=null&&(xt=Math.max(xt,0),Pt=Math.min(Pt,$e.count));let Yt=Pt-xt;if(Yt<0||Yt===1/0)return;F.setup(H,Z,Ge,q,Be);let Bt,Ut=Ce;if(Be!==null&&(Bt=E.get(Be),Ut=D,Ut.setIndex(Bt)),H.isMesh)Z.wireframe===!0?(te.setLineWidth(Z.wireframeLinewidth*vt()),Ut.setMode(R.LINES)):Ut.setMode(R.TRIANGLES);else if(H.isLine){let Ke=Z.linewidth;Ke===void 0&&(Ke=1),te.setLineWidth(Ke*vt()),H.isLineSegments?Ut.setMode(R.LINES):H.isLineLoop?Ut.setMode(R.LINE_LOOP):Ut.setMode(R.LINE_STRIP)}else H.isPoints?Ut.setMode(R.POINTS):H.isSprite&&Ut.setMode(R.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Vr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ut.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))Ut.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ke=H._multiDrawStarts,Gt=H._multiDrawCounts,Et=H._multiDrawCount,Pn=Be?E.get(Be).bytesPerElement:1,Sr=ce.get(Z).currentProgram.getUniforms();for(let Ln=0;Ln<Et;Ln++)Sr.setValue(R,"_gl_DrawID",Ln),Ut.render(Ke[Ln]/Pn,Gt[Ln])}else if(H.isInstancedMesh)Ut.renderInstances(xt,Yt,H.count);else if(q.isInstancedBufferGeometry){let Ke=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Gt=Math.min(q.instanceCount,Ke);Ut.renderInstances(xt,Yt,Gt)}else Ut.render(xt,Yt)};function _e(S,B,q){S.transparent===!0&&S.side===ci&&S.forceSinglePass===!1?(S.side=fn,S.needsUpdate=!0,It(S,B,q),S.side=_i,S.needsUpdate=!0,It(S,B,q),S.side=ci):It(S,B,q)}this.compile=function(S,B,q=null){q===null&&(q=S),p=Fe.get(q),p.init(B),v.push(p),q.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),S!==q&&S.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let Z=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let Se=H.material;if(Se)if(Array.isArray(Se))for(let De=0;De<Se.length;De++){let Ge=Se[De];_e(Ge,q,H),Z.add(Ge)}else _e(Se,q,H),Z.add(Se)}),p=v.pop(),Z},this.compileAsync=function(S,B,q=null){let Z=this.compile(S,B,q);return new Promise(H=>{function Se(){if(Z.forEach(function(De){ce.get(De).currentProgram.isReady()&&Z.delete(De)}),Z.size===0){H(S);return}setTimeout(Se,10)}le.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Pe=null;function Le(S){Pe&&Pe(S)}function lt(){nn.stop()}function ft(){nn.start()}let nn=new Yf;nn.setAnimationLoop(Le),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(S){Pe=S,W.setAnimationLoop(S),S===null?nn.stop():nn.start()},W.addEventListener("sessionstart",lt),W.addEventListener("sessionend",ft),this.render=function(S,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(B),B=W.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,B,L),p=Fe.get(S,v.length),p.init(B),v.push(p),fe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),je.setFromProjectionMatrix(fe,Yn,B.reversedDepth),ie=this.localClippingEnabled,qe=we.init(this.clippingPlanes,ie),m=j.get(S,y.length),m.init(),y.push(m),W.enabled===!0&&W.isPresenting===!0){let Se=_.xr.getDepthSensingMesh();Se!==null&&jt(Se,B,-1/0,_.sortObjects)}jt(S,B,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ae,ge),rt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,rt&&Ne.addToRenderList(m,S),this.info.render.frame++,qe===!0&&we.beginShadows();let q=p.state.shadowsArray;Oe.render(q,S,B),qe===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,H=m.transmissive;if(p.setupLights(),B.isArrayCamera){let Se=B.cameras;if(H.length>0)for(let De=0,Ge=Se.length;De<Ge;De++){let Be=Se[De];Jt(Z,H,S,Be)}rt&&Ne.render(S);for(let De=0,Ge=Se.length;De<Ge;De++){let Be=Se[De];Qt(m,S,Be,Be.viewport)}}else H.length>0&&Jt(Z,H,S,B),rt&&Ne.render(S),Qt(m,S,B);L!==null&&P===0&&(xe.updateMultisampleRenderTarget(L),xe.updateRenderTargetMipmap(L)),S.isScene===!0&&S.onAfterRender(_,S,B),F.resetDefaultState(),w=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],qe===!0&&we.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function jt(S,B,q,Z){if(S.visible===!1)return;if(S.layers.test(B.layers)){if(S.isGroup)q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(B);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||je.intersectsSprite(S)){Z&&He.setFromMatrixPosition(S.matrixWorld).applyMatrix4(fe);let De=V.update(S),Ge=S.material;Ge.visible&&m.push(S,De,Ge,q,He.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||je.intersectsObject(S))){let De=V.update(S),Ge=S.material;if(Z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),He.copy(S.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),He.copy(De.boundingSphere.center)),He.applyMatrix4(S.matrixWorld).applyMatrix4(fe)),Array.isArray(Ge)){let Be=De.groups;for(let Qe=0,tt=Be.length;Qe<tt;Qe++){let $e=Be[Qe],xt=Ge[$e.materialIndex];xt&&xt.visible&&m.push(S,De,xt,q,He.z,$e)}}else Ge.visible&&m.push(S,De,Ge,q,He.z,null)}}let Se=S.children;for(let De=0,Ge=Se.length;De<Ge;De++)jt(Se[De],B,q,Z)}function Qt(S,B,q,Z){let H=S.opaque,Se=S.transmissive,De=S.transparent;p.setupLightsView(q),qe===!0&&we.setGlobalState(_.clippingPlanes,q),Z&&te.viewport(I.copy(Z)),H.length>0&&de(H,B,q),Se.length>0&&de(Se,B,q),De.length>0&&de(De,B,q),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function Jt(S,B,q,Z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new ii(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?Jr:$n,minFilter:Gi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Mt.workingColorSpace}));let Se=p.state.transmissionRenderTarget[Z.id],De=Z.viewport||I;Se.setSize(De.z*_.transmissionResolutionScale,De.w*_.transmissionResolutionScale);let Ge=_.getRenderTarget(),Be=_.getActiveCubeFace(),Qe=_.getActiveMipmapLevel();_.setRenderTarget(Se),_.getClearColor(K),Y=_.getClearAlpha(),Y<1&&_.setClearColor(16777215,.5),_.clear(),rt&&Ne.render(q);let tt=_.toneMapping;_.toneMapping=Ti;let $e=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),qe===!0&&we.setGlobalState(_.clippingPlanes,Z),de(S,q,Z),xe.updateMultisampleRenderTarget(Se),xe.updateRenderTargetMipmap(Se),le.has("WEBGL_multisampled_render_to_texture")===!1){let xt=!1;for(let Pt=0,Yt=B.length;Pt<Yt;Pt++){let Bt=B[Pt],Ut=Bt.object,Ke=Bt.geometry,Gt=Bt.material,Et=Bt.group;if(Gt.side===ci&&Ut.layers.test(Z.layers)){let Pn=Gt.side;Gt.side=fn,Gt.needsUpdate=!0,ot(Ut,q,Z,Ke,Gt,Et),Gt.side=Pn,Gt.needsUpdate=!0,xt=!0}}xt===!0&&(xe.updateMultisampleRenderTarget(Se),xe.updateRenderTargetMipmap(Se))}_.setRenderTarget(Ge,Be,Qe),_.setClearColor(K,Y),$e!==void 0&&(Z.viewport=$e),_.toneMapping=tt}function de(S,B,q){let Z=B.isScene===!0?B.overrideMaterial:null;for(let H=0,Se=S.length;H<Se;H++){let De=S[H],Ge=De.object,Be=De.geometry,Qe=De.group,tt=De.material;tt.allowOverride===!0&&Z!==null&&(tt=Z),Ge.layers.test(q.layers)&&ot(Ge,B,q,Be,tt,Qe)}}function ot(S,B,q,Z,H,Se){S.onBeforeRender(_,B,q,Z,H,Se),S.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(_,B,q,Z,S,Se),H.transparent===!0&&H.side===ci&&H.forceSinglePass===!1?(H.side=fn,H.needsUpdate=!0,_.renderBufferDirect(q,B,Z,H,S,Se),H.side=_i,H.needsUpdate=!0,_.renderBufferDirect(q,B,Z,H,S,Se),H.side=ci):_.renderBufferDirect(q,B,Z,H,S,Se),S.onAfterRender(_,B,q,Z,H,Se)}function It(S,B,q){B.isScene!==!0&&(B=Ue);let Z=ce.get(S),H=p.state.lights,Se=p.state.shadowsArray,De=H.state.version,Ge=X.getParameters(S,H.state,Se,B,q),Be=X.getProgramCacheKey(Ge),Qe=Z.programs;Z.environment=S.isMeshStandardMaterial?B.environment:null,Z.fog=B.fog,Z.envMap=(S.isMeshStandardMaterial?Je:ke).get(S.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&S.envMap===null?B.environmentRotation:S.envMapRotation,Qe===void 0&&(S.addEventListener("dispose",ee),Qe=new Map,Z.programs=Qe);let tt=Qe.get(Be);if(tt!==void 0){if(Z.currentProgram===tt&&Z.lightsStateVersion===De)return yn(S,Ge),tt}else Ge.uniforms=X.getUniforms(S),S.onBeforeCompile(Ge,_),tt=X.acquireProgram(Ge,Be),Qe.set(Be,tt),Z.uniforms=Ge.uniforms;let $e=Z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&($e.clippingPlanes=we.uniform),yn(S,Ge),Z.needsLights=qi(S),Z.lightsStateVersion=De,Z.needsLights&&($e.ambientLightColor.value=H.state.ambient,$e.lightProbe.value=H.state.probe,$e.directionalLights.value=H.state.directional,$e.directionalLightShadows.value=H.state.directionalShadow,$e.spotLights.value=H.state.spot,$e.spotLightShadows.value=H.state.spotShadow,$e.rectAreaLights.value=H.state.rectArea,$e.ltc_1.value=H.state.rectAreaLTC1,$e.ltc_2.value=H.state.rectAreaLTC2,$e.pointLights.value=H.state.point,$e.pointLightShadows.value=H.state.pointShadow,$e.hemisphereLights.value=H.state.hemi,$e.directionalShadowMap.value=H.state.directionalShadowMap,$e.directionalShadowMatrix.value=H.state.directionalShadowMatrix,$e.spotShadowMap.value=H.state.spotShadowMap,$e.spotLightMatrix.value=H.state.spotLightMatrix,$e.spotLightMap.value=H.state.spotLightMap,$e.pointShadowMap.value=H.state.pointShadowMap,$e.pointShadowMatrix.value=H.state.pointShadowMatrix),Z.currentProgram=tt,Z.uniformsList=null,tt}function cn(S){if(S.uniformsList===null){let B=S.currentProgram.getUniforms();S.uniformsList=ts.seqWithValue(B.seq,S.uniforms)}return S.uniformsList}function yn(S,B){let q=ce.get(S);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function wn(S,B,q,Z,H){B.isScene!==!0&&(B=Ue),xe.resetTextureUnits();let Se=B.fog,De=Z.isMeshStandardMaterial?B.environment:null,Ge=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:tr,Be=(Z.isMeshStandardMaterial?Je:ke).get(Z.envMap||De),Qe=Z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,tt=!!q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),$e=!!q.morphAttributes.position,xt=!!q.morphAttributes.normal,Pt=!!q.morphAttributes.color,Yt=Ti;Z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Yt=_.toneMapping);let Bt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ut=Bt!==void 0?Bt.length:0,Ke=ce.get(Z),Gt=p.state.lights;if(qe===!0&&(ie===!0||S!==M)){let vn=S===M&&Z.id===w;we.setState(Z,S,vn)}let Et=!1;Z.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==Gt.state.version||Ke.outputColorSpace!==Ge||H.isBatchedMesh&&Ke.batching===!1||!H.isBatchedMesh&&Ke.batching===!0||H.isBatchedMesh&&Ke.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ke.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ke.instancing===!1||!H.isInstancedMesh&&Ke.instancing===!0||H.isSkinnedMesh&&Ke.skinning===!1||!H.isSkinnedMesh&&Ke.skinning===!0||H.isInstancedMesh&&Ke.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ke.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ke.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ke.instancingMorph===!1&&H.morphTexture!==null||Ke.envMap!==Be||Z.fog===!0&&Ke.fog!==Se||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==we.numPlanes||Ke.numIntersection!==we.numIntersection)||Ke.vertexAlphas!==Qe||Ke.vertexTangents!==tt||Ke.morphTargets!==$e||Ke.morphNormals!==xt||Ke.morphColors!==Pt||Ke.toneMapping!==Yt||Ke.morphTargetsCount!==Ut)&&(Et=!0):(Et=!0,Ke.__version=Z.version);let Pn=Ke.currentProgram;Et===!0&&(Pn=It(Z,B,H));let Sr=!1,Ln=!1,ls=!1,Wt=Pn.getUniforms(),Vn=Ke.uniforms;if(te.useProgram(Pn.program)&&(Sr=!0,Ln=!0,ls=!0),Z.id!==w&&(w=Z.id,Ln=!0),Sr||M!==S){te.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Wt.setValue(R,"projectionMatrix",S.projectionMatrix),Wt.setValue(R,"viewMatrix",S.matrixWorldInverse);let Sn=Wt.map.cameraPosition;Sn!==void 0&&Sn.setValue(R,Me.setFromMatrixPosition(S.matrixWorld)),re.logarithmicDepthBuffer&&Wt.setValue(R,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Wt.setValue(R,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,Ln=!0,ls=!0)}if(H.isSkinnedMesh){Wt.setOptional(R,H,"bindMatrix"),Wt.setOptional(R,H,"bindMatrixInverse");let vn=H.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),Wt.setValue(R,"boneTexture",vn.boneTexture,xe))}H.isBatchedMesh&&(Wt.setOptional(R,H,"batchingTexture"),Wt.setValue(R,"batchingTexture",H._matricesTexture,xe),Wt.setOptional(R,H,"batchingIdTexture"),Wt.setValue(R,"batchingIdTexture",H._indirectTexture,xe),Wt.setOptional(R,H,"batchingColorTexture"),H._colorsTexture!==null&&Wt.setValue(R,"batchingColorTexture",H._colorsTexture,xe));let Hn=q.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&ve.update(H,q,Pn),(Ln||Ke.receiveShadow!==H.receiveShadow)&&(Ke.receiveShadow=H.receiveShadow,Wt.setValue(R,"receiveShadow",H.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Vn.envMap.value=Be,Vn.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&B.environment!==null&&(Vn.envMapIntensity.value=B.environmentIntensity),Ln&&(Wt.setValue(R,"toneMappingExposure",_.toneMappingExposure),Ke.needsLights&&ti(Vn,ls),Se&&Z.fog===!0&&pe.refreshFogUniforms(Vn,Se),pe.refreshMaterialUniforms(Vn,Z,k,he,p.state.transmissionRenderTarget[S.id]),ts.upload(R,cn(Ke),Vn,xe)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ts.upload(R,cn(Ke),Vn,xe),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Wt.setValue(R,"center",H.center),Wt.setValue(R,"modelViewMatrix",H.modelViewMatrix),Wt.setValue(R,"normalMatrix",H.normalMatrix),Wt.setValue(R,"modelMatrix",H.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let vn=Z.uniformsGroups;for(let Sn=0,Sc=vn.length;Sn<Sc;Sn++){let Yi=vn[Sn];ne.update(Yi,Pn),ne.bind(Yi,Pn)}}return Pn}function ti(S,B){S.ambientLightColor.needsUpdate=B,S.lightProbe.needsUpdate=B,S.directionalLights.needsUpdate=B,S.directionalLightShadows.needsUpdate=B,S.pointLights.needsUpdate=B,S.pointLightShadows.needsUpdate=B,S.spotLights.needsUpdate=B,S.spotLightShadows.needsUpdate=B,S.rectAreaLights.needsUpdate=B,S.hemisphereLights.needsUpdate=B}function qi(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(S,B,q){let Z=ce.get(S);Z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),ce.get(S.texture).__webglTexture=B,ce.get(S.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,B){let q=ce.get(S);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0};let Ft=R.createFramebuffer();this.setRenderTarget=function(S,B=0,q=0){L=S,T=B,P=q;let Z=!0,H=null,Se=!1,De=!1;if(S){let Be=ce.get(S);if(Be.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(R.FRAMEBUFFER,null),Z=!1;else if(Be.__webglFramebuffer===void 0)xe.setupRenderTarget(S);else if(Be.__hasExternalTextures)xe.rebindTextures(S,ce.get(S.texture).__webglTexture,ce.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let $e=S.depthTexture;if(Be.__boundDepthTexture!==$e){if($e!==null&&ce.has($e)&&(S.width!==$e.image.width||S.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(S)}}let Qe=S.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(De=!0);let tt=ce.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(tt[B])?H=tt[B][q]:H=tt[B],Se=!0):S.samples>0&&xe.useMultisampledRTT(S)===!1?H=ce.get(S).__webglMultisampledFramebuffer:Array.isArray(tt)?H=tt[q]:H=tt,I.copy(S.viewport),O.copy(S.scissor),G=S.scissorTest}else I.copy(Ee).multiplyScalar(k).floor(),O.copy(Xe).multiplyScalar(k).floor(),G=Ze;if(q!==0&&(H=Ft),te.bindFramebuffer(R.FRAMEBUFFER,H)&&Z&&te.drawBuffers(S,H),te.viewport(I),te.scissor(O),te.setScissorTest(G),Se){let Be=ce.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+B,Be.__webglTexture,q)}else if(De){let Be=B;for(let Qe=0;Qe<S.textures.length;Qe++){let tt=ce.get(S.textures[Qe]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Qe,tt.__webglTexture,q,Be)}}else if(S!==null&&q!==0){let Be=ce.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Be.__webglTexture,q)}w=-1},this.readRenderTargetPixels=function(S,B,q,Z,H,Se,De,Ge=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=ce.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&De!==void 0&&(Be=Be[De]),Be){te.bindFramebuffer(R.FRAMEBUFFER,Be);try{let Qe=S.textures[Ge],tt=Qe.format,$e=Qe.type;if(!re.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=S.width-Z&&q>=0&&q<=S.height-H&&(S.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ge),R.readPixels(B,q,Z,H,z.convert(tt),z.convert($e),Se))}finally{let Qe=L!==null?ce.get(L).__webglFramebuffer:null;te.bindFramebuffer(R.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(S,B,q,Z,H,Se,De,Ge=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=ce.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&De!==void 0&&(Be=Be[De]),Be)if(B>=0&&B<=S.width-Z&&q>=0&&q<=S.height-H){te.bindFramebuffer(R.FRAMEBUFFER,Be);let Qe=S.textures[Ge],tt=Qe.format,$e=Qe.type;if(!re.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,xt),R.bufferData(R.PIXEL_PACK_BUFFER,Se.byteLength,R.STREAM_READ),S.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ge),R.readPixels(B,q,Z,H,z.convert(tt),z.convert($e),0);let Pt=L!==null?ce.get(L).__webglFramebuffer:null;te.bindFramebuffer(R.FRAMEBUFFER,Pt);let Yt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await gf(R,Yt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,xt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Se),R.deleteBuffer(xt),R.deleteSync(Yt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,B=null,q=0){let Z=Math.pow(2,-q),H=Math.floor(S.image.width*Z),Se=Math.floor(S.image.height*Z),De=B!==null?B.x:0,Ge=B!==null?B.y:0;xe.setTexture2D(S,0),R.copyTexSubImage2D(R.TEXTURE_2D,q,0,0,De,Ge,H,Se),te.unbindTexture()};let wr=R.createFramebuffer(),wc=R.createFramebuffer();this.copyTextureToTexture=function(S,B,q=null,Z=null,H=0,Se=null){Se===null&&(H!==0?(Vr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Se=H,H=0):Se=0);let De,Ge,Be,Qe,tt,$e,xt,Pt,Yt,Bt=S.isCompressedTexture?S.mipmaps[Se]:S.image;if(q!==null)De=q.max.x-q.min.x,Ge=q.max.y-q.min.y,Be=q.isBox3?q.max.z-q.min.z:1,Qe=q.min.x,tt=q.min.y,$e=q.isBox3?q.min.z:0;else{let Hn=Math.pow(2,-H);De=Math.floor(Bt.width*Hn),Ge=Math.floor(Bt.height*Hn),S.isDataArrayTexture?Be=Bt.depth:S.isData3DTexture?Be=Math.floor(Bt.depth*Hn):Be=1,Qe=0,tt=0,$e=0}Z!==null?(xt=Z.x,Pt=Z.y,Yt=Z.z):(xt=0,Pt=0,Yt=0);let Ut=z.convert(B.format),Ke=z.convert(B.type),Gt;B.isData3DTexture?(xe.setTexture3D(B,0),Gt=R.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(xe.setTexture2DArray(B,0),Gt=R.TEXTURE_2D_ARRAY):(xe.setTexture2D(B,0),Gt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,B.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,B.unpackAlignment);let Et=R.getParameter(R.UNPACK_ROW_LENGTH),Pn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Sr=R.getParameter(R.UNPACK_SKIP_PIXELS),Ln=R.getParameter(R.UNPACK_SKIP_ROWS),ls=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Bt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Bt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Qe),R.pixelStorei(R.UNPACK_SKIP_ROWS,tt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,$e);let Wt=S.isDataArrayTexture||S.isData3DTexture,Vn=B.isDataArrayTexture||B.isData3DTexture;if(S.isDepthTexture){let Hn=ce.get(S),vn=ce.get(B),Sn=ce.get(Hn.__renderTarget),Sc=ce.get(vn.__renderTarget);te.bindFramebuffer(R.READ_FRAMEBUFFER,Sn.__webglFramebuffer),te.bindFramebuffer(R.DRAW_FRAMEBUFFER,Sc.__webglFramebuffer);for(let Yi=0;Yi<Be;Yi++)Wt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ce.get(S).__webglTexture,H,$e+Yi),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ce.get(B).__webglTexture,Se,Yt+Yi)),R.blitFramebuffer(Qe,tt,De,Ge,xt,Pt,De,Ge,R.DEPTH_BUFFER_BIT,R.NEAREST);te.bindFramebuffer(R.READ_FRAMEBUFFER,null),te.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||ce.has(S)){let Hn=ce.get(S),vn=ce.get(B);te.bindFramebuffer(R.READ_FRAMEBUFFER,wr),te.bindFramebuffer(R.DRAW_FRAMEBUFFER,wc);for(let Sn=0;Sn<Be;Sn++)Wt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Hn.__webglTexture,H,$e+Sn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Hn.__webglTexture,H),Vn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,vn.__webglTexture,Se,Yt+Sn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,vn.__webglTexture,Se),H!==0?R.blitFramebuffer(Qe,tt,De,Ge,xt,Pt,De,Ge,R.COLOR_BUFFER_BIT,R.NEAREST):Vn?R.copyTexSubImage3D(Gt,Se,xt,Pt,Yt+Sn,Qe,tt,De,Ge):R.copyTexSubImage2D(Gt,Se,xt,Pt,Qe,tt,De,Ge);te.bindFramebuffer(R.READ_FRAMEBUFFER,null),te.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Vn?S.isDataTexture||S.isData3DTexture?R.texSubImage3D(Gt,Se,xt,Pt,Yt,De,Ge,Be,Ut,Ke,Bt.data):B.isCompressedArrayTexture?R.compressedTexSubImage3D(Gt,Se,xt,Pt,Yt,De,Ge,Be,Ut,Bt.data):R.texSubImage3D(Gt,Se,xt,Pt,Yt,De,Ge,Be,Ut,Ke,Bt):S.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Se,xt,Pt,De,Ge,Ut,Ke,Bt.data):S.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Se,xt,Pt,Bt.width,Bt.height,Ut,Bt.data):R.texSubImage2D(R.TEXTURE_2D,Se,xt,Pt,De,Ge,Ut,Ke,Bt);R.pixelStorei(R.UNPACK_ROW_LENGTH,Et),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Pn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Sr),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ln),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ls),Se===0&&B.generateMipmaps&&R.generateMipmap(Gt),te.unbindTexture()},this.initRenderTarget=function(S){ce.get(S).__webglFramebuffer===void 0&&xe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?xe.setTextureCube(S,0):S.isData3DTexture?xe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?xe.setTexture2DArray(S,0):xe.setTexture2D(S,0),te.unbindTexture()},this.resetState=function(){T=0,P=0,L=null,te.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};var Nt=Math.PI/2,Zl="#14161d",Ve="#0a0b10",co="#0d1620",nt="#dfe5ee",Ot="#fff8e4",Vt="#ff1f2e",dc="#ff9a1f",ss=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),oo=i=>(i=ss(i),i*i*(3-2*i));function Yl(i){i=[...i].sort((r,s)=>r[0]-s[0]);let e=i.length,t=[],n=[];for(let r=0;r<e-1;r++)t.push((i[r+1][1]-i[r][1])/(i[r+1][0]-i[r][0]));for(let r=0;r<e;r++)n.push(r===0?t[0]:r===e-1?t[e-2]:t[r-1]*t[r]<=0?0:2*t[r-1]*t[r]/(t[r-1]+t[r]));return r=>{if(r<=i[0][0])return i[0][1];if(r>=i[e-1][0])return i[e-1][1];let s=0;for(;r>i[s+1][0];)s++;let o=i[s+1][0]-i[s][0],a=(r-i[s][0])/o,c=a*a,l=c*a;return(2*l-3*c+1)*i[s][1]+(l-2*c+a)*o*n[s]+(-2*l+3*c)*i[s+1][1]+(l-c)*o*n[s+1]}}function ao(i,e,t){let n=e.length,r=e[0].length,s=e.map(c=>c.map(()=>[0,0,0])),o=[],a=(c,l,h,f)=>{let d=e[c[0]][c[1]],u=e[l[0]][l[1]],g=e[h[0]][h[1]],x=[u[0]-d[0],u[1]-d[1],u[2]-d[2]],m=[g[0]-d[0],g[1]-d[1],g[2]-d[2]],p=[x[1]*m[2]-x[2]*m[1],x[2]*m[0]-x[0]*m[2],x[0]*m[1]-x[1]*m[0]];if(!(Math.hypot(...p)<1e-9)){for(let y of[c,l,h])for(let v=0;v<3;v++)s[y[0]][y[1]][v]+=p[v];o.push([c,l,h,f])}};for(let c=0;c<n-1;c++)for(let l=0;l<r-1;l++){let h=t(c,l);h&&(a([c,l],[c+1,l],[c+1,l+1],h),a([c,l],[c+1,l+1],[c,l+1],h))}i.tris(o.map(([c,l,h,f])=>[[c,l,h].map(d=>e[d[0]][d[1]]),[c,l,h].map(d=>{let u=s[d[0]][d[1]],g=Math.hypot(...u)||1;return u.map(x=>x/g)}),f]))}var jf=i=>i.sort((e,t)=>t-e).filter((e,t,n)=>!t||n[t-1]-e>.004);function dt(i,e,t){let n=Yl(t.deck),r=Yl(t.wide),s=t.deck[0][0],o=t.deck[t.deck.length-1][0],[a,c]=t.wheels,l=t.r,h=t.arch,f=t.sill??.2,d=t.crown??.035,u=t.round??.1,g=t.flare??.03,x=t.tuck??.05,m=t.bowF??.2,p=t.bowB??.12,y=t.lift??.06,v=l,_=D=>D>0?oo((D-(a+h))/(s-a-h)):-oo((c-h-D)/(c-h-o)),A=(D,z)=>{let F=_(z),ne=Math.min(1.1,(D/r(z))**2);return z-(F>0?F*m:F*p)*ne},T=D=>f+y*Math.abs(_(D)),P=D=>{let z=T(D);for(let F of[a,c])Math.abs(D-F)<=h&&(z=Math.max(z,v+Math.sqrt(h*h-(D-F)**2)));return z},L=[a,c].map(D=>[D,Math.max(0,v+h+.035-(n(D)-d-u))]),w=D=>L.reduce((z,[F,ne])=>z-ne*Math.exp(-(((D-F)/.5)**2)),d),M=(D,z,F)=>{let ne=w(F),C=Math.min(D,z)/z;return ne*(ne<0?C*C*C:C*C)},I=D=>n(D)-w(D)-u,O=(D,z)=>{let F=ss((D-f)/(I(z)-f)),C=r(z)*(F<.55?1-.045*((.55-F)/.55)**2:1-x*((F-.55)/.45)**2);C-=.014*oo((F-.6)/.05)*(t.crease??1);for(let W of[a,c])C+=g*Math.exp(-(((z-W)/.42)**2))*Math.sin(Math.PI*ss(F*.9+.05));return C},G=(D,z)=>{D=Math.abs(D);let F=O(I(z),z)-u,ne=n(z)-M(D,F,z);return D<=F?ne:ne-u*(1-Math.sqrt(Math.max(0,1-((D-F)/u)**2)))},K=(D,z,F)=>z<=G(D,F)&&(z>I(F)||Math.abs(D)<=O(z,F))&&z>=T(F)-.02,Y=[s,s-.03,s-.08,s-.15,o+.15,o+.08,o+.03,o];for(let D=1;D<34;D++)Y.push(s+(o-s)*D/34);for(let D of[a,c])for(let z=0;z<=12;z++)Y.push(D+h*Math.cos(Math.PI*z/12));for(let D of[a,c])Y.push(D+h+.006,D-h-.006);let J=t.doors||[];for(let D of J)Y.push(D+.007,D-.007);t.hood!=null&&Y.push(t.hood+.008,t.hood-.008),t.boot!=null&&Y.push(t.boot+.008,t.boot-.008);let he=jf(Y),k=[0,.1,.22,.36,.5,.6,.65,.8,1],ae=D=>{let z=[],F=T(D),ne=P(D),C=I(D);for(let me of k){let se=Math.max(ne,F+(C-F)*me);z.push([O(Math.min(se,C),D),Math.min(se,Math.max(ne,C))])}let W=O(C,D)-u,$=n(D)-w(D);for(let me=1;me<=4;me++){let se=Nt*me/4;z.push([W+u*Math.cos(se),$-u*(1-Math.sin(se))])}for(let me of[.8,.55,.28])z.push([W*me,G(W*me,D)]);return z.push([0,n(D)]),z.map(([me,se])=>[me,Math.max(se,ne)])},ge=D=>{let z=ae(D);return[...z.map(([F,ne])=>[F,ne]),...z.slice(0,-1).reverse().map(([F,ne])=>[-F,ne])].map(([F,ne])=>[F,ne,-A(F,D)])},Ee=k.length,Xe=he.map(ge),Ze=Xe[0].length,je=t.lower||t.paint,qe=(D,z)=>D-z<.02&&J.some(F=>Math.abs(F-(D+z)/2)<.006),ie=(D,z,F)=>F!=null&&D-z<.02&&Math.abs(F-(D+z)/2)<.006;ao(i,Xe.map(D=>[...D].reverse()),(D,z)=>{let F=Math.min(z,Ze-2-z),ne=(he[D]+he[D+1])/2;return F>0&&F<Ee+1&&qe(he[D],he[D+1])||F>=Ee+1&&(ie(he[D],he[D+1],t.hood)||ie(he[D],he[D+1],t.boot))?Ve:F===0?t.skirt||Zl:t.lower&&F<=t.lowerRows?t.lower:t.top&&F>=Ee+2&&ne>=(t.topTo??-9)?t.top:t.paint});for(let[D,z]of[[s,1],[o,-1]]){let F=ae(D),ne=8,C=F.map(([W,$])=>[...Array(ne+1)].map((me,se)=>{let ee=W*(1-2*se/ne);return[ee,$,-A(ee,D)]}));ao(i,z>0?C.map(W=>[...W].reverse()):C,W=>W===0?Zl:t.paint)}let fe=r(0);for(let D=o+p+.08;D<s-m-.08;D+=.16){let z=Math.min(D+.16,s-m-.08),F=f+.03,ne=9,C=9;for(let W of[D,z,z+m,D-p]){let $=ss(W,o,s);ne=Math.min(ne,n($)-d-u*.6-.05),C=Math.min(C,r($)-.34)}ne>F+.02&&i.box(C*2,ne-F,z-D+.002,Ve,0,(ne+F)/2,-(D+z)/2)}for(let D of[a,c])for(let z of[-1,1]){let F=[];for(let C=0;C<=12;C++){let W=Math.PI*C/12,$=D+h*Math.cos(W),me=v+h*Math.sin(W);F.push([1,.55].map(se=>[z*O(Math.max(me,T($)),$)*se,me,-$]))}if(ao(i,z>0?F:F.map(C=>[...C].reverse()),()=>Ve),t.clad)for(let C=0;C<12;C++){let W=Math.PI*(C+.5)/12,$=h+.035,me=D+$*Math.cos(W),se=v+$*Math.sin(W);i.add(new tn(.05,.085,$*Math.PI/12*1.15),t.clad,z*(O(se,me)+.012),se,-me,{rx:W-Nt})}}if(t.clad)for(let D of[-1,1])i.box(.05,.13,a-c-2*h,t.clad,D*(fe*.985),f+.06,-(a+c)/2);let Me=t.cabin,He=Yl(Me.roof),Ue=Me.roof[0][0],rt=Me.roof[Me.roof.length-1][0],vt=Me.inset??.1,R=Me.lean??.5,ue=Me.round??.12,le=Me.bow??.2,[re,te,ye,ce]=Me.glass,xe=D=>n(D)-d-.03,ke=D=>r(ss(D,o+.1,s))-vt,Je=(D,z)=>{let F=Math.min(1,(D/ke(z))**2);return z-(z>te?oo((z-te)/(Ue-te))*le*F:z<ye?-oo((ye-z)/(ye-rt))*(Me.bowB??.1)*F:0)},E=[Ue,rt,re,te,ye,ce,...Me.side||[],...(Me.posts||[]).flatMap(D=>[D[0],D[1]])];for(let D=1;D<20;D++)E.push(Ue+(rt-Ue)*D/20);for(let[D,z]of[[re,te],[ye,ce]])for(let F=1;F<5;F++)E.push(D+(z-D)*F/5);let b=jf(E),V=D=>{let z=xe(D),F=Math.max(.004,He(D)-z),ne=Math.min(ue,F*.5),C=ee=>ke(D)-R*(ee-z)-.05*Math.sin(Math.PI*ss((ee-z)/F))*0,W=[];for(let ee of[0,.12,.5,1]){let N=z+(F-ne-.02*Math.min(1,F*4))*ee;W.push([C(N),N])}let $=W[3],me=$[0]-ne*.9,se=z+F-.02*Math.min(1,F*4);for(let ee=1;ee<=3;ee++){let N=Nt*ee/3;W.push([me+ne*.9*Math.cos(N),se-ne*(1-Math.sin(N))])}for(let ee of[.66,.33,0])W.push([me*ee,se+.02*Math.min(1,F*4)*(1-ee*ee)]);return W};if(!Me.open){let D=b.map(ne=>{let C=V(ne);return[...C,...C.slice(0,-1).reverse().map(([W,$])=>[-W,$])].map(([W,$])=>[W,$,-Je(W,ne)])}),z=D[0].length,F=Me.roofPaint||t.paint;ao(i,D.map(ne=>[...ne].reverse()),(ne,C)=>{let W=Math.min(C,z-2-C),$=(b[ne]+b[ne+1])/2;return W<3?W===0?Me.trim||Ve:$<Me.side[0]&&$>Me.side[1]?(Me.posts||[]).some(me=>$<me[0]&&$>me[1])?Me.postPaint||Ve:co:$>=Me.side[0]?F:Me.rear||t.paint:W<6?$<ye-.02&&Me.rear?Me.rear:F:$<re&&$>te||$<ye&&$>ce?co:Me.glassRoof&&$<=te&&$>=ye?"#0a1016":$>=re?Ve:F})}let X=(D,z,F)=>{let ne=F>0?s:o,C=0;for(;!K(D,z,ne)&&C++<60;)ne-=F*.03;if(C){let W=ne+F*.03,$=ne;for(let me=0;me<8;me++){let se=(W+$)/2;K(D,z,se)?$=se:W=se}ne=$}return A(D,ne)},pe={front:(D,z)=>[D*1.006,z,-X(D,z,1)-.01],rear:(D,z)=>[D*1.006,z,-X(D,z,-1)+.01],side:(D,z)=>{let F=D;for(let ne=0;ne<6;ne++)F+=D-A(O(Math.min(z,I(F)),F),F);return[(z>I(F)?O(I(F),F):O(z,F))+.008,z,-D]},top:(D,z)=>[D,G(D,z)+.008,-A(D,z)],roof:(D,z)=>{let F=V(z),ne=F[F.length-1][1];return[D,ne-.02*(D/.5)**2+.009,-Je(D,z)]}},j=(D,z)=>[...Array(z+1)].map((F,ne)=>{let C=ne/z*(D.length-1),W=Math.min(D.length-2,Math.floor(C)),$=C-W;return[D[W][0]+(D[W+1][0]-D[W][0])*$,D[W][1]+(D[W+1][1]-D[W][1])*$]}),Fe=(D,z,F,ne,{glow:C=!1,both:W=!0,n:$=8,m:me=2,out:se=0}={})=>{let ee=j(z,$),N=j(F,$),oe=C?e:i;for(let _e of W?[1,-1]:[1]){let Pe=[...Array(me+1)].map((ot,It)=>ee.map((cn,yn)=>{let wn=It/me,ti=cn[0]+(N[yn][0]-cn[0])*wn,qi=cn[1]+(N[yn][1]-cn[1])*wn,Ft=pe[D](ti,qi);return Ft[D==="side"?0:D==="front"||D==="rear"?2:1]+=D==="front"?-se:se,[Ft[0]*_e,Ft[1],Ft[2]]})),Le=$>>1,lt=Pe[0][Le],ft=Pe[me][Le],nn=Pe[0][Le+1]||Pe[0][Le-1],jt=[ft[0]-lt[0],ft[1]-lt[1],ft[2]-lt[2]],Qt=[nn[0]-lt[0],nn[1]-lt[1],nn[2]-lt[2]],Jt=[jt[1]*Qt[2]-jt[2]*Qt[1],jt[2]*Qt[0]-jt[0]*Qt[2],jt[0]*Qt[1]-jt[1]*Qt[0]],de=D==="side"?Jt[0]*_e:D==="front"?-Jt[2]:D==="rear"?Jt[2]:Jt[1];ao(oe,de>0?Pe:Pe.map(ot=>[...ot].reverse()),()=>ne)}},we=(D,z,F,ne,C,W,$)=>Fe(D,[[z,ne],[F,ne]],[[z,C],[F,C]],W,$),Oe=(D,z,F,ne,C,W,$)=>{let me=se=>[...Array(13)].map((ee,N)=>{let oe=Math.PI*N/12;return[z-ne*Math.cos(oe),F+se*C*Math.sin(oe)]});Fe(D,me(1),me(-1),W,{n:12,m:4,...$})},Ne=(D,z,F,ne=.17)=>{for(let C of[-1,1]){let W=ke(D)+.02,$=new ze(1,12,8);$.scale(ne*.62,.075,.075),i.add($,F,C*(W+.13),z,-D),i.box(.14,.03,.05,Ve,C*(W+.02),z-.05,-D)}},ve=(D,z,F=nt)=>{for(let ne of[-1,1])i.box(.02,.028,.17,F,ne*(O(z,D)+.012),z,-D)};return q1(i,t),{F:s,B:o,strip:Fe,patch:we,oval:Oe,mirror:Ne,handle:ve,sideX:O,deck:n,wide:r,roof:He,edge:D=>V(D)[5],find:X,on:pe,ys:I}}function q1(i,e){let[t,n]=e.wheels,r=e.tyre||.25,s=e.rim||{},o=s.n||5;for(let[a,c]of[[t,e.r],[n,e.rb||e.r]])for(let l of[-1,1]){let h=l*(e.wide.reduce((g,x)=>Math.max(g,x[1]),0)-r/2-.015),f=c*(s.size||.7),d=r/2,u=h+l*(d-.03);if(i.add(new oi([[f,-d],[c*.93,-d],[c,-d*.62],[c,d*.62],[c*.93,d],[f,d],[f*.95,d*.7]].map(g=>new be(g[0],g[1])),26),"#17181e",h,c,-a,{rz:Nt}),i.add(new Q(f*.97,f*.97,r*.5,22),"#1b1d24",h-l*.03,c,-a,{rz:Nt}),i.add(new Q(f*.66,f*.66,r*.56,20),"#8f96a3",h-l*.02,c,-a,{rz:Nt}),i.box(.05,f*.5,f*.34,s.caliper||"#c81e2a",h+l*r*.26,c+f*.38,-a-f*.36,{rx:.75}),i.add(new mt(f*.95,.018,6,26),s.lip||s.c||nt,u,c,-a,{ry:Nt}),s.steel){i.add(new Q(f*.93,f*.93,.03,22),s.c,u-l*.02,c,-a,{rz:Nt});for(let g=0;g<o;g++){let x=g/o*Math.PI*2;i.add(new Q(f*.13,f*.13,.036,10),Ve,u-l*.02,c+Math.cos(x)*f*.6,-a+Math.sin(x)*f*.6,{rz:Nt})}}else for(let g=0;g<o;g++)for(let x of s.twin?[-.13,.13]:[0]){let m=g/o*Math.PI*2+x,p=new tn(.035,f*.86,f*(s.w||.2));p.translate(0,f*.5,0),i.add(p,s.c||"#cfd5df",u-l*.012,c,-a,{rx:m})}i.add(new Q(f*.2,f*.2,.05,12),s.hub||s.c||nt,u-l*.005,c,-a,{rz:Nt})}}var st=(i,e,t,n,r=.055)=>{i.add(new Q(r,r,.012,16),nt,e,t,n,{rx:Nt}),i.add(new Q(r*.8,r*.8,.016,16),"#15171f",e,t,n,{rx:Nt}),i.box(r*.8,r*.8,.022,"#f2b632",e,t,n,{rz:Nt/2})},St=(i,e)=>{i.patch("rear",-.27,.27,e-.075,e+.075,Ve,{both:!1,n:6,out:.006}),i.patch("rear",-.245,.245,e-.055,e+.055,"#f4f4ee",{both:!1,n:6,out:.018})},In=(i,e,t,n,r=.05)=>{for(let s of t)for(let o of[-1,1]){let a=-e.find(s,n,-1)-.02;i.add(new Q(r,r,.16,14),nt,o*s,n,a-.02,{rx:Nt}),i.add(new Q(r*.75,r*.75,.165,14),Ve,o*s,n,a-.018,{rx:Nt})}},ki=(i,e,t,n,r,s,o,a)=>{for(let c=0;c<s;c++){let l=n+(r-n)*(c+.5)/s;i.patch("front",e,t,l-.007,l+.007,o,{both:!1,out:.012,n:10,m:1,...a})}},Qf={sedan(i,e){let t="#0f55d6",n=dt(i,e,{paint:t,deck:[[2.2,.6],[2.12,.7],[1.7,.8],[.95,.89],[0,.93],[-1.3,.97],[-1.95,.98],[-2.12,.95],[-2.2,.84]],wide:[[2.2,.84],[1.75,.92],[0,.92],[-1.5,.94],[-2.2,.88]],wheels:[1.36,-1.32],r:.345,arch:.385,doors:[.72,-.22,-1.02],hood:.94,boot:-1.72,flare:.035,bowF:.24,cabin:{roof:[[.98,.87],[.55,1.12],[.12,1.31],[-.35,1.37],[-.85,1.32],[-1.3,1.15],[-1.72,.95]],glass:[.93,.16,-.86,-1.6],side:[.74,-1.32],posts:[[-.18,-.26],[-1.02,-1.07]],lean:.5,inset:.09},rim:{n:5,twin:!0,c:"#c9ced8",w:.13},tyre:.25});return n.strip("front",[[.44,.66],[.82,.7]],[[.46,.56],[.84,.62]],Ve),n.strip("front",[[.47,.645],[.8,.685]],[[.47,.625],[.8,.665]],Ot,{glow:!0,out:.012}),n.strip("front",[[.52,.6],[.58,.606]],[[.52,.575],[.58,.58]],Ot,{glow:!0,out:.012}),n.strip("front",[[.66,.62],[.72,.626]],[[.66,.592],[.72,.598]],Ot,{glow:!0,out:.012}),n.strip("front",[[-.38,.64],[.38,.64]],[[-.3,.46],[.3,.46]],Ve,{both:!1,n:10}),ki(n,-.32,.32,.48,.62,4,"#5b616e"),n.strip("front",[[-.4,.655],[.4,.655]],[[-.39,.635],[.39,.635]],nt,{both:!1,out:.01}),n.strip("front",[[.5,.44],[.8,.48]],[[.56,.32],[.8,.34]],Ve),n.patch("front",-.44,.44,.3,.38,Ve,{both:!1}),st(i,0,.685,-2.19,.04),n.strip("rear",[[.4,.86],[.84,.88]],[[.42,.75],[.84,.77]],"#3a0a10"),n.strip("rear",[[.42,.845],[.82,.862]],[[.42,.82],[.82,.835]],Vt,{glow:!0,out:.012}),n.strip("rear",[[.78,.84],[.82,.84]],[[.78,.78],[.82,.78]],Vt,{glow:!0,out:.012}),St(n,.62),n.strip("rear",[[-.72,.42],[.72,.42]],[[-.62,.29],[.62,.29]],Ve,{both:!1,n:10}),In(i,n,[.5,.62],.36),st(i,0,.84,2.235,.045),i.box(1.3,.025,.13,t,0,1,2.03,{rx:.12}),n.mirror(.7,1,t),n.handle(-.05,.77,t),n.handle(-.86,.78,t),n.strip("side",[[.98,.62],[.78,.64]],[[.98,.52],[.82,.54]],Ve,{n:3}),{h:1.95,jet:[2.2,.36],shine:1}},luxury(i,e){let t="#aeb6c2",n=dt(i,e,{paint:t,deck:[[2.24,.64],[2.18,.76],[1.8,.85],[.85,.93],[0,.96],[-1.2,.98],[-1.95,.97],[-2.16,.92],[-2.24,.8]],wide:[[2.24,.84],[1.8,.92],[0,.93],[-1.6,.93],[-2.24,.85]],wheels:[1.42,-1.4],r:.35,arch:.39,doors:[.7,-.3,-1.12],hood:.84,boot:-1.86,flare:.015,bowF:.2,bowB:.16,round:.13,cabin:{roof:[[.9,.9],[.45,1.15],[0,1.35],[-.5,1.42],[-1.05,1.37],[-1.5,1.19],[-1.92,.95]],glass:[.84,.05,-1.05,-1.78],side:[.66,-1.5],posts:[[-.26,-.34],[-1.14,-1.19]],lean:.46,inset:.09,trim:nt},rim:{n:10,c:"#e3e7ee",w:.1,caliper:"#444"},tyre:.25,lower:null});n.strip("front",[[-.4,.74],[0,.77],[.4,.74]],[[-.34,.44],[0,.42],[.34,.44]],nt,{both:!1,n:12}),n.strip("front",[[-.36,.72],[0,.748],[.36,.72]],[[-.305,.46],[0,.44],[.305,.46]],Ve,{both:!1,n:12,out:.012}),ki(n,-.33,.33,.47,.71,5,nt,{out:.022});for(let r of[-.16,0,.16])n.patch("front",r-.008,r+.008,.46,.73,nt,{both:!1,out:.024,n:1,m:3});n.strip("front",[[.47,.73],[.83,.77]],[[.49,.6],[.8,.62]],"#20242d"),n.strip("front",[[.49,.715],[.82,.752]],[[.49,.695],[.82,.73]],Ot,{glow:!0,out:.012});for(let r of[.56,.69])n.strip("front",[[r-.035,.675],[r+.035,.68]],[[r-.035,.63],[r+.035,.632]],Ot,{glow:!0,out:.012,n:2});return n.strip("front",[[.44,.4],[.8,.44]],[[.46,.31],[.8,.33]],Ve),n.strip("front",[[-.8,.305],[.8,.305]],[[-.8,.29],[.8,.29]],nt,{both:!1,out:.012,n:14}),n.strip("rear",[[.36,.86],[.8,.89]],[[.4,.73],[.82,.77]],"#4a0a12"),n.strip("rear",[[.4,.84],[.79,.868]],[[.41,.81],[.8,.838]],Vt,{glow:!0,out:.012}),n.strip("rear",[[.43,.785],[.8,.812]],[[.43,.765],[.8,.79]],Vt,{glow:!0,out:.012}),n.patch("rear",-.4,.4,.845,.865,nt,{both:!1,out:.012,n:10}),St(n,.68),st(i,0,.79,2.265,.05),n.strip("rear",[[.42,.4],[.72,.4]],[[.44,.32],[.7,.32]],nt),n.strip("rear",[[.45,.385],[.69,.385]],[[.47,.335],[.67,.335]],Ve,{out:.012}),n.strip("side",[[.98,.36],[-.98,.36]],[[.98,.34],[-.98,.34]],nt,{n:12,m:1}),n.mirror(.62,1.03,t),n.handle(-.1,.79),n.handle(-.96,.8),i.box(.012,.09,.05,nt,0,.87,-1.98),{h:2,jet:[2.25,.36],shine:1}},coupe(i,e){let t="#e9edf2",n=dt(i,e,{paint:t,deck:[[2.08,.52],[2,.62],[1.6,.74],[.95,.8],[0,.86],[-.9,.93],[-1.6,.9],[-2,.78],[-2.1,.66]],wide:[[2.08,.76],[1.55,.88],[.3,.88],[-1.1,.96],[-1.7,.95],[-2.1,.84]],wheels:[1.24,-1.24],r:.34,arch:.38,doors:[.68,-.5],hood:.95,flare:.05,bowF:.3,bowB:.2,round:.15,crown:.02,tuck:.09,cabin:{roof:[[.95,.79],[.5,1.06],[.08,1.24],[-.32,1.28],[-.8,1.21],[-1.3,1.04],[-1.85,.8]],glass:[.9,.1,-.62,-1.35],side:[.72,-1.02],posts:[[-.5,-.55]],lean:.52,inset:.1,round:.16},rim:{n:5,c:"#d7dce5",w:.22,caliper:"#ffcf14"},tyre:.29});n.oval("front",.6,.66,.125,.105,nt),n.oval("front",.6,.66,.112,.093,"#1b2029",{out:.008});for(let[r,s]of[[-.045,.036],[.045,.036],[-.045,-.036],[.045,-.036]])n.oval("front",.6+r,.66+s,.03,.024,Ot,{glow:!0,out:.016});n.strip("front",[[-.72,.42],[.72,.42]],[[-.66,.3],[.66,.3]],Ve,{both:!1,n:12}),n.strip("front",[[.4,.45],[.7,.47]],[[.4,.43],[.7,.45]],Ot,{glow:!0,out:.014}),st(i,0,.6,-2.075,.045),n.strip("rear",[[-.82,.74],[.82,.74]],[[-.83,.68],[.83,.68]],"#4a0a12",{both:!1,n:16}),n.strip("rear",[[-.81,.72],[.81,.72]],[[-.81,.7],[.81,.7]],Vt,{both:!1,glow:!0,out:.014,n:16});for(let r=0;r<6;r++)n.patch("top",-.34+.02*r,.34-.02*r,-1.5-.06*r,-1.53-.06*r,Ve,{both:!1,n:4,m:1});i.box(1.3,.03,.22,t,0,1,1.95,{rx:-.1});for(let r of[-1,1])i.box(.03,.16,.12,Zl,r*.5,.92,1.93);return St(n,.54),n.strip("rear",[[-.7,.36],[.7,.36]],[[-.6,.28],[.6,.28]],Ve,{both:!1,n:10}),In(i,n,[.12,.24],.36),n.mirror(.6,.92,t),n.handle(-.3,.72,t),n.strip("side",[[-.82,.72],[-1,.74]],[[-.86,.56],[-.98,.58]],Ve,{n:3}),n.patch("top",.1,.24,1.95,1,"#c4122b",{n:3,m:10}),{h:1.85,jet:[2.12,.36],shine:1}},gt(i,e){let t="#0b5a3a",n=dt(i,e,{paint:t,deck:[[2.24,.54],[2.14,.66],[1.6,.79],[.6,.87],[0,.9],[-1.1,.96],[-1.7,.93],[-2.08,.84],[-2.2,.7]],wide:[[2.24,.72],[1.7,.9],[.2,.89],[-1.2,.96],[-1.8,.92],[-2.2,.78]],wheels:[1.42,-1.24],r:.355,arch:.395,doors:[.42,-.68],hood:.55,flare:.05,bowF:.28,bowB:.2,round:.14,tuck:.08,cabin:{roof:[[.56,.86],[.12,1.1],[-.28,1.24],[-.62,1.27],[-1.05,1.19],[-1.5,1.03],[-1.98,.84]],glass:[.5,-.26,-.95,-1.72],side:[.32,-1.2],posts:[[-.7,-.74]],lean:.52,inset:.12,round:.14},rim:{n:6,twin:!0,c:"#b9bfca",w:.11},tyre:.29});n.strip("front",[[-.4,.6],[0,.63],[.4,.6]],[[-.34,.42],[0,.37],[.34,.42]],nt,{both:!1,n:12}),n.strip("front",[[-.37,.585],[0,.612],[.37,.585]],[[-.315,.43],[0,.385],[.315,.43]],Ve,{both:!1,n:12,out:.012}),ki(n,-.3,.3,.44,.57,4,"#7d8492",{out:.02}),n.strip("front",[[.44,.66],[.66,.76]],[[.5,.57],[.72,.66]],"#161b22",{n:8}),n.strip("front",[[.46,.65],[.66,.742]],[[.475,.625],[.675,.715]],Ot,{glow:!0,out:.014}),n.strip("front",[[.44,.42],[.7,.48]],[[.5,.32],[.7,.34]],Ve),st(i,0,.65,-2.225,.04),n.strip("rear",[[.3,.8],[.74,.83]],[[.34,.74],[.75,.76]],"#4a0a12"),n.strip("rear",[[.32,.785],[.73,.812]],[[.33,.765],[.74,.79]],Vt,{glow:!0,out:.014}),St(n,.6),n.strip("rear",[[-.62,.4],[.62,.4]],[[-.52,.28],[.52,.28]],Ve,{both:!1}),In(i,n,[.44],.36,.07),n.strip("side",[[.98,.66],[.62,.68]],[[.96,.54],[.7,.56]],Ve,{n:4}),n.strip("side",[[.98,.61],[.6,.625]],[[.98,.595],[.6,.61]],nt,{n:4,out:.012});for(let r of[-1,1])for(let s=0;s<4;s++)n.strip("top",[[r*(.26+.02*s),1.3-.07*s],[r*(.42+.02*s),1.32-.07*s]],[[r*(.26+.02*s),1.27-.07*s],[r*(.42+.02*s),1.29-.07*s]],Ve,{both:!1,n:2,m:1});return n.mirror(.28,.98,t),n.handle(-.5,.76),{h:1.85,jet:[2.22,.36],shine:1}},electric(i,e){let t="#f4f6f8",n=dt(i,e,{paint:t,deck:[[2.16,.6],[2.08,.71],[1.65,.82],[1.05,.9],[0,.94],[-1.3,1],[-1.9,1],[-2.1,.95],[-2.18,.82]],wide:[[2.16,.8],[1.65,.91],[0,.92],[-1.5,.93],[-2.18,.84]],wheels:[1.36,-1.36],r:.35,arch:.39,doors:[.78,-.2,-1.08],hood:1.08,boot:-1.76,flare:.03,bowF:.28,bowB:.18,round:.15,crease:.3,cabin:{roof:[[1.14,.88],[.6,1.15],[.12,1.34],[-.35,1.41],[-.9,1.35],[-1.4,1.18],[-1.88,.98]],glass:[1.08,.3,-.35,-1.7],side:[.84,-1.42],posts:[[-.18,-.23],[-1.12,-1.16]],lean:.5,inset:.09,glassRoof:!0,round:.13},rim:{n:5,c:"#2a2d36",w:.36,lip:"#8a90a0",hub:"#c9ced8"},tyre:.25,skirt:Ve});return n.strip("front",[[.42,.67],[.82,.76]],[[.46,.6],[.82,.66]],"#161a21"),n.strip("front",[[.44,.66],[.81,.745]],[[.45,.64],[.81,.722]],Ot,{glow:!0,out:.014}),n.strip("front",[[-.42,.655],[.42,.655]],[[-.42,.647],[.42,.647]],"#bfefff",{both:!1,glow:!0,out:.012,n:10}),n.strip("front",[[-.6,.38],[.6,.38]],[[-.55,.3],[.55,.3]],Ve,{both:!1,n:10}),st(i,0,.6,-2.165,.045),n.strip("rear",[[-.82,.89],[.82,.89]],[[-.83,.83],[.83,.83]],"#3a0a10",{both:!1,n:16}),n.strip("rear",[[-.81,.868],[.81,.868]],[[-.81,.85],[.81,.85]],Vt,{both:!1,glow:!0,out:.014,n:16}),n.strip("rear",[[.6,.83],[.83,.84]],[[.64,.74],[.82,.74]],"#5a0d16"),St(n,.62),n.strip("rear",[[-.74,.4],[.74,.4]],[[-.66,.29],[.66,.29]],Ve,{both:!1,n:10}),n.mirror(.8,1.01,Ve),n.handle(-.03,.79,"#cfd5dd"),n.handle(-.9,.8,"#cfd5dd"),e.box(.02,.02,.12,"#5ef0b0",.935,.74,1.62),{h:2,jet:[2.2,.5],shine:.6}},wedge(i,e){let t="#d9e80c",n=dt(i,e,{paint:t,deck:[[2.2,.38],[2.12,.46],[1.6,.66],[.9,.79],[0,.88],[-1,.95],[-1.8,.93],[-2.08,.88],[-2.16,.76]],wide:[[2.2,.86],[1.6,.95],[.4,.93],[-.9,1],[-1.7,.99],[-2.16,.92]],wheels:[1.32,-1.28],r:.34,rb:.355,arch:.385,doors:[.72,-.42],sill:.16,flare:.035,bowF:.32,bowB:.08,round:.07,crown:.015,tuck:.1,crease:2.6,cabin:{roof:[[1.05,.72],[.5,.96],[0,1.12],[-.3,1.14],[-.75,1.09],[-1.25,1],[-1.75,.93]],glass:[1,-.02,-.5,-1],side:[.7,-.82],posts:[[-.44,-.5]],lean:.62,inset:.16,round:.09},rim:{n:5,twin:!0,c:"#1d2027",w:.13,lip:"#c9b40a",size:.74},tyre:.31,skirt:Ve});n.strip("front",[[.46,.5],[.8,.62]],[[.5,.42],[.86,.5]],Ve),n.strip("front",[[.5,.485],[.78,.585]],[[.52,.468],[.8,.565]],Ot,{glow:!0,out:.014}),n.strip("front",[[.62,.52],[.68,.47]],[[.645,.53],[.705,.48]],Ot,{glow:!0,out:.014,n:2}),n.strip("front",[[.24,.37],[.84,.42]],[[.4,.24],[.84,.24]],Ve),n.strip("front",[[-.2,.32],[.2,.32]],[[-.3,.23],[.3,.23]],Ve,{both:!1});for(let r of[-1,1])i.box(.03,.14,.1,t,r*.6,.31,-2.08,{rz:r*-.4});i.box(1.75,.03,.3,Ve,0,.19,-2.03),n.strip("side",[[-.42,.82],[-.86,.86]],[[-.5,.42],[-.86,.5]],Ve,{n:10,m:8,out:.016}),n.strip("side",[[.7,.3],[-.8,.4]],[[.7,.24],[-.8,.24]],Ve,{n:8}),n.strip("rear",[[-.88,.82],[.88,.82]],[[-.86,.6],[.86,.6]],Ve,{both:!1,n:14}),n.strip("rear",[[.44,.78],[.84,.78]],[[.46,.755],[.84,.755]],Vt,{glow:!0,out:.014}),n.strip("rear",[[.52,.755],[.6,.665]],[[.55,.755],[.63,.665]],Vt,{glow:!0,out:.014,n:3}),n.strip("rear",[[.74,.755],[.82,.665]],[[.77,.755],[.85,.665]],Vt,{glow:!0,out:.014,n:3}),n.strip("rear",[[-.8,.42],[.8,.42]],[[-.7,.24],[.7,.24]],Ve,{both:!1});for(let r of[-.45,-.22,0,.22,.45])i.box(.025,.2,.34,"#262a33",r,.3,2.12);In(i,n,[.1,.22],.52,.06);for(let r=0;r<5;r++)i.box(.86-.07*r,.02,.13,Ve,0,1.08-.034*r,.74+.2*r,{rx:.55});i.box(1.86,.035,.34,Ve,0,1.27,2.02,{rx:-.1});for(let r of[-1,1])i.box(.035,.36,.2,Ve,r*.6,1.1,1.98,{rx:-.2}),i.box(.025,.15,.4,t,r*.93,1.26,2.02);return st(i,0,.47,-2.12,.035),n.mirror(.62,.92,Ve),St(n,.66),{h:1.9,jet:[2.2,.52],shine:1}},hyper(i,e){let t="#e2560f",n="#15161d",r=dt(i,e,{paint:t,deck:[[2.14,.44],[2.06,.56],[1.6,.72],[.95,.8],[0,.87],[-.95,.94],[-1.6,.88],[-2,.78],[-2.12,.64]],wide:[[2.14,.78],[1.55,.94],[.45,.9],[-.9,1],[-1.6,.98],[-2.12,.86]],wheels:[1.28,-1.26],r:.345,rb:.36,arch:.39,sill:.16,flare:.055,bowF:.34,bowB:.2,round:.16,crown:.02,tuck:.1,cabin:{roof:[[1.05,.76],[.55,1],[.05,1.17],[-.25,1.19],[-.75,1.12],[-1.3,.99],[-1.9,.8]],glass:[1,.05,-.55,-1.05],side:[.76,-.7],posts:[],lean:.62,inset:.14,round:.16,rear:n,roofPaint:n},rim:{n:10,c:"#e8ecf3",w:.09,size:.74,caliper:"#e2560f"},tyre:.32,skirt:Ve});r.strip("side",[[.5,.2],[.1,.32],[-.12,.52],[-.2,.7],[-.18,.8]],[[-.83,.2],[-.84,.35],[-.84,.52],[-.78,.7],[-.7,.8]],n,{n:18,m:10,out:.006}),r.strip("side",[[.52,.2],[.12,.32],[-.1,.52],[-.18,.7],[-.16,.8]],[[.56,.2],[.15,.32],[-.07,.52],[-.15,.7],[-.13,.8]],nt,{n:16,m:1,out:.01});for(let s=0;s<4;s++)r.strip("front",[[.56+.075*s,.6+.016*s],[.62+.075*s,.612+.016*s]],[[.565+.075*s,.565+.016*s],[.625+.075*s,.577+.016*s]],Ot,{glow:!0,out:.014,n:2});r.strip("front",[[-.22,.44],[0,.5],[.22,.44]],[[-.26,.28],[0,.27],[.26,.28]],nt,{both:!1,n:12}),r.strip("front",[[-.195,.43],[0,.485],[.195,.43]],[[-.235,.29],[0,.285],[.235,.29]],Ve,{both:!1,n:12,out:.012}),r.strip("front",[[.34,.4],[.74,.46]],[[.38,.27],[.74,.29]],Ve),st(i,0,.545,-2.125,.035),r.strip("rear",[[-.84,.7],[.84,.7]],[[-.82,.42],[.82,.42]],n,{both:!1,n:14}),r.strip("rear",[[-.82,.645],[.82,.645]],[[-.82,.625],[.82,.625]],Vt,{both:!1,glow:!0,out:.014,n:16}),r.strip("rear",[[-.66,.38],[.66,.38]],[[-.56,.24],[.56,.24]],Ve,{both:!1}),In(i,r,[.09],.5,.08),i.box(1.72,.035,.36,n,0,1.16,1.9,{rx:-.08});for(let s of[-1,1])i.box(.05,.34,.16,nt,s*.42,1,1.84,{rx:-.2});for(let s=-.35;s>-1.7;s-=.09)i.box(.03,.05,.1,t,0,r.roof(s-.045)+.018,-s+.045,{rx:Math.atan((r.roof(s)-r.roof(s-.09))/.09)});return r.mirror(.68,.92,n),r.handle(.02,.66,t),{h:1.9,jet:[2.15,.5],shine:1}},suv(i,e){let t="#5a1420",n=dt(i,e,{paint:t,deck:[[2.12,.98],[2.08,1.08],[1.75,1.16],[1.02,1.2],[0,1.2],[-1.6,1.22],[-2.04,1.2],[-2.1,1.12]],wide:[[2.12,.9],[1.7,.95],[0,.95],[-1.7,.95],[-2.1,.91]],wheels:[1.34,-1.3],r:.41,arch:.48,sill:.36,lift:.04,doors:[.78,-.18,-1],hood:1.08,flare:.03,bowF:.12,bowB:.05,round:.09,clad:"#191b21",tuck:.035,cabin:{roof:[[1.12,1.18],[.75,1.46],[.4,1.72],[.1,1.79],[-.8,1.81],[-1.75,1.78],[-1.96,1.66],[-2.06,1.2]],glass:[1.06,.42,-1.98,-1.99],side:[.86,-1.9],posts:[[-.14,-.22],[-.98,-1.06],[-1.36,-1.56]],lean:.24,inset:.07,round:.1,bow:.12,bowB:.03,trim:nt},rim:{n:6,twin:!0,c:"#c5cad4",w:.12,caliper:"#555"},tyre:.28,skirt:"#191b21"});n.strip("front",[[-.46,1],[.46,1]],[[-.42,.72],[.42,.72]],Ve,{both:!1,n:10});for(let r=0;r<6;r++){let s=-.35+.14*r;n.patch("front",s-.022,s+.022,.75,.97,nt,{both:!1,out:.016,n:1,m:3})}n.strip("front",[[.5,1],[.88,1.03]],[[.52,.82],[.88,.86]],"#1a1e26");for(let r of[.6,.74])n.strip("front",[[r-.05,.965],[r+.05,.97]],[[r-.05,.885],[r+.05,.89]],Ot,{glow:!0,out:.014,n:3});n.strip("front",[[.52,.845],[.86,.875]],[[.52,.83],[.86,.86]],Ot,{glow:!0,out:.014}),n.strip("front",[[-.88,.64],[.88,.64]],[[-.84,.42],[.84,.42]],"#191b21",{both:!1,n:12,out:.02}),n.strip("front",[[-.4,.5],[.4,.5]],[[-.34,.41],[.34,.41]],"#c5cad4",{both:!1,out:.034});for(let r of[-1,1])e.add(new Q(.05,.05,.02,14),Ot,r*.7,.56,-2.1,{rx:Nt});st(i,0,1.045,-2.11,.045),i.box(1.42,.42,.02,co,0,1.47,2.045,{rx:-.2}),n.strip("rear",[[.74,1.16],[.92,1.17]],[[.76,.78],[.92,.78]],"#4a0a12",{m:4}),n.strip("rear",[[.79,1.13],[.83,1.13]],[[.79,.81],[.83,.81]],Vt,{glow:!0,out:.014,n:2,m:4}),n.patch("rear",.84,.9,.94,1,dc,{glow:!0,out:.014,n:2}),n.patch("rear",-.72,.72,.98,1.02,nt,{both:!1,n:10,out:.012}),St(n,.86),n.strip("rear",[[-.88,.64],[.88,.64]],[[-.86,.4],[.86,.4]],"#191b21",{both:!1,n:12,out:.03}),n.strip("rear",[[-.38,.5],[.38,.5]],[[-.34,.4],[.34,.4]],"#c5cad4",{both:!1,out:.044}),i.box(1.4,.04,.2,t,0,1.79,2),i.box(.3,.02,.03,Vt,0,1.8,2.1);for(let r of[-1,1]){i.box(.045,.045,1.9,nt,r*.62,1.865,.78);for(let s of[-.1,.78,1.66])i.box(.04,.07,.06,nt,r*.62,1.83,s);i.box(.16,.04,1.5,"#23262e",r*.98,.36,.02)}return n.mirror(.82,1.3,t,.2),n.handle(0,1.02),n.handle(-.84,1.02),st(i,0,1.08,2.115,.045),{h:2.5,jet:[2.15,.5],shine:.8}},offroad(i,e){let t="#c4161c",n="#15171d",r=dt(i,e,{paint:t,deck:[[1.9,1.06],[1.86,1.12],[1.4,1.15],[.62,1.17],[0,1.14],[-1.5,1.14],[-1.84,1.13],[-1.88,1.08]],wide:[[1.9,.66],[1.3,.68],[.7,.74],[.5,.78],[0,.79],[-1.88,.79]],wheels:[1.22,-1.18],r:.46,arch:.5,sill:.46,lift:0,doors:[.5,-.42],hood:.64,flare:0,bowF:.03,bowB:.02,round:.05,crown:.02,tuck:.01,crease:0,cabin:{roof:[[.66,1.16],[.6,1.3],[.42,1.74],[.32,1.83],[-.6,1.86],[-1.7,1.84],[-1.8,1.78],[-1.86,1.15]],glass:[.64,.43,-1.84,-1.85],side:[.46,-1.7],posts:[[-.4,-.5]],lean:.1,inset:.025,round:.05,bow:.03,bowB:.01,roofPaint:n,rear:n,trim:t,postPaint:n},rim:{n:6,steel:!1,c:"#23262f",w:.24,lip:"#8d94a3",hub:"#8d94a3",caliper:"#555",size:.62},tyre:.34});for(let s of[-1,1]){for(let o of[1.22,-1.18])for(let a=0;a<9;a++){let c=.25+(Math.PI-.5)*a/8,l=.56,h=o+l*Math.cos(c),f=.46+l*Math.sin(c)*.98;i.add(new tn(.34,.045,.235),n,s*.83,f,-h,{rx:c-Nt})}i.box(.2,.05,1.36,n,s*.9,.42,-.02),i.box(.025,.1,.05,n,s*.8,.9,-.47),i.box(.025,.1,.05,n,s*.8,.66,-.47)}r.strip("front",[[-.62,1.02],[.62,1.02]],[[-.62,.66],[.62,.66]],n,{both:!1,n:8});for(let s=0;s<4;s++)i.box(.56,.035,.03,"#9aa1af",0,.74+.075*s,-1.925);for(let s of[-1,1])i.add(new Q(.135,.135,.08,22),nt,s*.45,.86,-1.9,{rx:Nt}),e.add(new Q(.105,.105,.02,20),Ot,s*.45,.86,-1.95,{rx:Nt}),i.box(.012,.21,.03,n,s*.45,.86,-1.955),e.box(.13,.07,.02,dc,s*.84,.99,-1.66);i.box(1.66,.2,.2,n,0,.56,-2);for(let s of[-1,1])i.box(.05,.12,.08,"#d8261c",s*.35,.52,-2.12),e.add(new Q(.05,.05,.02,12),Ot,s*.62,.58,-2.105,{rx:Nt});i.box(.5,.1,.14,"#9aa1af",0,.66,-2.05),st(i,0,1.075,-1.905,.04);for(let s of[-1,1])i.box(.03,.03,.9,n,s*.3,1.2,-1.1),i.box(.05,.05,.07,n,s*.62,1.17,-1);i.box(1.16,.4,.02,co,0,1.5,1.865,{rx:-.06}),i.add(new oi([[.24,-.11],[.4,-.11],[.43,-.06],[.43,.06],[.4,.11],[.24,.11]].map(s=>new be(...s)),26),"#17181e",.1,1.02,2.02,{rx:Nt}),i.add(new Q(.27,.27,.12,22),"#23262f",.1,1.02,2.04,{rx:Nt});for(let s=0;s<6;s++)i.box(.06,.44,.03,"#8d94a3",.1,1.02,2.1,{rz:s*Math.PI/6});st(i,.1,1.02,2.125,.07);for(let s of[-1,1])i.box(.13,.3,.06,"#4a0a12",s*.7,.88,1.9),e.box(.1,.12,.02,Vt,s*.7,.94,1.935),e.box(.1,.06,.02,dc,s*.7,.82,1.935);i.box(1.6,.17,.18,n,0,.56,1.96),r.patch("rear",-.72,-.38,.64,.74,"#f4f4ee",{both:!1,n:2,out:.02});for(let s of[-1,1])i.box(.05,.05,2,"#2a2e38",s*.56,1.9,.72),i.box(.14,.2,.07,n,s*.92,1.3,-.42);for(let s of[-.4,-.14,.14,.4])i.add(new Q(.07,.07,.08,14),n,s,1.92,-.26,{rx:Nt}),e.add(new Q(.055,.055,.01,14),"#fff3b0",s,1.92,-.305,{rx:Nt});return r.handle(-.26,1,n),{h:2.6,jet:[2.1,.56],shine:.5}},city(i,e){let t="#b5142b",n=dt(i,e,{paint:t,deck:[[2.14,.66],[2.08,.77],[1.75,.87],[1,.95],[0,.98],[-1.2,1.02],[-1.9,1.02],[-2.08,.97],[-2.14,.84]],wide:[[2.14,.8],[1.7,.88],[0,.88],[-1.6,.88],[-2.14,.81]],wheels:[1.32,-1.3],r:.33,arch:.375,sill:.22,doors:[.74,-.22,-1.02],hood:.98,boot:-1.74,flare:.02,bowF:.2,bowB:.12,round:.11,cabin:{roof:[[1.04,.93],[.6,1.2],[.18,1.41],[-.3,1.48],[-.85,1.43],[-1.3,1.25],[-1.72,1]],glass:[.98,.24,-.88,-1.6],side:[.78,-1.34],posts:[[-.18,-.26],[-1.04,-1.09]],lean:.42,inset:.08,trim:nt},rim:{n:8,c:"#cfd4dd",w:.14,caliper:"#555"},tyre:.22});n.strip("front",[[-.5,.74],[0,.755],[.5,.74]],[[-.46,.66],[0,.67],[.46,.66]],nt,{both:!1,n:12,out:.01}),n.strip("front",[[-.42,.65],[.42,.65]],[[-.34,.52],[.34,.52]],Ve,{both:!1,n:10}),ki(n,-.36,.36,.53,.64,3,"#5b616e"),n.strip("front",[[.48,.76],[.8,.8]],[[.48,.65],[.8,.69]],"#1a1e26");for(let r of[.55,.63,.71])n.strip("front",[[r-.028,.735],[r+.028,.742]],[[r-.028,.69],[r+.028,.695]],Ot,{glow:!0,out:.014,n:2});return n.strip("front",[[.49,.675],[.79,.71]],[[.49,.662],[.79,.697]],Ot,{glow:!0,out:.014}),n.strip("front",[[-.5,.42],[.5,.42]],[[-.44,.33],[.44,.33]],Ve,{both:!1,n:10}),n.oval("front",.66,.42,.07,.045,Ve),n.oval("front",.66,.42,.04,.032,Ot,{glow:!0,out:.014}),st(i,0,.715,-2.145,.045),n.strip("rear",[[.42,.92],[.79,.94]],[[.46,.76],[.8,.76]],"#4a0a12",{m:4}),n.strip("rear",[[.46,.895],[.78,.912]],[[.47,.87],[.78,.885]],Vt,{glow:!0,out:.014}),n.strip("rear",[[.72,.87],[.78,.87]],[[.73,.78],[.79,.78]],Vt,{glow:!0,out:.014,n:2}),n.patch("rear",-.42,.42,.86,.885,nt,{both:!1,n:10,out:.012}),St(n,.7),st(i,0,.935,2.13,.04),n.strip("rear",[[-.6,.42],[.6,.42]],[[-.54,.32],[.54,.32]],Ve,{both:!1,n:10}),n.patch("rear",.62,.72,.4,.44,Vt,{glow:!0,out:.014,n:2}),n.mirror(.76,1.06,t),n.handle(-.05,.82),n.handle(-.87,.83),i.box(.03,.05,.14,Ve,0,n.roof(-.72)+.015,.72,{rx:.12}),{h:2.05,jet:[2.15,.36],shine:.9}},fastback(i,e){let t="#0e7f88",n=dt(i,e,{paint:t,deck:[[2.22,.6],[2.14,.73],[1.75,.84],[.95,.93],[0,.97],[-1.2,1.01],[-1.95,1.03],[-2.12,.99],[-2.2,.82]],wide:[[2.22,.82],[1.75,.91],[0,.9],[-1.5,.91],[-2.2,.83]],wheels:[1.38,-1.36],r:.345,arch:.39,doors:[.76,-.22,-1.06],hood:.98,flare:.03,bowF:.24,bowB:.16,round:.1,crease:1.8,cabin:{roof:[[1.04,.91],[.58,1.17],[.14,1.37],[-.3,1.43],[-.85,1.38],[-1.4,1.22],[-1.95,1.02]],glass:[.98,.2,-.92,-1.8],side:[.78,-1.56],posts:[[-.18,-.25],[-1.08,-1.13]],lean:.48,inset:.09,trim:nt},rim:{n:4,twin:!0,c:"#d3d8e1",w:.17,caliper:"#555"},tyre:.24});n.strip("front",[[-.8,.7],[.8,.7]],[[-.8,.672],[.8,.672]],"#dff3ff",{both:!1,glow:!0,out:.014,n:18}),n.strip("front",[[-.72,.64],[.72,.64]],[[-.42,.4],[.42,.4]],Ve,{both:!1,n:18,m:10,out:.012});for(let r=0;r<4;r++){let s=.445+.05*r,o=.4+.075*r;for(let a=0;a<6;a++){let c=-o+.05+(2*o-.1)*(a+.5)/6;n.strip("front",[[c-.045,s+.012],[c+.03,s+.03]],[[c-.045,s],[c+.03,s+.018]],"#8b93a3",{both:!1,out:.024,n:2,m:1})}}n.strip("front",[[.62,.6],[.8,.62]],[[.56,.46],[.78,.48]],"#1a1e26");for(let r of[.565,.505])n.strip("front",[[.62,r],[.76,r+.01]],[[.61,r-.035],[.75,r-.025]],Ot,{glow:!0,out:.016,n:3});return st(i,0,.76,-2.16,.042),n.strip("front",[[-.6,.36],[.6,.36]],[[-.56,.3],[.56,.3]],"#aeb6c2",{both:!1,n:12}),n.strip("rear",[[-.82,.9],[.82,.9]],[[-.82,.86],[.82,.86]],"#4a0a12",{both:!1,n:16}),n.strip("rear",[[-.81,.889],[.81,.889]],[[-.81,.871],[.81,.871]],Vt,{both:!1,glow:!0,out:.014,n:16}),n.strip("rear",[[.52,.86],[.82,.86]],[[.68,.7],[.8,.7]],"#4a0a12"),n.strip("rear",[[.58,.85],[.64,.85]],[[.71,.72],[.77,.72]],Vt,{glow:!0,out:.014,n:2}),St(n,.62),n.strip("rear",[[-.7,.42],[.7,.42]],[[-.58,.29],[.58,.29]],Ve,{both:!1,n:12}),n.strip("rear",[[.42,.38],[.6,.38]],[[.44,.32],[.58,.32]],nt,{out:.012}),st(i,0,.95,2.2,.04),n.mirror(.76,1.04,t),n.handle(-.05,.82),n.handle(-.9,.84),{h:2,jet:[2.22,.36],shine:1}},mpv(i,e){let t="#a9703c",n=dt(i,e,{paint:t,deck:[[2.12,.78],[2.07,.9],[1.75,1],[1.2,1.06],[0,1.08],[-1.6,1.12],[-2.06,1.1],[-2.12,1.02]],wide:[[2.12,.82],[1.7,.89],[0,.89],[-1.7,.89],[-2.12,.84]],wheels:[1.36,-1.3],r:.34,arch:.39,sill:.25,doors:[.86,-.14,-1.02],hood:1.26,flare:.02,bowF:.18,bowB:.06,round:.1,tuck:.04,cabin:{roof:[[1.34,1.03],[.9,1.32],[.5,1.56],[.1,1.66],[-.8,1.68],[-1.65,1.62],[-1.94,1.5],[-2.08,1.1]],glass:[1.28,.52,-1.99,-2],side:[1,-1.86],posts:[[-.1,-.18],[-1,-1.08]],lean:.27,inset:.07,round:.12,bow:.18,bowB:.04},rim:{n:5,twin:!0,c:"#cdd2db",w:.14,caliper:"#555"},tyre:.22});n.strip("front",[[-.44,.84],[.44,.84]],[[-.38,.66],[.38,.66]],Ve,{both:!1,n:10}),ki(n,-.4,.4,.68,.83,3,nt,{out:.016}),st(i,0,.755,-2.15,.055),n.strip("front",[[.46,.86],[.8,.94]],[[.46,.7],[.82,.78]],"#1a1e26",{m:4}),n.oval("front",.6,.81,.055,.05,Ot,{glow:!0,out:.016}),n.oval("front",.73,.84,.045,.045,Ot,{glow:!0,out:.016}),n.strip("front",[[.47,.72],[.81,.796]],[[.47,.706],[.81,.782]],Ot,{glow:!0,out:.016}),n.strip("front",[[-.56,.5],[.56,.5]],[[-.48,.34],[.48,.34]],Ve,{both:!1,n:12}),n.oval("front",.69,.47,.075,.055,Ve),n.oval("front",.69,.47,.042,.036,Ot,{glow:!0,out:.014}),i.box(1.24,.36,.02,co,0,1.34,2.055,{rx:-.28}),n.strip("rear",[[.6,1.02],[.77,1]],[[.72,.8],[.82,.8]],"#4a0a12",{m:4}),n.strip("rear",[[.72,.985],[.76,.985]],[[.77,.82],[.81,.82]],Vt,{glow:!0,out:.014,n:2,m:4}),n.strip("rear",[[.62,1],[.75,.99]],[[.63,.975],[.75,.965]],Vt,{glow:!0,out:.014,n:3}),n.patch("rear",-.56,.56,.955,.985,nt,{both:!1,n:10,out:.012}),St(n,.82),st(i,0,1.04,2.125,.042),n.strip("rear",[[-.72,.46],[.72,.46]],[[-.64,.34],[.64,.34]],Ve,{both:!1,n:12}),n.patch("rear",.68,.78,.52,.56,Vt,{glow:!0,out:.014,n:2}),i.box(1.2,.035,.18,t,0,1.63,1.9),i.box(.26,.02,.03,Vt,0,1.63,1.995);for(let r of[-1,1]){i.box(.035,.035,1.6,"#23262e",r*.57,1.71,.75);for(let s of[0,1.5])i.box(.035,.06,.06,"#23262e",r*.57,1.68,s)}return n.strip("side",[[.92,.42],[-.88,.42]],[[.92,.385],[-.88,.385]],nt,{n:12,m:1}),n.mirror(.98,1.18,t,.18),n.handle(.02,.92),n.handle(-.86,.93),{h:2.3,jet:[2.15,.4],shine:.9}},classic50(i,e){let t="#f3e7c4",n=dt(i,e,{paint:t,deck:[[2.02,.74],[1.96,.9],[1.6,1.02],[.95,1.06],[.7,1.06],[0,1.03],[-1,1.02],[-1.6,.96],[-1.94,.8],[-2.04,.62]],wide:[[2.02,.66],[1.5,.84],[.6,.83],[-1.2,.85],[-1.8,.78],[-2.04,.64]],wheels:[1.22,-1.26],r:.35,arch:.4,sill:.26,doors:[.66,-.24,-.98],hood:.9,flare:.05,bowF:.2,bowB:.2,round:.2,crown:.05,tuck:.1,crease:.3,cabin:{roof:[[.86,1.04],[.6,1.28],[.3,1.47],[-.25,1.55],[-.85,1.5],[-1.3,1.28],[-1.66,.95]],glass:[.8,.33,-.92,-1.34],side:[.6,-1.1],posts:[[-.2,-.28]],lean:.34,inset:.09,round:.2,trim:nt,postPaint:t},rim:{steel:!0,n:8,c:t,lip:nt,hub:nt,size:.62},tyre:.2,skirt:t});for(let r of[-1,1]){let s=-n.find(.55,.8,1);i.add(new Q(.115,.13,.2,20),t,r*.55,.8,s+.06,{rx:-Nt}),i.add(new mt(.105,.016,8,22),nt,r*.55,.8,s-.04);let o=new ze(.096,16,8);o.scale(1,1,.35),e.add(o,Ot,r*.55,.8,s-.035),e.add(new ze(.036,10,8),dc,r*.55,.6,-n.find(.55,.6,1)-.01);let a=-n.find(.5,.74,-1);i.add(new Q(.075,.075,.12,16),nt,r*.5,.74,a-.02,{rx:Nt}),e.add(new Q(.058,.058,.02,16),Vt,r*.5,.74,a+.045,{rx:Nt})}n.strip("front",[[-.34,.76],[0,.84],[.34,.76]],[[-.4,.54],[0,.5],[.4,.54]],Ve,{both:!1,n:14,m:8,out:.008});for(let r=0;r<6;r++){let s=.55+.044*r;n.patch("front",-.34,.34,s,s+.016,nt,{both:!1,out:.016,n:8,m:1})}for(let[r,s]of[[-2.1,1.44],[2.1,1.36]]){i.box(s,.1,.07,nt,0,.42,r);for(let o of[-1,1])i.box(.07,.2,.09,nt,o*.34,.45,r*1.012),i.box(.07,.1,.3,nt,o*s/2,.42,r*.94)}return n.strip("side",[[1.75,.76],[-1.6,.72]],[[1.75,.742],[-1.6,.702]],nt,{n:16,m:1}),n.patch("top",-.014,.014,1.85,.95,nt,{both:!1,n:1,m:12,out:.012}),st(i,0,.9,-2.02,.04),St(n,.6),n.mirror(.62,1.12,nt,.13),n.handle(-.06,.86),n.handle(-.42,.86),i.add(new Q(.05,.05,.08,10),Vt,0,1.6,.35),{h:2.1,jet:[2.1,.34],shine:.6}}};var Mn=Math.PI/2,Xt="#0a0b10",ru="#14161d";var Ye="#dfe5ee",Zt="#fff8e4",Dt="#ff1f2e",jn="#ff9a1f",xn="#4a0a12",hi="#8d94a3",_t=i=>{i(1),i(-1)},un=({p:i,F:e,B:t,ny:n,hy:r,by:s,ty:o,w:a,r:c,ws:l,t0:h,t1:f,rw:d,ry:u,wf:g,wb:x,x:m={},cab:p={},doors:y,...v})=>({paint:i,r:c,arch:c+.045,wheels:[g,x],doors:y,deck:[[e,n],[e-.06,n+(r-n)*.62],[e-.4,r],[l,s],[0,s+.02],[Math.max(d,t+.5),Math.max(o,s+.01)],[t+.12,o],[t,o-.13]],wide:[[e,a-.09],[e-.45,a-.01],[0,a],[t+.5,a],[t,a-.07]],cabin:{roof:[[l,s-.05],[(l+h)/2,s+(u-s)*.6],[h,u-.05],[(h+f)/2,u],[f,u-.04],[(f+d)/2,o+(u-o)*.62],[d,o-.02]],glass:[l-.05,h+.06,f-.02,d+.1],side:[l-.26,d+.36],posts:y&&y.length>1?[[y[1]+.02,y[1]-.06]]:[],lean:.4,inset:.08,...p},...v,...m}),pc=(i,e,t,n,r,s=.03,o={})=>{i.strip("front",[[e,r],[t,r+s]],[[e+.02,n],[t,n+s]],"#161a21"),i.strip("front",[[e+.03,r-.02],[t-.01,r+s-.02]],[[e+.03,r-.04],[t-.01,r+s-.042]],o.col||Zt,{glow:!0,out:.014});for(let a=0;a<(o.n??2);a++){let c=e+.07+(t-e-.12)*a/Math.max(1,(o.n??2)-1||1);i.oval("front",c,(n+r)/2+s*.4-.01,.03,.026,Zt,{glow:!0,out:.016})}},Jl=(i,e,t,n,r)=>{i.strip("rear",[[e,r],[t,r]],[[e+.02,n],[t,n]],xn,{m:4}),i.strip("rear",[[e+.03,r-.02],[t-.01,r-.02]],[[e+.03,r-.05],[t-.01,r-.05]],Dt,{glow:!0,out:.014}),i.strip("rear",[[t-.06,r-.05],[t-.02,r-.05]],[[t-.06,n+.02],[t-.02,n+.02]],Dt,{glow:!0,out:.014,n:2})},an=(i,e,t,n,r,s=0,o="#5b616e",a={})=>{i.strip("front",[[-t,r],[t,r]],[[-e,n],[e,n]],Xt,{both:!1,n:12,m:6,out:.006,...a}),s&&ki(i,-e,e,n+.01,r-.01,s,o,{out:.02})},fi=(i,e,t,n=.62,r=Xt)=>i.strip("rear",[[-n,t],[n,t]],[[-n+.08,e],[n-.08,e]],r,{both:!1,n:12}),$l=(i,e,t,n=.04)=>{i.oval("front",e,t,n*1.6,n*1.4,Xt),i.oval("front",e,t,n,n*.9,Zt,{glow:!0,out:.014})},mr=(i,e,t,n,r,s,o=Ye,a)=>{let c=-t.find(n,r,1);_t(l=>{a&&i.add(new Q(s*1.05,s*1.2,.2,18),a,l*n,r,c+.07,{rx:-Mn}),i.add(new Q(s*1.12,s*1.12,.05,20),o,l*n,r,c-.03,{rx:Mn});let h=new ze(s*.94,14,8);h.scale(1,1,.35),e.add(h,Zt,l*n,r,c-.045)})},Y1=(i,e,t,n,r,s,o=Dt)=>{let a=-t.find(n,r,-1);_t(c=>{i.add(new Q(s*1.25,s*1.25,.06,14),Ye,c*n,r,a+0,{rx:Mn}),e.add(new Q(s,s,.02,14),o,c*n,r,a+.036,{rx:Mn})})},gr=(i,e,t,n,r=.1,s=Ye)=>{i.box(t,r,.08,s,0,n,e),_t(o=>{i.box(.06,r*1.9,.1,s,o*t*.24,n+.02,e*1.01),i.box(.07,r,.3,s,o*t/2,n,e-Math.sign(e)*.13)})},os=(i,e,t,n,r=1.1)=>i.box(r,.04,.26,e,0,t.roof(-n)+0,n+.06,{rx:.06}),xr=(i,e,t,n,r=Ye)=>_t(s=>{let[o,a]=e.edge(-t+n/2),[c,l]=e.edge(-t-n/2),h=Math.min(o,c)-.02;i.box(.04,.035,Math.hypot(n,a-l),r,s*h,(a+l)/2+.09,t,{rx:Math.atan((a-l)/n)});for(let f of[-1,1])i.box(.045,.14,.08,r,s*h,e.edge(-t-f*n*.42)[1]+.03,t+f*n*.42)}),eu=(i,e,t,n,r=.34)=>_t(s=>{i.box(.46,.14,.46,e,s*r,n,t),i.box(.46,.5,.13,e,s*r,n+.24,t+.27,{rx:-.18}),i.box(.26,.15,.1,e,s*r,n+.55,t+.34,{rx:-.18})}),tu=(i,e,t,n,r,s,o)=>{i.box(e,r,.025,"#22384a",0,t+r/2*Math.cos(s),n+r/2*Math.sin(s),{rx:s}),i.box(e+.06,.04,.045,o,0,t+r*Math.cos(s),n+r*Math.sin(s),{rx:s}),_t(a=>i.box(.045,r,.045,o,a*(e/2+.01),t+r/2*Math.cos(s),n+r/2*Math.sin(s),{rx:s}))},nu=(i,e,t,n)=>{i.add(new mt(.16,.022,6,18),Xt,e,t,n,{rx:-.35}),i.box(.28,.03,.03,ru,e,t,n)},iu=(i,e,t,n,r,s)=>{i.add(new oi([[r*.55,-.1],[r*.94,-.1],[r,-.05],[r,.05],[r*.94,.1],[r*.55,.1]].map(o=>new be(...o)),24),"#17181e",e,t,n,{rx:Mn}),i.add(new Q(r*.6,r*.6,.12,18),s,e,t,n+.03,{rx:Mn})},su={chhotu(i,e){let t="#f7f7f2",n=dt(i,e,un({p:t,F:1.72,B:-1.7,ny:.72,hy:.86,by:.93,ty:.95,w:.76,r:.29,ws:.86,t0:.42,t1:-1.28,rw:-1.66,ry:1.46,wf:1.1,wb:-1.1,doors:[.62,-.38],hood:.8,sill:.24,flare:.005,bowF:.06,bowB:.04,round:.05,crease:.6,tuck:.03,cab:{side:[.6,-1.4],lean:.28,round:.07,bow:.08},rim:{steel:!0,caliper:hi,n:8,c:"#c9ced8",hub:Xt,size:.64},tyre:.18}));return an(n,.62,.62,.6,.76,3,"#3a3f4a"),n.patch("front",.4,.6,.62,.75,Zt,{glow:!0,out:.024,n:3}),n.patch("front",.62,.68,.62,.75,jn,{glow:!0,out:.024,n:2}),n.patch("front",-.68,.68,.36,.46,"#23262e",{both:!1,n:10,out:.03}),st(i,0,.8,-1.725,.035),n.patch("rear",.5,.68,.66,.82,xn,{n:3}),n.patch("rear",.52,.66,.75,.81,Dt,{glow:!0,out:.014,n:2}),n.patch("rear",.52,.66,.68,.73,jn,{glow:!0,out:.014,n:2}),St(n,.6),n.patch("rear",-.68,.68,.34,.44,"#23262e",{both:!1,n:10,out:.03}),n.strip("side",[[1.6,.62],[-1.6,.62]],[[1.6,.55],[-1.6,.55]],"#d8202c",{n:14,m:1}),n.mirror(.64,1,Xt,.13),n.handle(-.25,.8,Xt),i.box(1,.03,.7,Ye,0,1.53,.3),_t(r=>i.box(.04,.08,.04,Ye,r*.46,1.49,.02)),i.box(.6,.2,.5,"#9c5a2c",-.1,1.64,.3),i.box(.62,.03,.06,"#3a2414",-.1,1.68,.3),{h:2.35,jet:[1.72,.34],shine:.5}},dabba(i,e){let t="#39a9e0",n=dt(i,e,un({p:t,F:1.8,B:-1.78,ny:.78,hy:.97,by:1.04,ty:1.06,w:.8,r:.31,ws:1.12,t0:.62,t1:-1.4,rw:-1.74,ry:1.68,wf:1.2,wb:-1.18,doors:[.86,-.06,-.9],hood:1.06,sill:.25,flare:.01,bowF:.12,bowB:.05,round:.08,tuck:.03,cab:{side:[.86,-1.56],posts:[[-.02,-.1],[-.86,-.94]],lean:.2,round:.09,bow:.12,postPaint:Xt},rim:{n:6,c:"#cfd4dd",w:.2,caliper:"#555"},tyre:.19}));return an(n,.36,.42,.66,.78,2,Ye),pc(n,.44,.7,.7,.86,.03,{n:1}),an(n,.5,.56,.36,.5,2),$l(n,.64,.44,.035),st(i,0,.86,-1.8,.045),Jl(n,.5,.7,.72,.94),St(n,.72),fi(n,.32,.42),os(i,t,n,1.44,1),xr(i,n,.35,1.5),n.mirror(.9,1.14,t,.15),n.handle(.08,.9),n.handle(-.76,.9),{h:2.3,jet:[1.8,.36],shine:.8}},jugnu(i,e){let t="#ee2b1f",n="#12141b",r=dt(i,e,un({p:t,F:1.95,B:-1.88,ny:.68,hy:.84,by:.95,ty:1,w:.88,r:.335,ws:1,t0:.42,t1:-1.05,rw:-1.72,ry:1.47,wf:1.24,wb:-1.24,doors:[.8,-.18,-.98],hood:.98,flare:.05,bowF:.22,bowB:.16,round:.12,tuck:.07,crease:1.4,cab:{roofPaint:n,rear:n,postPaint:n,side:[.74,-1.4],lean:.38,round:.13},rim:{n:5,twin:!0,c:"#d5dae3",w:.13,caliper:"#ee2b1f"},tyre:.23}));return an(r,.42,.54,.42,.66,3,"#444a57"),r.strip("front",[[-.5,.68],[.5,.68]],[[-.5,.655],[.5,.655]],Ye,{both:!1,out:.02,n:10}),pc(r,.52,.76,.6,.72,.04),$l(r,.7,.44),st(i,0,.62,-1.985,.045),Jl(r,.5,.76,.68,.86),St(r,.62),fi(r,.28,.42,.7),In(i,r,[.44],.33,.045),os(i,n,r,1.36,1.1),r.mirror(.76,1.03,n),r.handle(-.04,.84),{h:2.05,jet:[1.95,.36],shine:1}},tiffin(i,e){let t="#ffc414",n="#15171f",r=dt(i,e,un({p:t,F:1.86,B:-1.84,ny:.84,hy:.98,by:1.02,ty:1.04,w:.82,r:.31,ws:1.72,t0:1.2,t1:-1.6,rw:-1.8,ry:1.78,wf:1.26,wb:-1.22,doors:[1.3,.42,-.62],sill:.3,flare:.005,bowF:.12,bowB:.03,round:.05,tuck:.02,crease:.4,cab:{glass:[1.67,1.26,-1.6,-1.795],side:[1.42,-1.62],posts:[[.46,.38],[-.58,-.66]],lean:.13,inset:.04,round:.1,bow:.14,postPaint:t,trim:n},rim:{steel:!0,caliper:hi,n:8,c:"#e2e6ee",size:.62},tyre:.19}));return mr(i,e,r,.56,.76,.1,Ye),r.patch("front",.42,.7,.56,.62,jn,{glow:!0,out:.012,n:3}),r.patch("front",-.34,.34,.7,.78,n,{both:!1,n:8}),r.patch("front",-.76,.76,.4,.5,n,{both:!1,n:12,out:.03}),st(i,0,.9,-1.9,.05),r.strip("side",[[1.6,.9],[-1.76,.9]],[[1.6,.82],[-1.76,.82]],n,{n:16,m:1}),r.strip("side",[[1.6,.78],[-1.76,.78]],[[1.6,.755],[-1.76,.755]],n,{n:16,m:1}),r.patch("rear",.56,.7,.58,.88,xn,{n:2,m:4}),r.patch("rear",.58,.68,.74,.86,Dt,{glow:!0,out:.014,n:2}),r.patch("rear",.58,.68,.61,.71,jn,{glow:!0,out:.014,n:2}),St(r,.68),r.patch("rear",-.76,.76,.38,.48,n,{both:!1,n:12,out:.03}),i.box(.9,.18,.1,n,0,1.88,-.95),i.box(.82,.11,.11,"#fff",0,1.88,-.95),_t(s=>e.add(new ze(.06,10,8),Dt,s*.58,1.84,-1)),xr(i,r,.5,2.2,n),i.box(1,.24,.8,"#2f6fd6",0,1.92,.7),i.box(.6,.2,.5,"#e0392f",.1,2.12,.72),r.mirror(1.4,1.2,n,.15),{h:2.7,jet:[1.88,.4],shine:.5}},banjara(i,e){let t="#2f5f8f",n="#f2f4f7",r="#1a1c22",s=dt(i,e,un({p:t,F:2.02,B:-1.94,ny:.9,hy:1.03,by:1.1,ty:1.14,w:.9,r:.375,ws:1.1,t0:.52,t1:-1.2,rw:-1.8,ry:1.66,wf:1.28,wb:-1.24,doors:[.84,-.14,-.98],hood:1.06,sill:.34,lift:.05,clad:r,flare:.03,bowF:.14,bowB:.08,round:.1,tuck:.04,skirt:r,cab:{roofPaint:n,side:[.86,-1.5],lean:.27,round:.12,postPaint:Xt},rim:{n:5,c:"#cfd4dd",w:.3,caliper:"#555"},tyre:.25}));an(s,.5,.56,.66,.86,0);for(let o=0;o<7;o++)s.oval("front",-.42+.14*o,.76,.045,.06,"#4b5160",{both:!1,out:.018});s.strip("front",[[-.84,.95],[.84,.95]],[[-.84,.925],[.84,.925]],"#eaf6ff",{both:!1,glow:!0,out:.014,n:14});for(let o of[.8,.7])s.strip("front",[[.62,o],[.8,o+.01]],[[.62,o-.06],[.8,o-.05]],Zt,{glow:!0,out:.016,n:3});return s.strip("front",[[-.8,.56],[.8,.56]],[[-.72,.4],[.72,.4]],r,{both:!1,n:12,out:.012}),s.strip("front",[[-.4,.46],[.4,.46]],[[-.36,.38],[.36,.38]],"#c5cad4",{both:!1,out:.03}),st(i,0,.89,-2.04,.045),s.strip("rear",[[-.84,1.02],[.84,1.02]],[[-.84,.95],[.84,.95]],xn,{both:!1,n:14}),s.strip("rear",[[-.83,.995],[.83,.995]],[[-.83,.975],[.83,.975]],Dt,{both:!1,glow:!0,out:.014,n:14}),s.strip("rear",[[.66,.95],[.84,.95]],[[.7,.8],[.84,.8]],xn),s.strip("rear",[[.74,.94],[.8,.94]],[[.76,.82],[.82,.82]],Dt,{glow:!0,out:.014,n:2}),St(s,.76),fi(s,.38,.58,.84,r),os(i,n,s,1.38,1.1),xr(i,s,.4,1.5,"#23262e"),s.mirror(.9,1.2,n),s.handle(0,.95),s.handle(-.84,.95),{h:2.3,jet:[2,.45],shine:.9}},kisan(i,e){let t="#4f7a3a",n="#191b21",r=dt(i,e,un({p:t,F:2.2,B:-2.2,ny:.98,hy:1.1,by:1.16,ty:1.12,w:.92,r:.42,ws:1.12,t0:.66,t1:-.32,rw:-.62,ry:1.82,wf:1.36,wb:-1.3,doors:[.86,-.12],hood:1.1,sill:.42,lift:.03,clad:n,flare:.02,bowF:.1,bowB:.02,round:.07,tuck:.03,skirt:n,cab:{side:[.88,-.44],glass:[1.06,.7,-.36,-.56],posts:[[-.06,-.14]],lean:.2,round:.1,bow:.1},rim:{steel:!0,caliper:hi,n:8,c:"#c9ced8",hub:hi,size:.6},tyre:.29}));an(r,.5,.54,.74,.96,3,Ye),r.patch("front",.58,.84,.76,.96,"#161a21",{n:3}),r.oval("front",.71,.86,.08,.075,Zt,{glow:!0,out:.016}),r.patch("front",.8,.85,.78,.94,jn,{glow:!0,out:.016,n:2}),i.box(1.8,.16,.14,"#c5cad4",0,.58,-2.2),_t(s=>i.add(new mt(.26,.03,8,16,Math.PI),"#c5cad4",s*.3,.66,-2.24)),i.box(.6,.05,.05,"#c5cad4",0,.92,-2.24),st(i,0,1.03,-2.21,.05),i.box(1.5,.04,1.44,"#23262e",0,1.14,1.42),_t(s=>{i.box(.09,.2,1.56,t,s*.83,1.2,1.4),i.box(.05,.05,1.5,Ye,s*.83,1.34,1.4)}),i.box(1.74,.2,.08,t,0,1.2,2.16);for(let[s,o,a,c,l,h,f]of[[-.36,1.32,1.2,.62,.34,.9,"#e4b93c"],[.36,1.32,1.2,.62,.34,.9,"#d6a62c"],[0,1.64,1.2,.7,.32,.9,"#ecc750"],[0,1.3,1.86,1.2,.3,.4,"#d9ab34"]]){i.box(c,l,h,f,s,o,a);for(let d of[-.25,.25])i.box(c+.02,l+.02,.03,"#8a5a1c",s,o,a+h*d)}return i.box(1.4,.05,.05,n,0,1.9,.44),_t(s=>{i.box(.05,.72,.05,n,s*.68,1.52,.62),e.add(new Q(.06,.06,.02,12),"#fff3b0",s*.3,1.9,.38,{rx:Mn})}),r.patch("rear",.68,.82,.68,.94,xn,{n:2,m:4}),r.patch("rear",.7,.8,.82,.92,Dt,{glow:!0,out:.014,n:2}),r.patch("rear",.7,.8,.71,.8,jn,{glow:!0,out:.014,n:2}),St(r,.72),i.box(1.7,.14,.14,"#c5cad4",0,.56,2.2),r.mirror(.9,1.3,n,.2),r.handle(0,1,n),{h:2.7,jet:[2.2,.5],shine:.5}},garuda(i,e){let t="#1d2b45",n="#101218",r=dt(i,e,un({p:t,F:2.16,B:-2.1,ny:1,hy:1.12,by:1.18,ty:1.2,w:.97,r:.42,ws:1.12,t0:.5,t1:-1.3,rw:-1.94,ry:1.78,wf:1.36,wb:-1.32,doors:[.84,-.18,-1.04],hood:1.08,sill:.36,lift:.05,flare:.04,bowF:.16,bowB:.08,round:.1,tuck:.05,skirt:n,clad:n,crease:1.6,cab:{side:[.88,-1.66],posts:[[-.14,-.22],[-1,-1.08]],lean:.28,round:.13,roofPaint:n,bow:.16},rim:{n:5,twin:!0,c:"#d9dde6",w:.14,caliper:"#e8a33d"},tyre:.28}));r.strip("front",[[.54,.98],[.84,.99]],[[.56,.935],[.84,.945]],Zt,{glow:!0,out:.014}),r.strip("front",[[-.5,.98],[.5,.98]],[[-.42,.66],[.42,.66]],Xt,{both:!1,n:12,m:6});for(let s=0;s<5;s++)for(let o=0;o<7;o++)r.patch("front",-.4+.125*o-.03*(s%2),-.35+.125*o-.03*(s%2),.7+.055*s,.722+.055*s,"#aab2c2",{both:!1,out:.018,n:1,m:1});r.strip("front",[[.58,.86],[.86,.87]],[[.62,.6],[.86,.62]],"#161a21",{m:4});for(let s of[.8,.7])r.oval("front",.76,s,.06,.035,Zt,{glow:!0,out:.016});return r.strip("front",[[-.8,.54],[.8,.54]],[[-.72,.42],[.72,.42]],n,{both:!1,n:12,out:.02}),r.strip("front",[[-.5,.47],[.5,.47]],[[-.46,.42],[.46,.42]],"#c5cad4",{both:!1,out:.034}),st(i,0,1.05,-2.18,.05),r.strip("rear",[[-.84,1.06],[.84,1.06]],[[-.84,1],[.84,1]],xn,{both:!1,n:16}),r.strip("rear",[[-.83,1.04],[.83,1.04]],[[-.83,1.02],[.83,1.02]],Dt,{both:!1,glow:!0,out:.014,n:16}),r.strip("rear",[[.72,1],[.78,1]],[[.76,.8],[.82,.8]],Dt,{glow:!0,out:.014,n:2}),St(r,.86),fi(r,.4,.62,.9,n),_t(s=>i.box(.24,.07,.04,Ye,s*.6,.5,2.13)),os(i,n,r,1.48,1.14),xr(i,r,.45,1.8,"#c5cad4"),r.mirror(.9,1.28,t,.19),r.handle(-.02,1.02),r.handle(-.88,1.02),{h:2.45,jet:[2.14,.5],shine:1}},weekend(i,e){let t="#8c2f39",n=dt(i,e,un({p:t,F:2.16,B:-2.18,ny:.7,hy:.87,by:.96,ty:1.02,w:.9,r:.35,ws:.98,t0:.38,t1:-1.72,rw:-2.08,ry:1.46,wf:1.36,wb:-1.34,doors:[.74,-.22,-1.06],hood:.98,flare:.025,bowF:.18,bowB:.08,round:.09,tuck:.05,cab:{side:[.72,-1.86],posts:[[-.18,-.26],[-1.02,-1.1]],lean:.36,round:.11,trim:Ye},rim:{n:5,c:"#c9ced8",w:.22,caliper:"#555"},tyre:.24}));an(n,.36,.44,.54,.74,4,"#8b93a3"),n.strip("front",[[-.4,.73],[-.34,.73]],[[.34,.56],[.4,.56]],Ye,{both:!1,out:.026,n:10,m:1}),pc(n,.48,.82,.6,.76,.04),an(n,.6,.7,.34,.44),st(i,0,.645,-2.2,.05),Jl(n,.52,.8,.68,.88),St(n,.7),fi(n,.28,.4,.7),In(i,n,[.5],.32,.045),xr(i,n,.75,2.2);let r=new ze(1,18,10);r.scale(.5,.17,1),i.add(r,"#20232c",0,1.64,.65);for(let s of[.1,1.15])i.box(1,.03,.06,Ye,0,1.53,s);return n.mirror(.74,1.04,t),n.handle(-.06,.84),n.handle(-.9,.85),{h:2.3,jet:[2.2,.36],shine:.9}},laddoo(i,e){let t="#ff9d2e",n="#fff6e6",r=dt(i,e,un({p:t,F:1.42,B:-1.4,ny:.74,hy:.9,by:.98,ty:1.02,w:.78,r:.31,ws:1.22,t0:.5,t1:-.7,rw:-1.34,ry:1.72,wf:.94,wb:-.92,doors:[.62,-.42],sill:.24,flare:.05,bowF:.3,bowB:.26,round:.2,tuck:.1,crease:.2,cab:{side:[.9,-1],posts:[[-.38,-.46]],glass:[1.16,.52,-.72,-1.22],lean:.3,round:.24,bow:.3,bowB:.22,roofPaint:n,rear:t,postPaint:n},rim:{n:4,c:n,w:.46,hub:t,caliper:"#555"},tyre:.19}));for(let[s,o]of[[.13,n],[.105,"#1a1e26"]])r.oval("front",.46,.78,s,s*.95,o,{out:s>.12?0:.01});r.oval("front",.46,.78,.07,.066,Zt,{glow:!0,out:.02}),r.strip("front",[[-.2,.6],[0,.55],[.2,.6]],[[-.17,.575],[0,.52],[.17,.575]],Xt,{both:!1,n:8}),st(i,0,.8,-1.45,.045);for(let s of[.1])r.oval("rear",.5,.8,s,s,xn);return r.oval("rear",.5,.8,.06,.06,Dt,{glow:!0,out:.014}),St(r,.6),r.mirror(.96,1.06,n,.13),r.handle(-.26,.86,n),e.box(.02,.05,.14,"#5ef0b0",.8,.84,.98),{h:2.3,jet:[1.45,.4],shine:.7}},taxi(i,e){let t="#14151b",n="#ffc81e",r=dt(i,e,un({p:t,F:1.98,B:-2,ny:.74,hy:.9,by:.96,ty:.94,w:.78,r:.33,ws:.8,t0:.4,t1:-.94,rw:-1.3,ry:1.46,wf:1.2,wb:-1.22,doors:[.62,-.24,-.98],hood:.84,boot:-1.36,sill:.26,flare:.01,bowF:.08,bowB:.06,round:.07,tuck:.05,crease:1.8,cab:{roofPaint:n,rear:n,postPaint:n,side:[.56,-1.1],posts:[[-.18,-.26]],lean:.3,round:.11,bow:.1,trim:Ye},rim:{steel:!0,caliper:hi,n:8,c:n,lip:Ye,hub:Ye,size:.6},tyre:.19}));return an(r,.6,.62,.56,.78,5,Ye),mr(i,e,r,.55,.67,.1),mr(i,e,r,.34,.67,.07),r.patch("front",.5,.64,.44,.49,jn,{glow:!0,out:.012,n:2}),gr(i,-2.04,1.5,.42,.08),r.patch("rear",.56,.7,.56,.86,xn,{n:2,m:4}),r.patch("rear",.58,.68,.72,.84,Dt,{glow:!0,out:.014,n:2}),r.patch("rear",.58,.68,.6,.7,jn,{glow:!0,out:.014,n:2}),St(r,.64),gr(i,2.05,1.5,.42,.08),r.strip("side",[[1.86,.76],[-1.9,.76]],[[1.86,.745],[-1.9,.745]],Ye,{n:14,m:1}),i.box(.5,.17,.2,n,0,1.58,.12),e.box(.44,.1,.21,"#fff2b8",0,1.58,.12),xr(i,r,.4,1),i.box(.14,.18,.1,"#c9ced8",.76,1,-.86),i.box(.09,.08,.02,Dt,.76,1.03,-.915),r.mirror(.6,1.04,Ye,.12),r.handle(-.08,.84),r.handle(-.82,.84),st(i,0,.84,-2,.035),{h:2.2,jet:[2.02,.36],shine:.7}},shehzada(i,e){let t="#5b1f3a",n=dt(i,e,un({p:t,F:2.26,B:-2.24,ny:.74,hy:.88,by:.95,ty:.95,w:.92,r:.35,ws:.68,t0:.24,t1:-.9,rw:-1.34,ry:1.36,wf:1.42,wb:-1.34,doors:[.5,-.3,-1.04],hood:.72,boot:-1.42,flare:.02,bowF:.06,bowB:.05,round:.08,tuck:.08,crease:2.2,cab:{roofPaint:"#16131a",rear:"#16131a",side:[.44,-1.12],posts:[[-.24,-.32]],lean:.42,round:.11,trim:Ye},rim:{n:5,c:"#d9dde6",w:.34,lip:Ye,size:.68,caliper:"#555"},tyre:.27}));an(n,.76,.78,.5,.74,3,"#7d8492");for(let r of[.42,.64])mr(i,e,n,r,.62,.085);st(i,0,.62,-2.3,.05),gr(i,-2.3,1.76,.41,.08),_t(r=>n.patch("top",r>0?.2:-.25,r>0?.25:-.2,2.1,.74,"#e7c46a",{both:!1,n:1,m:10})),n.patch("rear",-.78,.78,.62,.8,Xt,{both:!1,n:14});for(let r of[.38,.54,.7])n.patch("rear",r-.065,r+.065,.65,.77,Dt,{glow:!0,out:.014,n:2});return St(n,.5),gr(i,2.28,1.74,.36,.08),In(i,n,[.6],.3,.045),n.strip("side",[[2.1,.52],[-2.1,.52]],[[2.1,.5],[-2.1,.5]],Ye,{n:16,m:1}),n.mirror(.48,1.03,Ye,.13),n.handle(-.14,.82),n.handle(-.88,.82),{h:2,jet:[2.24,.34],shine:1}},ladybird(i,e){let t="#d8232a",n="#15171f",r=dt(i,e,{paint:t,deck:[[1.92,.56],[1.86,.72],[1.55,.88],[1.1,.98],[.7,1.02],[0,1.02],[-1,1],[-1.5,.84],[-1.84,.62],[-1.94,.48]],wide:[[1.92,.5],[1.5,.76],[.9,.79],[-.9,.81],[-1.5,.76],[-1.94,.48]],wheels:[1.18,-1.16],r:.34,arch:.39,sill:.26,doors:[.64,-.42],hood:.86,flare:.1,bowF:.3,bowB:.34,round:.24,crown:.08,tuck:.14,crease:.1,cabin:{roof:[[.78,.98],[.5,1.26],[.18,1.46],[-.25,1.52],[-.75,1.42],[-1.25,1.14],[-1.66,.76]],glass:[.72,.22,-.72,-1.12],side:[.52,-.96],posts:[[-.38,-.46]],lean:.32,inset:.11,round:.24,bow:.14,trim:Ye,postPaint:t},rim:{steel:!0,caliper:hi,n:8,c:"#fff",lip:Ye,hub:Ye,size:.6},tyre:.2,skirt:n});mr(i,e,r,.52,.72,.115,Ye,t);for(let[s,o]of[[.26,1.35],[.3,.98]])_t(a=>r.oval("top",a*s,o,.09,.1,n,{both:!1}));for(let[s,o,a]of[[.3,.1,1.505],[.28,.55,1.47],[0,.32,1.525]])for(let c of s?[-1,1]:[1])i.add(new Q(.09,.09,.02,14),n,c*s,a,o,{rx:o>.4?.16:-.02});gr(i,-1.98,1.36,.4,.07),gr(i,1.98,1.36,.4,.07),Y1(i,e,r,.5,.6,.055);for(let s=0;s<4;s++)r.patch("rear",-.24,.24,.7+.035*s,.712+.035*s,n,{both:!1,n:4,m:1});return i.box(.42,.13,.03,"#f4f5f8",0,.52,2),r.mirror(.56,1.1,Ye,.11),r.handle(-.26,.88),st(i,0,.86,-1.72,.045),_t(s=>{i.box(.012,.24,.012,n,s*.14,1.6,-.12,{rz:s*-.3}),i.add(new ze(.035,8,6),n,s*.18,1.72,-.12)}),{h:2.2,jet:[1.94,.32],shine:.8}},teacup(i,e){let t="#0d5c46",n="#fff",r=dt(i,e,un({p:t,F:1.6,B:-1.58,ny:.62,hy:.8,by:.88,ty:.86,w:.77,r:.28,ws:.82,t0:.42,t1:-1,rw:-1.34,ry:1.38,wf:1.08,wb:-1.08,doors:[.58,-.4],hood:.8,sill:.2,flare:.07,bowF:.16,bowB:.12,round:.13,tuck:.08,crease:.2,cab:{roofPaint:n,rear:n,postPaint:n,side:[.56,-1.1],posts:[[-.36,-.43]],lean:.28,round:.1,bow:.14},clad:"#15171f",rim:{n:8,c:"#fff",w:.14,size:.66,caliper:"#555"},tyre:.2}));r.strip("front",[[-.34,.68],[.34,.68]],[[-.4,.46],[.4,.46]],Ye,{both:!1,n:10}),r.strip("front",[[-.31,.66],[.31,.66]],[[-.365,.48],[.365,.48]],Xt,{both:!1,n:10,out:.012}),ki(r,-.31,.31,.49,.65,4,Ye,{out:.022}),mr(i,e,r,.52,.64,.105);for(let s of[.14,.32]){let o=-r.find(s,.5,1);_t(a=>{i.add(new Q(.06,.06,.07,14),Ye,a*s,.42,o-.07,{rx:Mn}),e.add(new Q(.05,.05,.01,14),"#fff3b0",a*s,.42,o-.11,{rx:Mn})})}_t(s=>r.patch("top",s>0?.14:-.24,s>0?.24:-.14,1.5,.86,n,{both:!1,n:1,m:8})),r.patch("rear",.52,.66,.52,.76,xn,{n:2,m:3}),r.patch("rear",.54,.64,.64,.74,Dt,{glow:!0,out:.014,n:2}),St(r,.6),gr(i,1.63,1.3,.34,.05),In(i,r,[.08],.27,.035);for(let s=0;s<6;s++)for(let o=0;o<6;o++)(s+o)%2&&i.box(.15,.012,.15,t,-.375+.15*s,1.387-.01*Math.abs(s-2.5),-.1+.15*o);return r.mirror(.6,.96,n,.11),r.handle(-.28,.76),st(i,0,.74,-1.6,.035),{h:2,jet:[1.62,.28],shine:.9}},nineties(i,e){let t="#7f8fb8",n=dt(i,e,un({p:t,F:2.06,B:-2.06,ny:.62,hy:.78,by:.88,ty:.95,w:.84,r:.32,ws:.86,t0:.34,t1:-.88,rw:-1.42,ry:1.36,wf:1.3,wb:-1.26,doors:[.66,-.24,-1],hood:.9,boot:-1.5,flare:.01,bowF:.12,bowB:.08,round:.09,tuck:.06,crease:1,lower:"#5d6b91",lowerRows:3,cab:{side:[.6,-1.14],posts:[[-.2,-.28]],lean:.4,round:.11},rim:{n:7,c:"#c9ced8",w:.18,size:.64,caliper:"#555"},tyre:.21}));return an(n,.34,.36,.56,.66,2,Ye),n.patch("front",.4,.69,.52,.63,"#dfe9f5",{n:4}),n.patch("front",.44,.62,.54,.61,Zt,{glow:!0,out:.014,n:3}),n.patch("front",.7,.745,.52,.63,jn,{glow:!0,out:.01,n:2}),an(n,.52,.58,.32,.42,1),st(i,0,.61,-2.09,.035),n.patch("rear",-.68,.68,.68,.84,xn,{both:!1,n:14}),n.patch("rear",.4,.67,.76,.83,Dt,{glow:!0,out:.014,n:3}),n.patch("rear",.4,.67,.69,.745,jn,{glow:!0,out:.014,n:3}),St(n,.6),fi(n,.3,.38),os(i,t,n,1.92,1.2),_t(r=>i.box(.04,.1,.1,t,r*.5,.98,1.9)),i.box(.012,.6,.012,Xt,-.5,1.5,1.2,{rx:.3}),n.mirror(.62,.97,t,.14),n.handle(-.08,.78,Xt),n.handle(-.84,.79,Xt),{h:1.95,jet:[2.08,.32],shine:.8}},colonel(i,e){let t="#5e6b3a",n="#23271a",r=dt(i,e,{paint:t,deck:[[1.72,1],[1.68,1.05],[1.3,1.06],[.62,1.08],[.5,1.02],[-1,1],[-1.58,1],[-1.62,.96]],wide:[[1.72,.56],[1.1,.58],[.66,.64],[.5,.72],[0,.74],[-1.62,.74]],wheels:[1.12,-1.06],r:.42,arch:.46,sill:.46,lift:0,doors:[],hood:.6,flare:0,bowF:.02,bowB:.01,round:.04,crown:.015,tuck:.01,crease:0,cabin:{open:!0,roof:[[.6,1],[0,1.02],[-.6,1]],glass:[.5,.2,-.2,-.5],side:[.4,-.4]},rim:{steel:!0,caliper:hi,n:6,c:t,lip:n,hub:hi,size:.6},tyre:.24});_t(s=>{for(let o of[1.12])i.box(.34,.05,1,t,s*.75,.98,-o),i.box(.34,.05,.4,t,s*.75,.8,-o+.62,{rx:.95}),i.box(.34,.05,.24,t,s*.75,.92,-o-.58,{rx:-.5});i.box(.3,.05,.96,t,s*.76,.96,1.06),i.box(.2,.05,.9,n,s*.78,.5,-.05)}),i.box(1.26,.03,1.9,n,0,1.03,.55),eu(i,"#8a7a4a",.2,1.05,.33),i.box(1.1,.12,.34,"#8a7a4a",0,1.06,1.18),i.box(1.1,.36,.1,"#8a7a4a",0,1.24,1.4),tu(i,1.24,1.06,-.5,.46,.1,t),nu(i,.33,1.28,-.2);for(let s=0;s<5;s++)r.patch("front",-.28,.28,.67+.058*s,.695+.058*s,n,{both:!1,out:.008,n:3,m:1});_t(s=>{i.add(new Q(.1,.1,.05,18),n,s*.45,.84,-1.73,{rx:Mn}),e.add(new Q(.085,.085,.02,18),Zt,s*.45,.84,-1.76,{rx:Mn})}),i.box(1.5,.14,.08,n,0,.56,-1.84);for(let[s,o,a,c]of[[.2,-.93,.035,.17],[.13,-1,.17,.035],[.075,-1.01,.035,.3],[-.1,-.88,.17,.035],[-.17,-1.01,.035,.3]])i.box(a,.02,c,"#fff",s,1.083,o);return iu(i,.25,.86,1.74,.36,t),i.box(.3,.42,.16,t,-.42,.82,1.74),i.box(.03,.3,.02,"#fff",-.42,.82,1.83),i.box(.04,.04,.9,"#8a5a3c",.76,.8,.2),i.box(.02,.18,.24,hi,.77,.8,-.32),_t(s=>e.box(.09,.06,.02,Dt,s*.64,.88,1.64)),i.box(.012,1.1,.012,Xt,-.68,1.5,1.4,{rx:.12}),i.box(.24,.15,.01,"#ff9933",-.68,2.02,1.6),i.box(.24,.05,.012,"#fff",-.68,2.02,1.6),i.box(.24,.05,.012,"#138808",-.68,1.97,1.6),{h:2.3,jet:[1.8,.5],shine:.3}},monsoon(i,e){let t="#8fb6d6",n=dt(i,e,{paint:t,deck:[[2.26,.5],[2.18,.6],[1.8,.73],[1,.84],[.4,.88],[-.4,.9],[-1.2,.9],[-1.8,.78],[-2.16,.6],[-2.24,.5]],wide:[[2.26,.42],[1.9,.72],[1.2,.8],[0,.78],[-1.1,.85],[-1.7,.76],[-2.24,.42]],wheels:[1.36,-1.2],r:.345,arch:.39,sill:.24,doors:[.14,-.82],hood:.42,flare:.06,bowF:.32,bowB:.34,round:.2,crown:.07,tuck:.14,crease:.1,cabin:{roof:[[.34,.86],[.1,1.06],[-.18,1.2],[-.5,1.23],[-.95,1.16],[-1.5,.98],[-2,.68]],glass:[.3,-.14,-.98,-1.56],side:[.12,-1.2],posts:[[-.74,-.78]],lean:.4,inset:.11,round:.18,trim:Ye},rim:{n:16,c:"#e8ecf3",w:.05,lip:Ye,hub:Ye,size:.72,caliper:"#555"},tyre:.2});n.oval("front",0,.56,.3,.1,Ye,{both:!1}),n.oval("front",0,.56,.275,.08,Xt,{both:!1,out:.012}),n.patch("front",-.27,.27,.553,.567,Ye,{both:!1,out:.022}),st(i,0,.56,-2.32,.04),mr(i,e,n,.52,.68,.09,Ye,t),i.box(.26,.05,1,t,0,.88,-1.2,{rx:-.1});for(let r=0;r<4;r++)_t(s=>n.strip("top",[[s*.24,1.5-.08*r],[s*.4,1.48-.08*r]],[[s*.24,1.47-.08*r],[s*.4,1.45-.08*r]],Xt,{both:!1,n:2,m:1}));return _t(r=>{i.box(.4,.05,.06,Ye,r*.4,.48,-2.13,{ry:r*-.42}),i.box(.4,.05,.06,Ye,r*.42,.48,2.09,{ry:r*.42})}),n.patch("rear",.34,.48,.6,.66,xn,{n:2}),n.patch("rear",.36,.47,.61,.65,Dt,{glow:!0,out:.014,n:2}),St(n,.46),In(i,n,[.07],.36,.035),n.mirror(.2,.98,Ye,.1),n.handle(-.66,.74),{h:1.8,jet:[2.24,.36],shine:1}},maharani(i,e){let t="#1c1830",n="#c9c3b4",r=dt(i,e,{...un({p:t,F:2.26,B:-2.26,ny:.94,hy:1.04,by:1.08,ty:1.02,w:.95,r:.4,ws:.66,t0:.24,t1:-1.12,rw:-1.62,ry:1.6,wf:1.5,wb:-1.4,doors:[.5,-.36,-1.16],hood:.72,boot:-1.7,sill:.26,flare:.02,bowF:.08,bowB:.1,round:.1,tuck:.05,crease:.6,cab:{roofPaint:n,rear:n,side:[.4,-1.3],posts:[[-.3,-.38]],lean:.32,round:.13,trim:Ye},rim:{n:12,c:"#e3e7ee",w:.09,hub:t,caliper:"#555"},tyre:.26}),top:n});r.strip("front",[[-.37,.9],[0,.94],[.37,.9]],[[-.24,.56],[0,.46],[.24,.56]],"#e0bd6a",{both:!1,n:12,m:6,out:.012}),r.strip("front",[[-.34,.88],[0,.918],[.34,.88]],[[-.22,.575],[0,.485],[.22,.575]],Xt,{both:!1,n:12,m:6,out:.02});for(let s=0;s<9;s++){let o=-.26+.065*s;r.strip("front",[[o-.009,.88],[o+.009,.88]],[[o*.75-.009,.51+Math.abs(o)*.22],[o*.75+.009,.51+Math.abs(o)*.22]],"#e0bd6a",{both:!1,n:1,m:5,out:.03})}for(let s of[-.7,-.35,0,.35,.7]){let o=new ze(.045,8,6);o.scale(.45,1.5,.45),i.add(o,"#e0bd6a",Math.sin(s)*.05,1.03+Math.cos(s)*.03,-2.12,{rz:-s})}return r.patch("front",.46,.84,.8,.92,"#161a21",{n:4}),r.patch("front",.49,.82,.83,.89,Zt,{glow:!0,out:.014,n:4}),r.oval("front",.65,.6,.08,.075,Ye),r.oval("front",.65,.6,.06,.056,Zt,{glow:!0,out:.014}),r.strip("front",[[-.88,.44],[.88,.44]],[[-.86,.38],[.86,.38]],Ye,{both:!1,n:12,out:.03}),r.strip("side",[[2,.82],[-2,.82]],[[2,.805],[-2,.805]],Ye,{n:16,m:1}),r.patch("rear",.72,.84,.68,.94,xn,{n:2,m:4}),r.patch("rear",.745,.815,.71,.91,Dt,{glow:!0,out:.014,n:2,m:3}),St(r,.74),r.strip("rear",[[-.86,.46],[.86,.46]],[[-.84,.39],[.84,.39]],Ye,{both:!1,n:12,out:.03}),r.mirror(.5,1.16,t),r.handle(-.44,.94),r.handle(-.24,.94),st(i,0,.92,2.27,.05),{h:2.2,jet:[2.26,.4],shine:1}},nawab(i,e){let t="#6f7f6a",n="#14161d",r=dt(i,e,un({p:t,F:2.16,B:-2.16,ny:1,hy:1.13,by:1.2,ty:1.22,w:.97,r:.43,ws:1,t0:.5,t1:-1.5,rw:-2.02,ry:1.8,wf:1.38,wb:-1.32,doors:[.74,-.22,-1.06],hood:1,sill:.34,lift:.05,flare:.02,bowF:.12,bowB:.1,round:.1,tuck:.05,crease:.2,skirt:n,cab:{roofPaint:n,rear:n,side:[.76,-1.78],posts:[[-.18,-.25],[-1.02,-1.09]],lean:.26,round:.13},rim:{n:7,twin:!0,c:"#d9dde6",w:.1,caliper:"#555"},tyre:.28}));an(r,.52,.54,.86,.99,3,"#8b93a3"),pc(r,.58,.92,.85,.99,.02),an(r,.6,.72,.46,.56,2),r.strip("front",[[-.88,.6],[.88,.6]],[[-.88,.585],[.88,.585]],"#c9b98a",{both:!1,out:.014,n:14}),st(i,0,1.06,-2.18,.04);for(let s of[-.3,-.18,-.06,.06,.18,.3])i.box(.07,.02,.03,"#c9b98a",s,1.13,-2.08);r.strip("side",[[.72,.96],[.58,.96]],[[.72,.62],[.58,.62]],"#c9b98a",{n:2,m:4});for(let s=0;s<3;s++)r.strip("side",[[.7,.9-.1*s],[.6,.9-.1*s]],[[.7,.86-.1*s],[.6,.86-.1*s]],n,{n:2,m:1,out:.01});return r.patch("rear",-.92,.92,.92,1.06,n,{both:!1,n:14}),r.patch("rear",.7,.84,.7,.99,xn,{n:2,m:4}),r.patch("rear",.74,.8,.73,.96,Dt,{glow:!0,out:.014,n:2,m:4}),St(r,.78),fi(r,.4,.54,.86,n),_t(s=>i.box(.26,.07,.04,Ye,s*.58,.48,2.18)),os(i,n,r,1.66,1.16),r.mirror(.78,1.3,n,.19),r.handle(-.06,1.02,t),r.handle(-.9,1.03,t),{h:2.4,jet:[2.18,.5],shine:1}},killa(i,e){let t="#3f444e",n="#111318",r=dt(i,e,un({p:t,F:2.06,B:-1.96,ny:1.12,hy:1.24,by:1.27,ty:1.28,w:.9,r:.45,ws:1,t0:.78,t1:-1.8,rw:-1.94,ry:1.98,wf:1.3,wb:-1.24,doors:[.74,-.14,-1],hood:1,sill:.44,lift:0,clad:n,flare:.03,bowF:.03,bowB:.01,round:.05,crown:.015,tuck:.01,crease:.6,skirt:n,cab:{glass:[.95,.84,-1.81,-1.935],side:[.8,-1.72],posts:[[-.1,-.18],[-.96,-1.04]],lean:.09,inset:.03,round:.06,bow:.03,bowB:.01,trim:n},rim:{n:5,twin:!0,c:"#16181f",w:.16,lip:"#c9ced8",caliper:"#e01e2b"},tyre:.3}));return an(r,.4,.4,.82,1.06,3,Ye),st(i,0,.94,-2.1,.08),_t(s=>{i.add(new Q(.15,.15,.05,22),n,s*.62,.94,-2.07,{rx:Mn}),i.add(new mt(.13,.014,6,22),Ye,s*.62,.94,-2.1),e.add(new mt(.105,.02,6,22),Zt,s*.62,.94,-2.1),e.add(new Q(.055,.055,.02,14),Zt,s*.62,.94,-2.1,{rx:Mn}),i.box(.13,.06,.24,n,s*.72,1.3,-1.78),e.box(.1,.045,.03,jn,s*.72,1.3,-1.91)}),r.patch("front",-.88,.88,.5,.74,n,{both:!1,n:12,out:.05}),r.patch("front",-.36,.36,.5,.62,"#c5cad4",{both:!1,n:6,out:.064}),_t(s=>e.box(.24,.04,.02,Zt,s*.62,.66,-2.12)),iu(i,0,1.04,2.08,.36,t),st(i,0,1.04,2.175,.09),_t(s=>{i.box(.18,.1,.04,xn,s*.72,.72,2),e.box(.16,.05,.02,Dt,s*.72,.735,2.025)}),r.patch("rear",-.86,.86,.48,.62,n,{both:!1,n:10,out:.04}),r.strip("side",[[1.8,.88],[-1.86,.88]],[[1.8,.82],[-1.86,.82]],n,{n:14,m:1,out:.012}),_t(s=>i.box(.16,.07,1.4,"#c5cad4",s*.98,.44,-.02)),_t(s=>i.add(new Q(.05,.05,.5,12),Ye,s*1,.52,.42,{rx:Mn})),xr(i,r,.55,2,n),r.mirror(.8,1.42,t,.19),r.handle(0,1.08,n),r.handle(-.86,1.08,n),{h:2.75,jet:[2.2,.56],shine:.8}},breeze(i,e){let t="#18b7b0",n=dt(i,e,{paint:t,deck:[[2.04,.5],[1.96,.62],[1.5,.75],[.8,.83],[.4,.86],[-.5,.88],[-1.2,.9],[-1.8,.84],[-2,.72],[-2.06,.6]],wide:[[2.04,.72],[1.5,.87],[.2,.85],[-1.1,.9],[-1.7,.86],[-2.06,.74]],wheels:[1.26,-1.22],r:.335,arch:.38,sill:.2,doors:[.42,-.56],hood:.6,boot:-1.24,flare:.05,bowF:.3,bowB:.22,round:.15,tuck:.1,crease:1,cabin:{open:!0,roof:[[.6,.8],[0,.84],[-.9,.84]],glass:[.5,.2,-.2,-.5],side:[.4,-.4]},rim:{n:5,twin:!0,c:"#e3e7ee",w:.12,caliper:"#ff6b3d"},tyre:.25});return i.box(1.3,.02,1.24,ru,0,.885,.36),eu(i,"#e9d3ab",.3,.72,.34),tu(i,1.26,.84,-.52,.4,.62,Ye),nu(i,.34,1.02,-.08),_t(r=>{i.add(new mt(.17,.03,8,16,Math.PI),Ye,r*.34,1.04,.82);let s=new ze(1,12,8);s.scale(.24,.1,.5),i.add(s,t,r*.34,.92,1.06)}),an(n,.42,.36,.32,.5,2),n.strip("front",[[.44,.64],[.7,.74]],[[.5,.56],[.74,.64]],"#161b22",{n:8}),n.strip("front",[[.47,.635],[.69,.722]],[[.48,.612],[.7,.698]],Zt,{glow:!0,out:.014}),$l(n,.62,.4,.035),st(i,0,.58,-2.07,.04),n.oval("rear",.56,.72,.13,.075,xn),n.oval("rear",.62,.72,.05,.045,Dt,{glow:!0,out:.014}),n.oval("rear",.5,.72,.035,.035,Dt,{glow:!0,out:.014}),St(n,.55),fi(n,.26,.38),In(i,n,[.46],.32,.045),n.mirror(.5,.95,t,.14),n.handle(-.42,.72),i.box(.5,.28,.24,"#ff6b3d",0,1.05,1.5),i.box(.52,.03,.25,"#fff",0,1.08,1.5),{h:1.9,jet:[2.08,.36],shine:1}},dhamaka(i,e){let t="#ff6a13",n="#12131a",r=dt(i,e,un({p:t,F:2.2,B:-2.12,ny:.74,hy:.88,by:.95,ty:1,w:.95,r:.365,ws:.7,t0:.12,t1:-.7,rw:-1.68,ry:1.34,wf:1.36,wb:-1.28,doors:[.46,-.62],hood:.76,flare:.06,bowF:.16,bowB:.08,round:.1,tuck:.09,crease:2.4,cab:{side:[.42,-1.16],posts:[[-.58,-.66]],lean:.46,round:.12},rim:{n:5,twin:!0,c:"#1b1d25",w:.14,lip:t,size:.73,caliper:"#ffd23f"},tyre:.3}));an(r,.62,.72,.5,.74,3,"#3a3f4a");for(let s of[.6,.72,.82])r.strip("front",[[s-.03,.7],[s+.01,.71]],[[s-.05,.58],[s-.01,.59]],Zt,{glow:!0,out:.024,n:2});an(r,.5,.66,.3,.42),i.box(1.3,.03,.2,n,0,.24,-2.06),st(i,0,.62,-2.24,.055),_t(s=>{r.patch("top",s>0?.1:-.34,s>0?.34:-.1,2.02,.78,n,{both:!1,n:2,m:14}),i.box(.24,.012,.76,n,s*.22,1.355,.3)}),i.box(.6,.09,.5,t,0,.98,-1.2,{rx:-.08}),i.box(.5,.05,.02,Xt,0,.99,-1.46);for(let s=0;s<4;s++)i.box(.92,.02,.13,n,0,1.32-.075*s,.94+.2*s,{rx:.42});r.patch("rear",-.79,.79,.67,.86,Xt,{both:!1,n:14});for(let s of[.42,.57,.72])r.patch("rear",s-.045,s+.045,.7,.86,Dt,{glow:!0,out:.014,n:2,m:3});return St(r,.54),fi(r,.26,.42,.7),In(i,r,[.44,.58],.34,.055),i.box(1.6,.035,.26,n,0,1.16,2.02,{rx:-.08}),_t(s=>i.box(.04,.18,.14,n,s*.6,1.07,2)),r.mirror(.5,1.04,n),r.handle(-.46,.82),{h:1.95,jet:[2.16,.4],shine:1}},agni(i,e){let t="#d40f16",n="#101117",r=dt(i,e,{paint:t,deck:[[2.2,.42],[2.1,.54],[1.6,.7],[.95,.79],[.2,.86],[-.9,.98],[-1.6,.95],[-2,.88],[-2.14,.74]],wide:[[2.2,.78],[1.6,.95],[.4,.9],[-.9,1],[-1.6,.98],[-2.14,.86]],wheels:[1.32,-1.24],r:.345,rb:.36,arch:.39,sill:.17,doors:[.66,-.44],flare:.05,bowF:.34,bowB:.16,round:.14,crown:.02,tuck:.12,crease:1.2,cabin:{roof:[[1,.76],[.5,1],[.06,1.15],[-.28,1.17],[-.8,1.09],[-1.3,1],[-1.8,.9]],glass:[.95,.08,-.5,-1.55],side:[.7,-.84],posts:[[-.42,-.5]],lean:.58,inset:.15,round:.14},rim:{n:5,c:"#d9dde6",w:.2,size:.74,caliper:"#ffd23f"},tyre:.31,skirt:n});r.strip("front",[[.5,.6],[.66,.78]],[[.6,.52],[.76,.7]],"#14171e",{n:8}),r.strip("front",[[.54,.6],[.67,.745]],[[.565,.58],[.69,.725]],Zt,{glow:!0,out:.014}),r.strip("front",[[.2,.42],[.76,.48]],[[.3,.26],[.76,.28]],Xt),i.box(1.1,.03,.2,n,0,.2,-1.98),st(i,0,.52,-2.2,.04),r.strip("side",[[-.44,.8],[-.88,.86]],[[-.58,.4],[-.88,.5]],n,{n:10,m:8,out:.014}),r.strip("side",[[.66,.32],[-.8,.36]],[[.66,.24],[-.8,.24]],n,{n:10}),_t(s=>{for(let o of[.44,.65]){let a=-r.find(s*o,.76,-1);i.add(new Q(.1,.1,.05,18),n,s*o,.76,a-0,{rx:Mn}),e.add(new mt(.068,.02,6,18),Dt,s*o,.76,a+.03)}}),r.strip("rear",[[-.84,.5],[.84,.5]],[[-.7,.24],[.7,.24]],n,{both:!1,n:12}),In(i,r,[.1,.24],.46,.055);for(let s of[-.45,-.15,.15,.45])i.box(.025,.14,.3,"#262a33",s,.27,1.98);return St(r,.62),r.mirror(.64,.95,t),r.handle(-.28,.7,n),{h:1.85,jet:[2.16,.46],shine:1}},origami(i,e){let t="#b4bac4",n="#14161c",r=dt(i,e,{paint:t,deck:[[2.2,.88],[2.16,.96],[1.6,1.02],[.9,1.08],[0,1.12],[-1.2,1.16],[-2.1,1.18],[-2.18,1.14]],wide:[[2.2,.9],[1.6,.95],[0,.96],[-1.6,.96],[-2.18,.92]],wheels:[1.38,-1.34],r:.43,arch:.49,sill:.4,lift:.03,doors:[.72,-.26,-1],flare:0,bowF:.03,bowB:.01,round:.02,crown:.01,tuck:.09,crease:0,clad:n,skirt:n,cabin:{roof:[[1.72,1],[1,1.3],[.2,1.72],[.12,1.73],[-.6,1.6],[-1.4,1.36],[-2.1,1.15]],glass:[1.5,.3,-.5,-.52],side:[1,-1.1],posts:[[-.2,-.27]],lean:.42,inset:.06,round:.02,bow:.02,bowB:.01,glassRoof:!0},rim:{n:6,c:"#23262f",w:.5,lip:"#3a3f4a",hub:hi,size:.66,caliper:"#555"},tyre:.31});r.strip("front",[[-.88,.93],[.88,.93]],[[-.88,.905],[.88,.905]],"#eaf6ff",{both:!1,glow:!0,out:.014,n:12}),r.patch("front",-.86,.86,.5,.72,n,{both:!1,n:12,out:.02}),_t(s=>e.box(.28,.05,.02,Zt,s*.6,.62,-2.235)),r.strip("rear",[[-.8,1.08],[.8,1.08]],[[-.8,1.055],[.8,1.055]],Dt,{both:!1,glow:!0,out:.014,n:12}),r.patch("rear",-.86,.86,.48,.7,n,{both:!1,n:12,out:.02}),St(r,.82),i.box(1.3,.012,1.4,"#8f96a2",0,1.37,1.32,{rx:.19});for(let s=0;s<9;s++)i.box(1.3,.014,.02,"#5b616e",0,1.51-.032*s,.7+.16*s,{rx:.19});return{h:2.3,jet:[2.2,.55],shine:1.6}},quark(i,e){let t="#8f7bea",n="#0f1118",r=dt(i,e,{paint:t,deck:[[2.14,.72],[2.06,.82],[1.6,.92],[1.1,.98],[0,1],[-1.2,1.03],[-1.9,1],[-2.12,.9],[-2.18,.78]],wide:[[2.14,.8],[1.6,.9],[0,.91],[-1.5,.92],[-2.18,.8]],wheels:[1.4,-1.4],r:.37,arch:.41,doors:[.86,-.18,-1.1],sill:.24,flare:.03,bowF:.22,bowB:.2,round:.13,tuck:.08,crease:.2,skirt:n,cabin:{roof:[[1.36,.94],[.8,1.22],[.3,1.42],[-.2,1.48],[-.8,1.41],[-1.4,1.22],[-2.02,.92]],glass:[1.3,.4,-.5,-1.7],side:[1.04,-1.5],posts:[[-.16,-.2]],lean:.44,inset:.09,round:.15,glassRoof:!0},rim:{n:4,c:"#e9ecf3",w:.62,lip:"#c9ced8",hub:t,size:.76,caliper:"#555"},tyre:.24});for(let s=0;s<4;s++)for(let o=0;o<2;o++)r.patch("front",.42+.085*s,.49+.085*s,.6+.075*o,.66+.075*o,Zt,{glow:!0,out:.014,n:1,m:1});r.strip("front",[[-.4,.7],[.4,.7]],[[-.4,.685],[.4,.685]],"#d9ccff",{both:!1,glow:!0,out:.012,n:10}),an(r,.56,.62,.32,.42),st(i,0,.86,-2.12,.04);for(let s=0;s<20;s++)for(let o=0;o<2;o++){let a=-.74+.078*s;r.patch("rear",a-.031,a+.031,.72+.075*o,.78+.075*o,s<5||s>14?Dt:"#7a1624",{both:!1,glow:!0,out:.014,n:1,m:1})}return St(r,.6),fi(r,.28,.4,.7),i.box(1.2,.03,.16,n,0,1.13,1.86),r.strip("side",[[.98,.4],[-.98,.4]],[[.98,.36],[-.98,.36]],"#d9ccff",{n:10,m:1,glow:!0}),_t(s=>{i.box(.16,.035,.05,n,s*.98,1.06,-.9),i.box(.05,.07,.09,n,s*1.06,1.07,-.9)}),{h:2.05,jet:[2.18,.5],shine:.9}}};var Ci=class{constructor(){this.p=[],this.n=[],this.c=[]}add(e,t,n=0,r=0,s=0,{rx:o=0,ry:a=0,rz:c=0,s:l=1}={}){e=e.index?e.toNonIndexed():e;let h=new $t;h.rotation.set(o,a,c);let f=new Ct().makeRotationFromEuler(h.rotation);f.scale(new U(l,l,l)),f.setPosition(n,r,s),e.applyMatrix4(f);let d=e.attributes.position,u=e.attributes.normal,g=new et(t);for(let x=0;x<d.count;x++)this.p.push(d.getX(x),d.getY(x),d.getZ(x)),this.n.push(u.getX(x),u.getY(x),u.getZ(x)),this.c.push(g.r,g.g,g.b);return this}tris(e){let t=new et;for(let[n,r,s]of e){t.set(s);for(let o=0;o<3;o++)this.p.push(...n[o]),this.n.push(...r[o]),this.c.push(t.r,t.g,t.b)}return this}box(e,t,n,r,s,o,a,c){return this.add(new tn(e,t,n),r,s,o,a,c)}geo(){let e=new hn;return e.setAttribute("position",new bt(this.p,3)),e.setAttribute("normal",new bt(this.n,3)),e.setAttribute("color",new bt(this.c,3)),e}},Ql=["#f0222e","#2476f5","#1fb35f","#ff9500","#8f45ff","#00b5b0","#ff4f9a","#9aa1b4"],gt="#1a1c26",au="#14151c",Z1="#d9dee8",ou="#22384f",it=Math.PI/2;function ct(i,e,t,n,r=.08,s=0){let o=new Cn;e.forEach((c,l)=>l?c.length>2?o.quadraticCurveTo(c[2],c[3],c[0],c[1]):o.lineTo(c[0],c[1]):o.moveTo(c[0],c[1])),o.closePath();let a=new Rn(o,{depth:t-2*r,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelSegments:3,curveSegments:9});a.translate(0,0,-(t-2*r)/2),i.add(a,n,s,0,0,{ry:it})}function Kl(i,e,t,n,r,s=.03){let o=new Cn;e.forEach((a,c)=>c?a.length>2?o.quadraticCurveTo(a[2],-a[3],a[0],-a[1]):o.lineTo(a[0],-a[1]):o.moveTo(a[0],-a[1])),o.closePath(),i.add(new Rn(o,{depth:t-2*s,bevelEnabled:s>0,bevelSize:s,bevelThickness:s,bevelSegments:2,curveSegments:9}),n,0,r+s,0,{rx:-it})}var yt=(i,e,t,n,r)=>{let s=new U(...e),o=new U(...t),a=o.clone().sub(s),c=new Q(n,n,a.length(),7),l=new Ct,h=new $t;h.quaternion.setFromUnitVectors(new U(0,1,0),a.normalize()),l.makeRotationFromQuaternion(h.quaternion),c.applyMatrix4(l);let f=s.add(o).multiplyScalar(.5);i.add(c,r,f.x,f.y,f.z)};function lo(i,e,t,n=.45,r=.36,{rim:s=Z1,hub:o,y:a=n}={}){let c=Math.sign(e)||1;i.add(new Q(n,n,r,20),au,e,a,t,{rz:it}),i.add(new Q(n*.66,n*.66,r+.03,16),"#2b2e3a",e,a,t,{rz:it});for(let l=0;l<5;l++)i.box(.05,n*1.24,n*.2,s,e+c*r*.5,a,t,{rx:l*Math.PI/5});i.add(new Q(n*.2,n*.2,r+.12,8),o||s,e,a,t,{rz:it})}var Qn=(i,e,t,n,r,s,o)=>{for(let a of[-1,1])lo(i,a*e,t,r,s,o),lo(i,a*e,n,o&&o.back||r,o&&o.wide||s,o)},qt=i=>{i(-1),i(1)},_r=(i,e,t,n,r,s,o="#3a3d4b")=>{i.add(new Q(s,s*.78,.5,14,1,!0),o,t,n,r,{rx:it}),i.add(new Q(s*.74,s*.74,.5,14),"#15161d",t,n,r-.04,{rx:it}),e.add(new Q(s*.6,s*.6,.02,14),"#ffb347",t,n,r+.23,{rx:it})},jl=(i,e,t,n,r,s=0)=>i.add(new Q(e,e,.03,18),t,0,n,r,{rx:s}),eh=[["#1657d9","#dff2ff","#7fd8ff"],["#e0245e","#ffd3e2","#ff8ab0"],["#ff4fa3","#ffe14d","#57f0c8"],["#12b886","#fff27a","#d5ff5c"],["#ff7a00","#fff1cf","#ffd23f"],["#0ea5b7","#ffe9b8","#8ffcff"],["#4338ca","#c7f0ff","#8fb8ff"],["#ff8a1f","#ffffff","#2bd46f"],["#b45309","#ffe08a","#ffc857"],["#c2185b","#ffb703","#ffe14d"],["#7c3aed","#ffb020","#ffd76a"],["#d61f2c","#f4fbff","#9be7ff"]],mc={classic(i,e,t){return ct(i,[[-2.05,.42],[-2.1,.86],[-1.75,1.08,-2.05,1.06],[-1.1,1.1],[.75,1.04],[2.05,.72,1.7,.96],[2.12,.38]],2,t,.09),ct(i,[[-1.55,1.05],[-.62,1.6,-1.1,1.55],[.02,1.58],[1.02,1.02,.5,1.5]],1.6,ou,.1),i.box(1.42,.12,1.1,t,0,1.68,.3).box(.26,.03,1.1,"#fff",-.22,1.75,.3).box(.26,.03,1.1,"#fff",.22,1.75,.3).box(.24,.03,.9,"#fff",-.22,1.13,-1.1,{rx:-.08}).box(.24,.03,.9,"#fff",.22,1.13,-1.1,{rx:-.08}),i.box(2.05,.1,.5,t,0,1.5,1.95).box(.08,.4,.1,gt,-.62,1.28,1.9).box(.08,.4,.1,gt,.62,1.28,1.9),qt(n=>{i.box(.52,.2,.1,"#ff3b2e",n*.68,.86,2.17),i.box(.5,.2,.1,"#fff4c8",n*.68,.78,-2.16)}),i.box(1.7,.22,.12,gt,0,.5,2.15).box(.6,.2,.05,"#fff",0,.68,2.2),Qn(i,.92,-1.3,1.28,.45,.36),{h:2.4}},hatch(i,e){return ct(i,[[-1.62,.36],[-1.72,.95],[-1.5,1.14,-1.7,1.12],[.7,1.12],[1.62,.86,1.4,1.08],[1.72,.36]],1.86,"#ffc400",.14),ct(i,[[-1.52,1.08],[-1.36,1.72,-1.5,1.7],[.1,1.78],[.92,1.08,.6,1.6]],1.62,ou,.12),ct(i,[[-1.42,1.72],[-1.36,1.86],[.06,1.9],[.24,1.74]],1.5,"#fff",.05),i.box(.34,.02,1.36,gt,-.3,1.95,.68).box(.34,.02,1.36,gt,.3,1.95,.68),i.box(.34,.03,.95,gt,-.3,1.16,-1.08,{rx:-.2}).box(.34,.03,.95,gt,.3,1.16,-1.08,{rx:-.2}),i.box(1.98,.1,.5,gt,0,2.36,1.62,{rx:-.12}),qt(n=>{i.box(.07,.62,.34,"#e5262c",n*.96,2.24,1.62),i.box(.08,.5,.14,gt,n*.5,2.12,1.5)}),qt(n=>{i.add(new Q(.24,.24,.12,16),"#fff",n*.62,.86,-1.72,{rx:it}),e.add(new Q(.17,.17,.02,14),"#fff6cf",n*.62,.86,-1.8,{rx:it}),e.add(new Q(.14,.14,.02,14),"#ff2a2a",n*.7,.94,1.79,{rx:it}),e.add(new Q(.1,.1,.02,12),"#ffb347",n*.7,.62,1.8,{rx:it})}),i.box(1.7,.24,.14,gt,0,.42,1.76).box(1.7,.2,.14,gt,0,.42,-1.76).box(.56,.17,.05,"#fff",0,.74,1.8),_r(i,e,0,.46,1.86,.2),Qn(i,.86,-1.08,1.06,.46,.34,{rim:"#fff",hub:"#e5262c"}),{h:2.7,jet:[1.9,.5]}},buggy(i,e){let t="#ff6a13",n="#fff";ct(i,[[-1.55,.55],[-1.5,.9],[-.4,.98],[.8,.95],[1.95,.72,1.6,.92],[2.02,.52],[.9,.42]],1.12,t,.1),Kl(i,[[-.42,-1.95],[.42,-1.95],[.62,-.9],[-.62,-.9]],.1,"#fff",.9),qt(r=>{let s=r*.78,o=r*.62;yt(i,[s,.6,-.95],[s,.62,1.35],.075,n),yt(i,[s,.62,-.85],[o,1.78,-.12],.075,n),yt(i,[o,1.78,-.12],[o,1.82,.75],.075,n),yt(i,[o,1.82,.75],[s,.7,1.5],.075,n),yt(i,[s,1.1,-.5],[s,1.12,1.1],.06,t),i.box(.44,.7,.16,gt,r*.3,1.22,.55,{rx:.2}).box(.44,.14,.5,gt,r*.3,.96,.28),yt(i,[r*.4,.6,-1.35],[r*1,.55,-1.4],.07,gt),yt(i,[r*.4,.68,1.3],[r*1,.66,1.35],.08,gt),i.add(new Q(.17,.17,.12,14),"#333",r*.36,1,-1.62,{rx:it}),e.add(new Q(.13,.13,.02,14),"#fff6cf",r*.36,1,-1.69,{rx:it})}),yt(i,[-.62,1.78,-.12],[.62,1.78,-.12],.075,n),yt(i,[-.62,1.82,.75],[.62,1.82,.75],.075,n),yt(i,[-.62,1.8,.3],[.62,1.8,.3],.06,n);for(let r of[-.45,-.15,.15,.45])i.add(new Q(.13,.13,.14,12),gt,r,1.98,-.12,{rx:it}),e.add(new Q(.1,.1,.02,12),"#fff3b0",r,1.98,-.2,{rx:it});return i.box(.8,.42,.62,"#555b6e",0,.98,1.42).box(.9,.1,.5,"#c9ceda",0,1.24,1.42),qt(r=>{yt(i,[r*.3,1.1,1.5],[r*.46,1.52,2.02],.09,"#e3e7ef"),e.box(.2,.12,.03,"#ff2a2a",r*.62,.84,1.62)}),i.add(new mt(.42,.17,9,20),au,0,1.62,1.32,{rx:.5}),yt(i,[.62,1.8,.7],[.72,3,.85],.025,"#ddd"),i.add(new Lt(.2,.55,3),"#ffd23f",.72,2.86,1.1,{rx:it}),Qn(i,1.08,-1.38,1.32,.52,.4,{back:.66,wide:.56,rim:"#ffd23f",hub:t}),{h:2.6,jet:[2,.9]}},rickshaw(i,e){let t="#ffcf14",n="#0f8a43";ct(i,[[-1.6,.42],[-1.66,1.12],[-.2,1.16],[.35,.62],[.8,.6],[1.15,1.15],[1.5,.9,1.45,1.12],[1.62,.44]],1.7,n,.1),ct(i,[[-1.7,1.98],[-1.62,2.26],[-.6,2.42,-1.1,2.42],[.5,2.38],[1.02,2.06,.9,2.3],[.98,1.98]],1.86,t,.08),ct(i,[[-1.7,1.1],[-1.7,2],[-1.02,2],[-.92,1.1]],1.72,t,.05),i.box(.72,.44,.04,"#16202c",0,1.7,1.75).box(1.74,.12,.72,gt,0,1.14,1.34),ct(i,[[.98,1.12],[1.02,2.02],[.92,2.02],[.86,1.12]],1.5,"#bfe4f5",.02),qt(r=>{yt(i,[r*.78,1.1,-1.16],[r*.8,2.02,-.98],.06,gt),yt(i,[r*.82,1.1,.25],[r*.82,2.02,.25],.05,gt),i.box(.05,.34,1.5,"#ffcf14",r*.86,.86,.88),i.add(new Q(.1,.14,.1,10),"#ddd",r*1,1.42,-1.1,{rz:it}),yt(i,[r*.8,1.3,-1.1],[r*.98,1.42,-1.1],.03,gt)}),i.box(1.3,.5,.4,"#7a1f2b",0,.96,.62).box(1.3,.62,.14,"#7a1f2b",0,1.4,.86),yt(i,[-.42,1.36,-.72],[.42,1.36,-.72],.045,gt),yt(i,[0,.9,-1.02],[0,1.36,-.72],.045,gt),i.add(new Q(.2,.2,.14,16),"#e8ecf2",0,1.02,-1.62,{rx:it}),e.add(new Q(.15,.15,.02,16),"#fff6cf",0,1.02,-1.7,{rx:it}),qt(r=>{i.add(new Q(.27,.27,1.05,16),"#e9edf4",r*.5,.84,1.98,{rx:it}),i.add(new Q(.28,.28,.14,16),"#e5262c",r*.5,.84,1.62,{rx:it}),_r(i,e,r*.5,.84,2.38,.27),e.box(.22,.12,.02,"#ff2a2a",r*.68,1.3,1.76)});for(let r=0;r<13;r++){let s=r/12,o=(s-.5)*1.5;i.add(new ze(.1,8,6),r%2?"#ff8a00":"#ffb700",o,2.06-Math.sin(s*Math.PI)*.2,1.8)}for(let r=0;r<11;r++){let s=r/10,o=(s-.5)*1.3;i.add(new ze(.085,8,6),r%2?"#ff8a00":"#fff3d0",o,1.96-Math.sin(s*Math.PI)*.16,-1.12)}return lo(i,0,-1.42,.44,.26,{rim:"#fff"}),i.box(.36,.1,.84,n,0,.96,-1.4),qt(r=>lo(i,r*.84,1.05,.44,.28,{rim:"#fff",hub:n})),{h:2.95,jet:[2.3,.84]}},muscle(i,e){let t="#1546d8",n="#fff";return ct(i,[[-2.1,.4],[-2.2,.98],[-2,1.18,-2.18,1.18],[-1.1,1.14],[.5,1.12],[1.95,1.02,1.4,1.12],[2.14,.86],[2.12,.4]],2.06,t,.09),ct(i,[[-1.72,1.1],[-.86,1.62,-1.2,1.56],[-.08,1.62],[.56,1.1]],1.66,"#141c2b",.09),ct(i,[[-1.08,1.58],[-.84,1.74],[-.12,1.74],[.06,1.58]],1.4,t,.05),qt(r=>{let s=r*.3;i.box(.28,.03,.76,n,s,1.79,.48).box(.28,.05,1.5,n,s,1.185,-1.26,{rx:-.04}).box(.28,.05,.42,n,s,1.24,1.9)}),i.box(.74,.3,.86,"#c5ccd8",0,1.3,-1.02).box(.6,.26,.62,"#3b3f4d",0,1.56,-1.02).box(.72,.2,.4,"#e8ecf3",0,1.78,-1.1),e.box(.6,.1,.02,"#ff7a1a",0,1.78,-1.31),qt(r=>{for(let s=0;s<4;s++)yt(i,[r*.34,1.34,-1.34+s*.2],[r*.6,1.2,-1.28+s*.2],.055,"#e3e7ef");yt(i,[r*1.08,.4,-.7],[r*1.08,.4,.72],.1,"#e3e7ef");for(let s=0;s<3;s++)e.box(.22,.2,.03,"#ff2430",r*(.36+s*.27),.94,2.29);e.add(new Q(.15,.15,.02,14),"#fff6cf",r*.72,.86,-2.24,{rx:it}),i.box(.3,.14,.1,"#e3e7ef",r*.62,.42,2.26)}),i.box(1.5,.3,.05,gt,0,.86,-2.22).box(1.96,.1,.34,t,0,1.36,2.06,{rx:-.16}).box(1.9,.16,.12,gt,0,.52,2.24).box(.56,.18,.04,"#fff",0,.66,2.3).box(2,.08,.34,gt,0,.36,-2.14),Qn(i,.94,-1.36,1.3,.47,.36,{back:.54,wide:.46}),{h:2.5,jet:[2.25,.6]}},monster(i,e){let t="#7bdc1c",n="#5b1fc9";i.box(1.1,.24,3.1,"#3a3e4d",0,1.14,0),qt(r=>{yt(i,[r*.4,1.1,-1.35],[r*1,.98,-1.35],.12,"#c9ceda"),yt(i,[r*.4,1.1,1.35],[r*1,.98,1.35],.12,"#c9ceda");for(let s of[-1.35,1.35])for(let o of[-.16,.16])yt(i,[r*.78,1,s+o],[r*.55,1.8,s*.8+o],.06,"#ffd23f")}),ct(i,[[-2.1,1.62],[-2.12,2.26],[-.72,2.28],[1.1,2.24],[2.02,2.02,1.8,2.2],[2.06,1.6]],1.9,t,.1),ct(i,[[-.75,2.2],[-.62,2.88,-.72,2.86],[.2,2.88],[.86,2.2]],1.68,"#16202c",.08),ct(i,[[-.74,2.82],[-.66,3],[.16,3],[.3,2.82]],1.58,t,.05),i.box(1.5,.1,1.1,gt,0,2.36,1.42),qt(r=>{for(let[s,o]of[[n,0],["#ffd23f",.012]]){let a=o?.62:1;ct(i,[[1.9,1.7],[1.9,2.1*a+.76*(1-a)*2.2],[.9*a+.5*(1-a),2.02],[-.1*a+.9*(1-a),2.2*a+1.9*(1-a)],[.35*a+1*(1-a),1.94],[-1.1*a+.9*(1-a),1.98*a+1.86*(1-a)],[.1*a+1*(1-a),1.82],[-.7*a+1*(1-a),1.72]],.02,s,0,r*(1+o))}yt(i,[r*.72,2.3,.86],[r*.72,3.05,.98],.07,"#e3e7ef"),e.box(.2,.34,.03,"#ff2a2a",r*.8,1.98,2.17),e.add(new Q(.16,.16,.02,14),"#fff6cf",r*.66,1.96,-2.12,{rx:it})}),yt(i,[-.72,3.05,.98],[.72,3.05,.98],.07,"#e3e7ef");for(let r of[-.54,-.18,.18,.54])i.add(new Q(.14,.14,.14,12),gt,r,3.12,-.12,{rx:it}),e.add(new Q(.11,.11,.02,12),"#fff3b0",r,3.12,-.2,{rx:it});i.box(1.9,.2,.16,"#c9ceda",0,1.66,-2.14).box(1.9,.2,.16,"#c9ceda",0,1.66,2.14).box(.9,.34,.04,n,0,1.98,2.2),i.box(1.1,.02,.9,n,0,2.34,-1.32,{rx:.1});for(let r of[-1.02,1.02])for(let s of[-1.35,1.35]){lo(i,r,s,.94,.74,{rim:"#ffd23f",hub:n});for(let o=0;o<16;o++){let a=o*Math.PI/8;i.box(.78,.13,.13,"#23252f",r,.94+Math.cos(a)*.95,s+Math.sin(a)*.95,{rx:a})}}return{h:3.75,jet:[2.2,1.72]}},formula(i,e){let t="#e3172d",n="#fff",r="#12182c";ct(i,[[-1.95,.42],[-1.9,.82],[-.95,1.02],[-.35,.86],[.55,.78],[2.02,.42,1.4,.68],[2.05,.3],[.3,.24],[-1.9,.26]],.72,t,.08),ct(i,[[-1.7,.8],[-1,1.12],[-.42,1.5,-.6,1.42],[-.28,1.36],[-.3,.85]],.42,t,.06),i.box(.3,.2,.04,gt,0,1.36,.28),Kl(i,[[-.36,-.5],[.36,-.5],[.98,-.05,.9,-.4],[.96,.72],[.42,1.6],[-.42,1.6],[-.96,.72],[-.98,-.05,-.9,-.4]],.46,r,.3,.08),qt(o=>{i.box(.3,.26,.06,"#05070d",o*.72,.56,-.3),i.box(.5,.02,.9,n,o*.62,.78,.42),i.box(.06,.36,.62,t,o*1.12,.36,-1.98),i.box(.05,.82,.6,t,o*.86,1.12,2.02),yt(i,[o*.2,.62,-1.3],[o*1,.48,-1.38],.045,gt),yt(i,[o*.2,.5,-1.05],[o*1,.44,-1.36],.045,gt),yt(i,[o*.2,.62,1.3],[o*.95,.5,1.38],.05,gt)}),i.box(2.24,.05,.42,n,0,.24,-2.06).box(2.2,.05,.26,t,0,.36,-1.86,{rx:.18}),i.box(1.7,.06,.42,n,0,1.5,2.04,{rx:-.1}).box(1.7,.06,.26,t,0,1.34,2.2,{rx:-.3}).box(1.7,.05,.3,r,0,.78,2.12).box(.1,.72,.3,r,0,1.1,1.94),i.box(.44,.16,.7,"#0a0d16",0,.86,-.14),i.add(new ze(.22,16,12),"#ffd23f",0,1.04,.04),i.box(.32,.09,.12,"#111725",0,1.06,-.15);let s=new mt(.34,.045,8,18,Math.PI);return i.add(s,r,0,1.18,.12,{rx:-it}),yt(i,[0,1.18,-.22],[0,.86,-.5],.045,r),e.box(.16,.26,.03,"#ff2430",0,.56,2.24),jl(i,.2,n,.79,-1,.17),Qn(i,1.04,-1.38,1.4,.45,.42,{back:.5,wide:.54,rim:"#ffd23f"}),{h:2.2,jet:[2.2,.5]}},hover(i,e){let t="#f2f7ff",n="#17e0d0";ct(i,[[-1.95,.62],[-2.05,.9],[-.9,1.14,-1.6,1.12],[.6,1.06],[2.15,.62,1.6,.96],[1.6,.46],[-1.5,.46]],1.5,t,.16),Kl(i,[[-.5,-2],[.5,-2],[1.16,-.6,1.1,-1.6],[1.2,1.5],[.8,2,1.16,1.96],[-.8,2],[-1.2,1.5,-1.16,1.96],[-1.16,-.6],[-.5,-2,-1.1,-1.6]],.3,"#cfdcf0",.52,.1);let r=new ze(1,22,12,0,Math.PI*2,0,it);return r.scale(.66,.62,1.18),i.add(r,"#123a52",0,1.02,.02),i.box(.1,.03,1.5,n,0,1.12,-1.3,{rx:-.2}),qt(s=>{ct(i,[[-2.1,.9],[-2.2,1.62],[-1.78,1.62],[-1.2,.95]],.1,t,.03,s*.86),e.box(.04,.5,.05,n,s*.86,1.28,2.19),e.box(.03,.07,2.6,n,s*1.2,.68,.3),e.box(.42,.07,.03,"#ff3b6b",s*.62,.76,2.1),e.box(.4,.07,.03,"#dffcff",s*.4,.72,-2.12,{ry:s*-.2});for(let o of[-1.12,1.2])i.add(new Q(.46,.38,.2,20),"#6e7c93",s*.72,.44,o),e.add(new mt(.38,.07,8,24),n,s*.72,.33,o,{rx:it}),e.add(new Q(.2,.2,.02,16),"#d8fffb",s*.72,.33,o)}),i.box(1.72,.06,.34,n,0,1.62,1.98),_r(i,e,0,.82,2.02,.24,"#6e7c93"),{h:2.35,y:.28,jet:[2.15,.8]}},rocket(i,e){let t="#f6f8fc",n="#e5262c",r="#1c2b6b",s=[[.02,-2.2],[.2,-2.02],[.4,-1.6],[.55,-1.1],[.64,-.4],[.66,.4],[.6,1.2],[.46,1.75]].map(c=>new be(c[0],c[1])),o=(c,l,h)=>i.add(new oi(s.slice(c,l),26),h,0,1.02,0,{rx:it});o(0,4,n),o(3,7,t),o(6,8,r),i.add(new Q(.663,.655,.2,26,1,!0),r,0,1.02,-.3,{rx:it}),i.add(new Q(.655,.648,.12,26,1,!0),n,0,1.02,.78,{rx:it});let a=new ze(1,18,12,0,Math.PI*2,0,it);return a.scale(.36,.42,.66),i.add(a,"#123a52",0,1.5,-.5),qt(c=>{for(let f of[.1,.45])i.add(new Q(.17,.17,.08,16),"#c9ceda",c*.63,1.14,f,{rz:it}),e.add(new Q(.12,.12,.1,16),"#8fe3ff",c*.63,1.14,f,{rz:it});let l=new Cn;l.moveTo(0,0),l.lineTo(1.2,0),l.lineTo(1.55,.62),l.lineTo(.95,.62),l.closePath();let h=new Rn(l,{depth:.08,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:1});h.rotateY(-it),h.translate(.04,0,0),h.rotateZ(c*-1.95),i.add(h,n,c*.5,.86,.62),i.box(.9,.12,.24,gt,c*.62,.52,-1.18).box(.9,.12,.24,gt,c*.62,.52,1.1)}),ct(i,[[-2.12,2.3],[-1.62,2.3],[-.5,1.58],[-1.7,1.42]],.1,n,.03),i.add(new Q(.62,.36,.56,22,1,!0),"#8b93a8",0,1.02,1.96,{rx:it}),i.add(new Q(.6,.35,.55,22),"#22242e",0,1.02,1.95,{rx:it}),e.add(new Q(.42,.42,.02,20),"#ff8a1f",0,1.02,2.24,{rx:it}),e.add(new Q(.22,.22,.02,18),"#fff0a8",0,1.02,2.26,{rx:it}),Qn(i,1.02,-1.18,1.1,.42,.3,{rim:"#fff",hub:n}),{h:2.75,jet:[2.2,1.02,1.25]}},super(i,e){let t="#ff5a00",n="#17121f";ct(i,[[-2.05,.36],[-2.16,.92],[-1.7,1.06],[-.7,1.04],[.62,.9],[2.12,.5],[2.18,.3]],1.96,t,.07),ct(i,[[-1.66,1],[-.52,1.4],[.02,1.4],[1.2,.84]],1.5,"#120f1c",.08),ct(i,[[-1.4,1.18],[-.6,1.47],[-.04,1.47],[.12,1.4],[-.6,1.38]],1.02,t,.03),qt(r=>{ct(i,[[-1.95,.5],[-1.9,1.16],[-1.2,1.2],[-.3,.86],[-.5,.5]],.3,t,.06,r*.92),i.box(.1,.34,.6,n,r*1.06,.78,.36,{ry:r*.16}),i.box(.12,.14,2.2,n,r*.98,.34,.05),ct(i,[[.5,.5],[.7,.94],[1.5,.86],[1.98,.5]],.32,t,.06,r*.86),e.box(.5,.05,.03,"#fff6cf",r*.66,.72,-2.02,{ry:r*-.12,rz:r*-.22}),e.box(.05,.2,.03,"#fff6cf",r*.9,.62,-1.98),e.box(.7,.05,.03,"#ff1e3c",r*.52,.92,2.26,{rz:r*.08}),e.box(.06,.24,.03,"#ff1e3c",r*.88,.86,2.24,{rz:r*-.4}),e.box(.32,.05,.03,"#ff1e3c",r*.7,.76,2.26,{rz:r*-.3}),i.box(.07,.46,.26,n,r*.56,1.36,1.92,{rx:-.3}),i.box(.05,.26,.5,n,r*1.04,1.66,2,{rx:-.08});for(let s of[.2,.44])i.box(.04,.26,.36,"#3b3444",r*s,.42,2.12)}),i.box(2.1,.06,.46,n,0,1.62,2,{rx:-.1}).box(2.1,.02,.16,t,0,1.66,1.86,{rx:-.1}).box(1.9,.3,.1,n,0,.5,2.18).box(1.6,.1,.4,n,0,.3,-2.1),i.box(.5,.16,.05,n,0,.56,-2.14);for(let r=0;r<4;r++)i.box(1.04-.12*r,.03,.12,n,0,1.38-.09*r,.92+.2*r,{rx:.4});return qt(r=>_r(i,e,r*.16,.64,2.12,.14)),Qn(i,.92,-1.34,1.3,.47,.36,{back:.5,wide:.42,rim:"#ffb12b",hub:"#fff"}),{h:2.45,jet:[2.2,.64]}},neon(i,e){let t="#10121f",n="#1c2036",r="#ff2bd6",s="#19e3ff";return ct(i,[[-2.1,.4],[-2.1,.9],[-1.4,1.12],[-.6,1],[.7,.92],[2.16,.5],[2.1,.34]],1.8,t,.05),ct(i,[[-1.5,1.06],[-.5,1.46],[.1,1.42],[1.1,.86]],1.26,"#070912",.05),qt(o=>{ct(i,[[-2,.42],[-2.06,1.02],[-1,1.12],[-.6,.72],[.6,.66],[.95,.96],[1.7,.84],[2.1,.42]],.34,n,.04,o*.88);let a=(c,l,h)=>{for(let f=1;f<c.length;f++)yt(e,[o*h,c[f-1][1],-c[f-1][0]],[o*h,c[f][1],-c[f][0]],.03,l)};a([[-2.06,1.05],[-1,1.16],[-.6,.75],[.6,.69],[.95,1],[1.7,.88],[2.12,.46]],s,1.07),a([[-1.5,1.1],[-.5,1.51],[.1,1.47],[1.12,.9]],r,.62),a([[-2,.3],[2,.3]],r,1),yt(e,[o*.3,.98,-.8],[o*.12,.62,-2.1],.026,s),e.add(new mt(.36,.04,8,26),o>0?s:r,o*1.12,.47,-1.32,{ry:it}),e.add(new mt(.4,.045,8,26),o>0?s:r,o*1.14,.5,1.3,{ry:it}),ct(i,[[-2.12,.95],[-2.3,1.62],[-1.9,1.6],[-1.3,1.05]],.07,t,.02,o*.74),yt(e,[o*.74,.98,2.14],[o*.74,1.62,2.3],.03,r)}),yt(e,[-.74,1.62,2.28],[.74,1.62,2.28],.035,r),yt(e,[-.84,.84,2.17],[.84,.84,2.17],.045,r),yt(e,[-.84,.62,2.17],[.84,.62,2.17],.025,s),yt(e,[-.8,.52,-2.16],[.8,.52,-2.16],.03,s),Qn(i,.92,-1.32,1.3,.47,.36,{back:.5,wide:.42,rim:"#2a2f4d",hub:"#111"}),{h:2.4,jet:[2.2,.7]}},galaxy(i,e){let t="#3b1a9e",n="#6a2be0";ct(i,[[-2,.42],[-2.12,.86],[-1.5,1.16,-2,1.16],[-.4,1.02],[.9,1,.2,.94],[2.1,.64,1.8,.98],[2.1,.38]],1.86,t,.14),qt(a=>{ct(i,[[-2.1,.6],[-2.2,1.3,-2.3,1],[-1,1.12,-1.5,1.3],[-.4,.7]],.32,n,.08,a*.9),ct(i,[[.4,.7],[1,1.04,.7,1.02],[1.8,.84,1.5,1.06],[2.02,.5]],.32,n,.08,a*.88),e.add(new ze(.15,12,8),"#fff6cf",a*.68,.78,-2.04),e.add(new mt(.17,.045,8,18),"#ff5ad1",a*.62,.88,2.13),e.add(new ze(.08,8,6),"#ffd76a",a*.62,.88,2.13)}),i.add(new ze(.68,24,16),"#ff9d3c",0,1.38,.12);for(let[a,c,l]of[[1.66,.62,"#ffc46b"],[1.38,.69,"#ff7a4d"],[1.12,.64,"#ffc46b"]])i.add(new Q(c*.995,c*1.005,.1,26,1,!0),l,0,a,.12);i.add(new ze(.5,16,10),"#132a4d",0,1.44,-.2);let r=(a,c,l,h)=>{let f=new mt(a,c,6,48);f.scale(1,1,.25),f.rotateX(it-.26),f.rotateZ(.16),h.add(f,l,0,1.4,.12)};r(1.02,.1,"#ffe9b0",i),r(1.24,.07,"#8fe9ff",e);let s=5,o=()=>(s=s*16807%2147483647)/2147483647;for(let a=0;a<70;a++){let c=o()<.5?-1:1,l=-1.9+o()*3.9,h=.018+o()*.03,f=["#fff","#ffe9b0","#9ff0ff","#ffb3f0"][a%4];if(a%3)e.add(new ze(h,5,4),f,c*1.075,.55+o()*.45,l);else{let d=o()<.5?-1.9+o()*1:1.1+o()*.8;e.add(new ze(h,5,4),f,(o()-.5)*1.3,d<0?1+(d+.9)*.17:1.17,d)}}return i.box(1.8,.08,.42,n,0,1.62,2),qt(a=>i.box(.08,.5,.24,t,a*.6,1.36,1.92)),_r(i,e,0,.56,2.1,.2,"#8f7be0"),Qn(i,.92,-1.32,1.28,.47,.36,{rim:"#ffd76a",hub:"#ff5ad1"}),{h:2.7,jet:[2.2,.56]}},gold(i,e){let t="#ffc21a",n="#ffe48a",r="#8c1027";ct(i,[[-2.05,.38],[-2.2,.96],[-1.8,1.16,-2.14,1.16],[-.9,1.12],[.72,1.06],[2.12,.62,1.8,.98],[2.16,.36]],1.98,t,.1),ct(i,[[-1.62,1.08],[-.62,1.56,-1.1,1.54],[.02,1.54],[1.06,1.02,.6,1.44]],1.58,"#1b1420",.1),ct(i,[[-1,1.5],[-.6,1.66],[0,1.66],[.16,1.52]],1.36,t,.05),i.box(.42,.02,1.4,r,0,1.115,-1.36,{rx:-.17}).box(.42,.02,.7,r,0,1.2,1.7).box(.06,.025,1.4,n,-.24,1.12,-1.36,{rx:-.17}).box(.06,.025,1.4,n,.24,1.12,-1.36,{rx:-.17}),i.add(new Q(.4,.36,.2,20,1,!1),t,0,1.8,.34),i.add(new Q(.41,.41,.07,20),r,0,1.74,.34);for(let s=0;s<8;s++){let o=s*Math.PI/4;i.add(new Lt(.12,.36,6),t,Math.cos(o)*.34,2.04,.34+Math.sin(o)*.34),e.add(new ze(.055,8,6),["#ff3b5c","#fff","#4fd8ff"][s%3],Math.cos(o)*.34,2.26,.34+Math.sin(o)*.34)}qt(s=>{for(let o=0;o<4;o++)ct(i,[[-1.2,1+.1*o],[-2.2+.1*o,1.42+.2*o],[-1.95+.1*o,1.18+.2*o],[-1,.9+.1*o]],.07,o%2?n:t,.02,s*(.98-.03*o));e.box(.62,.1,.03,"#ff2430",s*.6,.98,2.3),e.add(new Q(.16,.16,.02,16),"#fff6cf",s*.7,.76,-2.18,{rx:it}),i.add(new mt(.18,.035,8,20),n,s*.7,.76,-2.17),i.box(.1,.12,2.3,n,s*.98,.36,0)}),i.box(.8,.26,.06,gt,0,.62,-2.2);for(let s=-3;s<4;s++)i.box(.04,.26,.08,n,s*.11,.62,-2.22);return i.box(1.8,.22,.12,gt,0,.46,2.2).box(.56,.18,.04,"#fff",0,.7,2.32),qt(s=>_r(i,e,s*.52,.46,2.24,.13,n)),Qn(i,.93,-1.34,1.3,.48,.36,{rim:n,hub:r}),{h:2.85,jet:[2.3,.46],metal:1}},cup(i,e,t){let[n,r,s]=eh[(t||1)-1];ct(i,[[-2.12,.34],[-2.16,.78],[-.9,.86],[1.1,.76],[2.16,.44,1.8,.7],[2.2,.28]],1.2,n,.08),qt(a=>{ct(i,[[-2.14,.34],[-2.2,.9],[-1.3,1.1,-1.9,1.12],[-.55,.7,-.8,1],[.45,.62],[1.3,1,.8,.98],[2.1,.52,1.8,.96],[2.16,.3]],.56,n,.08,a*.8),i.box(.26,.06,.9,r,a*.8,1.12,1.5,{rx:-.1}),i.box(.26,.06,.6,r,a*.8,1.02,-1.12);for(let c=0;c<3;c++)e.box(.3,.05,.03,"#fff6cf",a*.8,.66+.09*c,-2.02+.06*c,{ry:a*-.15});e.box(.05,.4,.03,"#ff2430",a*1,.78,2.24),e.box(.4,.05,.03,"#ff2430",a*.8,.96,2.24),i.box(.05,.5,.7,r,a*1.04,1.44,1.98),e.box(.03,.05,1.7,s,a*1.09,.52,0)});let o=new ze(1,22,12,0,Math.PI*2,0,it);return o.scale(.56,.72,1.15),i.add(o,"#101a2b",0,.78,-.1),i.box(.5,.05,.7,n,0,1.5,.12,{rx:-.05}),i.box(.16,.06,.72,r,0,1.52,.12,{rx:-.05}),ct(i,[[-2.2,.86],[-2.2,1.62],[-1.5,1.6],[-.4,1.42],[-.5,.9]],.09,r,.02),i.box(2.12,.06,.44,n,0,1.7,2,{rx:-.1}).box(2.12,.05,.2,r,0,1.6,2.2,{rx:-.4}).box(2.1,.06,.5,gt,0,.28,-2.02).box(1.9,.24,.1,gt,0,.46,2.2),jl(i,.32,"#fff",.8,-1.42,.1),jl(i,.25,n,.815,-1.42,.1),_r(i,e,0,.6,2.18,.17),Qn(i,.9,-1.34,1.34,.46,.34,{back:.5,wide:.4,rim:s,hub:r}),{h:2.6,jet:[2.3,.6]}}};for(let[i,e]of Object.entries({...Qf,...su}))mc["road_"+i]=e;var c_=Object.keys(mc);function gc(i,e){let t=new Ci,n=new Ci,r=/^cup(1[0-2]|[1-9])$/.exec(i||""),s=r?"cup":Object.hasOwn(mc,i||"")&&i!=="cup"?i:"classic",o=mc[s](t,n,r?+r[1]:e||Ql[0]);return{h:o.h,y:o.y||0,jet:o.jet||[2.15,.62],metal:o.metal||0,shine:o.shine||0,paint:t.geo(),glow:n.p.length?n.geo():null}}var cu=[0],ho=[-.62,-.24,.24,.62],J1=["#ff5a12","#ffb020","#fff6c8"],_c={classic:{fire:J1,bits:"puff",cols:["#fff","#e6ebf5"],trail:"#ffb020",move:"nod"},road_classic50:{fire:["#c98a4b","#ffd9a0","#fff"],bits:"puff",cols:["#fff7e8","#f0d9b5","#fff"],up:2.4,trail:"#ffd9a0",move:"wobble"},road_city:{fire:["#ff2a3f","#ffb020","#fff"],bits:"ball",cols:["#ff3b3b","#ffc400","#2fd46a"],trail:"#ff4b5f",move:"hop"},road_sedan:{fire:["#1450ff","#38b6ff","#eaffff"],bits:"spark",cols:["#5cc8ff","#fff","#2f7bff"],trail:"#2f8bff",move:"drift"},road_fastback:{fire:["#00a896","#5cf2dc","#f0fffb"],bits:"ring",cols:["#5cf2dc","#b8fff2"],trail:"#19e0c8",move:"sway"},road_offroad:{fire:["#d9480f","#ff922b","#fff0c0"],bits:"blob",cols:["#7a4a22","#9a6231","#5b3516"],up:4,trail:"#c98a4b",move:"wheelie"},road_mpv:{fire:["#ff8a1f","#ffd23f","#fffbe0"],bits:"samosa",cols:["#e8a23c","#d98b27","#f5c56a"],up:4,trail:"#ffb347",move:"dance"},road_electric:{fire:["#00c97b","#4dffc3","#f0fff9"],bits:"leaf",cols:["#3ddc84","#8ef5b5","#1fae62"],trail:"#3dffb0",move:"float"},road_luxury:{fire:["#8fa3c7","#dfe9ff","#fff"],bits:"gem",cols:["#fff","#cfe0ff","#ffe9a8"],trail:"#dfe9ff",move:"bow"},road_suv:{fire:["#b3261e","#ff7a3d","#ffe9c0"],bits:"puff",cols:["#d9b98a","#c7a06b","#eed7b0"],trail:"#ff7a3d",move:"stomp",hit:"#ffd9a0"},road_gt:{fire:["#0a8f4f","#4dff9a","#f3fff0"],bits:"gem",cols:["#19d17a","#7dffb8","#0aa85c"],trail:"#2bff8f",move:"twirl"},road_coupe:{fire:["#7fb8ff","#d8ecff","#fff"],bits:"puff",cols:["#fff","#e3f1ff","#cfe6ff"],up:2.6,big:1.15,trail:"#cfe6ff",move:"cloud"},road_wedge:{fire:["#7a1fff","#d4ff1f","#fff"],bits:"bolt",cols:["#d4ff1f","#fff04d","#b46bff"],at:ho,big:.8,trail:"#d4ff1f",move:"tornado",hit:"#d4ff1f"},road_hyper:{fire:["#ff2d6f","#ff9a1f","#fff3b0"],bits:"spark",cols:["#ffd23f","#ff7a1f","#ff4f8b"],at:ho,big:.95,up:4.5,trail:"#ff6a3d",move:"roll",hit:"#ff9a1f"},road_chhotu:{fire:["#ff7a1f","#ffd9a0","#fff"],bits:"puff",cols:["#fff","#dfe4ee","#ffd0d0"],trail:"#ff5a5f",move:"hiccup"},road_taxi:{fire:["#d99a00","#ffd23f","#fffbe0"],bits:"coin",cols:["#ffc81e","#c9ced8","#ffe27a"],trail:"#ffc81e",move:"uturn"},road_dabba:{fire:["#1b9be0","#8fe0ff","#fff"],bits:"bubble",cols:["#bfefff","#ffd1f0","#d7ffd9"],trail:"#5cc8ff",move:"stretch"},road_nineties:{fire:["#e0559a","#ffb3d9","#fff"],bits:"note",cols:["#ff6ab0","#ffd23f","#7de0ff","#fff"],up:4,trail:"#ff8ac4",trail2:"#7de0ff",move:"rewind"},road_jugnu:{fire:["#b6d400","#f4ff6b","#fff"],bits:"ball",cols:["#f4ff3d","#d9ff5c","#fff9b0"],up:3.8,trail:"#e4ff3d",move:"zigzag"},road_banjara:{fire:["#ff6a3d","#ffc46b","#fff3d9"],bits:"kite",cols:["#ff4b5f","#ffd23f","#38b6ff","#5fd12a"],up:5,trail:"#ffa04d",move:"tilt"},road_garuda:{fire:["#c98200","#ffcf4d","#fff8dc"],bits:"leaf",cols:["#ffcf4d","#e8a33d","#fff0b8"],up:4.4,trail:"#ffcf4d",move:"swoop",hit:"#ffcf4d"},road_dhamaka:{fire:["#ff3b00","#ffb300","#fff"],bits:"spark",cols:["#ff3d3d","#ffe04d","#4dff88","#ff7af0"],up:5,big:1.25,trail:"#ff6a13",move:"burnout"},road_quark:{fire:["#6a4dff","#c3b5ff","#fff"],bits:"cube",cols:["#c3b5ff","#8f7bea","#fff"],up:4.2,trail:"#b7a6ff",move:"gyro"},road_nawab:{fire:["#c2557a","#ffc2d4","#fff"],bits:"petal",cols:["#ff8fb0","#ffc2d4","#e0557f"],up:3,trail:"#ffb3c9",move:"adaab"},road_agni:{fire:["#d40f16","#ff7a1f","#ffe98a"],bits:"ring",cols:["#ff5a1f","#ffb020","#ff2a2a"],at:ho,big:.95,trail:"#ff2a1f",trail2:"#ffb020",move:"corkscrew",hit:"#ff7a1f"},road_maharani:{fire:["#6b4bb8","#d9c6ff","#fff"],bits:"ball",cols:["#fff","#fdf3e0","#efe6ff"],up:3.8,trail:"#e0bd6a",trail2:"#d9c6ff",move:"waltz"},road_tiffin:{fire:["#ffb300","#ffe27a","#fff"],bits:"samosa",cols:["#e8a23c","#6fcf5c","#fff1c9"],up:4.4,trail:"#ffc414",move:"bell"},road_ladybird:{fire:["#d8232a","#ff9aa5","#fff"],bits:"heart",cols:["#ff3b5c","#ff8fa6","#ffd1da"],up:4,trail:"#ff4b5f",move:"flutter"},road_kisan:{fire:["#d99000","#ffe07a","#fff8dc"],bits:"straw",cols:["#ecc750","#d6a62c","#fff0a8"],up:4.6,trail:"#d9b13a",move:"tug"},road_colonel:{fire:["#ff7a1f","#ffd9b0","#fff"],bits:"puff",cols:["#ff9933","#fff","#4fae4a"],up:3.6,trail:"#ff9933",trail2:"#4fae4a",move:"salute"},road_origami:{fire:["#38b6c9","#d9fbff","#fff"],bits:"plane",cols:["#fff","#dfe6f2","#a8f0ff"],up:4.8,trail:"#a8f0ff",move:"fold"},road_teacup:{fire:["#0d8c66","#9affd6","#fff"],bits:"sugar",cols:["#fff","#fff7e6","#f0f4ff"],up:4.4,trail:"#8affc9",move:"saucer"},road_laddoo:{fire:["#ff8a00","#ffcf5c","#fff6dc"],bits:"blob",cols:["#ff9d2e","#ffb84d","#f58a1c"],up:5,trail:"#ffa93d",move:"tumble"},road_shehzada:{fire:["#8a1f5b","#ff7ac0","#ffe9a0"],bits:"star",cols:["#ffd97a","#fff","#ff9ad0"],trail:"#ffc46b",move:"swagger"},road_breeze:{fire:["#00a7a0","#8ffcf2","#fff"],bits:"drop",cols:["#8fefff","#e6fdff","#4fd8e8"],up:4.4,trail:"#5cf0e4",move:"surf"},road_monsoon:{fire:["#4a86b8","#c4e4ff","#fff"],bits:"drop",cols:["#a9d4ff","#6fb0ea","#fff"],up:5.2,trail:"#9fd0ff",move:"eight"},road_killa:{fire:["#a83200","#ff8a3d","#ffe0c0"],bits:"puff",cols:["#8d94a3","#c9ced8","#5b616e"],up:2.6,big:1.25,trail:"#ff7a3d",move:"quake",hit:"#ff8a3d"},road_weekend:{fire:["#ff5a5f","#ffc2a1","#fff"],bits:"card",cols:["#ffd9a0","#8fe0ff","#ffb0c0","#fff"],up:4.4,trail:"#ff9a8a",move:"wave"},hatch:{fire:["#ff8a00","#ffe04d","#fff"],bits:"corn",cols:["#fff8dc","#ffe9a0","#fff"],up:5,trail:"#ffe04d",move:"bounce"},muscle:{fire:["#1e6bff","#ffe04d","#fff"],bits:"bolt",cols:["#ffe04d","#fff","#7fb8ff"],big:1.15,trail:"#ffe04d",move:"wheelie"},monster:{fire:["#2fae1f","#b6ff3d","#f6ffd9"],bits:"puff",cols:["#9dff3d","#5fd12a","#d0ff8a"],big:1.3,trail:"#8aff2f",move:"stomp",hit:"#b6ff3d"},formula:{fire:["#e01e2b","#ffd23f","#fff"],bits:"spark",cols:["#ffd23f","#fff","#ff9a1f"],at:cu,big:1.2,trail:"#ffd23f",move:"donut"},buggy:{fire:["#ff7a1f","#ffcf6b","#fff6dc"],bits:"blob",cols:["#f0c987","#e2b066","#ffe2ad"],up:4.5,trail:"#ffcf6b",move:"flip",hit:"#ffe2ad"},rickshaw:{fire:["#ff7a00","#ffc21f","#fff3c0"],bits:"petal",cols:["#ff9a1f","#ffc21f","#ff6a00"],up:4,trail:"#ffb01f",move:"tango"},hover:{fire:["#12b5cb","#7df9ff","#fff"],bits:"ring",cols:["#7df9ff","#b8fffb","#fff"],trail:"#5cf2ff",move:"fly"},rocket:{fire:["#ff3b1f","#ffb020","#fff"],bits:"puff",cols:["#fff","#ffd9b0","#e6ebf5"],at:cu,big:1.7,trail:"#ff7a2f",move:"launch",hit:"#ffb020"},super:{fire:["#ff3d00","#ffd23f","#fff"],bits:"star",cols:["#ffd23f","#ff7a1f","#fff"],at:ho,big:.85,up:4,trail:"#ff9a1f",move:"spin"},neon:{fire:["#ff1fd0","#1fe5ff","#fff"],bits:"cube",cols:["#ff2fd6","#1fe5ff","#a34dff"],trail:"#ff2fd6",trail2:"#1fe5ff",move:"ghost"},galaxy:{fire:["#6a2cff","#ff6ad5","#fff"],bits:"star",cols:["#c9a7ff","#fff","#ff9ae6","#7de0ff"],up:3.6,trail:"#a96bff",trail2:"#ff6ad5",move:"orbit"},gold:{fire:["#d99000","#ffe066","#fff"],bits:"coin",cols:["#ffd23f","#ffb800","#ffe98a"],at:ho,big:.9,up:5.5,trail:"#ffd23f",move:"crown",hit:"#ffe066"}};for(let i=0;i<12;i++){let[e,t]=eh[i];_c["cup"+(i+1)]={fire:[e,t,"#fff"],bits:"cube",cols:[e,t,"#ffd23f","#fff"],up:5,trail:e,trail2:t,move:"parade"}}var yc=i=>Object.hasOwn(_c,i||"")?_c[i]:_c.classic,Ie=Math.sin,Te=Math.PI,Ht=i=>i*i*(3-2*i),_n=(i,e)=>4*e*i*(1-i),Rt=(i,e=.2)=>Ht(Math.min(1,i/e,(1-i)/e)),fo={nod:{d:1,f(i,e){e.rx=-.07*Ie(i*Te*4)*(1-i),e.pz=0}},wobble:{d:1.6,n:14,f(i,e){e.rz=.13*Ie(i*Te*8)*(1-i),e.y=.05*Math.abs(Ie(i*Te*8))}},hop:{d:1.3,n:20,f(i,e){let t=i*2%1;e.y=_n(t,i<.5?.95:.6),e.rx=(.5-t)*.24,e.sy=t<.1||t>.92?.9:1}},bounce:{d:1.6,n:26,f(i,e){let t=i*4%1;e.y=_n(t,1.15-i*.8),e.rz=(Math.floor(i*4)%2?1:-1)*.12*Ie(t*Te),e.sy=t<.12||t>.9?.84:1}},drift:{d:1.7,n:40,f(i,e){e.ry=.72*Ie(i*Te*2),e.x=-.75*Ie(i*Te*2),e.rz=.05*Ie(i*Te*2),e.pz=-1.2}},sway:{d:1.9,n:24,f(i,e){e.x=.95*Ie(i*Te*2),e.ry=-.26*Math.cos(i*Te*2)*Rt(i),e.rz=-.09*Ie(i*Te*2)}},wheelie:{d:1.9,n:26,f(i,e){e.rx=.62*Rt(i,.28)+.03*Ie(i*40)*Rt(i),e.pz=1.45,e.py=.4}},dance:{d:2,n:22,f(i,e){let t=i*6%1,n=Math.floor(i*6)%2?1:-1;e.rz=n*.2*Ie(t*Te),e.y=.16*Ie(t*Te),e.ry=n*.1*Ie(t*Te)}},float:{d:2,n:22,ring:1,f(i,e){let t=Rt(i,.35);e.y=1.25*t+.08*Ie(i*14)*t,e.rx=.07*Ie(i*Te*2)*t}},bow:{d:1.8,n:18,f(i,e){e.rx=-.17*Rt(i,.35),e.pz=-1.4,e.py=.3}},stomp:{d:1.7,n:20,hits:[.42,.98],f(i,e){if(i<.42){let t=i/.42;e.y=_n(t,1.5),e.rx=.32*Ie(t*Te)}else if(i<.56)e.sy=.86+.14*(i-.42)/.14;else{let t=(i-.56)/.42;t<1?(e.y=_n(t,.95),e.rx=-.14*Ie(t*Te)):e.sy=.9}}},twirl:{d:1.5,n:26,f(i,e){e.ry=Te*2*Ht(i),e.y=_n(i,.75)}},cloud:{d:2,n:34,ring:1,f(i,e){e.y=_n(i,2.1),e.rx=.34*Ie(i*Te*2),e.rz=.12*Ie(i*Te*2)}},tornado:{d:1.9,n:44,ring:1,hits:[.98],f(i,e){e.ry=Te*6*Ht(i),e.y=_n(i,1.7),e.rz=.14*Ie(i*Te*4)}},roll:{d:1.4,n:40,hits:[.98],f(i,e){e.rz=Te*2*Ht(i),e.y=_n(i,2),e.py=.65}},donut:{d:2,n:50,f(i,e){e.ry=Te*4*Ht(i),e.x=.7*Ie(i*Te*4)*(1-i),e.pz=-1.4}},flip:{d:1.4,n:26,hits:[.98],f(i,e){e.rx=-Te*2*Ht(i),e.y=_n(i,2.5),e.py=.8}},tango:{d:2.1,n:34,f(i,e){let t=i<.5?1:-1,n=i*2%1;e.rz=t*.38*Rt(n,.3),e.ry=t*.3*Ie(n*Te),e.x=-t*.25*Ie(n*Te),e.pz=0}},fly:{d:2.2,n:24,ring:1,f(i,e){let t=Rt(i,.4);e.y=2.1*t,e.x=.9*Ie(i*Te*2),e.rz=-.42*Ie(i*Te*2),e.rx=.1*Math.cos(i*Te*2)*t}},launch:{d:2.1,n:60,hits:[.98],f(i,e){let t=Ht(Math.min(1,i/.55))*Ht(Math.min(1,(1-i)/.4));e.y=3.6*t,e.rx=.5*Ie(Math.min(1,i/.6)*Te)-.2*Ie(Math.max(0,(i-.6)/.4)*Te),e.x=.05*Ie(i*90)*t}},spin:{d:1.6,n:44,ring:1,f(i,e){e.ry=Te*2*Ht(i),e.y=_n(i,1.5),e.rz=.5*Ie(i*Te)}},ghost:{d:1.7,n:44,ring:1,f(i,e){let t=Ie(i*Te);e.x=(Math.floor(i*5)%2?.7:-.7)*t,e.hide=i>.12&&i<.88&&i*5%1<.4,e.sy=1-.12*t}},orbit:{d:2.4,n:40,ring:1,f(i,e){let t=Rt(i,.3);e.y=1.3*t,e.ry=Te*2*Ht(i),e.rz=.16*Ie(i*Te*4)*t}},crown:{d:2.4,n:60,ring:1,hits:[.98],f(i,e){let t=Rt(i,.3);e.y=1.6*t,e.ry=Te*4*Ht(i),e.rx=.1*t}},hiccup:{d:1.7,n:16,f(i,e){let t=i*4%1,n=1-i*.6;e.rx=.17*Ie(t*Te*2)*(1-t)*n,e.y=.2*Ie(t*Te)*(t<.5?1:.3)*n,e.pz=1}},uturn:{d:1.9,n:34,f(i,e){let t=i<.5?Ht(Math.min(1,i/.4)):1+Ht(Math.max(0,(i-.6)/.4));e.ry=Te*t,e.rz=.12*Ie(i*Te*4)*Rt(i),e.pz=-1}},stretch:{d:1.8,n:18,f(i,e){let t=i*2%1;e.sy=1+.42*Ie(t*Te)-.16*Math.max(0,Ie(t*Te*2-Te))*(t>.5?1:0),e.rz=(i<.5?.07:-.07)*Ie(t*Te)}},rewind:{d:2,n:30,ring:1,f(i,e){e.ry=i<.4?Te*2*Ht(i/.4):i<.5?0:-Te*4*Ht((i-.5)/.5),e.y=.45*Rt(i)}},zigzag:{d:1.8,n:30,f(i,e){let t=i*Te*6;e.x=1*Ie(t)*Rt(i,.15),e.ry=-.4*Math.cos(t)*Rt(i,.15),e.rz=-.12*Ie(t)*Rt(i,.15),e.y=.3*Math.abs(Math.cos(t))*Rt(i,.15)}},tilt:{d:2.2,n:22,f(i,e){let t=Rt(i,.25);e.rz=.6*t+.04*Ie(i*30)*t,e.y=.52*t,e.x=.3*Ie(i*Te*2)*t,e.pz=0}},swoop:{d:2.2,n:34,ring:1,hits:[.98],f(i,e){let t=i<.55?Ht(i/.55):1-((i-.55)/.45)**2;e.y=2.7*t,e.rx=i<.55?.35*Ie(i/.55*Te):-.4*Ie((i-.55)/.45*Te),e.rz=.3*Ie(i*Te*2)}},burnout:{d:2.2,n:62,f(i,e){if(i<.55){let t=Rt(i/.55,.2);e.x=.1*Ie(i*70)*t,e.ry=.16*Ie(i*24)*t,e.rx=-.05*t}else{let t=(i-.55)/.45;e.rx=.5*Rt(t,.35),e.pz=1.35,e.py=.4}}},gyro:{d:2.3,n:36,ring:1,f(i,e){let t=Ht(i);e.y=_n(i,2.3),e.ry=Te*2*t,e.rx=Te*2*t,e.py=.7}},adaab:{d:2.1,n:20,ring:1,f(i,e){let t=Rt(i,.35);e.rx=-.13*t,e.rz=.12*t,e.sy=1-.1*t,e.ry=.3*t,e.pz=-1.2,e.py=.25}},corkscrew:{d:1.8,n:56,ring:1,hits:[.98],f(i,e){e.rz=Te*4*Ht(i),e.y=_n(i,2.4),e.x=.8*Ie(i*Te*2),e.rx=.18*Ie(i*Te*2),e.py=.6}},waltz:{d:2.6,n:30,ring:1,f(i,e){let t=Ht(i)*Te*2,n=Rt(i,.25);e.x=.75*Ie(t),e.y=.35*Math.abs(Ie(i*Te*3))*n,e.ry=t,e.rz=.1*Ie(i*Te*6)*n}},bell:{d:2,n:22,f(i,e){e.rz=.42*Ie(i*Te*6)*(1-i),e.py=2.3,e.y=.25*Rt(i)}},flutter:{d:2,n:26,ring:1,f(i,e){let t=Rt(i,.3);e.y=1.35*t+.12*Ie(i*40)*t,e.rz=.1*Ie(i*34)*t,e.ry=.35*Ie(i*Te*2)*t,e.x=.5*Ie(i*Te*4)*t}},tug:{d:2.1,n:30,f(i,e){let t=i*3%1;e.rx=[.26,.38,.5][Math.min(2,Math.floor(i*3))]*Ie(t*Te),e.pz=1.4,e.py=.4}},salute:{d:2,n:20,f(i,e){let t=Rt(i,.18);e.rx=.85*t,e.pz=1.35,e.py=.4,e.ry=.12*Ie(Math.max(0,Math.min(1,(i-.35)/.3))*Te*2)}},fold:{d:2.2,n:26,f(i,e){let t=i*4,n=Math.min(3,Math.floor(t)),r=t-n;e.ry=Te/2*(n+Ht(Math.min(1,r/.55))),e.y=.6*Ie(Math.min(1,r/.55)*Te),e.sy=r>.55&&r<.72?.9:1}},saucer:{d:2.2,n:28,ring:1,f(i,e){let t=Rt(i,.25),n=i*Te*6;e.ry=Te*4*Ht(i),e.rz=.2*Ie(n)*t,e.rx=.2*Math.cos(n)*t,e.y=.5*t}},tumble:{d:1.9,n:34,hits:[.98],f(i,e){let t=i<.5?1:-1,n=i<.5?Ht(i*2):Ht(i*2-1);e.rz=-t*Te*2*n,e.x=(i<.5?n:1-n)*1.1,e.y=.55+_n(i*2%1,.55)-.55*(1-Rt(i,.12)),e.py=.75}},swagger:{d:2.4,n:20,f(i,e){let t=Rt(i,.2);e.rz=.16*Ie(i*Te*4)*t,e.rx=.09*Ie(i*Te*8)*t,e.y=.24*Math.abs(Ie(i*Te*4))*t,e.ry=.18*Ie(i*Te*2)*t}},surf:{d:2.2,n:34,f(i,e){let t=Rt(i,.25);e.y=(.75+.45*Ie(i*Te*4))*t,e.rx=.22*Math.cos(i*Te*4)*t,e.rz=-.3*Ie(i*Te*2)*t,e.x=.85*Ie(i*Te*2),e.ry=-.3*Math.cos(i*Te*2)*t}},eight:{d:2.4,n:34,f(i,e){let t=i*Te*2;e.x=1*Ie(t),e.ry=-.55*Math.cos(t)*Rt(i)+Te*2*Ht(i),e.rz=-.1*Ie(t)}},quake:{d:2,n:26,hits:[.62,.98],f(i,e){if(i<.4){let t=i/.4;e.x=.07*Ie(i*110)*t,e.rz=.04*Ie(i*95)*t}else i<.62?e.y=_n((i-.4)/.22,1.3):i<.7?e.sy=.84:e.y=_n((i-.7)/.28>1?1:(i-.7)/.28,.6)}},wave:{d:2.1,n:22,f(i,e){let t=Rt(i,.2),n=i*Te*4;e.y=(.45-.45*Math.cos(n))*t,e.rx=.26*Ie(n)*t}},parade:{d:2,n:44,f(i,e){e.y=_n(i*2%1,.9),e.ry=Te*2*Ht(i),e.sy=i*2%1<.07?.9:1}}},xc=new Kt;function vr(i,e,t){let n={x:0,y:0,rx:0,ry:0,rz:0,py:.5,pz:0,sy:1,hide:!1};e&&fo[e].f(Math.min(1,t),n),i.rotation.set(n.rx,n.ry,n.rz),i.scale.set(1,n.sy,1),xc.position.set(0,-n.py,-n.pz).applyEuler(i.rotation),i.position.set(n.x+xc.position.x,n.y+n.py+xc.position.y,n.pz+xc.position.z),e||i.position.set(0,0,0),i.visible=!n.hide,i.userData.up=n.y}var yr=(i,e=.05)=>{let t=new Cn;i.forEach(([r,s],o)=>o?t.lineTo(r,s):t.moveTo(r,s));let n=new Rn(t,{depth:e,bevelEnabled:!1});return n.translate(0,0,-e/2),n},$1={puff:()=>new Bn(.3,1),blob:()=>new Bn(.17,0),ball:()=>new ze(.15,8,6),spark:()=>new tn(.05,.05,.42),cube:()=>new tn(.2,.2,.05),ring:()=>new mt(.3,.045,6,16),coin:()=>new Q(.19,.19,.05,12),gem:()=>new Ws(.17,0),samosa:()=>new Xs(.25,0),corn:()=>new Bn(.15,0),petal:()=>{let i=new ze(.17,7,5);return i.scale(1,.3,.65),i},leaf:()=>yr([[0,-.26],[.13,-.06],[.11,.1],[0,.28],[-.11,.1],[-.13,-.06]],.03),star:()=>yr([...Array(10)].map((i,e)=>{let t=e*Te/5+Te/2,n=e%2?.11:.26;return[Math.cos(t)*n,Ie(t)*n]})),bubble:()=>new ze(.2,10,8),sugar:()=>new tn(.18,.18,.18),straw:()=>new tn(.04,.04,.4),card:()=>new tn(.34,.24,.02),drop:()=>{let i=new ze(.1,7,6);return i.scale(1,1.7,1),i},heart:()=>yr([[0,-.24],[.2,.02],[.21,.13],[.12,.21],[0,.12],[-.12,.21],[-.21,.13],[-.2,.02]]),kite:()=>yr([[0,-.34],[.19,.06],[0,.24],[-.19,.06]],.03),plane:()=>yr([[0,.32],[.2,-.22],[0,-.1],[-.2,-.22]],.03),note:()=>yr([[-.18,-.26],[-.02,-.28],[.02,-.16],[.02,.14],[.2,.06],[.2,.18],[-.04,.3],[-.05,-.12],[-.17,-.13]]),bolt:()=>yr([[.02,.34],[-.17,-.04],[-.02,-.04],[-.07,-.34],[.17,.07],[.02,.07],[.12,.34]])},K1=new Set(["puff","ring","bubble"]);function lu(i,e){let t={},n=new Kt,r=new et,s=80,o=(c,l)=>c+(l-c)*Math.random(),a=c=>t[c]??=(()=>{let l=new nr($1[c](),e,s);l.instanceMatrix.setUsage(Sl),l.frustumCulled=!1,l.count=0;for(let h=0;h<s;h++)l.setColorAt(h,r);return i.add(l),{m:l,list:[]}})();return{add(c,l,h,f,d,u){let g=a(c.bits),x=K1.has(c.bits);for(let m=0;m<l;m++){g.list.length>=s&&g.list.shift();let p=o(0,6.283),y=u?1.7:.5;g.list.push({x:h+(u?Math.cos(p)*y:o(-.6,.6)),y:f+o(0,.4),z:d+(u?Ie(p)*y*1.3-2:0),vx:u?Math.cos(p)*1.6:o(-1.5,1.5),vy:(c.up||3.2)*o(.55,1.1)*(x?.45:1),vz:o(1,5),s:o(.75,1.25),t:0,d:x?o(.7,1.1):o(.75,1.2),rx:o(0,6),ry:o(0,6),q:o(-7,7),c:c.cols[Math.floor(Math.random()*c.cols.length)],fl:x})}},step(c,l){for(let h in t){let{m:f,list:d}=t[h];for(let u=d.length-1;u>=0;u--)(d[u].t+=c)>=d[u].d&&d.splice(u,1);d.forEach((u,g)=>{u.x+=u.vx*c,u.z+=u.vz*c+l*.35,u.y+=u.vy*c,u.fl||(u.vy-=9*c),u.y<.12&&(u.y=.12,u.vy=Math.abs(u.vy)*.4);let x=u.t/u.d,m=u.s*(u.fl?(.5+x*1.7)*(x>.6?(1-x)/.4:1):x>.7?(1-x)/.3:1);n.position.set(u.x,u.y,u.z),h==="spark"?n.rotation.set(0,u.vx*.1,0):h==="ring"?n.rotation.set(0,0,0):n.rotation.set(u.rx+u.q*u.t,u.ry+u.q*u.t,0),n.scale.setScalar(Math.max(.001,m)),n.updateMatrix(),f.setMatrixAt(g,n.matrix),f.setColorAt(g,r.set(u.c))}),f.count=d.length,f.visible=!!d.length,f.instanceMatrix.needsUpdate=!0,f.instanceColor.needsUpdate=!0}},clear(){for(let c in t)t[c].list.length=0,t[c].m.count=0},warm(c){a(c.bits)}}}var vc=class extends Mi{constructor(){super();let e=new tn;e.deleteAttribute("uv");let t=new Si({side:fn}),n=new Si,r=new Js(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new pt(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new nr(e,n,6),a=new Kt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new pt(e,as(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new pt(e,as(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new pt(e,as(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new pt(e,as(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new pt(e,as(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let u=new pt(e,as(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function as(i){return new sr({color:0,emissive:16777215,emissiveIntensity:i})}window.Garage3D=(i,{calm:e=!1,photo:t=!1}={})=>{let n=new is({canvas:i,alpha:!0,antialias:!0,preserveDrawingBuffer:t}),r=new Mi,s=new rn(30,1,.1,60);n.toneMapping=Sa,n.toneMappingExposure=1;let o=new ns(n);r.environment=o.fromScene(new vc,.04).texture,r.environmentIntensity=.55;let a=new Hi("#fff6e6",2.4);a.position.set(5,8,6),r.add(a);let c=new Hi("#8fb4ff",1.6);c.position.set(-6,4,-6),r.add(c);let l=new rr({vertexColors:!0,roughness:.45,metalness:.05,clearcoat:.7,clearcoatRoughness:.12}),h=new mn({vertexColors:!0,toneMapped:!1}),f=(ae,ge)=>{let Ee=document.createElement("canvas");Ee.width=Ee.height=128;let Xe=Ee.getContext("2d"),Ze=Xe.createRadialGradient(64,64,6,64,64,64);return Ze.addColorStop(0,ae),Ze.addColorStop(1,ge),Xe.fillStyle=Ze,Xe.fillRect(0,0,128,128),new mn({map:new wi(Ee),transparent:!0,depthWrite:!1})},d=new $t,u=new $t,g=new $t;r.add(d),d.add(g);let x=null,m=new pt(new wt(4.4,6.6),f("#000d","#0000"));m.rotation.x=-Math.PI/2,m.position.y=.012,d.add(m);let p=new mn({color:"#ffd23f",toneMapped:!1});if(!t){let ae=new pt(new Q(3.3,3.42,.22,72),new Si({color:"#222c40",roughness:.42,metalness:.55}));ae.position.y=-.11,u.add(ae);let ge=new pt(new ks(3.12,3.2,80),p);ge.rotation.x=-Math.PI/2,ge.position.y=.008,u.add(ge),r.add(u)}let y=null,v=0,_=-.72,A=0,T=0,P=0,L=!0,w=null,M=0,I=0,O=!0,G=0,K=new Map;function Y(){let ae=i.clientWidth,ge=i.clientHeight;if(!ae||!ge||ae===M&&ge===I)return;M=ae,I=ge,n.setPixelRatio(Math.min(devicePixelRatio||1,2)),n.setSize(ae,ge,!1),s.aspect=ae/ge;let Ee=t?11.4:Math.max(12.2,3.75/Math.tan(s.fov*Math.PI/360)/Math.min(1,s.aspect));s.position.set(0,Ee*(t?.32:.33),Ee*.95),s.lookAt(0,t?.95:.75,0),s.updateProjectionMatrix()}function J(ae){if(t)return;if(requestAnimationFrame(J),!L||document.hidden){P=0;return}let ge=P?Math.min(.05,(ae-P)/1e3):.016;if(P=ae,Y(),!!M){if(w||(_+=A*ge,A*=Math.exp(-ge*2.5),G+=ge,!e&&G>1.2&&(_+=ge*.42)),T=Math.max(0,T-ge*2.6),d.rotation.y=_,d.position.y=e?0:T*T*1.6,y&&(y.position.y=v+(v?Math.sin(ae*.002)*.06:0)),x){x.t+=ge;let Ee=x.t/fo[x.k].d;vr(g,Ee<1?x.k:null,Ee),Ee>=1&&(x=null)}n.render(r,s)}}i.addEventListener("pointerdown",ae=>{w={x:ae.clientX,a:_},A=0,G=0,i.setPointerCapture(ae.pointerId)}),i.addEventListener("pointermove",ae=>{if(!w)return;let ge=w.a+(ae.clientX-w.x)*.011;A=(ge-_)*40,_=ge});let he=()=>{w&&(w=null,A=Math.max(-5,Math.min(5,A)),G=0)};i.addEventListener("pointerup",he),i.addEventListener("pointercancel",he);let k={on(ae){L=ae},act(ae){e||(x={k:yc(ae).move,t:0})},spin(ae){_+=ae,G=0},show(ae,{colour:ge,ring:Ee,locked:Xe}={}){let Ze=ae+(ge||""),je=K.get(Ze);if(!je){let qe=gc(ae,ge);je=new $t;let ie=qe.shine?new rr({vertexColors:!0,roughness:.34,metalness:.18*qe.shine,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.5}):qe.metal?new rr({vertexColors:!0,roughness:.28,metalness:.55,clearcoat:.6,clearcoatRoughness:.1}):l;je.add(new pt(qe.paint,ie)),qe.glow&&je.add(new pt(qe.glow,h)),je.lift=qe.y,qe.shine&&!t&&je.scale.setScalar(1.18),K.set(Ze,je)}y!==je&&(x=null,vr(g,null),y&&g.remove(y),y=je,g.add(je),T=1,v=je.lift,je.position.y=v),Ee&&p.color.set(Ee)},shoot(ae,ge,Ee,Xe,Ze,je){return M=0,i.style.width=Xe+"px",i.style.height=Ze+"px",s.fov=je||s.fov,k.show(ae,{colour:ge}),Y(),d.rotation.y=Ee,d.position.y=0,n.render(r,s),i.toDataURL("image/png")}};return requestAnimationFrame(J),k};var mo={value:new be(0,-.0011)},Xi=i=>(i.onBeforeCompile=e=>{e.uniforms.uB=mo,e.vertexShader=`uniform vec2 uB;
`+e.vertexShader.replace("#include <project_vertex>",`vec4 lp=vec4(transformed,1.);
#ifdef USE_INSTANCING
lp=instanceMatrix*lp;
#endif
vec4 wp=modelMatrix*lp;float dz=max(0.,-wp.z);wp.x+=uB.x*dz*dz;wp.y+=uB.y*dz*dz;vec4 mvPosition=viewMatrix*wp;gl_Position=projectionMatrix*mvPosition;`)},i),Mc=7,Ae=(i=0,e=1)=>(Mc=Mc*16807%2147483647,i+(e-i)*(Mc/2147483647)),We=i=>i[Math.floor(Ae(0,i.length))],ei=48,hu=5;function j1(i,e){Mc=11+i*97;let t=new Ci,n=new Ci,r=(o,a,c,l,h,f)=>t.add(new wt(o,a).rotateX(-Math.PI/2),c,l,h,f),s=8;for(let o=0;o<s;o++){let a=-ei/s*(o+.5),c=ei/s;r(200,c,e.ground[o%2],0,-.06,a),r(12.6,c,e.road,0,0,a);for(let l of[-1,1])r(.7,c/2,"#fff",l*6.5,.03,a-c/4),r(.7,c/2,e.kerb,l*6.5,.03,a+c/4),r(5,c,e.walk,l*9.4,.02,a);for(let l of[-3,0,3])r(.16,c*.5,"#ffffff",l,.02,a)}for(let o of[-1,1])for(let a=0;a<4;a++){let c=-ei/4*(a+.5);Q1[e.scene](t,n,o,c,a,e,i),(e.scene!=="beach"||o<0||a%2)&&(Mr[e.plant]||Mr.round)(t,o*9.6,c+ei/8,e),a%2&&(t.add(new Q(.09,.12,6,6),e.pole||"#40435a",o*7.6,3,c),t.box(1.8,.12,.2,e.pole||"#40435a",o*6.9,6,c),n.box(.9,.14,.34,"#fff3c4",o*6.3,5.9,c))}return[t.geo(),n.geo()]}var Mr={round(i,e,t,n){i.add(new Q(.16,.22,2,6),"#8a5a3c",e,1,t),i.add(new Bn(1.5,0),We(n.tree),e,3,t),i.add(new Bn(1,0),We(n.tree),e+.5,4.1,t+.2)},blossom(i,e,t,n){i.add(new Q(.16,.28,2.6,6),"#6d4a4a",e,1.3,t);for(let[r,s,o,a]of[[0,3.6,0,1.6],[1.1,3.1,.5,1.1],[-1.1,3.3,-.3,1.15],[.2,4.8,.1,1.05]])i.add(new Bn(a,0),We(n.tree),e+r,s,t+o)},pine(i,e,t,n,r=1){i.add(new Q(.18*r,.24*r,1.4*r,6),"#6b4a35",e,.7*r,t),[[1.9,2.4,2.2],[1.5,2.1,3.6],[1,1.8,4.9]].forEach(([s,o,a])=>i.add(new Lt(s*r,o*r,7),We(n.tree),e,a*r,t))},palm(i,e,t,n){for(let o=0;o<5;o++)i.add(new Q(.17,.21,1.2,6),o%2?"#a9794d":"#97693f",e+o*o*.045,.6+o*1.1,t);let r=e+.95,s=6;for(let o=0;o<7;o++){let a=o/7*Math.PI*2,c=new Lt(.5,2.9,4);c.scale(1,1,.25),c.rotateZ(-Math.PI/2-.42),c.translate(1.3,-.35,0),c.rotateY(a),i.add(c,We(n.tree),r,s,t)}i.add(new ze(.24,6,5),"#7a4a24",r+.2,s-.3,t+.2).add(new ze(.24,6,5),"#7a4a24",r-.2,s-.35,t)},cypress(i,e,t,n){i.add(new Q(.14,.18,1,6),"#7a5138",e,.5,t),i.add(new Lt(.95,5.6,8),We(n.tree),e,3.6,t)},cactus(i,e,t,n){let r=We(n.tree);i.add(new Q(.42,.46,3.4,7),r,e,1.7,t),i.box(1.5,.4,.4,r,e,1.7,t).box(.4,1.2,.4,r,e+.75,2.3,t).box(.4,.9,.4,r,e-.75,2.1,t)},lolly(i,e,t,n){i.add(new Q(.12,.12,2.6,6),"#fff",e,1.3,t),i.add(new ze(1.35,10,8),We(n.tree),e,3.5,t)}},br=(i,e,t,n,r,s,o,a=.34)=>{let l=Math.floor(s/2.4);for(let h=0;h<4;h++)for(let f=0;f<l;f++)if(Ae()>a){let d=1.7+f*2.2;i.add(new wt(1.05,1.25).rotateY(-e*Math.PI/2),We(o.win),t-e*(r/2+.04),d,n+(h-3/2)*r/4*.92),i.add(new wt(1.05,1.25),We(o.win),t+(h-3/2)*r/4*.92,d,n+r/2+.04)}},uo=(i,e,t,n,r,s,o,a)=>{let c=new Cn;c.moveTo(-e/2,0),c.lineTo(0,t),c.lineTo(e/2,0),c.lineTo(-e/2,0);let l=new Rn(c,{depth:n,bevelEnabled:!1});l.translate(0,0,-n/2),i.add(l,r,s,o,a)},cs=(i,e,t,n,r,s,o)=>{i.add(new ze(e,12,6,0,Math.PI*2,0,Math.PI/2),t,n,r,s),i.add(new Lt(e*.12,e*.7,6),o||"#ffd76a",n,r+e*1.25,s)},bc=(i,e,t,n,r,s)=>{let o=new ze(1,9,5,0,Math.PI*2,0,Math.PI/2);o.scale(e,t,e),i.add(o,n,r,-.1,s)},Q1={city(i,e,t,n,r,s){let o=Ae(7,10),a=Ae(8,24)*(s.tall||1),c=t*(18+Ae(0,3)),l=We(s.house);if(i.box(o,a,o,l,c,a/2,n),i.box(o*.5,1.2,o*.5,s.roof,c,a+.6,n),br(e,t,c,n,o,a,s),Ae()>.25){let h=a+Ae(8,18);i.box(9,h,8,We(s.house),t*(32+Ae(0,5)),h/2,n)}},glass(i,e,t,n,r,s){let o=Ae(7,9),a=Ae(16,34),c=t*(18.5+Ae(0,3)),l=We(s.house);i.box(o,a,o,l,c,a/2,n),i.box(o*.7,3,o*.7,l,c,a+1.5,n).box(.25,5,.25,s.roof,c,a+5,n);for(let f=1.6;f<a-1;f+=2.1)e.add(new wt(o*.86,1.25).rotateY(-t*Math.PI/2),We(s.win),c-t*(o/2+.04),f,n),e.add(new wt(o*.86,1.25),We(s.win),c,f,n+o/2+.04);let h=a+Ae(4,16);i.box(9,h,8,We(s.house),t*(33+Ae(0,4)),h/2,n)},garden(i,e,t,n,r,s){if(bc(i,Ae(10,15),Ae(5,9),We(s.hill),t*(38+Ae(0,8)),n),(r+(t>0?1:0))%2){let o=t*18;i.box(8,3.4,8,"#fff",o,1.7,n),uo(i,8.6,2.6,8.4,s.roof,o,3.4,n);for(let a=-1;a<2;a++)e.add(new wt(1.5,1.8).rotateY(-t*Math.PI/2),We(s.win),o-t*4.04,1.8,n+a*2.4),e.add(new wt(1.5,1.8),We(s.win),o+a*2.4,1.8,n+4.04)}else for(let[o,a]of[[15,-2.5],[20,1],[26,-1],[16.5,3.5]])Mr.blossom(i,t*(o+Ae(0,1.5)),n+a,s);for(let o=0;o<3;o++)i.add(new Bn(.5,0),We(s.flower),t*(12.6+Ae(0,1.4)),.4,n+Ae(-5,5))},school(i,e,t,n,r,s){let o=t*(18+Ae(0,2));if(r%2===(t>0?1:0)){let a=We(s.house),c=Ae(11,17),l=1.7;i.add(new Q(l,l,c,6),a,o-t*2,c/2+1.4,n),i.add(new Q(l*1.03,l*1.03,1.1,6),"#dfe4ee",o-t*2,1.4,n),i.add(new Q(l,l*.94,1.2,6),"#ff8fa3",o-t*2,.5,n),i.add(new Lt(l,3,6),"#ffe2b8",o-t*2,c+2.9,n),i.add(new Lt(l*.36,1.08,6),"#2b2f3d",o-t*2,c+3.88,n)}else{let c=Ae(4.5,8),l=We(s.house);i.box(8.4,c,8.4,l,o,c/2,n),uo(i,8.4+1,3.4,8.4+.6,s.roof,o,c,n),br(e,t,o,n,8.4,c,s,.1)}if(Ae()>.3){let a=Ae(8,15);i.box(9,a,8,We(s.house),t*(33+Ae(0,4)),a/2,n),uo(i,10,3,8.6,s.roof,t*33.5,a,n)}},blocks(i,e,t,n,r,s){let o=t*(17+Ae(0,2)),a=()=>We(s.house),c=Ae(4.6,6);i.box(c,c,c,a(),o,c/2,n,{ry:Ae(-.3,.3)});let l=Math.floor(Ae(0,4));if(l===0?i.add(new ze(2.1,12,9),a(),o,c+2,n):l===1?i.add(new Lt(2.6,3.8,4),a(),o,c+1.9,n,{ry:.78}):l===2?(i.box(3.6,3.6,3.6,a(),o,c+1.8,n,{ry:.5}),i.add(new Lt(1.9,2.8,12),a(),o,c+5,n)):i.add(new Q(1.9,1.9,3.8,12),a(),o,c+1.9,n),r%2){let h=Ae(4.6,5.4);i.add(new mt(h*.8,1.15,8,18),a(),t*(31+Ae(0,4)),h,n,{ry:t*.7})}else{let h=Ae(9,18);i.add(new Q(3.2,3.2,h,14),a(),t*(31+Ae(0,4)),h/2,n),i.add(new ze(3.2,14,8),a(),t*32.5,h+1.6,n)}e.add(new wt(c*.5,c*.5).rotateY(-t*Math.PI/2),"#fff",o-t*(c/2+.35),c/2,n)},court(i,e,t,n,r,s){let o=t*20.5;if((r+(t>0?1:0))%2===0){let c=s.house[0],l=8,h=10,f=6.2;i.box(l+2.4,.5,h+2.4,s.house[1],o,.25,n).box(l+1.4,.5,h+1.4,c,o,.75,n).box(l-2,f,h-2,s.house[2],o+t*.6,1+f/2,n);for(let x=0;x<5;x++)i.add(new Q(.42,.5,f,9),"#fffaf0",o-t*(l/2-.2),1+f/2,n+(x-2)*h/4.3);for(let x=1;x<4;x++)i.add(new Q(.42,.5,f,9),"#fffaf0",o+(x-2)*2.4,1+f/2,n+h/2-.2);i.box(l+.8,.9,h+.8,c,o,f+1.4,n);let d=new Ci,u=new Cn;u.moveTo(-(h+.8)/2,0),u.lineTo(0,2.6),u.lineTo((h+.8)/2,0),u.lineTo(-(h+.8)/2,0);let g=new Rn(u,{depth:l+.8,bevelEnabled:!1});g.translate(0,0,-(l+.8)/2),g.rotateY(Math.PI/2),i.add(g,s.roof,o,f+1.85,n)}else{let l=Ae(8,14),h=We(s.house);i.box(8,l,8,h,o-t,l/2,n),i.box(8+.8,.7,8+.8,s.roof,o-t,l,n),br(e,t,o-t,n,8,l-1,s,.2),Ae()>.4&&cs(i,2.6,s.dome,o-t,l+.3,n)}let a=Ae(12,24);i.box(9,a,8,We(s.house),t*(35+Ae(0,4)),a/2,n)},library(i,e,t,n,r,s){let o=t*19,a="#fff6e0",c=(r+(t>0?1:0))%4,l=(d,u,g,x,m,p)=>{i.box(g,x,m,p,d,x/2,u),i.box(g-.5,.3,m-.5,a,d+t*.3,x+.02,u);for(let y of[.14,.8])i.box(.12,x*.05,m+.04,"#ffd76a",d-t*g/2,x*y,u);e.add(new wt(m*.5,x*.26).rotateY(-t*Math.PI/2),a,d-t*(g/2+.04),x*.5,u)};if(c===0){let d=n-4.6;for(;d<n+4;){let u=Ae(1.5,2.5);l(o,d+u/2,6.4,Ae(7,12.5),u-.12,We(s.house)),d+=u}}else if(c===1){let d=0;for(let u=0;u<5;u++){let g=Ae(1.3,1.9),x=8.4-u*.7,m=We(s.house),p=Ae(-.16,.16);i.box(x,.24,x+1.4,m,o,d+.12,n,{ry:p}).box(x,.24,x+1.4,m,o,d+g-.12,n,{ry:p}).box(x-.5,g-.4,x+.9,a,o,d+g/2,n,{ry:p}).box(x*.94,g,.4,m,o,d+g/2,n-(x+1)/2,{ry:p}),d+=g}i.add(new Q(1.1,1.4,.5,10),"#3c3558",o,d+.25,n),i.add(new Q(.14,.14,3,6),"#ffd76a",o,d+1.8,n),i.add(new Lt(1.9,1.7,12,1,!0),"#2fae7c",o,d+3.7,n),e.add(new ze(.8,10,8),"#fff3b8",o,d+3,n)}else if(c===2)for(let[d,u,g]of[[-1.8,-2.8,10],[.8,.2,13],[-1.2,3,8.5]]){let x=We(s.house),m=o+t*d,p=.95;i.add(new Q(p,p,g,6),x,m,g/2,n+u),i.add(new Q(p*1.05,p*1.05,.7,6),"#dfe4ee",m,1.3,n+u),i.add(new Q(p,p*.92,1,6),"#ff8fa3",m,.5,n+u),i.add(new Lt(p,2.2,6),"#ffe2b8",m,g+1.1,n+u),i.add(new Lt(p*.36,.8,6),"#2b2f3d",m,g+1.82,n+u)}else{let d=We(s.house),u=5,g=.95;i.box(1,8,10,d,o+t*1.6,4,n);for(let x of[-1,1]){i.box(.7,7.2,u,a,o,4,n+x*u*.49,{ry:-t*x*.2});for(let m=0;m<5;m++)e.box(.06,.2,u*(m===4?.4:.7),"#8d84b5",o-t*.42+t*.12*g,6.6-m*1.15,n+x*u*.49,{ry:-t*x*.2})}}let h=Ae(6,9),f=Ae(14,25);l(t*(34+Ae(0,5)),n+Ae(-1,1),8,f,h,We(s.house))},lab(i,e,t,n,r,s,o){let a=t*18.5,c=(r+(t>0?2:0)+o)%4,l="#e6fbff",h=We(s.house),f=We(s.house),d=(x,m,p,y,v,_=i)=>_.add(new ze(x,12,9),m,p,y,v);if(c===0){i.add(new Q(3.05,4.7,4,18),h,a,2,n),i.add(new Q(1.25,3.05,4.4,18),l,a,6.2,n),i.add(new Q(1.25,1.25,3,14),l,a,9.9,n),i.add(new mt(1.35,.28,6,16).rotateX(Math.PI/2),"#fff",a,11.4,n);for(let x=0;x<3;x++)i.box(.12,.16,1.5,"#fff",a-t*(4.35-x*.42),1.3+x,n+.4);for(let[x,m,p,y]of[[0,.2,12.6,.8],[.7,-.6,14.2,.6],[-.5,.5,15.6,.95]])d(y,h,a+x,p,n+m,e)}else if(c===1){for(let x of[1.2,5.2])i.box(3.4,.5,11,"#c98d52",a,x,n);for(let x of[-5.3,5.3])i.box(3.4,6.2,.5,"#b57a42",a,3.1,n+x);for(let x=0;x<4;x++){let m=Ae(3,6.4),p=s.house[(x+r)%s.house.length],y=n+(x-1.5)*2.5;i.add(new Q(.92,.92,m,12),p,a,1.6+m/2,y),i.add(new Q(.92,.92,8.6-m,12),l,a,1.6+m+(8.6-m)/2,y),i.add(new mt(.95,.2,6,14).rotateX(Math.PI/2),"#fff",a,10.3,y)}}else if(c===2){i.add(new Q(2.6,3.2,1.2,14),"#fff",a,.6,n),i.add(new Q(.3,.4,4,8),"#cfd9e6",a,3,n);let x=9;for(let[m,p,y,v]of[[.7,0,.3,0],[-.6,.5,.3,1],[0,-.7,-.4,0],[.1,.5,-.7,1],[-.3,-.2,.9,0]])d(1.05,v?"#fff":"#ff5a5f",a+m,x+p,n+y);for(let m=0;m<3;m++){let p=m*Math.PI/3,y=new mt(4.6,.17,6,40);y.scale(1,.36,1),y.rotateZ(p),y.rotateY(-t*1.15),i.add(y,h,a,x,n);let v=new ze(.6,10,8);v.translate(4.6,0,0),v.rotateZ(p),v.rotateY(-t*1.15),e.add(v,"#ffe14d",a,x,n)}}else if(o%2){i.add(new Q(3.4,3.8,1,16),"#8b98ab",a,.5,n),i.add(new Q(1.7,1.9,9,16),"#fff",a,6.8,n),i.add(new Lt(1.7,3.6,16),"#ff5a5f",a,13.1,n),i.add(new Q(1.74,1.74,1,16),"#ff5a5f",a,8.8,n),i.add(new Q(1.1,1.5,1.4,12),"#4a5568",a,1.7,n);for(let x=0;x<4;x++){let m=x*Math.PI/2+.78;i.box(2.2,3,.3,"#ff5a5f",a+Math.cos(m)*2.3,3.4,n+Math.sin(m)*2.3,{ry:-m})}d(.75,"#8fe9ff",a-t*1.35,7.2,n,e)}else for(let x=0;x<15;x++){let m=x*.5,p=.8+x*.95,y=Math.cos(m)*2.3,v=Math.sin(m)*2.3;i.box(4.4,.24,.24,"#fff",a,p,n,{ry:-m}),d(.72,h,a+y,p,n+v),d(.72,f,a-y,p,n-v)}let u=t*(34+Ae(0,4)),g=Ae(9,18);if(r%2)i.add(new Q(4.6,4.8,g,16),"#f4fbff",u,g/2,n),i.add(new ze(5,16,8,0,Math.PI*2,0,Math.PI/2),f,u,g,n),i.box(3.2,3.4,1.5,"#223a55",u-t*3.2,g+2.6,n+1);else{i.box(9,g,8.4,"#f4fbff",u,g/2,n).box(9.6,.7,9,h,u,g,n);for(let x=2.4;x<g-1;x+=3)e.add(new wt(7,1.3).rotateY(-t*Math.PI/2),We(s.win),u-t*4.55,x,n),e.add(new wt(7.4,1.3),We(s.win),u,x,n+4.25)}},stadium(i,e,t,n,r,s,o){let a=t*18.5,c=(r+(t>0?3:0)+o*2)%6,l="#f4f7fb",h=(m,p,y,v,_,A,T,P)=>i.add(new Q(m,p,y,12),v,_,A,T,P),f=(m,p,y,v,_)=>i.add(new ze(m,18,12),p,y,v,_),d=(m,p,y)=>{h(m,m+.35,p,y,a,p/2,n),h(m+.12,m+.12,.3,"#fff",a,p,n)},u=(m,p,y,v,_,A)=>{let T=new ze(m*1.012,10,3,0,Math.PI*2,0,v);T.rotateZ(-p),T.rotateY(y),i.add(T,_,a,A,n)};if(c===0){d(2.5,1.5,s.kerb);let m=3.7,p=5;f(m,"#fff",a,p,n),u(m,0,0,.36,"#1b1d27",p),u(m,Math.PI,0,.36,"#1b1d27",p);for(let y=0;y<5;y++)u(m,1.107,y*1.2566+.3,.36,"#1b1d27",p),u(m,2.034,y*1.2566+.93,.36,"#1b1d27",p)}else if(c===1){let m=a-t*.6;i.box(5,.5,9.4,"#d9b877",m,.25,n);for(let p of[-1.7,0,1.7])h(.42,.42,9,"#f3c877",m,4.9,n+p),i.add(new ze(.42,10,6),"#f3c877",m,9.4,n+p);for(let p of[-.86,.86])i.box(.5,.42,1.5,"#d8432f",m,9.75,n+p);i.box(.7,6.4,1.9,"#e9bd7a",m-t*1.5,3.9,n+3.1,{rx:.2}),h(.3,.3,3.2,"#2456c9",m-t*1.5,8.55,n+4.05,{rx:.2}),f(1.15,"#c91f2d",m-t*1.9,1.4,n-2.7),i.add(new mt(1.16,.1,5,20).rotateY(Math.PI/2),"#fff",m-t*1.9,1.4,n-2.7)}else if(c===2){let y=a-t*2.4,v=t*3.4;for(let _ of[-1,1])h(.24,.24,5.2,"#fff",y,5.2/2,n+_*9.4/2),h(.13,.13,5.2,l,y+v,5.2/2,n+_*9.4/2),i.box(3.4,.2,.2,l,y+v/2,5.2,n+_*9.4/2);i.box(.46,.46,9.4+.4,"#fff",y,5.2,n).box(.2,.2,9.4,l,y+v,5.2,n);for(let _=1;_<10;_++)i.box(.07,5.2,.07,l,y+v,5.2/2,n-9.4/2+_*9.4/10);for(let _=1;_<6;_++)i.box(.07,.07,9.4,l,y+v,_*5.2/6,n);f(1,"#fff",y-t*.8,1,n+1.6),i.box(10,.05,13,"#4fbf4c",a,.02,n)}else if(c===3){d(2.4,2.2,"#2c3350");let m=2.3;h(1.5,1.9,.8,"#ffe169",a,m+.4,n),h(.4,.8,2,"#ffd040",a,m+1.8,n);let p=new ze(2.6,18,9,0,Math.PI*2,Math.PI/2,Math.PI/2);p.scale(1,1.35,1),i.add(p,"#ffe169",a,m+6.1,n),h(2.7,2.6,1.3,"#ffe169",a,m+6.7,n),h(2.4,2.4,.1,"#d99a10",a,m+7.38,n);for(let y of[-1,1])i.add(new mt(1.25,.28,7,16).rotateY(Math.PI/2),"#ffd040",a,m+5.5,n+y*3);e.box(.1,.9,.9,"#fff",a-t*2.75,m+6.6,n,{rx:.78})}else if(c===4){let m=a+t*.6;h(.42,.5,10,"#2c3350",m+t*1.6,5,n),i.box(2.2,.5,.5,"#2c3350",m+t*.6,9,n).box(.35,4.6,7,"#fff",m-t*.5,9.6,n).box(.1,.22,3,"#ff5a2b",m-t*.72,10.2,n).box(.1,.22,3,"#ff5a2b",m-t*.72,8.2,n);for(let v of[-1.4,1.4])i.box(.1,2.2,.22,"#ff5a2b",m-t*.72,9.2,n+v);let p=m-t*2.3;i.add(new mt(1.5,.16,7,20).rotateX(Math.PI/2),"#ff5a2b",p,8,n);for(let v=0;v<9;v++){let _=v/9*Math.PI*2;i.box(.09,2.1,.09,"#fff",p+Math.cos(_)*1.25,6.95,n+Math.sin(_)*1.25,{rz:Math.cos(_)*-.2,rx:Math.sin(_)*.2})}let y=2;f(y,"#f07a24",m-t*2.4,y,n+2.9);for(let v of[{},{ry:Math.PI/2},{rx:Math.PI/2}])i.add(new mt(y+.01,.07,5,26),"#33231c",m-t*2.4,y,n+2.9,v)}else if(o%2){d(2.2,1.3,"#7a3ff2"),i.add(new ze(1.5,16,8),"#fff",a,2.8,n),h(1.54,1.54,.5,"#e63946",a,3.3,n),i.add(new Q(3.2,1.35,5.6,14,1,!0),"#fff",a,6.3,n),i.add(new Q(3.1,1.25,5.6,14,1,!0).scale(-1,1,1),"#dfe9f2",a,6.3,n);for(let m=0;m<14;m++){let p=m/14*Math.PI*2,y=new Lt(.72,1.5,4);y.scale(1,1,.2),y.translate(0,.7,3.15),y.rotateY(p),i.add(y,"#fff",a,9.1,n)}for(let[m,p]of[[1.98,5],[2.55,6.7]])i.add(new mt(m,.12,5,22).rotateX(Math.PI/2),"#58c1ff",a,p,n)}else{let p=new mt(3,.34,8,28);p.scale(1,1.22,1),p.rotateY(Math.PI/2),i.add(p,"#e6336b",a,8.6,n);for(let y=-3;y<4;y++)i.box(.07,6.6*Math.sqrt(1-(y/4)**2),.07,"#fff",a,8.6,n+y*.74).box(.07,.07,5.6*Math.sqrt(1-(y/4)**2),"#fff",a,8.6+y*.92,n);h(.42,.42,4.8,"#2c3350",a,2.6,n),f(1.6,"#d8f23c",a-t*2.6,1.6,n+2.6),i.add(new mt(1.6,.09,5,24),"#fff",a-t*2.6,1.6,n+2.6,{ry:.9,rx:.5})}let g=ei/4,x=t*29;i.box(.5,2,g,s.board[(r+o)%s.board.length],x-t*1.4,1,n);for(let m=0;m<4;m++)i.box(1,.34,1.9,"#fff",x-t*1.68,1.1,n+(m-1.5)*2.9);for(let m=0;m<7;m++){let p=m>3?2.6:0,y=2.2+m*1.35+p,v=x+t*m*1.7;i.box(1.8,y,g,m%2?"#dfe6ee":"#cfd8e3",v,y/2,n);for(let _=0;_<9;_++)if(Ae()>.12){let A=n+(_-4)*g/9+Ae(-.2,.2);i.box(.75,1,.9,We(s.crowd),v-t*.2,y+.5,A),i.box(.5,.5,.5,We(["#f0c39a","#c98d62","#8f5a3b"]),v-t*.2,y+1.25,A)}}if(i.box(.6,2.6,g,s.kerb,x+t*5.9,8.2,n),i.box(13,.6,g,"#fff",x+t*8.6,18.4,n,{rz:t*.1}),i.box(1,18,1,l,x+t*13.6,9,n+g/2),r===(t>0?1:3)){let m=t*26.6;h(.35,.6,25,"#8b98ab",m,12.5,n+5.4),i.box(1,5,7,"#59677c",m,26,n+5.4);for(let p=0;p<4;p++)for(let y=0;y<3;y++)e.add(new ze(.62,8,6),"#fffbe0",m-t*.5,24.4+y*1.6,n+5.4+(p-1.5)*1.65);for(let p=0;p<4;p++)for(let y=0;y<3;y++)e.add(new ze(.6,8,6),"#fffbe0",m-t*.2+(p>1?.3:-.3),24.4+y*1.6,n+9)}},supreme(i,e,t,n,r,s,o){let a=t*18.8,c=(r+(t>0?2:0)+o*3)%5,l=s.house[0],h="#ffc93c",f="#b5652b",d=(y,v,_,A,T,P,L,w,M=14)=>i.add(new Q(y,v,_,M),A,T,P,L,w),u=(y,v,_)=>i.box(y,v,y,"#fff6e6",a,_,n),g=(y,v,_,A)=>{for(let P of[0,2.09,4.19]){let L=new Q(.05,.05,2.5,5);L.translate(0,-1.25,0),L.rotateX(Math.atan2(A*.92,2.4)*1),L.rotateY(P),i.add(L,h,y,v,_)}let T=new ze(A,16,6,0,Math.PI*2,Math.PI/2,Math.PI/2);T.scale(1,.55,1),i.add(T,h,y,v-2.35,_),d(A*1.03,A*1.03,.16,"#fff0b0",y,v-2.35,_)};if(c===0){let y=a+t*1.6;i.box(9.5,.5,12.6,"#fff6e6",y,.25,n).box(8.6,.5,12,l,y,.75,n).box(6.4,5.6,10.4,s.house[1],y+t*.8,3.8,n).box(8.4,.9,11.8,"#fff6e6",y,7,n);for(let _=0;_<6;_++)d(.42,.5,5.6,"#fff",y-t*3.5,3.8,n+(_-2.5)*2.1);for(let _=0;_<3;_++)d(.42,.5,5.6,"#fff",y+(_-1)*2.5,3.8,n+5.5);for(let _=0;_<5;_++)e.add(new wt(1.2,3.6).rotateY(-t*Math.PI/2),We(s.win),y-t*2.46,3.6,n+(_-2)*2.1);for(let _=0;_<3;_++)e.add(new wt(1.2,3.4),We(s.win),y+(_-1)*2+t*.8,3.6,n+5.24);d(3.5,3.7,2.2,l,y,8.5,n,{},20);for(let _=0;_<14;_++){let A=_/14*Math.PI*2;e.box(.5,1.2,.5,We(s.win),y+Math.cos(A)*3.4,8.6,n+Math.sin(A)*3.4,{ry:-A})}d(3.9,3.9,.4,"#fff6e6",y,9.8,n,{},20);let v=new ze(3.7,20,10,0,Math.PI*2,0,Math.PI/2);v.scale(1,1.12,1),i.add(v,s.dome,y,9.9,n),d(.5,.7,1.1,"#fff6e6",y,14.3,n),i.add(new Lt(.3,2.2,8),h,y,15.8,n)}else if(c===1){d(3.3,3.6,1,"#7a3f1c",a,.5,n,{},22),d(3,3.1,.5,f,a,1.25,n,{},22);let y={rx:Math.PI/2-.18},v=4.1;d(1.95,1.95,4.4,f,a,v,n,y,20);for(let _ of[-1,1])d(2.35,2.35,.95,"#8d4a20",a,v-_*.44,n+_*2.55,y,20),d(2.05,2.05,.5,h,a,v-_*.29,n+_*1.75,y,20);d(.42,.5,7.6,f,a+t*3.6,v+3,n,{rz:-t*.9}),i.add(new ze(.72,12,8),h,a+t*6.6,v+5.35,n)}else if(c===2){u(4.6,.7,.35),u(3.4,.7,1.05),d(.9,1.5,1,h,a,1.9,n),d(.32,.46,8.4,h,a,6.2,n),i.add(new ze(.8,14,10),"#fff0b0",a,10.6,n);let y=.1;i.box(.36,.42,8.6,h,a,9.9,n,{rx:y});for(let v of[-1,1])i.add(new ze(.4,10,8),"#fff0b0",a,9.9-v*y*4.2,n+v*4.2),g(a,9.8-v*y*4.2,n+v*4.2,1.75)}else if(c===3){let y=a-t*.5,v=6.2;u(4,.6,.3),i.box(.45,8.6,6.4,"#fff1cf",y,v,n);for(let _ of[-1,1]){d(.75,.75,7,"#ffe2a6",y,v+_*4.4,n,{rx:Math.PI/2});for(let A of[-1,1])d(.45,.45,1,f,y,v+_*4.4,n+A*3.9,{rx:Math.PI/2}),i.add(new ze(.6,10,8),h,y,v+_*4.4,n+A*4.5)}i.box(.1,.55,3.6,"#5a2fae",y-t*.25,v+2.8,n);for(let _=0;_<5;_++)i.box(.1,.26,_===4?2.6:4.8,"#7b6a8f",y-t*.25,v+1.6-_*.8,n-(_===4?1.1:0));d(.95,.95,.3,"#d3263d",y-t*.35,v-2.7,n+1.7,{rz:Math.PI/2},16),i.box(.12,1.6,.5,"#d3263d",y-t*.27,v-3.9,n+1.4).box(.12,1.6,.5,"#b01c31",y-t*.27,v-3.9,n+2)}else{u(5,.8,.4),u(3.8,2.4,2),e.box(.1,.7,2.4,"#ffe9a8",a-t*1.92,2.1,n);let y="#f4efff",v=3.2;d(.75,1.6,4.6,y,a,v+2.3,n),d(1,.72,1.9,y,a,v+5.4,n),i.add(new ze(.98,12,6,0,Math.PI*2,0,Math.PI/2),y,a,v+6.3,n),i.add(new ze(.72,14,12),y,a,v+7.6,n),i.add(new Q(.745,.745,.3,16),"#5a2fae",a,v+7.7,n),d(.62,.76,.4,h,a,v+8.25,n),d(.26,.3,3,y,a,v+6.4,n+2,{rx:1.25}),d(.05,.05,.01,y,a,0,n),i.box(.2,.2,3.4,h,a,v+7,n+3.4);for(let _ of[-1,1]){i.box(.06,1.6,.06,h,a,v+6.2,n+3.4+_*1.6);let A=new ze(.75,12,5,0,Math.PI*2,Math.PI/2,Math.PI/2);A.scale(1,.6,1),i.add(A,h,a,v+5.4,n+3.4+_*1.6)}d(.26,.3,2.4,y,a,v+5.3,n-1.7,{rx:-.95}),i.box(.22,5.4,.5,"#e9f2ff",a,v+2.2,n-2.7).box(.34,.3,1.7,h,a,v+4.8,n-2.7).box(.3,1,.32,f,a,v+5.4,n-2.7)}i.box(1.2,1,8.6,We(s.tree),t*12.7,.5,n),i.add(new ze(.42,10,8),"#fff",t*12.7,1.35,n+4.9),e.add(new ze(.5,10,8),"#fff2b8",t*12.7,1.5,n-4.9);let x=Ae(10,20),m=9,p=t*(33+Ae(0,4));i.box(m,x,9,We(s.house),p,x/2,n).box(m+1,.8,10,"#fff6e6",p,x,n),br(e,t,p,n,m,x,s,.25),r%2===(t>0?1:0)?cs(i,3.6,s.dome,p,x+.4,n):uo(i,m+1,2.4,10,s.roof,p,x+.4,n)},avenue(i,e,t,n,r,s){let o=t*21,a=s.house[0];if(r===0&&t<0||r===2&&t>0){for(let c of[-3.4,3.4])i.box(4.6,11,3,a,o,5.5,n+c);i.box(4.6,3.4,9.8,a,o,12.6,n).box(5.4,.7,10.6,s.house[1],o,14.5,n).box(3.6,1.4,6.4,a,o,15.5,n).box(4.8,.5,10,s.house[1],o,10.9,n),i.add(new Q(1.7,1.7,.4,10),s.house[1],o,16.3,n)}else if(r===2){i.box(9,5.4,12,a,o+t,2.7,n).box(9.8,.7,12.8,s.house[1],o+t,5.6,n).box(5,2.2,5,a,o+t,7,n),cs(i,2.9,s.dome,o+t,8,n);for(let c=0;c<6;c++)i.add(new Q(.34,.4,5,8),"#fffaf0",o+t-t*5,2.5,n+(c-2.5)*2);br(e,t,o+t,n,9,5,s,.1)}else for(let[c,l]of[[15,-3],[19,2],[24,-1],[27,4]])Mr.round(i,t*(c+Ae(0,2)),n+l,s);bc(i,Ae(12,16),Ae(6,10),We(s.hill),t*(42+Ae(0,6)),n),i.box(1.1,.9,8,We(s.tree),t*12.6,.45,n)},mountain(i,e,t,n,r,s){for(let[o,a,c]of[[14.5,-3,1.05],[18,2,1.35],[23,-1,1.6],[15.5,4.5,.9]])Mr.pine(i,t*(o+Ae(0,1.5)),n+a,s,c);if(r%2){let o=Ae(24,36),a=o*.62,c=t*(46+Ae(0,8));i.add(new Lt(a,o,6),We(s.hill),c,o/2-.5,n,{ry:Ae(0,1)}),i.add(new Lt(a*.36,o*.36,6),"#fff",c,o*.82-.4,n,{ry:.5})}if(r===1&&t>0||r===3&&t<0){let o=t*20;i.box(6,3.4,6,"#b9794d",o,1.7,n),uo(i,8,3.8,7,s.roof,o,3.2,n),br(e,t,o,n,6,3.4,s,0)}i.add(new Bn(Ae(.6,1.1),0),"#9fb3b5",t*(12.8+Ae(0,1)),.4,n+Ae(-4,4))},beach(i,e,t,n,r,s){if(t>0){if(i.add(new wt(130,ei/4+.02).rotateX(-Math.PI/2),s.sea[r%2],82,.05,n),i.add(new wt(1.5,ei/4+.02).rotateX(-Math.PI/2),"#fff",16.8+r%2*.7,.08,n),r%2){let a=We(s.house);i.add(new Q(.08,.08,2.8,5),"#fff",14,1.4,n),i.add(new Lt(1.8,.9,8),a,14,3,n),i.box(.9,.18,2.2,"#fff",14+.4,.35,n+2)}if(r===1||r===2){let o=Ae(28,48),a=.5;i.box(1.6,.9,4.6,"#fff",o,a,n).box(1.7,.3,4.7,We(s.house),o,a+.4,n).box(.14,6,.14,"#7a5138",o,3.6,n);let c=new Cn;c.moveTo(0,0),c.lineTo(0,5),c.lineTo(2.6,0),c.lineTo(0,0);let l=new Rn(c,{depth:.08,bevelEnabled:!1});i.add(l,"#fff",o+.12,1.4,n);let h=new Rn(c,{depth:.08,bevelEnabled:!1});h.scale(-.6,.8,1),i.add(h,We(s.house),o-.12,1.4,n)}r===3&&bc(i,Ae(8,12),Ae(5,8),We(s.hill),76,n)}else{if(r%2===0){let a=We(s.house);i.box(7,3.8,6.4,a,-19,1.9,n);let c=new Lt(6.4,3.6,4);c.rotateY(Math.PI/4),i.add(c,s.roof,-19,5.5,n),br(e,t,-19,n,6.4,4,s,0)}else Mr.palm(i,-15,n-2,s),Mr.palm(i,-20,n+2,s);bc(i,Ae(12,17),Ae(9,16),We(s.hill),-(42+Ae(0,8)),n)}},fort(i,e,t,n,r,s){let o=s.house[0],a=s.house[1];if((r+(t>0?1:0))%2===0){let f=t*19;i.box(4,7,12.2,o,f,3.5,n);for(let d=0;d<6;d++)i.box(1,1.1,1.1,a,f-t*1.5,7.5,n+(d-2.5)*2);for(let d of[-6]){i.add(new Q(2.6,3,10,10),a,f-t*.6,5,n+d),i.add(new Q(3,3,.8,10),o,f-t*.6,10.2,n+d);for(let u=0;u<4;u++){let g=u*Math.PI/2+.78;i.box(.3,1.8,.3,"#fff3dc",f-t*.6+Math.cos(g)*1.7,11.4,n+d+Math.sin(g)*1.7)}cs(i,2.3,s.dome,f-t*.6,12.2,n+d)}for(let d=0;d<3;d++)e.add(new wt(1.1,2.2).rotateY(-t*Math.PI/2),We(s.win),f-t*2.05,3,n+(d-.6)*3)}else{let f=t*20,d=5;i.box(7,d,7,"#fff0dc",f,d/2,n).box(7.8,.6,7.8,a,f,d,n),cs(i,2.9,s.dome,f,d+.3,n);for(let u of[-1,1])for(let g of[-1,1])i.add(new Q(.4,.45,7.6,8),"#fff0dc",f+u*4.2,3.8,n+g*4.2),cs(i,.62,s.dome,f+u*4.2,7.6,n+g*4.2);e.add(new wt(2.2,3.2).rotateY(-t*Math.PI/2),s.win[0],f-t*3.55,1.6,n),e.add(new wt(2.2,3.2),s.win[0],f,1.6,n+3.55)}let c=Ae(12,18),l=Ae(8,17),h=t*(46+Ae(0,8));i.add(new Q(c*.55,c*.8,l,7),We(s.hill),h,l/2,n).add(new Q(c*.57,c*.57,1.4,7),a,h,l*.86,n)},market(i,e,t,n,r,s,o){let a=t*18.5,c=(r+(t>0?1:0))%2,l="#c98a1b";if(c){let u=Ae(7,8.6),g=Ae(13,24),x=We(s.house);i.box(u,g,u,x,a,g/2,n).box(u+.7,.8,u+.7,s.roof,a,g,n).box(u*.55,2,u*.55,x,a,g+1.2,n),i.add(new Lt(u*.3,3.2,4),s.roof,a,g+3.7,n,{ry:.78});for(let m=5.4;m<g-1;m+=2.3)for(let p=-1;p<2;p++)e.add(new wt(1.5,1.3).rotateY(-t*Math.PI/2),We(s.win),a-t*(u/2+.04),m,n+p*2.2),e.add(new wt(1.5,1.3),We(s.win),a+p*2.2,m,n+u/2+.04);i.box(.5,2.3,u+.5,"#0d1f2a",a-t*(u/2+.2),2.9,n);for(let m=0;m<7;m++){let p=Ae()>.35;e.add(new wt(.5,Ae(.5,1.5)).rotateY(-t*Math.PI/2),p?"#3cf08a":"#ff5a52",a-t*(u/2+.48),2.9+Ae(-.25,.25),n+(m-3)*u/7.6)}}else if(r===(t>0?1:2)&&o!==1){let u=t*16.4,g=1.7,x=(m,p,y,v,_,A,T=0)=>i.box(y,p,m,l,u-t*A,g+_,n+v,{rz:t*T});i.box(8.4,1.5,5.4,"#f3ead6",u,.75,n).box(8.9,.4,5.9,"#8a3f2a",u,1.5,n),x(2.1,2.1,4.4,0,2.5,0),x(2.5,2.3,1.9,0,2.9,1.5);for(let m of[-.75,.75])for(let p of[-1.6,1.8])x(.6,1.7,.7,m,.8,p);x(1.3,1.35,1.5,0,3.1,3,.35),x(.9,.7,.6,0,2.6,3.8);for(let m of[-1,1])i.add(new Lt(.3,1.9,6),"#fff6dd",u-t*3,g+4.5,n+m*1.05,{rx:m*.5}),i.box(.1,.26,.26,"#15151c",u-t*3.8,g+3.35,n+m*.42);x(.22,1.9,.22,0,3,-2.5,-.6)}else{for(let u=0;u<4;u++){let g=Ae(3,5),x=1.4+u*1.7,m=n+4-u*2.7,p=u===1?"#ff5a52":"#22c878";i.box(1.7,g,1.7,p,a+t*.4,x+g/2,m).box(.26,g+3.4,.26,"#fff",a+t*.4,x+g/2,m)}for(let[u,g,x]of[[-3.6,-1.5,3],[-3.4,1.2,5],[-2,3.6,2]])for(let m=0;m<x;m++)i.add(new Q(1,1,.42,14),m%2?"#ffd23f":"#f2b01e",a+t*u,.24+m*.44,n+g)}let h=Ae(20,38),f=Ae(8,10),d=t*(33+Ae(0,5));i.box(f,h,8,We(s.house),d,h/2,n).box(f*.6,3,5,We(s.house),d,h+1.5,n);for(let u=6;u<h-1;u+=4)e.add(new wt(f*.8,.8),We(s.win),d,u,n+4.05)}},th=["#fff0b0","#ffe27a","#d9ccff"],po=["#eaf7ff","#c4e6ff","#fff"],fu={jee:{scene:"city",sky:["#5b34d6","#b05cf0","#ffb3d9"],fog:"#e59be6",ground:["#7a5bd8","#7354d0"],road:"#4a4468",kerb:"#ff4f8b",walk:"#c9b8f7",house:["#8d6bf0","#6f8df5","#b678ee","#ff8fb8","#5fa7f7"],roof:"#4b379e",win:th,tree:["#35c98f","#2bb37d","#5ddba6"]},home:{scene:"city",sky:["#1a90f5","#74c8ff","#e4f7ff"],fog:"#d3effc",ground:["#7ed15c","#74c853"],road:"#50556a",kerb:"#ff4b3e",walk:"#f3ead9",house:["#ff9d5c","#ffd05c","#6fb7ff","#ff8f8f","#9d8cff"],roof:"#fff4e2",win:po,tree:["#36b35a","#2b9f4e","#57c974"]},neet:{scene:"garden",plant:"blossom",sky:["#ff7aa8","#ffb3c9","#fff0e6"],fog:"#ffd9e0",ground:["#a5dc86","#9bd57c"],road:"#5a5068",kerb:"#ff3f7f",walk:"#ffe6ee",house:["#fff"],roof:"#ff6f9f",win:["#c9f2ff","#e6fbff"],tree:["#ff9fc2","#ffb8d2","#ff86b1","#ffd0e0"],hill:["#8fd07a","#a8dd8b","#ffb8cf"],flower:["#ff4f8b","#fff","#ffd23f","#c07bff"]},maths:{scene:"school",sky:["#2f9df0","#8bd3ff","#fff3c4"],fog:"#fbeec2",ground:["#a6d957","#9cd04d"],road:"#565b6e",kerb:"#ff5a36",walk:"#fff0c4",house:["#ffc21f","#ff7d4d","#4fb2ff","#ff9ec0","#63cf86"],roof:"#d8492b",win:po,tree:["#4fb648","#3ea33c","#77cc5a"]},iq:{scene:"blocks",plant:"lolly",sky:["#23b5a5","#8fe0a8","#f4ffd0"],fog:"#e0f7bd",ground:["#b4e86c","#a9df60"],road:"#4d5568",kerb:"#8a3ffc",walk:"#f3ffdc",house:["#ff5a5f","#ffb52e","#3f8cff","#8a5cff","#16bfa6","#ff7ec0"],roof:"#fff",win:po,tree:["#ff7ec0","#ffc93d","#7a5cff","#ff6b4a"]},cat:{scene:"glass",sky:["#0f5fd0","#4fa8ff","#d6f0ff"],fog:"#bfe2ff",ground:["#7fb6d9","#77aed2"],road:"#465067",kerb:"#1f7bff",walk:"#dceaf6",house:["#3f7fc4","#5a9bdc","#2f68a8","#6fb0d8","#4a78b8"],roof:"#e8f4ff",win:["#d3f1ff","#a5dcff","#fff","#8fd0ff"],tree:["#3fb87a","#2fa56a","#63cf94"]},law:{scene:"court",plant:"cypress",sky:["#e8792e","#ffb65c","#ffeec2"],fog:"#ffdfa6",ground:["#d9c06f","#d1b765"],road:"#5b5260",kerb:"#b3261e",walk:"#fbe9c4",house:["#fff0d2","#ecd2a0","#f6dfb4","#e2b878"],roof:"#b8652f",win:["#7a4a2a","#8d5a33","#ffe9a8"],dome:"#4fa39a",tree:["#4c8a4a","#3d7a40","#5f9c52"]},english:{scene:"library",sky:["#1f4e9e","#7d86dc","#ffd9c7"],fog:"#e8cfd9",ground:["#8fc4a4","#86bb9b"],road:"#4d4a63",kerb:"#ff5a5f",walk:"#ffeeda",house:["#e2474f","#2c7fb8","#f2a33a","#2fa183","#7a57c2","#f07f8e"],roof:"#7d2f43",win:th,tree:["#ff9b54","#f4b942","#e9724c"]},llm:{scene:"supreme",plant:"cypress",sky:["#1b1159","#5a3bb8","#f0a7d8"],fog:"#b48ae0",ground:["#4f8f7c","#488674"],road:"#3f3a5c",kerb:"#ffc93c",walk:"#d9cbf5",house:["#e9dcff","#cbb6f2","#b79be8","#dcc8f7"],roof:"#6a3fc0",win:th,dome:"#7b4fe0",tree:["#2f9e7a","#278a6a","#45b48f"]},sports:{scene:"stadium",plant:"lolly",sky:["#1478e0","#5cbcf5","#eafbe0"],fog:"#cdeee0",ground:["#48b649","#3fa942"],road:"#4a4f5c",kerb:"#ff7a1f",walk:"#f2f6ec",house:["#ff7a1f","#ffffff"],roof:"#ff7a1f",win:po,tree:["#ff7a1f","#ffcf33","#ffffff"],board:["#ff7a1f","#1c6fe0","#e6336b","#12a150"],crowd:["#ff7a1f","#1c6fe0","#ffcf33","#ffffff","#e63946","#12a150","#ff9f4a","#4fb3ff"]},science:{scene:"lab",sky:["#1668c7","#4cc9e0","#e2fff2"],fog:"#c8f3ea",ground:["#7fdcb4","#75d3aa"],road:"#46506a",kerb:"#12b5a6",walk:"#eefcf8",house:["#ff5fa2","#28c3e8","#ffb42e","#7b61ff","#3ccf6e"],roof:"#fff",win:["#c9f6ff","#fff","#9fe8ff"],tree:["#25b28a","#1fa07b","#55cfa4"]},upsc:{scene:"avenue",sky:["#1f8fc9","#7fd0dc","#eefbe4"],fog:"#d8f2dc",ground:["#63bf6f","#5ab566"],road:"#4c5563",kerb:"#ff8a1f",walk:"#eee3c8",house:["#f0d3a4","#d9ac74","#f7e4c4"],roof:"#c98d56",win:["#8a5b36","#a46f43"],dome:"#e9efe9",tree:["#2f9e55","#24894a","#49b368"],hill:["#58b877","#6cc588","#4aa96a"]},csat:{scene:"mountain",plant:"pine",sky:["#0f8f96","#6fd3cf","#eafcf2"],fog:"#c9f1ea",ground:["#5fbf9d","#57b594"],road:"#46545f",kerb:"#ff7a2f",walk:"#dff3e8",house:["#b9794d"],roof:"#8a3f2a",win:["#ffe27a","#fff0b0"],tree:["#1f7f6a","#1a705e","#2f957c"],hill:["#5f9aa8","#4f8a9a","#74abb5"],pole:"#5a4637"},geo:{scene:"beach",plant:"palm",sky:["#1583d8","#5cc4f2","#fff1d0"],fog:"#d6f1f5",ground:["#f3dca4","#eed596"],road:"#5a6070",kerb:"#ff6b3d",walk:"#fdf0cf",house:["#ff7d5c","#ffd05c","#4fc3c9","#ff9ec0"],roof:"#b98349",win:po,tree:["#2fa866","#259257","#4fc07a"],hill:["#4fb37a","#64c188","#3f9f6c"],sea:["#25b4d8","#2bbce0"]},hstry:{scene:"fort",plant:"cactus",sky:["#c8452f","#ff9456","#ffe0a8"],fog:"#ffcb96",ground:["#e8a968","#e2a160"],road:"#5e4c55",kerb:"#8f2f1d",walk:"#f8d9a6",house:["#c9603f","#a94a30"],roof:"#7c3323",win:["#5e2418","#ffd98a"],dome:"#fff3dc",tree:["#5d9a55","#4d8a4a"],hill:["#d07a4c","#c06a42","#dd8f5c"]},fmm:{scene:"market",sky:["#0b4a5e","#3fae9c","#ffe39a"],fog:"#d9dfa6",ground:["#4fb08a","#48a681"],road:"#3f4b57",kerb:"#e0a81c",walk:"#f4e8c6",house:["#14586b","#1b6d74","#0f4660","#2a8580"],roof:"#f0b62c",win:["#ffe9a0","#ffd45e","#fff6d6","#9ff0da"],tree:["#2f9e63","#248a55","#59bd7c"]}};window.Road3D=(i,e,t)=>{let n=fu[t.home?"home":t.scene]||fu.jee,r=new is({canvas:i,alpha:!0,antialias:!0,powerPreference:"high-performance"});i.parentElement.style.background=`linear-gradient(${n.sky[0]},${n.sky[1]} 32%,${n.sky[2]} 62%)`;let s=Math.min(devicePixelRatio||1,1.75),o=new Mi;o.fog=new Ps(n.fog,60,185);let a=new rn(50,1,.5,320);o.add(new Zs("#ffffff",n.ground[0],2.1));let c=new Hi("#fff3dc",2.2);c.position.set(-14,26,20),o.add(c);let l=Xi(new sr({vertexColors:!0})),h=Xi(new mn({vertexColors:!0})),f=Xi(new qs({vertexColors:!0,shininess:70,specular:"#777"})),d=[0,1,2].map(N=>j1(N,n)),u=[];for(let N=0;N<hu;N++){let oe=new $t,[_e,Pe]=d[N%3];for(let[Le,lt]of[[_e,l],[Pe,h]]){let ft=new pt(Le,lt);ft.frustumCulled=!1,oe.add(ft)}o.add(oe),u.push(oe)}let g=N=>{let oe=new Ci;for(let Pe of[-1,1])oe.box(.8,8,.8,N?"#fff":n.kerb,Pe*7.6,4,0);if(N)for(let Pe=0;Pe<16;Pe++)for(let Le=0;Le<2;Le++)oe.box(1,1,.7,(Pe+Le)%2?"#fff":"#15151c",-7.5+Pe,7.2+Le,0);else oe.box(16,1.9,.8,"#ffd23f",0,7.6,0);let _e=new pt(oe.geo(),l);return _e.frustumCulled=!1,_e.visible=!1,o.add(_e),_e},x=g(!1),m=g(!0),p=document.createElement("canvas");p.width=p.height=64;{let N=p.getContext("2d"),oe=N.createRadialGradient(32,32,8,32,32,32);oe.addColorStop(0,"#000a"),oe.addColorStop(1,"#0000"),N.fillStyle=oe,N.fillRect(0,0,64,64)}let y=Xi(new mn({map:new wi(p),transparent:!0,depthWrite:!1})),v=new wt(3.6,6).rotateX(-Math.PI/2),_={},A=(N,oe)=>{let _e=N||"classic"+oe%8;return _[_e]??=gc(N,Ql[oe%8])},T=(N,oe)=>Xi(new mn({color:N,transparent:!0,opacity:oe,blending:ar,depthWrite:!1})),P=new Lt(.42,2.6,9,1,!0).rotateX(Math.PI/2).translate(0,0,1.3),L=new $t,w=[],M=[T("#fff",.62),T("#fff",.75),T("#fff",.9)];M[0].blending=M[1].blending=yi;for(let N=0;N<4;N++)[1.25,.85,.42].forEach((oe,_e)=>{let Pe=new pt(P,M[_e]);Pe.q=oe,Pe.n=N,Pe.frustumCulled=!1,L.add(Pe),w.push(Pe)});let I=new $t;I.visible=!1;let O=null,G=new pt(new wt(5,9).rotateX(-Math.PI/2),Xi(new mn({map:(()=>{let N=document.createElement("canvas");N.width=N.height=64;let oe=N.getContext("2d"),_e=oe.createRadialGradient(32,32,2,32,32,32);return _e.addColorStop(0,"#fff"),_e.addColorStop(1,"#000"),oe.fillStyle=_e,oe.fillRect(0,0,64,64),new wi(N)})(),transparent:!0,blending:ar,depthWrite:!1})));G.position.set(0,.06,3.4),G.frustumCulled=!1,I.add(G),L.visible=!1;let K=(()=>{let N=document.createElement("canvas");N.width=16,N.height=64;let oe=N.getContext("2d"),_e=oe.createLinearGradient(0,0,0,64);return _e.addColorStop(0,"#fff"),_e.addColorStop(.25,"#aaa"),_e.addColorStop(1,"#000"),oe.fillStyle=_e,oe.fillRect(0,0,16,64),new wi(N)})(),Y=[-.82,.82].map(N=>{let oe=new pt(new wt(.34,1,1,8).rotateX(-Math.PI/2).translate(0,0,.5),Xi(new mn({map:K,transparent:!0,blending:ar,depthWrite:!1})));return oe.position.set(N,.05,1.2),oe.frustumCulled=!1,I.add(oe),oe}),J=lu(o,Xi(new mn)),he=(N,oe,_e)=>{if(t.calm||N.gone)return;let Pe=N.m.position,Le=N.m.scale.x;J.add(N.st,oe,Pe.x+N.body.position.x*Le,Pe.y+N.body.position.y*Le+(_e?.5:N.b.jet[1]),Pe.z+(_e?0:N.b.jet[0]*Le),_e)},k=new pt(new mt(1,.09,4,36).rotateX(Math.PI/2).scale(1,.2,1),T("#fff",.9));k.frustumCulled=!1,k.visible=!1,o.add(k);let ae=1,ge=N=>{k.position.set(N.m.position.x,.1,N.m.position.z),k.material.color.set(N.st.hit||N.st.fire[1]),ae=0,he(N,12,!0)},Ee=(N,oe=1)=>{t.calm||!N||N.move||(N.move={k:N.st.move,t:0,times:oe,hit:0,out:0})};function Xe(N,oe){let _e=N.move;if(!_e)return;let Pe=fo[_e.k];_e.t+=oe;let Le=_e.t/Pe.d;if(Le>=1){vr(N.body,null),--_e.times>0?(_e.t=0,_e.hit=0):N.move=null;return}vr(N.body,_e.k,Le),_e.out+=oe*(Pe.n||0);let lt=Math.floor(_e.out);lt&&(_e.out-=lt,he(N,lt,Pe.ring)),Pe.hits&&Le>=Pe.hits[_e.hit]&&(_e.hit++,ge(N))}let Ze=0,je=!1,qe=0,ie=0,fe=new Map,Me=!1,He=17.5,Ue=0,rt=!1,vt=0,R=0,ue=0,le=0,re=0,te=!0,ye="home",ce=0,xe=0,ke=!0,Je=0,E=0,b=0,V=[-1.5,1.5,-4.5,4.5],X=1.45,pe=20,j=9,Fe=0,we=0,Oe=0,Ne=0,ve=0,Ce=0,D=0;function z(){let N=i.parentElement,oe=N.clientWidth,_e=N.clientHeight;!oe||!_e||oe===ce&&_e===xe||(ce=oe,xe=_e,r.setPixelRatio(s),r.setSize(oe,_e,!1),a.aspect=oe/_e,a.fov=oe/_e<.75?62:oe/_e<1.3?52:oe/_e<1.9?44:38,F())}function F(){let N=t.side&&ce>900?t.side:0,oe=ce/xe<.8;He=oe?22:17.5,j=oe?11.5:9.2,a.position.set(0,j,He),a.lookAt(0,1.4,-9),Fe=a.rotation.x,t.centre?a.clearViewOffset():ce>900?a.setViewOffset(ce,xe,-ce*.2,xe*(t.home?0:.05),ce,xe):t.home?a.setViewOffset(ce,xe,0,xe*(xe<620?.2:.13),ce,xe):a.clearViewOffset(),a.updateProjectionMatrix()}let ne=new U;function C(){let N=ce<=900&&t.home&&document.getElementById("q"),oe=i.getBoundingClientRect(),_e=N&&N.getBoundingClientRect();return _e&&_e.height&&_e.top<oe.bottom?Math.max(120,_e.top-oe.top-6):xe-6}function W(N){a.position.z=He+N,a.position.y=j+N*.4,a.rotation.x=Fe-N*.0045}function $(){D=C();let N=0;for(;N<44&&(W(N),a.updateMatrixWorld(),ne.set(0,0,Ce+2.6).project(a),!(ne.z<1&&(1-ne.y)/2*xe<=D-4));N+=.5);W(Ne),a.updateMatrixWorld(),ve=N}function me(N){if(!te||document.hidden){re=0,requestAnimationFrame(me);return}if(z(),!ce){requestAnimationFrame(me);return}let oe=re?(N-re)/1e3:.016,_e=Math.min(.05,oe);re=N,++E>30&&s>.8&&(Je=Je*.95+oe*.05,Je>.03&&(s=Math.max(.8,s*.75),ce=0,Je=.016,E=0)),ue=Math.max(0,ue-_e*42),vt+=((t.calm?R*.25:R)+ue-vt)*Math.min(1,_e*2.6);let Pe=vt*_e;le+=Pe,u.forEach((de,ot)=>{let It=hu*ei;de.position.z=((le-ot*ei-52-ei)%It+It)%It-It+ei+52});let Le=Math.sin(le*.0052)+.6*Math.sin(le*.0021+1);if(b+=(Le-b)*_e,mo.value.x=b*.0017,mo.value.y=-.0011+6e-4*Math.sin(le*.0037),x.visible&&(x.position.z+=Pe,x.position.z>20&&(x.visible=!1)),(E%20===1||ke)&&$(),Ne+=(ve-Ne)*(ke?1:Math.min(1,_e*1.8)),we+=(Oe-we)*(ke?1:Math.min(1,_e*1.5)),fe.forEach(de=>{Xe(de,_e);let ot=Math.min(1,_e*3);de.s+=(de.d-de.s)*(ke?1:ot),de.o+=(de.to-de.o)*(ke?1:ot),de.z=(we-de.s)*X+de.o,de.x+=(de.tx-de.x)*(ke?1:ot);let It=de.m;It.position.set(de.x+Math.sin(N*.0011+de.i*2)*.12,(vt>1?Math.abs(Math.sin(N*.02+de.i))*.03:0)+(de.b.y?de.b.y+Math.sin(N*.003+de.i)*.07:0),de.z),It.rotation.y=-b*.05+(de.x-de.tx)*.05,It.rotation.z=(de.tx-de.x)*.03;let cn=1+Math.min(.4,Ne*.03);It.scale.setScalar(cn),ne.set(de.x,(de.b.h+(de.body.userData.up||0))*cn,de.z);let yn=Math.max(0,-ne.z);ne.x+=mo.value.x*yn*yn,ne.y+=mo.value.y*yn*yn,ne.project(a),de.lx=(ne.x+1)/2*ce,de.ly=Math.max(t.home&&ce<=900?158:ye==="race"?ce>900?88:78:26,(1-ne.y)/2*xe);let wn=de.z>a.position.z-4||(1-ne.y)/2*xe>D-2;wn!==de.gone&&(de.gone=wn,de.e.classList.toggle("gone",wn),de.w=0)}),Ze=Math.max(0,Ze-_e),qe+=((Ze>0?1.35:je?.5:0)-qe)*Math.min(1,_e*7),L.visible=qe>.04,L.visible){let de=[...fe.values()].find(ot=>ot.me);if(de){let ot=de.st,[It,cn,yn=1]=de.b.jet,wn=ot.at||[-.55,.55],ti=yn*(ot.big||1);L.parent!==de.body&&(de.body.add(L),de.m.add(I)),O!==ot&&(O=ot,ot.fire.forEach((Ft,wr)=>M[wr].color.set(Ft)),G.material.color.set(ot.fire[1]),Y[0].material.color.set(ot.trail),Y[1].material.color.set(ot.trail2||ot.trail)),w.forEach((Ft,wr)=>{if(Ft.visible=Ft.n<wn.length,!Ft.visible)return;Ft.position.set(wn[Ft.n],cn,It);let wc=t.calm?1:.82+.3*Math.abs(Math.sin(N*.031+wr*1.7))+.12*Math.sin(N*.083+wr);Ft.scale.set(Ft.q*ti*(.7+qe*.45),Ft.q*ti*(.7+qe*.45),Ft.q*qe*wc*1.5)}),I.position.y=-de.b.y,G.material.opacity=Math.min(1,qe*.42);let qi=Math.max(0,qe-.45);if(Y.forEach(Ft=>{Ft.visible=qi>.02,Ft.scale.z=.01+qi*13,Ft.material.opacity=Math.min(.95,qi*1.3)}),Ze>0){ie+=_e*30;let Ft=Math.floor(ie);Ft&&(ie-=Ft,he(de,Ft))}}else L.visible=!1}I.visible=L.visible,J.step(_e,Pe),ae<1&&(ae+=_e*1.8,k.visible=ae<1,k.scale.setScalar(1+ae*4.5),k.material.opacity=.9*(1-ae),k.position.z+=Pe*.1);let lt=[...fe.values()],ft=[],nn=lt.filter(de=>!de.gone).sort((de,ot)=>ot.ly-de.ly||de.lx-ot.lx),jt=lt.filter(de=>de.gone).sort((de,ot)=>ot.d-de.d),Qt=8,Jt=D-4;if(jt.forEach(de=>{de.w=de.w||de.e.offsetWidth,Qt+de.w>ce-8&&(Qt=8,Jt-=28),de.gx=Qt+de.w/2,de.gy=Jt,Qt+=de.w+6}),ce>900&&jt.length){let de=Qt-14,ot=ce*.7;jt.forEach(It=>It.gx+=ot-de/2-8)}jt.forEach(de=>{ft.push({x:de.gx,y:de.gy,w:de.w/2+3}),de.dy=null,de.e.style.transform=`translate(${de.gx.toFixed(1)}px,${de.gy.toFixed(1)}px) translate(-50%,-100%)`,de.e.style.zIndex=300}),nn.forEach(de=>{de.w=de.w||de.e.offsetWidth;let ot=de.w/2+3,It=Math.max(ot,Math.min(ce-ot,de.lx+(de.tx<0?-1:1)*ot*Math.min(.75,Ne*.06))),cn=de.ly;for(let yn=0;yn<4;yn++){let wn=ft.find(ti=>Math.abs(ti.x-It)<ti.w+ot-3&&Math.abs(ti.y-cn)<25);if(!wn)break;cn=wn.y-26}ft.push({x:It,y:cn,w:ot}),de.dy=de.dy==null?cn-de.ly:de.dy+(cn-de.ly-de.dy)*.15,de.e.style.transform=`translate(${It.toFixed(1)}px,${(de.ly+de.dy).toFixed(1)}px) translate(-50%,-100%)`,de.e.style.zIndex=100+Math.round(de.z)}),m.visible&&(m.position.z=rt?m.position.z+Pe:Math.min(-(100-we)*X-6,m.position.z+Pe)),ke=!1,a.position.x=Math.sin(N*4e-4)*.25,W(Ne+ue*.03),r.render(o,a),requestAnimationFrame(me)}let se=()=>[...fe.values()].find(N=>N.me),ee={on(N){te=N},mode(N){ye=N,Me=N==="home"||N==="lobby",ce&&F(),ke=!0,x.visible=m.visible=!1,Ue=0,rt=!1,Ze=0,je=!1,qe=0,J.clear(),fe.forEach(oe=>{oe.move&&(oe.move=null,vr(oe.body,null))}),R=N==="home"?26:0,N==="lobby"&&(vt=0)},speed(N){R=ye==="race"?20+Math.min(3,N)*13:ye==="home"?26+N*12:0},burst(){ue=46;let N=se();N&&he(N,9)},show(N){Ee(se(),N)},turbo(){Ze=3.4,ue=100;let N=se();N&&he(N,16)},hot(N){je=N,N||(Ze=0)},cars(N){let oe=N.find(Le=>Le.me)||[...N].sort((Le,lt)=>lt.d-Le.d)[0];if(!oe)return;let _e=new Set(N.map(Le=>Le.key));fe.forEach((Le,lt)=>{_e.has(lt)||(o.remove(Le.m),Le.e.remove(),fe.delete(lt))});let Pe={};if([...N].sort((Le,lt)=>lt.d-Le.d).forEach(Le=>{let lt=N.indexOf(Le),ft=fe.get(Le.key);if(!ft){let Jt=new $t,de=new pt(v,y);de.renderOrder=1,de.frustumCulled=!1,Jt.add(de);let ot=new $t;Jt.add(ot),o.add(Jt);let It=document.createElement("span");It.innerHTML="<i></i><b></b><em></em>",e.append(It),ft={m:Jt,body:ot,e:It,i:lt,s:Le.d,d:Le.d,o:0,to:0,z:0,x:V[lt%4]},fe.set(Le.key,ft)}let nn=A(Le.car,Le.c);if(ft.b!==nn){ft.b=nn,ft.st=yc(Le.car),ft.body.children.slice().forEach(Jt=>Jt!==L&&ft.body.remove(Jt)),ft.m.children[0].position.y=.04-nn.y;for(let[Jt,de]of[[nn.paint,f],[nn.glow,h]])if(Jt){let ot=new pt(Jt,de);ot.frustumCulled=!1,ft.body.add(ot)}}ye==="race"&&Le.d>ft.d&&(Le.me||he(ft,6),Le.d>=100&&ft.d<100&&Ee(ft,2));let jt=lt%4,Qt=(oe.d-Le.d)*X;Pe[jt]!=null&&(Qt=Math.max(Qt,Pe[jt]+4.6)),Pe[jt]=Qt,ft.to=Qt-(oe.d-Le.d)*X,ft.d=Le.d,ft.me=!!Le.me,ft.tx=V[jt],ft.e.className=(Le.me?"me":"")+(Le.out?" stop":"")+(ft.gone?" gone":""),ft.e.firstChild.textContent=Le.place,ft.e.firstChild.className="m"+Le.place,ft.e.children[1].textContent=Le.n,ft.e.lastChild.textContent=Le.d+" m",ft.w=0}),Oe=oe.d,Ce=0,fe.forEach(Le=>{let lt=(oe.d-Le.d)*X+Le.to;lt>0&&oe.d-Le.d<=pe&&(Ce=Math.max(Ce,lt))}),$(),ye==="race"){let Le=Math.floor(oe.d/25);Le>Ue&&oe.d<100&&(Ue=Le,x.visible=!0,x.position.z=-70),oe.d>=88&&!m.visible&&(m.visible=!0,m.position.z=-150),rt=oe.d>=100,oe.out&&(R=0)}ke=ke||N.every(Le=>!Le.d)}};return F(),requestAnimationFrame(me),ee};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
