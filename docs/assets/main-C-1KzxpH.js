const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./export-scene-B12SDA6Y.js","./index-B1EeiQlr.js","./index-BJrNKZuN.css"])))=>i.map(i=>d[i]);
import{c as S0,N as ur,S as Sn,C as Vt,F as fa,V as pt,R as _0,a as gn,w as Hc,M as Ee,W as Bc,b as Ao,d as cn,L as Hn,H as Jo,U as oo,D as ye,B as eo,e as aa,f as Ls,p as Xh,E as L0,g as Yt,P as fr,A as C0,h as ai,i as to,j as ds,k as Vi,l as Oa,m as Lr,n as Cs,o as Vh,q as Na,r as sa,s as me,O as Zl,t as Cr,u as da,v as qo,x as uo,y as qn,z as ia,G as T0,I as E0,J as ya,K as A0,Q as q0,T as D0,X as P0,Y as z0,Z as R0,_ as I0,$ as O0,a0 as N0,a1 as G0,a2 as K0,a3 as U0,a4 as k0,a5 as F0,a6 as H0,a7 as B0,a8 as W0,a9 as ro,aa as si,ab as es,ac as j0,ad as Da,ae as X0,af as V0,ag as Y0,ah as J0,ai as $l,aj as Z0,ak as $0,al as Q0,am as Ga,an as Ae,ao as td,ap as ed,aq as nd,ar as wn,as as ae,at as rn,au as Yi,av as dr,aw as Go,ax as hs,ay as Ql,az as tu,aA as eu,aB as Do,aC as Ts,aD as od,aE as rd,aF as ad,aG as sd,aH as nu,aI as Mr,aJ as id,aK as cd,aL as _i,aM as ou,aN as Ji,aO as ru,aP as au,aQ as ii,aR as ci,aS as li,aT as ui,aU as je,aV as Wc,aW as jc,aX as Xc,aY as Vc,aZ as Yc,a_ as Jc,a$ as Zc,b0 as $c,b1 as Qc,b2 as tl,b3 as el,b4 as nl,b5 as ol,b6 as rl,b7 as al,b8 as sl,b9 as il,ba as cl,bb as ll,bc as ul,bd as fl,be as dl,bf as hl,bg as pl,bh as ml,bi as vl,bj as gl,bk as xl,bl as Li,bm as Ci,bn as Ti,bo as Ei,bp as Ai,bq as qi,br as Di,bs as ld,bt as Ml,bu as ud,bv as Pa,bw as fd,bx as bl,by as yl,bz as ps,bA as Pi,bB as zi,bC as Zi,bD as su,bE as Es,bF as dd,bG as hd,bH as pd,bI as Iu,bJ as iu,bK as Ou,bL as cu,bM as md,bN as Ka,bO as Yh,bP as wl,bQ as Jn,bR as vd,bS as $i,bT as gd,bU as xd,bV as Md,bW as lu,bX as bd,bY as yd,bZ as wd,b_ as Sd,b$ as uu,c0 as _d,c1 as Jh,c2 as Ld,c3 as Cd,c4 as Td,c5 as Ed,c6 as Ad,c7 as Zh,c8 as $h,c9 as Qh,ca as Xo,cb as tp,cc as ep,cd as jn,ce as Jr,cf as qd,cg as Dd,ch as np,ci as Pd,cj as fu,ck as op,cl as zd,cm as rp,cn as ap,co as ms,cp as sp,cq as Sl,cr as jo,cs as ip,ct as Po,cu as Qi,cv as It,cw as du,cx as Ge,cy as Rd,cz as tc,cA as Id,cB as cp,cC as ca,cD as Od,cE as ao,cF as ec,cG as hu,cH as lp,cI as up,cJ as fp,cK as Nd,cL as dp,cM as hp,cN as pp,cO as mp,cP as vp,cQ as Zr,cR as gp,cS as Xt,cT as xo,cU as Me,cV as Ha,cW as As,cX as Gd,cY as pu,cZ as Kd,c_ as xp,c$ as Mp,d0 as bp,d1 as yp,d2 as Eo,d3 as Ud,d4 as mu,d5 as wp,d6 as qs,d7 as zo,d8 as wr,d9 as Sp,da as Tr,db as vs,dc as _l,dd as _p,de as Lp,df as Vr,dg as kd,dh as Vo,di as Cp,dj as vu,dk as Tp,dl as Zo,dm as Ep,dn as Ap,dp as qp,dq as Dp,dr as Nu,ds as Pp,dt as zp,du as Rp,dv as Ll,dw as Gu,dx as Ip,dy as Ku,dz as Op}from"./index-B1EeiQlr.js";function Fd(){let t=null,n=!1,e=null,o=null;function r(s,i){e(s,i),o=t.requestAnimationFrame(r)}return{start:function(){n!==!0&&e!==null&&(o=t.requestAnimationFrame(r),n=!0)},stop:function(){t.cancelAnimationFrame(o),n=!1},setAnimationLoop:function(s){e=s},setContext:function(s){t=s}}}function Np(t){const n=new WeakMap;function e(a,c){const u=a.array,l=a.usage,d=u.byteLength,f=t.createBuffer();t.bindBuffer(c,f),t.bufferData(c,u,l),a.onUploadCallback();let m;if(u instanceof Float32Array)m=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=t.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?m=t.HALF_FLOAT:m=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=t.SHORT;else if(u instanceof Uint32Array)m=t.UNSIGNED_INT;else if(u instanceof Int32Array)m=t.INT;else if(u instanceof Int8Array)m=t.BYTE;else if(u instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:d}}function o(a,c,u){const l=c.array,d=c.updateRanges;if(t.bindBuffer(u,a),d.length===0)t.bufferSubData(u,0,l);else{d.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<d.length;m++){const g=d[f],v=d[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,d[f]=v)}d.length=f+1;for(let m=0,g=d.length;m<g;m++){const v=d[m];t.bufferSubData(u,v.start*l.BYTES_PER_ELEMENT,l,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),n.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=n.get(a);c&&(t.deleteBuffer(c.buffer),n.delete(a))}function i(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const l=n.get(a);(!l||l.version<a.version)&&n.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=n.get(a);if(u===void 0)n.set(a,e(a,c));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(u.buffer,a,c),u.version=a.version}}return{get:r,remove:s,update:i}}var Gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kp=`#ifdef USE_ALPHAHASH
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
#endif`,Up=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bp=`#ifdef USE_AOMAP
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
#endif`,Wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jp=`#ifdef USE_BATCHING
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
#endif`,Xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zp=`#ifdef USE_IRIDESCENCE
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
#endif`,$p=`#ifdef USE_BUMPMAP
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,r1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,a1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,s1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,i1=`#define PI 3.141592653589793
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
} // validated`,c1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,l1=`vec3 transformedNormal = objectNormal;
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
#endif`,u1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,f1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,p1="gl_FragColor = linearToOutputTexel( gl_FragColor );",m1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v1=`#ifdef USE_ENVMAP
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
#endif`,g1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,x1=`#ifdef USE_ENVMAP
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
#endif`,M1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b1=`#ifdef USE_ENVMAP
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
#endif`,y1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L1=`#ifdef USE_GRADIENTMAP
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
}`,C1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A1=`uniform bool receiveShadow;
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
#endif`,q1=`#ifdef USE_ENVMAP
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
#endif`,D1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I1=`PhysicalMaterial material;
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
#endif`,O1=`struct PhysicalMaterial {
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
}`,N1=`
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
#endif`,G1=`#if defined( RE_IndirectDiffuse )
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
#endif`,K1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,k1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,j1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X1=`#if defined( USE_POINTS_UV )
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
#endif`,V1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q1=`#ifdef USE_MORPHTARGETS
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
#endif`,tm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sm=`#ifdef USE_NORMALMAP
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
#endif`,im=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wm=`float getShadowMask() {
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
}`,Sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,Lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gm=`uniform sampler2D t2D;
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Um=`#ifdef ENVMAP_TYPE_CUBE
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`#include <common>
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
}`,Bm=`#if DEPTH_PACKING == 3200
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
}`,Wm=`#define DISTANCE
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
}`,jm=`#define DISTANCE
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`uniform float scale;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Zm=`#include <common>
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
}`,$m=`uniform vec3 diffuse;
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
}`,Qm=`#define LAMBERT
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
}`,t2=`#define LAMBERT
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
}`,e2=`#define MATCAP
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
}`,n2=`#define MATCAP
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
}`,o2=`#define NORMAL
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
}`,r2=`#define NORMAL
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
}`,a2=`#define PHONG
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
}`,s2=`#define PHONG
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
}`,i2=`#define STANDARD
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
}`,c2=`#define STANDARD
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
}`,l2=`#define TOON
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
}`,u2=`#define TOON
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
}`,f2=`uniform float size;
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
}`,d2=`uniform vec3 diffuse;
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
}`,h2=`#include <common>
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
}`,p2=`uniform vec3 color;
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
}`,m2=`uniform float rotation;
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
}`,v2=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:Gp,alphahash_pars_fragment:Kp,alphamap_fragment:Up,alphamap_pars_fragment:kp,alphatest_fragment:Fp,alphatest_pars_fragment:Hp,aomap_fragment:Bp,aomap_pars_fragment:Wp,batching_pars_vertex:jp,batching_vertex:Xp,begin_vertex:Vp,beginnormal_vertex:Yp,bsdfs:Jp,iridescence_fragment:Zp,bumpmap_pars_fragment:$p,clipping_planes_fragment:Qp,clipping_planes_pars_fragment:t1,clipping_planes_pars_vertex:e1,clipping_planes_vertex:n1,color_fragment:o1,color_pars_fragment:r1,color_pars_vertex:a1,color_vertex:s1,common:i1,cube_uv_reflection_fragment:c1,defaultnormal_vertex:l1,displacementmap_pars_vertex:u1,displacementmap_vertex:f1,emissivemap_fragment:d1,emissivemap_pars_fragment:h1,colorspace_fragment:p1,colorspace_pars_fragment:m1,envmap_fragment:v1,envmap_common_pars_fragment:g1,envmap_pars_fragment:x1,envmap_pars_vertex:M1,envmap_physical_pars_fragment:q1,envmap_vertex:b1,fog_vertex:y1,fog_pars_vertex:w1,fog_fragment:S1,fog_pars_fragment:_1,gradientmap_pars_fragment:L1,lightmap_pars_fragment:C1,lights_lambert_fragment:T1,lights_lambert_pars_fragment:E1,lights_pars_begin:A1,lights_toon_fragment:D1,lights_toon_pars_fragment:P1,lights_phong_fragment:z1,lights_phong_pars_fragment:R1,lights_physical_fragment:I1,lights_physical_pars_fragment:O1,lights_fragment_begin:N1,lights_fragment_maps:G1,lights_fragment_end:K1,logdepthbuf_fragment:U1,logdepthbuf_pars_fragment:k1,logdepthbuf_pars_vertex:F1,logdepthbuf_vertex:H1,map_fragment:B1,map_pars_fragment:W1,map_particle_fragment:j1,map_particle_pars_fragment:X1,metalnessmap_fragment:V1,metalnessmap_pars_fragment:Y1,morphinstance_vertex:J1,morphcolor_vertex:Z1,morphnormal_vertex:$1,morphtarget_pars_vertex:Q1,morphtarget_vertex:tm,normal_fragment_begin:em,normal_fragment_maps:nm,normal_pars_fragment:om,normal_pars_vertex:rm,normal_vertex:am,normalmap_pars_fragment:sm,clearcoat_normal_fragment_begin:im,clearcoat_normal_fragment_maps:cm,clearcoat_pars_fragment:lm,iridescence_pars_fragment:um,opaque_fragment:fm,packing:dm,premultiplied_alpha_fragment:hm,project_vertex:pm,dithering_fragment:mm,dithering_pars_fragment:vm,roughnessmap_fragment:gm,roughnessmap_pars_fragment:xm,shadowmap_pars_fragment:Mm,shadowmap_pars_vertex:bm,shadowmap_vertex:ym,shadowmask_pars_fragment:wm,skinbase_vertex:Sm,skinning_pars_vertex:_m,skinning_vertex:Lm,skinnormal_vertex:Cm,specularmap_fragment:Tm,specularmap_pars_fragment:Em,tonemapping_fragment:Am,tonemapping_pars_fragment:qm,transmission_fragment:Dm,transmission_pars_fragment:Pm,uv_pars_fragment:zm,uv_pars_vertex:Rm,uv_vertex:Im,worldpos_vertex:Om,background_vert:Nm,background_frag:Gm,backgroundCube_vert:Km,backgroundCube_frag:Um,cube_vert:km,cube_frag:Fm,depth_vert:Hm,depth_frag:Bm,distanceRGBA_vert:Wm,distanceRGBA_frag:jm,equirect_vert:Xm,equirect_frag:Vm,linedashed_vert:Ym,linedashed_frag:Jm,meshbasic_vert:Zm,meshbasic_frag:$m,meshlambert_vert:Qm,meshlambert_frag:t2,meshmatcap_vert:e2,meshmatcap_frag:n2,meshnormal_vert:o2,meshnormal_frag:r2,meshphong_vert:a2,meshphong_frag:s2,meshphysical_vert:i2,meshphysical_frag:c2,meshtoon_vert:l2,meshtoon_frag:u2,points_vert:f2,points_frag:d2,shadow_vert:h2,shadow_frag:p2,sprite_vert:m2,sprite_frag:v2},Ht={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ae}},envmap:{envMap:{value:null},envMapRotation:{value:new Ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ae},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0},uvTransform:{value:new Ae}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}}},So={basic:{uniforms:Jn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:Jn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Vt(0)}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:Jn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:Jn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:Jn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Vt(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:Jn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:Jn([Ht.points,Ht.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:Jn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:Jn([Ht.common,Ht.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:Jn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:Jn([Ht.sprite,Ht.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new Ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ae}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distanceRGBA:{uniforms:Jn([Ht.common,Ht.displacementmap,{referencePosition:{value:new pt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distanceRGBA_vert,fragmentShader:be.distanceRGBA_frag},shadow:{uniforms:Jn([Ht.lights,Ht.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};So.physical={uniforms:Jn([So.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ae},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ae},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ae},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ae},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ae},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ae}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};const zs={r:0,b:0,g:0},Pr=new iu,g2=new Ee;function x2(t,n,e,o,r,s,i){const a=new Vt(0);let c=s===!0?0:1,u,l,d=null,f=0,m=null;function g(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:n).get(M)),M}function v(b){let M=!1;const y=g(b);y===null?h(a,c):y&&y.isColor&&(h(y,1),M=!0);const w=t.xr.getEnvironmentBlendMode();w==="additive"?o.buffers.color.setClear(0,0,0,1,i):w==="alpha-blend"&&o.buffers.color.setClear(0,0,0,0,i),(t.autoClear||M)&&(o.buffers.depth.setTest(!0),o.buffers.depth.setMask(!0),o.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function p(b,M){const y=g(M);y&&(y.isCubeTexture||y.mapping===Ts)?(l===void 0&&(l=new me(new da(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:Iu(So.backgroundCube.uniforms),vertexShader:So.backgroundCube.vertexShader,fragmentShader:So.backgroundCube.fragmentShader,side:eo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,S,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),Pr.copy(M.backgroundRotation),Pr.x*=-1,Pr.y*=-1,Pr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Pr.y*=-1,Pr.z*=-1),l.material.uniforms.envMap.value=y,l.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(g2.makeRotationFromEuler(Pr)),l.material.toneMapped=cn.getTransfer(y.colorSpace)!==je,(d!==y||f!==y.version||m!==t.toneMapping)&&(l.material.needsUpdate=!0,d=y,f=y.version,m=t.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(u===void 0&&(u=new me(new Do(2,2),new wn({name:"BackgroundMaterial",uniforms:Iu(So.background.uniforms),vertexShader:So.background.vertexShader,fragmentShader:So.background.fragmentShader,side:aa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=y,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.toneMapped=cn.getTransfer(y.colorSpace)!==je,y.matrixAutoUpdate===!0&&y.updateMatrix(),u.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||f!==y.version||m!==t.toneMapping)&&(u.material.needsUpdate=!0,d=y,f=y.version,m=t.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null))}function h(b,M){b.getRGB(zs,pd(t)),o.buffers.color.setClear(zs.r,zs.g,zs.b,M,i)}function x(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),c=M,h(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,h(a,c)},render:v,addToRenderList:p,dispose:x}}function M2(t,n){const e=t.getParameter(t.MAX_VERTEX_ATTRIBS),o={},r=f(null);let s=r,i=!1;function a(C,E,P,A,T){let q=!1;const D=d(A,P,E);s!==D&&(s=D,u(s.object)),q=m(C,A,P,T),q&&g(C,A,P,T),T!==null&&n.update(T,t.ELEMENT_ARRAY_BUFFER),(q||i)&&(i=!1,M(C,E,P,A),T!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(T).buffer))}function c(){return t.createVertexArray()}function u(C){return t.bindVertexArray(C)}function l(C){return t.deleteVertexArray(C)}function d(C,E,P){const A=P.wireframe===!0;let T=o[C.id];T===void 0&&(T={},o[C.id]=T);let q=T[E.id];q===void 0&&(q={},T[E.id]=q);let D=q[A];return D===void 0&&(D=f(c()),q[A]=D),D}function f(C){const E=[],P=[],A=[];for(let T=0;T<e;T++)E[T]=0,P[T]=0,A[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:P,attributeDivisors:A,object:C,attributes:{},index:null}}function m(C,E,P,A){const T=s.attributes,q=E.attributes;let D=0;const R=P.getAttributes();for(const z in R)if(R[z].location>=0){const k=T[z];let O=q[z];if(O===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(O=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(O=C.instanceColor)),k===void 0||k.attribute!==O||O&&k.data!==O.data)return!0;D++}return s.attributesNum!==D||s.index!==A}function g(C,E,P,A){const T={},q=E.attributes;let D=0;const R=P.getAttributes();for(const z in R)if(R[z].location>=0){let k=q[z];k===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(k=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(k=C.instanceColor));const O={};O.attribute=k,k&&k.data&&(O.data=k.data),T[z]=O,D++}s.attributes=T,s.attributesNum=D,s.index=A}function v(){const C=s.newAttributes;for(let E=0,P=C.length;E<P;E++)C[E]=0}function p(C){h(C,0)}function h(C,E){const P=s.newAttributes,A=s.enabledAttributes,T=s.attributeDivisors;P[C]=1,A[C]===0&&(t.enableVertexAttribArray(C),A[C]=1),T[C]!==E&&(t.vertexAttribDivisor(C,E),T[C]=E)}function x(){const C=s.newAttributes,E=s.enabledAttributes;for(let P=0,A=E.length;P<A;P++)E[P]!==C[P]&&(t.disableVertexAttribArray(P),E[P]=0)}function b(C,E,P,A,T,q,D){D===!0?t.vertexAttribIPointer(C,E,P,T,q):t.vertexAttribPointer(C,E,P,A,T,q)}function M(C,E,P,A){v();const T=A.attributes,q=P.getAttributes(),D=E.defaultAttributeValues;for(const R in q){const z=q[R];if(z.location>=0){let N=T[R];if(N===void 0&&(R==="instanceMatrix"&&C.instanceMatrix&&(N=C.instanceMatrix),R==="instanceColor"&&C.instanceColor&&(N=C.instanceColor)),N!==void 0){const k=N.normalized,O=N.itemSize,K=n.get(N);if(K===void 0)continue;const G=K.buffer,B=K.type,Y=K.bytesPerElement,W=B===t.INT||B===t.UNSIGNED_INT||N.gpuType===nu;if(N.isInterleavedBufferAttribute){const j=N.data,J=j.stride,$=N.offset;if(j.isInstancedInterleavedBuffer){for(let F=0;F<z.locationSize;F++)h(z.location+F,j.meshPerAttribute);C.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let F=0;F<z.locationSize;F++)p(z.location+F);t.bindBuffer(t.ARRAY_BUFFER,G);for(let F=0;F<z.locationSize;F++)b(z.location+F,O/z.locationSize,B,k,J*Y,($+O/z.locationSize*F)*Y,W)}else{if(N.isInstancedBufferAttribute){for(let j=0;j<z.locationSize;j++)h(z.location+j,N.meshPerAttribute);C.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let j=0;j<z.locationSize;j++)p(z.location+j);t.bindBuffer(t.ARRAY_BUFFER,G);for(let j=0;j<z.locationSize;j++)b(z.location+j,O/z.locationSize,B,k,O*Y,O/z.locationSize*j*Y,W)}}else if(D!==void 0){const k=D[R];if(k!==void 0)switch(k.length){case 2:t.vertexAttrib2fv(z.location,k);break;case 3:t.vertexAttrib3fv(z.location,k);break;case 4:t.vertexAttrib4fv(z.location,k);break;default:t.vertexAttrib1fv(z.location,k)}}}}x()}function y(){_();for(const C in o){const E=o[C];for(const P in E){const A=E[P];for(const T in A)l(A[T].object),delete A[T];delete E[P]}delete o[C]}}function w(C){if(o[C.id]===void 0)return;const E=o[C.id];for(const P in E){const A=E[P];for(const T in A)l(A[T].object),delete A[T];delete E[P]}delete o[C.id]}function S(C){for(const E in o){const P=o[E];if(P[C.id]===void 0)continue;const A=P[C.id];for(const T in A)l(A[T].object),delete A[T];delete P[C.id]}}function _(){L(),i=!0,s!==r&&(s=r,u(s.object))}function L(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:_,resetDefaultState:L,dispose:y,releaseStatesOfGeometry:w,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function b2(t,n,e){let o;function r(u){o=u}function s(u,l){t.drawArrays(o,u,l),e.update(l,o,1)}function i(u,l,d){d!==0&&(t.drawArraysInstanced(o,u,l,d),e.update(l,o,d))}function a(u,l,d){if(d===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(o,u,0,l,0,d);let m=0;for(let g=0;g<d;g++)m+=l[g];e.update(m,o,1)}function c(u,l,d,f){if(d===0)return;const m=n.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<u.length;g++)i(u[g],l[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(o,u,0,l,0,f,0,d);let g=0;for(let v=0;v<d;v++)g+=l[v]*f[v];e.update(g,o,1)}}this.setMode=r,this.render=s,this.renderInstances=i,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function y2(t,n,e,o){let r;function s(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){const S=n.get("EXT_texture_filter_anisotropic");r=t.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function i(S){return!(S!==to&&o.convert(S)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){const _=S===Jo&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(S!==oo&&o.convert(S)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Mr&&!_)}function c(S){if(S==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp";const l=c(u);l!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",l,"instead."),u=l);const d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),h=t.getParameter(t.MAX_VERTEX_ATTRIBS),x=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),b=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),y=g>0,w=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:i,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:y,maxSamples:w}}function w2(t){const n=this;let e=null,o=0,r=!1,s=!1;const i=new Ga,a=new Ae,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const m=d.length!==0||f||o!==0||r;return r=f,o=d.length,m},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){e=l(d,f,0)},this.setState=function(d,f,m){const g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,h=t.get(d);if(!r||g===null||g.length===0||s&&!p)s?l(null):u();else{const x=s?0:o,b=x*4;let M=h.clippingState||null;c.value=M,M=l(g,f,b,m);for(let y=0;y!==b;++y)M[y]=e[y];h.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function u(){c.value!==e&&(c.value=e,c.needsUpdate=o>0),n.numPlanes=o,n.numIntersection=0}function l(d,f,m,g){const v=d!==null?d.length:0;let p=null;if(v!==0){if(p=c.value,g!==!0||p===null){const h=m+v*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<h)&&(p=new Float32Array(h));for(let b=0,M=m;b!==v;++b,M+=4)i.copy(d[b]).applyMatrix4(x,a),i.normal.toArray(p,M),p[M+3]=i.constant}c.value=p,c.needsUpdate=!0}return n.numPlanes=v,n.numIntersection=0,p}}function S2(t){let n=new WeakMap;function e(i,a){return a===Pi?i.mapping=Na:a===zi&&(i.mapping=sa),i}function o(i){if(i&&i.isTexture){const a=i.mapping;if(a===Pi||a===zi)if(n.has(i)){const c=n.get(i).texture;return e(c,i.mapping)}else{const c=i.image;if(c&&c.height>0){const u=new Zi(c.height);return u.fromEquirectangularTexture(t,i),n.set(i,u),i.addEventListener("dispose",r),e(u.texture,i.mapping)}else return null}}return i}function r(i){const a=i.target;a.removeEventListener("dispose",r);const c=n.get(a);c!==void 0&&(n.delete(a),c.dispose())}function s(){n=new WeakMap}return{get:o,dispose:s}}const La=4,Uu=[.125,.215,.35,.446,.526,.582],Br=20,ic=new Zl,ku=new Vt;let cc=null,lc=0,uc=0,fc=!1;const Ur=(1+Math.sqrt(5))/2,va=1/Ur,Fu=[new pt(-Ur,va,0),new pt(Ur,va,0),new pt(-va,0,Ur),new pt(va,0,Ur),new pt(0,Ur,-va),new pt(0,Ur,va),new pt(-1,1,-1),new pt(1,1,-1),new pt(-1,1,1),new pt(1,1,1)],_2=new pt;class Ri{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,e=0,o=.1,r=100,s={}){const{size:i=256,position:a=_2}=s;cc=this._renderer.getRenderTarget(),lc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(i);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(n,o,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(n,e=null){return this._fromTexture(n,e)}fromCubemap(n,e=null){return this._fromTexture(n,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(cc,lc,uc),this._renderer.xr.enabled=fc,n.scissorTest=!1,Rs(n,0,0,n.width,n.height)}_fromTexture(n,e){n.mapping===Na||n.mapping===sa?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),cc=this._renderer.getRenderTarget(),lc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const o=e||this._allocateTargets();return this._textureToCubeUV(n,o),this._applyPMREM(o),this._cleanup(o),o}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,o={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:Jo,format:to,colorSpace:Ls,depthBuffer:!1},r=Hu(n,e,o);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hu(n,e,o);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=L2(s)),this._blurMaterial=C2(s,n,e)}return r}_compileMaterial(n){const e=new me(this._lodPlanes[0],n);this._renderer.compile(e,ic)}_sceneToCubeUV(n,e,o,r,s){const c=new fr(90,1,e,o),u=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,m=d.toneMapping;d.getClearColor(ku),d.toneMapping=ur,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));const v=new Cr({name:"PMREM.Background",side:eo,depthWrite:!1,depthTest:!1}),p=new me(new da,v);let h=!1;const x=n.background;x?x.isColor&&(v.color.copy(x),n.background=null,h=!0):(v.color.copy(ku),h=!0);for(let b=0;b<6;b++){const M=b%3;M===0?(c.up.set(0,u[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+l[b],s.y,s.z)):M===1?(c.up.set(0,0,u[b]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+l[b],s.z)):(c.up.set(0,u[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+l[b]));const y=this._cubeSize;Rs(r,M*y,b>2?y:0,y,y),d.setRenderTarget(r),h&&d.render(p,c),d.render(n,c)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=m,d.autoClear=f,n.background=x}_textureToCubeUV(n,e){const o=this._renderer,r=n.mapping===Na||n.mapping===sa;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bu());const s=r?this._cubemapMaterial:this._equirectMaterial,i=new me(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=n;const c=this._cubeSize;Rs(e,0,0,3*c,2*c),o.setRenderTarget(e),o.render(i,ic)}_applyPMREM(n){const e=this._renderer,o=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const i=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Fu[(r-s-1)%Fu.length];this._blur(n,s-1,s,i,a)}e.autoClear=o}_blur(n,e,o,r,s){const i=this._pingPongRenderTarget;this._halfBlur(n,i,e,o,r,"latitudinal",s),this._halfBlur(i,n,o,o,r,"longitudinal",s)}_halfBlur(n,e,o,r,s,i,a){const c=this._renderer,u=this._blurMaterial;i!=="latitudinal"&&i!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,d=new me(this._lodPlanes[r],u),f=u.uniforms,m=this._sizeLods[o]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Br-1),v=s/g,p=isFinite(s)?1+Math.floor(l*v):Br;p>Br&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Br}`);const h=[];let x=0;for(let S=0;S<Br;++S){const _=S/v,L=Math.exp(-_*_/2);h.push(L),S===0?x+=L:S<p&&(x+=2*L)}for(let S=0;S<h.length;S++)h[S]=h[S]/x;f.envMap.value=n.texture,f.samples.value=p,f.weights.value=h,f.latitudinal.value=i==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-o;const M=this._sizeLods[r],y=3*M*(r>b-La?r-b+La:0),w=4*(this._cubeSize-M);Rs(e,y,w,3*M,2*M),c.setRenderTarget(e),c.render(d,ic)}}function L2(t){const n=[],e=[],o=[];let r=t;const s=t-La+1+Uu.length;for(let i=0;i<s;i++){const a=Math.pow(2,r);e.push(a);let c=1/a;i>t-La?c=Uu[i-t+La-1]:i===0&&(c=0),o.push(c);const u=1/(a-2),l=-u,d=1+u,f=[l,l,d,l,d,d,l,l,d,d,l,d],m=6,g=6,v=3,p=2,h=1,x=new Float32Array(v*g*m),b=new Float32Array(p*g*m),M=new Float32Array(h*g*m);for(let w=0;w<m;w++){const S=w%3*2/3-1,_=w>2?0:-1,L=[S,_,0,S+2/3,_,0,S+2/3,_+1,0,S,_,0,S+2/3,_+1,0,S,_+1,0];x.set(L,v*g*w),b.set(f,p*g*w);const C=[w,w,w,w,w,w];M.set(C,h*g*w)}const y=new ae;y.setAttribute("position",new rn(x,v)),y.setAttribute("uv",new rn(b,p)),y.setAttribute("faceIndex",new rn(M,h)),n.push(y),r>La&&r--}return{lodPlanes:n,sizeLods:e,sigmas:o}}function Hu(t,n,e){const o=new Ao(t,n,e);return o.texture.mapping=Ts,o.texture.name="PMREM.cubeUv",o.scissorTest=!0,o}function Rs(t,n,e,o,r){t.viewport.set(n,e,o,r),t.scissor.set(n,e,o,r)}function C2(t,n,e){const o=new Float32Array(Br),r=new pt(0,1,0);return new wn({name:"SphericalGaussianBlur",defines:{n:Br,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:o},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:gu(),fragmentShader:`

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
		`,blending:dr,depthTest:!1,depthWrite:!1})}function Bu(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gu(),fragmentShader:`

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
		`,blending:dr,depthTest:!1,depthWrite:!1})}function Wu(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:dr,depthTest:!1,depthWrite:!1})}function gu(){return`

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
	`}function T2(t){let n=new WeakMap,e=null;function o(a){if(a&&a.isTexture){const c=a.mapping,u=c===Pi||c===zi,l=c===Na||c===sa;if(u||l){let d=n.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ri(t)),d=u?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,n.set(a,d),d.texture;if(d!==void 0)return d.texture;{const m=a.image;return u&&m&&m.height>0||l&&m&&r(m)?(e===null&&(e=new Ri(t)),d=u?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,n.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let c=0;const u=6;for(let l=0;l<u;l++)a[l]!==void 0&&c++;return c===u}function s(a){const c=a.target;c.removeEventListener("dispose",s);const u=n.get(c);u!==void 0&&(n.delete(c),u.dispose())}function i(){n=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:o,dispose:i}}function E2(t){const n={};function e(o){if(n[o]!==void 0)return n[o];let r;switch(o){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(o)}return n[o]=r,r}return{has:function(o){return e(o)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(o){const r=e(o);return r===null&&Hc("THREE.WebGLRenderer: "+o+" extension not supported."),r}}}function A2(t,n,e,o){const r={},s=new WeakMap;function i(d){const f=d.target;f.index!==null&&n.remove(f.index);for(const g in f.attributes)n.remove(f.attributes[g]);f.removeEventListener("dispose",i),delete r[f.id];const m=s.get(f);m&&(n.remove(m),s.delete(f)),o.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return r[f.id]===!0||(f.addEventListener("dispose",i),r[f.id]=!0,e.memory.geometries++),f}function c(d){const f=d.attributes;for(const m in f)n.update(f[m],t.ARRAY_BUFFER)}function u(d){const f=[],m=d.index,g=d.attributes.position;let v=0;if(m!==null){const x=m.array;v=m.version;for(let b=0,M=x.length;b<M;b+=3){const y=x[b+0],w=x[b+1],S=x[b+2];f.push(y,w,w,S,S,y)}}else if(g!==void 0){const x=g.array;v=g.version;for(let b=0,M=x.length/3-1;b<M;b+=3){const y=b+0,w=b+1,S=b+2;f.push(y,w,w,S,S,y)}}else return;const p=new(Yh(f)?md:Ka)(f,1);p.version=v;const h=s.get(d);h&&n.remove(h),s.set(d,p)}function l(d){const f=s.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&u(d)}else u(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:l}}function q2(t,n,e){let o;function r(f){o=f}let s,i;function a(f){s=f.type,i=f.bytesPerElement}function c(f,m){t.drawElements(o,m,s,f*i),e.update(m,o,1)}function u(f,m,g){g!==0&&(t.drawElementsInstanced(o,m,s,f*i,g),e.update(m,o,g))}function l(f,m,g){if(g===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(o,m,0,s,f,0,g);let p=0;for(let h=0;h<g;h++)p+=m[h];e.update(p,o,1)}function d(f,m,g,v){if(g===0)return;const p=n.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<f.length;h++)u(f[h]/i,m[h],v[h]);else{p.multiDrawElementsInstancedWEBGL(o,m,0,s,f,0,v,0,g);let h=0;for(let x=0;x<g;x++)h+=m[x]*v[x];e.update(h,o,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=u,this.renderMultiDraw=l,this.renderMultiDrawInstances=d}function D2(t){const n={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function o(s,i,a){switch(e.calls++,i){case t.TRIANGLES:e.triangles+=a*(s/3);break;case t.LINES:e.lines+=a*(s/2);break;case t.LINE_STRIP:e.lines+=a*(s-1);break;case t.LINE_LOOP:e.lines+=a*s;break;case t.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:n,render:e,programs:null,autoReset:!0,reset:r,update:o}}function P2(t,n,e){const o=new WeakMap,r=new gn;function s(i,a,c){const u=i.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=l!==void 0?l.length:0;let f=o.get(a);if(f===void 0||f.count!==d){let L=function(){S.dispose(),o.delete(a),a.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let b=0;m===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let M=a.attributes.position.count*b,y=1;M>n.maxTextureSize&&(y=Math.ceil(M/n.maxTextureSize),M=n.maxTextureSize);const w=new Float32Array(M*y*4*d),S=new su(w,M,y,d);S.type=Mr,S.needsUpdate=!0;const _=b*4;for(let C=0;C<d;C++){const E=p[C],P=h[C],A=x[C],T=M*y*4*C;for(let q=0;q<E.count;q++){const D=q*_;m===!0&&(r.fromBufferAttribute(E,q),w[T+D+0]=r.x,w[T+D+1]=r.y,w[T+D+2]=r.z,w[T+D+3]=0),g===!0&&(r.fromBufferAttribute(P,q),w[T+D+4]=r.x,w[T+D+5]=r.y,w[T+D+6]=r.z,w[T+D+7]=0),v===!0&&(r.fromBufferAttribute(A,q),w[T+D+8]=r.x,w[T+D+9]=r.y,w[T+D+10]=r.z,w[T+D+11]=A.itemSize===4?r.w:1)}}f={count:d,texture:S,size:new Yt(M,y)},o.set(a,f),a.addEventListener("dispose",L)}if(i.isInstancedMesh===!0&&i.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",i.morphTexture,e);else{let m=0;for(let v=0;v<u.length;v++)m+=u[v];const g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(t,"morphTargetBaseInfluence",g),c.getUniforms().setValue(t,"morphTargetInfluences",u)}c.getUniforms().setValue(t,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:s}}function z2(t,n,e,o){let r=new WeakMap;function s(c){const u=o.render.frame,l=c.geometry,d=n.get(c,l);if(r.get(d)!==u&&(n.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==u&&(e.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,t.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function i(){r=new WeakMap}function a(c){const u=c.target;u.removeEventListener("dispose",a),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:s,dispose:i}}const Hd=new _d,ju=new Cs(1,1),Bd=new su,Wd=new uu,jd=new Sd,Xu=[],Vu=[],Yu=new Float32Array(16),Ju=new Float32Array(9),Zu=new Float32Array(4);function Ba(t,n,e){const o=t[0];if(o<=0||o>0)return t;const r=n*e;let s=Xu[r];if(s===void 0&&(s=new Float32Array(r),Xu[r]=s),n!==0){o.toArray(s,0);for(let i=1,a=0;i!==n;++i)a+=e,t[i].toArray(s,a)}return s}function xn(t,n){if(t.length!==n.length)return!1;for(let e=0,o=t.length;e<o;e++)if(t[e]!==n[e])return!1;return!0}function Mn(t,n){for(let e=0,o=n.length;e<o;e++)t[e]=n[e]}function nc(t,n){let e=Vu[n];e===void 0&&(e=new Int32Array(n),Vu[n]=e);for(let o=0;o!==n;++o)e[o]=t.allocateTextureUnit();return e}function R2(t,n){const e=this.cache;e[0]!==n&&(t.uniform1f(this.addr,n),e[0]=n)}function I2(t,n){const e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y)&&(t.uniform2f(this.addr,n.x,n.y),e[0]=n.x,e[1]=n.y);else{if(xn(e,n))return;t.uniform2fv(this.addr,n),Mn(e,n)}}function O2(t,n){const e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y||e[2]!==n.z)&&(t.uniform3f(this.addr,n.x,n.y,n.z),e[0]=n.x,e[1]=n.y,e[2]=n.z);else if(n.r!==void 0)(e[0]!==n.r||e[1]!==n.g||e[2]!==n.b)&&(t.uniform3f(this.addr,n.r,n.g,n.b),e[0]=n.r,e[1]=n.g,e[2]=n.b);else{if(xn(e,n))return;t.uniform3fv(this.addr,n),Mn(e,n)}}function N2(t,n){const e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y||e[2]!==n.z||e[3]!==n.w)&&(t.uniform4f(this.addr,n.x,n.y,n.z,n.w),e[0]=n.x,e[1]=n.y,e[2]=n.z,e[3]=n.w);else{if(xn(e,n))return;t.uniform4fv(this.addr,n),Mn(e,n)}}function G2(t,n){const e=this.cache,o=n.elements;if(o===void 0){if(xn(e,n))return;t.uniformMatrix2fv(this.addr,!1,n),Mn(e,n)}else{if(xn(e,o))return;Zu.set(o),t.uniformMatrix2fv(this.addr,!1,Zu),Mn(e,o)}}function K2(t,n){const e=this.cache,o=n.elements;if(o===void 0){if(xn(e,n))return;t.uniformMatrix3fv(this.addr,!1,n),Mn(e,n)}else{if(xn(e,o))return;Ju.set(o),t.uniformMatrix3fv(this.addr,!1,Ju),Mn(e,o)}}function U2(t,n){const e=this.cache,o=n.elements;if(o===void 0){if(xn(e,n))return;t.uniformMatrix4fv(this.addr,!1,n),Mn(e,n)}else{if(xn(e,o))return;Yu.set(o),t.uniformMatrix4fv(this.addr,!1,Yu),Mn(e,o)}}function k2(t,n){const e=this.cache;e[0]!==n&&(t.uniform1i(this.addr,n),e[0]=n)}function F2(t,n){const e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y)&&(t.uniform2i(this.addr,n.x,n.y),e[0]=n.x,e[1]=n.y);else{if(xn(e,n))return;t.uniform2iv(this.addr,n),Mn(e,n)}}function H2(t,n){const e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y||e[2]!==n.z)&&(t.uniform3i(this.addr,n.x,n.y,n.z),e[0]=n.x,e[1]=n.y,e[2]=n.z);else{if(xn(e,n))return;t.uniform3iv(this.addr,n),Mn(e,n)}}function B2(t,n){const e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y||e[2]!==n.z||e[3]!==n.w)&&(t.uniform4i(this.addr,n.x,n.y,n.z,n.w),e[0]=n.x,e[1]=n.y,e[2]=n.z,e[3]=n.w);else{if(xn(e,n))return;t.uniform4iv(this.addr,n),Mn(e,n)}}function W2(t,n){const e=this.cache;e[0]!==n&&(t.uniform1ui(this.addr,n),e[0]=n)}function j2(t,n){const e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y)&&(t.uniform2ui(this.addr,n.x,n.y),e[0]=n.x,e[1]=n.y);else{if(xn(e,n))return;t.uniform2uiv(this.addr,n),Mn(e,n)}}function X2(t,n){const e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y||e[2]!==n.z)&&(t.uniform3ui(this.addr,n.x,n.y,n.z),e[0]=n.x,e[1]=n.y,e[2]=n.z);else{if(xn(e,n))return;t.uniform3uiv(this.addr,n),Mn(e,n)}}function V2(t,n){const e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y||e[2]!==n.z||e[3]!==n.w)&&(t.uniform4ui(this.addr,n.x,n.y,n.z,n.w),e[0]=n.x,e[1]=n.y,e[2]=n.z,e[3]=n.w);else{if(xn(e,n))return;t.uniform4uiv(this.addr,n),Mn(e,n)}}function Y2(t,n,e){const o=this.cache,r=e.allocateTextureUnit();o[0]!==r&&(t.uniform1i(this.addr,r),o[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?(ju.compareFunction=$l,s=ju):s=Hd,e.setTexture2D(n||s,r)}function J2(t,n,e){const o=this.cache,r=e.allocateTextureUnit();o[0]!==r&&(t.uniform1i(this.addr,r),o[0]=r),e.setTexture3D(n||Wd,r)}function Z2(t,n,e){const o=this.cache,r=e.allocateTextureUnit();o[0]!==r&&(t.uniform1i(this.addr,r),o[0]=r),e.setTextureCube(n||jd,r)}function $2(t,n,e){const o=this.cache,r=e.allocateTextureUnit();o[0]!==r&&(t.uniform1i(this.addr,r),o[0]=r),e.setTexture2DArray(n||Bd,r)}function Q2(t){switch(t){case 5126:return R2;case 35664:return I2;case 35665:return O2;case 35666:return N2;case 35674:return G2;case 35675:return K2;case 35676:return U2;case 5124:case 35670:return k2;case 35667:case 35671:return F2;case 35668:case 35672:return H2;case 35669:case 35673:return B2;case 5125:return W2;case 36294:return j2;case 36295:return X2;case 36296:return V2;case 35678:case 36198:case 36298:case 36306:case 35682:return Y2;case 35679:case 36299:case 36307:return J2;case 35680:case 36300:case 36308:case 36293:return Z2;case 36289:case 36303:case 36311:case 36292:return $2}}function tv(t,n){t.uniform1fv(this.addr,n)}function ev(t,n){const e=Ba(n,this.size,2);t.uniform2fv(this.addr,e)}function nv(t,n){const e=Ba(n,this.size,3);t.uniform3fv(this.addr,e)}function ov(t,n){const e=Ba(n,this.size,4);t.uniform4fv(this.addr,e)}function rv(t,n){const e=Ba(n,this.size,4);t.uniformMatrix2fv(this.addr,!1,e)}function av(t,n){const e=Ba(n,this.size,9);t.uniformMatrix3fv(this.addr,!1,e)}function sv(t,n){const e=Ba(n,this.size,16);t.uniformMatrix4fv(this.addr,!1,e)}function iv(t,n){t.uniform1iv(this.addr,n)}function cv(t,n){t.uniform2iv(this.addr,n)}function lv(t,n){t.uniform3iv(this.addr,n)}function uv(t,n){t.uniform4iv(this.addr,n)}function fv(t,n){t.uniform1uiv(this.addr,n)}function dv(t,n){t.uniform2uiv(this.addr,n)}function hv(t,n){t.uniform3uiv(this.addr,n)}function pv(t,n){t.uniform4uiv(this.addr,n)}function mv(t,n,e){const o=this.cache,r=n.length,s=nc(e,r);xn(o,s)||(t.uniform1iv(this.addr,s),Mn(o,s));for(let i=0;i!==r;++i)e.setTexture2D(n[i]||Hd,s[i])}function vv(t,n,e){const o=this.cache,r=n.length,s=nc(e,r);xn(o,s)||(t.uniform1iv(this.addr,s),Mn(o,s));for(let i=0;i!==r;++i)e.setTexture3D(n[i]||Wd,s[i])}function gv(t,n,e){const o=this.cache,r=n.length,s=nc(e,r);xn(o,s)||(t.uniform1iv(this.addr,s),Mn(o,s));for(let i=0;i!==r;++i)e.setTextureCube(n[i]||jd,s[i])}function xv(t,n,e){const o=this.cache,r=n.length,s=nc(e,r);xn(o,s)||(t.uniform1iv(this.addr,s),Mn(o,s));for(let i=0;i!==r;++i)e.setTexture2DArray(n[i]||Bd,s[i])}function Mv(t){switch(t){case 5126:return tv;case 35664:return ev;case 35665:return nv;case 35666:return ov;case 35674:return rv;case 35675:return av;case 35676:return sv;case 5124:case 35670:return iv;case 35667:case 35671:return cv;case 35668:case 35672:return lv;case 35669:case 35673:return uv;case 5125:return fv;case 36294:return dv;case 36295:return hv;case 36296:return pv;case 35678:case 36198:case 36298:case 36306:case 35682:return mv;case 35679:case 36299:case 36307:return vv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return xv}}class bv{constructor(n,e,o){this.id=n,this.addr=o,this.cache=[],this.type=e.type,this.setValue=Q2(e.type)}}class yv{constructor(n,e,o){this.id=n,this.addr=o,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Mv(e.type)}}class wv{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,e,o){const r=this.seq;for(let s=0,i=r.length;s!==i;++s){const a=r[s];a.setValue(n,e[a.id],o)}}}const dc=/(\w+)(\])?(\[|\.)?/g;function $u(t,n){t.seq.push(n),t.map[n.id]=n}function Sv(t,n,e){const o=t.name,r=o.length;for(dc.lastIndex=0;;){const s=dc.exec(o),i=dc.lastIndex;let a=s[1];const c=s[2]==="]",u=s[3];if(c&&(a=a|0),u===void 0||u==="["&&i+2===r){$u(e,u===void 0?new bv(a,t,n):new yv(a,t,n));break}else{let d=e.map[a];d===void 0&&(d=new wv(a),$u(e,d)),e=d}}}class fi{constructor(n,e){this.seq=[],this.map={};const o=n.getProgramParameter(e,n.ACTIVE_UNIFORMS);for(let r=0;r<o;++r){const s=n.getActiveUniform(e,r),i=n.getUniformLocation(e,s.name);Sv(s,i,this)}}setValue(n,e,o,r){const s=this.map[e];s!==void 0&&s.setValue(n,o,r)}setOptional(n,e,o){const r=e[o];r!==void 0&&this.setValue(n,o,r)}static upload(n,e,o,r){for(let s=0,i=e.length;s!==i;++s){const a=e[s],c=o[a.id];c.needsUpdate!==!1&&a.setValue(n,c.value,r)}}static seqWithValue(n,e){const o=[];for(let r=0,s=n.length;r!==s;++r){const i=n[r];i.id in e&&o.push(i)}return o}}function Qu(t,n,e){const o=t.createShader(n);return t.shaderSource(o,e),t.compileShader(o),o}const _v=37297;let Lv=0;function Cv(t,n){const e=t.split(`
`),o=[],r=Math.max(n-6,0),s=Math.min(n+6,e.length);for(let i=r;i<s;i++){const a=i+1;o.push(`${a===n?">":" "} ${a}: ${e[i]}`)}return o.join(`
`)}const tf=new Ae;function Tv(t){cn._getMatrix(tf,cn.workingColorSpace,t);const n=`mat3( ${tf.elements.map(e=>e.toFixed(4))} )`;switch(cn.getTransfer(t)){case cu:return[n,"LinearTransferOETF"];case je:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[n,"LinearTransferOETF"]}}function ef(t,n,e){const o=t.getShaderParameter(n,t.COMPILE_STATUS),s=(t.getShaderInfoLog(n)||"").trim();if(o&&s==="")return"";const i=/ERROR: 0:(\d+)/.exec(s);if(i){const a=parseInt(i[1]);return e.toUpperCase()+`

`+s+`

`+Cv(t.getShaderSource(n),a)}else return s}function Ev(t,n){const e=Tv(n);return[`vec4 ${t}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Av(t,n){let e;switch(n){case wd:e="Linear";break;case yd:e="Reinhard";break;case bd:e="Cineon";break;case lu:e="ACESFilmic";break;case Md:e="AgX";break;case xd:e="Neutral";break;case gd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),e="Linear"}return"vec3 "+t+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Is=new pt;function qv(){cn.getLuminanceCoefficients(Is);const t=Is.x.toFixed(4),n=Is.y.toFixed(4),e=Is.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${n}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dv(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ns).join(`
`)}function Pv(t){const n=[];for(const e in t){const o=t[e];o!==!1&&n.push("#define "+e+" "+o)}return n.join(`
`)}function zv(t,n){const e={},o=t.getProgramParameter(n,t.ACTIVE_ATTRIBUTES);for(let r=0;r<o;r++){const s=t.getActiveAttrib(n,r),i=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),e[i]={type:s.type,location:t.getAttribLocation(n,i),locationSize:a}}return e}function ns(t){return t!==""}function nf(t,n){const e=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function of(t,n){return t.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cl(t){return t.replace(Rv,Ov)}const Iv=new Map;function Ov(t,n){let e=be[n];if(e===void 0){const o=Iv.get(n);if(o!==void 0)e=be[o],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,o);else throw new Error("Can not resolve #include <"+n+">")}return Cl(e)}const Nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rf(t){return t.replace(Nv,Gv)}function Gv(t,n,e,o){let r="";for(let s=parseInt(n);s<parseInt(e);s++)r+=o.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function af(t){let n=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?n+=`
#define HIGH_PRECISION`:t.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function Kv(t){let n="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Yi?n="SHADOWMAP_TYPE_PCF":t.shadowMapType===$i?n="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Go&&(n="SHADOWMAP_TYPE_VSM"),n}function Uv(t){let n="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Na:case sa:n="ENVMAP_TYPE_CUBE";break;case Ts:n="ENVMAP_TYPE_CUBE_UV";break}return n}function kv(t){let n="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===sa&&(n="ENVMAP_MODE_REFRACTION"),n}function Fv(t){let n="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Td:n="ENVMAP_BLENDING_MULTIPLY";break;case Cd:n="ENVMAP_BLENDING_MIX";break;case Ld:n="ENVMAP_BLENDING_ADD";break}return n}function Hv(t){const n=t.envMapCubeUVHeight;if(n===null)return null;const e=Math.log2(n)-2,o=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:o,maxMip:e}}function Bv(t,n,e,o){const r=t.getContext(),s=e.defines;let i=e.vertexShader,a=e.fragmentShader;const c=Kv(e),u=Uv(e),l=kv(e),d=Fv(e),f=Hv(e),m=Dv(e),g=Pv(s),v=r.createProgram();let p,h,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ns).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ns).join(`
`),h.length>0&&(h+=`
`)):(p=[af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ns).join(`
`),h=[af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ur?"#define TONE_MAPPING":"",e.toneMapping!==ur?be.tonemapping_pars_fragment:"",e.toneMapping!==ur?Av("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,Ev("linearToOutputTexel",e.outputColorSpace),qv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ns).join(`
`)),i=Cl(i),i=nf(i,e),i=of(i,e),a=Cl(a),a=nf(a,e),a=of(a,e),i=rf(i),a=rf(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",e.glslVersion===wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const b=x+p+i,M=x+h+a,y=Qu(r,r.VERTEX_SHADER,b),w=Qu(r,r.FRAGMENT_SHADER,M);r.attachShader(v,y),r.attachShader(v,w),e.index0AttributeName!==void 0?r.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function S(E){if(t.debug.checkShaderErrors){const P=r.getProgramInfoLog(v)||"",A=r.getShaderInfoLog(y)||"",T=r.getShaderInfoLog(w)||"",q=P.trim(),D=A.trim(),R=T.trim();let z=!0,N=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(z=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,v,y,w);else{const k=ef(r,y,"vertex"),O=ef(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+q+`
`+k+`
`+O)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(D===""||R==="")&&(N=!1);N&&(E.diagnostics={runnable:z,programLog:q,vertexShader:{log:D,prefix:p},fragmentShader:{log:R,prefix:h}})}r.deleteShader(y),r.deleteShader(w),_=new fi(r,v),L=zv(r,v)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let L;this.getAttributes=function(){return L===void 0&&S(this),L};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(v,_v)),C},this.destroy=function(){o.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lv++,this.cacheKey=n,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=w,this}let Wv=0;class jv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const e=n.vertexShader,o=n.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(o),i=this._getShaderCacheForMaterial(n);return i.has(r)===!1&&(i.add(r),r.usedTimes++),i.has(s)===!1&&(i.add(s),s.usedTimes++),this}remove(n){const e=this.materialCache.get(n);for(const o of e)o.usedTimes--,o.usedTimes===0&&this.shaderCache.delete(o.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const e=this.materialCache;let o=e.get(n);return o===void 0&&(o=new Set,e.set(n,o)),o}_getShaderStage(n){const e=this.shaderCache;let o=e.get(n);return o===void 0&&(o=new Xv(n),e.set(n,o)),o}}class Xv{constructor(n){this.id=Wv++,this.code=n,this.usedTimes=0}}function Vv(t,n,e,o,r,s,i){const a=new vd,c=new jv,u=new Set,l=[],d=r.logarithmicDepthBuffer,f=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(L){return u.add(L),L===0?"uv":`uv${L}`}function p(L,C,E,P,A){const T=P.fog,q=A.geometry,D=L.isMeshStandardMaterial?P.environment:null,R=(L.isMeshStandardMaterial?e:n).get(L.envMap||D),z=R&&R.mapping===Ts?R.image.height:null,N=g[L.type];L.precision!==null&&(m=r.getMaxPrecision(L.precision),m!==L.precision&&console.warn("THREE.WebGLProgram.getParameters:",L.precision,"not supported, using",m,"instead."));const k=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,O=k!==void 0?k.length:0;let K=0;q.morphAttributes.position!==void 0&&(K=1),q.morphAttributes.normal!==void 0&&(K=2),q.morphAttributes.color!==void 0&&(K=3);let G,B,Y,W;if(N){const ht=So[N];G=ht.vertexShader,B=ht.fragmentShader}else G=L.vertexShader,B=L.fragmentShader,c.update(L),Y=c.getVertexShaderID(L),W=c.getFragmentShaderID(L);const j=t.getRenderTarget(),J=t.state.buffers.depth.getReversed(),$=A.isInstancedMesh===!0,F=A.isBatchedMesh===!0,V=!!L.map,ot=!!L.matcap,U=!!R,st=!!L.aoMap,mt=!!L.lightMap,ft=!!L.bumpMap,at=!!L.normalMap,xt=!!L.displacementMap,it=!!L.emissiveMap,St=!!L.metalnessMap,Mt=!!L.roughnessMap,Ft=L.anisotropy>0,X=L.clearcoat>0,I=L.dispersion>0,Q=L.iridescence>0,lt=L.sheen>0,vt=L.transmission>0,ct=Ft&&!!L.anisotropyMap,Ut=X&&!!L.clearcoatMap,At=X&&!!L.clearcoatNormalMap,zt=X&&!!L.clearcoatRoughnessMap,Dt=Q&&!!L.iridescenceMap,Tt=Q&&!!L.iridescenceThicknessMap,Ot=lt&&!!L.sheenColorMap,se=lt&&!!L.sheenRoughnessMap,Jt=!!L.specularMap,Nt=!!L.specularColorMap,ce=!!L.specularIntensityMap,tt=vt&&!!L.transmissionMap,Et=vt&&!!L.thicknessMap,Pt=!!L.gradientMap,kt=!!L.alphaMap,wt=L.alphaTest>0,bt=!!L.alphaHash,ee=!!L.extensions;let Z=ur;L.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Z=t.toneMapping);const nt={shaderID:N,shaderType:L.type,shaderName:L.name,vertexShader:G,fragmentShader:B,defines:L.defines,customVertexShaderID:Y,customFragmentShaderID:W,isRawShaderMaterial:L.isRawShaderMaterial===!0,glslVersion:L.glslVersion,precision:m,batching:F,batchingColor:F&&A._colorsTexture!==null,instancing:$,instancingColor:$&&A.instanceColor!==null,instancingMorph:$&&A.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?t.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ls,alphaToCoverage:!!L.alphaToCoverage,map:V,matcap:ot,envMap:U,envMapMode:U&&R.mapping,envMapCubeUVHeight:z,aoMap:st,lightMap:mt,bumpMap:ft,normalMap:at,displacementMap:f&&xt,emissiveMap:it,normalMapObjectSpace:at&&L.normalMapType===hd,normalMapTangentSpace:at&&L.normalMapType===dd,metalnessMap:St,roughnessMap:Mt,anisotropy:Ft,anisotropyMap:ct,clearcoat:X,clearcoatMap:Ut,clearcoatNormalMap:At,clearcoatRoughnessMap:zt,dispersion:I,iridescence:Q,iridescenceMap:Dt,iridescenceThicknessMap:Tt,sheen:lt,sheenColorMap:Ot,sheenRoughnessMap:se,specularMap:Jt,specularColorMap:Nt,specularIntensityMap:ce,transmission:vt,transmissionMap:tt,thicknessMap:Et,gradientMap:Pt,opaque:L.transparent===!1&&L.blending===Pa&&L.alphaToCoverage===!1,alphaMap:kt,alphaTest:wt,alphaHash:bt,combine:L.combine,mapUv:V&&v(L.map.channel),aoMapUv:st&&v(L.aoMap.channel),lightMapUv:mt&&v(L.lightMap.channel),bumpMapUv:ft&&v(L.bumpMap.channel),normalMapUv:at&&v(L.normalMap.channel),displacementMapUv:xt&&v(L.displacementMap.channel),emissiveMapUv:it&&v(L.emissiveMap.channel),metalnessMapUv:St&&v(L.metalnessMap.channel),roughnessMapUv:Mt&&v(L.roughnessMap.channel),anisotropyMapUv:ct&&v(L.anisotropyMap.channel),clearcoatMapUv:Ut&&v(L.clearcoatMap.channel),clearcoatNormalMapUv:At&&v(L.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:zt&&v(L.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&v(L.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&v(L.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&v(L.sheenColorMap.channel),sheenRoughnessMapUv:se&&v(L.sheenRoughnessMap.channel),specularMapUv:Jt&&v(L.specularMap.channel),specularColorMapUv:Nt&&v(L.specularColorMap.channel),specularIntensityMapUv:ce&&v(L.specularIntensityMap.channel),transmissionMapUv:tt&&v(L.transmissionMap.channel),thicknessMapUv:Et&&v(L.thicknessMap.channel),alphaMapUv:kt&&v(L.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(at||Ft),vertexColors:L.vertexColors,vertexAlphas:L.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!q.attributes.uv&&(V||kt),fog:!!T,useFog:L.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:L.flatShading===!0&&L.wireframe===!1,sizeAttenuation:L.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:J,skinning:A.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:K,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:i.numPlanes,numClipIntersection:i.numIntersection,dithering:L.dithering,shadowMapEnabled:t.shadowMap.enabled&&E.length>0,shadowMapType:t.shadowMap.type,toneMapping:Z,decodeVideoTexture:V&&L.map.isVideoTexture===!0&&cn.getTransfer(L.map.colorSpace)===je,decodeVideoTextureEmissive:it&&L.emissiveMap.isVideoTexture===!0&&cn.getTransfer(L.emissiveMap.colorSpace)===je,premultipliedAlpha:L.premultipliedAlpha,doubleSided:L.side===ye,flipSided:L.side===eo,useDepthPacking:L.depthPacking>=0,depthPacking:L.depthPacking||0,index0AttributeName:L.index0AttributeName,extensionClipCullDistance:ee&&L.extensions.clipCullDistance===!0&&o.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&L.extensions.multiDraw===!0||F)&&o.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:o.has("KHR_parallel_shader_compile"),customProgramCacheKey:L.customProgramCacheKey()};return nt.vertexUv1s=u.has(1),nt.vertexUv2s=u.has(2),nt.vertexUv3s=u.has(3),u.clear(),nt}function h(L){const C=[];if(L.shaderID?C.push(L.shaderID):(C.push(L.customVertexShaderID),C.push(L.customFragmentShaderID)),L.defines!==void 0)for(const E in L.defines)C.push(E),C.push(L.defines[E]);return L.isRawShaderMaterial===!1&&(x(C,L),b(C,L),C.push(t.outputColorSpace)),C.push(L.customProgramCacheKey),C.join()}function x(L,C){L.push(C.precision),L.push(C.outputColorSpace),L.push(C.envMapMode),L.push(C.envMapCubeUVHeight),L.push(C.mapUv),L.push(C.alphaMapUv),L.push(C.lightMapUv),L.push(C.aoMapUv),L.push(C.bumpMapUv),L.push(C.normalMapUv),L.push(C.displacementMapUv),L.push(C.emissiveMapUv),L.push(C.metalnessMapUv),L.push(C.roughnessMapUv),L.push(C.anisotropyMapUv),L.push(C.clearcoatMapUv),L.push(C.clearcoatNormalMapUv),L.push(C.clearcoatRoughnessMapUv),L.push(C.iridescenceMapUv),L.push(C.iridescenceThicknessMapUv),L.push(C.sheenColorMapUv),L.push(C.sheenRoughnessMapUv),L.push(C.specularMapUv),L.push(C.specularColorMapUv),L.push(C.specularIntensityMapUv),L.push(C.transmissionMapUv),L.push(C.thicknessMapUv),L.push(C.combine),L.push(C.fogExp2),L.push(C.sizeAttenuation),L.push(C.morphTargetsCount),L.push(C.morphAttributeCount),L.push(C.numDirLights),L.push(C.numPointLights),L.push(C.numSpotLights),L.push(C.numSpotLightMaps),L.push(C.numHemiLights),L.push(C.numRectAreaLights),L.push(C.numDirLightShadows),L.push(C.numPointLightShadows),L.push(C.numSpotLightShadows),L.push(C.numSpotLightShadowsWithMaps),L.push(C.numLightProbes),L.push(C.shadowMapType),L.push(C.toneMapping),L.push(C.numClippingPlanes),L.push(C.numClipIntersection),L.push(C.depthPacking)}function b(L,C){a.disableAll(),C.supportsVertexTextures&&a.enable(0),C.instancing&&a.enable(1),C.instancingColor&&a.enable(2),C.instancingMorph&&a.enable(3),C.matcap&&a.enable(4),C.envMap&&a.enable(5),C.normalMapObjectSpace&&a.enable(6),C.normalMapTangentSpace&&a.enable(7),C.clearcoat&&a.enable(8),C.iridescence&&a.enable(9),C.alphaTest&&a.enable(10),C.vertexColors&&a.enable(11),C.vertexAlphas&&a.enable(12),C.vertexUv1s&&a.enable(13),C.vertexUv2s&&a.enable(14),C.vertexUv3s&&a.enable(15),C.vertexTangents&&a.enable(16),C.anisotropy&&a.enable(17),C.alphaHash&&a.enable(18),C.batching&&a.enable(19),C.dispersion&&a.enable(20),C.batchingColor&&a.enable(21),C.gradientMap&&a.enable(22),L.push(a.mask),a.disableAll(),C.fog&&a.enable(0),C.useFog&&a.enable(1),C.flatShading&&a.enable(2),C.logarithmicDepthBuffer&&a.enable(3),C.reversedDepthBuffer&&a.enable(4),C.skinning&&a.enable(5),C.morphTargets&&a.enable(6),C.morphNormals&&a.enable(7),C.morphColors&&a.enable(8),C.premultipliedAlpha&&a.enable(9),C.shadowMapEnabled&&a.enable(10),C.doubleSided&&a.enable(11),C.flipSided&&a.enable(12),C.useDepthPacking&&a.enable(13),C.dithering&&a.enable(14),C.transmission&&a.enable(15),C.sheen&&a.enable(16),C.opaque&&a.enable(17),C.pointsUvs&&a.enable(18),C.decodeVideoTexture&&a.enable(19),C.decodeVideoTextureEmissive&&a.enable(20),C.alphaToCoverage&&a.enable(21),L.push(a.mask)}function M(L){const C=g[L.type];let E;if(C){const P=So[C];E=Es.clone(P.uniforms)}else E=L.uniforms;return E}function y(L,C){let E;for(let P=0,A=l.length;P<A;P++){const T=l[P];if(T.cacheKey===C){E=T,++E.usedTimes;break}}return E===void 0&&(E=new Bv(t,C,L,s),l.push(E)),E}function w(L){if(--L.usedTimes===0){const C=l.indexOf(L);l[C]=l[l.length-1],l.pop(),L.destroy()}}function S(L){c.remove(L)}function _(){c.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:M,acquireProgram:y,releaseProgram:w,releaseShaderCache:S,programs:l,dispose:_}}function Yv(){let t=new WeakMap;function n(i){return t.has(i)}function e(i){let a=t.get(i);return a===void 0&&(a={},t.set(i,a)),a}function o(i){t.delete(i)}function r(i,a,c){t.get(i)[a]=c}function s(){t=new WeakMap}return{has:n,get:e,remove:o,update:r,dispose:s}}function Jv(t,n){return t.groupOrder!==n.groupOrder?t.groupOrder-n.groupOrder:t.renderOrder!==n.renderOrder?t.renderOrder-n.renderOrder:t.material.id!==n.material.id?t.material.id-n.material.id:t.z!==n.z?t.z-n.z:t.id-n.id}function sf(t,n){return t.groupOrder!==n.groupOrder?t.groupOrder-n.groupOrder:t.renderOrder!==n.renderOrder?t.renderOrder-n.renderOrder:t.z!==n.z?n.z-t.z:t.id-n.id}function cf(){const t=[];let n=0;const e=[],o=[],r=[];function s(){n=0,e.length=0,o.length=0,r.length=0}function i(d,f,m,g,v,p){let h=t[n];return h===void 0?(h={id:d.id,object:d,geometry:f,material:m,groupOrder:g,renderOrder:d.renderOrder,z:v,group:p},t[n]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=m,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=v,h.group=p),n++,h}function a(d,f,m,g,v,p){const h=i(d,f,m,g,v,p);m.transmission>0?o.push(h):m.transparent===!0?r.push(h):e.push(h)}function c(d,f,m,g,v,p){const h=i(d,f,m,g,v,p);m.transmission>0?o.unshift(h):m.transparent===!0?r.unshift(h):e.unshift(h)}function u(d,f){e.length>1&&e.sort(d||Jv),o.length>1&&o.sort(f||sf),r.length>1&&r.sort(f||sf)}function l(){for(let d=n,f=t.length;d<f;d++){const m=t[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:o,transparent:r,init:s,push:a,unshift:c,finish:l,sort:u}}function Zv(){let t=new WeakMap;function n(o,r){const s=t.get(o);let i;return s===void 0?(i=new cf,t.set(o,[i])):r>=s.length?(i=new cf,s.push(i)):i=s[r],i}function e(){t=new WeakMap}return{get:n,dispose:e}}function $v(){const t={};return{get:function(n){if(t[n.id]!==void 0)return t[n.id];let e;switch(n.type){case"DirectionalLight":e={direction:new pt,color:new Vt};break;case"SpotLight":e={position:new pt,direction:new pt,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new pt,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new pt,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new pt,halfWidth:new pt,halfHeight:new pt};break}return t[n.id]=e,e}}}function Qv(){const t={};return{get:function(n){if(t[n.id]!==void 0)return t[n.id];let e;switch(n.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[n.id]=e,e}}}let tg=0;function eg(t,n){return(n.castShadow?2:0)-(t.castShadow?2:0)+(n.map?1:0)-(t.map?1:0)}function ng(t){const n=new $v,e=Qv(),o={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)o.probe.push(new pt);const r=new pt,s=new Ee,i=new Ee;function a(u){let l=0,d=0,f=0;for(let L=0;L<9;L++)o.probe[L].set(0,0,0);let m=0,g=0,v=0,p=0,h=0,x=0,b=0,M=0,y=0,w=0,S=0;u.sort(eg);for(let L=0,C=u.length;L<C;L++){const E=u[L],P=E.color,A=E.intensity,T=E.distance,q=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)l+=P.r*A,d+=P.g*A,f+=P.b*A;else if(E.isLightProbe){for(let D=0;D<9;D++)o.probe[D].addScaledVector(E.sh.coefficients[D],A);S++}else if(E.isDirectionalLight){const D=n.get(E);if(D.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const R=E.shadow,z=e.get(E);z.shadowIntensity=R.intensity,z.shadowBias=R.bias,z.shadowNormalBias=R.normalBias,z.shadowRadius=R.radius,z.shadowMapSize=R.mapSize,o.directionalShadow[m]=z,o.directionalShadowMap[m]=q,o.directionalShadowMatrix[m]=E.shadow.matrix,x++}o.directional[m]=D,m++}else if(E.isSpotLight){const D=n.get(E);D.position.setFromMatrixPosition(E.matrixWorld),D.color.copy(P).multiplyScalar(A),D.distance=T,D.coneCos=Math.cos(E.angle),D.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),D.decay=E.decay,o.spot[v]=D;const R=E.shadow;if(E.map&&(o.spotLightMap[y]=E.map,y++,R.updateMatrices(E),E.castShadow&&w++),o.spotLightMatrix[v]=R.matrix,E.castShadow){const z=e.get(E);z.shadowIntensity=R.intensity,z.shadowBias=R.bias,z.shadowNormalBias=R.normalBias,z.shadowRadius=R.radius,z.shadowMapSize=R.mapSize,o.spotShadow[v]=z,o.spotShadowMap[v]=q,M++}v++}else if(E.isRectAreaLight){const D=n.get(E);D.color.copy(P).multiplyScalar(A),D.halfWidth.set(E.width*.5,0,0),D.halfHeight.set(0,E.height*.5,0),o.rectArea[p]=D,p++}else if(E.isPointLight){const D=n.get(E);if(D.color.copy(E.color).multiplyScalar(E.intensity),D.distance=E.distance,D.decay=E.decay,E.castShadow){const R=E.shadow,z=e.get(E);z.shadowIntensity=R.intensity,z.shadowBias=R.bias,z.shadowNormalBias=R.normalBias,z.shadowRadius=R.radius,z.shadowMapSize=R.mapSize,z.shadowCameraNear=R.camera.near,z.shadowCameraFar=R.camera.far,o.pointShadow[g]=z,o.pointShadowMap[g]=q,o.pointShadowMatrix[g]=E.shadow.matrix,b++}o.point[g]=D,g++}else if(E.isHemisphereLight){const D=n.get(E);D.skyColor.copy(E.color).multiplyScalar(A),D.groundColor.copy(E.groundColor).multiplyScalar(A),o.hemi[h]=D,h++}}p>0&&(t.has("OES_texture_float_linear")===!0?(o.rectAreaLTC1=Ht.LTC_FLOAT_1,o.rectAreaLTC2=Ht.LTC_FLOAT_2):(o.rectAreaLTC1=Ht.LTC_HALF_1,o.rectAreaLTC2=Ht.LTC_HALF_2)),o.ambient[0]=l,o.ambient[1]=d,o.ambient[2]=f;const _=o.hash;(_.directionalLength!==m||_.pointLength!==g||_.spotLength!==v||_.rectAreaLength!==p||_.hemiLength!==h||_.numDirectionalShadows!==x||_.numPointShadows!==b||_.numSpotShadows!==M||_.numSpotMaps!==y||_.numLightProbes!==S)&&(o.directional.length=m,o.spot.length=v,o.rectArea.length=p,o.point.length=g,o.hemi.length=h,o.directionalShadow.length=x,o.directionalShadowMap.length=x,o.pointShadow.length=b,o.pointShadowMap.length=b,o.spotShadow.length=M,o.spotShadowMap.length=M,o.directionalShadowMatrix.length=x,o.pointShadowMatrix.length=b,o.spotLightMatrix.length=M+y-w,o.spotLightMap.length=y,o.numSpotLightShadowsWithMaps=w,o.numLightProbes=S,_.directionalLength=m,_.pointLength=g,_.spotLength=v,_.rectAreaLength=p,_.hemiLength=h,_.numDirectionalShadows=x,_.numPointShadows=b,_.numSpotShadows=M,_.numSpotMaps=y,_.numLightProbes=S,o.version=tg++)}function c(u,l){let d=0,f=0,m=0,g=0,v=0;const p=l.matrixWorldInverse;for(let h=0,x=u.length;h<x;h++){const b=u[h];if(b.isDirectionalLight){const M=o.directional[d];M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),d++}else if(b.isSpotLight){const M=o.spot[m];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),m++}else if(b.isRectAreaLight){const M=o.rectArea[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(p),i.identity(),s.copy(b.matrixWorld),s.premultiply(p),i.extractRotation(s),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(i),M.halfHeight.applyMatrix4(i),g++}else if(b.isPointLight){const M=o.point[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){const M=o.hemi[v];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(p),v++}}}return{setup:a,setupView:c,state:o}}function lf(t){const n=new ng(t),e=[],o=[];function r(l){u.camera=l,e.length=0,o.length=0}function s(l){e.push(l)}function i(l){o.push(l)}function a(){n.setup(e)}function c(l){n.setupView(e,l)}const u={lightsArray:e,shadowsArray:o,camera:null,lights:n,transmissionRenderTarget:{}};return{init:r,state:u,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:i}}function og(t){let n=new WeakMap;function e(r,s=0){const i=n.get(r);let a;return i===void 0?(a=new lf(t),n.set(r,[a])):s>=i.length?(a=new lf(t),i.push(a)):a=i[s],a}function o(){n=new WeakMap}return{get:e,dispose:o}}const rg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ag=`uniform sampler2D shadow_pass;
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
}`;function sg(t,n,e){let o=new fa;const r=new Yt,s=new Yt,i=new gn,a=new td({depthPacking:ed}),c=new nd,u={},l=e.maxTextureSize,d={[aa]:eo,[eo]:aa,[ye]:ye},f=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:rg,fragmentShader:ag}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new ae;g.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new me(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yi;let h=this.type;this.render=function(w,S,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;const L=t.getRenderTarget(),C=t.getActiveCubeFace(),E=t.getActiveMipmapLevel(),P=t.state;P.setBlending(dr),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const A=h!==Go&&this.type===Go,T=h===Go&&this.type!==Go;for(let q=0,D=w.length;q<D;q++){const R=w[q],z=R.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",R,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const N=z.getFrameExtents();if(r.multiply(N),s.copy(z.mapSize),(r.x>l||r.y>l)&&(r.x>l&&(s.x=Math.floor(l/N.x),r.x=s.x*N.x,z.mapSize.x=s.x),r.y>l&&(s.y=Math.floor(l/N.y),r.y=s.y*N.y,z.mapSize.y=s.y)),z.map===null||A===!0||T===!0){const O=this.type!==Go?{minFilter:Da,magFilter:Da}:{};z.map!==null&&z.map.dispose(),z.map=new Ao(r.x,r.y,O),z.map.texture.name=R.name+".shadowMap",z.camera.updateProjectionMatrix()}t.setRenderTarget(z.map),t.clear();const k=z.getViewportCount();for(let O=0;O<k;O++){const K=z.getViewport(O);i.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),P.viewport(i),z.updateMatrices(R,O),o=z.getFrustum(),M(S,_,z.camera,R,this.type)}z.isPointLightShadow!==!0&&this.type===Go&&x(z,_),z.needsUpdate=!1}h=this.type,p.needsUpdate=!1,t.setRenderTarget(L,C,E)};function x(w,S){const _=n.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ao(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(S,null,_,f,v,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(S,null,_,m,v,null)}function b(w,S,_,L){let C=null;const E=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)C=E;else if(C=_.isPointLight===!0?c:a,t.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){const P=C.uuid,A=S.uuid;let T=u[P];T===void 0&&(T={},u[P]=T);let q=T[A];q===void 0&&(q=C.clone(),T[A]=q,S.addEventListener("dispose",y)),C=q}if(C.visible=S.visible,C.wireframe=S.wireframe,L===Go?C.side=S.shadowSide!==null?S.shadowSide:S.side:C.side=S.shadowSide!==null?S.shadowSide:d[S.side],C.alphaMap=S.alphaMap,C.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,C.map=S.map,C.clipShadows=S.clipShadows,C.clippingPlanes=S.clippingPlanes,C.clipIntersection=S.clipIntersection,C.displacementMap=S.displacementMap,C.displacementScale=S.displacementScale,C.displacementBias=S.displacementBias,C.wireframeLinewidth=S.wireframeLinewidth,C.linewidth=S.linewidth,_.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const P=t.properties.get(C);P.light=_}return C}function M(w,S,_,L,C){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Go)&&(!w.frustumCulled||o.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);const A=n.update(w),T=w.material;if(Array.isArray(T)){const q=A.groups;for(let D=0,R=q.length;D<R;D++){const z=q[D],N=T[z.materialIndex];if(N&&N.visible){const k=b(w,N,L,C);w.onBeforeShadow(t,w,S,_,A,k,z),t.renderBufferDirect(_,null,A,k,w,z),w.onAfterShadow(t,w,S,_,A,k,z)}}}else if(T.visible){const q=b(w,T,L,C);w.onBeforeShadow(t,w,S,_,A,q,null),t.renderBufferDirect(_,null,A,q,w,null),w.onAfterShadow(t,w,S,_,A,q,null)}}const P=w.children;for(let A=0,T=P.length;A<T;A++)M(P[A],S,_,L,C)}function y(w){w.target.removeEventListener("dispose",y);for(const _ in u){const L=u[_],C=w.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}const ig={[Di]:qi,[Ai]:Ci,[Ei]:Li,[ia]:Ti,[qi]:Di,[Ci]:Ai,[Li]:Ei,[Ti]:ia};function cg(t,n){function e(){let tt=!1;const Et=new gn;let Pt=null;const kt=new gn(0,0,0,0);return{setMask:function(wt){Pt!==wt&&!tt&&(t.colorMask(wt,wt,wt,wt),Pt=wt)},setLocked:function(wt){tt=wt},setClear:function(wt,bt,ee,Z,nt){nt===!0&&(wt*=Z,bt*=Z,ee*=Z),Et.set(wt,bt,ee,Z),kt.equals(Et)===!1&&(t.clearColor(wt,bt,ee,Z),kt.copy(Et))},reset:function(){tt=!1,Pt=null,kt.set(-1,0,0,0)}}}function o(){let tt=!1,Et=!1,Pt=null,kt=null,wt=null;return{setReversed:function(bt){if(Et!==bt){const ee=n.get("EXT_clip_control");bt?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),Et=bt;const Z=wt;wt=null,this.setClear(Z)}},getReversed:function(){return Et},setTest:function(bt){bt?j(t.DEPTH_TEST):J(t.DEPTH_TEST)},setMask:function(bt){Pt!==bt&&!tt&&(t.depthMask(bt),Pt=bt)},setFunc:function(bt){if(Et&&(bt=ig[bt]),kt!==bt){switch(bt){case Di:t.depthFunc(t.NEVER);break;case qi:t.depthFunc(t.ALWAYS);break;case Ai:t.depthFunc(t.LESS);break;case ia:t.depthFunc(t.LEQUAL);break;case Ei:t.depthFunc(t.EQUAL);break;case Ti:t.depthFunc(t.GEQUAL);break;case Ci:t.depthFunc(t.GREATER);break;case Li:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}kt=bt}},setLocked:function(bt){tt=bt},setClear:function(bt){wt!==bt&&(Et&&(bt=1-bt),t.clearDepth(bt),wt=bt)},reset:function(){tt=!1,Pt=null,kt=null,wt=null,Et=!1}}}function r(){let tt=!1,Et=null,Pt=null,kt=null,wt=null,bt=null,ee=null,Z=null,nt=null;return{setTest:function(ht){tt||(ht?j(t.STENCIL_TEST):J(t.STENCIL_TEST))},setMask:function(ht){Et!==ht&&!tt&&(t.stencilMask(ht),Et=ht)},setFunc:function(ht,Gt,Lt){(Pt!==ht||kt!==Gt||wt!==Lt)&&(t.stencilFunc(ht,Gt,Lt),Pt=ht,kt=Gt,wt=Lt)},setOp:function(ht,Gt,Lt){(bt!==ht||ee!==Gt||Z!==Lt)&&(t.stencilOp(ht,Gt,Lt),bt=ht,ee=Gt,Z=Lt)},setLocked:function(ht){tt=ht},setClear:function(ht){nt!==ht&&(t.clearStencil(ht),nt=ht)},reset:function(){tt=!1,Et=null,Pt=null,kt=null,wt=null,bt=null,ee=null,Z=null,nt=null}}}const s=new e,i=new o,a=new r,c=new WeakMap,u=new WeakMap;let l={},d={},f=new WeakMap,m=[],g=null,v=!1,p=null,h=null,x=null,b=null,M=null,y=null,w=null,S=new Vt(0,0,0),_=0,L=!1,C=null,E=null,P=null,A=null,T=null;const q=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,R=0;const z=t.getParameter(t.VERSION);z.indexOf("WebGL")!==-1?(R=parseFloat(/^WebGL (\d)/.exec(z)[1]),D=R>=1):z.indexOf("OpenGL ES")!==-1&&(R=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),D=R>=2);let N=null,k={};const O=t.getParameter(t.SCISSOR_BOX),K=t.getParameter(t.VIEWPORT),G=new gn().fromArray(O),B=new gn().fromArray(K);function Y(tt,Et,Pt,kt){const wt=new Uint8Array(4),bt=t.createTexture();t.bindTexture(tt,bt),t.texParameteri(tt,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(tt,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ee=0;ee<Pt;ee++)tt===t.TEXTURE_3D||tt===t.TEXTURE_2D_ARRAY?t.texImage3D(Et,0,t.RGBA,1,1,kt,0,t.RGBA,t.UNSIGNED_BYTE,wt):t.texImage2D(Et+ee,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,wt);return bt}const W={};W[t.TEXTURE_2D]=Y(t.TEXTURE_2D,t.TEXTURE_2D,1),W[t.TEXTURE_CUBE_MAP]=Y(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[t.TEXTURE_2D_ARRAY]=Y(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),W[t.TEXTURE_3D]=Y(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),i.setClear(1),a.setClear(0),j(t.DEPTH_TEST),i.setFunc(ia),ft(!1),at(Ml),j(t.CULL_FACE),st(dr);function j(tt){l[tt]!==!0&&(t.enable(tt),l[tt]=!0)}function J(tt){l[tt]!==!1&&(t.disable(tt),l[tt]=!1)}function $(tt,Et){return d[tt]!==Et?(t.bindFramebuffer(tt,Et),d[tt]=Et,tt===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=Et),tt===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=Et),!0):!1}function F(tt,Et){let Pt=m,kt=!1;if(tt){Pt=f.get(Et),Pt===void 0&&(Pt=[],f.set(Et,Pt));const wt=tt.textures;if(Pt.length!==wt.length||Pt[0]!==t.COLOR_ATTACHMENT0){for(let bt=0,ee=wt.length;bt<ee;bt++)Pt[bt]=t.COLOR_ATTACHMENT0+bt;Pt.length=wt.length,kt=!0}}else Pt[0]!==t.BACK&&(Pt[0]=t.BACK,kt=!0);kt&&t.drawBuffers(Pt)}function V(tt){return g!==tt?(t.useProgram(tt),g=tt,!0):!1}const ot={[ya]:t.FUNC_ADD,[E0]:t.FUNC_SUBTRACT,[T0]:t.FUNC_REVERSE_SUBTRACT};ot[Ed]=t.MIN,ot[Ad]=t.MAX;const U={[H0]:t.ZERO,[F0]:t.ONE,[k0]:t.SRC_COLOR,[U0]:t.SRC_ALPHA,[K0]:t.SRC_ALPHA_SATURATE,[G0]:t.DST_COLOR,[N0]:t.DST_ALPHA,[O0]:t.ONE_MINUS_SRC_COLOR,[I0]:t.ONE_MINUS_SRC_ALPHA,[R0]:t.ONE_MINUS_DST_COLOR,[z0]:t.ONE_MINUS_DST_ALPHA,[P0]:t.CONSTANT_COLOR,[D0]:t.ONE_MINUS_CONSTANT_COLOR,[q0]:t.CONSTANT_ALPHA,[A0]:t.ONE_MINUS_CONSTANT_ALPHA};function st(tt,Et,Pt,kt,wt,bt,ee,Z,nt,ht){if(tt===dr){v===!0&&(J(t.BLEND),v=!1);return}if(v===!1&&(j(t.BLEND),v=!0),tt!==fd){if(tt!==p||ht!==L){if((h!==ya||M!==ya)&&(t.blendEquation(t.FUNC_ADD),h=ya,M=ya),ht)switch(tt){case Pa:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ps:t.blendFunc(t.ONE,t.ONE);break;case yl:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case bl:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",tt);break}else switch(tt){case Pa:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ps:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case yl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",tt);break}x=null,b=null,y=null,w=null,S.set(0,0,0),_=0,p=tt,L=ht}return}wt=wt||Et,bt=bt||Pt,ee=ee||kt,(Et!==h||wt!==M)&&(t.blendEquationSeparate(ot[Et],ot[wt]),h=Et,M=wt),(Pt!==x||kt!==b||bt!==y||ee!==w)&&(t.blendFuncSeparate(U[Pt],U[kt],U[bt],U[ee]),x=Pt,b=kt,y=bt,w=ee),(Z.equals(S)===!1||nt!==_)&&(t.blendColor(Z.r,Z.g,Z.b,nt),S.copy(Z),_=nt),p=tt,L=!1}function mt(tt,Et){tt.side===ye?J(t.CULL_FACE):j(t.CULL_FACE);let Pt=tt.side===eo;Et&&(Pt=!Pt),ft(Pt),tt.blending===Pa&&tt.transparent===!1?st(dr):st(tt.blending,tt.blendEquation,tt.blendSrc,tt.blendDst,tt.blendEquationAlpha,tt.blendSrcAlpha,tt.blendDstAlpha,tt.blendColor,tt.blendAlpha,tt.premultipliedAlpha),i.setFunc(tt.depthFunc),i.setTest(tt.depthTest),i.setMask(tt.depthWrite),s.setMask(tt.colorWrite);const kt=tt.stencilWrite;a.setTest(kt),kt&&(a.setMask(tt.stencilWriteMask),a.setFunc(tt.stencilFunc,tt.stencilRef,tt.stencilFuncMask),a.setOp(tt.stencilFail,tt.stencilZFail,tt.stencilZPass)),it(tt.polygonOffset,tt.polygonOffsetFactor,tt.polygonOffsetUnits),tt.alphaToCoverage===!0?j(t.SAMPLE_ALPHA_TO_COVERAGE):J(t.SAMPLE_ALPHA_TO_COVERAGE)}function ft(tt){C!==tt&&(tt?t.frontFace(t.CW):t.frontFace(t.CCW),C=tt)}function at(tt){tt!==ld?(j(t.CULL_FACE),tt!==E&&(tt===Ml?t.cullFace(t.BACK):tt===ud?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):J(t.CULL_FACE),E=tt}function xt(tt){tt!==P&&(D&&t.lineWidth(tt),P=tt)}function it(tt,Et,Pt){tt?(j(t.POLYGON_OFFSET_FILL),(A!==Et||T!==Pt)&&(t.polygonOffset(Et,Pt),A=Et,T=Pt)):J(t.POLYGON_OFFSET_FILL)}function St(tt){tt?j(t.SCISSOR_TEST):J(t.SCISSOR_TEST)}function Mt(tt){tt===void 0&&(tt=t.TEXTURE0+q-1),N!==tt&&(t.activeTexture(tt),N=tt)}function Ft(tt,Et,Pt){Pt===void 0&&(N===null?Pt=t.TEXTURE0+q-1:Pt=N);let kt=k[Pt];kt===void 0&&(kt={type:void 0,texture:void 0},k[Pt]=kt),(kt.type!==tt||kt.texture!==Et)&&(N!==Pt&&(t.activeTexture(Pt),N=Pt),t.bindTexture(tt,Et||W[tt]),kt.type=tt,kt.texture=Et)}function X(){const tt=k[N];tt!==void 0&&tt.type!==void 0&&(t.bindTexture(tt.type,null),tt.type=void 0,tt.texture=void 0)}function I(){try{t.compressedTexImage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Q(){try{t.compressedTexImage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function lt(){try{t.texSubImage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function vt(){try{t.texSubImage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function ct(){try{t.compressedTexSubImage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Ut(){try{t.compressedTexSubImage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function At(){try{t.texStorage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function zt(){try{t.texStorage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Dt(){try{t.texImage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Tt(){try{t.texImage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Ot(tt){G.equals(tt)===!1&&(t.scissor(tt.x,tt.y,tt.z,tt.w),G.copy(tt))}function se(tt){B.equals(tt)===!1&&(t.viewport(tt.x,tt.y,tt.z,tt.w),B.copy(tt))}function Jt(tt,Et){let Pt=u.get(Et);Pt===void 0&&(Pt=new WeakMap,u.set(Et,Pt));let kt=Pt.get(tt);kt===void 0&&(kt=t.getUniformBlockIndex(Et,tt.name),Pt.set(tt,kt))}function Nt(tt,Et){const kt=u.get(Et).get(tt);c.get(Et)!==kt&&(t.uniformBlockBinding(Et,kt,tt.__bindingPointIndex),c.set(Et,kt))}function ce(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),i.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),l={},N=null,k={},d={},f=new WeakMap,m=[],g=null,v=!1,p=null,h=null,x=null,b=null,M=null,y=null,w=null,S=new Vt(0,0,0),_=0,L=!1,C=null,E=null,P=null,A=null,T=null,G.set(0,0,t.canvas.width,t.canvas.height),B.set(0,0,t.canvas.width,t.canvas.height),s.reset(),i.reset(),a.reset()}return{buffers:{color:s,depth:i,stencil:a},enable:j,disable:J,bindFramebuffer:$,drawBuffers:F,useProgram:V,setBlending:st,setMaterial:mt,setFlipSided:ft,setCullFace:at,setLineWidth:xt,setPolygonOffset:it,setScissorTest:St,activeTexture:Mt,bindTexture:Ft,unbindTexture:X,compressedTexImage2D:I,compressedTexImage3D:Q,texImage2D:Dt,texImage3D:Tt,updateUBOMapping:Jt,uniformBlockBinding:Nt,texStorage2D:At,texStorage3D:zt,texSubImage2D:lt,texSubImage3D:vt,compressedTexSubImage2D:ct,compressedTexSubImage3D:Ut,scissor:Ot,viewport:se,reset:ce}}function lg(t,n,e,o,r,s,i){const a=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Yt,l=new WeakMap;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(X,I){return m?new OffscreenCanvas(X,I):Jh("canvas")}function v(X,I,Q){let lt=1;const vt=Ft(X);if((vt.width>Q||vt.height>Q)&&(lt=Q/Math.max(vt.width,vt.height)),lt<1)if(typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&X instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&X instanceof ImageBitmap||typeof VideoFrame<"u"&&X instanceof VideoFrame){const ct=Math.floor(lt*vt.width),Ut=Math.floor(lt*vt.height);d===void 0&&(d=g(ct,Ut));const At=I?g(ct,Ut):d;return At.width=ct,At.height=Ut,At.getContext("2d").drawImage(X,0,0,ct,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+ct+"x"+Ut+")."),At}else return"data"in X&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),X;return X}function p(X){return X.generateMipmaps}function h(X){t.generateMipmap(X)}function x(X){return X.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:X.isWebGL3DRenderTarget?t.TEXTURE_3D:X.isWebGLArrayRenderTarget||X.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function b(X,I,Q,lt,vt=!1){if(X!==null){if(t[X]!==void 0)return t[X];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+X+"'")}let ct=I;if(I===t.RED&&(Q===t.FLOAT&&(ct=t.R32F),Q===t.HALF_FLOAT&&(ct=t.R16F),Q===t.UNSIGNED_BYTE&&(ct=t.R8)),I===t.RED_INTEGER&&(Q===t.UNSIGNED_BYTE&&(ct=t.R8UI),Q===t.UNSIGNED_SHORT&&(ct=t.R16UI),Q===t.UNSIGNED_INT&&(ct=t.R32UI),Q===t.BYTE&&(ct=t.R8I),Q===t.SHORT&&(ct=t.R16I),Q===t.INT&&(ct=t.R32I)),I===t.RG&&(Q===t.FLOAT&&(ct=t.RG32F),Q===t.HALF_FLOAT&&(ct=t.RG16F),Q===t.UNSIGNED_BYTE&&(ct=t.RG8)),I===t.RG_INTEGER&&(Q===t.UNSIGNED_BYTE&&(ct=t.RG8UI),Q===t.UNSIGNED_SHORT&&(ct=t.RG16UI),Q===t.UNSIGNED_INT&&(ct=t.RG32UI),Q===t.BYTE&&(ct=t.RG8I),Q===t.SHORT&&(ct=t.RG16I),Q===t.INT&&(ct=t.RG32I)),I===t.RGB_INTEGER&&(Q===t.UNSIGNED_BYTE&&(ct=t.RGB8UI),Q===t.UNSIGNED_SHORT&&(ct=t.RGB16UI),Q===t.UNSIGNED_INT&&(ct=t.RGB32UI),Q===t.BYTE&&(ct=t.RGB8I),Q===t.SHORT&&(ct=t.RGB16I),Q===t.INT&&(ct=t.RGB32I)),I===t.RGBA_INTEGER&&(Q===t.UNSIGNED_BYTE&&(ct=t.RGBA8UI),Q===t.UNSIGNED_SHORT&&(ct=t.RGBA16UI),Q===t.UNSIGNED_INT&&(ct=t.RGBA32UI),Q===t.BYTE&&(ct=t.RGBA8I),Q===t.SHORT&&(ct=t.RGBA16I),Q===t.INT&&(ct=t.RGBA32I)),I===t.RGB&&(Q===t.UNSIGNED_INT_5_9_9_9_REV&&(ct=t.RGB9_E5),Q===t.UNSIGNED_INT_10F_11F_11F_REV&&(ct=t.R11F_G11F_B10F)),I===t.RGBA){const Ut=vt?cu:cn.getTransfer(lt);Q===t.FLOAT&&(ct=t.RGBA32F),Q===t.HALF_FLOAT&&(ct=t.RGBA16F),Q===t.UNSIGNED_BYTE&&(ct=Ut===je?t.SRGB8_ALPHA8:t.RGBA8),Q===t.UNSIGNED_SHORT_4_4_4_4&&(ct=t.RGBA4),Q===t.UNSIGNED_SHORT_5_5_5_1&&(ct=t.RGB5_A1)}return(ct===t.R16F||ct===t.R32F||ct===t.RG16F||ct===t.RG32F||ct===t.RGBA16F||ct===t.RGBA32F)&&n.get("EXT_color_buffer_float"),ct}function M(X,I){let Q;return X?I===null||I===Lr||I===Oa?Q=t.DEPTH24_STENCIL8:I===Mr?Q=t.DEPTH32F_STENCIL8:I===hs&&(Q=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Lr||I===Oa?Q=t.DEPTH_COMPONENT24:I===Mr?Q=t.DEPTH_COMPONENT32F:I===hs&&(Q=t.DEPTH_COMPONENT16),Q}function y(X,I){return p(X)===!0||X.isFramebufferTexture&&X.minFilter!==Da&&X.minFilter!==qn?Math.log2(Math.max(I.width,I.height))+1:X.mipmaps!==void 0&&X.mipmaps.length>0?X.mipmaps.length:X.isCompressedTexture&&Array.isArray(X.image)?I.mipmaps.length:1}function w(X){const I=X.target;I.removeEventListener("dispose",w),_(I),I.isVideoTexture&&l.delete(I)}function S(X){const I=X.target;I.removeEventListener("dispose",S),C(I)}function _(X){const I=o.get(X);if(I.__webglInit===void 0)return;const Q=X.source,lt=f.get(Q);if(lt){const vt=lt[I.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&L(X),Object.keys(lt).length===0&&f.delete(Q)}o.remove(X)}function L(X){const I=o.get(X);t.deleteTexture(I.__webglTexture);const Q=X.source,lt=f.get(Q);delete lt[I.__cacheKey],i.memory.textures--}function C(X){const I=o.get(X);if(X.depthTexture&&(X.depthTexture.dispose(),o.remove(X.depthTexture)),X.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(I.__webglFramebuffer[lt]))for(let vt=0;vt<I.__webglFramebuffer[lt].length;vt++)t.deleteFramebuffer(I.__webglFramebuffer[lt][vt]);else t.deleteFramebuffer(I.__webglFramebuffer[lt]);I.__webglDepthbuffer&&t.deleteRenderbuffer(I.__webglDepthbuffer[lt])}else{if(Array.isArray(I.__webglFramebuffer))for(let lt=0;lt<I.__webglFramebuffer.length;lt++)t.deleteFramebuffer(I.__webglFramebuffer[lt]);else t.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&t.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&t.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let lt=0;lt<I.__webglColorRenderbuffer.length;lt++)I.__webglColorRenderbuffer[lt]&&t.deleteRenderbuffer(I.__webglColorRenderbuffer[lt]);I.__webglDepthRenderbuffer&&t.deleteRenderbuffer(I.__webglDepthRenderbuffer)}const Q=X.textures;for(let lt=0,vt=Q.length;lt<vt;lt++){const ct=o.get(Q[lt]);ct.__webglTexture&&(t.deleteTexture(ct.__webglTexture),i.memory.textures--),o.remove(Q[lt])}o.remove(X)}let E=0;function P(){E=0}function A(){const X=E;return X>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+X+" texture units while this GPU supports only "+r.maxTextures),E+=1,X}function T(X){const I=[];return I.push(X.wrapS),I.push(X.wrapT),I.push(X.wrapR||0),I.push(X.magFilter),I.push(X.minFilter),I.push(X.anisotropy),I.push(X.internalFormat),I.push(X.format),I.push(X.type),I.push(X.generateMipmaps),I.push(X.premultiplyAlpha),I.push(X.flipY),I.push(X.unpackAlignment),I.push(X.colorSpace),I.join()}function q(X,I){const Q=o.get(X);if(X.isVideoTexture&&St(X),X.isRenderTargetTexture===!1&&X.isExternalTexture!==!0&&X.version>0&&Q.__version!==X.version){const lt=X.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(Q,X,I);return}}else X.isExternalTexture&&(Q.__webglTexture=X.sourceTexture?X.sourceTexture:null);e.bindTexture(t.TEXTURE_2D,Q.__webglTexture,t.TEXTURE0+I)}function D(X,I){const Q=o.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&Q.__version!==X.version){W(Q,X,I);return}e.bindTexture(t.TEXTURE_2D_ARRAY,Q.__webglTexture,t.TEXTURE0+I)}function R(X,I){const Q=o.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&Q.__version!==X.version){W(Q,X,I);return}e.bindTexture(t.TEXTURE_3D,Q.__webglTexture,t.TEXTURE0+I)}function z(X,I){const Q=o.get(X);if(X.version>0&&Q.__version!==X.version){j(Q,X,I);return}e.bindTexture(t.TEXTURE_CUBE_MAP,Q.__webglTexture,t.TEXTURE0+I)}const N={[ro]:t.REPEAT,[W0]:t.CLAMP_TO_EDGE,[B0]:t.MIRRORED_REPEAT},k={[Da]:t.NEAREST,[j0]:t.NEAREST_MIPMAP_NEAREST,[es]:t.NEAREST_MIPMAP_LINEAR,[qn]:t.LINEAR,[si]:t.LINEAR_MIPMAP_NEAREST,[Hn]:t.LINEAR_MIPMAP_LINEAR},O={[Q0]:t.NEVER,[$0]:t.ALWAYS,[Z0]:t.LESS,[$l]:t.LEQUAL,[J0]:t.EQUAL,[Y0]:t.GEQUAL,[V0]:t.GREATER,[X0]:t.NOTEQUAL};function K(X,I){if(I.type===Mr&&n.has("OES_texture_float_linear")===!1&&(I.magFilter===qn||I.magFilter===si||I.magFilter===es||I.magFilter===Hn||I.minFilter===qn||I.minFilter===si||I.minFilter===es||I.minFilter===Hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(X,t.TEXTURE_WRAP_S,N[I.wrapS]),t.texParameteri(X,t.TEXTURE_WRAP_T,N[I.wrapT]),(X===t.TEXTURE_3D||X===t.TEXTURE_2D_ARRAY)&&t.texParameteri(X,t.TEXTURE_WRAP_R,N[I.wrapR]),t.texParameteri(X,t.TEXTURE_MAG_FILTER,k[I.magFilter]),t.texParameteri(X,t.TEXTURE_MIN_FILTER,k[I.minFilter]),I.compareFunction&&(t.texParameteri(X,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(X,t.TEXTURE_COMPARE_FUNC,O[I.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Da||I.minFilter!==es&&I.minFilter!==Hn||I.type===Mr&&n.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||o.get(I).__currentAnisotropy){const Q=n.get("EXT_texture_filter_anisotropic");t.texParameterf(X,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,r.getMaxAnisotropy())),o.get(I).__currentAnisotropy=I.anisotropy}}}function G(X,I){let Q=!1;X.__webglInit===void 0&&(X.__webglInit=!0,I.addEventListener("dispose",w));const lt=I.source;let vt=f.get(lt);vt===void 0&&(vt={},f.set(lt,vt));const ct=T(I);if(ct!==X.__cacheKey){vt[ct]===void 0&&(vt[ct]={texture:t.createTexture(),usedTimes:0},i.memory.textures++,Q=!0),vt[ct].usedTimes++;const Ut=vt[X.__cacheKey];Ut!==void 0&&(vt[X.__cacheKey].usedTimes--,Ut.usedTimes===0&&L(I)),X.__cacheKey=ct,X.__webglTexture=vt[ct].texture}return Q}function B(X,I,Q){return Math.floor(Math.floor(X/Q)/I)}function Y(X,I,Q,lt){const ct=X.updateRanges;if(ct.length===0)e.texSubImage2D(t.TEXTURE_2D,0,0,0,I.width,I.height,Q,lt,I.data);else{ct.sort((Tt,Ot)=>Tt.start-Ot.start);let Ut=0;for(let Tt=1;Tt<ct.length;Tt++){const Ot=ct[Ut],se=ct[Tt],Jt=Ot.start+Ot.count,Nt=B(se.start,I.width,4),ce=B(Ot.start,I.width,4);se.start<=Jt+1&&Nt===ce&&B(se.start+se.count-1,I.width,4)===Nt?Ot.count=Math.max(Ot.count,se.start+se.count-Ot.start):(++Ut,ct[Ut]=se)}ct.length=Ut+1;const At=t.getParameter(t.UNPACK_ROW_LENGTH),zt=t.getParameter(t.UNPACK_SKIP_PIXELS),Dt=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,I.width);for(let Tt=0,Ot=ct.length;Tt<Ot;Tt++){const se=ct[Tt],Jt=Math.floor(se.start/4),Nt=Math.ceil(se.count/4),ce=Jt%I.width,tt=Math.floor(Jt/I.width),Et=Nt,Pt=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(t.UNPACK_SKIP_ROWS,tt),e.texSubImage2D(t.TEXTURE_2D,0,ce,tt,Et,Pt,Q,lt,I.data)}X.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,At),t.pixelStorei(t.UNPACK_SKIP_PIXELS,zt),t.pixelStorei(t.UNPACK_SKIP_ROWS,Dt)}}function W(X,I,Q){let lt=t.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(lt=t.TEXTURE_2D_ARRAY),I.isData3DTexture&&(lt=t.TEXTURE_3D);const vt=G(X,I),ct=I.source;e.bindTexture(lt,X.__webglTexture,t.TEXTURE0+Q);const Ut=o.get(ct);if(ct.version!==Ut.__version||vt===!0){e.activeTexture(t.TEXTURE0+Q);const At=cn.getPrimaries(cn.workingColorSpace),zt=I.colorSpace===uo?null:cn.getPrimaries(I.colorSpace),Dt=I.colorSpace===uo||At===zt?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,I.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let Tt=v(I.image,!1,r.maxTextureSize);Tt=Mt(I,Tt);const Ot=s.convert(I.format,I.colorSpace),se=s.convert(I.type);let Jt=b(I.internalFormat,Ot,se,I.colorSpace,I.isVideoTexture);K(lt,I);let Nt;const ce=I.mipmaps,tt=I.isVideoTexture!==!0,Et=Ut.__version===void 0||vt===!0,Pt=ct.dataReady,kt=y(I,Tt);if(I.isDepthTexture)Jt=M(I.format===ds,I.type),Et&&(tt?e.texStorage2D(t.TEXTURE_2D,1,Jt,Tt.width,Tt.height):e.texImage2D(t.TEXTURE_2D,0,Jt,Tt.width,Tt.height,0,Ot,se,null));else if(I.isDataTexture)if(ce.length>0){tt&&Et&&e.texStorage2D(t.TEXTURE_2D,kt,Jt,ce[0].width,ce[0].height);for(let wt=0,bt=ce.length;wt<bt;wt++)Nt=ce[wt],tt?Pt&&e.texSubImage2D(t.TEXTURE_2D,wt,0,0,Nt.width,Nt.height,Ot,se,Nt.data):e.texImage2D(t.TEXTURE_2D,wt,Jt,Nt.width,Nt.height,0,Ot,se,Nt.data);I.generateMipmaps=!1}else tt?(Et&&e.texStorage2D(t.TEXTURE_2D,kt,Jt,Tt.width,Tt.height),Pt&&Y(I,Tt,Ot,se)):e.texImage2D(t.TEXTURE_2D,0,Jt,Tt.width,Tt.height,0,Ot,se,Tt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){tt&&Et&&e.texStorage3D(t.TEXTURE_2D_ARRAY,kt,Jt,ce[0].width,ce[0].height,Tt.depth);for(let wt=0,bt=ce.length;wt<bt;wt++)if(Nt=ce[wt],I.format!==to)if(Ot!==null)if(tt){if(Pt)if(I.layerUpdates.size>0){const ee=Ou(Nt.width,Nt.height,I.format,I.type);for(const Z of I.layerUpdates){const nt=Nt.data.subarray(Z*ee/Nt.data.BYTES_PER_ELEMENT,(Z+1)*ee/Nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,wt,0,0,Z,Nt.width,Nt.height,1,Ot,nt)}I.clearLayerUpdates()}else e.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,wt,0,0,0,Nt.width,Nt.height,Tt.depth,Ot,Nt.data)}else e.compressedTexImage3D(t.TEXTURE_2D_ARRAY,wt,Jt,Nt.width,Nt.height,Tt.depth,0,Nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?Pt&&e.texSubImage3D(t.TEXTURE_2D_ARRAY,wt,0,0,0,Nt.width,Nt.height,Tt.depth,Ot,se,Nt.data):e.texImage3D(t.TEXTURE_2D_ARRAY,wt,Jt,Nt.width,Nt.height,Tt.depth,0,Ot,se,Nt.data)}else{tt&&Et&&e.texStorage2D(t.TEXTURE_2D,kt,Jt,ce[0].width,ce[0].height);for(let wt=0,bt=ce.length;wt<bt;wt++)Nt=ce[wt],I.format!==to?Ot!==null?tt?Pt&&e.compressedTexSubImage2D(t.TEXTURE_2D,wt,0,0,Nt.width,Nt.height,Ot,Nt.data):e.compressedTexImage2D(t.TEXTURE_2D,wt,Jt,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?Pt&&e.texSubImage2D(t.TEXTURE_2D,wt,0,0,Nt.width,Nt.height,Ot,se,Nt.data):e.texImage2D(t.TEXTURE_2D,wt,Jt,Nt.width,Nt.height,0,Ot,se,Nt.data)}else if(I.isDataArrayTexture)if(tt){if(Et&&e.texStorage3D(t.TEXTURE_2D_ARRAY,kt,Jt,Tt.width,Tt.height,Tt.depth),Pt)if(I.layerUpdates.size>0){const wt=Ou(Tt.width,Tt.height,I.format,I.type);for(const bt of I.layerUpdates){const ee=Tt.data.subarray(bt*wt/Tt.data.BYTES_PER_ELEMENT,(bt+1)*wt/Tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,bt,Tt.width,Tt.height,1,Ot,se,ee)}I.clearLayerUpdates()}else e.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,Ot,se,Tt.data)}else e.texImage3D(t.TEXTURE_2D_ARRAY,0,Jt,Tt.width,Tt.height,Tt.depth,0,Ot,se,Tt.data);else if(I.isData3DTexture)tt?(Et&&e.texStorage3D(t.TEXTURE_3D,kt,Jt,Tt.width,Tt.height,Tt.depth),Pt&&e.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,Ot,se,Tt.data)):e.texImage3D(t.TEXTURE_3D,0,Jt,Tt.width,Tt.height,Tt.depth,0,Ot,se,Tt.data);else if(I.isFramebufferTexture){if(Et)if(tt)e.texStorage2D(t.TEXTURE_2D,kt,Jt,Tt.width,Tt.height);else{let wt=Tt.width,bt=Tt.height;for(let ee=0;ee<kt;ee++)e.texImage2D(t.TEXTURE_2D,ee,Jt,wt,bt,0,Ot,se,null),wt>>=1,bt>>=1}}else if(ce.length>0){if(tt&&Et){const wt=Ft(ce[0]);e.texStorage2D(t.TEXTURE_2D,kt,Jt,wt.width,wt.height)}for(let wt=0,bt=ce.length;wt<bt;wt++)Nt=ce[wt],tt?Pt&&e.texSubImage2D(t.TEXTURE_2D,wt,0,0,Ot,se,Nt):e.texImage2D(t.TEXTURE_2D,wt,Jt,Ot,se,Nt);I.generateMipmaps=!1}else if(tt){if(Et){const wt=Ft(Tt);e.texStorage2D(t.TEXTURE_2D,kt,Jt,wt.width,wt.height)}Pt&&e.texSubImage2D(t.TEXTURE_2D,0,0,0,Ot,se,Tt)}else e.texImage2D(t.TEXTURE_2D,0,Jt,Ot,se,Tt);p(I)&&h(lt),Ut.__version=ct.version,I.onUpdate&&I.onUpdate(I)}X.__version=I.version}function j(X,I,Q){if(I.image.length!==6)return;const lt=G(X,I),vt=I.source;e.bindTexture(t.TEXTURE_CUBE_MAP,X.__webglTexture,t.TEXTURE0+Q);const ct=o.get(vt);if(vt.version!==ct.__version||lt===!0){e.activeTexture(t.TEXTURE0+Q);const Ut=cn.getPrimaries(cn.workingColorSpace),At=I.colorSpace===uo?null:cn.getPrimaries(I.colorSpace),zt=I.colorSpace===uo||Ut===At?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,I.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);const Dt=I.isCompressedTexture||I.image[0].isCompressedTexture,Tt=I.image[0]&&I.image[0].isDataTexture,Ot=[];for(let bt=0;bt<6;bt++)!Dt&&!Tt?Ot[bt]=v(I.image[bt],!0,r.maxCubemapSize):Ot[bt]=Tt?I.image[bt].image:I.image[bt],Ot[bt]=Mt(I,Ot[bt]);const se=Ot[0],Jt=s.convert(I.format,I.colorSpace),Nt=s.convert(I.type),ce=b(I.internalFormat,Jt,Nt,I.colorSpace),tt=I.isVideoTexture!==!0,Et=ct.__version===void 0||lt===!0,Pt=vt.dataReady;let kt=y(I,se);K(t.TEXTURE_CUBE_MAP,I);let wt;if(Dt){tt&&Et&&e.texStorage2D(t.TEXTURE_CUBE_MAP,kt,ce,se.width,se.height);for(let bt=0;bt<6;bt++){wt=Ot[bt].mipmaps;for(let ee=0;ee<wt.length;ee++){const Z=wt[ee];I.format!==to?Jt!==null?tt?Pt&&e.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ee,0,0,Z.width,Z.height,Jt,Z.data):e.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ee,ce,Z.width,Z.height,0,Z.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?Pt&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ee,0,0,Z.width,Z.height,Jt,Nt,Z.data):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ee,ce,Z.width,Z.height,0,Jt,Nt,Z.data)}}}else{if(wt=I.mipmaps,tt&&Et){wt.length>0&&kt++;const bt=Ft(Ot[0]);e.texStorage2D(t.TEXTURE_CUBE_MAP,kt,ce,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Tt){tt?Pt&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Ot[bt].width,Ot[bt].height,Jt,Nt,Ot[bt].data):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ce,Ot[bt].width,Ot[bt].height,0,Jt,Nt,Ot[bt].data);for(let ee=0;ee<wt.length;ee++){const nt=wt[ee].image[bt].image;tt?Pt&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ee+1,0,0,nt.width,nt.height,Jt,Nt,nt.data):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ee+1,ce,nt.width,nt.height,0,Jt,Nt,nt.data)}}else{tt?Pt&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Jt,Nt,Ot[bt]):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ce,Jt,Nt,Ot[bt]);for(let ee=0;ee<wt.length;ee++){const Z=wt[ee];tt?Pt&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ee+1,0,0,Jt,Nt,Z.image[bt]):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ee+1,ce,Jt,Nt,Z.image[bt])}}}p(I)&&h(t.TEXTURE_CUBE_MAP),ct.__version=vt.version,I.onUpdate&&I.onUpdate(I)}X.__version=I.version}function J(X,I,Q,lt,vt,ct){const Ut=s.convert(Q.format,Q.colorSpace),At=s.convert(Q.type),zt=b(Q.internalFormat,Ut,At,Q.colorSpace),Dt=o.get(I),Tt=o.get(Q);if(Tt.__renderTarget=I,!Dt.__hasExternalTextures){const Ot=Math.max(1,I.width>>ct),se=Math.max(1,I.height>>ct);vt===t.TEXTURE_3D||vt===t.TEXTURE_2D_ARRAY?e.texImage3D(vt,ct,zt,Ot,se,I.depth,0,Ut,At,null):e.texImage2D(vt,ct,zt,Ot,se,0,Ut,At,null)}e.bindFramebuffer(t.FRAMEBUFFER,X),it(I)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,lt,vt,Tt.__webglTexture,0,xt(I)):(vt===t.TEXTURE_2D||vt>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,lt,vt,Tt.__webglTexture,ct),e.bindFramebuffer(t.FRAMEBUFFER,null)}function $(X,I,Q){if(t.bindRenderbuffer(t.RENDERBUFFER,X),I.depthBuffer){const lt=I.depthTexture,vt=lt&&lt.isDepthTexture?lt.type:null,ct=M(I.stencilBuffer,vt),Ut=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,At=xt(I);it(I)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,At,ct,I.width,I.height):Q?t.renderbufferStorageMultisample(t.RENDERBUFFER,At,ct,I.width,I.height):t.renderbufferStorage(t.RENDERBUFFER,ct,I.width,I.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Ut,t.RENDERBUFFER,X)}else{const lt=I.textures;for(let vt=0;vt<lt.length;vt++){const ct=lt[vt],Ut=s.convert(ct.format,ct.colorSpace),At=s.convert(ct.type),zt=b(ct.internalFormat,Ut,At,ct.colorSpace),Dt=xt(I);Q&&it(I)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Dt,zt,I.width,I.height):it(I)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Dt,zt,I.width,I.height):t.renderbufferStorage(t.RENDERBUFFER,zt,I.width,I.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function F(X,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(t.FRAMEBUFFER,X),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const lt=o.get(I.depthTexture);lt.__renderTarget=I,(!lt.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),q(I.depthTexture,0);const vt=lt.__webglTexture,ct=xt(I);if(I.depthTexture.format===Vi)it(I)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,vt,0,ct):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,vt,0);else if(I.depthTexture.format===ds)it(I)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,vt,0,ct):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,vt,0);else throw new Error("Unknown depthTexture format")}function V(X){const I=o.get(X),Q=X.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==X.depthTexture){const lt=X.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),lt){const vt=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,lt.removeEventListener("dispose",vt)};lt.addEventListener("dispose",vt),I.__depthDisposeCallback=vt}I.__boundDepthTexture=lt}if(X.depthTexture&&!I.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");const lt=X.texture.mipmaps;lt&&lt.length>0?F(I.__webglFramebuffer[0],X):F(I.__webglFramebuffer,X)}else if(Q){I.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(t.FRAMEBUFFER,I.__webglFramebuffer[lt]),I.__webglDepthbuffer[lt]===void 0)I.__webglDepthbuffer[lt]=t.createRenderbuffer(),$(I.__webglDepthbuffer[lt],X,!1);else{const vt=X.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ct=I.__webglDepthbuffer[lt];t.bindRenderbuffer(t.RENDERBUFFER,ct),t.framebufferRenderbuffer(t.FRAMEBUFFER,vt,t.RENDERBUFFER,ct)}}else{const lt=X.texture.mipmaps;if(lt&&lt.length>0?e.bindFramebuffer(t.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(t.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=t.createRenderbuffer(),$(I.__webglDepthbuffer,X,!1);else{const vt=X.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ct=I.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ct),t.framebufferRenderbuffer(t.FRAMEBUFFER,vt,t.RENDERBUFFER,ct)}}e.bindFramebuffer(t.FRAMEBUFFER,null)}function ot(X,I,Q){const lt=o.get(X);I!==void 0&&J(lt.__webglFramebuffer,X,X.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),Q!==void 0&&V(X)}function U(X){const I=X.texture,Q=o.get(X),lt=o.get(I);X.addEventListener("dispose",S);const vt=X.textures,ct=X.isWebGLCubeRenderTarget===!0,Ut=vt.length>1;if(Ut||(lt.__webglTexture===void 0&&(lt.__webglTexture=t.createTexture()),lt.__version=I.version,i.memory.textures++),ct){Q.__webglFramebuffer=[];for(let At=0;At<6;At++)if(I.mipmaps&&I.mipmaps.length>0){Q.__webglFramebuffer[At]=[];for(let zt=0;zt<I.mipmaps.length;zt++)Q.__webglFramebuffer[At][zt]=t.createFramebuffer()}else Q.__webglFramebuffer[At]=t.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){Q.__webglFramebuffer=[];for(let At=0;At<I.mipmaps.length;At++)Q.__webglFramebuffer[At]=t.createFramebuffer()}else Q.__webglFramebuffer=t.createFramebuffer();if(Ut)for(let At=0,zt=vt.length;At<zt;At++){const Dt=o.get(vt[At]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=t.createTexture(),i.memory.textures++)}if(X.samples>0&&it(X)===!1){Q.__webglMultisampledFramebuffer=t.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(t.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let At=0;At<vt.length;At++){const zt=vt[At];Q.__webglColorRenderbuffer[At]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,Q.__webglColorRenderbuffer[At]);const Dt=s.convert(zt.format,zt.colorSpace),Tt=s.convert(zt.type),Ot=b(zt.internalFormat,Dt,Tt,zt.colorSpace,X.isXRRenderTarget===!0),se=xt(X);t.renderbufferStorageMultisample(t.RENDERBUFFER,se,Ot,X.width,X.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+At,t.RENDERBUFFER,Q.__webglColorRenderbuffer[At])}t.bindRenderbuffer(t.RENDERBUFFER,null),X.depthBuffer&&(Q.__webglDepthRenderbuffer=t.createRenderbuffer(),$(Q.__webglDepthRenderbuffer,X,!0)),e.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ct){e.bindTexture(t.TEXTURE_CUBE_MAP,lt.__webglTexture),K(t.TEXTURE_CUBE_MAP,I);for(let At=0;At<6;At++)if(I.mipmaps&&I.mipmaps.length>0)for(let zt=0;zt<I.mipmaps.length;zt++)J(Q.__webglFramebuffer[At][zt],X,I,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+At,zt);else J(Q.__webglFramebuffer[At],X,I,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);p(I)&&h(t.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let At=0,zt=vt.length;At<zt;At++){const Dt=vt[At],Tt=o.get(Dt);let Ot=t.TEXTURE_2D;(X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(Ot=X.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),e.bindTexture(Ot,Tt.__webglTexture),K(Ot,Dt),J(Q.__webglFramebuffer,X,Dt,t.COLOR_ATTACHMENT0+At,Ot,0),p(Dt)&&h(Ot)}e.unbindTexture()}else{let At=t.TEXTURE_2D;if((X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(At=X.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),e.bindTexture(At,lt.__webglTexture),K(At,I),I.mipmaps&&I.mipmaps.length>0)for(let zt=0;zt<I.mipmaps.length;zt++)J(Q.__webglFramebuffer[zt],X,I,t.COLOR_ATTACHMENT0,At,zt);else J(Q.__webglFramebuffer,X,I,t.COLOR_ATTACHMENT0,At,0);p(I)&&h(At),e.unbindTexture()}X.depthBuffer&&V(X)}function st(X){const I=X.textures;for(let Q=0,lt=I.length;Q<lt;Q++){const vt=I[Q];if(p(vt)){const ct=x(X),Ut=o.get(vt).__webglTexture;e.bindTexture(ct,Ut),h(ct),e.unbindTexture()}}}const mt=[],ft=[];function at(X){if(X.samples>0){if(it(X)===!1){const I=X.textures,Q=X.width,lt=X.height;let vt=t.COLOR_BUFFER_BIT;const ct=X.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ut=o.get(X),At=I.length>1;if(At)for(let Dt=0;Dt<I.length;Dt++)e.bindFramebuffer(t.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Dt,t.RENDERBUFFER,null),e.bindFramebuffer(t.FRAMEBUFFER,Ut.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Dt,t.TEXTURE_2D,null,0);e.bindFramebuffer(t.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);const zt=X.texture.mipmaps;zt&&zt.length>0?e.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Dt=0;Dt<I.length;Dt++){if(X.resolveDepthBuffer&&(X.depthBuffer&&(vt|=t.DEPTH_BUFFER_BIT),X.stencilBuffer&&X.resolveStencilBuffer&&(vt|=t.STENCIL_BUFFER_BIT)),At){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ut.__webglColorRenderbuffer[Dt]);const Tt=o.get(I[Dt]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Tt,0)}t.blitFramebuffer(0,0,Q,lt,0,0,Q,lt,vt,t.NEAREST),c===!0&&(mt.length=0,ft.length=0,mt.push(t.COLOR_ATTACHMENT0+Dt),X.depthBuffer&&X.resolveDepthBuffer===!1&&(mt.push(ct),ft.push(ct),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,ft)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,mt))}if(e.bindFramebuffer(t.READ_FRAMEBUFFER,null),e.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),At)for(let Dt=0;Dt<I.length;Dt++){e.bindFramebuffer(t.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Dt,t.RENDERBUFFER,Ut.__webglColorRenderbuffer[Dt]);const Tt=o.get(I[Dt]).__webglTexture;e.bindFramebuffer(t.FRAMEBUFFER,Ut.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Dt,t.TEXTURE_2D,Tt,0)}e.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(X.depthBuffer&&X.resolveDepthBuffer===!1&&c){const I=X.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[I])}}}function xt(X){return Math.min(r.maxSamples,X.samples)}function it(X){const I=o.get(X);return X.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function St(X){const I=i.render.frame;l.get(X)!==I&&(l.set(X,I),X.update())}function Mt(X,I){const Q=X.colorSpace,lt=X.format,vt=X.type;return X.isCompressedTexture===!0||X.isVideoTexture===!0||Q!==Ls&&Q!==uo&&(cn.getTransfer(Q)===je?(lt!==to||vt!==oo)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),I}function Ft(X){return typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement?(u.width=X.naturalWidth||X.width,u.height=X.naturalHeight||X.height):typeof VideoFrame<"u"&&X instanceof VideoFrame?(u.width=X.displayWidth,u.height=X.displayHeight):(u.width=X.width,u.height=X.height),u}this.allocateTextureUnit=A,this.resetTextureUnits=P,this.setTexture2D=q,this.setTexture2DArray=D,this.setTexture3D=R,this.setTextureCube=z,this.rebindTextures=ot,this.setupRenderTarget=U,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=V,this.setupFrameBufferTexture=J,this.useMultisampledRTT=it}function Xd(t,n){function e(o,r=uo){let s;const i=cn.getTransfer(r);if(o===oo)return t.UNSIGNED_BYTE;if(o===Ql)return t.UNSIGNED_SHORT_4_4_4_4;if(o===tu)return t.UNSIGNED_SHORT_5_5_5_1;if(o===od)return t.UNSIGNED_INT_5_9_9_9_REV;if(o===rd)return t.UNSIGNED_INT_10F_11F_11F_REV;if(o===ad)return t.BYTE;if(o===sd)return t.SHORT;if(o===hs)return t.UNSIGNED_SHORT;if(o===nu)return t.INT;if(o===Lr)return t.UNSIGNED_INT;if(o===Mr)return t.FLOAT;if(o===Jo)return t.HALF_FLOAT;if(o===id)return t.ALPHA;if(o===cd)return t.RGB;if(o===to)return t.RGBA;if(o===Vi)return t.DEPTH_COMPONENT;if(o===ds)return t.DEPTH_STENCIL;if(o===_i)return t.RED;if(o===ou)return t.RED_INTEGER;if(o===Ji)return t.RG;if(o===ru)return t.RG_INTEGER;if(o===au)return t.RGBA_INTEGER;if(o===ii||o===ci||o===li||o===ui)if(i===je)if(s=n.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(o===ii)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(o===ci)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(o===li)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(o===ui)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=n.get("WEBGL_compressed_texture_s3tc"),s!==null){if(o===ii)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(o===ci)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(o===li)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(o===ui)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(o===Wc||o===jc||o===Xc||o===Vc)if(s=n.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(o===Wc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(o===jc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(o===Xc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(o===Vc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(o===Yc||o===Jc||o===Zc)if(s=n.get("WEBGL_compressed_texture_etc"),s!==null){if(o===Yc||o===Jc)return i===je?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(o===Zc)return i===je?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(o===$c||o===Qc||o===tl||o===el||o===nl||o===ol||o===rl||o===al||o===sl||o===il||o===cl||o===ll||o===ul||o===fl)if(s=n.get("WEBGL_compressed_texture_astc"),s!==null){if(o===$c)return i===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(o===Qc)return i===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(o===tl)return i===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(o===el)return i===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(o===nl)return i===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(o===ol)return i===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(o===rl)return i===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(o===al)return i===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(o===sl)return i===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(o===il)return i===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(o===cl)return i===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(o===ll)return i===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(o===ul)return i===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(o===fl)return i===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(o===dl||o===hl||o===pl)if(s=n.get("EXT_texture_compression_bptc"),s!==null){if(o===dl)return i===je?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(o===hl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(o===pl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(o===ml||o===vl||o===gl||o===xl)if(s=n.get("EXT_texture_compression_rgtc"),s!==null){if(o===ml)return s.COMPRESSED_RED_RGTC1_EXT;if(o===vl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(o===gl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(o===xl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return o===Oa?t.UNSIGNED_INT_24_8:t[o]!==void 0?t[o]:null}return{convert:e}}const ug=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fg=`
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

}`;class dg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,e){if(this.texture===null){const o=new eu(n.texture);(n.depthNear!==e.depthNear||n.depthFar!==e.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=o}}getMesh(n){if(this.texture!==null&&this.mesh===null){const e=n.cameras[0].viewport,o=new wn({vertexShader:ug,fragmentShader:fg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new Do(20,20),o)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hg extends L0{constructor(n,e){super();const o=this;let r=null,s=1,i=null,a="local-floor",c=1,u=null,l=null,d=null,f=null,m=null,g=null;const v=typeof XRWebGLBinding<"u",p=new dg,h={},x=e.getContextAttributes();let b=null,M=null;const y=[],w=[],S=new Yt;let _=null;const L=new fr;L.viewport=new gn;const C=new fr;C.viewport=new gn;const E=[L,C],P=new C0;let A=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let j=y[W];return j===void 0&&(j=new ai,y[W]=j),j.getTargetRaySpace()},this.getControllerGrip=function(W){let j=y[W];return j===void 0&&(j=new ai,y[W]=j),j.getGripSpace()},this.getHand=function(W){let j=y[W];return j===void 0&&(j=new ai,y[W]=j),j.getHandSpace()};function q(W){const j=w.indexOf(W.inputSource);if(j===-1)return;const J=y[j];J!==void 0&&(J.update(W.inputSource,W.frame,u||i),J.dispatchEvent({type:W.type,data:W.inputSource}))}function D(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",R);for(let W=0;W<y.length;W++){const j=w[W];j!==null&&(w[W]=null,y[W].disconnect(j))}A=null,T=null,p.reset();for(const W in h)delete h[W];n.setRenderTarget(b),m=null,f=null,d=null,r=null,M=null,Y.stop(),o.isPresenting=!1,n.setPixelRatio(_),n.setSize(S.width,S.height,!1),o.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,o.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,o.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||i},this.setReferenceSpace=function(W){u=W},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(r,e)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(b=n.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",D),r.addEventListener("inputsourceschange",R),x.xrCompatible!==!0&&await e.makeXRCompatible(),_=n.getPixelRatio(),n.getSize(S),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,$=null,F=null;x.depth&&(F=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=x.stencil?ds:Vi,$=x.stencil?Oa:Lr);const V={colorFormat:e.RGBA8,depthFormat:F,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(V),r.updateRenderState({layers:[f]}),n.setPixelRatio(1),n.setSize(f.textureWidth,f.textureHeight,!1),M=new Ao(f.textureWidth,f.textureHeight,{format:to,type:oo,depthTexture:new Cs(f.textureWidth,f.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:x.stencil,colorSpace:n.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const J={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,J),r.updateRenderState({baseLayer:m}),n.setPixelRatio(1),n.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Ao(m.framebufferWidth,m.framebufferHeight,{format:to,type:oo,colorSpace:n.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),u=null,i=await r.requestReferenceSpace(a),Y.setContext(r),Y.start(),o.isPresenting=!0,o.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function R(W){for(let j=0;j<W.removed.length;j++){const J=W.removed[j],$=w.indexOf(J);$>=0&&(w[$]=null,y[$].disconnect(J))}for(let j=0;j<W.added.length;j++){const J=W.added[j];let $=w.indexOf(J);if($===-1){for(let V=0;V<y.length;V++)if(V>=w.length){w.push(J),$=V;break}else if(w[V]===null){w[V]=J,$=V;break}if($===-1)break}const F=y[$];F&&F.connect(J)}}const z=new pt,N=new pt;function k(W,j,J){z.setFromMatrixPosition(j.matrixWorld),N.setFromMatrixPosition(J.matrixWorld);const $=z.distanceTo(N),F=j.projectionMatrix.elements,V=J.projectionMatrix.elements,ot=F[14]/(F[10]-1),U=F[14]/(F[10]+1),st=(F[9]+1)/F[5],mt=(F[9]-1)/F[5],ft=(F[8]-1)/F[0],at=(V[8]+1)/V[0],xt=ot*ft,it=ot*at,St=$/(-ft+at),Mt=St*-ft;if(j.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Mt),W.translateZ(St),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),F[10]===-1)W.projectionMatrix.copy(j.projectionMatrix),W.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const Ft=ot+St,X=U+St,I=xt-Mt,Q=it+($-Mt),lt=st*U/X*Ft,vt=mt*U/X*Ft;W.projectionMatrix.makePerspective(I,Q,lt,vt,Ft,X),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function O(W,j){j===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(j.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let j=W.near,J=W.far;p.texture!==null&&(p.depthNear>0&&(j=p.depthNear),p.depthFar>0&&(J=p.depthFar)),P.near=C.near=L.near=j,P.far=C.far=L.far=J,(A!==P.near||T!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),A=P.near,T=P.far),P.layers.mask=W.layers.mask|6,L.layers.mask=P.layers.mask&3,C.layers.mask=P.layers.mask&5;const $=W.parent,F=P.cameras;O(P,$);for(let V=0;V<F.length;V++)O(F[V],$);F.length===2?k(P,L,C):P.projectionMatrix.copy(L.projectionMatrix),K(W,P,$)};function K(W,j,J){J===null?W.matrix.copy(j.matrixWorld):(W.matrix.copy(J.matrixWorld),W.matrix.invert(),W.matrix.multiply(j.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(j.projectionMatrix),W.projectionMatrixInverse.copy(j.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Vh*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(W){c=W,f!==null&&(f.fixedFoveation=W),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(W){return h[W]};let G=null;function B(W,j){if(l=j.getViewerPose(u||i),g=j,l!==null){const J=l.views;m!==null&&(n.setRenderTargetFramebuffer(M,m.framebuffer),n.setRenderTarget(M));let $=!1;J.length!==P.cameras.length&&(P.cameras.length=0,$=!0);for(let U=0;U<J.length;U++){const st=J[U];let mt=null;if(m!==null)mt=m.getViewport(st);else{const at=d.getViewSubImage(f,st);mt=at.viewport,U===0&&(n.setRenderTargetTextures(M,at.colorTexture,at.depthStencilTexture),n.setRenderTarget(M))}let ft=E[U];ft===void 0&&(ft=new fr,ft.layers.enable(U),ft.viewport=new gn,E[U]=ft),ft.matrix.fromArray(st.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(st.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(mt.x,mt.y,mt.width,mt.height),U===0&&(P.matrix.copy(ft.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),$===!0&&P.cameras.push(ft)}const F=r.enabledFeatures;if(F&&F.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){d=o.getBinding();const U=d.getDepthInformation(J[0]);U&&U.isValid&&U.texture&&p.init(U,r.renderState)}if(F&&F.includes("camera-access")&&v){n.state.unbindTexture(),d=o.getBinding();for(let U=0;U<J.length;U++){const st=J[U].camera;if(st){let mt=h[st];mt||(mt=new eu,h[st]=mt);const ft=d.getCameraImage(st);mt.sourceTexture=ft}}}}for(let J=0;J<y.length;J++){const $=w[J],F=y[J];$!==null&&F!==void 0&&F.update($,j,u||i)}G&&G(W,j),j.detectedPlanes&&o.dispatchEvent({type:"planesdetected",data:j}),g=null}const Y=new Fd;Y.setAnimationLoop(B),this.setAnimationLoop=function(W){G=W},this.dispose=function(){}}}const zr=new iu,pg=new Ee;function mg(t,n){function e(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function o(p,h){h.color.getRGB(p.fogColor.value,pd(t)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function r(p,h,x,b,M){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(p,h):h.isMeshToonMaterial?(s(p,h),d(p,h)):h.isMeshPhongMaterial?(s(p,h),l(p,h)):h.isMeshStandardMaterial?(s(p,h),f(p,h),h.isMeshPhysicalMaterial&&m(p,h,M)):h.isMeshMatcapMaterial?(s(p,h),g(p,h)):h.isMeshDepthMaterial?s(p,h):h.isMeshDistanceMaterial?(s(p,h),v(p,h)):h.isMeshNormalMaterial?s(p,h):h.isLineBasicMaterial?(i(p,h),h.isLineDashedMaterial&&a(p,h)):h.isPointsMaterial?c(p,h,x,b):h.isSpriteMaterial?u(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,e(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===eo&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,e(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===eo&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,e(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,e(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const x=n.get(h),b=x.envMap,M=x.envMapRotation;b&&(p.envMap.value=b,zr.copy(M),zr.x*=-1,zr.y*=-1,zr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(zr.y*=-1,zr.z*=-1),p.envMapRotation.value.setFromMatrix4(pg.makeRotationFromEuler(zr)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,p.aoMapTransform))}function i(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform))}function a(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function c(p,h,x,b){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*x,p.scale.value=b*.5,h.map&&(p.map.value=h.map,e(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function l(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function d(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function f(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,x){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===eo&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function v(p,h){const x=n.get(h).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:o,refreshMaterialUniforms:r}}function vg(t,n,e,o){let r={},s={},i=[];const a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,b){const M=b.program;o.uniformBlockBinding(x,M)}function u(x,b){let M=r[x.id];M===void 0&&(g(x),M=l(x),r[x.id]=M,x.addEventListener("dispose",p));const y=b.program;o.updateUBOMapping(x,y);const w=n.render.frame;s[x.id]!==w&&(f(x),s[x.id]=w)}function l(x){const b=d();x.__bindingPointIndex=b;const M=t.createBuffer(),y=x.__size,w=x.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,y,w),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,b,M),M}function d(){for(let x=0;x<a;x++)if(i.indexOf(x)===-1)return i.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const b=r[x.id],M=x.uniforms,y=x.__cache;t.bindBuffer(t.UNIFORM_BUFFER,b);for(let w=0,S=M.length;w<S;w++){const _=Array.isArray(M[w])?M[w]:[M[w]];for(let L=0,C=_.length;L<C;L++){const E=_[L];if(m(E,w,L,y)===!0){const P=E.__offset,A=Array.isArray(E.value)?E.value:[E.value];let T=0;for(let q=0;q<A.length;q++){const D=A[q],R=v(D);typeof D=="number"||typeof D=="boolean"?(E.__data[0]=D,t.bufferSubData(t.UNIFORM_BUFFER,P+T,E.__data)):D.isMatrix3?(E.__data[0]=D.elements[0],E.__data[1]=D.elements[1],E.__data[2]=D.elements[2],E.__data[3]=0,E.__data[4]=D.elements[3],E.__data[5]=D.elements[4],E.__data[6]=D.elements[5],E.__data[7]=0,E.__data[8]=D.elements[6],E.__data[9]=D.elements[7],E.__data[10]=D.elements[8],E.__data[11]=0):(D.toArray(E.__data,T),T+=R.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,P,E.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function m(x,b,M,y){const w=x.value,S=b+"_"+M;if(y[S]===void 0)return typeof w=="number"||typeof w=="boolean"?y[S]=w:y[S]=w.clone(),!0;{const _=y[S];if(typeof w=="number"||typeof w=="boolean"){if(_!==w)return y[S]=w,!0}else if(_.equals(w)===!1)return _.copy(w),!0}return!1}function g(x){const b=x.uniforms;let M=0;const y=16;for(let S=0,_=b.length;S<_;S++){const L=Array.isArray(b[S])?b[S]:[b[S]];for(let C=0,E=L.length;C<E;C++){const P=L[C],A=Array.isArray(P.value)?P.value:[P.value];for(let T=0,q=A.length;T<q;T++){const D=A[T],R=v(D),z=M%y,N=z%R.boundary,k=z+N;M+=N,k!==0&&y-k<R.storage&&(M+=y-k),P.__data=new Float32Array(R.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=M,M+=R.storage}}}const w=M%y;return w>0&&(M+=y-w),x.__size=M,x.__cache={},this}function v(x){const b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),b}function p(x){const b=x.target;b.removeEventListener("dispose",p);const M=i.indexOf(b.__bindingPointIndex);i.splice(M,1),t.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function h(){for(const x in r)t.deleteBuffer(r[x]);i=[],r={},s={}}return{bind:c,update:u,dispose:h}}class Vd{constructor(n={}){const{canvas:e=S0(),context:o=null,depth:r=!0,stencil:s=!1,alpha:i=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=n;this.isWebGLRenderer=!0;let m;if(o!==null){if(typeof WebGLRenderingContext<"u"&&o instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=o.getContextAttributes().alpha}else m=i;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,h=null;const x=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ur,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let y=!1;this._outputColorSpace=Sn;let w=0,S=0,_=null,L=-1,C=null;const E=new gn,P=new gn;let A=null;const T=new Vt(0);let q=0,D=e.width,R=e.height,z=1,N=null,k=null;const O=new gn(0,0,D,R),K=new gn(0,0,D,R);let G=!1;const B=new fa;let Y=!1,W=!1;const j=new Ee,J=new pt,$=new gn,F={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let V=!1;function ot(){return _===null?z:1}let U=o;function st(H,rt){return e.getContext(H,rt)}try{const H={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:l,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${_0}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),U===null){const rt="webgl2";if(U=st(rt,H),U===null)throw st(rt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(H){throw console.error("THREE.WebGLRenderer: "+H.message),H}let mt,ft,at,xt,it,St,Mt,Ft,X,I,Q,lt,vt,ct,Ut,At,zt,Dt,Tt,Ot,se,Jt,Nt,ce;function tt(){mt=new E2(U),mt.init(),Jt=new Xd(U,mt),ft=new y2(U,mt,n,Jt),at=new cg(U,mt),ft.reversedDepthBuffer&&f&&at.buffers.depth.setReversed(!0),xt=new D2(U),it=new Yv,St=new lg(U,mt,at,it,ft,Jt,xt),Mt=new S2(M),Ft=new T2(M),X=new Np(U),Nt=new M2(U,X),I=new A2(U,X,xt,Nt),Q=new z2(U,I,X,xt),Tt=new P2(U,ft,St),At=new w2(it),lt=new Vv(M,Mt,Ft,mt,ft,Nt,At),vt=new mg(M,it),ct=new Zv,Ut=new og(mt),Dt=new x2(M,Mt,Ft,at,Q,m,c),zt=new sg(M,Q,ft),ce=new vg(U,xt,ft,at),Ot=new b2(U,mt,xt),se=new q2(U,mt,xt),xt.programs=lt.programs,M.capabilities=ft,M.extensions=mt,M.properties=it,M.renderLists=ct,M.shadowMap=zt,M.state=at,M.info=xt}tt();const Et=new hg(M,U);this.xr=Et,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const H=mt.get("WEBGL_lose_context");H&&H.loseContext()},this.forceContextRestore=function(){const H=mt.get("WEBGL_lose_context");H&&H.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(H){H!==void 0&&(z=H,this.setSize(D,R,!1))},this.getSize=function(H){return H.set(D,R)},this.setSize=function(H,rt,dt=!0){if(Et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=H,R=rt,e.width=Math.floor(H*z),e.height=Math.floor(rt*z),dt===!0&&(e.style.width=H+"px",e.style.height=rt+"px"),this.setViewport(0,0,H,rt)},this.getDrawingBufferSize=function(H){return H.set(D*z,R*z).floor()},this.setDrawingBufferSize=function(H,rt,dt){D=H,R=rt,z=dt,e.width=Math.floor(H*dt),e.height=Math.floor(rt*dt),this.setViewport(0,0,H,rt)},this.getCurrentViewport=function(H){return H.copy(E)},this.getViewport=function(H){return H.copy(O)},this.setViewport=function(H,rt,dt,ut){H.isVector4?O.set(H.x,H.y,H.z,H.w):O.set(H,rt,dt,ut),at.viewport(E.copy(O).multiplyScalar(z).round())},this.getScissor=function(H){return H.copy(K)},this.setScissor=function(H,rt,dt,ut){H.isVector4?K.set(H.x,H.y,H.z,H.w):K.set(H,rt,dt,ut),at.scissor(P.copy(K).multiplyScalar(z).round())},this.getScissorTest=function(){return G},this.setScissorTest=function(H){at.setScissorTest(G=H)},this.setOpaqueSort=function(H){N=H},this.setTransparentSort=function(H){k=H},this.getClearColor=function(H){return H.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(H=!0,rt=!0,dt=!0){let ut=0;if(H){let et=!1;if(_!==null){const Ct=_.texture.format;et=Ct===au||Ct===ru||Ct===ou}if(et){const Ct=_.texture.type,Bt=Ct===oo||Ct===Lr||Ct===hs||Ct===Oa||Ct===Ql||Ct===tu,ne=Dt.getClearColor(),gt=Dt.getClearAlpha(),Kt=ne.r,Qt=ne.g,Wt=ne.b;Bt?(g[0]=Kt,g[1]=Qt,g[2]=Wt,g[3]=gt,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=Kt,v[1]=Qt,v[2]=Wt,v[3]=gt,U.clearBufferiv(U.COLOR,0,v))}else ut|=U.COLOR_BUFFER_BIT}rt&&(ut|=U.DEPTH_BUFFER_BIT),dt&&(ut|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Dt.dispose(),ct.dispose(),Ut.dispose(),it.dispose(),Mt.dispose(),Ft.dispose(),Q.dispose(),Nt.dispose(),ce.dispose(),lt.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",Lt),Et.removeEventListener("sessionend",oe),$t.stop()};function Pt(H){H.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function kt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const H=xt.autoReset,rt=zt.enabled,dt=zt.autoUpdate,ut=zt.needsUpdate,et=zt.type;tt(),xt.autoReset=H,zt.enabled=rt,zt.autoUpdate=dt,zt.needsUpdate=ut,zt.type=et}function wt(H){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",H.statusMessage)}function bt(H){const rt=H.target;rt.removeEventListener("dispose",bt),ee(rt)}function ee(H){Z(H),it.remove(H)}function Z(H){const rt=it.get(H).programs;rt!==void 0&&(rt.forEach(function(dt){lt.releaseProgram(dt)}),H.isShaderMaterial&&lt.releaseShaderCache(H))}this.renderBufferDirect=function(H,rt,dt,ut,et,Ct){rt===null&&(rt=F);const Bt=et.isMesh&&et.matrixWorld.determinant()<0,ne=Ke(H,rt,dt,ut,et);at.setMaterial(ut,Bt);let gt=dt.index,Kt=1;if(ut.wireframe===!0){if(gt=I.getWireframeAttribute(dt),gt===void 0)return;Kt=2}const Qt=dt.drawRange,Wt=dt.attributes.position;let ve=Qt.start*Kt,Re=(Qt.start+Qt.count)*Kt;Ct!==null&&(ve=Math.max(ve,Ct.start*Kt),Re=Math.min(Re,(Ct.start+Ct.count)*Kt)),gt!==null?(ve=Math.max(ve,0),Re=Math.min(Re,gt.count)):Wt!=null&&(ve=Math.max(ve,0),Re=Math.min(Re,Wt.count));const Ie=Re-ve;if(Ie<0||Ie===1/0)return;Nt.setup(et,ut,ne,dt,gt);let Ye,He=Ot;if(gt!==null&&(Ye=X.get(gt),He=se,He.setIndex(Ye)),et.isMesh)ut.wireframe===!0?(at.setLineWidth(ut.wireframeLinewidth*ot()),He.setMode(U.LINES)):He.setMode(U.TRIANGLES);else if(et.isLine){let de=ut.linewidth;de===void 0&&(de=1),at.setLineWidth(de*ot()),et.isLineSegments?He.setMode(U.LINES):et.isLineLoop?He.setMode(U.LINE_LOOP):He.setMode(U.LINE_STRIP)}else et.isPoints?He.setMode(U.POINTS):et.isSprite&&He.setMode(U.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)Hc("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),He.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))He.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{const de=et._multiDrawStarts,tn=et._multiDrawCounts,De=et._multiDrawCount,io=gt?X.get(gt).bytesPerElement:1,ma=it.get(ut).currentProgram.getUniforms();for(let co=0;co<De;co++)ma.setValue(U,"_gl_DrawID",co),He.render(de[co]/io,tn[co])}else if(et.isInstancedMesh)He.renderInstances(ve,Ie,et.count);else if(dt.isInstancedBufferGeometry){const de=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,tn=Math.min(dt.instanceCount,de);He.renderInstances(ve,Ie,tn)}else He.render(ve,Ie)};function nt(H,rt,dt){H.transparent===!0&&H.side===ye&&H.forceSinglePass===!1?(H.side=eo,H.needsUpdate=!0,ie(H,rt,dt),H.side=aa,H.needsUpdate=!0,ie(H,rt,dt),H.side=ye):ie(H,rt,dt)}this.compile=function(H,rt,dt=null){dt===null&&(dt=H),h=Ut.get(dt),h.init(rt),b.push(h),dt.traverseVisible(function(et){et.isLight&&et.layers.test(rt.layers)&&(h.pushLight(et),et.castShadow&&h.pushShadow(et))}),H!==dt&&H.traverseVisible(function(et){et.isLight&&et.layers.test(rt.layers)&&(h.pushLight(et),et.castShadow&&h.pushShadow(et))}),h.setupLights();const ut=new Set;return H.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;const Ct=et.material;if(Ct)if(Array.isArray(Ct))for(let Bt=0;Bt<Ct.length;Bt++){const ne=Ct[Bt];nt(ne,dt,et),ut.add(ne)}else nt(Ct,dt,et),ut.add(Ct)}),h=b.pop(),ut},this.compileAsync=function(H,rt,dt=null){const ut=this.compile(H,rt,dt);return new Promise(et=>{function Ct(){if(ut.forEach(function(Bt){it.get(Bt).currentProgram.isReady()&&ut.delete(Bt)}),ut.size===0){et(H);return}setTimeout(Ct,10)}mt.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let ht=null;function Gt(H){ht&&ht(H)}function Lt(){$t.stop()}function oe(){$t.start()}const $t=new Fd;$t.setAnimationLoop(Gt),typeof self<"u"&&$t.setContext(self),this.setAnimationLoop=function(H){ht=H,Et.setAnimationLoop(H),H===null?$t.stop():$t.start()},Et.addEventListener("sessionstart",Lt),Et.addEventListener("sessionend",oe),this.render=function(H,rt){if(rt!==void 0&&rt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),rt.parent===null&&rt.matrixWorldAutoUpdate===!0&&rt.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(rt),rt=Et.getCamera()),H.isScene===!0&&H.onBeforeRender(M,H,rt,_),h=Ut.get(H,b.length),h.init(rt),b.push(h),j.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),B.setFromProjectionMatrix(j,Bc,rt.reversedDepth),W=this.localClippingEnabled,Y=At.init(this.clippingPlanes,W),p=ct.get(H,x.length),p.init(),x.push(p),Et.enabled===!0&&Et.isPresenting===!0){const Ct=M.xr.getDepthSensingMesh();Ct!==null&&le(Ct,rt,-1/0,M.sortObjects)}le(H,rt,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(N,k),V=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,V&&Dt.addToRenderList(p,H),this.info.render.frame++,Y===!0&&At.beginShadows();const dt=h.state.shadowsArray;zt.render(dt,H,rt),Y===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const ut=p.opaque,et=p.transmissive;if(h.setupLights(),rt.isArrayCamera){const Ct=rt.cameras;if(et.length>0)for(let Bt=0,ne=Ct.length;Bt<ne;Bt++){const gt=Ct[Bt];ge(ut,et,H,gt)}V&&Dt.render(H);for(let Bt=0,ne=Ct.length;Bt<ne;Bt++){const gt=Ct[Bt];Se(p,H,gt,gt.viewport)}}else et.length>0&&ge(ut,et,H,rt),V&&Dt.render(H),Se(p,H,rt);_!==null&&S===0&&(St.updateMultisampleRenderTarget(_),St.updateRenderTargetMipmap(_)),H.isScene===!0&&H.onAfterRender(M,H,rt),Nt.resetDefaultState(),L=-1,C=null,b.pop(),b.length>0?(h=b[b.length-1],Y===!0&&At.setGlobalState(M.clippingPlanes,h.state.camera)):h=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function le(H,rt,dt,ut){if(H.visible===!1)return;if(H.layers.test(rt.layers)){if(H.isGroup)dt=H.renderOrder;else if(H.isLOD)H.autoUpdate===!0&&H.update(rt);else if(H.isLight)h.pushLight(H),H.castShadow&&h.pushShadow(H);else if(H.isSprite){if(!H.frustumCulled||B.intersectsSprite(H)){ut&&$.setFromMatrixPosition(H.matrixWorld).applyMatrix4(j);const Bt=Q.update(H),ne=H.material;ne.visible&&p.push(H,Bt,ne,dt,$.z,null)}}else if((H.isMesh||H.isLine||H.isPoints)&&(!H.frustumCulled||B.intersectsObject(H))){const Bt=Q.update(H),ne=H.material;if(ut&&(H.boundingSphere!==void 0?(H.boundingSphere===null&&H.computeBoundingSphere(),$.copy(H.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),$.copy(Bt.boundingSphere.center)),$.applyMatrix4(H.matrixWorld).applyMatrix4(j)),Array.isArray(ne)){const gt=Bt.groups;for(let Kt=0,Qt=gt.length;Kt<Qt;Kt++){const Wt=gt[Kt],ve=ne[Wt.materialIndex];ve&&ve.visible&&p.push(H,Bt,ve,dt,$.z,Wt)}}else ne.visible&&p.push(H,Bt,ne,dt,$.z,null)}}const Ct=H.children;for(let Bt=0,ne=Ct.length;Bt<ne;Bt++)le(Ct[Bt],rt,dt,ut)}function Se(H,rt,dt,ut){const et=H.opaque,Ct=H.transmissive,Bt=H.transparent;h.setupLightsView(dt),Y===!0&&At.setGlobalState(M.clippingPlanes,dt),ut&&at.viewport(E.copy(ut)),et.length>0&&ue(et,rt,dt),Ct.length>0&&ue(Ct,rt,dt),Bt.length>0&&ue(Bt,rt,dt),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function ge(H,rt,dt,ut){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[ut.id]===void 0&&(h.state.transmissionRenderTarget[ut.id]=new Ao(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?Jo:oo,minFilter:Hn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:cn.workingColorSpace}));const Ct=h.state.transmissionRenderTarget[ut.id],Bt=ut.viewport||E;Ct.setSize(Bt.z*M.transmissionResolutionScale,Bt.w*M.transmissionResolutionScale);const ne=M.getRenderTarget(),gt=M.getActiveCubeFace(),Kt=M.getActiveMipmapLevel();M.setRenderTarget(Ct),M.getClearColor(T),q=M.getClearAlpha(),q<1&&M.setClearColor(16777215,.5),M.clear(),V&&Dt.render(dt);const Qt=M.toneMapping;M.toneMapping=ur;const Wt=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),h.setupLightsView(ut),Y===!0&&At.setGlobalState(M.clippingPlanes,ut),ue(H,dt,ut),St.updateMultisampleRenderTarget(Ct),St.updateRenderTargetMipmap(Ct),mt.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let Re=0,Ie=rt.length;Re<Ie;Re++){const Ye=rt[Re],He=Ye.object,de=Ye.geometry,tn=Ye.material,De=Ye.group;if(tn.side===ye&&He.layers.test(ut.layers)){const io=tn.side;tn.side=eo,tn.needsUpdate=!0,Zt(He,dt,ut,de,tn,De),tn.side=io,tn.needsUpdate=!0,ve=!0}}ve===!0&&(St.updateMultisampleRenderTarget(Ct),St.updateRenderTargetMipmap(Ct))}M.setRenderTarget(ne,gt,Kt),M.setClearColor(T,q),Wt!==void 0&&(ut.viewport=Wt),M.toneMapping=Qt}function ue(H,rt,dt){const ut=rt.isScene===!0?rt.overrideMaterial:null;for(let et=0,Ct=H.length;et<Ct;et++){const Bt=H[et],ne=Bt.object,gt=Bt.geometry,Kt=Bt.group;let Qt=Bt.material;Qt.allowOverride===!0&&ut!==null&&(Qt=ut),ne.layers.test(dt.layers)&&Zt(ne,rt,dt,gt,Qt,Kt)}}function Zt(H,rt,dt,ut,et,Ct){H.onBeforeRender(M,rt,dt,ut,et,Ct),H.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,H.matrixWorld),H.normalMatrix.getNormalMatrix(H.modelViewMatrix),et.onBeforeRender(M,rt,dt,ut,H,Ct),et.transparent===!0&&et.side===ye&&et.forceSinglePass===!1?(et.side=eo,et.needsUpdate=!0,M.renderBufferDirect(dt,rt,ut,et,H,Ct),et.side=aa,et.needsUpdate=!0,M.renderBufferDirect(dt,rt,ut,et,H,Ct),et.side=ye):M.renderBufferDirect(dt,rt,ut,et,H,Ct),H.onAfterRender(M,rt,dt,ut,et,Ct)}function ie(H,rt,dt){rt.isScene!==!0&&(rt=F);const ut=it.get(H),et=h.state.lights,Ct=h.state.shadowsArray,Bt=et.state.version,ne=lt.getParameters(H,et.state,Ct,rt,dt),gt=lt.getProgramCacheKey(ne);let Kt=ut.programs;ut.environment=H.isMeshStandardMaterial?rt.environment:null,ut.fog=rt.fog,ut.envMap=(H.isMeshStandardMaterial?Ft:Mt).get(H.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&H.envMap===null?rt.environmentRotation:H.envMapRotation,Kt===void 0&&(H.addEventListener("dispose",bt),Kt=new Map,ut.programs=Kt);let Qt=Kt.get(gt);if(Qt!==void 0){if(ut.currentProgram===Qt&&ut.lightsStateVersion===Bt)return xe(H,ne),Qt}else ne.uniforms=lt.getUniforms(H),H.onBeforeCompile(ne,M),Qt=lt.acquireProgram(ne,gt),Kt.set(gt,Qt),ut.uniforms=ne.uniforms;const Wt=ut.uniforms;return(!H.isShaderMaterial&&!H.isRawShaderMaterial||H.clipping===!0)&&(Wt.clippingPlanes=At.uniform),xe(H,ne),ut.needsLights=re(H),ut.lightsStateVersion=Bt,ut.needsLights&&(Wt.ambientLightColor.value=et.state.ambient,Wt.lightProbe.value=et.state.probe,Wt.directionalLights.value=et.state.directional,Wt.directionalLightShadows.value=et.state.directionalShadow,Wt.spotLights.value=et.state.spot,Wt.spotLightShadows.value=et.state.spotShadow,Wt.rectAreaLights.value=et.state.rectArea,Wt.ltc_1.value=et.state.rectAreaLTC1,Wt.ltc_2.value=et.state.rectAreaLTC2,Wt.pointLights.value=et.state.point,Wt.pointLightShadows.value=et.state.pointShadow,Wt.hemisphereLights.value=et.state.hemi,Wt.directionalShadowMap.value=et.state.directionalShadowMap,Wt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Wt.spotShadowMap.value=et.state.spotShadowMap,Wt.spotLightMatrix.value=et.state.spotLightMatrix,Wt.spotLightMap.value=et.state.spotLightMap,Wt.pointShadowMap.value=et.state.pointShadowMap,Wt.pointShadowMatrix.value=et.state.pointShadowMatrix),ut.currentProgram=Qt,ut.uniformsList=null,Qt}function we(H){if(H.uniformsList===null){const rt=H.currentProgram.getUniforms();H.uniformsList=fi.seqWithValue(rt.seq,H.uniforms)}return H.uniformsList}function xe(H,rt){const dt=it.get(H);dt.outputColorSpace=rt.outputColorSpace,dt.batching=rt.batching,dt.batchingColor=rt.batchingColor,dt.instancing=rt.instancing,dt.instancingColor=rt.instancingColor,dt.instancingMorph=rt.instancingMorph,dt.skinning=rt.skinning,dt.morphTargets=rt.morphTargets,dt.morphNormals=rt.morphNormals,dt.morphColors=rt.morphColors,dt.morphTargetsCount=rt.morphTargetsCount,dt.numClippingPlanes=rt.numClippingPlanes,dt.numIntersection=rt.numClipIntersection,dt.vertexAlphas=rt.vertexAlphas,dt.vertexTangents=rt.vertexTangents,dt.toneMapping=rt.toneMapping}function Ke(H,rt,dt,ut,et){rt.isScene!==!0&&(rt=F),St.resetTextureUnits();const Ct=rt.fog,Bt=ut.isMeshStandardMaterial?rt.environment:null,ne=_===null?M.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:Ls,gt=(ut.isMeshStandardMaterial?Ft:Mt).get(ut.envMap||Bt),Kt=ut.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,Qt=!!dt.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),Wt=!!dt.morphAttributes.position,ve=!!dt.morphAttributes.normal,Re=!!dt.morphAttributes.color;let Ie=ur;ut.toneMapped&&(_===null||_.isXRRenderTarget===!0)&&(Ie=M.toneMapping);const Ye=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,He=Ye!==void 0?Ye.length:0,de=it.get(ut),tn=h.state.lights;if(Y===!0&&(W===!0||H!==C)){const Rn=H===C&&ut.id===L;At.setState(ut,H,Rn)}let De=!1;ut.version===de.__version?(de.needsLights&&de.lightsStateVersion!==tn.state.version||de.outputColorSpace!==ne||et.isBatchedMesh&&de.batching===!1||!et.isBatchedMesh&&de.batching===!0||et.isBatchedMesh&&de.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&de.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&de.instancing===!1||!et.isInstancedMesh&&de.instancing===!0||et.isSkinnedMesh&&de.skinning===!1||!et.isSkinnedMesh&&de.skinning===!0||et.isInstancedMesh&&de.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&de.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&de.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&de.instancingMorph===!1&&et.morphTexture!==null||de.envMap!==gt||ut.fog===!0&&de.fog!==Ct||de.numClippingPlanes!==void 0&&(de.numClippingPlanes!==At.numPlanes||de.numIntersection!==At.numIntersection)||de.vertexAlphas!==Kt||de.vertexTangents!==Qt||de.morphTargets!==Wt||de.morphNormals!==ve||de.morphColors!==Re||de.toneMapping!==Ie||de.morphTargetsCount!==He)&&(De=!0):(De=!0,de.__version=ut.version);let io=de.currentProgram;De===!0&&(io=ie(ut,rt,et));let ma=!1,co=!1,Xa=!1;const en=io.getUniforms(),mo=de.uniforms;if(at.useProgram(io.program)&&(ma=!0,co=!0,Xa=!0),ut.id!==L&&(L=ut.id,co=!0),ma||C!==H){at.buffers.depth.getReversed()&&H.reversedDepth!==!0&&(H._reversedDepth=!0,H.updateProjectionMatrix()),en.setValue(U,"projectionMatrix",H.projectionMatrix),en.setValue(U,"viewMatrix",H.matrixWorldInverse);const Vn=en.map.cameraPosition;Vn!==void 0&&Vn.setValue(U,J.setFromMatrixPosition(H.matrixWorld)),ft.logarithmicDepthBuffer&&en.setValue(U,"logDepthBufFC",2/(Math.log(H.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&en.setValue(U,"isOrthographic",H.isOrthographicCamera===!0),C!==H&&(C=H,co=!0,Xa=!0)}if(et.isSkinnedMesh){en.setOptional(U,et,"bindMatrix"),en.setOptional(U,et,"bindMatrixInverse");const Rn=et.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),en.setValue(U,"boneTexture",Rn.boneTexture,St))}et.isBatchedMesh&&(en.setOptional(U,et,"batchingTexture"),en.setValue(U,"batchingTexture",et._matricesTexture,St),en.setOptional(U,et,"batchingIdTexture"),en.setValue(U,"batchingIdTexture",et._indirectTexture,St),en.setOptional(U,et,"batchingColorTexture"),et._colorsTexture!==null&&en.setValue(U,"batchingColorTexture",et._colorsTexture,St));const vo=dt.morphAttributes;if((vo.position!==void 0||vo.normal!==void 0||vo.color!==void 0)&&Tt.update(et,dt,io),(co||de.receiveShadow!==et.receiveShadow)&&(de.receiveShadow=et.receiveShadow,en.setValue(U,"receiveShadow",et.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(mo.envMap.value=gt,mo.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&rt.environment!==null&&(mo.envMapIntensity.value=rt.environmentIntensity),co&&(en.setValue(U,"toneMappingExposure",M.toneMappingExposure),de.needsLights&&yt(mo,Xa),Ct&&ut.fog===!0&&vt.refreshFogUniforms(mo,Ct),vt.refreshMaterialUniforms(mo,ut,z,R,h.state.transmissionRenderTarget[H.id]),fi.upload(U,we(de),mo,St)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(fi.upload(U,we(de),mo,St),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&en.setValue(U,"center",et.center),en.setValue(U,"modelViewMatrix",et.modelViewMatrix),en.setValue(U,"normalMatrix",et.normalMatrix),en.setValue(U,"modelMatrix",et.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){const Rn=ut.uniformsGroups;for(let Vn=0,sc=Rn.length;Vn<sc;Vn++){const Dr=Rn[Vn];ce.update(Dr,io),ce.bind(Dr,io)}}return io}function yt(H,rt){H.ambientLightColor.needsUpdate=rt,H.lightProbe.needsUpdate=rt,H.directionalLights.needsUpdate=rt,H.directionalLightShadows.needsUpdate=rt,H.pointLights.needsUpdate=rt,H.pointLightShadows.needsUpdate=rt,H.spotLights.needsUpdate=rt,H.spotLightShadows.needsUpdate=rt,H.rectAreaLights.needsUpdate=rt,H.hemisphereLights.needsUpdate=rt}function re(H){return H.isMeshLambertMaterial||H.isMeshToonMaterial||H.isMeshPhongMaterial||H.isMeshStandardMaterial||H.isShadowMaterial||H.isShaderMaterial&&H.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(H,rt,dt){const ut=it.get(H);ut.__autoAllocateDepthBuffer=H.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),it.get(H.texture).__webglTexture=rt,it.get(H.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:dt,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(H,rt){const dt=it.get(H);dt.__webglFramebuffer=rt,dt.__useDefaultFramebuffer=rt===void 0};const fe=U.createFramebuffer();this.setRenderTarget=function(H,rt=0,dt=0){_=H,w=rt,S=dt;let ut=!0,et=null,Ct=!1,Bt=!1;if(H){const gt=it.get(H);if(gt.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(U.FRAMEBUFFER,null),ut=!1;else if(gt.__webglFramebuffer===void 0)St.setupRenderTarget(H);else if(gt.__hasExternalTextures)St.rebindTextures(H,it.get(H.texture).__webglTexture,it.get(H.depthTexture).__webglTexture);else if(H.depthBuffer){const Wt=H.depthTexture;if(gt.__boundDepthTexture!==Wt){if(Wt!==null&&it.has(Wt)&&(H.width!==Wt.image.width||H.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");St.setupDepthRenderbuffer(H)}}const Kt=H.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Bt=!0);const Qt=it.get(H).__webglFramebuffer;H.isWebGLCubeRenderTarget?(Array.isArray(Qt[rt])?et=Qt[rt][dt]:et=Qt[rt],Ct=!0):H.samples>0&&St.useMultisampledRTT(H)===!1?et=it.get(H).__webglMultisampledFramebuffer:Array.isArray(Qt)?et=Qt[dt]:et=Qt,E.copy(H.viewport),P.copy(H.scissor),A=H.scissorTest}else E.copy(O).multiplyScalar(z).floor(),P.copy(K).multiplyScalar(z).floor(),A=G;if(dt!==0&&(et=fe),at.bindFramebuffer(U.FRAMEBUFFER,et)&&ut&&at.drawBuffers(H,et),at.viewport(E),at.scissor(P),at.setScissorTest(A),Ct){const gt=it.get(H.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+rt,gt.__webglTexture,dt)}else if(Bt){const gt=rt;for(let Kt=0;Kt<H.textures.length;Kt++){const Qt=it.get(H.textures[Kt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Kt,Qt.__webglTexture,dt,gt)}}else if(H!==null&&dt!==0){const gt=it.get(H.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,gt.__webglTexture,dt)}L=-1},this.readRenderTargetPixels=function(H,rt,dt,ut,et,Ct,Bt,ne=0){if(!(H&&H.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=it.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&Bt!==void 0&&(gt=gt[Bt]),gt){at.bindFramebuffer(U.FRAMEBUFFER,gt);try{const Kt=H.textures[ne],Qt=Kt.format,Wt=Kt.type;if(!ft.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}rt>=0&&rt<=H.width-ut&&dt>=0&&dt<=H.height-et&&(H.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ne),U.readPixels(rt,dt,ut,et,Jt.convert(Qt),Jt.convert(Wt),Ct))}finally{const Kt=_!==null?it.get(_).__webglFramebuffer:null;at.bindFramebuffer(U.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(H,rt,dt,ut,et,Ct,Bt,ne=0){if(!(H&&H.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=it.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&Bt!==void 0&&(gt=gt[Bt]),gt)if(rt>=0&&rt<=H.width-ut&&dt>=0&&dt<=H.height-et){at.bindFramebuffer(U.FRAMEBUFFER,gt);const Kt=H.textures[ne],Qt=Kt.format,Wt=Kt.type;if(!ft.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ve=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ve),U.bufferData(U.PIXEL_PACK_BUFFER,Ct.byteLength,U.STREAM_READ),H.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ne),U.readPixels(rt,dt,ut,et,Jt.convert(Qt),Jt.convert(Wt),0);const Re=_!==null?it.get(_).__webglFramebuffer:null;at.bindFramebuffer(U.FRAMEBUFFER,Re);const Ie=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Xh(U,Ie,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ve),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ct),U.deleteBuffer(ve),U.deleteSync(Ie),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(H,rt=null,dt=0){const ut=Math.pow(2,-dt),et=Math.floor(H.image.width*ut),Ct=Math.floor(H.image.height*ut),Bt=rt!==null?rt.x:0,ne=rt!==null?rt.y:0;St.setTexture2D(H,0),U.copyTexSubImage2D(U.TEXTURE_2D,dt,0,0,Bt,ne,et,Ct),at.unbindTexture()};const _e=U.createFramebuffer(),Ve=U.createFramebuffer();this.copyTextureToTexture=function(H,rt,dt=null,ut=null,et=0,Ct=null){Ct===null&&(et!==0?(Hc("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ct=et,et=0):Ct=0);let Bt,ne,gt,Kt,Qt,Wt,ve,Re,Ie;const Ye=H.isCompressedTexture?H.mipmaps[Ct]:H.image;if(dt!==null)Bt=dt.max.x-dt.min.x,ne=dt.max.y-dt.min.y,gt=dt.isBox3?dt.max.z-dt.min.z:1,Kt=dt.min.x,Qt=dt.min.y,Wt=dt.isBox3?dt.min.z:0;else{const vo=Math.pow(2,-et);Bt=Math.floor(Ye.width*vo),ne=Math.floor(Ye.height*vo),H.isDataArrayTexture?gt=Ye.depth:H.isData3DTexture?gt=Math.floor(Ye.depth*vo):gt=1,Kt=0,Qt=0,Wt=0}ut!==null?(ve=ut.x,Re=ut.y,Ie=ut.z):(ve=0,Re=0,Ie=0);const He=Jt.convert(rt.format),de=Jt.convert(rt.type);let tn;rt.isData3DTexture?(St.setTexture3D(rt,0),tn=U.TEXTURE_3D):rt.isDataArrayTexture||rt.isCompressedArrayTexture?(St.setTexture2DArray(rt,0),tn=U.TEXTURE_2D_ARRAY):(St.setTexture2D(rt,0),tn=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,rt.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rt.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,rt.unpackAlignment);const De=U.getParameter(U.UNPACK_ROW_LENGTH),io=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ma=U.getParameter(U.UNPACK_SKIP_PIXELS),co=U.getParameter(U.UNPACK_SKIP_ROWS),Xa=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ye.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ye.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Kt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Qt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Wt);const en=H.isDataArrayTexture||H.isData3DTexture,mo=rt.isDataArrayTexture||rt.isData3DTexture;if(H.isDepthTexture){const vo=it.get(H),Rn=it.get(rt),Vn=it.get(vo.__renderTarget),sc=it.get(Rn.__renderTarget);at.bindFramebuffer(U.READ_FRAMEBUFFER,Vn.__webglFramebuffer),at.bindFramebuffer(U.DRAW_FRAMEBUFFER,sc.__webglFramebuffer);for(let Dr=0;Dr<gt;Dr++)en&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,it.get(H).__webglTexture,et,Wt+Dr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,it.get(rt).__webglTexture,Ct,Ie+Dr)),U.blitFramebuffer(Kt,Qt,Bt,ne,ve,Re,Bt,ne,U.DEPTH_BUFFER_BIT,U.NEAREST);at.bindFramebuffer(U.READ_FRAMEBUFFER,null),at.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(et!==0||H.isRenderTargetTexture||it.has(H)){const vo=it.get(H),Rn=it.get(rt);at.bindFramebuffer(U.READ_FRAMEBUFFER,_e),at.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ve);for(let Vn=0;Vn<gt;Vn++)en?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,vo.__webglTexture,et,Wt+Vn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,vo.__webglTexture,et),mo?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Rn.__webglTexture,Ct,Ie+Vn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Rn.__webglTexture,Ct),et!==0?U.blitFramebuffer(Kt,Qt,Bt,ne,ve,Re,Bt,ne,U.COLOR_BUFFER_BIT,U.NEAREST):mo?U.copyTexSubImage3D(tn,Ct,ve,Re,Ie+Vn,Kt,Qt,Bt,ne):U.copyTexSubImage2D(tn,Ct,ve,Re,Kt,Qt,Bt,ne);at.bindFramebuffer(U.READ_FRAMEBUFFER,null),at.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else mo?H.isDataTexture||H.isData3DTexture?U.texSubImage3D(tn,Ct,ve,Re,Ie,Bt,ne,gt,He,de,Ye.data):rt.isCompressedArrayTexture?U.compressedTexSubImage3D(tn,Ct,ve,Re,Ie,Bt,ne,gt,He,Ye.data):U.texSubImage3D(tn,Ct,ve,Re,Ie,Bt,ne,gt,He,de,Ye):H.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ct,ve,Re,Bt,ne,He,de,Ye.data):H.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ct,ve,Re,Ye.width,Ye.height,He,Ye.data):U.texSubImage2D(U.TEXTURE_2D,Ct,ve,Re,Bt,ne,He,de,Ye);U.pixelStorei(U.UNPACK_ROW_LENGTH,De),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,io),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ma),U.pixelStorei(U.UNPACK_SKIP_ROWS,co),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Xa),Ct===0&&rt.generateMipmaps&&U.generateMipmap(tn),at.unbindTexture()},this.initRenderTarget=function(H){it.get(H).__webglFramebuffer===void 0&&St.setupRenderTarget(H)},this.initTexture=function(H){H.isCubeTexture?St.setTextureCube(H,0):H.isData3DTexture?St.setTexture3D(H,0):H.isDataArrayTexture||H.isCompressedArrayTexture?St.setTexture2DArray(H,0):St.setTexture2D(H,0),at.unbindTexture()},this.resetState=function(){w=0,S=0,_=null,at.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const e=this.getContext();e.drawingBufferColorSpace=cn._getDrawingBufferColorSpace(n),e.unpackColorSpace=cn._getUnpackColorSpace()}}const gg=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:lu,AddEquation:ya,AddOperation:Ld,AdditiveBlending:ps,AgXToneMapping:Md,AlphaFormat:id,AlwaysCompare:$0,AlwaysDepth:qi,AlwaysStencilFunc:Zh,ArcCurve:$h,ArrayCamera:C0,BackSide:eo,BasicDepthPacking:Qh,Box3:Xo,BoxGeometry:da,BufferAttribute:rn,BufferGeometry:ae,ByteType:ad,Cache:tp,Camera:ep,CanvasTexture:jn,CatmullRomCurve3:Jr,CineonToneMapping:bd,CircleGeometry:qd,ClampToEdgeWrapping:W0,Clock:Dd,Color:Vt,ColorManagement:cn,CompressedTexture:np,ConstantAlphaFactor:q0,ConstantColorFactor:P0,Controls:Pd,CubeCamera:fu,CubeReflectionMapping:Na,CubeRefractionMapping:sa,CubeTexture:Sd,CubeUVReflectionMapping:Ts,CubicBezierCurve:op,CubicBezierCurve3:zd,CullFaceBack:Ml,CullFaceFront:ud,CullFaceNone:ld,Curve:rp,CurvePath:ap,CustomBlending:fd,CustomToneMapping:gd,CylinderGeometry:ms,Data3DTexture:uu,DataArrayTexture:su,DataTexture:qo,DefaultLoadingManager:sp,DepthFormat:Vi,DepthStencilFormat:ds,DepthTexture:Cs,DirectionalLight:Sl,DoubleSide:ye,DstAlphaFactor:N0,DstColorFactor:G0,DynamicDrawUsage:jo,EllipseCurve:ip,EqualCompare:J0,EqualDepth:Ei,EquirectangularReflectionMapping:Pi,EquirectangularRefractionMapping:zi,Euler:iu,EventDispatcher:L0,ExternalTexture:eu,ExtrudeGeometry:Po,Float16BufferAttribute:Qi,Float32BufferAttribute:It,FloatType:Mr,Fog:du,FrontSide:aa,Frustum:fa,GLSL3:wl,GreaterCompare:V0,GreaterDepth:Ci,GreaterEqualCompare:Y0,GreaterEqualDepth:Ti,Group:Ge,HalfFloatType:Jo,HemisphereLight:Rd,IcosahedronGeometry:tc,ImageLoader:Id,ImageUtils:cp,InstancedBufferAttribute:ca,InstancedBufferGeometry:Od,InstancedMesh:ao,Int16BufferAttribute:ec,Int8BufferAttribute:hu,IntType:nu,InterpolateDiscrete:lp,InterpolateLinear:up,KeepStencilOp:fp,LatheGeometry:Nd,Layers:vd,LessCompare:Z0,LessDepth:Ai,LessEqualCompare:$l,LessEqualDepth:ia,Light:dp,LineCurve:hp,LineCurve3:pp,LinearFilter:qn,LinearMipmapLinearFilter:Hn,LinearMipmapNearestFilter:si,LinearSRGBColorSpace:Ls,LinearToneMapping:wd,LinearTransfer:cu,Loader:mp,LoadingManager:vp,MOUSE:Zr,Material:gp,MathUtils:Xt,Matrix3:Ae,Matrix4:Ee,MaxEquation:Ad,Mesh:me,MeshBasicMaterial:Cr,MeshDepthMaterial:td,MeshDistanceMaterial:nd,MeshPhysicalMaterial:xo,MeshStandardMaterial:Me,MinEquation:Ed,MirroredRepeatWrapping:B0,MixOperation:Cd,MultiplyBlending:bl,MultiplyOperation:Td,NearestFilter:Da,NearestMipmapLinearFilter:es,NearestMipmapNearestFilter:j0,NeutralToneMapping:xd,NeverCompare:Q0,NeverDepth:Di,NoBlending:dr,NoColorSpace:uo,NoToneMapping:ur,NormalBlending:Pa,NotEqualCompare:X0,NotEqualDepth:Li,Object3D:Ha,ObjectSpaceNormalMap:hd,OneFactor:F0,OneMinusConstantAlphaFactor:A0,OneMinusConstantColorFactor:D0,OneMinusDstAlphaFactor:z0,OneMinusDstColorFactor:R0,OneMinusSrcAlphaFactor:I0,OneMinusSrcColorFactor:O0,OrthographicCamera:Zl,PCFShadowMap:Yi,PCFSoftShadowMap:$i,PMREMGenerator:Ri,Path:As,PerspectiveCamera:fr,Plane:Ga,PlaneGeometry:Do,PointLight:Gd,Points:pu,PointsMaterial:Kd,PolyhedronGeometry:xp,PropertyBinding:Mp,QuadraticBezierCurve:bp,QuadraticBezierCurve3:yp,Quaternion:Eo,RED_GREEN_RGTC2_Format:gl,RED_RGTC1_Format:ml,REVISION:_0,RGBADepthPacking:ed,RGBAFormat:to,RGBAIntegerFormat:au,RGBA_ASTC_10x10_Format:ll,RGBA_ASTC_10x5_Format:sl,RGBA_ASTC_10x6_Format:il,RGBA_ASTC_10x8_Format:cl,RGBA_ASTC_12x10_Format:ul,RGBA_ASTC_12x12_Format:fl,RGBA_ASTC_4x4_Format:$c,RGBA_ASTC_5x4_Format:Qc,RGBA_ASTC_5x5_Format:tl,RGBA_ASTC_6x5_Format:el,RGBA_ASTC_6x6_Format:nl,RGBA_ASTC_8x5_Format:ol,RGBA_ASTC_8x6_Format:rl,RGBA_ASTC_8x8_Format:al,RGBA_BPTC_Format:dl,RGBA_ETC2_EAC_Format:Zc,RGBA_PVRTC_2BPPV1_Format:Vc,RGBA_PVRTC_4BPPV1_Format:Xc,RGBA_S3TC_DXT1_Format:ci,RGBA_S3TC_DXT3_Format:li,RGBA_S3TC_DXT5_Format:ui,RGBFormat:cd,RGB_BPTC_SIGNED_Format:hl,RGB_BPTC_UNSIGNED_Format:pl,RGB_ETC1_Format:Yc,RGB_ETC2_Format:Jc,RGB_PVRTC_2BPPV1_Format:jc,RGB_PVRTC_4BPPV1_Format:Wc,RGB_S3TC_DXT1_Format:ii,RGFormat:Ji,RGIntegerFormat:ru,Ray:Ud,Raycaster:mu,RedFormat:_i,RedIntegerFormat:ou,ReinhardToneMapping:yd,RenderTarget:wp,RepeatWrapping:ro,ReverseSubtractEquation:T0,SIGNED_RED_GREEN_RGTC2_Format:xl,SIGNED_RED_RGTC1_Format:vl,SRGBColorSpace:Sn,SRGBTransfer:je,Scene:qs,ShaderChunk:be,ShaderLib:So,ShaderMaterial:wn,Shape:zo,ShapeUtils:wr,ShortType:sd,Source:Sp,Sphere:Tr,SphereGeometry:vs,Spherical:_l,SplineCurve:_p,SrcAlphaFactor:U0,SrcAlphaSaturateFactor:K0,SrcColorFactor:k0,StaticDrawUsage:Lp,SubtractEquation:E0,SubtractiveBlending:yl,TOUCH:Vr,TangentSpaceNormalMap:dd,Texture:_d,TextureLoader:kd,TorusGeometry:Vo,Triangle:Cp,TubeGeometry:vu,UVMapping:Tp,Uint16BufferAttribute:Ka,Uint32BufferAttribute:md,Uint8BufferAttribute:Zo,UniformsLib:Ht,UniformsUtils:Es,UnsignedByteType:oo,UnsignedInt101111Type:rd,UnsignedInt248Type:Oa,UnsignedInt5999Type:od,UnsignedIntType:Lr,UnsignedShort4444Type:Ql,UnsignedShort5551Type:tu,UnsignedShortType:hs,VSMShadowMap:Go,Vector2:Yt,Vector3:pt,Vector4:gn,WebGLCoordinateSystem:Bc,WebGLCubeRenderTarget:Zi,WebGLRenderTarget:Ao,WebGLRenderer:Vd,WebGLUtils:Xd,WebGPUCoordinateSystem:Ep,WebXRController:ai,ZeroFactor:H0,createCanvasElement:S0},Symbol.toStringTag,{value:"Module"}));function xg(t){const n=new Set;for(const e of t)e.traverse(o=>{const r=o.material;if(!o.isMesh||n.has(r)||!["林下·草叶与花序","映山红·细脉","西园·松针与箬叶","草地·细叶与枯梢"].includes(r.name))return;n.add(r);const s=r.onBeforeCompile,i=r.customProgramCacheKey();r.onBeforeCompile=function(a,...c){s.call(this,a,...c),a.fragmentShader=a.fragmentShader.replaceAll("getShadowMask()","leafShade").replace(/#include <lights_physical_fragment>[\s\S]*?#include <lights_fragment_end>/,`
     float leafShade=getShadowMask();
     vec3 incident=vec3(.035,.045,.048);
     #if NUM_HEMI_LIGHTS > 0
       incident+=getHemisphereLightIrradiance(hemisphereLights[0],normal)*.43;
     #endif
     #if NUM_DIR_LIGHTS > 0
       incident+=directionalLights[0].color*max(.0,dot(normal,directionalLights[0].direction))*.31831*leafShade;
     #endif
     #if NUM_DIR_LIGHTS > 1
       incident+=directionalLights[1].color*(.10+.285*max(.0,dot(normal,directionalLights[1].direction)));
     #endif
     #if NUM_POINT_LIGHTS > 0
       for(int i=0;i<NUM_POINT_LIGHTS;i++){
         vec3 delta=pointLights[i].position+vViewPosition;
         float d2=dot(delta,delta);
         float range2=pointLights[i].distance*pointLights[i].distance;
         float atten=max(0.,1.-d2/max(range2,.01));
         incident+=pointLights[i].color*(atten*atten*.26/max(.035,d2))*(.16+.84*max(0.,dot(normal,normalize(delta))));
       }
     #endif
     reflectedLight.directDiffuse=diffuseColor.rgb*incident;
   `)},r.customProgramCacheKey=()=>i+"|leaf-diffuse"});return n.size}function Mg(){let t=0,n=0,e=0;const o=[1,.86,.74,.64];return{get scale(){return o[e]},reset(){e=t=n=0},sample(r,s=!1){if(!Number.isFinite(r)||r<=0||r>240)return!1;t=r>(s?29:37)?t+r:Math.max(0,t-r*.64),n=r<24?n+r:Math.max(0,n-r*2);const i=e;return t>1650&&e<o.length-1?e++:n>6800&&e>0&&e--,i===e?!1:(t=n=0,!0)}}}const We=-.15,kr=Object.freeze({ior:1.333,absorption:Object.freeze([.43,.2,.13]),scatterDay:Object.freeze([.022,.091,.085]),scatterNight:Object.freeze([.014,.034,.043]),maxPath:45});function xu(t,n,e){const o=t*.83+n*.37-e*.77,r=t*-.49+n*1.17-e*.95;return{height:We+Math.sin(o)*.014+Math.sin(r)*.008,dx:Math.cos(o)*.83*.014-Math.cos(r)*.49*.008,dz:Math.cos(o)*.37*.014+Math.cos(r)*1.17*.008}}function Ii(t,n=0,e=120){const o=Math.min(1,Math.abs(t)),r=.23*o+.77*o*o;return n+(t<0?-1:1)*r*(t<0?e+n:e-n)}const Oe=Object.freeze({shared:0,fish:1,aboveWater:2,belowWater:3,pondFloor:4});function bg(t,n,e){const o=n.matrixWorldAutoUpdate;o&&n.updateMatrixWorld(),n.matrixWorldAutoUpdate=!1;try{t.render(n,e)}finally{n.matrixWorldAutoUpdate=o}}function uf(t){t.layers.enable(Oe.aboveWater),t.layers.enable(Oe.belowWater)}function yg(t){t.geometry.boundingBox||t.geometry.computeBoundingBox();const n=t.geometry.boundingBox,e=t.userData.renderMotionMargin??{x:0,y:0,z:0},o=(n.min.x+n.max.x)*.5,r=(n.min.y+n.max.y)*.5,s=(n.min.z+n.max.z)*.5,i=(n.max.x-n.min.x)*.5+e.x,a=(n.max.y-n.min.y)*.5+e.y,c=(n.max.z-n.min.z)*.5+e.z;let u=1/0,l=-1/0;const d=new Ee,f=new Ee,m=t.isInstancedMesh?t.count:1;for(let g=0;g<m;g++){t.isInstancedMesh?(t.getMatrixAt(g,d),f.multiplyMatrices(t.matrixWorld,d)):f.copy(t.matrixWorld);const v=f.elements,p=v[1]*o+v[5]*r+v[9]*s+v[13],h=Math.abs(v[1])*i+Math.abs(v[5])*a+Math.abs(v[9])*c;u=Math.min(u,p-h),l=Math.max(l,p+h)}return{min:u,max:l}}function wg(t,{waterLevel:n=We,margin:e=.025}={}){const o=[];function r(s,i=0){if(s.userData.dynamic||s.userData.deforming){const a=s.userData.verticalSweep;i+=Number.isFinite(a)&&a>=0?a:1/0}if(s.isMesh&&s.layers.mask===1){const a=Array.isArray(s.material)?s.material:[s.material],c=!Number.isFinite(i)||s.isSkinnedMesh||s.geometry.morphAttributes.position?.length||a.some(d=>d.displacementMap)||s.userData.deformingGeometry&&!s.userData.renderMotionMargin;let u=Oe.shared,l=null;c||(l=yg(s),l.min-=i,l.max+=i,s.userData.meadowDetail||l.min>n+e?u=Oe.aboveWater:l.max<n-e&&(u=Oe.belowWater)),o.push({object:s,originalMask:s.layers.mask,layer:u,range:l}),s.layers.set(u)}for(const a of s.children)r(a,i)}for(const s of t){s.updateWorldMatrix(!0,!0);let i=!1;for(let a=s.parent;a;a=a.parent)i||=!!a.userData.dynamic;r(s,i?1/0:0)}return{records:o,apply(){for(const s of o)s.object.layers.set(s.layer)},restore(){for(const s of o)s.object.layers.mask=s.originalMask},stats(){return{aboveWater:o.filter(s=>s.layer===Oe.aboveWater).length,belowWater:o.filter(s=>s.layer===Oe.belowWater).length,shared:o.filter(s=>s.layer===Oe.shared).length,clipMargin:e,geometryRemoved:0}}}}function Sg(t,n){const e=new ae,o=[];for(const[c,u]of Object.entries(t.attributes))e.setAttribute(c,u);function r(c,u,l){o.push(c,u,l)}function s(c,u,l,d){r(c,u,d),r(u,l,d)}function i(c){s(c,c+4,c+10,c+6)}function a(c,u){for(let l=0;l<u;l+=2){const d=c+l*3,f=c+Math.min(u,l+2)*3;s(d,f,f+1,d+1)}}if(n==="杜鹃叶丛"){a(0,4);for(let c=0;c<12;c++)i(17+c*11)}else if(n==="映山红")for(let c=0;c<5;c++){const u=c*35;s(u+2,u+16,u+18,u+3),s(u+16,u+25,u+29,u+18),s(u+25,u+31,u+33,u+29)}else if(n==="溪蕨"){a(0,13);for(let c=0;c<30;c++){const u=44+18*c;s(u,u+6,u+8,u+2),r(u+6,u+16,u+8)}}else if(n==="细穗")for(let c=0;c<4;c++){const u=c*69;a(u,4);for(let l=0;l<13;l+=2){const d=u+17+4*l;r(d,d+2,d+3)}}else if(n==="野花")for(let c=0;c<3;c++){const u=c*90;a(u,4);for(let l=0;l<4;l++)i(u+17+11*l);for(let l=0;l<7;l++){const d=u+62+4*l;r(u+61,d+1,d+3)}}else throw Error("Unknown leaf geometry "+n);if(Math.max(...o)>=t.attributes.position.count)throw Error("Invalid "+n+" vertex references");return e.setIndex(o),e.boundingBox=t.boundingBox,e.boundingSphere=t.boundingSphere,e}function _g(t,n){const e=[],o=[],r=new Map,s=new Ee,i=new Vt,a=new pt,c=["杜鹃叶丛","映山红","溪蕨","细穗","野花"];for(const u of[t,n].filter(Boolean))for(const l of[...u.children]){const d=l.name.split("·")[1],f=d==="云松"||d==="林叶";if(!l.isInstancedMesh||!c.includes(d)&&!f)continue;o.push({mesh:l,parent:u});const m=new Map;for(let p=0;p<l.count;p++){l.getMatrixAt(p,s),a.setFromMatrixPosition(s);const h=Math.floor((a.x+2)/7)+","+Math.floor((a.z+2)/7);m.has(h)||m.set(h,[]),m.get(h).push(p)}const g=l.geometry;r.has(g)||r.set(g,f?g:Sg(g,d));const v=r.get(g);for(const[p,h]of m){const x=new ao(v,l.material,h.length);x.name=l.name+"·"+p,x.castShadow=l.castShadow&&d==="杜鹃叶丛",x.receiveShadow=!0,h.forEach((b,M)=>{l.getMatrixAt(b,s),x.setMatrixAt(M,s),l.getColorAt(b,i),x.setColorAt(M,i)}),x.computeBoundingBox(),x.boundingBox.expandByScalar(.034),x.boundingSphere=x.boundingBox.getBoundingSphere(new Tr),x.layers.set(Oe.aboveWater),t.add(x),e.push({mesh:x,simple:v,originalGeometry:g,near:!1,kind:d,fullShadow:l.castShadow})}u.remove(l)}return{mirrorEntries:e,update(u,l){const d=l==="high"?6.6:l==="low"?2.45:3.68;let f=!1;for(const m of e){const g=m.mesh;g.castShadow=m.fullShadow&&(l==="high"||m.kind==="杜鹃叶丛");const v=g.boundingBox.distanceToPoint(u.position),p=(m.kind==="溪蕨"||m.kind==="野花"?.77:1)*d,b=!(m.kind==="细穗"||m.kind==="野花")||v<(l==="high"?48:l==="low"?11:18)+(g.visible?1:0);g.visible!==b&&(g.visible=b,f=!0);const M=v<p+(m.near?.62:0);M!==m.near&&(m.near=M,g.geometry=M?m.originalGeometry:m.simple,f=!0)}return f},fullDetail(u){for(const l of e)t.remove(l.mesh);for(const{mesh:l,parent:d}of o)d.add(l);try{return u()}finally{for(const{mesh:l,parent:d}of o)d.remove(l);for(const l of e)t.add(l.mesh)}},stats:()=>({cells:e.length,near:e.filter(u=>u.near).length}),dispose(){for(const u of e)u.mesh.dispose();for(const[u,l]of r)u!==l&&l.dispose()}}}const qt=(t=0,n=0,e=0)=>new pt(t,n,e),on=qt(0,1,0),Te=Math.PI*2,te=(t,n,e=0)=>qt(Math.cos(t)*n,e,Math.sin(t)*n);function ln(t){return(n=0,e=1)=>(t=Math.imul(t,1664525)+1013904223>>>0,n+(e-n)*t/4294967296)}const _t=(t,n=1)=>new Vt(t).multiplyScalar(n);function qe(){const t=[],n=[],e=[],o=[];function r(c,u,l=0,d=0){return t.push(c.x,c.y,c.z),o.push(l,d),n.push(u.r,u.g,u.b),t.length/3-1}function s(c,u,l){e.push(c,u,l)}function i(c,u,l,d){e.push(c,u,d,u,l,d)}function a(c=!1){const u=new ae;return u.setAttribute("position",new It(t,3)),c&&u.setAttribute("uv",new It(o,2)),u.setAttribute("color",new Zo(n.map(l=>Math.max(0,Math.min(255,Math.round(255*l)))),3,!0)),u.setIndex(e),u.computeVertexNormals(),u.computeBoundingBox(),u.computeBoundingSphere(),u}return{vertex:r,quad:i,tri:s,geometry:a}}function un(t,n,e,o,r=!0){const s=new me(n,e);return s.name=o,s.castShadow=r,s.receiveShadow=!0,t.add(s),s}function so(t,n={}){return new Me({name:t,vertexColors:!0,roughness:.83,...n})}function pe(t,n,e,o,r,s,i,a=0,c=.067){const l=new Jr(n).getPoints(r),d=[],f=qt(),m=qt(),g=qt(),v=qt();let p=0;for(let h=0;h<=r;h++){f.subVectors(l[Math.min(r,h+1)],l[Math.max(h-1,0)]).normalize(),h||m.set(.13,Math.abs(f.y)>.8?0:1,.72),Math.abs(f.dot(m.clone().normalize()))>.998&&m.set(1,0,0),g.crossVectors(f,m).normalize(),v.crossVectors(g,f).normalize(),m.copy(v);const x=h/r,b=e*(1-x)+o*x;h&&(p+=l[h].distanceTo(l[h-1]));const M=b*(1+.052*Math.sin(x*16+a));for(let y=0;y<s;y++){const w=Te*y/s+.29*x,S=Math.sin(3*w+a)+Math.sin(5*w+a*.62+x*5)*.66,_=M*(1+c*S),L=l[h].clone().addScaledVector(g,_*Math.cos(w)).addScaledVector(v,_*Math.sin(w)),C=t.vertex(L,_t(i,(.77+.22*Math.sin(w+a)+.1*S)*(.86+x*.18)),y/s*Math.max(.35,e*7),p/.88);y||d.push(C)}if(h)for(let y=0;y<s;y++){const w=d[h-1]+y,S=d[h-1]+(y+1)%s;t.quad(w,w+s,S+s,S)}}for(const h of[0,r]){const x=t.vertex(l[h],_t(i,.72));for(let b=0;b<s;b++){const M=d[h]+b,y=d[h]+(b+1)%s;h?t.tri(y,M,x):t.tri(M,y,x)}}return h=>{const x=Xt.clamp(h,0,1)*r,b=Math.min(r-1,Math.floor(x));return l[b].clone().lerp(l[b+1],x-b)}}function br(t,n,e,o,r,s=!0){if(!r.length)return;const i=new ao(n,e,r.length),a=new Ee,c=new Eo;r.forEach(({pos:l,dir:d,rot:f,scale:m,tone:g},v)=>{c.setFromUnitVectors(on,d).multiply(new Eo().setFromAxisAngle(on,f)),a.compose(l,c,m),i.setMatrixAt(v,a),i.setColorAt(v,g)});const u=i.instanceColor;return u&&u.array.every(l=>l>=0&&l<=1)&&(i.instanceColor=new ca(Uint8Array.from(u.array,l=>Math.round(255*l)),3,!0),i.getColorAt=function(l,d){return d.fromBufferAttribute(this.instanceColor,l)}),i.castShadow=s,i.receiveShadow=!0,i.name=o,i.computeBoundingBox(),i.computeBoundingSphere(),t.add(i),i}function ho(t,n){const e=new Nd(t.map(i=>new Yt(...i)),n);e.normalizeNormals();const o=[],r=e.index.array,s=t.length;for(let i=0;i<r.length;i+=3){const a=r[i],c=r[i+1],u=r[i+2];+!t[a%s][0]+ +!t[c%s][0]+ +!t[u%s][0]<2&&o.push(a,c,u)}return e.setIndex(o),e}function Lg(t){const{position:n,normal:e,uv:o}=t.attributes;for(let r=0;r<n.count;r++)Math.abs(e.getY(r))>.67?o.setXY(r,(n.getX(r)+.11)/.45,(n.getZ(r)+.32)/1.55):o.setXY(r,o.getX(r)*6,n.getY(r)*3)}function Cg(t,n,e=1){const o=n.slice(-8);let r=.021;for(let i=1;i<o.length;i++){const[a,c]=o[i-1],[u,l]=o[i];if(t>=u&&t<=a){r=l+(c-l)*(t-u)/(a-u);break}}const s=2*e*Math.max(.001,.07-r);return[6.1,14.1,35.7].map(i=>Math.exp(-i*s))}function Mu(t){const n=new Do(1,1,6,7),{position:e}=n.attributes,o=[];for(let r=0;r<e.count;r++){const s=2*e.getX(r),i=e.getY(r)+.5,a=45e-5+.0105*Math.sin(Math.PI*i)**.52*(.68+.56*i),c=s*(.54+.42*Math.sin(t));e.setXYZ(r,s*a+.002*i*i,1e-4+.0018*s*s*i+.0027*i**4*(1+c)+44e-5*(1-i),.014-.028*i+.0025*Math.exp(-s*s*18)*i**6),o.push(.76+.24*i,.34+.61*i,.55+.42*i)}return n.setAttribute("color",new It(o,3)),n.computeVertexNormals(),n}function Tg(t,n){const e=t.onBeforeCompile,o=t.customProgramCacheKey();t.onBeforeCompile=function(r,...s){e.call(this,r,...s),r.fragmentShader=r.fragmentShader.replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      vec3 teaWorld=(vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition;
      vec2 teacup=vec2(teaWorld.x+.65,abs(teaWorld.z+.705)-.315)/${n};
      float radius=length(teacup);
      float meniscus=smoothstep(.074,.081,radius);
      float bowlSky=smoothstep(-.022,.071,teacup.y*.52+teacup.x);
      diffuseColor.rgb*=mix(vec3(.69,.58,.45),vec3(1.34,1.17,1.09),bowlSky);
      diffuseColor.rgb*=1.-.29*meniscus;
      roughnessFactor=mix(.047,.093,meniscus);`).replace("#include <opaque_fragment>",`
        // Thin-film edge reflects more of the shaded inside of the cup.
        float rimGlint=smoothstep(.0775,.0815,radius)*(1.-smoothstep(.0815,.083,radius));
        outgoingLight+=vec3(.168,.107,.029)*rimGlint*(.39+.61*bowlSky);
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>o+"|tea-infusion-52"}function Eg(t,n,e){const o=t.onBeforeCompile,r=t.customProgramCacheKey();t.onBeforeCompile=function(s,...i){o.call(this,s,...i),s.vertexShader=`varying vec3 vKiln;
`+s.vertexShader.replace("#include <project_vertex>",`vKiln=(modelMatrix*vec4(transformed,1.)).xyz;
#include <project_vertex>`),s.fragmentShader=`varying vec3 vKiln;
`+s.fragmentShader.replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      vec3 w=vKiln;
      float h=w.y-1.435;
      float r=length(vec2(w.x+.65,abs(w.z+.705)-.315))/${n};
      float cup=1.-smoothstep(.115,.122,r);
      float s=length(w.xz+vec2(.60,.70))/${e};
      float cupH=h/${n};
      float seat=(1.-smoothstep(.016,.022,cupH))*cup*(1.-smoothstep(.042,.064,r));
      float shoulder=1.-smoothstep(.0,.026,abs(mix(h,cupH,cup)-.041));
      float rim=cup*smoothstep(.092,.106,cupH);
      float lid=(1.-smoothstep(.064,.076,s))*(1.-smoothstep(.001,.005,abs((h-.027)/${e}-.151)));
      float foot=(1.-smoothstep(.008,.032,h))*(1.-cup);
      float phase=h*1120.+.31*sin(w.x*137.+w.z*91.);
      float rings=sin(phase)*(1.-smoothstep(.9,3.1,fwidth(phase)));
      float tone=.008*rings+.021*sin(w.x*93.-h*124.)*cos(w.z*83.+h*51.);
      float pool=clamp(.57*shoulder+.42*foot+.18*cos(phase*.059)*sin(w.z*76.),0.,1.);
      diffuseColor.rgb*=vec3(1.+tone)*mix(vec3(1.),vec3(.46,.71,.69),pool);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.77,.79,.64),rim*.36);
      diffuseColor.rgb*=1.-.56*seat-.42*lid;
      roughnessFactor=clamp(roughnessFactor+.022*rings+.023*shoulder-.038*pool,.14,.32);`)},t.customProgramCacheKey=()=>r+"|celadon-v45"}const Ag=(t,n,e)=>{const o=Math.max(0,Math.min(1,(e-t)/(n-t)));return o*o*(3-2*o)};function qg(t,n){const e=Math.hypot(t,n/.89)-6.22,o=(Math.hypot((t-2)/13,(n-23)/12.5)-1)*12.5;return Ag(-1.24,-.38,Math.min(e,o))}const Dg=`
float pavilionSkyVisibility(vec3 p){
  float r=max(abs(p.z),max(abs(.8660254*p.x+.5*p.z),abs(.8660254*p.x-.5*p.z)));
  float depth=max(0.0,4.48-p.y),rim=max(0.0,4.035-r);
  float cover=rim*rim/(rim*rim+depth*depth+.08);
  return 1.0-.42*cover*(1.0-smoothstep(4.22,4.53,p.y))*smoothstep(.35,.65,p.y);
}
float pavilionColumnContact(vec3 p){
  vec2 a=abs(p.xz);
  float d=min(length(a-vec2(3.14,0.0)),length(a-vec2(1.57,2.71932)));
  float floorWeight=smoothstep(.63,.68,p.y)*(1.0-smoothstep(.70,.82,p.y));
  return 1.0-.18*(1.0-smoothstep(.24,.49,d))*floorWeight;
}
float pavilionStoneWetness(vec3 p){
  float line=-.15+.024*sin(p.x*2.3+p.z*1.7)+.016*sin(p.x*5.1-p.z*3.2);
  return 1.0-smoothstep(line-.10,line+.24,p.y);
}
`,Pg=new Set(["wood","darkWood","木端面","wood·木端面","darkWood·木端面","stone","stoneDark","tileDark"]);function zg(t){const n=new Set;t.traverse(e=>{if(e.isMesh)for(const o of Array.isArray(e.material)?e.material:[e.material])o?.isMeshStandardMaterial&&Pg.has(o.name)&&n.add(o)});for(const e of n){if(e.userData.pavilionShadingV16)continue;const o=e.onBeforeCompile,r=e.customProgramCacheKey,s=e.name==="wood"||e.name==="darkWood",i=e.name==="stone"||e.name==="stoneDark";e.onBeforeCompile=function(a,c){o?.call(this,a,c);const u=`varying vec3 vPavilionShadeWorld;
`+(i?`varying float vShoreExposure;
`:"");a.vertexShader=u+a.vertexShader.replace("#include <project_vertex>",`
        vec4 pavilionShadePoint=vec4(transformed,1.0);
        #ifdef USE_INSTANCING
          pavilionShadePoint=instanceMatrix*pavilionShadePoint;
        #endif
        vPavilionShadeWorld=(modelMatrix*pavilionShadePoint).xyz;
        ${i?`
        vec2 shoreP=vPavilionShadeWorld.xz;
        float islandD=length(shoreP/vec2(1.,.89))-6.22;
        float courtD=(length((shoreP-vec2(2.,23.))/vec2(13.,12.5))-1.)*12.5;
        vShoreExposure=smoothstep(-1.24,-.38,min(islandD,courtD));`:""}
        #include <project_vertex>`),a.fragmentShader=u+Dg+a.fragmentShader,s&&(a.fragmentShader=a.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        vec3 pWood=vPavilionShadeWorld;
        vec2 offsetWood=pWood.xz+vec2(.65,.70);
        float tableTop=(1.-smoothstep(.64,.66,length(offsetWood)))*(1.-smoothstep(.001,.009,abs(pWood.y-1.435)));
        float railing=smoothstep(1.5,2.8,length(pWood.xz))*(1.-smoothstep(.12,.39,abs(pWood.y-1.48)));
        float moisture=.5;
        #ifdef USE_MAP
          moisture=smoothstep(.54,.85,texture2D(map,vMapUv*vec2(.25,.77)).g);
        #endif
        float dryFoot=(1.-smoothstep(.82,1.44,pWood.y))*(.30+.70*moisture);
        roughnessFactor=clamp(roughnessFactor-.16*tableTop-.072*railing+.047*dryFoot,.27,.90);
        diffuseColor.rgb*=mix(vec3(1.),vec3(1.17,1.11,1.04),tableTop);
        diffuseColor.rgb*=mix(vec3(1.),vec3(.71,.75,.73),dryFoot);`)),i&&(a.fragmentShader=a.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        float pavilionWet=vShoreExposure*pavilionStoneWetness(vPavilionShadeWorld);
        // Damp mineral pores darken before lighting; do not tint the reflection
        // or bake any light into albedo. Keep this subtle because the original
        // vertex colour already contains broad moisture variation.
        // Mineral staining and soft moss in porous spots just above the lake.
        vec3 rock=vPavilionShadeWorld;
        float seam=.5+.25*sin(rock.x*5.3+rock.z*4.5)+.25*sin(rock.z*11.-rock.x*9.4);
        #ifdef USE_MAP
          float pit=texture2D(map,vMapUv*vec2(1.84,1.22)+.37).g;
          seam=mix(seam,smoothstep(.31,.84,pit),.62);
          pavilionWet*=.89+.11*seam;
          float tread=smoothstep(.60,.94,abs(inverseTransformDirection(normalize(vNormal),viewMatrix).y));
          float aged=smoothstep(.34,.75,pit);
          roughnessFactor=clamp(roughnessFactor+.035*(1.-tread)-.038*aged,.48,.97);
          diffuseColor.rgb*=mix(vec3(.946,.945,.938),vec3(1.031,1.037,1.049),aged);
        #endif
        float moss=vShoreExposure*(1.-smoothstep(.09,.41,rock.y+.18*(.5-seam)))*smoothstep(-.22,-.04,rock.y);
        float pore=smoothstep(.62,.97,roughnessFactor);
        diffuseColor.rgb*=mix(vec3(1.),vec3(.58,.76,.43),moss*(.27+.68*seam)*pore);
        diffuseColor.rgb*=mix(vec3(1.0),vec3(.67,.76,.74),pavilionWet);
        roughnessFactor=mix(roughnessFactor,max(.24,roughnessFactor*.52),pavilionWet*.78);`)),a.fragmentShader=a.fragmentShader.replace("#include <aomap_fragment>",`#include <aomap_fragment>
        float pavilionSky=pavilionSkyVisibility(vPavilionShadeWorld);
        ${i?"pavilionSky*=pavilionColumnContact(vPavilionShadeWorld);":""}
        #if NUM_DIR_LIGHTS > 0
          // Diffuse return from the sunlit apron below the eaves. Open
          // railings receive more than the sheltered centre. No light pass.
          vec3 nWorld=inverseTransformDirection(normal,viewMatrix);
          float trim=smoothstep(.5,1.8,vPavilionShadeWorld.y)*(1.-smoothstep(4.32,4.8,vPavilionShadeWorld.y));
          float sunPatch=trim*(.42+.58*smoothstep(.95,3.15,length(vPavilionShadeWorld.xz)));
          float groundIrradiance=.098*sunPatch*clamp(.38-.62*nWorld.y,0.,1.);
          reflectedLight.indirectDiffuse+=groundIrradiance*diffuseColor.rgb*directionalLights[0].color;
        #endif
        reflectedLight.indirectDiffuse*=pavilionSky;
        reflectedLight.indirectSpecular*=mix(1.0,pavilionSky,.42);`)},e.customProgramCacheKey=function(){return`${r?.call(this)??""}|pavilion-v47-${i?"wet-stone":s?"rubbed-wood":"shelter"}`},e.userData.pavilionShadingV16=!0,e.needsUpdate=!0}return n.size}function Rt(t,n=0){let e=Math.imul(t+1,1597334677)^Math.imul(n+17,3812015801);return e=Math.imul(e^e>>>16,2246822519),((e^e>>>13)>>>0)/4294967296}function Sr(t,n="y"){const{position:e,normal:o,uv:r}=t.attributes,s={x:0,y:1,z:2}[n],i=(s+1)%3,a=(s+2)%3;t.userData.timberAxis=s;const c=new pt,u=new pt;for(let l=0;l<e.count;l++)c.fromBufferAttribute(e,l),u.fromBufferAttribute(o,l),Math.abs(u.getComponent(s))>.95?r.setXY(l,c.getComponent(i)/.22+.5,c.getComponent(a)/.22+.5):r.setXY(l,c.getComponent(Math.abs(u.getComponent(i))>Math.abs(u.getComponent(a))?a:i)/.22+.5,c.getComponent(s)/2+.5);return t}function Rg(t){t.updateMatrixWorld(!0);let n=0;const e=new pt;t.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;const r=o.material.name,s=r==="bankRock",i=r==="stone"||r==="stoneDark"||s,a=r==="wood"||r==="darkWood"||r==="木端面",c=r==="bark",u=r==="石灰抹面";if(!(i||a||c||u||(r==="tile"||r==="tileLight")))return;n+=o.userData.priorSurfaceCount??0;const d=o.userData.surfaceSeed??++n,f=o.geometry.clone();o.geometry=f;const{position:m,normal:g,uv:v}=f.attributes,p=new Float32Array(m.count*3),h=s?.65+Rt(d,1)*.34:i?.82+Rt(d,1)*.18:a?.86+Rt(d,1)*.14:.9+Rt(d,1)*.1,x=(Rt(d,2)-.5)*(i?.065:.035),b=Rt(d,3)*8,M=Rt(d,4)*8;for(let y=0;y<m.count;y++){if(e.fromBufferAttribute(m,y).applyMatrix4(o.matrixWorld),v&&r!=="木端面")if(u){const C=Math.abs(g.getZ(y))>.5;v.setXY(y,(C?m.getX(y):m.getZ(y))*1.2+b,m.getY(y)*1.2+M)}else if(a){const E=["LatheGeometry","CylinderGeometry","TubeGeometry"].includes(f.type)?1:.51;v.setXY(y,v.getX(y)*E+b%1,v.getY(y)*1.38+M%1)}else v.setXY(y,v.getX(y)+b,v.getY(y)+M);const w=i||u?Xt.smoothstep(.22-e.y,0,.25)*(i?.31+.69*qg(e.x,e.z):1):c?Xt.smoothstep(.32-m.getY(y),0,.4):0,S=i&&Math.max(Math.abs(g.getX(y)),Math.abs(g.getY(y)),Math.abs(g.getZ(y)))<.92?.055:0,_=c?Math.sin(m.getY(y)*4.7+m.getX(y)*7)*.025:0,L=h-w*.19+S+_;p.set([Xt.clamp(L+x-w*.025,.5,1),Xt.clamp(L+w*.012,.5,1),Xt.clamp(L-x-w*.035,.5,1)],y*3)}f.setAttribute("color",new It(p,3)),o.material.vertexColors=!0})}const Qe=(t,n)=>t.map((e,o)=>e+n[o]),Be=(t,n)=>t.map((e,o)=>e-n[o]),Pe=(t,n)=>t.map(e=>e*n),_o=(t,n)=>t.reduce((e,o,r)=>e+o*n[r],0),Xn=(t,n)=>[t[1]*n[2]-t[2]*n[1],t[2]*n[0]-t[0]*n[2],t[0]*n[1]-t[1]*n[0]],dn=t=>Pe(t,1/(Math.hypot(...t)||1));function bu(t,n,e){const o=t.parent>=0&&t.r0>t.r1?t.r0*.14*Math.exp(-n*e/Math.max(t.r0*2.1,.012)):0,r=t.parent<0?t.r0*.18*Math.exp(-n*e/.15):0;return t.r1+(t.r0-t.r1)*(1-n)**.86+o+r}function Wa(t,n){const e=n.r0>=.09?14:n.r0>=.023?10:n.r0>=.008?8:6,o=[];let r=null;for(let s=0;s<=n.segments;s++){const i=s/n.segments,a=t.at(i),c=dn(Be(t.at(Math.min(1,i+5e-4)),t.at(Math.max(0,i-5e-4)))),u=r??(Math.abs(c[1])<.9?[0,1,0]:[1,0,0]);let l=dn(Be(u,Pe(c,_o(u,c))));Math.hypot(...l)<.5&&(l=dn(Xn(c,[0,0,1])));const d=dn(Xn(c,l));r=l;const f=bu(n,i,t.length),m=[];for(let g=0;g<e;g++){const v=g/e*2*Math.PI,p=1+.027*Math.sin(v*3+i*9)+.014*Math.cos(v*5-i*7);m.push(Qe(a,Pe(Qe(Pe(l,Math.cos(v)),Pe(d,Math.sin(v))),f*p)))}o.push({center:a,axis:c,n:l,q:d,radius:f,vertices:m})}return{rings:o,sides:e,length:t.length}}function di(t,n,e){const o=t.rings[n],r=(e/(Math.PI*2)%1+1)%1*t.sides,s=Math.floor(r),i=r-s,a=Qe(Pe(o.vertices[s],1-i),Pe(o.vertices[(s+1)%t.sides],i)),c=dn(Be(a,o.center));return{surface:a,radial:c,tangent:o.axis,center:o.center,radius:Math.hypot(...Be(a,o.center))}}function yu(t){const{rings:n,sides:e,length:o}=t,r=[],s=[],i=[],a=[];for(let c=0;c<n.length;c++){const u=n[c];for(let l=0;l<=e;l++){const d=l%e,f=u.vertices[d],m=u.vertices[(d+e-1)%e],g=u.vertices[(d+1)%e],v=n[Math.max(0,c-1)].vertices[d],p=n[Math.min(n.length-1,c+1)].vertices[d],h=dn(Xn(Be(g,m),Be(p,v)));if(r.push(...f),s.push(...h),i.push(l/e*Math.max(1,Math.round(n[0].radius*2*Math.PI/.42)),c/(n.length-1)*o/.9),c<n.length-1&&l<e){const x=c*(e+1)+l,b=x+e+1;a.push(x,x+1,b,b,x+1,b+1)}}}for(const c of[0,1]){const u=n[c?n.length-1:0],l=r.length/3,d=Pe(u.axis,c?1:-1);r.push(...u.center),s.push(...d),i.push(.5,.5);for(let f=0;f<=e;f++){const m=f/e*Math.PI*2;r.push(...u.vertices[f%e]),s.push(...d),i.push(.5+.5*Math.cos(m),.5+.5*Math.sin(m))}for(let f=0;f<e;f++)c?a.push(l,l+1+f,l+2+f):a.push(l,l+2+f,l+1+f)}return{position:r,normal:s,uv:i,index:a}}const sr=2*Math.PI,Ig=t=>t<=.04045?t/12.92:((t+.055)/1.055)**2.4,Kn=t=>[1,3,5].map(n=>Ig(parseInt(t.slice(n,n+2),16)/255)),Wr=(t,n,e)=>t.map((o,r)=>o+(n[r]-o)*e),Og=(t,n=0,e=1)=>Math.max(n,Math.min(e,t)),Ng=24,Yd=.0348,wu=Object.freeze([.08,.056,.035,.009]);function Jd(){const t=[],n=[],e=[],o=[],r={},s=(u,l,d=[.5,.5])=>{const f=t.length/3;return t.push(...u),n.push(...l),e.push(...d),f},i=(u,l,d)=>o.push(u,l,d);function a(u,l){const d=o.length;l(),(r[u]??=[]).push([d,o.length])}function c(){const u=new Float64Array(t.length);for(let l=0;l<o.length;l+=3){const[d,f,m]=o.slice(l,l+3).map(v=>t.slice(v*3,v*3+3)),g=Xn(Be(f,d),Be(m,d));for(let v=0;v<3;v++)for(let p=0;p<3;p++)u[o[l+v]*3+p]+=g[p]}for(let l=0;l<u.length;l+=3){const d=dn(Array.from(u.slice(l,l+3)));u.set(d,l)}return{position:t,color:n,uv:e,index:o,normal:Array.from(u),parts:r}}return{v:s,tri:i,part:a,finish:c}}function Tl(t,n,e,o,r=!1){const s=Array.from({length:n+1},(a,c)=>Array.from({length:e+1},(u,l)=>{const d=c/n,f=l/e*2-1,{p:m,c:g}=o(d,f,c,l);return t.v(m,g,[l/e,d])})),i=(a,c,u)=>r?t.tri(a,u,c):t.tri(a,c,u);for(let a=0;a<n;a++)for(let c=0;c<e;c++){const u=s[a][c],l=s[a][c+1],d=s[a+1][c],f=s[a+1][c+1];i(u,d,l),i(l,d,f)}}function Oi(t,n,e,o,r){const s=n.map((i,a)=>{const c=dn(Be(n[Math.min(a+1,n.length-1)],n[Math.max(0,a-1)])),u=dn(Xn(c,Math.abs(c[1])>.88?[1,0,0]:[0,1,0])),l=Xn(c,u);return Array.from({length:o},(d,f)=>t.v(Qe(i,Qe(Pe(u,e[a]*Math.cos(f*sr/o)),Pe(l,e[a]*Math.sin(f*sr/o)))),r[Math.min(a,r.length-1)]))});for(let i=0;i<s.length-1;i++)for(let a=0;a<o;a++){const c=(a+1)%o,u=s[i][a],l=s[i][c],d=s[i+1][a],f=s[i+1][c];t.tri(u,l,d),t.tri(l,f,d)}for(const i of[0,s.length-1]){const a=t.v(n[i],r[Math.min(i,r.length-1)]);for(let c=0;c<o;c++){const u=(c+1)%o;i?t.tri(a,s[i][c],s[i][u]):t.tri(a,s[i][u],s[i][c])}}}function hi(t,n,e,o,r){const s=o?8:5,i=o?4:2,a=[],c=t.v(Qe(n,[0,-e[1],0]),r),u=t.v(Qe(n,[0,e[1],0]),r);for(let l=1;l<i;l++){const d=l/i*Math.PI;a.push(Array.from({length:s},(f,m)=>{const g=m*sr/s;return t.v(Qe(n,[e[0]*Math.sin(d)*Math.cos(g),-e[1]*Math.cos(d),e[2]*Math.sin(d)*Math.sin(g)]),r)}))}for(let l=0;l<s;l++){const d=(l+1)%s;t.tri(c,a[0][l],a[0][d]),t.tri(u,a.at(-1)[d],a.at(-1)[l]);for(let f=0;f<a.length-1;f++)t.tri(a[f][l],a[f+1][l],a[f][d]),t.tri(a[f][d],a[f+1][l],a[f+1][d])}}function hc(t=0,n=!0){const e=n==="medium";n=n===!0;const o=Jd();if(t===3){const h=Kn("#906348"),x=Kn("#a1a25e");return o.part("closed-leaf-bud",()=>{if(n||e){Oi(o,[[0,0,0],[0,.002,0],[0,.005,0],[0,.009,0]],[.0013,.0021,.00165,12e-5],8,[h,h,x,x]);return}const b=o.v([0,0,0],h),M=o.v([0,.009,0],x),y=[];for(let w=0;w<4;w++){const S=w*sr/4;y.push(o.v([.0021*Math.cos(S),.0028,.0021*Math.sin(S)],h))}for(let w=0;w<4;w++){const S=(w+1)%4;o.tri(b,y[w],y[S]),o.tri(M,y[S],y[w])}}),o.finish()}const r=wu[t],s=r*(t===2?.24:.27),i=r*.12,a=.0032,c=a+i,u=Kn("#a6a567"),l=Kn(t===0?"#768f51":t===1?"#94a662":"#a2aa70"),d=Kn("#7f884d"),f=Kn("#c0c28a"),m=Kn("#9a6652");o.part("bud-scales",()=>hi(o,[0,.002,0],[.0023,.0035,.0018],n,m)),o.part("petiole",()=>Oi(o,[[0,.001,0],[0,a,0],[0,c,.001]],[85e-5,7e-4,6e-4],n?6:4,[m,u,u]));const g=n||e?40:8,v=n?6:2;function p(h,x,b=0){const M=s*.5*Math.max(4e-4,Math.sin(Math.PI*h))**.83*(1-.19*h)*(1+b),y=.012*(r/.08)*h*h,w=(t===2?.53:.2)*M*Math.abs(x);return[x*M+r*.045*Math.sin(Math.PI*h)*h,c+r*h,.001+y+w+.002*Math.sin(Math.PI*h)*(1-x*x)]}return o.part("blade",()=>Tl(o,g,v,(h,x,b,M)=>{const y=(n||e)&&Math.abs(x)>.99?b%2===0?.038:-.035:0,w=Math.abs(x)<.01?.48:Math.max(0,1-Math.abs(Math.sin((h-Math.abs(x)*.075)*Math.PI*12)))*.16;return{p:p(h,x,y),c:Wr(Wr(l,d,Math.abs(x)*.29),f,w)}})),o.finish()}function pi(t=!0,n=0,e=!1){const o=t==="medium";t=t===!0;const r=Jd(),s=Kn("#a25259"),i=Kn("#9a9360"),a=Kn("#bc526e"),c=Kn("#f3aebe"),u=Kn("#ffe5dc"),l=Kn("#f2c1bb"),d=Kn("#e8b154"),f=Kn("#c8cf89"),m=n===0?1:.77,g=n===0?.0038:.01,v=.0055,p=(h,x,b,M)=>[Math.cos(h)*x+Math.sin(h)*M,b,-Math.sin(h)*x+Math.cos(h)*M];t&&r.part("pedicel",()=>Oi(r,[[0,0,0],[0,.0015,0]],[.0011,.00145],7,[i,s])),r.part("hypanthium",()=>{const h=t?15:5,x=t?[[.0013,.0013],[.0028,.0022],[v,.0034],[v-45e-5,.0029],[.0024,.0011]]:[[0,.0012],[v,.0034]],b=x.map(([M,y],w)=>Array.from({length:h},(S,_)=>{const L=_*sr/h;return r.v([y*Math.cos(L),M,-y*Math.sin(L)],Wr(w>=3?a:i,s,w>=3?.3:.65))}));for(let M=0;M<b.length-1;M++)for(let y=0;y<h;y++){const w=(y+1)%h;r.tri(b[M][y],b[M][w],b[M+1][y]),r.tri(b[M][w],b[M+1][w],b[M+1][y])}});for(let h=0;h<5;h++){const x=(h+.5)*sr/5,b=(M,y)=>{const w=.00155*(1-M)+.00145*Math.sin(Math.PI*M)+2e-5*M,S=n===2;return{p:p(x,y*w,v-45e-5+(S?.007:-.001)*M+75e-5*Math.sin(Math.PI*M),.0031+(S?.00165:.0039)*M),c:Wr(i,s,.42+.38*M)}};r.part("sepal",()=>{if(t||o){Tl(r,t?5:2,t?4:1,b);return}const M=[[0,-1],[1,0],[0,1]].map(([y,w])=>{const S=b(y,w);return r.v(S.p,S.c)});r.tri(...M)})}for(let h=0;h<5;h++){let M=function(y,w){const S=.5-.5*Math.cos(Math.PI*y),_=Math.sin(Math.PI*y);if(n===2){const D=.003*(1-S)+.0043*Math.sin(Math.PI*S)+14e-5*S,R=x+w*.65+.16*S;return{p:[Math.sin(R)*D,v+.0114*S+3e-4*_*(1-w*w),Math.cos(R)*D],c:Wr(a,c,.16+.58*S)}}const L=(76e-5*(1-S)+.00885*Math.max(.001,_)**.91*(.44+.78*S))*b,C=w*L*(n===1?.84:1)+7e-4*_*S*Math.sin(h+1),E=.0031+m*(.0147*S*b+45e-5*_*w*Math.sin(h*1.8)),P=g*(.6*S+.4*S*S)+82e-5*S*Math.sin(h*2.12+.4),A=v+P+.0019*_*w*w+62e-5*_*w*Math.cos(h)+52e-5*S*S*Math.cos(4*w+h),T=.11*(1-S)*Math.max(0,Math.cos(10*w+1.3*S))**4,q=Wr(Wr(a,c,Og(1.68*S+.13-T)),u,.05+S*.56+Math.abs(w)*.1);return{p:p(x,C,A,E),c:q}};const x=h*sr/5+.055*Math.sin(h*2.3),b=1+.047*Math.sin(h*2.7+.4);r.part("petal",()=>{if(t||o)Tl(r,t?10:5,t?5:3,M,n===2);else{const y=[[0,-1],[.39,-1],[.64,-1],[.83,-1],[1,0],[.83,1],[.64,1],[.39,1],[0,1]],w=M(.57,0),S=r.v(w.p,w.c);e&&n!==2&&(y[0]=[0,0],y.pop());const _=y.map(([L,C])=>{const E=M(L,C);return r.v(E.p,E.c)});n===2&&_.reverse();for(let L=0;L<_.length;L++)r.tri(S,_[L],_[(L+1)%_.length])}})}if(n!==2)if(t&&r.part("ovary",()=>hi(r,[0,.0037,0],[.0014,.0019,.00135],!0,i)),t||o){for(let h=0;h<Ng;h+=o?2:1){const x=h<14,b=x?h:h-14,M=b/(x?14:10)*sr+(x?0:.23),y=x?.00265:.0018,w=x?.0074:.0052,S=.0095+.0037*(.5+.5*Math.sin(h*2.39996)),_=p(M,0,v-6e-4,y),L=p(M,0,.0085,y+(w-y)*.45),C=p(M,0,S,w*(n===1?.83:1));r.part("stamen",()=>{const E=dn(Xn(Be(C,_),[0,1,0])),P=dn(Xn(Be(C,_),E));for(const A of o?[E]:[E,P]){const T=[_,L,C],q=[18e-5,14e-5,11e-5],D=T.map((R,z)=>[-1,1].map(N=>r.v(Qe(R,Pe(A,N*q[z])),z?l:a)));for(let R=0;R<2;R++)r.tri(D[R][0],D[R+1][0],D[R][1]),r.tri(D[R][1],D[R+1][0],D[R+1][1])}if(!o)hi(r,C,[48e-5,34e-5,36e-5],!1,d);else{const A=r.v(Qe(C,Pe(E,48e-5)),d),T=r.v(Qe(C,Pe(E,-48e-5)),d),q=r.v(Qe(C,[0,48e-5,0]),d);r.tri(A,T,q)}})}r.part("pistil",()=>{Oi(r,[[0,.0045,0],[3e-4,.0094,1e-4],[5e-4,.0125,15e-5]],[4e-4,29e-5,24e-5],5,[i,f,f]),hi(r,[5e-4,.0125,15e-5],[62e-5,36e-5,55e-5],t,f)})}else r.part("center",()=>{const h=r.v([0,.0077,0],d),x=[];for(let b=0;b<5;b++){const M=b*sr/5;x.push(r.v([.0033*Math.cos(M),v,-.0033*Math.sin(M)],a))}for(let b=0;b<5;b++)r.tri(h,x[b],x[(b+1)%5])});return r.finish()}function Gg(t,n=!1){const e=t.axis,o=Math.abs(e[1])>.94?[0,0,1]:[0,1,0],r=dn(Xn(e,o)),s=dn(Xn(r,e)),i=n?t.roll:(t.roll-Math.PI)*.22,a=Math.cos(i),c=Math.sin(i);return{x:Qe(Pe(r,a),Pe(s,-c)),y:e,z:Qe(Pe(r,c),Pe(s,a))}}const Un=Math.PI*2,Pn=(...t)=>new pt(...t);function ff(t,n){const e=document.createElement("canvas");return e.width=t,e.height=n,e}function df(t,n){const e=new jn(t);return e.name=n,e.wrapS=ro,e.anisotropy=4,e}function hf(t,n,e,o,r,s){t.save(),t.translate(n,e),t.rotate(o),t.scale(r,Math.abs(r)),t.lineCap="round",t.lineJoin="round";function i(c,u){t.beginPath(),t.moveTo(c[0],c[1]);for(let l=2;l<c.length;l+=2)t.lineTo(c[l],c[l+1]);t.strokeStyle="rgba(27,64,75,.35)",t.lineWidth=u*1.58,t.stroke(),t.strokeStyle="rgba(19,54,66,.88)",t.lineWidth=u,t.stroke()}function a(c,u,l,d){t.save(),t.translate(c,u),t.rotate(l),t.scale(d,d);const f=t.createLinearGradient(0,0,26,0);f.addColorStop(0,"rgba(22,59,77,.92)"),f.addColorStop(1,"rgba(47,116,118,.54)"),t.fillStyle=f,t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(6,-6,20,-4,28,-1),t.bezierCurveTo(16,-.4,8,5,0,0),t.fill(),t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(14,-2,22,-1),t.strokeStyle="#d0e1c8",t.lineWidth=.53,t.stroke(),t.restore()}i([-94,34,-74,30,-65,21,-41,17,-32,11,-7,5,5,7,16,0],3.1),i([13,2,36,-9,53,-10,64,-15,86,-20],1.55),i([-61,20,-52,7,-53,-2,-44,-21,-44,-30],1.8),i([-36,12,-25,18,-6,21,14,27,33,22],1.36),i([3,6,12,-9,13,-22,27,-36],1.63),i([34,-9,49,1,71,4],1.12),i([-51,0,-65,-8,-68,-17],1.28);for(const c of[[-65,21,-2,.95],[-65,23,-2.7,1.14],[-31,11,-1.25,.89],[-24,9,-.8,.7],[11,25,.82,.7],[10,25,1.2,.52],[39,-9,-1.08,.93],[47,-10,-.58,.64],[56,1,.55,.85],[-48,-12,-2.2,.62],[14,-19,-.25,.65]])a(...c);for(const[c,[u,l,d]]of[[-44,-25,8.1],[-64,-13,5.2],[-27,11,5.8],[-7,5,10],[11,-14,7.7],[28,-36,4.3],[35,-9,6.6],[73,4,4.7],[81,-20,7.5],[32,22,5.9],[2,24,5.6],[-74,28,7.1]].entries()){t.save(),t.translate(u,l),t.rotate(Rt(c,s)*Un);for(let f=0;f<5;f++)t.rotate(Un/5),t.beginPath(),t.ellipse(0,-d*.55,d*.39,d*(.44+.18*Rt(c*5+f,s)),0,0,Un),t.fillStyle=f%2?"rgba(243,177,153,.95)":"rgba(244,210,185,.98)",t.fill(),t.strokeStyle="rgba(126,61,52,.93)",t.lineWidth=.96,t.stroke(),t.beginPath(),t.moveTo(0,0),t.lineTo(.8,-d*.6),t.stroke();t.beginPath(),t.arc(0,0,d*.25,0,Un),t.fillStyle="#994834",t.fill(),t.restore()}t.restore()}function Kg(t){const o=ff(512,160),r=o.getContext("2d");r.fillStyle="#fafffb",r.fillRect(0,0,512,160),hf(r,128,83,-.09,1.06,14),hf(r,388,81,.23,-.86,62);const s=r.getImageData(0,0,512,160),i=s.data,a=256,c=128,u=ff(a,c),l=u.getContext("2d"),d=l.createImageData(a,c);for(let m=0;m<160;m++)for(let g=0;g<512;g++){const v=m*512+g,p=g/512,h=m/160,x=Rt(v,31),b=1.85*Math.sin(6*Un*p+h*17)*Math.cos(3*Un*p-h*22)+x*3,M=x>.998?42*Rt(v,232):0,y=Math.pow(Math.sin(Math.PI*h),3)*(2+2*Math.sin(Un*p*4+h*11));i[v*4]+=b-y-M,i[v*4+1]+=b*.5-M,i[v*4+2]+=b*.48-M*.85}for(let m=0;m<c;m++)for(let g=0;g<a;g++){const v=m*a+g,p=g/a,h=m/c,x=Math.cos(Un*h*27+.6*Math.sin(p*Un*2)+.5*Math.cos(p*Un*5+h*7)),b=(Rt(v,19)-.5)*7+2*Math.sin(p*Un*24+h*6),M=(Rt(v,24)-.5)*8+x*5.3+Math.sin(43*h+Un*3*p)*2;d.data.set([128+b,128+M,255,255],v*4)}l.putImageData(d,0,0),r.putImageData(s,0,0);const f=t.clone();return f.name="青瓷·桃枝釉下彩",f.map=df(o,"釉下·两枝桃"),f.map.colorSpace=Sn,f.normalMap=df(u,"青瓷·拉坯波纹"),f.normalScale.setScalar(.33),f}function El(t,n,e,o,r,s){const{position:i,uv:a,color:c}=t.geometry.attributes;for(let u=0;u<i.count;u++){const l=u%n.length,d=i.getY(u);if(l<=e){const p=Xt.clamp((d-r)/(s-r),0,1);a.setXY(u,a.getX(u)+o,p)}else a.setXY(u,.49,.988);const f=l>e?Math.max(0,(s-d)/(s-r)):0,m=l<=6,g=l>=e-2&&l<=e+2,v=m?.77:g?.17:Math.min(.8,.31+.76*f);c.setXYZ(u,1-v*.47,1-v*.17,1-v*.22)}return t}const Os=.00225,pf=[[Os,0],[.051,0],[.054,.002],[.065,.002],[.068,.004],[.069,.006],[.068,.009],[.065,.011],[.055,.014],[.042,.019],[.025,.022],[.016,.023],[.013,.025],[.01,.03],[.01,.033],[.013,.036],[.017,.039],[.018,.043],[.0175,.046],[.0147,.049],[.01,.051],[.004,.0515],[Os,.05],[Os,.035],[Os,0]];function Ug(t=56){const n=ho(pf,t),e=[];for(let o=0;o<n.attributes.position.count;o++){const r=o%pf.length,s=r===23||r===24||r===0?.054:r===22?.34:r===13?.71:.97;e.push(.93*s,s,.99*s)}return n.setAttribute("color",new It(e,3)),n}function kg(){const t=new Jr([Pn(-.087,.045,0),Pn(-.128,.04,0),Pn(-.167,.062,0),Pn(-.184,.104,0),Pn(-.175,.135,0),Pn(-.147,.153,0),Pn(-.116,.148,0),Pn(-.077,.119,0)]),n=36,e=14,o=[],r=[],s=[],i=[];for(let u=0;u<=n;u++){const l=u/n,d=t.getPointAt(l),f=t.getTangentAt(l),m=Math.exp(-((l-.062)**2)/.005)+1.21*Math.exp(-((l-.942)**2)/.005),g=.0104+.0079*m+.0022*Math.sin(l*2.2),v=.0129+.0065*m+.0027*l;for(let p=0;p<=e;p++){const h=Un*(p%e)/e,x=Math.cos(h)*g;o.push(d.x-f.y*x,d.y+f.x*x,Math.sin(h)*v),r.push(p/e,l);const b=.99-.2*m;if(i.push(b*.94,b,b*.99),u<n&&p<e){const M=u*(e+1)+p,y=M+e+1;s.push(M,M+1,y,y,M+1,y+1)}}}for(const u of[0,n]){const l=t.getPointAt(u/n),d=o.length/3;o.push(...l.toArray()),i.push(.52,.6,.57),r.push(.5,.5);const f=u*(e+1);for(let m=0;m<e;m++)u?s.push(d,f+m,f+m+1):s.push(d,f+m+1,f+m)}const a=new ae;a.setIndex(s);for(const[u,l,d]of[["position",o,3],["uv",r,2],["color",i,3]])a.setAttribute(u,new It(l,d));a.computeVertexNormals();const c=a.attributes.normal;for(let u=0;u<=n;u++){const l=u*(e+1),d=l+e,f=Pn().fromBufferAttribute(c,l).add(Pn().fromBufferAttribute(c,d)).normalize();c.setXYZ(l,...f.toArray()),c.setXYZ(d,...f.toArray())}return a}function Fg(t){const e=t.length,o=24,r=ho(t,64),s=new Float32Array(r.attributes.position.count*3).fill(1);r.setAttribute("color",new It(s,3)),El({geometry:r},t,20,.212,.01,.147);const i=Array.from(r.attributes.position.array),a=Array.from(r.attributes.uv.array),c=Array.from(s),u=r.index.array,l=[],d=64/4,f=9,m=t.findLastIndex(([E,P])=>P===.043);for(let E=0;E<u.length;E+=3){const P=[u[E],u[E+1],u[E+2]],A=Math.min(...P.map(q=>Math.floor(q/e))),T=Math.min(...P.map(q=>q%e));A>=d-3&&A<d+3&&(T>=f&&T<f+6||T>=m-6&&T<m)||l.push(...P)}function g(E){const P=[];for(let A=0;A<o;A++){const T=A*Un/o,q=3/Math.max(Math.abs(Math.sin(T)),Math.abs(Math.cos(T))),D=d-Math.round(q*Math.sin(T)),R=3+Math.round(q*Math.cos(T)),z=D*e+(E?m-R:f+R);P.push(z)}return P}function v(E,P){for(let A=0;A<o;A++){const T=(A+1)%o;l.push(E[A],E[T],P[A],P[A],E[T],P[T])}}let p=g(!1);const h=new zd(Pn(.108,.083,0),Pn(.145,.091,0),Pn(.146,.148,0),Pn(.18,.169,0));function x(E,P,A,T){const q=[],D=h.getTangentAt(E),R=h.getPointAt(E).addScaledVector(D,P);for(let z=0;z<o;z++){const N=z*Un/o,k=Math.cos(N)*A,O=Math.sin(N)*A;q.push(i.length/3);const K=E**5*Math.cos(N);i.push(R.x-k*D.y-.002*K,R.y+k*D.x-.0013*K,O*(1-.19*E*E)),c.push(.91*T,T,.98*T),a.push(.49,.978)}v(p,q),p=q}const b=E=>.019+.01*(1-E)**3+.0017*E**8;for(let E=2;E<=18;E++){const P=E/18;x(P,0,b(P),.96-.19*(1-P)**7)}x(1,.00145,.0201,1),x(1,.0021,.0186,1),x(1,.00145,.017,.97);for(let E=18;E>=1;E--){const P=E/18;x(P,0,b(P)-.0042,.095+.86*P**7)}v(p,g(!0));const M=new ae,y=new Map,w=[],S=[],_=[],L=l.map(E=>(y.has(E)||(y.set(E,y.size),w.push(...i.slice(E*3,E*3+3)),S.push(...c.slice(E*3,E*3+3)),_.push(...a.slice(E*2,E*2+2))),y.get(E)));for(const[E,P,A]of[["position",w,3],["uv",_,2],["color",S,3]])M.setAttribute(E,new It(P,A));M.setIndex(L),M.computeVertexNormals();const C=M.attributes.normal;for(let E=0;E<e;E++){const P=y.get(E),A=y.get(E+64*e);if(P==null||A==null)continue;const T=Pn().fromBufferAttribute(C,P).add(Pn().fromBufferAttribute(C,A)).normalize();C.setXYZ(P,...T.toArray()),C.setXYZ(A,...T.toArray())}return M}const _n=(...t)=>new pt(...t),Hg=2*Math.PI,mn={x:-.195,z:-.61,y:1.436,width:.283,height:.151,angle:.59},pc=[[0,.006],[.032,.006],[.034,.001],[.035,0],[.041,0],[.044,.002],[.044,.009],[.047,.012],[.059,.016],[.068,.023],[.077,.035],[.084,.052],[.087,.074],[.089,.082],[.091,.086],[.091,.088],[.09,.09],[.087,.09],[.085,.089],[.084,.086],[.082,.074],[.078,.054],[.071,.038],[.064,.03],[.052,.023],[.035,.021],[0,.021]],Bg=[[0,.005],[.059,.005],[.061,.001],[.062,0],[.067,0],[.068,.002],[.069,.005],[.094,.011],[.113,.018],[.121,.024],[.121,.027],[.119,.028],[.115,.028],[.105,.024],[.086,.019],[.059,.015],[0,.015]],Ua=.62,Su=.68,Wg=[[0,.002],[.05,.002],[.052,0],[.062,0],[.065,.006],[.065,.011],[.07,.014],[.081,.018],[.094,.029],[.103,.043],[.108,.057],[.11,.075],[.109,.089],[.105,.103],[.098,.115],[.089,.126],[.073,.137],[.068,.141],[.067,.145],[.069,.148],[.068,.151],[.059,.151],[.058,.145],[.056,.136],[.07,.13],[.084,.126],[.093,.115],[.1,.103],[.104,.089],[.105,.075],[.103,.057],[.098,.043],[.089,.029],[.076,.023],[.062,.016],[.048,.012],[0,.012]];function jg(){const t=document.createElement("canvas");t.width=768,t.height=408;const n=t.getContext("2d");n.scale(1.5,1.5),n.fillStyle="#fff2d6",n.fillRect(0,0,512,272);for(let r=0;r<3600;r++){const s=i=>Rt(r,i+92);n.fillStyle=r%3?"rgba(147,109,64,.09)":"rgba(255,255,251,.36)",n.fillRect(512*s(0),272*s(1),.5+s(2)*7,.35+s(3))}n.strokeStyle="#b59869",n.lineWidth=1.5,n.strokeRect(13,13,486,246),n.strokeStyle="#cab38a",n.lineWidth=.8,n.strokeRect(17,17,478,238),n.save(),n.globalAlpha=.84,n.translate(18,54),n.scale(.89,1.06),Ap(n,"#665039","#9c4537","#d08774"),n.restore(),n.textBaseline="middle",n.textAlign="center";const e='"Pavilion Letter","Songti SC","STSong","Noto Serif CJK SC","SimSun",serif';n.fillStyle="#233b31",n.font="68px "+e,n.fillText("予张依婷",265,104,318),n.fillStyle="#5a4639",n.font="36px "+e,n.fillText("一声衣亭，一声依婷。",266,190,370),n.fillStyle="#a74432",n.fillRect(418,84,42,44),n.font="31px "+e,n.fillStyle="#f9e3bb",n.fillText("依",439,106);const o=new jn(t);return o.name="依婷·茶案小笺",o.colorSpace=Sn,o.anisotropy=4,o}function Xg(){const t=new Do(mn.width,mn.height,20,8);t.rotateX(-Math.PI/2);const n=t.attributes.position;for(let e=0;e<n.count;e++){const o=n.getX(e)*2/mn.width,r=n.getZ(e)*2/mn.height;n.setY(e,.004*Math.pow(Math.abs(o),5)*(.65+.35*r)+65e-5*r*r)}return t.computeVertexNormals(),t}function Vg(t,n=.0014,e=48){return new Vo(t,n,5,e).rotateX(Math.PI/2)}function Yg({tea:t,add:n,lathe:e,box:o,tube:r,cutting:s,mats:i,porcelain:a,teaLiquid:c,accents:u}){const l=(h,x,b,M,y=t,w=.0013)=>n(Vg(h,w),i.brass,_n(x,b,M),y,"茶席·细金线"),d=(h,x,b,M,y,w,S=64)=>{const _=e(h,y,_n(x,b,M),t,w,S);return Lg(_.geometry),_};d([[0,-.083],[.57,-.083],[.6,-.077],[.62,-.06],[.64,-.055],[.647,-.05],[.648,-.035],[.644,-.03],[.647,-.023],[.65,-.019],[.65,-.011],[.648,-.006],[.643,-.002],[.636,0],[.616,0],[.613,-85e-5],[.611,0],[.602,0],[.6,-8e-4],[.598,0],[.53,0],[.45,0],[.38,0],[.29,0],[.2,0],[.1,0],[0,0]],-.65,1.435,-.7,i.darkWood,"茶席·攒边圆案",96),l(.608,-.65,1.435,-.7,t,.0016),l(.647,-.65,1.394,-.7,t,.0019),d([[0,0],[.188,0],[.2,.012],[.2,.045],[.18,.065],[.14,.08],[.11,.124],[.095,.26],[.092,.5],[.11,.575],[.16,.609],[.18,.64],[.265,.655],[.27,.672],[0,.672]],-.65,.683,-.7,i.wood,"茶席·束腰案足",32);for(const h of[-1.65,.25]){d([[0,0],[.252,0],[.275,.009],[.279,.021],[.276,.056],[.267,.067],[.252,.07],[0,.07]],-.65,1.072,h,i.darkWood,"茶席·圆凳");for(const x of[-.16,.16])o(.058,.393,.165,-.65+x,.878,h,i.wood,t,"圆凳·落地榫腿");o(.296,.046,.082,-.65,.814,h,i.wood,t,"圆凳·下枨")}const f=Kg(a);for(const[h,x]of[-1.02,-.39].entries()){const b=new Ge;b.position.set(-.65,1.435,x),b.scale.setScalar(Ua),t.add(b),e(Bg,a,_n(0,0,0),b,"茶席·青瓷托盏",64);const M=e(pc,f,_n(0,.015,0),b,"茶席·束口青瓷杯",64);El(M,pc,16,h?.126:.679,.009,.085),l(.0906,0,.104,0,b,96e-5),l(.087,0,.086,0,b,46e-5),l(.118,0,.028,0,b,72e-5);const y=e([[.08174,.0027],[.081,.0013],[.0795,4e-4],[.077,0],[.073,0],[.071,0],[.067,0],[.064,0],[.058,0],[.052,0],[.043,0],[.036,0],[0,0]],c,_n(0,.085,0),b,"茶席·琥珀弯月面",64),w=y.geometry.attributes.position,S=[];for(let _=0;_<w.count;_++)S.push(...Cg(Math.hypot(w.getX(_),w.getZ(_)),pc,Ua));y.geometry.setAttribute("color",new It(S,3));for(const[_,L]of[[0,.0028],[.055,.00135],[.096,.0017],[.17,.00108],[-.067,.0021]]){const C=(h?2.34:4.37)+_,E=n(new vs(L,9,5,0,Hg,0,1.69),c,_n(.0776*Math.cos(C),.0851,.0776*Math.sin(C)),b,"茶席·贴盏水泡","#f2db8e");E.scale.y=.47,E.castShadow=!1}}const m=new Ge;m.position.set(-.6,1.462,-.7),m.scale.setScalar(Su),m.rotation.y=.28,t.add(m),n(Fg(Wg),f,null,m,"茶席·通腹壶流"),n(Ug(),a,_n(0,.1493,0),m,"茶席·贯通气孔壶盖"),l(.068,0,.149,0,m,.001),l(.066,0,.159,0,m,7e-4),l(.065,0,.008,0,m,8e-4),l(.0168,0,.188,0,m,64e-5),n(kg(),a,null,m,"茶席·扁圆提把");const g=[[0,.004],[.039,.004],[.04,0],[.046,0],[.048,.005],[.049,.009],[.055,.012],[.059,.019],[.06,.026],[.06,.084],[.059,.093],[.056,.098],[.048,.103],[.046,.106],[.046,.109],[.044,.111],[.041,.111],[.04,.105],[0,.105]];El(e(g,f,_n(-.95,1.435,-.78),t,"茶席·收肩茶罐",56),g,15,.585,.009,.105),d([[0,0],[.04,0],[.046,.001],[.049,.003],[.051,.006],[.051,.012],[.049,.015],[.046,.017],[.034,.018],[.032,.017],[.018,.017],[.014,.019],[.012,.023],[.013,.027],[.015,.029],[.015,.032],[.013,.035],[.007,.036],[0,.036]],-.95,1.545,-.78,i.darkWood,"茶席·旋木罐盖",56),l(.0507,-.95,1.552,-.78,t,7e-4),l(.046,-.95,1.542,-.78,t,76e-5);for(const h of[-.824,-.376])for(const x of[-.869,-.531]){const b=n(new ms(.0037,.0037,.0012,14),i.brass,_n(h,1.4739,x),t,"茶盘·压角铜钉");b.castShadow=!1}const v=new Me({name:"予张依婷·茶案小笺",map:jg(),roughness:.92,side:ye});n(Xg(),v,_n(mn.x,mn.y,mn.z),t,"予张依婷·茶案小笺").rotation.y=mn.angle;const p=_n(-.987,1.732,-.504);for(const[h,[x,b,M,y]]of[[.074,.111,.014,0],[-.061,.093,-.013,1],[-.078,.137,-.011,2],[.01,.155,-.03,0],[.043,.096,.04,0],[.1,.137,.03,1],[.096,.238,.015,0],[.068,.219,-.018,2],[.036,.17,.041,1]].entries()){const w=p.clone().add(_n(x,b,M)),S=pi("medium",y),_=[12,13,14,15,13,16,22,20,18][h],L=_n(...s.rings.rings[_].center);r([L,L.clone().lerp(w,.56).add(_n(.008,-.008,0)),w],.0015,i.bark,t,"瓶花·分枝");const C=new ae;for(const P of["position","normal","color"])C.setAttribute(P,new It(S[P],3));C.setIndex(S.index);const E=n(C,u,w,t,"瓶花·桃枝",h%2?"#fde3e2":"#fff7f3");E.scale.setScalar(h%3===1?.98:1.18),E.quaternion.setFromUnitVectors(_n(0,1,0),_n(.6+Math.sin(h*4),.34+.4*Math.cos(h),.73+Math.cos(h*3)).normalize())}for(const[h,x,b]of[[-.42,-.46,.25],[-.51,-.3,-1.3],[-.27,-.82,-.28],[-.86,-.53,.7],[-.84,-.46,-1.2]]){const M=Mu(b*5),y=n(M,u,_n(h,1.4351,x),t,"茶席·落英","#ffcdd6");y.rotation.y=b}}function Jg(t,n){const e=new Ee,o=new pt,r=[];for(let l=0;l<t.count;l+=5)t.getMatrixAt(l,e),o.setFromMatrixPosition(e),o.x>5.9&&o.y>1.8&&o.z<1.8&&r.push(o.clone());const s=Array.from({length:92},()=>({source:r[Math.floor(n(0,r.length))],phase:n(),angle:n(0,Te),speed:n(.74,1.09),scale:n(.91,1.54)})),i=Mu(7),a=new Me({name:"透光花瓣",vertexColors:!0,side:ye,color:16761289,roughness:.88,emissive:8332862,emissiveIntensity:.15}),c=new ao(i,a,s.length);c.instanceMatrix.setUsage(jo),c.name="东汀·随风飞花",c.frustumCulled=!1;const u=new Ha;return{mesh:c,step(l){for(const[d,f]of s.entries()){const m=(f.phase+l*f.speed/(f.source.y+.35))%1,g=f.source.y-We,v=m*g,p=f.angle+v*5.3;u.position.copy(f.source),u.position.y-=v+.033*Math.sin(p)*Math.sin(Math.PI*m),u.position.x+=v*.47+.15*(Math.sin(p)-Math.sin(f.angle)),u.position.z+=v*.32+.26*(Math.cos(p*.7)-Math.cos(f.angle*.7)),u.rotation.set(.6*Math.cos(p),p,.88*Math.sin(p*.72)),u.scale.setScalar(f.scale*Xt.smoothstep(1-m,0,.09)),u.updateMatrix(),c.setMatrixAt(d,u.matrix)}c.instanceMatrix.needsUpdate=!0}}}function Zg(t){const n=new wn({transparent:!0,side:ye,depthWrite:!1,blending:Pa,uniforms:{clock:t},vertexShader:`
   uniform float clock;
   varying vec2 st;
   varying float phase;
   void main(){
     st=uv;float h=uv.y;
     float age=clock*.67-2.1*h+2.8*position.z;
     phase=age;
     vec3 p=position;
     p.x+=h*(.026*sin(2.7*age)+.018*cos(5.1*age)+.022);
     p.z+=h*.022*sin(age*3.8);
     gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,fragmentShader:`
   varying vec2 st;
   varying float phase;
   void main(){
     float h=st.y,q=(st.x-.5)*2.;
     float z=q+.24*sin(phase*3.+h*4.);
     float density=exp(-12.*z*z)*(.6+.37*sin(5.*phase-5.*q));
     density+=.37*exp(-46.*pow(abs(q-.31*sin(phase*4.)),2.));
     float mask=smoothstep(.0,.13,h)*(1.-smoothstep(.16,1.,h));
     gl_FragColor=vec4(.95,.80,.63,.124*density*mask);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
   }`});n.forceSinglePass=!0;const e=new ae,o=[],r=[],s=[];for(const a of[-1.02,-.39])for(const c of[0,1])for(let u=0;u<=25;u++){const l=u/25,d=o.length/3;for(const f of[-1,1]){const m=f*(.034+.05*l);o.push(-.65+(c?m:0),1.435+Ua*.085+.002+l*.198,a+(c?0:m)),r.push(f*.5+.5,l)}u&&s.push(d-2,d-1,d,d,d-1,d+1)}e.setAttribute("position",new It(o,3)),e.setAttribute("uv",new It(r,2)),e.setIndex(s);const i=new me(e,n);return i.name="茶案·热气",i.renderOrder=3,i}function $g(t,n){const e=[],o=[];for(let c=0;c<89;c++){const u=n(-.25,1.8),l=n(5.7,8.5);c<61?e.push(Math.cos(u)*l,n(.25,1.06),Math.sin(u)*l*.89):e.push(n(1.44,7.32),n(.29,1.09),n(10.1,12.5)),o.push(n(0,Te),n(.54,1.5),n(.56,1.13))}const r=new ae;r.setAttribute("position",new It(e,3)),r.setAttribute("pulse",new It(o,3));const s={value:1e3},i=new wn({transparent:!0,depthWrite:!1,blending:ps,uniforms:{clock:t,scale:s},vertexShader:`
   uniform float clock,scale;attribute vec3 pulse;varying float flicker;
   void main(){
    float a=pulse.x+clock*pulse.y;
    vec3 p=position+.18*vec3(sin(a*.71)+.4*cos(a*1.52),sin(a*1.57),cos(a*.89));
    vec4 q=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*q;
    gl_PointSize=clamp(scale*.195*pulse.z/max(1.,-q.z),1.8,32.);
    flicker=pow(.5+.5*cos(1.91*a),3.)*smoothstep(1.,4.,-q.z);
   }`,fragmentShader:`
   varying float flicker;
   void main(){
    vec2 q=gl_PointCoord*2.-1.;
    float s=dot(q,q);
    float a=3.2*exp(-112.*s)+.29*exp(-7.*s);
    gl_FragColor=vec4(1.,.77,.185,clamp(flicker*a,0.,1.));
   }`}),a=new pu(r,i);return a.name="荷岸·流萤",a.frustumCulled=!1,{points:a,scale:s}}function Qg(t,n){const e=ln(290307),o={value:0},r=Jg(n.root.getObjectByName("东汀·花簇"),e),s=Zg(o),i=$g(o,e),a=[r.mesh,s,i.points];for(const u of a)u.layers.set(Oe.aboveWater),t.add(u);const c=qt(-.65,1.56,-.7);return{update(u,l,d,f){o.value=u,s.visible=d.position.distanceToSquared(c)<29,i.points.visible=l,i.scale.value=f,r.step(u)},dispose(){for(const u of a)u.removeFromParent(),u.geometry.dispose(),u.material.dispose(),u.dispose?.()}}}const ha=Object.freeze((()=>{const t=-56.5*Math.PI/180,n=10*Math.PI/180;return[Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n)]})()),pa="vec3("+ha.map(t=>t.toFixed(7)).join(",")+")",_u=.0145,hr=Object.freeze((()=>{const t=-27*Math.PI/180,n=11.5*Math.PI/180;return[Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n)]})()),Zd=520,t3=Object.freeze(hr.map(t=>t*Zd));function $d(t="sunset",n=!1){const e=t==="moonlight";return n?e?{position:[23,9,45],target:[1,6.3,5.8]}:{position:[29.9,5.2,22.65],target:[.57,3.1,-.37]}:e?{position:[15.8,6.6,17.05],target:[4.5,5,0]}:{position:[16.41,3.12,17.27],target:[.12,1.53,0]}}function Qd(t=!1){return t?{position:[21,7.8,44],target:[0,5,0]}:{position:[13,6.6,17],target:[0,5.4,0]}}const mf=t=>{const n=Math.hypot(...t);return t.map(e=>e/n)},vf=(t,n)=>[t[1]*n[2]-t[2]*n[1],t[2]*n[0]-t[0]*n[2],t[0]*n[1]-t[1]*n[0]],mc=(t,n)=>t.reduce((e,o,r)=>e+o*n[r],0);function th(t,n){const e=mf(n.map((r,s)=>r-t[s])),o=mf(vf(e,[0,1,0]));return{forward:e,right:o,up:vf(o,e)}}function e3(t,n,e,o,r=!1){const{forward:s,right:i,up:a}=th(n,e),c=mc(t,s),u=Math.tan(39*Math.PI/360);return[mc(t,i)/(c*u*o)+(r?0:.2),mc(t,a)/(c*u)-(r?.09:0),c]}const n3=`
  vec3 sPos=(vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition;
  vec3 sNormal=inverseTransformDirection(normalize(vNormal),viewMatrix);
  vec3 w=abs(sNormal);
  w*=w; w*=w; w/=max(dot(w,vec3(1.)),.0001);
  vec3 pRock=sPos*vec3(.77,.91,.77);
  vec2 uvX=pRock.zy+vec2(.142,.27);
  vec2 uvY=pRock.xz+vec2(.36,.21);
  vec2 uvZ=pRock.xy+vec2(.62,.89);
  vec3 mineral=texture2D(map,uvX).rgb*w.x+texture2D(map,uvY).rgb*w.y+texture2D(map,uvZ).rgb*w.z;
  vec2 geology=vec2(dot(sPos,vec3(.73,-.11,.437)),dot(sPos,vec3(-.16,1.31,.28)));
  float cloud=texture2D(map,geology*.48).g;
  float grains=texture2D(map,geology*3.65).r;
  float vug=smoothstep(.20,.45,grains*.66+mineral.g*.34);
  float lichen=smoothstep(.48,.75,.6*cloud+.4*grains+.094*sNormal.y);
  float waterMark=1.-smoothstep(-.147,.078,sPos.y+.113*(grains-.5)+.092*(cloud-.49));
  float nearSoil=1.-smoothstep(.03,.57,sPos.y+.23*(cloud-.5));
  float moss=nearSoil*smoothstep(-.17,-.035,sPos.y)*lichen;
  vec3 weathered=mineral*(.81+.32*grains+.075*cloud);
  vec2 fractureUV=geology*vec2(2.37,4.15)+vec2(.07,.046)*cloud;
  float fracture=texture2D(map,fractureUV).g;
  float trace=smoothstep(.65,.88,fracture);
  weathered*=.91+.18*fracture+.092*trace;
  weathered*=mix(vec3(1.),vec3(.54,.67,.66),waterMark);
  weathered*=mix(vec3(1.),vec3(.34,.71,.22),moss*.93);
  diffuseColor.rgb*=weathered*mix(.79,1.,vug);
`,o3=`
  float mineralFinish=texture2D(roughnessMap,uvX).g*w.x+texture2D(roughnessMap,uvY).g*w.y+texture2D(roughnessMap,uvZ).g*w.z;
  float roughnessFactor=clamp(mix(roughness*mineralFinish,.29+.23*grains,waterMark)+.052*moss,.29,.99);
`,r3=`
  vec2 slopeX=texture2D(normalMap,uvX).rg*2.-1.;
  vec2 slopeY=texture2D(normalMap,uvY).rg*2.-1.;
  vec2 slopeZ=texture2D(normalMap,uvZ).rg*2.-1.;
  vec3 slope=w.x*vec3(0.,slopeX.y,slopeX.x)+w.y*vec3(slopeY.x,0.,slopeY.y)+w.z*vec3(slopeZ.xy,0.);
  vec2 fineSlope=texture2D(normalMap,fractureUV).rg*2.-1.;
  slope+=.41*(vec3(.73,-.11,.437)*fineSlope.x+vec3(-.16,1.31,.28)*fineSlope.y);
  slope-=dot(sNormal,slope)*sNormal;
  normal=normalize(normal+(viewMatrix*vec4(slope,0.)).xyz*normalScale.x*(1.-.40*waterMark));
`;function a3(t){t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",n3).replace("#include <roughnessmap_fragment>",o3).replace("#include <normal_fragment_maps>",r3)}const s3=`
  float strand=texture2D(map,vMapUv*vec2(.59,.82)+vec2(.21,.481)).g;
  float fibre=smoothstep(.33,.70,strand);
  float pores=texture2D(map,vMapUv*vec2(2.7,1.59)+vec2(.311,.162)).g;
  float sapwood=smoothstep(.38,.67,pores);
  roughnessFactor=clamp(roughnessFactor-.12-.105*fibre,.28,.86);
  diffuseColor.rgb*=mix(vec3(.91,.88,.85),vec3(1.085,1.09,1.067),fibre)*(.93+.126*sapwood);
  roughnessFactor=clamp(roughnessFactor+.031-.059*sapwood,.25,.87);
`,i3=`
  float kilnDust=texture2D(map,vMapUv*vec2(.38,.51)+.26).g;
  float saltTrace=smoothstep(.48,.715,kilnDust);
  diffuseColor.rgb*=mix(vec3(.85,.87,.88),vec3(1.17,1.16,1.13),saltTrace);
  roughnessFactor=clamp(roughnessFactor-.081-.176*saltTrace,.24,.89);
`,c3=`
  vec3 stoneP=(vec4(-vViewPosition,1.)*viewMatrix).xyz+cameraPosition;
  float shoreDry=smoothstep(-.12,.167,stoneP.y+texture2D(map,vMapUv).r*.09);
  diffuseColor.rgb*=mix(vec3(.48,.59,.58),vec3(1.),shoreDry);
  roughnessFactor*=.56+.44*shoreDry;
`,l3=`
  vec3 metalP=(vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition;
  vec2 metalUV=vec2(metalP.x*.83+metalP.z*.62,metalP.y);
  float speck=texture2D(roughnessMap,metalUV*vec2(12.,16.)).g;
  float oxide=texture2D(map,metalUV*vec2(5.8,4.)).r;
  float tarnish=(1.-smoothstep(.59,.84,oxide))*smoothstep(.62,.87,speck);
  float edge=pow(1.-clamp(abs(dot(normalize(vNormal),normalize(vViewPosition))),.0,1.),2.);
  float turn=metalP.y*2380.;
  float stroke=sin(turn)*(1.-smoothstep(.7,3.,fwidth(turn)));
  diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.95,.93,.91),vec3(.046,.106,.092),tarnish*.51);
  roughnessFactor=clamp(roughnessFactor+.125*tarnish+.09*(speck-.76)-.065*edge+.017*stroke,.18,.77);
`,u3=`
  vec3 jadeP=(vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition;
  float p=dot(jadeP,vec3(107.,244.,-87.))+1.9*sin(jadeP.x*111.+jadeP.y*72.);
  float inclusion=.5+.5*cos(p+.68*sin(2.31*p));
  float edge=pow(1.-clamp(abs(dot(normalize(vNormal),normalize(vViewPosition))),0.,1.),2.);
  float vein=pow(inclusion,7.)*(1.-smoothstep(.48,2.35,fwidth(p)));
  diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.77,.93,.973),vec3(.66,.82,.61),.18*vein+.30*edge);
  roughnessFactor+=.021*vein-.063*edge;
`;function f3(t){const n={value:0},e=new Set;function o(r,s){if(!r?.isMeshStandardMaterial||e.has(r))return;const i=r.name;let a="";const c=(i==="山石·青灰石灰岩"||i==="bankRock"||i==="松汀·层岩")&&r.map&&r.normalMap&&r.roughnessMap;if(["wood","darkWood","疏影廊·髹木"].includes(i)&&(a=s3),["tile","tileLight","疏影廊·黛瓦"].includes(i)&&(a=i3),i==="疏影廊·石作"&&(a=c3),r.map||(a=""),(i==="风铎·旧铜错金"||i==="brass")&&r.map&&r.roughnessMap&&(a=l3),i==="青玉·玉环"&&(a=u3),!s&&!a&&!c&&!["东汀·五瓣春桃","风铎·旧铜错金","青玉·玉环","stone","stoneDark","bark","东汀·蟠桃老干"].includes(i))return;e.add(r);const u=r.onBeforeCompile,l=r.customProgramCacheKey();r.onBeforeCompile=function(d,...f){u.call(this,d,...f),c&&a3(d),d.uniforms.uGardenNight=n,d.fragmentShader=`uniform float uGardenNight;
`+d.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+a).replace("#include <opaque_fragment>",`
        float eyeRange=length(vViewPosition);
        ${s?`
        vec3 fragmentPoint=(vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition;
        float corridor=exp(-.24*abs(fragmentPoint.x+14.5)-.6*abs(fragmentPoint.z-2.));
        outgoingLight+=vec3(.24,.074,.011)*corridor*(.27+.73*uGardenNight)*diffuseColor.rgb;
        `:""}
        vec3 eyeRay=normalize((vec4(-vViewPosition,0.)*viewMatrix).xyz);
        float facingSun=max(dot(eyeRay,${pa}),0.);
        float honey=pow(facingSun,19.);
        float nearAir=smoothstep(${s?"9.0,47.0":"17.0,59.0"},eyeRange);
        float mist=nearAir*${s?".064":".027"}*(.49+.51*honey);
        vec3 horizon=mix(vec3(.17,.232,.239)+honey*vec3(.52,.23,.085),vec3(.021,.047,.077),uGardenNight);
        outgoingLight=mix(outgoingLight,horizon,mist);
        #include <opaque_fragment>`)},r.customProgramCacheKey=()=>l+"|v53|"+i+"|"+Number(s),r.needsUpdate=!0}for(const r of[t.root,t.outerRoot,t.terrain])r.traverse(s=>{s.isMesh&&o(s.material,r===t.outerRoot)});return{setTheme(r){n.value=r==="moonlight"?1:0},size:e.size}}function d3(t,n=!1){const e=t.index,o=t.attributes.position;if(!e||e.count<3600||t.groups.length||t.drawRange.start||t.drawRange.count!==1/0||o?.itemSize!==3||o.isInterleavedBufferAttribute||o.normalized)return null;t.boundingBox||t.computeBoundingBox();const r=t.boundingBox.getCenter(new pt),s=Math.hypot(r.x,r.z);if(!n&&s<1)return null;const i=r.x/(s||1),a=r.z/(s||1),c=Math.min(96,Math.ceil(e.count/720)),u=e.array,l=o.array,d=new Float32Array(u.length/3);let f=1/0,m=-1/0;for(let M=0;M<u.length;M+=3){const y=3*u[M],w=3*u[M+1],S=3*u[M+2],_=l[y]+l[w]+l[S],L=l[y+2]+l[w+2]+l[S+2],C=d[M/3]=n?L:(_*a-L*i)/Math.max(1,_*i+L*a+21);f=Math.min(f,C),m=Math.max(m,C)}if(!(m>f))return null;const g=Array.from({length:c},()=>({box:new Xo,start:0,end:0})),v=(c-1e-4)/(m-f);for(let M=0;M<d.length;M++){const y=d[M]=Math.min(c-1,Math.max(0,Math.floor((d[M]-f)*v)));g[y].end+=3}let p=0;for(const M of g){const y=M.end;M.start=M.end=p,p+=y}const h=new u.constructor(u.length);for(let M=0;M<d.length;M++){const y=g[d[M]];for(let w=0;w<3;w++)h[y.end++]=u[3*M+w]}const x=g.filter(M=>M.end!==M.start);for(const M of x){let y=1/0,w=1/0,S=1/0,_=-1/0,L=-1/0,C=-1/0;for(let E=M.start;E<M.end;E++){const P=3*h[E],A=l[P],T=l[P+1],q=l[P+2];y=Math.min(y,A),_=Math.max(_,A),w=Math.min(w,T),L=Math.max(L,T),S=Math.min(S,q),C=Math.max(C,q)}M.box.min.set(y,w,S),M.box.max.set(_,L,C),M.box.expandByScalar(.025)}u.set(h),e.needsUpdate=!0;const b=new Xo;return(M,y)=>{const w=E=>M.intersectsBox(b.copy(E.box).applyMatrix4(y));let S=0,_=x.length-1;for(;S<=_&&!w(x[S]);)S++;for(;_>S&&!w(x[_]);)_--;if(S>_)return t.setDrawRange(0,0),0;const L=x[S].start,C=x[_].end-L;return t.setDrawRange(L,C),C}}function Al(t,n,e=new fa,o=new Ee){if(o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n?.scissorTest&&n.scissor.y===0){const r=Math.min(1,(n.scissor.w+1)/n.height);if(r>0&&r<1){const s=o.elements;for(let i=1;i<16;i+=4)s[i]=(s[i]+(1-r)*s[i+2])/r}}return e.setFromProjectionMatrix(o)}function h3(t,n){const e=[],o=new Ee,r=new fa,s=new Xo,i=new Set,a=[];let c=0;function u(h,x){const b=h.geometry,M=d3(b,x);if(!M)return;const y=h.onBeforeRender,w=h.onAfterRender,S={m:h,g:b,pre:y,post:w,active:!1};a.push(S),h.onBeforeRender=function(_,L,C,E,P,A){y.call(this,_,L,C,E,P,A),!(E!==b||b.drawRange.start||b.drawRange.count!==1/0)&&(Al(C,_.getRenderTarget(),r,o),S.active=!0,c+=(b.index.count-M(r,this.matrixWorld))/3)},h.onAfterRender=function(_,L,C,E,P,A){S.active&&(b.setDrawRange(0,1/0),S.active=!1),w.call(this,_,L,C,E,P,A)}}for(const h of n)h.traverse(x=>{if(!x.isMesh||!x.frustumCulled||i.has(x)||x.isSkinnedMesh||x.userData.deforming||x.userData.deformingGeometry&&!x.userData.renderMotionMargin||x.geometry.morphAttributes.position||x.material.displacementMap)return;!x.isInstancedMesh&&!x.geometry.boundingBox&&x.geometry.computeBoundingBox();const b=x.isInstancedMesh?x.boundingBox:x.geometry.boundingBox;if(!b)return;const M=x.userData.meadowDetail?b.clone().expandByScalar(.38):b;i.add(x),e.push({m:x,box:M}),!(x.isInstancedMesh||x.userData.deformingGeometry||Array.isArray(x.material)||x.material.transparent)&&(x.parent?.userData.scenicLandscape&&x.name.startsWith("远山·空间块")?u(x,!1):x.parent?.name==="临水桃花庭"&&x.name.startsWith("临水桃花庭·")&&u(x,!0))});const l=t.onBeforeRender,d=t.onAfterRender;let f=0,m=0,g=0;const v=[];function p(){if(f===0)return;const h=v[--f];for(let x=0;x<e.length;x++)e[x].m.layers.mask=h[x]}return t.onBeforeRender=function(h,x,b,M){l.call(this,h,x,b,M),Al(b,M,r,o),f||(m=0,g=0,c=0);const y=v[f]??=new Uint32Array(e.length),w=v[0],S=h.shadowMap.enabled&&(h.shadowMap.autoUpdate||h.shadowMap.needsUpdate);for(let _=0;_<e.length;_++){const{m:L,box:C}=e[_];y[_]=L.layers.mask,L.layers.mask=w[_],!(!L.visible||!L.layers.test(b.layers)||L.castShadow&&S)&&(g++,s.copy(C).applyMatrix4(L.matrixWorld).expandByScalar(.012),r.intersectsBox(s)||(L.layers.mask=0,m++))}f++},t.onAfterRender=function(...h){p(),d.apply(this,h)},{restore(){for(;f;)p();for(const h of a)h.active&&(h.g.setDrawRange(0,1/0),h.active=!1)},stats:()=>({checks:g,hidden:m,rangeTrianglesSkipped:c}),dispose(){this.restore(),t.onBeforeRender=l,t.onAfterRender=d;for(const h of a)h.m.onBeforeRender=h.pre,h.m.onAfterRender=h.post}}}function p3(t,n=We){const e=t.geometry,o=e.attributes.position,r=e.index.array,s=t.matrixWorld.elements,i=new Uint8Array(o.count);for(let l=0;l<o.count;l++)i[l]=+(o.getX(l)*s[1]+o.getY(l)*s[5]+o.getZ(l)*s[9]+s[13]>n+.03);let a=0;for(let l=0;l<r.length;l+=3)i[r[l]]&&i[r[l+1]]&&i[r[l+2]]||(a+=3);if(a>=r.length*.85)return e;const c=new r.constructor(a);for(let l=0,d=0;l<r.length;l+=3)i[r[l]]&&i[r[l+1]]&&i[r[l+2]]||(c[d++]=r[l],c[d++]=r[l+1],c[d++]=r[l+2]);const u=new ae;for(const[l,d]of Object.entries(e.attributes))u.setAttribute(l,d);return u.setIndex(new rn(c,1)),u.boundingBox=e.boundingBox,u.boundingSphere=e.boundingSphere,u}function m3(t){const n=[];for(const{object:e,layer:o,range:r}of t){const s=e.geometry;if(!r||o!==Oe.shared||e.isInstancedMesh||e.isSkinnedMesh||!s.index||s.index.count<3e3||s.groups.length||s.drawRange.start||s.drawRange.count!==1/0||s.morphAttributes.position||Array.isArray(e.material)||e.material.displacementMap)continue;let i=!1;for(let c=e;c;c=c.parent)if(c.userData.dynamic||c.userData.deforming||c.userData.deformingGeometry){i=!0;break}if(i)continue;const a=p3(e);a!==s&&n.push({m:e,g:s,part:a,matrix:e.matrixWorld.clone(),active:!1})}return e=>{try{for(const o of n)o.active=o.m.geometry===o.g&&o.m.matrixWorld.equals(o.matrix),o.active&&(o.m.geometry=o.part);return e()}finally{for(const o of n)o.active&&(o.m.geometry=o.g)}}}function v3(t,n=.04){t.updateWorldMatrix(!0,!1);const e=t.geometry,o=e.index.array,r=e.attributes.position,s=t.matrixWorld.clone(),i=new Map,a=new pt,c=new pt,u=[new pt,new pt,new pt];for(let f=0;f<o.length;f+=3){c.set(0,0,0);for(let h=0;h<3;h++)c.add(u[h].fromBufferAttribute(r,o[f+h]).applyMatrix4(s));const m=Math.floor(c.x/24),g=Math.floor(c.z/24),v=m*1024+g;let p=i.get(v);p||(p={indices:[],box:new Xo},i.set(v,p));for(let h=0;h<3;h++)p.indices.push(o[f+h]),p.box.expandByPoint(u[h])}const l=[];for(const{indices:f,box:m}of i.values())m.getCenter(a),l.push({indices:f,box:m.expandByScalar(n),distance:a.x*a.x+a.z*a.z,end:0});l.sort((f,m)=>f.distance-m.distance);let d=0;for(const f of l)o.set(f.indices,d),f.end=d+=f.indices.length,f.indices=null;return e.index.needsUpdate=!0,f=>{if(!t.matrixWorld.equals(s))return o.length;for(let m=l.length-1;m>=0;m--)if(f.intersectsBox(l[m].box))return l[m].end;return 0}}function gf(t){const n=v3(t),e=new fa,o=new Ee,r=t.onBeforeRender,s=t.onAfterRender;t.onBeforeRender=function(i,a,c,u,l,d){r.call(this,i,a,c,u,l,d),u.setDrawRange(0,n(Al(c,i.getRenderTarget(),e,o)))},t.onAfterRender=function(i,a,c,u,l,d){u.setDrawRange(0,1/0),s.call(this,i,a,c,u,l,d)}}const Ni=new WeakMap,Lu=new WeakMap;function g3(t,n){const e=n.index[2],o=2*(e+1),r=(n.position.length/3-o)/e;if(!Number.isInteger(r)||r<2||e<5||n.index.length!==6*r*(e-1))throw Error("Unexpected twig profile");let s=Ni.get(t);s||(s=[],Ni.set(t,s)),s.push({rows:r,stride:e})}const D6=t=>Lu.get(t),eh=.0016,nh=.005;function xf(t,n,e,o,r){const s=t[o*3]-t[n*3]*(1-r)-t[e*3]*r,i=t[o*3+1]-t[n*3+1]*(1-r)-t[e*3+1]*r,a=t[o*3+2]-t[n*3+2]*(1-r)-t[e*3+2]*r;return s*s+i*i+a*a}function x3(t,n){const e=Ni.get(n);if(!e?.length)return t;const o=t.attributes.position.array,r=[];let s=0;for(const{rows:a,stride:c}of e){let d=function(v,p){let h=eh**2,x=-1;for(let b=v+1;b<p;b++)for(let M=0;M<u;M++){const y=xf(o,s+v*c+M,s+p*c+M,s+b*c+M,(b-v)/(p-v));y>h&&(x=b,h=y)}x<0?l.push(p):(d(v,x),d(x,p))};const u=c-1,l=[0];d(0,a-1);let f=u%2===0&&u>=6?2:1;if(f===2)for(let v=0;v<a&&f===2;v++)for(let p=1;p<u;p+=2){const h=s+v*c+p;if(xf(o,h-1,h+1,h,.5)>nh**2){f=1;break}}for(let v=1;v<l.length;v++)for(let p=0;p<u;p+=f){const h=s+l[v-1]*c+p,x=s+l[v]*c+p;r.push(h,h+f,x,x,h+f,x+f)}const m=s+c*a,g=m+c+1;for(let v=1;v<=u;v+=f)r.push(m,m+v+f,m+v,g,g+v,g+v+f);s=g+c+1}if(s!==t.attributes.position.count)throw Error("Incomplete twig batch");const i=new ae;for(const[a,c]of Object.entries(t.attributes))i.setAttribute(a,c);return i.setIndex(r),i.boundingBox=t.boundingBox,i.boundingSphere=t.boundingSphere,i}const Cu=new WeakMap;function M3(t,n){Cu.set(t,n)}function b3(t){const n=t.geometry,e=Cu.get(n),o=n.index.array,r=[];let s=0,i=0;for(const{start:d,a:f,lift:m}of e){for(;s<d;)r.push(o[s++]);r.push(f,f+1,f+4,f,f+4,f+3),s=d+12,i=Math.max(i,m)}for(;s<o.length;)r.push(o[s++]);const a=new ae;for(const[d,f]of Object.entries(n.attributes))a.setAttribute(d,f);a.setIndex(r),a.boundingBox=n.boundingBox,a.boundingSphere=n.boundingSphere;const c=new Ee;let u=0;for(let d=0;d<t.count;d++)t.getMatrixAt(d,c),u=Math.max(u,c.getMaxScaleOnAxis());t.computeBoundingBox(),Lu.set(t,n);const l=t.boundingBox.clone().applyMatrix4(t.matrixWorld);return{mesh:t,full:n,simple:a,box:l,error:i*u*t.matrixWorld.getMaxScaleOnAxis()}}function y3(t){const n=[];return t.traverse(e=>{if(e.isInstancedMesh&&Cu.has(e.geometry)){n.push(b3(e));return}if(!e.isMesh||e.material.name!=="桃树·一年生枝"||!Ni.has(e.parent))return;const o=e.geometry,r=x3(o,e.parent);Lu.set(e,o);const s=o.boundingBox.clone().applyMatrix4(e.matrixWorld);n.push({mesh:e,full:o,simple:r,box:s})}),{mirrorEntries:n,update(e,o,r=!1){const s=o/(2*Math.tan(e.fov*Math.PI/360));let i=!1;for(const a of n){const c=(a.error??eh+nh)*s/Math.max(.1,a.box.distanceToPoint(e.position)),u=(a.mesh.geometry===a.simple?.92:.79)*(r?.64:1),l=c<u?a.simple:a.full;l!==a.mesh.geometry&&(a.mesh.geometry=l,i=!0)}return i},saved:()=>n.reduce((e,o)=>e+(o.full.index.count-o.mesh.geometry.index.count)*(o.mesh.isInstancedMesh?o.mesh.count:1)/3,0)}}const w3=/^(wood|darkWood|stone|stoneDark|tileDark|lantern|木端面|悬灯·烟褐竹骨)$/;function S3(t,n,e){t.updateWorldMatrix(!0,!0);const o=new qs;return o.background=n,t.getObjectByName("六角重檐亭").traverse(r=>{if(!r.isMesh||r.isInstancedMesh||!w3.test(r.material.name))return;const s=r.material,a=s.name==="lantern"&&e?s.emissive.clone().multiplyScalar(s.emissiveIntensity):s.color.clone().multiplyScalar(e?.094:.67),c=new me(r.geometry,new Cr({color:a,vertexColors:!!r.geometry.attributes.color,map:s.map,side:ye,toneMapped:!1}));c.matrixAutoUpdate=!1,c.matrix.copy(r.matrixWorld),o.add(c)}),o}function _3(t,n,e,o){const r=o?64:128,s=new Set,i=new Map,a={};n.getObjectByName("六角重檐亭").traverse(u=>{u.isMesh&&/^(青瓷茶器|青瓷·桃枝釉下彩|茶汤·琥珀清润)$/.test(u.material.name)&&s.add(u.material)});for(const u of s)u.name.startsWith("青瓷")?Eg(u,Ua,Su):Tg(u,Ua);function c(u,l){const d=S3(n,l,u==="moonlight"),f=new Zi(r,{type:t.extensions.has("EXT_color_buffer_float")?Jo:oo,generateMipmaps:!1,depthBuffer:!0}),m=new fu(.78,12,f);m.position.set(-.65,1.59,-.7);const g=t.getRenderTarget(),v=t.xr.enabled,p=t.shadowMap,h=p.needsUpdate,x=p.autoUpdate;try{return p.needsUpdate=!1,p.autoUpdate=!1,m.update(t,d),e.prefilter(f.texture)}finally{t.setRenderTarget(g),t.xr.enabled=v,p.needsUpdate=h,p.autoUpdate=x;for(const b of d.children)b.material.dispose();f.dispose()}}return{setTheme(u){const l=e.skyTexture(u);if(l&&!i.has(u)&&!a[u])try{i.set(u,c(u,l))}catch(f){a[u]=String(f),console.warn("Local probe fallback",f)}const d=i.get(u)?.texture??null;for(const f of s)f.needsUpdate=!!f.envMap!=!!d,f.envMap=d,f.envMapIntensity=u==="moonlight"?1.56:1.32},stats:()=>({size:r,materials:s.size,cachedThemes:i.size,failures:a}),dispose(){for(const u of s)u.envMap=null;for(const u of i.values())u.dispose();i.clear()}}}function L3(t,n,e){const o=t?5:7,r=o*6;if(n>=r)return[.94,.34];const s=n%o/(o-1),i=Math.floor(n/o)%3,a=Math.abs(2*s-1);if(n>=r/2)return[.38,.04];const c=t?1-a**2:Math.sin(s*Math.PI),u=t?.62+.33*c:.68+.32*c,l=e||i>0?1:.48;return[u*l,(t?.42:.9)*c*l]}function C3(t){t.traverse(n=>{const e=n.userData.roofSpec;if(!e)return;const o=n.material,r=o.name==="tile",s=e.lanes-(r?0:1),i=n.geometry.attributes.position.count,a=i/(s*e.rows),c=new Uint8Array(2*i);for(let d=0;d<i;d++){const[f,m]=L3(r,d%a,d<a*s);c[d*2]=Math.round(255*f),c[d*2+1]=Math.round(255*m)}n.geometry.setAttribute("kiln",new Zo(c,2,!0));const u=o.onBeforeCompile,l=o.customProgramCacheKey();o.onBeforeCompile=function(d,...f){u.call(this,d,...f),d.vertexShader=`attribute vec2 kiln; varying vec2 vKilnLap;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vKilnLap=kiln;`),d.fragmentShader=`varying vec2 vKilnLap;
`+d.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
          roughnessFactor=clamp(roughnessFactor+.094-.166*vKilnLap.y,.27,.88);`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
          reflectedLight.indirectDiffuse*=vKilnLap.x;
          reflectedLight.indirectSpecular*=mix(.31,1.,vKilnLap.x);`)},o.customProgramCacheKey=()=>l+"|laid-tile-v44"})}function T3(t,n){const[e,o,r,s,i,a]=t,c=Math.ceil((s-e)/n),u=Math.ceil((i-o)/n),l=Math.ceil((a-r)/n),d=new Uint8Array(c*u*l),f=1/n;function m(p,h,x){const b=(p.x-e)*f,M=(p.y-o)*f,y=(p.z-r)*f,w=(h.x-p.x)*f,S=(h.y-p.y)*f,_=(h.z-p.z)*f,L=(x.x-p.x)*f,C=(x.y-p.y)*f,E=(x.z-p.z)*f,P=Math.ceil(1.3*Math.max(Math.abs(w),Math.abs(S),Math.abs(_),Math.abs(L),Math.abs(C),Math.abs(E)))||1;for(let A=0;A<=P;A++){const T=A/P,q=b+T*w,D=M+T*S,R=y+T*_;for(let z=0;z<=P-A;z++){const N=z/P,k=Math.floor(q+N*L),O=Math.floor(D+N*C),K=Math.floor(R+N*E);k>=0&&k<c&&O>=0&&O<u&&K>=0&&K<l&&(d[(K*u+O)*c+k]=1)}}}function g(p,h,x){const b=Math.floor(p),M=Math.floor(h),y=Math.floor(x);if(b<0||M<0||y<0||b>=c-1||M>=u-1||y>=l-1)return 0;p-=b,h-=M,x-=y;const w=(y*u+M)*c+b,S=w+c*u,_=d;return(1-x)*((1-h)*((1-p)*_[w]+p*_[w+1])+h*((1-p)*_[w+c]+p*_[w+c+1]))+x*((1-h)*((1-p)*_[S]+p*_[S+1])+h*((1-p)*_[S+c]+p*_[S+c+1]))}function v(p,h){const x=(p.x-e)*f-.5,b=(p.y-o)*f-.5,M=(p.z-r)*f-.5;let y=0;for(let w=0;w<2;w++){const S=w?3.4:1.85,_=w?2.4:1.25,L=x+h.x*S,C=b+h.y*S,E=M+h.z*S,P=1-h.x*h.x,A=1-h.y*h.y,T=1-h.z*h.z,q=_*h.x*h.y,D=_*h.x*h.z,R=_*h.y*h.z;y+=(w?.34:.66)*(P*(g(L+P*_,C-q,E-D)+g(L-P*_,C+q,E+D))+A*(g(L-q,C+A*_,E-R)+g(L+q,C-A*_,E+R))+T*(g(L-D,C-R,E+T*_)+g(L+D,C+R,E-T*_)))*.25}return Math.max(.36,1-y*.91)}return{fill:m,visibility:v,bytes:d.byteLength}}function E3(t,n,e,o){t.updateWorldMatrix(!0,!0);const r=t.matrixWorld.clone().invert(),s=new Ee,i=new Ae,a=T3(e,o),c=new pt,u=c.clone(),l=c.clone();let d=0,f=0;for(const m of n){const g=m.geometry,v=g.attributes.position,p=g.index;s.multiplyMatrices(r,m.matrixWorld);for(let h=0;h<(p?.count??v.count);h+=3)c.fromBufferAttribute(v,p?p.getX(h):h).applyMatrix4(s),u.fromBufferAttribute(v,p?p.getX(h+1):h+1).applyMatrix4(s),l.fromBufferAttribute(v,p?p.getX(h+2):h+2).applyMatrix4(s),a.fill(c,u,l)}for(const m of n){const g=m.geometry,{position:v,normal:p}=g.attributes,h=new Uint8Array(v.count);s.multiplyMatrices(r,m.matrixWorld),i.getNormalMatrix(s);for(let x=0;x<v.count;x++)c.fromBufferAttribute(v,x).applyMatrix4(s),u.fromBufferAttribute(p,x).applyNormalMatrix(i),h[x]=Math.round(a.visibility(c,u)*255),f+=h[x];g.setAttribute("localSky",new Zo(h,1,!0)),d+=h.length}return{vertices:d,bytes:a.bytes,mean:d?f/d/255:1}}const A3=`
float contactBox(vec2 p,vec2 halfSize,float penumbra){
  return 1.-smoothstep(0.,penumbra,length(max(abs(p)-halfSize,0.)));
}
float teaShadow(vec3 p){
  float occlusion=0.;
  vec2 q=p.xz+vec2(.65,.70);
  if(abs(p.y-1.435)<.002 && dot(q,q)<.435){
    float plate=length(vec2(q.x,abs(q.y+.005)-.315))/${Ua};
    occlusion+=.68*(1.-smoothstep(.065,.136,plate));
    occlusion+=.76*contactBox(q-vec2(.05,0.),vec2(.222,.164),.046);
    occlusion+=.73*(1.-smoothstep(.034,.091,length(q-vec2(-.34,.21))));
    occlusion+=.67*(1.-smoothstep(.048,.091,length(q-vec2(-.30,-.08))));
    vec2 r=p.xz-vec2(${mn.x},${mn.z});
    r=mat2(${Math.cos(mn.angle)},${Math.sin(mn.angle)},-${Math.sin(mn.angle)},${Math.cos(mn.angle)})*r;
    occlusion+=.46*contactBox(r,vec2(${mn.width/2},${mn.height/2}),.012);
  }
  if(abs(p.y-1.459)<.005)occlusion+=.79*(1.-smoothstep(.064,.129,length(q-vec2(.05,0.))/${Su}));
  if(abs(p.y-.683)<.009){
    occlusion+=.67*(1.-smoothstep(.18,.40,length(q)));
    vec2 legs=abs(q)-vec2(.16,.95);
    occlusion+=.59*contactBox(legs,vec2(.03,.073),.085);
    occlusion+=.28*(1.-smoothstep(.25,.82,length(q)));
    float rail=max(abs(p.z),.8660254*abs(p.x)+.5*abs(p.z));
    occlusion+=.22*(1.-smoothstep(.09,.42,abs(rail-2.34)))*smoothstep(1.3,1.5,abs(p.x)+max(0.,2.-p.z));
  }
  return max(.18,1.-occlusion);
}`,q3=`
float potteryBlock(vec3 p,vec3 d,vec3 center,float radius,float spread){
  vec3 s=center-p;
  float t=max(dot(d,s),0.);
  float dist=length(s-t*d);
  float w=.002+spread*t;
  return (1.-smoothstep(radius-w,radius+w,dist))*radius/(radius+w);
}
float occupiedRay(vec3 p,vec3 d,float spread){
  float b=potteryBlock(p,d,vec3(-.95,1.498,-.78),.06,spread);
  b=max(b,potteryBlock(p,d,vec3(-.99,1.508,-.49),.052,spread));
  b=max(b,potteryBlock(p,d,vec3(-.99,1.583,-.49),.025,spread));
  b=max(b,potteryBlock(p,d,vec3(-.65,1.477,-.39),.045,spread));
  return max(b,potteryBlock(p,d,vec3(-.65,1.477,-1.02),.045,spread));
}
`,D3=`
  if(abs(vPavilionShadeWorld.y-1.435)<.0014 &&
     length(vPavilionShadeWorld.xz+vec2(.65,.70))<.649){
    vec3 pos=vPavilionShadeWorld;
    vec3 ray=normalize(pos-cameraPosition);
    ray.y=abs(ray.y);
    float cover=occupiedRay(pos,ray,roughnessFactor*.51);
    float floorSky=teaShadow(pos);
    reflectedLight.indirectSpecular=reflectedLight.indirectSpecular*(1.-cover)
        +vec3(.011,.018,.015)*cover*floorSky;
    reflectedLight.directSpecular*=floorSky;
    #if NUM_DIR_LIGHTS > 0
      vec3 sunDir=inverseTransformDirection(directionalLights[0].direction,viewMatrix);
      float under=occupiedRay(pos,sunDir,.033);
      reflectedLight.directSpecular*=1.-.92*under;
      reflectedLight.directDiffuse*=1.-.42*under;
    #endif
  }
`;function P3(t){const n=t.onBeforeCompile,e=t.customProgramCacheKey(),o=t.name==="darkWood",r=["darkWood","wood","stone","stoneDark"].includes(t.name);t.onBeforeCompile=function(s,...i){n.call(this,s,...i),s.vertexShader=`attribute float localSky;varying float vLocalSky;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vLocalSky=localSky;`),s.fragmentShader=`varying float vLocalSky;
`+(r?A3:"")+(o?q3:"")+s.fragmentShader.replace("#include <aomap_fragment>",`#include <aomap_fragment>
        float nearbySky=vLocalSky${r?"*teaShadow(vPavilionShadeWorld)":""};
        reflectedLight.indirectDiffuse*=nearbySky;
        reflectedLight.indirectSpecular*=mix(1.,nearbySky,.67);
        ${r?"reflectedLight.directDiffuse*=mix(1.,nearbySky,.40);":""}
        ${o?D3:""}`)},t.customProgramCacheKey=()=>e+"|local-contact-"+Number(r)+"-"+Number(o),t.needsUpdate=!0}function z3(t){const n=t.root.getObjectByName("六角重檐亭"),e=t.root.getObjectByName("临水桃花庭"),o=t.boatRoot.children[0],r=new Set,s=[],i=c=>c.isMesh&&!c.isInstancedMesh&&!c.userData.dynamic&&!/^(bark|lantern|tile|园趣|盆土|岸基|soil|悬灯|桃树)/.test(c.material.name);function a(c,u,l){const d=c.children.filter(i);s.push(E3(c,d,u,l));for(const f of d)r.add(f.material)}a(n,[-5,-.35,-5,5,8.6,5],.064),a(e,[-13,-1,-8,17,4,37],.108),a(o,[-7.5,-.8,-2.3,7.5,3.6,2.3],.056);for(const c of[t.root,t.boatRoot])c.traverse(u=>{u.isMesh&&r.has(u.material)&&!u.geometry.attributes.localSky&&u.geometry.setAttribute("localSky",new Zo(new Uint8Array(u.geometry.attributes.position.count).fill(255),1,!0))});for(const c of r)P3(c);return s}const R3=Object.freeze([Object.freeze([-10.5,10.5,-5.3,9,-8,8]),Object.freeze([-10.5,10.5,-5.3,9,8,21]),Object.freeze([-12.5,16.5,-1.2,1.4,9,37]),Object.freeze([-29,-10,-.22,10.6,-14,18]),Object.freeze([-10,14,-.22,7.5,16,32])]);function I3(t=R3){const n=[];for(const[e,o,r,s,i,a]of t)for(const c of[e,o])for(const u of[r,s])for(const l of[i,a])n.push([c,u,l]);return n}function O3(t,n,e,o=4096){const r=Math.max(1,t*t),s=Math.max(.01,Math.min(100,n/Math.max(.001,e))),i=Math.max(1,Math.floor(o)),a=l=>{const d=Math.max(1,Math.min(i,Math.floor(l)));return d>=32?Math.floor(d/32)*32:d},c=a(Math.sqrt(r*s)),u=a(Math.sqrt(r/s));return[c,u]}function N3(t,n,e){let o=0,r=0,s=0;const i=e.map(a=>a.clone());return{snapshot(){o=n.position.y,r=n.rotation.x,s=n.rotation.z;for(let a=0;a<e.length;a++)i[a].copy(e[a])},visible(){const{camera:a,mapSize:c}=t.shadow,u=.45*Math.min((a.right-a.left)/c.x,(a.top-a.bottom)/c.y);if(Math.abs(n.position.y-o)+4.5*Math.abs(n.rotation.x-r)+8.5*Math.abs(n.rotation.z-s)>u)return!0;for(let l=0;l<e.length;l++)if(e[l].distanceToSquared(i[l])*4>u*u)return!0;return!1}}}function G3(t){const n=new Od().copy(new Do(1,1)),e=new ca(new Float32Array(t.length*3),3);n.setAttribute("source",e),n.instanceCount=t.length;const o=new wn({uniforms:{lume:{value:.42}},depthWrite:!1,transparent:!0,blending:ps,vertexShader:`attribute vec3 source; varying vec2 d; varying float nearFade;
      void main(){
        vec4 p=viewMatrix*vec4(source,1.);
        nearFade=smoothstep(.48,1.6,-p.z);
        d=position.xy*2.;
        p.z+=.105;
        p.xy+=position.xy*2.05;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`uniform float lume; varying vec2 d; varying float nearFade;
      void main(){
        float r2=dot(d,d);
        float scatter=(.26*exp(-14.*r2)+.105*exp(-3.6*r2))*(1.-smoothstep(.52,1.,r2));
        gl_FragColor=vec4(1.,.53,.19,lume*scatter*nearFade);
      }`}),r=new me(n,o);r.name="灯畔·微光",r.frustumCulled=!1,r.layers.set(Oe.aboveWater);function s(){for(let i=0;i<t.length;i++)t[i].toArray(e.array,i*3);e.needsUpdate=!0}return s(),{mesh:r,sync:s,setTheme(i){o.uniforms.lume.value=i==="moonlight"?1.48:.63}}}function K3(t,n,e=.042){const o=t.matrixWorld.elements,r=t.projectionMatrix.elements;if(!t.isPerspectiveCamera||o[5]<.001||r[0]<=0||r[5]<=0)return n;const s=a=>r[5]*(o[9]-o[1]*(a+r[8])/r[0])/o[5]-r[9],i=.5+.5*Math.max(s(-1),s(1));return Math.min(n,Math.ceil(n*Math.max(0,i+e))+4)}function Mf(t,n,e){const o=K3(n,t.height,e);return t.scissor.set(0,0,t.width,o),t.scissorTest=o<t.height,o/t.height}function U3(t,n,e){return o=>{const r=e?.visible;try{for(const s of t)s.original=s.mesh.geometry,s.mesh.geometry=s.simple;for(const s of n)s.original=s.mesh.count,s.before=s.mesh.geometry,s.simple&&(s.mesh.geometry=s.simple),s.mesh.count=Math.ceil(s.original*(s.simple&&s.simple!==s.before?.69:.52));return e&&(e.visible=!1),o()}finally{for(const s of t)s.mesh.geometry=s.original;for(const s of n)s.mesh.count=s.original,s.mesh.geometry=s.before;e&&(e.visible=r)}}}const ql=[[.94,-.25,.58],[1,-.2,.68],[1,.194,.86],[.954,.256,1],[.865,.275,.98],[.787,.185,.53],[.682,.19,.62],[.49,.195,.66],[.26,.215,.58],[.19,.32,.96],[.12,.354,1]],Ca=24;function Dl(t,n){const e=[],o=(i,a)=>i*Ca+a%Ca,r=ql.length*Ca,s=r+1;for(let i=0;i<Ca;i+=n){const a=i+n;e.push(r,o(0,a),o(0,i),s,o(t.at(-1),i),o(t.at(-1),a));for(let c=1;c<t.length;c++){const u=t[c-1],l=t[c];e.push(o(u,i),o(u,a),o(l,i),o(u,a),o(l,a),o(l,i))}}return e}function k3(){const t=[],n=[],e=[];function o(s,i,a,c){t.push(s,i,a),n.push(c,c,c),e.push(.52+.14*s,.38+.14*i)}for(const[s,[i,a,c]]of ql.entries())for(let u=0;u<Ca;u++){const l=u*Math.PI*2/Ca,d=.5+.5*Math.cos(6*l),f=s===7?d:s===6?.44*d:0,m=i+(s===6?.059*d:0);o(m*Math.cos(l),m*Math.sin(l),a+f*.145,c+.325*f)}o(0,0,-.25,.6),o(0,0,.36,1);const r=new ae;for(const[s,i,a]of[["position",t,3],["color",n,3],["uv",e,2]])r.setAttribute(s,new It(i,a));return r.setIndex(Dl(ql.map((s,i)=>i),1)),r.computeVertexNormals(),r}function bf(t,n=!1){const e=new ae;for(const[o,r]of Object.entries(t.attributes))e.setAttribute(o,r);return e.setIndex(n?Dl([0,2,4,5,7,8,10],1):Dl([0,2,4,5,9],2)),e.boundingSphere=t.boundingSphere,e.boundingBox=t.boundingBox,e}function F3(t,n){const e=new ao(k3(),n,t.length);e.name="重檐·莲瓣瓦当",e.userData.eaveEnds=!0,e.castShadow=e.receiveShadow=!0;const o=new Ha,r=new pt(0,0,1);for(const[s,{end:i,facing:a,radius:c}]of t.entries()){o.position.copy(i),o.quaternion.setFromUnitVectors(r,a),o.rotateZ(.047*(Rt(s,231)-.5)),o.scale.setScalar(c),o.updateMatrix(),e.setMatrixAt(s,o.matrix);const u=.8+.18*Rt(s,238);e.setColorAt(s,new Vt(u,u,u*.97))}return e}function H3(t){const n=[],e=[],o=[];function r(a,c,u,l){n.push(a,c,u);const d=new Vt(l);return e.push(d.r,d.g,d.b),n.length/3-1}const s=(a,c,u,l)=>r(a*Math.sin(u),c,a*Math.cos(u),l);if(t===6||t===3){const a=t===6,c=a?.017:.009,u=a?.0054:.002,l=r(0,0,0,"#865142"),d=r(0,c,0,a?"#ffc1d0":"#959c62");for(let f=0;f<4;f++)s(u,c*.55,f*Math.PI/2,a?"#ce647a":"#916247");for(let f=0;f<4;f++){const m=2+f,g=2+(f+1)%4;o.push(l,g,m,d,m,g)}}else if(t>=4){const a=t===5,c=a?.014:.0182,u=a?.01:.004,l=r(0,.001,0,"#a94252"),d=[];for(let f=0;f<5;f++)d.push(s(c*.45,.0056+u*.34,(f-.5)*Math.PI*.4,"#e8859e"));for(let f=0;f<5;f++){const m=f*Math.PI*.4+.028*Math.sin(2*f),g=.0055+u+75e-5*Math.cos(4*f),v=s(.962*c,g+52e-5,m-.32,"#ffc2cb"),p=s(.995*c,g,m+.3,"#ffe1da");o.push(l,d[f],v,l,v,p,l,p,d[(f+1)%5])}}else{const a=[.08,.056,.035][t],c=a*.115,u=["#7f984e","#92a663","#a0ad68"][t],l=r(0,0,0,"#946646"),d=r(-c,a*.55,c*.44,u),f=r(.001,a*.62,c*.18,"#b5bf80"),m=r(c,a*.55,c*.44,u),g=r(.001,a*1.14,a*.15,u);o.push(l,f,d,l,m,f,d,f,g,f,m,g)}const i=new ae;return i.setAttribute("position",new It(n,3)),i.setAttribute("color",new Zo(Uint8Array.from(e,a=>Math.round(a*255)),3,!0)),i.setIndex(o),i.computeVertexNormals(),i.computeBoundingSphere(),i}function B3(t,n,e){const o=e?4:6,r=n.lanes-(e?0:1),s=o*2*6,i=2*s+2*(o+2)*6,a=r*n.rows;if(t.index.count!==a*i)throw Error("Unexpected roof topology");const c=t.index.array,u=[],l=e?[0,2,4]:[0,1,3,5,6];for(let f=0;f<a;f++){const m=f*i;if(f>=a-r){for(let h=m;h<m+i;h++)u.push(c[h]);continue}const g=c[m],v=o+1;for(let h=0;h<2;h++)for(let x=1;x<l.length;x++){const b=g+h*v+l[x-1],M=g+h*v+l[x];u.push(b,M,b+v,b+v,M,M+v)}const p=m+2*s+(o+2)*6;for(let h=p-12;h<p;h++)u.push(c[h]);for(let h=1;h<l.length;h++){const x=c[p+l[h-1]*6],b=c[p+(l[h]-1)*6+2];u.push(x,x+2,b,b,x+2,b+2)}for(let h=p+o*6;h<p+o*6+12;h++)u.push(c[h])}const d=new ae;for(const[f,m]of Object.entries(t.attributes))d.setAttribute(f,m);return d.setIndex(u),d.boundingSphere=t.boundingSphere,d.boundingBox=t.boundingBox,d}const Pl=new WeakMap,P6=t=>Pl.get(t);function W3(t){const n=[];return t.traverse(e=>{if(e.userData.eaveEnds){const i=e.geometry;Pl.set(e,i),n.push({m:e,full:i,reduced:bf(i),middle:bf(i,!0),spec:{outer:4.73,base:4.35,height:2.6},far:!1});return}const o=e.userData.roofSpec;if(!o)return;const r=e.geometry,s=B3(r,o,e.material.name==="tile");Pl.set(e,r),n.push({m:e,full:r,reduced:s,spec:o,far:!1})}),{update(e,o,r=!1){const s=o/(2*Math.tan(e.fov*Math.PI/360)),{x:i,y:a,z:c}=e.position;let u=!1;for(const l of n){const{outer:d,base:f,height:m}=l.spec,g=Math.hypot(Math.max(0,Math.hypot(i,c)-d),Math.max(0,f-a,a-f-m));let v;if(l.middle){const p=Math.hypot(i,c),h=Math.min(Math.hypot(Math.max(0,3.95-p,p-4.73),Math.max(0,4.5-a,a-5.03)),Math.hypot(Math.max(0,2.09-p,p-2.55),Math.max(0,6.12-a,a-6.7))),x=.0075*s/Math.max(.1,h);l.far=x<(r?l.far?.84:.65:l.far?1.37:1.13);const b=(r?.69:1)*(l.m.geometry===l.full?2.48:3.04);v=l.far?l.reduced:x<b?l.middle:l.full}else{const p=.013*s/Math.max(.1,g);l.far=p<(r?l.far?.83:.64:l.far?1.25:.98),v=l.far?l.reduced:l.full}v!==l.m.geometry&&(l.m.geometry=v,u=!0)}return u},mirrorEntries:n.map(e=>({mesh:e.m,simple:e.reduced})),stats:()=>({reduced:n.filter(e=>e.m.geometry!==e.full).length,saved:n.reduce((e,o)=>e+(o.full.index.count-o.m.geometry.index.count)*o.m.count/3,0)})}}const yf={type:"change"},Tu={type:"start"},oh={type:"end"},Ns=new Ud,wf=new Ga,j3=Math.cos(70*Xt.DEG2RAD),hn=new pt,Yn=2*Math.PI,Fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},vc=1e-6;class X3 extends Pd{constructor(n,e=null){super(n,e),this.state=Fe.NONE,this.target=new pt,this.cursor=new pt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zr.ROTATE,MIDDLE:Zr.DOLLY,RIGHT:Zr.PAN},this.touches={ONE:Vr.ROTATE,TWO:Vr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new pt,this._lastQuaternion=new Eo,this._lastTargetPosition=new pt,this._quat=new Eo().setFromUnitVectors(n.up,new pt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new _l,this._sphericalDelta=new _l,this._scale=1,this._panOffset=new pt,this._rotateStart=new Yt,this._rotateEnd=new Yt,this._rotateDelta=new Yt,this._panStart=new Yt,this._panEnd=new Yt,this._panDelta=new Yt,this._dollyStart=new Yt,this._dollyEnd=new Yt,this._dollyDelta=new Yt,this._dollyDirection=new pt,this._mouse=new Yt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Y3.bind(this),this._onPointerDown=V3.bind(this),this._onPointerUp=J3.bind(this),this._onContextMenu=ox.bind(this),this._onMouseWheel=Q3.bind(this),this._onKeyDown=tx.bind(this),this._onTouchStart=ex.bind(this),this._onTouchMove=nx.bind(this),this._onMouseDown=Z3.bind(this),this._onMouseMove=$3.bind(this),this._interceptControlDown=rx.bind(this),this._interceptControlUp=ax.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(n){super.connect(n),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(n){n.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=n}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(yf),this.update(),this.state=Fe.NONE}update(n=null){const e=this.object.position;hn.copy(e).sub(this.target),hn.applyQuaternion(this._quat),this._spherical.setFromVector3(hn),this.autoRotate&&this.state===Fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(n)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let o=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(o)&&isFinite(r)&&(o<-Math.PI?o+=Yn:o>Math.PI&&(o-=Yn),r<-Math.PI?r+=Yn:r>Math.PI&&(r-=Yn),o<=r?this._spherical.theta=Math.max(o,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(o+r)/2?Math.max(o,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const i=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=i!=this._spherical.radius}if(hn.setFromSpherical(this._spherical),hn.applyQuaternion(this._quatInverse),e.copy(this.target).add(hn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let i=null;if(this.object.isPerspectiveCamera){const a=hn.length();i=this._clampDistance(a*this._scale);const c=a-i;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){const a=new pt(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;const u=new pt(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(a),this.object.updateMatrixWorld(),i=hn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;i!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(i).add(this.object.position):(Ns.origin.copy(this.object.position),Ns.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ns.direction))<j3?this.object.lookAt(this.target):(wf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ns.intersectPlane(wf,this.target))))}else if(this.object.isOrthographicCamera){const i=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),i!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>vc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>vc||this._lastTargetPosition.distanceToSquared(this.target)>vc?(this.dispatchEvent(yf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(n){return n!==null?Yn/60*this.autoRotateSpeed*n:Yn/60/60*this.autoRotateSpeed}_getZoomScale(n){const e=Math.abs(n*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(n){this._sphericalDelta.theta-=n}_rotateUp(n){this._sphericalDelta.phi-=n}_panLeft(n,e){hn.setFromMatrixColumn(e,0),hn.multiplyScalar(-n),this._panOffset.add(hn)}_panUp(n,e){this.screenSpacePanning===!0?hn.setFromMatrixColumn(e,1):(hn.setFromMatrixColumn(e,0),hn.crossVectors(this.object.up,hn)),hn.multiplyScalar(n),this._panOffset.add(hn)}_pan(n,e){const o=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;hn.copy(r).sub(this.target);let s=hn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*n*s/o.clientHeight,this.object.matrix),this._panUp(2*e*s/o.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(n*(this.object.right-this.object.left)/this.object.zoom/o.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/o.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(n,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const o=this.domElement.getBoundingClientRect(),r=n-o.left,s=e-o.top,i=o.width,a=o.height;this._mouse.x=r/i*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(n){return Math.max(this.minDistance,Math.min(this.maxDistance,n))}_handleMouseDownRotate(n){this._rotateStart.set(n.clientX,n.clientY)}_handleMouseDownDolly(n){this._updateZoomParameters(n.clientX,n.clientX),this._dollyStart.set(n.clientX,n.clientY)}_handleMouseDownPan(n){this._panStart.set(n.clientX,n.clientY)}_handleMouseMoveRotate(n){this._rotateEnd.set(n.clientX,n.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(n){this._dollyEnd.set(n.clientX,n.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(n){this._panEnd.set(n.clientX,n.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(n){this._updateZoomParameters(n.clientX,n.clientY),n.deltaY<0?this._dollyIn(this._getZoomScale(n.deltaY)):n.deltaY>0&&this._dollyOut(this._getZoomScale(n.deltaY)),this.update()}_handleKeyDown(n){let e=!1;switch(n.code){case this.keys.UP:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(-Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(-Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(n.preventDefault(),this.update())}_handleTouchStartRotate(n){if(this._pointers.length===1)this._rotateStart.set(n.pageX,n.pageY);else{const e=this._getSecondPointerPosition(n),o=.5*(n.pageX+e.x),r=.5*(n.pageY+e.y);this._rotateStart.set(o,r)}}_handleTouchStartPan(n){if(this._pointers.length===1)this._panStart.set(n.pageX,n.pageY);else{const e=this._getSecondPointerPosition(n),o=.5*(n.pageX+e.x),r=.5*(n.pageY+e.y);this._panStart.set(o,r)}}_handleTouchStartDolly(n){const e=this._getSecondPointerPosition(n),o=n.pageX-e.x,r=n.pageY-e.y,s=Math.sqrt(o*o+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enablePan&&this._handleTouchStartPan(n)}_handleTouchStartDollyRotate(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enableRotate&&this._handleTouchStartRotate(n)}_handleTouchMoveRotate(n){if(this._pointers.length==1)this._rotateEnd.set(n.pageX,n.pageY);else{const o=this._getSecondPointerPosition(n),r=.5*(n.pageX+o.x),s=.5*(n.pageY+o.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(n){if(this._pointers.length===1)this._panEnd.set(n.pageX,n.pageY);else{const e=this._getSecondPointerPosition(n),o=.5*(n.pageX+e.x),r=.5*(n.pageY+e.y);this._panEnd.set(o,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(n){const e=this._getSecondPointerPosition(n),o=n.pageX-e.x,r=n.pageY-e.y,s=Math.sqrt(o*o+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const i=(n.pageX+e.x)*.5,a=(n.pageY+e.y)*.5;this._updateZoomParameters(i,a)}_handleTouchMoveDollyPan(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enablePan&&this._handleTouchMovePan(n)}_handleTouchMoveDollyRotate(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enableRotate&&this._handleTouchMoveRotate(n)}_addPointer(n){this._pointers.push(n.pointerId)}_removePointer(n){delete this._pointerPositions[n.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==n.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(n){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==n.pointerId)return!0;return!1}_trackPointer(n){let e=this._pointerPositions[n.pointerId];e===void 0&&(e=new Yt,this._pointerPositions[n.pointerId]=e),e.set(n.pageX,n.pageY)}_getSecondPointerPosition(n){const e=n.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(n){const e=n.deltaMode,o={clientX:n.clientX,clientY:n.clientY,deltaY:n.deltaY};switch(e){case 1:o.deltaY*=16;break;case 2:o.deltaY*=100;break}return n.ctrlKey&&!this._controlActive&&(o.deltaY*=10),o}}function V3(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t)))}function Y3(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function J3(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(oh),this.state=Fe.NONE;break;case 1:const n=this._pointers[0],e=this._pointerPositions[n];this._onTouchStart({pointerId:n,pageX:e.x,pageY:e.y});break}}function Z3(t){let n;switch(t.button){case 0:n=this.mouseButtons.LEFT;break;case 1:n=this.mouseButtons.MIDDLE;break;case 2:n=this.mouseButtons.RIGHT;break;default:n=-1}switch(n){case Zr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=Fe.DOLLY;break;case Zr.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=Fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=Fe.ROTATE}break;case Zr.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=Fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=Fe.PAN}break;default:this.state=Fe.NONE}this.state!==Fe.NONE&&this.dispatchEvent(Tu)}function $3(t){switch(this.state){case Fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case Fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case Fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function Q3(t){this.enabled===!1||this.enableZoom===!1||this.state!==Fe.NONE||(t.preventDefault(),this.dispatchEvent(Tu),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(oh))}function tx(t){this.enabled!==!1&&this._handleKeyDown(t)}function ex(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case Vr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(t),this.state=Fe.TOUCH_ROTATE;break;case Vr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(t),this.state=Fe.TOUCH_PAN;break;default:this.state=Fe.NONE}break;case 2:switch(this.touches.TWO){case Vr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=Fe.TOUCH_DOLLY_PAN;break;case Vr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=Fe.TOUCH_DOLLY_ROTATE;break;default:this.state=Fe.NONE}break;default:this.state=Fe.NONE}this.state!==Fe.NONE&&this.dispatchEvent(Tu)}function nx(t){switch(this._trackPointer(t),this.state){case Fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case Fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case Fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case Fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=Fe.NONE}}function ox(t){this.enabled!==!1&&t.preventDefault()}function rx(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ax(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const sx=hr.map(t=>t*62),Sf=Object.freeze({sunset:Object.freeze({background:"#c7d2d5",fog:"#c7d2d5",fogNear:110,fogFar:650,skyColor:"#a6c7f8",groundColor:"#ffcca4",hemisphere:.5,keyColor:"#ffb365",keyIntensity:8.2,keyPosition:Object.freeze(ha.map(t=>t*68)),fillColor:"#c6def9",fillIntensity:.72,fillPosition:Object.freeze([10,11,16]),environment:.77,exposure:1.1,lampIntensity:1.26,lanternEmission:1.74}),moonlight:Object.freeze({background:"#1e303b",fog:"#293e46",fogNear:110,fogFar:650,skyColor:"#c5d9f3",groundColor:"#8a9aaa",hemisphere:.58,keyColor:"#9acffd",keyIntensity:2.23,keyPosition:Object.freeze(sx),fillColor:"#bedefb",fillIntensity:.54,fillPosition:Object.freeze([8,9,12]),environment:1.17,exposure:1.31,lampIntensity:7.12,lanternEmission:3.38})});function gs(t="sunset"){if(!Sf[t])throw new Error(`Unknown lighting theme: ${t}`);return Sf[t]}function ix(t,n=[]){t.updateMatrixWorld(!0),t.target.updateMatrixWorld(!0),t.shadow.updateMatrices(t);const e=t.shadow.camera,o=new Xo;for(const r of[...I3(),...n])o.expandByPoint(new pt(...r).applyMatrix4(e.matrixWorldInverse));Object.assign(e,{left:o.min.x-.5,right:o.max.x+.5,bottom:o.min.y-.5,top:o.max.y+.5,near:Math.max(.1,-o.max.z-.5),far:-o.min.z+.5}),e.updateProjectionMatrix(),t.shadow.updateMatrices(t),t.shadow.needsUpdate=!0}function rh(t){const n=t.shadow.camera,e=Math.max((n.right-n.left)/t.shadow.mapSize.x,(n.top-n.bottom)/t.shadow.mapSize.y);t.shadow.radius=Xt.clamp(.033/Math.max(1e-4,e),.9,3.6),t.shadow.normalBias=Xt.clamp(e*.3,.003,.014),t.shadow.bias=-.0012/Math.max(.1,n.far-n.near)}function _f(t,n,e){const{camera:o,mapSize:r}=t.shadow,[s,i]=O3(n,o.right-o.left,o.top-o.bottom,e);(r.x!==s||r.y!==i)&&(t.shadow.map?.dispose(),t.shadow.map=null,r.set(s,i),t.shadow.needsUpdate=!0),rh(t)}function cx(t,n){const e=t===n,o=new Gd(e?"#ffb25c":"#ffac56",0,e?3.6:5.5,2);return o.position.copy(t),e&&(o.userData.bankLamp=!0),o}function Lf(t,{sun:n,fill:e,hemisphere:o,lamps:r=[],lanternMaterial:s,silkLamp:i,scene:a,renderer:c,extraShadowPoints:u=[]}){const l=gs(t);return n.color.set(l.keyColor),n.intensity=l.keyIntensity,n.position.set(...l.keyPosition),n.castShadow&&(ix(n,u),rh(n)),e.color.set(l.fillColor),e.intensity=l.fillIntensity,e.position.set(...l.fillPosition),o&&(o.color.set(l.skyColor),o.groundColor.set(l.groundColor),o.intensity=l.hemisphere),r.forEach(d=>{d.intensity=l.lampIntensity*(d.userData?.bankLamp?.2:1)}),s&&(s.emissiveIntensity=l.lanternEmission),i&&(i.emissiveIntensity=l.lanternEmission*(t==="moonlight"?.81:.87)),a&&(a.background?.isColor&&a.background.set(l.background),a.fog?.isFog?(a.fog.color.set(l.fog),a.fog.near=l.fogNear,a.fog.far=l.fogFar):a.fog=new du(l.fog,l.fogNear,l.fogFar),a.environmentIntensity=l.environment),c&&(c.toneMappingExposure=l.exposure),l}const lx=`
 varying vec3 ray;
 void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`,ux=`
 varying vec3 ray;
 uniform vec3 lightDir;
 uniform float night;
 uniform int steps;
 uniform highp sampler3D weather;
 float field(vec3 p){
   vec3 k=floor(p),u=p-k;
   return textureLod(weather,(k+.5+u*u*(3.-2.*u))/64.,0.).r;
 }
 float liquid(vec3 p,float detail){
   float h=(p.y-.63)/1.16;
   if(h<=0.||h>=1.)return 0.;
   p.xz+=vec2(.12,.085)*h*h;
   vec3 q=p*4.4+vec3(4.3,7.8,11.8);
   vec3 warp=vec3(field(q),field(q+17.),field(q-11.))-.5;
   vec3 u=p+warp*.162;
   u.xz=mat2(.9063,.4226,-.4226,.9063)*u.xz+vec2(6.18,2.65);
   float sw=field(vec3(u.xz*.89,19.6));
   float lobe=field(u*vec3(2.51,4.51,2.51)+vec3(10.,7.,5.));
   float cap=sw*.42+.58*lobe;
   float apron=smoothstep(.0,.13,h)*(1.-smoothstep(.31,.84,h));
   float body=cap-.679+.041*apron-.64*h*h;
   if(body<-.18)return 0.;
   vec3 f=q*1.67+warp*.48;
   float fold=field(f)*.211+field(f*2.12)*.126+field(f*4.37)*.075;
   float billow=1.-abs(2.*field(f*1.43)-1.);
   float spiral=1.-abs(2.*field(f*3.5)-1.);
   float ragged=.061*(field(f*8.34)-.5)+.036*(field(f*16.7)-.5);
   float density=body+fold-.221+.109*(billow-.66)+.064*(spiral-.62)+ragged*detail;
   return smoothstep(-.044,.098,density)*smoothstep(.0,.091,h);
 }
 vec3 skyAt(vec3 d,float mu){
   float h=max(0.,d.y);
   vec3 low=mix(vec3(.985,.464,.167),vec3(.043,.085,.142),night);
   vec3 high=mix(vec3(.054,.19,.379),vec3(.003,.008,.027),night);
   vec3 c=mix(low,high,1.-exp(-6.7*h));
   c+=mix(vec3(.44,.192,.078),vec3(.026,.043,.076),night)*pow(mu,8.)*exp(-h*1.65);
   c+=mix(vec3(1.7,.45,.042),vec3(.043,.06,.114),night)*pow(mu,102.);
   return mix(c,mix(vec3(.16,.209,.18),vec3(.008,.013,.017),night),smoothstep(.0,.18,-d.y));
 }
 void main(){
   vec3 d=normalize(ray);
   float mu=clamp(dot(d,lightDir),0.,1.);
   vec3 sky=skyAt(d,mu);
   float transmission=1.;
   if(d.y>.066){
     float a=.63/d.y,b=min(1.79/d.y,10.3);
     // At grazing angles increase path samples rather than stretching
     // sparse noise into bands. This cost is paid only when baking.
     int count=steps+int(float(steps)*1.2*(1.-smoothstep(.28,.70,d.y)));
     float ds=max(.0,b-a)/float(count);
     vec3 sum=vec3(0.);
     float tr=1.;
     float phase=.62+.39*pow(mu,5.)+.64*pow(mu,36.);
     float window=1.-smoothstep(.989,.9987,mu);
     for(int i=0;i<88;i++){
       if(i>=count||tr<.007)break;
       float x=(float(i)+.5+.75*(field(d*819.+float(i)*19.)-.5))/float(count);
       // Spend more of the fixed sample budget in the lower cumulus.
       float t=a+(b-a)*x*(.47+.53*x);
       vec3 p=d*t;
       float den=liquid(p,1.)*window;
       if(den<.0005)continue;
       float thick=0.;
       for(int j=0;j<5;j++){
         float w=.038+float(j*j)*.017;
         float l=.019+.038*float(j)+.017*float(j*j*j)/3.;
         thick+=liquid(p+lightDir*l,.0)*w*window;
       }
       float tau=14.*thick;
       float h=clamp((p.y-.63)*1.38,0.,1.);
       float silver=exp(-tau)*(.46+.54*exp(-den*7.));
       float forward=exp(-.28*tau);
       float up=liquid(p+vec3(.0,.125,.0),.0);
       vec3 shade=mix(mix(vec3(.157,.144,.18),vec3(.347,.406,.52),h),
                       mix(vec3(.005,.009,.022),vec3(.029,.054,.10),h),night);
       vec3 scatter=mix(vec3(.47,.15,.052),vec3(.034,.064,.108),night)*forward;
       vec3 direct=mix(vec3(2.21,.911,.34),vec3(.089,.153,.223),night);
       vec3 light=shade*(.94-.47*up)+scatter+direct*phase*silver;
       float fleck=field(p*14.1)*.53+.3*field(p*31.1)+.17*field(p*69.1);
       light*=mix(.78,1.24,fleck);
       float absorb=1.-exp(-den*ds*(.47+1.06*x)*15.);
       sum+=tr*absorb*light;tr*=1.-absorb;
     }
     float horizonFade=smoothstep(.074,.175,d.y);
     sky=mix(sky,sky*tr+sum,horizonFade);
     transmission=mix(1.0,tr,horizonFade);
   }
   gl_FragColor=vec4(sky,transmission);
 }
`,Cf=`
 uniform float skySeconds;
 vec3 weatherRay(vec3 d){
   float span=skySeconds*.043;
   vec2 wind=vec2(.071*sin(span),.051*sin(span*.81+.66)-.03127);
   vec3 q=d;
   q.xz+=wind*max(0.,d.y)*2.5;
   q.y+=.0031*sin(d.x*17.+d.z*8.+span)*smoothstep(.08,.45,d.y);
   return normalize(q);
 }
`,ah=1.25;function fx(t){return Uint8Array.from(atob(t),n=>Math.min(255,Math.round(255*Math.pow(n.charCodeAt(0)*1.1/255,2.3)/ah)))}const Tf=`
  varying vec3 skyRay;
  void main(){
    vec2 xy=position.xy;
    vec2 viewXY=(xy+vec2(projectionMatrix[2][0],projectionMatrix[2][1]))/vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
    skyRay=transpose(mat3(viewMatrix))*vec3(viewXY,-1.0);
    gl_Position=vec4(xy,1.0,1.0);
  }
`,dx=`
  varying vec3 skyRay;
  uniform samplerCube skyProbe;
  uniform sampler2D moonAtlas;
  uniform vec3 moonDirection,moonRight,moonUp;
  uniform float moonRadius,moonRadianceScale;
  const float TAU=6.283185307179586;
  // Fixed cells on the celestial sphere: no time-dependent shimmer or screen-space drift.
  float starHash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
  // Quadratic B-spline: translates continuously and forms a partition of unity
  // across pixel centers when the source is subpixel, conserving stellar flux.
  float starPSF(float x){x=abs(x);float edge=max(0.0,1.5-x);return x<.5?.75-x*x:.5*edge*edge;}
  vec3 stars(vec3 d,vec3 rayDx,vec3 rayDy,float footprint,float mu){
    // Coherent longitude wrap. Near the poles fade unresolved sub-cell detail
    // instead of evaluating an increasingly dense and singular longitude grid.
    const vec2 cells=vec2(360.0,180.0);
    vec2 grid=vec2(atan(d.z,d.x)/TAU+.5,asin(clamp(d.y,-1.0,1.0))/3.141592653589793+.5)*cells;
    vec2 cell=floor(grid),f=fract(grid)-.5;
    cell.x=mod(cell.x,cells.x);
    float seed=starHash(vec3(cell,19.1));
    if(seed<.883)return vec3(0.0);
    vec2 shift=(vec2(starHash(vec3(cell,2.1)),starHash(vec3(cell,8.4)))-.5)*.48;
    float cosLat=sqrt(max(.0001,1.0-d.y*d.y));
    vec2 angularCell=vec2(TAU/cells.x*cosLat,3.141592653589793/cells.y);
    float magnitude=starHash(vec3(cell,51.7));
    float sigma=mix(.00016,.00039,pow(magnitude,3.0));
    vec2 delta=(f-shift)*angularCell;
    // Transform the angular displacement to actual pixel coordinates, even
    // for oblique views. Early reject outside the maximum compact support.
    if(length(delta)>4.5*footprint+3.0*sigma)return vec3(0.0);
    vec3 east=vec3(-d.z,0.0,d.x)/cosLat;
    vec3 north=vec3(-d.x*d.y/cosLat,cosLat,-d.z*d.y/cosLat);
    vec2 px=vec2(dot(rayDx,east),dot(rayDx,north));
    vec2 py=vec2(dot(rayDy,east),dot(rayDy,north));
    float determinant=px.x*py.y-px.y*py.x;
    if(abs(determinant)<1e-12)return vec3(0.0);
    vec2 pixel=vec2(py.y*delta.x-py.x*delta.y,px.x*delta.y-px.y*delta.x)/determinant;
    float spread=clamp(1.75*sigma/max(footprint,.000001),1.0,2.0);
    vec2 support=1.5*spread*(abs(px)+abs(py));
    vec2 ratio=support/(.26*angularCell);
    float resolve=1.0-smoothstep(.72,1.0,max(ratio.x,ratio.y));
    vec2 k=pixel/spread;
    float core=starPSF(k.x)*starPSF(k.y)/(spread*spread);
    // In linear HDR, the integral is the intrinsic stellar flux divided by
    // the pixel's solid angle. Keep this independent of pixel alignment.
    float flux=mix(.72,6.4,pow(magnitude,3.2))*TAU*sigma*sigma/abs(determinant);
    float colorSeed=starHash(vec3(cell,74.4));
    vec3 tint=mix(vec3(1.0,.89,.77),vec3(.72,.86,1.0),colorSeed);
    float visibility=smoothstep(.04,.20,d.y)*(1.0-.96*pow(max(0.0,mu),100.0));
    return tint*core*flux*resolve*visibility;
  }
  void main(){
    vec3 d=normalize(skyRay);
    // Derivatives are evaluated unconditionally before divergent branches.
    vec3 rayDx=dFdx(d),rayDy=dFdy(d);
    float footprint=max(length(rayDx),length(rayDy));
    vec4 atmosphere=textureCube(skyProbe,weatherRay(d));
    float mu=dot(d,moonDirection);
    vec2 lunar=vec2(dot(d,moonRight),dot(d,moonUp))/moonRadius;
    vec2 dx=dFdx(lunar),dy=dFdy(lunar);
    float r=length(lunar),aa=clamp(.5*(length(dx)+length(dy)),.002,.5);
    float disk=(1.0-smoothstep(1.0-aa,1.0+aa,r))*step(.99,mu);
    vec3 celestial=vec3(0.0);
    if(d.y>.02)celestial=stars(d,rayDx,rayDy,footprint,mu);
    if(disk>0.0){
      // The runtime atlas contains display-calibrated linear lunar radiance.
      // Explicit gradients keep mip selection valid inside the lunar branch.
      float lunarRadiance=textureGrad(moonAtlas,lunar*.5+.5,dx*.5,dy*.5).r*moonRadianceScale;
      // Local contrast protects mare and crater detail against the ACES shoulder.
      // It is an artistic display calibration, not a change to scene exposure.
      celestial=mix(celestial,vec3(.90,.93,.96)*lunarRadiance,disk);
    }
    // Alpha in the low-resolution probe is effective cloud transmission,
    // including the original horizon fade. Composite in linear HDR once.
    float arc=length(d-moonDirection);
    atmosphere.rgb*=vec3(.65,.99,1.2);
    atmosphere.rgb+=vec3(.215,.408,.56)*exp(-arc*43.)+vec3(.036,.084,.113)*exp(-arc*9.);
    gl_FragColor=vec4(atmosphere.rgb+celestial*atmosphere.a,1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,gc=256,hx="procedural lunar analog (fictional terrain, no NASA data included)",px=["urq7u7u7u7u7u7u7u7u1t7e4uLGxsbGxsbGxsbGxtLS0tLS0tLKysrK3t7e3t7KysrKwsLCwsLCxsbG1tb+/v7i4vLy8wcHCwsLCwsS7u7u7u7u7u7S0tMDA","wMCzs7O4rKysrKyoqKirr7exsbO2u8LCwr7AwsDBxMbHwLy6vbq2uLq8trOxq6ippaWurqyrpKCfoKCkoZ+hoaGhn5qamqGcnJycn5+fpaWlpaWlpampqamn","q6urq6uqqqioqKiorKysrKyysrKvr6+vr6+vr6+vtra2tratra2tp6enp6enp6ampqampqampqampqysqqqkpKSkpKSkpKSkpKSkocC6uru7u7u7u7u7u7u7","tbW3t7i4sbGxsbGxsbGxsbS0tLS0tLS0srKysre3t7eysrKysrCwsLCwsLGxtbW1v7+4uLi8vMHBwcLCwsLExLu7u7u7u7u0tLS0wMDAs7OzuKysrKysr6io","q6+3tbGztrvCwsK+wMHCv8LEx8bAvcG+ubrBwru1sa2vr6yrrq6sq6Sgn6CgpKGfoaGgoZ+ampqhnJycn5+fn6WlpaWlpampqamnp6urq6uqqqqoqKioqKys","rKyssrKvr6+vr6+vr6+vr7a2tratra2tp6enp6enp6empqampqampqampqysqqqspKSkpKSkpKSkpKSkoaHAwLq6u7u7u7u7u7u7u7u1tbe3uLixsbGxsbGx","sbGxtLS0tLS0tLKysrKyt7e3t7KysrKwsLCwsLCxsbG1tb+/v7i4vLy8wcHCwsLCwsS7u7u7u7u7u7S0tMDAwLOzs7i0rKysrK+uqKuvt7W3u7y7vcDAvr7B","wMDCwsbGw7y/v76+wb+9uLW1tru3tLCurqupp6WlpKShn6GhoKGfmpqaoZycnJ+fn6WlpaWlpaWpqampp6erq6urqqqoqKioqKysrKyssrKyr6+vr6+vr6+v","r7a2tratra2traenp6enp6empqampqampqampqysqqqspKSkpKSkpKSkpKSkoaGgwMDAurq7u7u7u7u7u7u7u7W1t7e4uLGxsbGxsbGxsbG0tLS0tLS0srKy","sre3t7e3srKysrCwsLCwsLGxtbW1v7+4uLi8vMHBwcLCwsLExLu7u7u7u7u0tLTAwMDAs7O4tLisrKyvrrCys7e2uLm9ubq8vsLCwcG/vsDAwr+9v8HDwMHA","vbu5tre5sq+xuLKwqqempKGioaGjn6Chn5qamqGcnJ6fn5+lpaWlpaWlqampp6erq6urqqqqqKioqKisrKysrLKyr6+vr6+vr6+vr7a2tra2ra2traenp6en","p6empqampqampqampqysqqqspKSkpKSkpKSkpKSkoaGgoMDAwMC6uru7u7u7u7u7u7u7tbW3t7i4sbGxsbGxsbGxsbS0tLS0tLSysrKyt7e3t7KysrKysLCw","sLCxsbG1tb+/v7i4vLy8wcHCwsLCxMS7u7u7u7u7tLS0u8DAwLuzuLS4tLKytbGxsri8uri5vLu6ubzDwMC/v768vr69vsC/w8HAwL25uLe0srGwrq+vrKik","oqOioaCfoaGenp+gnZqhnJyen5+mpaWlpaWlqampqaenq6urq6qqqKioqKisrKysrLKysq+vr6+vr6+vr6+2tra2ra2traenp6enp6empqampqampqampqys","qqqspKSkpKSkpKSkpKSkoaGgoKDAwMDAwLq6u7u7u7u7u7u7u7u1tbe3uLixsbGxsbGxsbG0tLS0tLS0srKysrK3t7e3srKysrCwsLCwsLGxtbW1v7+4uLi8","vMHBwcLCwsLExLu7u7u7u8S0tLu8wMC7vr66uLm2tbS0srO3ubm1ubq5vbu9wb+8vcG/vL3AvL29vcC8u7y9t7i2tLO2sq+tr6yln6GgoqOhn56gn5ycnJqc","n56enp+fpqWlp6Wlpampqaenp6urq6qqqqioqKiorKysrKyysq+vr6+vr6+vr6+2tra2ra2tra2np6enp6enpqampqampqampqysqqqspKSkpKSkpKSkpKSk","oaGgoKCgwMDAwMDAurq7u7u7u7u7u7u7u7W1t7e4uLGxsbGxsbGxsbS0tLS0tLSysrKyt7e3t7eysrKysLCwsLCxsbG1tb+/v7i4vLy8wcHCwsLCxMS7u7vG","u7vEwrS7vMLDv8DBvLy6trW5uLS2trm4trm3t7y8vL7Avr+9v7u/wMHAwcXHwL66t7a6vLa1s7Kwra6spqKho6ampZ6foZ2ZmJaUmZ2eoqOmqaalpaelpayp","qamnp6urq6uqqqioqKiorKysrKyysrKvr6+vr6+vr6+2tra2tq2tra2np6enp6enpqampqampqampqysqqqspKSkpKSkpKSkpKSkoaGgoKCgoMDAwMDAwMC6","uru7u7u7u7u7u7u0tbW3t7i4sbGxsbGxsbGxtLS0tLS0tLKysrK3t7e3srKysrKwsLCwsLGxtbW1v7+4uLi8vMHBwcLCwsTExLu7xsG7xMK+vsLHxsLCwMC9","vba1trm6u7W6uLa2tre8ur6+v8LDwcDDycfEv8DCxcbGw8C7trq3trWysa6trKmjo6Olp6OjoKKdlpmWl5ufoaWnq6erqKWnpaWsqamnp6erq6uqqqqoqKio","qKysrKyssrKvr6+vr6+vr6+vtra2tq2tra2np6enp6enpqampqampqampqysqqqsrKSkpKSkpKSkpKSkoaGgoKCgoKDAwMDAwMDAwLq6u7u7u7u7u7u7u7S1","tbe3uLixsbGxsbGxsbG0tLS0tLSysrKysre3t7eysrKysLCwsLCxsbG1tb+/v7i4vLy8wcHCwsLExMS/u8bBwcK/w8PGzc3GwsLDwb66t7q5ube3tbKzt7W5","vb67vLzBwcTCv77AwcDIycPFycjMzcC1tbi4tbKvrauppqOipqWjo6CfmZeZmZmcn5+jpqmsq6inqamprKmpp6etq6urqqqoqKioqKysrKyssrKyr6+vr6+v","r6+vtra2tq2tra2tp6enp6enpqampqampqampqysqqqsrKSkpKSkpKSkpKSkoaGgoKCgoKCgwMDAwMDAwMDAurq7u7u7u7u7u7u7tLW1t7e4uLGxsbGxsbGx","tLS0tLS0tLKysrK3t7e3t7KysrKwsLCwsLGxtbW1v7+4uLi8vMHBwcLCxLrEv72/wcjHvr7DxsjJxcPCwsTCv728tri1trSxsrO2usC7u7q8vMLEw7i3uL+8","tra2t73Aw8XOvrO4ubexr6ypp6eio6OioJ6enp2bmpuanJyeoKClqrCqq6mura+rqKenraurqqqqqKioqKisrKysrLKyr6+vr6+vr6+vtra2tratra2tp6en","p6enp6ampqampqampqysqqqsrKSkpKSkpKSkpKSkoaGgoKCgoKCgoMDAwMDAwMDAwMC6uru7u7u7u7u7u7u0tbW3t7i4sbGxsbGxsbG0tLS0tLS0srKysre3","t7eysrKysrCwsLCxsbG1tb+/v7i4vLy8wcHAwsS6u77CxcbExcG+w8XGxcXCwsPDxsC/urizs7SytLWys7jBxbu9wr+/xMa9trW3rq2vr62vrrbDyce3urq1","sKyop6WjoqKfo6Shn6Ggn6CcnZ6hoaKfpKeuqqqsp6y1sayurq2rq6qqqKioqKisrKysrLKysq+vr6+vr6+vr7a2tratra2tp6enp6enp6ampqampqampqys","qqqsrKSkpKSkpKSkpKSkoaGgoKCgoKCgoKDAwMDAwMDAwMDAwLq6u7u7u7u7u7u7u7S1tbe3uLixsbGxsbGxsbS0tLS0tLKysrKyt7e3t7KysrKwsLCwsLGx","tbW1v7+4uLi8vLbBwLu+v7+/vcDDxcbEwsPEwcPBw8XCwcLAwL63tLGyr7O3s7O4sLW2ucXFvLu+xcfAvsG6vbu2uLm5vsbCubu4sq+opaShoJ+epKWoqKCh","oaKioKCgoaOko6Ooraynq6ykp6u0trCxr66qqqioqKiorKysrKyysq+vr6+vr6+vr7a2tratra2traenp6enp6ampqampqampqysqqqsrKSkpKSkpKSkpKSk","oaGgoKCgoKCgoKCgwMDAwMDAwMDAwMDAurq7u7u7u7u7u7u0tLW1t7e4uLGxsbGxsbGxtLS0tLS0srKysre3t7e3srKysrCwsLCxsbG1tb+/v7i4tLy2u8HE","w8O/vL2/wsHExMbLxcG/xsPDwb69v7+/uLOxsbCxtrKzt7e0ubmzuLi4ur3FwMLDxMbLxsbCvru9vLe3tLSuqqSjoKSio6Kpr6yno6KlpaSio6Sooqalpqyx","rauqra2nqrG0s7OxrayoqKiorKysrKyysrKvr6+vr6+vr7a2tra2ra2traenp6enp6ampqampqampqysqqqsrKWkpKSkpKSkpKSkoaGgoKCgoKCgoKCgoMDA","wMDAwMDAwMDAwMC6uru7u7u7u7u7u7S0tbW3t7i4sbGxsbGxsbS0tLS0tLSysrKyt7e3t7KysrKysLCwsLGxtbW1v7+9uLSyt77Bv7+/v77AwcDFx8zIx8K/","wcXBv768u8C/u7GvrbCysLCvr7Cys7W0s7a7u769u73Aw8PGysjDv727ubWvsK6xta+npaKlp6ilqa+uqqOlpaeqpKKkpqmpqaass7Gtq6uvrrCwtrW0s6+t","rauoqKysrKyssrKvr6+vr6+vr6+2tra2ra2traenp6enp6empqampqampqysqqqsrKWkpKSkpKSkpKSkoaGgoKCgoKCgoKCgoKC+v8DAwMDAwMDAwMDAwLq6","u7u7u7u7u7u7tLS1tbe3uLixsbGxsbGxtLS0tLS0srKysrK3t7e3srKysriwsLCxsbG1tbW/vbOtt7q9vb/AwsLAvsHHyMvJwsG+u77Aw727vL29u7u0s66w","srCpq6yrr7GysK+4vLm4u7i9vL/Aw8fEv7y9ubW0r6uvsbexrqmlpaqmp6ivraempaitq6ijpqipq6ysqq+wrKmqrq+0sbG0t7eysa6tqaqsrKyssrKyr6+v","r6+vr6+2tra2ra2tra2np6enp6empqampqampqysqqqsrKWkpKSkpKSkpKSkoaGgoKCgoKCgoKCgoKmpvr6/wMDAwMDAwMDAwMDAurq7u7u7u7u7u7u0tLW1","t7e4uLGxsbGxsbG0tLS0tLSysrKyt7e3t7eysrKyuLCwsLGxtLW1srWysra6vL2/wMfHyMTAx8fGxb26ube5v8LAv728uri1tLKzsK+vrq2rqq2ysa+ws7W1","s7W4ubm8v8PAv728ubi4trGtr7K0s7Owqqqqqquurq+pp6usr6+tp6WlqKmur6+ztLKusLGxtK+wtLe2srOtrKutra6srLKyr6+vr6+vr6+2tra2tq2tra2n","p6enp6empqampqampqysqqqsrKWkpKSkpKSkpKSkoaGgoKCgoKCgoKCgoKmpqLq+vr/AwMDAwMDAwMDAwMC6uru7u7u7u7u7u7S0tbW3t7i4sbGxsbGxsbS0","tLS0tLKysrK3t7e3tLKysri4sLC4sbSvsLa3s7Gzu72+wcDGy9DKyMXCw765uLe6u7/AwMO+wb++u7axtrOvr66wrq6xtK+vrK+wrq6stbe2ur69vr+9u7e0","trazsrO1tLS2srKvr7CxsbCsqqqur6+vrq2qqaqqsbSytLe1tbS2tLGusba5vLewrq2tra6vsrOysq+vr66vr6+vtra2tq2tra2np6enp6empqampqampqys","qqqsrKWkpKSkpKSkpKSkoaGgoKCgoKCgoKCgoKmpqKi6ur6+v8DAwMDAwMDAwMDAwLq6u7u7u7u7u7u3tLS1tbe3uLixsbGxsbG4tLS0tLSysrKysre3t7e0","srKyuLiwuLSwsbO2tbSyt7q/wsPFydDRzcXCvsDAube6u7+9vsG/vr+/wb26tbS4tLOyr62vs7OxrKyssK+pqq2xtLW6vb3DxMK6t7S2tbW2s7W3uLOzsLOw","srSyra6trLGzsa2ura+vr7S5uba2tbW2uLWzsLO3uby5sa+ur66wr7K2tbKvr66vr6+vtra2tq2tra2tp6enp6enpqampqampqysqqqsrKWlpKSkpKSkpKSk","oaGgoKCgoKCgoKCgoKmpqKiitrq6vr6/wMDAwMDAwMDAwMDAurq7u7u7u7u7u7e0tLW1t7e4uLGxsbGxsbi0tLS0tLKysrK4t7e3tLSysrm4vLizsK6wsbKw","sLG4vsTJyszNzc3Hv7y8vr+9vL/AwsK+wr6/wMPAu7a4uru8uLexr7Kwq62trrOxsaysr661t7i9v8bEv7q4t7i5uLa1uLaysrCxsrazr7Cwra2ytLGwra2v","sLK0uLu6vrq6ubmztLS3tra5t7KwsK2usLOxsbGwsK6ur6+vtLa2tratra2tp6enp6enpqampqampqysqqqsrKWlpKSkpKSkpKSkoaGgoKCgoKCgoKCgoKmp","qKiiora2urq+vr+/wMDAwMDAwMDAwMC6uru7u7u7u7u7t7S0tbW3t7i4sbGxsbGxuLS0tLS0srKysri3t7e0tLK5u7azsLCwr7CzsrS1ucDExsjO0M3Kx8G/","uLq9vL7AvsHBwL66vsDCwr+9u7y+vLy3tbewraiprq6zta2vsrK2t7u/wsbIw7u3urm5uraztLOysK+tsLS1tbGvsK+wsbGxsK+wsK60tLi5v8W/wL66tLS2","u7i6uri6ubexsLGzr7GwsrKzsq+vtLa2tratra2tp6enp6enpqampqampqysqqqsrKWlpKSkpKSkpKSkoaGgoKCgoKCgoKCgoqmpqKiioqC2tra6ur6+v7/A","wMDAwMDAwMDAwLq6u7u7u7u7u7u3tLS1tbe3uLixsbGxsbi4tLS0tLOysrK4uLe3t7S5vbaytbOyrrCusbe2uLzCxMLIztHOyMnFwr+5u7u9v728vbq6uLy8","v8LDwr+8vry5ubq4t7Krq6+xtK2usbe5u7u/w8nJyL+5uLm6ubm5srGxs7OwsrGytbS0trO0tLOzsrCxr7GytbS0t77FwsK/uLm3uL2/wbu8u729ure5trKw","r7a1srWztLS2traxra2traenp6enq6ampqampqysqqqsrKWlpKSkpKSkpKSkoaGgoKCgoKCgoKCgoqmpqKiioqCgtra2trq6vr6/v8DAwMDAwMDAwMDAurq7","u7u7u7u7t7e0tLW1t7e4uLGxsbGxuLi0tLS0s7Kysri4t7e4vLy6r6+xtrGutLi+vry7u72+xMvRzMnGw7+/wLu2tr68u8LAu7e1trvBw8TDwb28u72+uru1","sK6ur7Gsq6+4vb29vsbLycPDvr6+vry+vbezs7KztbW0srK0s7m3t7e3s7S3tbOxr7S3urq+wMPEwLm5uLq/wcHBvry8u765ub6/vLa2tba3tbi2traxra2t","raenp6enq6ampqampqysqqqsrKWlpqSkpKSkpKSkoaGgoKCgoKCgoKCgoqmpqKiioqCgoLa2tra2urq+vr+/wMDAwMDAwMDAwMC6uru7u7u7u7u3t7S0tbW3","t7i4sbGxsbG4uLS0tLOzsrK3uLm5ury3sa2ut7e3tbe+vbu8uri3u8DGycjFxcG8vb64tLa9vby/wb25tLS6v8HExMXFwb+8vry5tLCvsLGwrayyuL6/wMDD","x8S9v8LCw8PBv7+9uLOvsbS2tbKzsrK1ubm5vLq6vbq2srGzuL3Cvr7CxL+9u7y7vb/BwsHAu7u7ubi+vsLFwbi0t7u6uLaxsa2traunp6enq6ampqampqys","qqqsrKWlpqSkpKSkpKSkoaGgoKCgoKCgoKCgoqmpqKiioqCgoKC2tra2tra6ur6+v7++wMDAwMDAwMDAwLq6u7u7u7u7u7e3tLS1tbe3uLixsbGxubi4tLS0","s7Oyt7i3uL23t7eztLi8ure4ub27u7i3ub7CwsLFw8TBvru8uba4uLm6u769uLa4wcC8vMbNxMa+vr69t7WwsK+zsrCyt7y8vcHAxsLBvsHGxsfJwsDDwLu0","tLS3trWztLWzsrS7u72+vby+u7W0t7rAwMLAwsO/vry+urm6wb29v7y5u7m5v7+/xcrHwbi3t7i3tK+traunp6enq6umpqampqysqqqsrKWlpqSkpKSkpKSk","oaGgoKCgoKCgoKCioqmpqKiioqCgoKCgtra2tra2trq6vr6/v77AwMDAwMDAwMDAurq7u7u7u7u7t7e0tLW1t7e4uLGxsbG5uLi0tLWzt7a2tbavt767tbW3","urq1tbe7vbu6ubzAxMLDxMO/v7u+uri3t7i3uLS4ube5u7i4urvGz8TFwsG7vLm0srGws7S2tr6+vrzCx8fCv76/xMbJzMbCwsS9vLq6ubq6tbeztra0uby8","v7u7u7e1t7e7vL69v8DBwLq7u7m7uru3s7W4uLq5u729vsPIysjEurOxtLSwraurp6enq6umpqampqysqqqsrKWlpqSkpKSkpKSkoaGgoKCgoKCgoKCioqmp","qKiioqCgoKCgoLa2tra2tra2urq+vr+/vsDAwMDAwMDAwMC6uru7u7u7u7a3t7S0tbW3t7i4sbGxubm4uLS1tbi3t7a4s7i1t7W0uLi6tLe4vMDBv769v8LD","wsPEwb+9v728uLe3trWytLW3ury0tbrAzMrEw8O/urq3trOwsLO2try/wsHAwsnEv725vMTGx8fFwMC+vL2+wsLBwcLBura3t7e5u7y6uLeztri7vL28u77A","v7y5t7i4ubu2sq2vs7e2t7u+vL7Ex8rKyMe8s6yytLCurqenq6uspqampqysqqqsrKWlpqakpKSkpKSkoaGgoKCgoKCgoKCioqmpqKiioqCgoKCgoKC2tra2","tra2tra6ur6+v7++wMDAwMDAwMDAwLq6u7u7u7u7tre3tLS1tbe3uLixsbG5ubi3uLm4uLi3uLW0srKwtLq5ubi5vMDDxcPCw7/BwsPAwcC+u7/Dure8t7Ww","sba0tbm9vrq/xsTFv76/vLq6ubWxrK2ytLS9wMLAxsnGwL+8u7/BxMPExcG8vbzAwby5ur+/v7/Evrm8vby3uri2tLe5t7q8vb6/vrm4uLa2uLm4tbOvsLW1","s7S5u7u8wcLFyMfGxsG3sLKysbGvq6uspqampqysqqqsrKWlpqakpKSkpKSkoaGgoKCgoKCgoKCioqmpqKiioqCgoKCgoKCgtra2tra2tra2trq6vr6/v76+","wMDAwMDAwMDAurq7u7u7u7u2t7e0tLW1t7e4uLGxuLm6vbq6ubazt7u6trS0srO3vbm5vMTExcbDx8PExMTGwL/Bvru6ubq5v7e4s7SzsrC2uLu6wcTCwsC/","vbq3ubq4s7Kvsba4vL6+wsnKw7+/wMDExL69vr2+wL3Cwry2uLy5vb3BxsfBvb26ury7urm6ubW1usPAv723uri2trq7uLa3s7a4trW0ubm2uLy8wMTIxcTD","w722t7e2tKysrKampqysqqqsrKWlpqakpKSkpKSkoaGgoKCgoKCgoJ+ioqmpqKiioqCgoKCgoKCgoLa2tra2tra2tra2urq+vr+/vr7AwMDAwMDAwMC6uru7","u7u7tra3t7S0tbW3t7i4sbi6vLq6u7q3tba3uLe2tra3u727u77AwcPCwcXEw8PHx8PBvsC8u7e5uru6vLq2tLKytLy/wb3Ewb29vb+8uLi6t7GzsLG3t7zA","wcfHwL++wcXDw8K/ury8v7/AxMrAtra5t7e9urvExr7Bv7/Bv7y5urS0srS8v729vby5uLa5uby7uLi2tbe2ubm5t7i8ur+9w8fGwcjMwbm9u7Sxsa2mpqys","qqqsrKWlpqarpKSkpKSkoaGgoKCgoKCgoJ+ioqmpqKiioqCgoKCgoKCgoKC2tra2tra2tra2tra6ur6+v7++vsDAwMDAwMDAwLq6u7u7u7u2tre3tLS1tbe3","uLm5vr29vL+7uru4uLe1uLe5trm9v7m9v76+vb7Ewb/BxsXCw8DFwb+8vLy8ur67tbOztLW7u7a4v8DDxL27vLu3trS0srGxuLq/wMXJw7+/wcLHwcC8u7y9","u8LCw8fOybe0uLa0ubi6wMe+wsDEw7y6ure2ube2u7y8v8G8urm3urq+vry6trCyt7q6vLa3vL69vbq8wcTEztDHvb22srGurKysqqqsrKWlpqarpKSkpKSk","oaGgoKCgoKCgoJ+ioqmpqKiioqCgoKCgoKCgoKCgubm2tra2tra2tra2trq6vr6/v76+vcDAwMDAwMDAurq7u7u7u7a2t7e0tLW1t7u6u8DEwL6+u7u7ubm3","tra3tre6vb+7uL29vrq8wcC/wcLHwb/BwsPDv8C7u7m9vbm2tbq7vMTDxMPIxbq5vb27uLe1srCxsLa7u73Ew8PExMfIw8G+ubu8ur7Fx8fFyM7Gt7a4t7q7","usHKwsDCwr69vLy6ury2tbm8vb6+uLa2trW7vb3AvLWysra9vr65uby/vb23ub7Bw8jK1MfBu7eysq+tqqqsrKWlpqarpKSkpKSkoaGgoKCgoKCgn5+ioqmp","qKiioqCgoKCgoKCgoKC0tLm5uba2tra2tra2tra2urq+vr+/vr69wMDAwMDAwMC6uru7u7u5tra3t7S0tbe6u73Bw8C9vbu4u7y4uLq5ube4u7y7ubvAvb++","vcC/vr7Cw8XCwL29vry9vbq3uLq6uLq8vL3ExcTGyszCwLm5ubm5ube0s7W2vLvBwbzByczLx8O+urq7u73CysjJx8bIysnAurm6v8THyMPBwcG4ubq/u7u6","t7a4u7u5uLe1tLe3ur7AwcG7uri3vMG9uru8vr68vL+8v7/Bxs/Mvb+9tbGxr66srKWlpqarq6SkpKSkoaGgoKCgoKCgn5+ioqmpqKiioqCgoKCgoKCgoKC0","tLS5ubm5tra2tra2tra2tra6ur6+v7++vr3AwMDAwMDAwLq6u7u7u7m2tre3tLe4ury+v8DAvry6uLq7u7e4vbq4ur27ubm9wcTCv769vby9vLrAwb29vLy/","vLu7ubq9v76/v8HGyMXFyMjEwby5vLq5urq8vLm4t7u+xL6/xc3Py8TAvL28u7m7v8nJysbIyMfExcHCw8XHxcfGwb+8urq7u7i7uLq4t7W4u7m5t7e2s7q/","yb2/wcHCvLi5vba4vL2+vru9vb27vMPMz8m7ubmztLOuqqWlpqarq6SkpKSkoaGgoKCgoKCgn5+ioqmpqKiioqCgoKCgoKCgoKC0tLS0ubm5ubm5tra2tra2","tra2trq6vr6/v76+vb3AwMDAwMDAurq7u7u5uba2t7i9vbu5urm7vr68vLy6u7m4ub68ubi5uby/wsDCwb+4vLq6ury6vr6/wcLDw769vbu8v8PAv8HCxcjJ","0crPwb3Bvry4u7u+vr29u7u7wsHCxcnOzcrHxcG+xcTCxMPBxsXDycrGwcDAwcTHx8nFw8G/vLq6vLi3tri6ure4t7i7vbm3trS5ub3Lvb3Dxb+4vbq9v7q7","u7y6uLu8vL3CxczQyri1uLe0saynpqarq6qkpKSkoaGgoKCgoKCfn5+ioqmpqKiioqCgoKCgoKCgoLS0tLS0tLm5ubm5ubm2tra2tra2tra2urq+vr+/vr69","vcDAwMDAwMC6uru7u7m5trm5vr+7u7m4vb27vby7u7u4tbe6vLq7u7m9wcPDwcG6ubm5u7zAvcDAwsTHxsLBu7y6vMDCw8PCx8fJyL/EzMO/v8G7u768v8TA","wsK9xMXCyMzMzs3My8fCwsS/vsbMy8PDyMzKx8HCwLu9xMXIxL++wL6/vLy7tre4vL25t7i5t7u4trq6ubvDxsDAxMbFvr62ur/Gu7y4trm6u7m8vcDIy8/H","vba2trStq6yrq6qkpKSkoaGgoKCgoKCfn5+ioqmpqKiioqCgoKCgoKCgoLS0tLS0tLS5ubm5ubm5uba2tra2tra2tra6ur6+v7++vr29vsDAwMDAwLq6u7vB","uby8u8DAwLu7vL28ub68u7u+ubS2vLq8vbq6vr7Cv7+/vLi2trq6ubu+wMLGy8vJxr+8u77AwMPCxsjLx8bOzsfCvr+/vL7BwMLHxsXFxsfEx87R0M3PzsnJ","xcbFv72/ytLPxcbMysXDw7+9vMHHysa/vcHCwcLAvbm4ubi5ubW4t7W4t7i4u8C9vMLBwcLCxsW/wba6v8O8ube4t7m6ury8xMfNyMC2s7Kyr62trKqqpKSk","oaGgoKCgoJ+fn5+ioqmpqKiioqCgoKCgoKCgoLS0tLS0tLS0ubm5ubm5ubm5uba2tra2tra2trq6vr6/v76+vb2+wMDAwMDAurq7wcDAvcDBwr66ub66vby8","vby7vLq3uLy8vMC+vb68vby+vb66s7W7vbm6v8DEx8zOysfEv8HBwsXFyMjJycjFyMvJwsK+wMDDw8fFysfJyc3JytLS0NPW0c7MysfGxr++vMPJ0cnGy8nC","xMLCv7vBxcjGw8DCxcjFwsG9urm0uLm1tra2t7e5ur/FxMDCw8O/wMHDv73BusDEvL28vb26u76/vr3ExsnBta+xs7Oxq66sraSkoaGgoKCgoJ+fn5+ioqmp","qKiioqCgoKCgoKCgtLS0tLS0tLS0tKu5ubm5ubm5ubm5tra2tra2tra2urq+vr+/vr69vb6+wMDAwMC6v8PDwb/ExMS/urzAvLy/vr6+vr6+vLy/vLq7wb6+","u7q7ubi4ubW2u7u8vMDFxsXLycfCxMPHxsbGxMjKycrFxsjLy8rIxsfGxMjLzcnJx83Mz9PX0tHX2tXLzMnDyMXEwMDAxMzMyMjIwsDGwsHCwsXHyMLBwsjG","x8XCv7+6uLi4t7i5tbK4uLu8v8TBwcLDwsC/wsC7u73Cv77DwsG9u7y9vbu8vsHEwrm0rrC0sq2urKuooaGgoKCgop+fn5+ioqmpqKiioqCgoKCgoKCgtLS0","tLS0tLS0tLKrq6u5ubm5ubm5ubm2tra2tra2tra6ur6+v7++vr29vr7BwMDAxcLCxcK+wcTGwru7ubm7vb+9vr+/vb3AwMC8vcC/vr69urazsra4ub65vb7D","xcXCysfCwsTGy83NycXExcjJyMrIzc3PztHOzcfGx8nHxsfKzNTX087S1dfPy83IwsTIwsHCwMTGy8jGxcLDw8TBxcnJysjGx8jGx8bFxMbEvLe4trq7uri4","uby/wL/DxsTGyMPBu72/wMHBw8PDvcTBvr6+vL28u769wce/uLKxsbCvsKyrqaagoKCiop+fn5+ioqmpqKiioqCgoKCgoKCgtLS0tLS0tLS0srKyq6urq7m5","ubm5ubm5ubm2tra2tra2trq6vr6/v76+vb2+vsHBxsbDw8LCv76/xMW/uLm7u7u7vb67u7y7v8LCv7+8vbi6u7u4tbO0ubu7vby/xsPEzMjLxcTExcfOzszJ","x8fFxcrLyNDOz8/M0NfX19XOzMXEyM/Ry83My9fd0cbHwcHDxsbDxcTDw8fGwsPBwMLFwcXMz87JytDQx8PEwsbIyMC6vL7Avr68v8DBwcPCw8bFxsbEwLq3","u73DwMbFxsLBwby6ubi+vby/u8HGw7y1srOzsq6sqqimo6Oiop+fn5+ioqmpqKiioqCgoKCgoKC0tLS0tLS0tLS0srKysqurq6urq7m5ubm5ubm5uba2tra2","tra2urq+vr+/vr69vb6+wcXHxcTDvsG+u8DFwr69vb25t7m6u7q3ucHBwL+/u7u4ur25tre2uLi5t7i8wcHFyb7FzMzLyMXGx8jIy8vLxsfIy87Q09LX3ujm","4NrW1Nfd0MzJxsTHy9DX3dDGx8C/wsLCxMXHw8THw77Av727vcDJzM3Pz87Ky8fDwcLEx8bAvcHDxMHAvcC/wsHDwMbJycXCvrq4tbi4trzDxcfJxsW/t7W6","vL2+vbq7vcG8tLG0trSvq6qup6Oiop+fn5+ioqmpqKiioqCgoKCgoKC0tLS0tLS0tLSysrKysrKxq6urq6urubm5ubm5ubm5tra2tra2tra6ur6+v7++vr29","vsLGxcbEw8C+wLy/wsTBv766ubi3ubu5u729vr2+vru5ur28ubm3uLS2uLm6vb/Bw8bMxcjKycvHxsXDwsbEx8jIzc7Q09je6uTa0cnJyMTI1+jcxcDGzs/L","ytXXycfDvsPBv8HDx8rKysS/v8G8u7rBv8XOyczPycHEycDBwcPDwr7AwcTCwb+/wL+9wcTHysjHv7q6uri6vLzAvsPGyMjIxL24t7u9v767tba4uLSwsLa0","r6utraumo5+fn5+ioqmpqKiioqCgoKCgoKC0tLS0tLS0tLSysrKysrKxsbGrq6urq6urubm5ubm5ubm5tra2tra2trq6vr6/v76+vcHExsbGxcLCwcHCwsPB","wb+/vbu5uba5vcDAvbq6u7u3uLm5ur27ube3uLe6vL7DwcDFyMvIx8rMy8vKysTHx8PGxcnS1t3i5NfPzMjFx8fDxM7X5trNwsLFxMnP1NbSx8PDwcHDyc/U","0s3LxcXFv73Av7y/ysfGy8zKxsXFwb3BwL29vL6/wMPDwsG/v7/DxcjFw769wL+6uri5wMfBwMLFx8bGv7m4vsK/vLS1srOxrq+0rK2rrK2uqaain5+ioqmp","qKiioqCgoKCgoLK0tLS0tLS0tLKysrKysrKxsbGxsbGrq6urq6u5ubm5ubm5ubm2tra2tra2urq+vr+/vsDBxMXHycfBvb7DxMXBv8PCvru8uri2uL/Fvrm5","uLm3ubi3uby6vr66ubm4ur/Aw8bCxMbJyMfLzMzGyMzNzM3Kx8jKy9Tj5dXKyMbCxMXAw8fJzt7n0MTBxcPKzM/V2dfWz8nJ0Njc29PNy87Kx8TBwsbHx8nK","xcbKyMnHxcK/wb+9vby9vr/BxMXIxMLExsrKxsTDwcLBvbOytrzBxsTAw8PExsS/vL/Cvby4trSzsLGtrrGyrq2tr6utq6OioqmpqKiioqCgoKCgoLK0tLS0","tLS0tLKysrKysrGxsbGxsbGxsaurq6urq6u5ubm5ubm5ubu2tra2tra6ur6+v8C+wsLCw8fGvry8w8XGxMLDwry6urm6uLu+v7+9ubm3t7q6ube5vL6+v7+5","uLm+v8HGyMrLysrHyczKycvQ0tHPzMrMzM/b5tTIxcTBv8HBvbzFzM3V6dzJxcXJy8vIy9DS19fX1NTY2dDKxsXKzsrKx8fLzczPzcXGyMjJx8TEwsHCwL+8","wMDCw8PHyMbDx8jKycTFx8PAv762rrS6v8LHxcjIw8O/v72+vb2+vLe4tbKwrayvsq+trK6vrq2qqqmpqKiioqCgoKCgsrK0tLS0tLS0srKysrKysrGxsbGx","sbGxsbGxsaurq6urq7m5ubm5ubm5u7a2tra2trq6vr/Bw8HCv7++wb66vb/Fx8bHxcO9u7q5urq8vLu8urq4ure7u7u6ub6+vsHCv729v77Bys7R0czLzs3L","ysnJz9DQ0MzLy8zU3uHNv72+vsDGxbu5wsrL0uHdx8HCxsbDwsTHy87Oy83Rzs/LycPDxszLzcvIzNDa1s/KxsfFxcDCw8TEw8PCwcDEw8XExcXHx8rMy8jG","xcbBwMHAwLWxtLq+xM7IxsTCwb27uri1uri2tbWzsKuprq6srK2usq+pq6emqKiioqCgoKCgsrK0tLS0tLS0srKysrKysbGxsbGxsayssbGxsbGxq6urq6ur","q7m5ubm5ubm7u7a2tra2ur+/wsTCw76+vsHAvsC/w8jMzcjHwru7uru8v768vLq7uri3t7u6vLq8wcHDwMC/wsPCyMnHyc/Nzs/RzcrLy9HQ0dTRz8zL0ePd","xL+7u7zDzMzAuL/Izc/e2cS9wcXFwb/BwsXDw8LIy8nNyMXBwMbKzMvJy9LV293X0c3IwsK+wcLFxMTIx7/BxMbJyMTFx8/LzM7MycLEwcPEw8DDtLS5v8TN","yMXBwsDAvLm3srO2traytLSvrbKyrqyvr7CvqKSjpqeioqCgoKCqsrK0tLS0tLSysrKysrKysbGxsbGxs7OsrKyxsbGxsbGxq6urq6urubm5ubm5ubu7uLa2","try/v8HEx8e+vb/BxMO+wMHEyMjJxcTBwL+/wMPDwcC8uLm5uLm5vb27vr6/wcLCxcnIx8jHx8jO0tDR0c/PzM3Q0tDV1tPPy9Lk3sW8vLm8wMbEv7u/xs3T","39TDvcHDxcTCwb67vru7wcbExMjBwL/HysbHxMfLz9HU1dTWz8bDwb3AwsXGyca/wMLExMrJxsnMzM/QycXExMLFwsPCxMK+vMHIzcXEw8PAwL68ura1tbOy","sLKwsbGzs6+usrOxraempqippKCgoKqqsrK0tLS0tLSysrKysrKxsbGxsbGxs7OzrKysrKyxsbGxsbGrq6urq6urubm5ubm5u7u4uLu9vr/BwsDGw7+/wsK/","vsC+wsPAw8bEwsXDwcLDxcXBwL+9vLu7ur6+vr+/v73BxMbKzMfIycXGyNLS0NLV1M/NzdDS2drZ1NTV5ObJvLWxuby/v72+v8bO297MwsHAwMHDxcK5tbq7","uru9v73AxsXCyMbDvsHEys3Ny8zS09XRx8O+wsXHx8jDw8HDw8LJysrMys3OysjGxMbFxcXExMLBwMPIyMXBwsDCwMC8ura5uruztK+xsbCztLKws7W3s7Cr","qamtrKalpaqqsrK0tLS0tLKysrKysrKxsbGxsbGzs7Ozs6ysrKysrLGxsbGxsbGrq6urq6u5ubm5ubm7u7i7vr68vbzBwMPEwb+8uru9vb29vcLCxMXGwr/A","ycbJxcPCv8C/wsLFxMbGwsO/wsPIzczEx8rHycnP09XX2NbY3dnX1Njd2djW2N7s2MC1r7W2ub3BwcHK2OTaycK9vcDFxMTFubS4u7u5ubm3uby8vsTDw7+9","wMPKysjMzc3V1dLKxMTDycjGw8XGx8bFx8vMy8rNzsnJxcjGx8LBwcPCwcTBw8TBwsHDw726urWzs7i9vbawsbGxsbGxsbOzs7KvrKinq62qqqqqsrK0tLS0","tLKysrKysrGxsbGxsbGzs7Ozs7OorKysrKysrLGxsbGxsaurq6urq6u5ubm5ubu7vcC+urq7vMDCxcS/u7e4u7u5ubq+wsLDw8LAwMXJxsTDwb2/wcjGxcLG","ysjHxcHBxdDOyMrKzcvMz9jY2d/h1dfb2+Lb3trb29bX6PLVxbu6vL/BxsjM19zW1MzFw8XFxsbBvri0t7zCubSztLe6ur/BwsTIxL+9w8nKycrKztHV0crH","xsvPzMrHyMrKzM7MysrLzMnJx8XFxcW7vL3BwsbHxMTBwsHCwsO7sbS2s7G1u765tLCvsLCwrq2wtLKxsK6qqKyurq2ssrK0tLS0tbKysrKysrGxsbGxsbOz","s7Ozs7O5qKiorKysrKyssbGxsbGxsaurq6urq625ubm8vb28uLe4u8PAw8TBwr25ub27u7u3ur/BvMDBv7/AxcfFwb2+wcTFxcLExMXHyMvFwsTLzs/O09LQ","0tTd3d/k1NHR2dzg4NbW1drY09rs897JwsbLztHX3NvQzMbMyMfHyMrJwbq2srjAwL22uLa7xMfFxcbHv73CvMLHx8bGxMrP3+HPycXJzc3NysrMyM3OycTJ","y8fIx8bEwcPBvrzAw8XHyMbGxcXBwcLFv7WwsrKwsbW4t7WwrbKwtK+vsK+wsrOyrKuusbOtrrK0tLS1tbKysrKysbGxsbGxsbOzs7Ozs7m5uaioqKisrKys","rKyssbGxsbGxq6urq6urra2zuby7vLi2tbvBw8HCwsDCv72/u7y9vbm8u7e+wL+8vcDEw7+9vb7CycnCxMXExsnNy8bIy8vOztHU1NbX3N/i2MzP1dnb3eHT","1NfX2dfU2Ofs4d/f4t/Z0dDQysTFzcXHy83Oz8a8tba4vMC/vMDDvL/Fy8zExcC/wsHAxMbHw8LJztDZ4MrHxsjIxcfExcfJyMXBwsjGxcXGwr7Bv8LBxMbJ","x8zNx8rGwsPAwcO3s7KzsbGysrS1ta2vr66ssLCwsLOytLGusLKxsLKzsrK1tbKysrKysbGxsbGxs7Ozs7Ozs7m5ubmoqKioqKisrKysrKyxsbGxsbGxq6ur","q6uts7e7vb65tbW6wsTBwL7CwsTCwLu7u726u7i4vL28u73AwMC9wL6+wcDK0MnLy83N0c/Jys3KzM7T1NfX3uTi5NTOz9Xb4eLb1NXW2NrY1dXZ1tbd2NvZ","0snK287DxMnOxsvS0dHMw7u5vb29vbu8vrq/wsrLxcK9vsLDwr/GxcTFydPF0d/Rx8bCwsHBw8LDx8XCwb3FxsPEwcK9v8DFxcjGycjNzc7MycPBwLzAvLO0","sbGxrrCytrewrK+uqqyzsLGztLGvra6xr66xs7W1tbKysrKxsbGxsbGxs7Ozs7Ozubm5ubm5qKioqKioqKysrKysrKyxsbGxsbGuq6ursLS2tLi6ubi2ub/B","v7/BwsTFwb6+v768uLa1t7m6ubu6u76/w8TAwL3FxcnMys/Q09jRzc7U1dHQ1Nra4eTm4ebjz8vT2uju29TW2NvZ2t7d1tPTz8vP0M3MzM3LycnMy87Hy8/O","zcrJx8XCwL69vbezusHEycvAwb/CwcG+wsTEys3MzNLT0MnGxsPAwcHBwMLBwMC6v7/Avb7Av8LAw8bFyc/JysrOy8rEwsC7u7+4tLCxsK+urrKzrqeqq6us","r7CwsrOxrq+wr7CrsrS0trKysrGxsbGxsbGzs7Ozs7Ozubm5ubm5uaioqKioqKioqKysrKysrLGxsbGxsa6urrW2s7S3ubq3uLe6vcDAwsfIxcC8urq9vLm0","tbm4tba6u7zAwsfDwsTHxMTKyczN09fZ1dHT1tvZ2uPj4+Hl5eLn6dvR2ODl5eTZ2dra2Nzm4NvY4dDKyMnR1dfN0cXJyMjIy8nIycrJys3Ny8PBwMnHsrfA","wsjHw8C/wcHCwcLDx8nQ0szN0NLOycfIxcLBwsXBwb++vLq8vbi6vb7BvcPHyMXM0cjO0snHxMTBvLzAvrWvrrSyr62vsK6rpqanq6+vsrO0sK6urq6vrK2x","tbW1tbGxsbGxsbGzs7Ozs7O5ubm5ubm5ubmuqKioqKioqKiorKysrKysrLGxsbGxrrG0srW5ury6t7u9wMDAwcbJycTCv7u8vr66tbe6uLSzurzDwcXBvb3B","xs3My8jI0NTY3dvW2NnX1dri4+Lg4OTj4tnW19XX3eTn2dHV19fb3tzg4OTX0MrJxszPxsjMxsPHzcbNycPDxMjPzs3IwMDEyczDxszGw8jGwsHDxcLCxcnL","z9PSz8/Pz8nJxsbExMXFwb7AvsC9u7m1uL28vb3BxMbFyc/Q0czJxcTDw8LCw8O8sq+ysKuqq6yrsKqqqKuusLG0sLCtqautsa+utLS0s7GxsbGxsbSzs7Oz","s7O5ubm5ubm5ubm3rq6uqKioqKioqKiorKysrKyssLGxsbG1tbO1ury8u7e5ucLEwsHExMbHwcTCv8G+vLi5vr66ubrAvsXFvLq9w8bFxMTFx8vS2eHh3dva","1tPY3t3c3N7f3+TTzcvO0trf39bU1trb2dHW2urk39nSycjKz8nIz7/Cyc3KysrIurfBys7OycPCxcjNyMrLw8TGxsO/wcXExMPGytDP0c7NztHLxMPGxsrH","xcC6uLnBwL26u7m8v8DCwcTIysnQz83LyMTCwMbLysXDwbyzsLCqqayqrLOvrKussLK4tLCuqaerr7Gws7a2s7S0sbGxtLSzs7Ozs7m5ubm5ubm5ube3t66u","rq6uqKioqKioqKisrKysrKywsLO1t7aztLm6ubu4ur2/v77Cw8HCwsHEw8LEw8DAwMTDwb++xcPHvre6v7/BwsLFxMXJ0dfd2drn29TQ1NfZ2t7b2t7j2szL","z9TY1tLT0tjg3NHNztbo4eLm5dDN1dfc287QycvKy8rLyb+3usPLysrGxMbLy8zJx8XExMPAvb6+wMHCxcnLys3RzM7MyMO/w8PIxsbDwLi3wMK9vLu7wcLE","xcXGxsnLzs3Gx8bDv8DFxcXKxsHCu7OvrKuvrrOzs7KsrbGzubaxsa6qr6+ysbS3t7aztLS0tLSzs7Ozs7m5ubm5ubm5t7e3t7eurq6urq6uqKioqKioqKis","rKysrLCytbmztbC2tre+wL65urm5v8S9vr69vsHAxsXDwMDBwsTBv7/Dwbqxtbm6vMLDx8jHytDW2MvT59vZ09PX2drd39ra39/Y1dvd0c/PzdLZ29jTzMvY","3eDo593Nzs/U1t7i1sfIzMvOzcvAu7S5wMfJyMbHysvJyMnJx8bFwby5urq3wMfKysbHzs3MysTBv73CxsXFxce+usDCwby7vsfMy8XDxMbHy87RyMHFxcDC","xr++xsrFwb29trSzube3tbSyrq6vsrOztbKxsrGwsbK1ubi1trO2tLSzs7Ozurm5ubm5ubm3t7e3t7e3rq6urq6urq6uqKioqKioqKysrKyxt7C1tLSzs7S3","v8C+ubmzuL69u7zBu7q8vsfHwru9v8HDw8C5vsO6r7G4ur3DxsnMyMnO1NXR3tvb2dfU1dTR2dna1tvY1dbX0s/Ly8rR2dXT0MzH29jVz9bX1M3Sz9HY19fW","xsvOz9DNw7u4vMLCx8bGxcjOy8bGy8nIycS+ubi4uL7Gyca/w8jNycnFxMLAwcXExcbHw8HAxMLBwcHIy8vJzMvJzM7Sz8zLxsbEwsnKu8LMzMG9vbu5urm3","ubazrq6wsq6usK6zs7O0s7Wzt7u8u7q1tbezs7O6urm5ubm5ube3t7e3t7e3t7Kurq6urq6urq6uqKioqKiorKyxsba8trO4uLi3vMHBwL6+tbe3uri8wcC6","vMHMysO+vr7BxMO/t7y/vLGyt7q9x8zK0M7Pz9HU1dzg3tzc2tfTzNDW2tfW1NTR0M/Py8bN1NfUzM/Ky9nQxMfM0NDW3Nzc09DS39DJztXT0Me8ubrAw8LH","x8HHy8nExcjHysnGwry5uLy+w8fEvsDIzc3IxsbFxMLAxMTEx8bFxMfIy8bDysvMz9DQz9DQz8rR087KycrIy8e/x8zCvbu5ubu+vLa2sbGxsbGxra6vsrO0","tri1t7q+wr+6uLq7uLi6urm5ubm5t7e3t7e3t7e3t7iysrKurq6urq6urq6uqKioqKissLS6u7i2tba4vL/Dvr69vbm1tba3vcDFxcHI0MzDwL++vsLNwb22","vr+8t7u9v8PLztbX1dLSzM7T3+Hi4+Lc1tXU0tfa1tfV0MrMzMfHztDQzcrOy9bTxL6/xcvIzNLX3NnT1N3dzdDV19TNxcG5vL6/wMHBwcHDxsXJycrIxsS9","uru9v7/DxMLBxc7OysbIwsXCwsbExsfIx8vNzszIxcrKzdHT1tbU1NjKytTXzczN0M/LysrHxb68vL28vb68trKvr7KztLSztLO2tLW1tLe5v8S/uri4uLq6","urm5ubm3t7e3t7e3t7e3uLi4srKysrKurq6urq6urq6uqKiorbS0ubi5tLa5vby+ubi4urq7u7azucG/xsbJycrJwb25ur7Curu+s7S/wcLFw8LEzNPV1tfU","0cjEzNfe3uHi3tjX0tDW2tvX09XMyMnLy8rIxsvIy9HVyru4usHGxsTKztjZ2tzf3tjU0tfZ1dDKwL69u7y8vru8v8DBxsjJysbHv72+wcC+u8DFxMnNzsvN","ycXFw8THycnMzszN0NHSzcvOz9DQ1Nne2tbT09fb2NHIzdPV0NHJxcTBvL6/vr2+vLi1tLOytLe5t7e5trKxtLe2u73Dwru8ubu+vrm5ube3t7e3t7e3t7e4","uLi4uLi4srKysrKurq6urq6urq6uqrC4tra1tre6vLy8tbC1trm5vL64tbbDwMHEysnGx7+6u7y+vLW2t7G0t7zExsXIysvQ0tXV1NTMx8jN1d3f4d/f29fU","09fY1dXa1MjHzs7Mw8XJycfT08W3uLzBxMDEyMvU2N3g3tnb29PU1NbW0cvDvL65u7e7vb68vcLExsnGycLExsbFv8DDx8jJzc7Ly8rJyMjJycjI0M/Izc/N","0tnay87Y0tff5N/a1dHS1dLNycjN0NfZ08nGwsDAw767u7y6ure4tbS4u7i6ura1tbi2uLu/w8G9u7m4vMC+vre3t7e3t7e3t7i4uLi4ubm4uLi4srKysrKu","rq6urq6urq+yube6uLq7vcC+tbGssra0tbi5urq3wMK/wsjBxMa+ur/Cw8q+uLOysrO4vMXNztHR0c3NzdHU1c7Lzc/Z3uLg3dzd2NXR0NHS19DGw8jPysTC","ycTF0s++trm/xMLCw8bHy9PX3uPa2d/SztPZ1NPOx8C+vbu3uLm+wL6/w8bGxszLycnNyMjHxsrJytDPzMrJy8jHx8jFytDIyMzR0dbW28/NzdPW3+bh3dvY","0tHOysnJyM3U2trWzMXBxMXAurq7u7y9ube4urq4u7y5ube6ubm4vsHAu7y8uLa5ure3t7e3t7e3uLi4uLi5ubm5t7i4uLi4srKysrKurq6urrGzs7O0t7i5","u8HFwLavrrGzsbOztbS4u7/EwcPDvb/Dv73AxsXGwLu4tre2vsjJy83P19fQyMnLztDP0MzO0tre497b3NrU0M7N0NfUyMO+xcnJw8TIxs3KubCwvMDAvcDC","xcrP1dji2Nbb1dPR09jU0su/vsK7tri5vr7BvsTIycbL0NLP0tTPy8rNzsvP0M/MzMzNycnJyMzLxsbHy87U19fV0tbg2+Hg29nd2dXU0svJxcrR09bV2tjS","yMLCv769v8G8u7u5ur69ubq7vLm5vbu7vLzAvru6u7u4tre1tbe3t7e4uLi4uLm5ubm5t7e3t7i4uLi4srKysrKurq62t7W0trq7uLvDxsW3rayysK+1tLW2","vLy+wsPCwr/Awb/CxMbHv7q8urq7vcLExs3Ly8jN2tDJyMbKzM3Oy8nP297b29vY1tXNy9DV1c/IwL3AwcDCx8vNy7WsrrS4t7e4u8DGzM/d4NfV1d7T09LV","1NTOwL3Fv7i2usDDw8LJzcnGyNPS0dTX2NXQztPRzc7Q0tPX19TR0MvNzsPCxcrJ09nd3uji6PHx7uPb3d3ZztLQzs3Lzc/T1tPW2dLIw8LBwsfEv728uLm7","urq3ubq8u7q3tre9w8C+uby7u7y4t7e3t7i4uLi4ubm5ubm3t7e3t7e3t7i4uLi4srKysrKssru5trq+vbm6wMO9urGvsLKxs7a6u72+wsbFwcTGxsPAxMrM","w7q2t7q5vcC+wMfJycLByNXc0c3KyM7O0NDNz9bW2dzb3NnW0M3M0NXX1MrAvsLBv8LGydDHtbGwsLG3s7nByMvT39rZ1dPa1NDR0dDV0srDxsC9u8DExsbG","ysjKzdPY0c7O09ve1NTV0M/Q1dTS1trd1dra1tTExMbJzdTZ4ubj5On3+Pr67+HZ2tXT1NPOyMnN1NXO0tTW0cjBxcbJxcXBv7+6u7q7t7S1urm3uLm3uby/","vbu7vsDAura2tri4uLi5ubm5ube3t7e3tLS3t7e3t7i4uLi4srKysLO9u7m4ub27ur67uLSwrq6wtbS2u765u8PHxsHFzMnDw8TJyMK6t7i4u7+6uLvAxcG7","vsjS4tjRzMzP1Nbb2NjW1tvc4N7a08/MyczS19rXzMrLycPFxcXK1cq2sLW3urq/w8rO1dTT1dLNztXPzc/M0dLQzsnFxcLBxcrLysfJztXb3NbNzNLY3NnV","1NTS1tLPz9PK09zY3eDdzcbLztLU3eXk29/r9Pn6+vr24dbY1tfV0cnLzdTV0dDU1dPPyMHFx8XFwsPAvry8urW1t7i4tLe7uLq7uLu5vL/Av726uri4uLm5","ubm5t7e3t7e0tLS0tLS3t7e3t7i4uLi4ubS1ubi7ub28wr++trGwrKuprrW2tLW4urrCwsG/xcrJxMC+wL+9ure4u728tbe4u7u6ur/AztjU0dLQ0dfc4N3Y","2dnY297d2dTOyMjK0Nfa2dTV1tLNzMnFxszPxby6v8G/w8vR0NDO0NHOzcnNzsvIxsnO0tHQ08rIzsvM0M3NyM/X2tzd1dHU19XV1tTT2NbLzMzN0tPa2tvd","4+DS0NfR09jh4dzg6Ovx9vnx7u/b0dnd3M/P0MzU1dHQ0dLQzs7GwMTHysfHxMO9vraxs7K1t7y7vLy2s7e5ubi8vLu6u768vLm5ubm3t7e3t7S0tLS5tLS0","tLS3t7e3t7i4uLu6t7i7vr/Cv7/AvLKurqmqrK+xs7CztLq6uru7wsbFwb69u7q7uLe1t7q/uLS0ubi1tbi9xs3RzNbU1tTY3uHc1tra2dja1NHT0cvIyc7R","0NHNzNHS0s/IxMTGxsvQzc3Ky9DR0NDT0dDPz8zJy8vGxcHDyM3P0MvIzM7T1NPV0s3O1NXV2NzW1dLS0dHQ0NbTy8rKzNDV09jZ2N/m4Nna0M/U493g4uPi","6/Hw7Onv6NPU2dfT3N7a1NPR0NHQztDVy8THzM7OzMvFwb20sbCusbW2ucG9ubK2urm5ubu6ur2+wbm5ube3t7e3tLS0tLSzubm5tLS0tLS3t7e3t7m/v7y5","vcDDw8DAv7exsbOsqq6tr66utLi8u7mzuMLIwbm5u7SztLW3tbi8uLS1uLq5tbO3wMXO1tHEzd3b2N7b2tfY2djX1NXS19TPysnFxsnMysjJzdHKwcDDxcbF","y83R0dLR0M7Q0tXU1NXT0c3Oy8XCwcbGyMzMw8fN0tPS1NLS1NTS1dXZ19HT0tDPzNDR0c3MzdLS0s/W2dre5uro6trQ1+Xh4N7a4uvq4+Hl5eXfztjb0NTY","29/f1c/KzM3L09PHyc3Nzc/OycG9u7OwsK+xubK/v724uLy4uLe4urq6u7+6ure3t7e0tLS0tLOzs7m5ubm5tLS0tLS3t7e9w8TAv8HCwsTExL+6trGysa+u","sLGvr7S7vcC+urjAxsG9urm1rrKytra7v7m1t7i3tbKttMHFy9PLwcje3Nza29za2t7b29fX1NTRzsjFwcDJysrGyMzQysLGw8TIx8fJzM7Pz8/S0tDV19vW","1NXS08/Nx8LDwcPQyMfL0c3Rz8/O09fX1tjW2dXS0NLS0M3P08zKycvQ09PS0NHb5fH5+Pr05ODj2t7c2eDk3NfY3eDm5drX3tzV3Njb2t7Sz8zMzNPUz8nK","zc3LzMfCwL+3trW0tbKzvL7Avbq9u727ury9vb29vLe3t7S0tLS0s7Ozs7O5ubm5ubm5tLS0tLS4wMbEwsHFw8DDxsTAubavsLKvrbG1s7Cytri6vr28vcG/","urm3tLGztLW4vsS9uL27tLGxsbfAx8rM09LT2dzb2t/j393e3eDh4NrX1tHKw7zCyMnKx8rNz8nFxsTHx8PEys7NzM7T1dfY19re1M7O1NjX0srHxcHAx73H","y8jLz87OzdHS1dfZ2NXS0dPU0c7LzNHKxcjGy9HT09Hd5evu8/Lz8/b28uDS0NbX3NfT1d7g4efg1uHT0tPT2NPb2c/LysvV2dfKxsXJy8zIxMHCvby4ubO3","uL6/vru9vby9vLy9v769vrq5ubS0tLSzs7Ozs7Ozubm5ubm5ubm5tLS0vMTHxsXGycvGxsjGvbaxsrSuqayzubW0sbG0tLu7vLy8uraxrK60uLi3uL7CvrzD","wLe1tbq9wMbJydPT0NTb2tzh4t7b2NXc4OXf3drTy8a/w8TIzMXK0NDFxMjKy8rDxMjPzcbHy9HS1dXc39bMy8/V1tbWzMLAvsTLx8fEy8rGyMvLzs/SydLZ","zM/M0NDMy8rRzMvKy8/M0Nbh6uHb3efm7evr9vr32cvLz9PP0NPM1Nvh4tXcz9DP0NPP0NbSy8jJ0tTc0MjHyc3MyMjHxsTDv7m3t7i7wb+9vL3AwsG8vLy9","ur28urS0tLOzs7Ozs7Ozs76+vrm5ubm5ubm5uL7Bw8THyMrLysbIx8G2sbKzrqistLq5uLawtLO2vLy7ubW0rqqsrrW7v76+yMnIysm9t7jBxcbIys3W1NLT","2t3c2trc2tnT2ODj4N3b1tLKxMK/w8rLztPOx8zNzs7JxsjFxMLKxcbJzc7O193WzcrN09TX2tHGw7/Awb27vr6/vb7EwcHGwbzGz8vGycrLysnJz9XRz9LU","1Nfi7+vb1Nbb3eXn4+jw+uzbzs3RzMrRz8zW2+HR3dPNzs3S0c/U18rJxs7T29bKyc3KzMrHzMvNycO8uLu8uL2+vb++w8PBu729wcHAwr+4uLOzs7Ozs7Oz","t7e8vr6+vr65ubm5ub3BvsTCx8XKzcvBxcS+uLCvsq2qrrW4traysrG1u8G9trS1r6+sra+xtr2+wMnS1tLOxb68xc3JyMvQ0c/O09fU1NTW2tna2tnZ29/g","3NXS0snFwcHLzdfX0MvNy83NycfBv72/w8PDwsXJzM7R0c3Ly83R1dfZzMTBurOwrrGtra+vsa+2usC3vszCw8fIycvJys3Y2Njb29zi7vXm19fZ1dbe29vg","6e368dvR0s7Kz9DQ1N3b0NvfzcnOztTY2trNx8jO1drY0c7OzMzMysvOzczFvrq6u7i5wb2/vsHCwb/AwcPCwsK+tbOzs7Ozs7e3t7e4vLy8vr6+vr66urq+","vcDJwcPDxc3Fw8TCubGqra+0sbG1t7W0sa6wt73Bvba2srKxrq+xs7O5vb/I1eHj2svFw8fJys/Sz8/LzdTUz9LW09rd4N3d2t3c2dbS0dXOyMHEwsrU1NDQ","zc7NycK/t7zAu7zAwcDDwsTIycvLycvLzc/N19TIvbWsopyem5meoaSkoqWssri7ur7Ey8zLy8nIzNXk4dzk6/j66d3f4t3a2NPQ2eHo8fru2NfVy8zP0tbd","1M7P2NDHx8zQ09fbzMjIydDX3dLJzcvRzMvLy8rJxby6uby5ury8vL7Av8HCwcPAwcHFwbm3t7e3t7e3t7i4uLy8vLy8vr6+vr68wb+8xMHCwb/Ax8HGxbmu","qKutsbKys7a0sa6vsri9wLm4trm3tLK2uLm8vL/CydTa4d7Rx8PIxcbP0czGxszTzsnN0tbY3uDc3eHg39nW1tXV0M3JxcPIz9DM0czOysLAt7K3u7Wytr3B","wMHFxsTGxsnJxsvLy8zQxbuwopWOjo2NjJKTlpaXm6OrsLS5vsfLy8fDwsLJ1d7l7fb6+uPd2tvf5OLYzM7Y4+n4+vHj29LP193Y1dHP19bXx8XIzNDW2s/K","x8TJ0djVy83P0MvLysjFxcXBu7y8u7u+wb6/v7++wMDAwcLCwsG/u7u3t7e3uLi4uLi8vLy8vLy8vr6+vbu9v8LDwL28u8DCxcW+ta+ur7K2srW7uri1t7vA","v7u3trq8urm3ur2+vsLDx8vR19va0cjIzsfCxsnEvcPJz8zKz9PY193i3t3i5d3Y1NfZ1dTNy8PEysvMzM3KysvEvLKtrrayr7O4t729v8DCwsPIysvPysrJ","x8CxpZiPh4KBhoiGiY2QkJOapKeos7e9x8rIxr+8uMPR3er2+u7f1dDV4ert6NfOy9jg8fj6+vry497h2NTPy87V3NjLyszU2dfRy8fFy87R1szKzs7Ly8rG","w8TFwLu5vbu9vru6u77Bv7++vsPDwsDExL+3t7e4uLi4uLi4uby8vLy8vLy8wL68vrzAw7/Bv7/Aw8nLxLm0srK1ubi5vsG/vr3AwL26tri8vL26v8DAv8DF","x9DU3N/h2dXV1M7Iw8PCu7a9xc3LydDW2dbY4N7Z3+Pe1dTU19fVzsm/wcnJy87Px8jKxLmwraeur6+ws7O0u8DAv8XIys7SztHPy8O0p5yQhoJ8f4WFhomQ","kY6PkJefpKyzvMPEwbq3sqq0v8nX6vro1c/M0uLo6ujj1cnP1+P2+u31+vTq4NrXz8nI1Nvc29nW2NnW087JycnJyNHLyczLy8nIx8PExMO+vL23t7i3vL3A","xcbCv77Ew8LAwMO+vLy4uLi4uLi4uLm5ubm8vLy8vL69vr3CwcC+vsPDwsTMzca9t7W0uby/vb6/wcHAwL/Aube5vL2/vsDGxsPEydbi6e3x9O3l4dvMysW/","uru3ub/GxsnN0tTY1tzb29zf3NXU2NrZ1s7Kw7+/xMrMycPBwsLAs62orq6sr7Kwsbe5vsLGydLRzczKx8G5rqCYjIN+fYCChomLj5CPkJKVnKCpsLi/u7Ot","q6ihpa60yNn35dDKx8zc4ODf3t3X09Th9/nm7fn38Onc2c/IxczX19bY1tbX2NPPycXBwcLHyMjJy8jGxcTEwsHAwL2+tbe4ubi5wMjJxcHAxMHEwb6+vru4","uLi4uLi0tLS5ubm5ubm+vr69v7/AxMPCu8HBxMTFy8rLwbqztLa5vLu/wcPAvsHAvrq5urq6vMDEyMnKz9rj5N/h5+vt7vDj08i+tre7vbq+wcPCxsrP1dfY","2tnc29fV1dnd39jOx8a9vsLIx8K/vcC9ubKqqK2vrrGwsLK1t7/Fyc3T0MbCwryxqqegkoqEgIGChYWIioiLjo6WmZyep6+2s7CqpqKdmpujrLvN5+vQycbN","297Z3Nvg4t/V3efs29/x8vfx6d7XzcbH0tLW09DR09LRzcnHv7u+vsjIxsbBwsC/wcHDvL2+u7q0t7m7u8HFxMbGyMjBwsG+u7y7uLi4tLS0tLS0ubm5ubm5","ubnAvr/BwcnGw8TBwsXJxcfHyca+uLW2uLu8vsPBvr/BwL+8uby6ub6+xcnK0tzi0crN0Nje3t/i5NnKtqqvuby7vr2+vsDCyszLzNTY2NHNztHa29ra0snA","wcHDxMO9ubu8ubWsraurqquxs7C0uLe8w8bKzcq/uraxpJ+fmJGLh4KChYaGhoeHiYmQk5qYoKOtsK6sq6ajnZSVnKGywt3y083Mzc/O0Nfd3OLj4uLc5NfZ","6e738+bi2dLIxs3R0s7Oy8zMy8vMzci9vb3Ex8fAvsLDv8HIxcW8u7K5t7m7ubrBwcTGx8rDw77Dw7+8vLq6tLS0tLS0tLy8vLm5ubm5u72/w8PExsO9vsXK","xMfAwsPEwby8vLq7vr2+v73CwL+9ur27vLq8vsXKz9vhzMHBxcfP1tzX1szKw7Klpa+0uLm7ubu7wMTHxsXHysfEw8bK0NPS1NDHwMC+wb65s7K2u7euqqqp","p6itsLW0tra7uL28v8W+t7GrpJiSkpGOioaCgYGEgoOGh4eIj5CVl6Goq6yupqOgmpaQkJmkrr3S6t3MzMnOz8jN193Z3uTq5OXY0eDr8PHj3dvW0MrKzc3K","zdLU0cvLzNHTycTFxcbJxMDBvsDBw7/Exb24u7+2uLi9wcDCxMTEwMm/wcHBwL66tLS0tLS0tbW8vLy8vLm5uby9vbi+wcPBuLq/wb7FvrvCwsTEwcO/vsG9","u7q3u768vr++wL7Bv77DyNPh0sC3vL3Cyc/V0Mi8vbmvo6Cpr7G1ura1tbjBxMS/vb66uLe6wsbLzM3JxL67vMG/s6+ssLSxq6eopqerrrKztLO2ubm5uLe5","sKmkn5mSjY2PkY2Fg399gH+Dh4iLjY2RlJmgpaajpZ+cmJSOjI6VpKu1yt7lzsjFzNHNzdbj2tvl8+7p2c7a6PX05tjR0tDLy8fKxMnMzMrIy87N0dHKysbE","yMPDwMDBwsG7xMfAwsi9ury+wL/Av77CwsnMwcHAwcLBurKysrW1tbW1vLy8vLy8vLy7vL+8t8PGvbe/ura6wby8u8TGxsfCv76/v7q4tri6vrzDwLy8wMPD","wcza2ce6s7W3vcHFycm7srKxqJ+fo6uusLGwsLGztb29uLa3t7Kzu7e6wMXJxb+8urzBvrGvq6qtrKimpKWnrK20tLOztbq7urixr6Kal5KOi42SkZCKiYN9","fX19f4OEh4yOkZeboKOhnaGfmJmRi5CSlKOqsLvL5uLVwsfNyMjV39za6Pr55NXU2OLe4ODhycPEyMnLzcjGwcXHxcfMz8zW0MjEycfHxcLCxMjLwcjKycHC","vLq+wL/Bw8G/wMLGycbCwsHDv7q1tbW1tbW1tb+/vLy8vLzAvb/AvLa+wsG8vcC1vLrAvMDAwcLAwMC+vLq3uLWzt76/wMC9vb3CwsTQ3c/AuLCts7O3vcG/","tKuuraacnqKrqaqrqKuvrK+zsq+up6alq7C2sri7wr24uLm9wLyyq6elqK6uqaekpquusLO1tbS1uLq2rqeWjYqMiIeLkI2JiYmFf3l7f4SDhYiKjpOXoqCf","nqChnpuakY2UmJusqa22w9Ph8t/OycTHzdXY3O76+ODLzs/Lyc7S2cvAvMHFyM/PzL++v8XGzNHQ1NDKy83HycbGx8nRz8vJzMzHxcDAwsLBwcPCwr7AwsfE","xMXFwr22tbW1tbW1tbS/v7+/wMDAxMHEwL25vcO+urm/vr69v725uLu+wcG+u7q5trW0tbW/wb7AwMDAv7/G0drGu7WurK20trK0ta6pq7CmmZunqaepqKan","qaelpqemoJ+en6Klq7Gus7W3tbO1ub3Bua6kpKSrsK+rra2sr7K0uLi1uLq7tquik4aJjYyHiouHhImHg394fIOEgYKFjY+VmZ+fnJybmJiYmZWTmJWXoamt","sr7CzOD07NjNzdPd4O36+e3j0cjKxby9w9HNxb2/wMjO0dLDvLzCxMvL19vVzsvLysfExcbNy9DQ1tHLysfCwMPFx8DCxsK/vcTFwcXKycG5tba4uLi0tLS0","v7+/v7+/wcTEwb26vr3AvLq2ur2+wcHAvbm5ub+9vLy7ubW4tre8v7+9vsHDxMPCy9nUw7u1ra+trrCrqqurq7C2qpmdpKunpKKkpKWin6GemJWUlpqfn6ar","qKiurrGxsbe+wb+zraSoq66ysrGysLK0uL/EvLi5uLCklI2PjY+TjYuGg4WJiYV/e3uBgoCDh4uRlpyeoJeYk5KTkpibl5yfmKSlq7C0t8LK2ejm5Ofu8vH1","8O/o4d3Pyc26u72+wr/BxcnM0NbXyMG7xcjM0dzRysnHzM7GxsjJysXK1tHT0MnIxMTDxcPBw8TEwb7CxcHFyMfBvbm4uLi0tLS0tLe/v7+/v7+/vsK/uL/C","vry6uLvAwsG/vr68u7m8vLi6trq4uba4vL/AwcLBxsfIydXm1sW7trCwrKuopKKkpquytqmamqCkoJ2cnp6cmpicm4+NjpOYmJ6foKGlqaisrbG3vcC3r6qw","rbOztLWztrS4uL28v8jAu7SpnouIkIyNjIyLh4eIi4eDf4B+g4SChIaKkZecm5WVk5COjI+Pk5KWl5ucoKaprLG5u8PP2uHq7uzt6enq5dbQy8rLyry7wLSz","ub/Jy8/X2tfHwMfKzdTcy8fEzc3SxMjMyMzMx8/N0dLMysnLyMnIxMLCwcK/vL/AwMPFw8K9u7i0tLS0tLS3t7e/v7+9vMDBwbm6vrq+uLi5vsTBwL3Awr27","vLq3tLK3u722uLm9wcPDxMjJzM3Y6dvHvLGtr62moqOjoKClt7OgmpibnZuZmpybmZiUmZqMi4mSk5eYmJqfo62oqKers8C4saqqt7O2u7u4ubm2ubnCwsLM","wbespJiQkI2JiIaHio2MjIqGgYOAfoGHi4qKj5GZnZqQjIuPiI2MioaGkJSWl5yhpKawsbe3wMnQ2N7d3OLk5+TVycLBu7y7urOuqaqyvcPFzNXdzMPEys3U","28jEw8vO0MXIysbJzc/Pzc7Qy8rKyszMysnFvr29v727ubq/v7/Bvr25tbW1s7Ozt7e3t7e8vb2+wcO8u7i2uLu4u77AwcHDx8S9ubm6ubSxtby+urm6v8HD","w8PFzM3M0ubdw7+rp6emnp6ho6CeqLStmpiYmZaZmpyblJqalZmYjImHjpGSlZifnJ6mqaqrrLC9urWusLm5t7q8u7u5t7a4vcPBwbuwp5yUjouJioiIhIiM","jouKhX+Af3t/h5CPkJCSmJyVjoaJkI2Kko+HhI2Rk5Oan5+ip62ytbzGzdHX1Nvb4uTd1MW9urSytq+sqaSjpbG6ucDIz9DIw8fL1dfIxcTGzMrJxcfHxcfN","0s/Nz83IycnKy8fGxcTDvsLEvry7u7y8vr29ubi4s7Ozs7e3t7e3vL27vMHDvbm3uLW2t7m5u73DxcjFv7q3t7m2t7i6urm6vL3AwsPGyMjMyc/h3sK2q6Ge","nJqcoKKhorCwoJiXmJqXl5ydnJmVk5SVnJCKhouTkJOcn5SUnaaqqq+yusbEwby6vLm1u768vbm5uru8vbu1rKKalJCJiYeHiIaIh4uMk4SEfXx7eYGNkpiW","l5uZkIaBioyLhIWHhoaMi5GSlp2coKGosbW7wcrR0tTV19nb2My9urWvqqimoqKjn6Osr6yzvMPIy8vMzc7Uy8LExcbIyMTIxsTIztDPz87KxcbHxsfFxcbF","xcbFw7+5vL24uLy8v7y6s7Ozs7O6urq6uru6t7i7u7e3uLm1trq7urq9vsPGw7y6tri3uLy6u7u6vL+9wsPDxsjKy8nO4uPDsaWdl5eYm6CgpK60rJqWlZSa","mJOVmJeYlJGSmJ6ajIiIkpSZn5aWmZ6kq6Kss7jDycjCwL66tbm6vb28v8C7t7m4sKeelZSQiomJiouGiYqMkIJ/f358eHt9go2Tl5icmI6GhIeMjoaEf3+D","i4yKj5OYnaKjqLG2vcHHy9TT1dDT08/DtrWzrKWjm5ibnJ6doqWkpq+1ur3CwsfM0dXEwMPEx8rBwsHDyc7QzMzPzMPFxMPGx8TCw8PKyL+8ub27trm9vsC7","ure3t7e3q6u5ubm6ube3urS0tbe4tbW8vr2+wL/BwsO8ubi0t7i6u7i6u7y/wcTHyMrHyMrL0Nngxa6hlpWWmJuhoa+7saSZnZ+cnZqalpOSkpGRl5man5iP","kJOdnpmVmJ+foqSpsrS6w8jMy8PAv729u72/wcTEu7i3tamgmpeRjYqKiYqJh4aJjomAfYR+eHl+gIKLj5WZmZeOhoSFiY2Hgn58g4WIi42TlZyipquxu8LC","x8nR19XNz83Jv7StsKymn5eWl5eanZ6dnZ2gpqqur7e7w8zTzb7Bx83HxcXBxcvQzsfHycrIxsPDw8XHwb3DxMXAt7O5urm5vb66uLm3t7e0tKurq6u4uLm4","t7m1tbi9tLS3u8G8wcPBwL2/vL+8t7K2ubm8u7/Av8XJyszMy8zR0MvL2MuwmpKSk5mhqK7CuKugmqKhn5ubnp6blY+LkJGUmpqYmJaXl5uYlpihn6Kkqa+2","uMLGz9HLyMPAw8DBwMTEwby5ta+moJiVkYyIi4yMh4KGi46Li4qBfnd5fHx/h42Rk5eUjYaGhYaMiYR9fYOEhomNkpSYoqqvsr7Fx8zJy9HTz9DPyL2vqquo","pZ+YlZqZmZydnJuZmpyeo6WqtLjCyMvLys/KxsbCwsjM0M7My8jIxsjIyMfHx7y7wL6/vLqyuLm5u769uLW4ubm0tLSrq6urs7e8ure3tLO4uLmysr+7vL2/","wby6vL6+v721uLi6u8G/wMHJyszM0dDQ0s7Kx8nKu6GYk5mkr7m8ua2ooaGYmZiYm56goJ2VjYqQk5WVlpSVlpSWlJObn6Cgo6evtrm/x9LZ183Ix8nGx8bG","xsS/uLatqaCZlpSQi4mMjouIjIiLioaCf3p6eXt8gIeMjY6SlI2FhomJh4J8fYB/gYSMiY2TmqWttLa+x83RysDAxsbHx8O8s6qopKCdl5mbnJeZnZuUlpWW","lp2fo6q0uMDIxcnLy8nHwsXEys/MzszMyMbKycfHy8S6t7q6u7y+ube4ubu9vLi1ube0tLS0rKysrLK1tre2uLe2sLe/sbe5wre+vLq2uLu8vL69ubu6u77A","xcPEzc/MzNPRzMfIxr+5u7uzpaKmtL25sK2sqaKWkpKQj5CTmJugn5WLio2Qk5GVlJOQl5KTl5qdn6Sos7m7wc7Y3+Dc1NDPz83OzMjGwL24samimZeWlYyI","iIuPjZKNiISAf317e3p+foODiImLjo+Lh4SGhYN8e3x+fIKFioqJjZijsLe+w8nOz8i/t7q9vb26urSyqKScmpqbnZualpiXmZaXl5mWlJylrLC7xsjHzc7K","ycTDxsjMzc7NzM3LyMnLysu/tbK1ur67wcC6u7i5vL67uLe2tLS0tK+vr6+ys7SxsLS1say2v7GytL28wMC4tra5ubu8vbq9v77Bx8fHxMrP0tTUz8jIxcC6","r6uusrCtsbS3samprqebk46NjouOk5aWmpyYkI2Mj46SlZSVlpiYlZOVnKClrbu7ucPO1t3i4+Da1dXT1dTVzcXBvLerpJyVlZWJhYOGkZGOjImDgIKBe3p8","fYCGg3+AhImOiYKDhoOCenp3dXt8hIeNjI6WpLG+xcvOycfCubCys7W0t7G0ta6moJyampqdnJ6Wm5uWmJqYlpSYnqWuuMTKy8rNzMnDxsfLytDY1czQ0MvK","ysnHvbi2tbq9wcfFvL+9vb6/v764uLS0tLSmsbGxtbixqqqvsa6or7mwsLC/ubq+uLe2uL6/wr28vcHCw8vMzMbIz9PR0s7JxcK8tq6mpqOlpaSnqKmnp6uk","l46GjYuHjJCRmJmbm5mUjo2PkI6Rkpadm5yUl56krbS4ubq9xc7U2+Ll3tXT0M3R2NfOxcG5sKedlpCNhoB/hIyRlI6JhX99f3t6fX2BhYN9eoCFiYeCgomH","gn56d3V2e4SKjYyRnKi1xM3Ry8W+t7Ktq6+yuLSxsbKwrqWfmZyamp2dn5yZmZuamJeVmJ+irbrGycrJzMzIxsXJztDOysvQz9DOzcjIxLq3tLa5u8XHyMTB","v76/xMK9u7m6urqzpqamra+1sKuprLCpqKyzra6vu7e2xLe4t7a7xMnCvMHExMTGyMjFxsvMycnJwsDBuLauqKKgop2dm52hoqWrnJGIhIaFh46Rk5aamZui","m5iXmJaTkJGYmZqioaKnrrG1trm3u8PM0Nja39/Y1MzJzNXX1M7JwLavppqPioaCfoWMj5KSi4iDg4GAf3+Bg4WGf3x9goWHgoGEiIeCe3p6enuFi4mNk6Ct","vMTP08zAta2oqqatsbm0sbWwrrOroJicmpmfoJybmZiam5eUlJibo627xsrLzcrLy8jLzszMys7Ez8vNysvFxcG0tbm6t7vBxszHv8G+v8TCv7u3tbWzs6am","pqmsr6ytrK6wo6uvrq+wsrO5wsG7urO1t8LFwb/FyMnHwcPEwcDFx8TBwcC4tbOyrKajp6OdmZWanp6hopWOh4KHh4iOkJCYmJicpKaPmKKYmZeWmKOdoqKn","q66ztLW3trrEztHS1tvh3NnX1NLR0dHQ0ci+ubGjl4yJhoSDh4uMkY2HhYOEf3+AgYiJhYSCgYKEjIuKh4qLhH16fXt9hY+Ni5Wksr/JzdDPxbmtoqGkpqmy","rK+zsa2rqqWenJucoqCcnpycmpqVkZKSl6SuvMfN083Ky8zLy83N0M3KzczMysjJx8XAuLe8ure3vcXLzMDFwsLEw725s7azs7OoqKiqra6sra2wtaistKuw","tLGyusG+vbi2ube+vb2+xs3Qxr3Bwr/AwcHCw7+4sq6rqaajoqaknJqYmp2goZaQkIqHh4eKk4qIk5OVl6KrmJyhnJubmZ6eoKChqayusrO3tbe7wszNzNHU","3dra39/c1tXR2NvUyMK8q52TjYaFh4WGi4yMjIeEgH+BhIOHioaGh4iHhomNkJCNjIZ/f4B8foeNj5Caq7jFz87Kz8u/rZ+ZnaGtsKuqsbKsp6qqopyam6Oi","oqKen5mYlZGPkpagqbfF0tjUzsrMy8vNzs/NysbIycbGxsjGwri3uLu4trnEysq9vL6/w8K7ubWztLS0ra2trLGwsbCxsbSzs7Cvr7CztbC3vLq3tLjAxcC4","vcbKxL28wsS+vb+7vL3CurGtqaOfoJ+mpKOZmZean6OXj4+NjIqJj5WNiZWVmJelraGin5mZnJydnZ+ioqmvsK6vsrW5vb7CzMvO0tfX2d/h4uHh3ODm5NjQ","xrWonZCGhImIhYWHiY6KhIKCf4KHh4aHiIeJiYOFi46Vj5GJgoOAfH6DjZKYobC+ydXPwsjHvquZmp+iq6Slp6yvrKqpr6ienJ2jqKymnp6em5mUkpKWmqiy","vc7W1tHPz8zOz9DQz87Ly8zKxcXIx8a+tLe3uri4vcXIvba7v8K/u7i2trS0tK2tra+yrbWys7K0ubWzs6+vr7Cwtri3ure5u728vMDGxb66u7/Dvb27t7S3","urmwrqukmZqdoqWim5iWmaGlmZSTkJGOjJGVl5mXmp6jrqyioqOdnZ6foaCipKaqrrCvrq+0tbu7vMfOy8vT1dfc3d/d5ubm5unk3dK/tKaYi4WHhoWFhYuN","joiGhICAhIeLiYiGi4aChIqRk5GTjIaBf3h7fo2VnKe2ws3a0cS9vLKrpKOgo6Wen6OnqqWkp62upJ2hrKiopKWknJ+clpSUmJ6psbfJ1NbU087OzM/NycrM","zMvLy8vHycjKv7e1tbm5trjBwr21u8C/wMa5uLmysrKkpK+wrK2xsrO0srS0srKys7Gxsbe9ubu8uri1uL3BxcC6t7y+wr65u7uzrq+wq6qqpJ2Xl56npqGi","n5uirqKZlpaWk5KTk5WcnqOlqrSso6appaChoJ+ioqOqq7Csrq6usbG4vLvDy8zK09HR2NnW2eLn5eLo5eHXyrqtnpKHhoiEh4aJjpCNiIiEgoKGiYiGg4aH","g4OFjJOYmpOLhYJ+f4OMlaKsu8rU3NjJwbiqra+po6Chm5yfoaChn6SrtKuip6WgoqirraWXnZuYmZmgq7K4wc3U09DOzs3MyMbEyMvLycvPz83LysW5uLi3","uLi3vMK+trm8vL28vLm5uLivpKSvrqyrra+ws7GysK6vrbK1rbS7wbu7vby4trW+w8C6t7a8vcK+ubWwqqujo6SoqKilopyep6qcnaGkpqWclZGOlJuZmJWX","l56lqK+3qqGjqqqlo6SgpKSorLKxrK+xr6+yt7u8wcnJyc3O0dPU1eDb4efp4eHe18m8rqSWjouKhIiLjpGPjY2LiYSAg4uJhoWFg4aEhouRlpmhlYyEhomK","j5ulsr3I1uDc0ci9sa+yrKShnpufn5+cnqCip66tqamhoqioq7Cwpp6fmpeaoKmwt73Gzs/Qz8/My8bIx8fMysbIzM7QzcnLvrmzs7a4u7zAvLa0tLa1uby6","u7qvr6mpsLCyrK2wsLCwr66rrK2xta+1uMC7ury8ubW4v8G5tLe0trq9u7qvqKaloqCgmZmen5+lp6qonJehrJ+gm5WSjpKjpp+goqGipqersqihp6enpKKd","oKKnrLK3s7Gxs7S0sre5t7vGxcnJzc7Q0tTO0dff5Ovf3NTMvbGpnpSSkIiEio+NjoyPjoyHgoWKi4aDg4iKhIaIkpWYmJeYjo6Qj5ahq7vFztvk4trTyLyz","r6mjnJ2foKGgoJ6eoKSmsKuloaSkl52msLGno6CenqOmqrO6wsrO0tDO0M3My8rJy8nGx8vT09DNzce7tLKxt72/wr60s7Ctr7e7u769tbWqqq+ysrCvsrKu","rbGzr62ytLa4ubu4uLi7vLi6usC6s6ytsrO3trmypKCgo6KgkZCSlZKVnaixpZyZoaaco6SZl5aXmp6dm6Goq6anrLCno6enqaWin6KlrK+3uLe0tLKysbCy","s7O3wMbFxsrLyczQx8zS2d/m39TRzcW3sqWdmpSPiImOjpCOjIyKiIWGhYmIhIGFh4qMjZSTk5GTlZeRkZaYqrjG09be7O7i2c7FurOqpJ6cnZugpaKfnZ+i","qLKupKCkm5WXn622q6eloqOipaextb/GztXT08/Pz8/Oy8nIyM7Rys3RzM3Mvbe0r7a8vsTCtLSxraywtbi9ure3qqqsr66wsbSxrqussbKzs7ezu765tLK4","uLu8ub3Aua+rrq2wsbS2rKCfoKShkouIi46TlJSjsqaamJ+enZ2ioJ6glpScmZObnqqvr7OrqqiqrKikpKKlrLK0t7y6ubazsrCtrK6zub/BxMnJx8PIytLX","09PY4OLUy8vOvbKpp5+alIyKjI+RjYqLh4WAgoWFh4KBg4aMjJCSkpKOjo6RlJWbpLXCz93n6PH06NnQx720q6ajo5uXnJ6fnKCjqK6xq6GgoJWRk52qtqqr","oqKfoqarsrW8xM3W1NHNzdDU0M3KzMrP0sPGzNHGzMO3tLe8vcLIwb61sa2srbC1uby4uKioqq6tr7Cysa2srKyur7Gys7i9vLa1t7q7u7q+xLuxr6+srauu","r6+inp6knYt+goSHjI+YoLepnZyjn5qZoqikm5GTmJmQmZiitbWsrqysqqunqKaprrO4ubu+wsG/v7iysa6us7a8wMTKy8vHxtK7x9LM1uHk2MzKzb6zqaah","mZCPjoyMjI2Ih4iBf4GFh4aAfoSJjpOSlZWQkI2IjJCVmqq6xtbc5uXu8efUzMK6saunpqSfmpuem5qhqKuvraqjoJqQjZWaq7aorqShoaGora61vMbN1NPO","ysnM0dHQz8vMzcrAwsnMzMnEu7m8vb3CxLq9t7KtraqxtLm8trapqaqqr7Gzta6xr66qrK+xtLW7v766u7q9uru+w8S6r62urq2usaeqqKOdnpuIfH+CgoiO","nbG4raalppqYl6Cso5SOjpSbl5ebpLm5qq6tqqqorKqoqa6zt7e2uMHDwsG+tri1tLO4vMHBxsnLysTPv8bO0tni3N3Szsu/sqqnoZiTkZGRjYuKi4WFgoSE","h4qHgn+FjpKXlpWTkZCNiouMkZmou8fS3+Hi5enj0MW8saunpKSioaCio6OdnqWoraqoraSdmpKbpLGvrK+no6Gjqa+ytLzGz9TSz8XEyMzMzc/NzcrGvr/H","0MzMysO7vL2+xb20vbyxr6yws7S4vLi4rKysq7CztraysK+xsa2vs7i8vL++vby/u7q6vMLAtKypq66ssbGpqKSinKGXh3+DgIKGjpSct62ko6GWmJ+mrKKY","jpGUmpGYpbC3tq2trqmnpqqpqqqvsri5sbG5vb67u7q5ubi3u7u9v8THyMXGytTW2N/c1tvY0MzJv7asp6KXlZWVkpKPi4aGi4aIhYaIiYWGjJGTl5mXmJaU","j46Mi5KbprS/0dre3d3g383BtKuoop+doKGho6WjoZ6jqaqqpq+0qJ6hqK2uqaqtp6SjpKitsbC6w8zT1NDFwsbGx8rMzMvKy7vAxcXHyM/KxcO/wMW6r7zE","tbSxsrW0tbm3t6qqrK2ytbe4uLKusbGxsrm9v729vL29u7q5u73Bwrisqqiur7Czqqamo6ChloiAfoSFiZOQlbaxpaWil5+app6UnpqanaCco7GwsrWqqK2p","qKenpqWnra+2tayrs7u1r62xsLe7urq7vr+/xMbCwMPL1dna2NXa2NLMyL+1q6aloJ6dmJmYlI+JhX16gIeEiIeKio6QkJSbmpianJaTk5GWm6SywMzX2d3a","3d3Mu7GrpKSgnJqdnaWio6CeoKmsqKmss7uurK+upaWqrKChoaanrrCzt8HL0NLOx8XGxsfKzMvIyc+/v8W/wcPM0MTIxMDDu663wrS1s7i4tbS2ubmoq6yw","srW5u7q1r7Kzs7O5wL+9v76+vLy9vr++vca/sKurrK6wtKuop6afoJeGen2Dh4yTkpiysqempZyln6KckJicoaafpK2rsrOzq6Spq6upqKOjo6ywsbGsqrCv","qaOjpay0vLy6uby7wMXFw8DEy9DP09PX19rUz8e5tKynpqOmo6CfnJaPjIZ7eYB/f4KHio2Ni42UnJyamp+cm5aWmp6ms8HK09fY1dfZ0L2vqaWinZyXmpmh","op+cm6CpqKapq623ubOtrKajqaefn6Gkqq6xuLzDys3MzMzKyMjFxszJy8jLzMLIwr3Eyc3GxcPDwsGrt8O2tbi4urW1t7i4qK2wsbS3vMG9t7G0tLO0u76+","wMHBwb2/wcTBv8TMybixsbSxsbSuqqyppKWbhXt5fISHj5Wds6+qpqajoqidnJacnqGgm52orLK0sKmnqairq6iin6KnqainoZ2hpKCdmZ2jsLm8uLe3u7/H","x8LCxMnMycvQ1NnX19HKubKtrK2op6mqqaSdlY6FiYiBfHiBhoOLj5CRlZyfn56ipaCfnJ2iqrfBwsfNzc3Mys7FuK6npaKdmpubnJ2dnp6jqKWkqaiurrO2","trStqaekn5+fpKmtsrfAyM/Lx8rOzMzHxcfJzcrJyM/RyL67wMjNycPEwsDBtLbBuba2uLi1tLW1sqiws7S2vMPBwLmzuLe7tru8v8LExsfFwsPExL/Ezc++","tbe5t7O4tq2pp6OfmoR5eX2Ag4uYpa+sqaalrqmnp5+ZoZ6fnZucoq6zs7KopKSjpaKel5ibn56cmZaTkJaWm5aYnKext7a1tLm+xcbBwcPKycjMzdHV1tjS","ysK1srCxrquvsbGuqKCWjIqHhHx8f4KFiIuTmJyhpKKhp6WlpKWjqbC0tru6wL+7u7q9wsK5s66jnp2cm5qbnqOmo6Ojo6Oprq6yt7W1rqinp6aoqKyrrrK3","u8XMysvP0M/NysbFyM7KyMbKzMK6u7/GzMvBxL+8vsG+ubi3tbS4t7W1tLCorrCxtry9w8K8trW5vry2ur7Dx8fJxsTCxcPAx87Ow7e4t7GwsrGspqSfmJmJ","fICDiI2Tna2rrKmko6uwsKyxoqGdm5qbm6Kss7Svnp+inpuWk42PkJOTjoqJhoaIi5CSlZeboK2wtLW1vcHBwsHBxsbN0M7O0tfY0c7Kvrqzt7axsbOysa6n","npKPj4qGgoGAhouQkpigpKSjoqaoqa2qqq+ura6usa+xrq2qsLm+v7y0r6mhoKGgoaampqOjoaKlqq6urLOxsLGuq62tqKmwtrO0ur3Ayc3Q1NXSzcrFxcm/","yMXFysvAtrm7vsbLwMPAubu7uri4urS3uba4s7Kwq7Cvsba4vL/BvLKzt726u7q9xMjGwsXFwMDCwsfN0Me4tLWtqaaio6CemZOTk4qHjJGWnqipp6inpaaq","rK+xtqyfmpaWlJqiq66wpZuYmpWSjIqJh4mQkoyDfoCAf36HipWWl56jp62ztbzCx8XGxsbLztHT0dbX29za0sS7ur27uLe3tLGxrKOXk5SSjYuGiIqRlZaY","naGioaanqq2vsKqlp6WloaCjop+eoaKirLG5uLKwqaalpaSioaGnnqKhqKmwrK2usLKurq6vsa2vrbW0trzAxMXI0NPSz8/QysfJuMnBxMPGv7K2uLzFzLy8","u7m3tLS1trW2tbKzubOzsauvsrK0t7u/v7uxs7e4uru8vMHFxsK9wcC9wsPFztHIvbe2r6agnJaSlJeWlZSWlZedoaWoqqemo6enq6urq7Kwo5+ZlJSXnKSt","pZ2Wl5OPiISHhYiEjI6Kf3l+gH99g4eNkpeanqWtsLS6wsPGyczJz9DR0tPT19zj3tLDvLy+wsPFwLq2trOonZWVlZiUj46Ql5iZm5uenaGkp6qvsauinp+f","m5WXl5eXmJWXmpueqK2wq6WjpKOinJ2foZyeo6WrrKyrrK6wsbGysrCtrq2qr7e+xcfKxsjLycrP0dLLyMLEw72/wbyztLq5wsm4t7i3t7O0s7uys7CqsLiv","r66rrba1ubm6wL66s7O2trq6uLa9xsPCwL+9v8HFyc3Qx7q7u6+mn5qTkZCTlJaTlJSYm6OrrKqmpKaop6ioqKWkrKiimpaWlJifoZmVlJWQjoeCh4iFgomJ","iIOAfXx8foSGio6Slp2krKywtL/FxcvP0dLT09HOztTa3dnPxLy4s7G2vb68vr+6sKaenqCdoJiWlZmdnJ6enJ6fo6iuqaifm5WVkY+Oi4qNjYqJi46PkpWe","o6Whnp2anJqXm5+ipJ6jqaqurquwsLKwsLCsqq6rqa6yur7Dz83KxsfKzNDQysfEv7u1vMPBtbu7vbvDuba4urm3tbC8sLCuqK24rK+vqrC2t7q4u7++vbq4","ube6urm2ucHFw8C/u7vAx8rPzce6uLivpJyYk5GUkpKUk5aUmJufp6mnpaenpKSmp6SfnqWqraegmpmbmJWUlJOVko2Gg4GDhYKEiYuJiIJ+fIGFiYeIho+a","pq2ts7W/xsnO1dbX0tPTzcnO083Hw7iys6ijp6+wrrG1uLWxrbKuqqOjoJ6cnp6fnp6doKSmop6bmJKLhIWEhYGAgoOBhoOEhoiJkZKXm5ydlpiXmJ2coJ6d","o6Snq6ypsa6vsK2ppaGnq6qssbS5wcrRzsbKy8rMzcnDxsS3sLW+yMS1tL3BuLm4uLu3trO2s6uurKaqtqywsa6xsbW4u7q5uLy+vbq5uby5t7fAw8HCwr+9","wMTHzNHNvLOyqZyUiISGiYqLjZKbm5ydnqOkpaanqKegnp+hoKCko6iqqKOgnZSTkZGVl5OPiYeEg4OAhYeLj42Gf36AhYiKhIiRmKWqrbK3v8jMz9Tb2NHO","zcrExMXBurSqqKmjmpqioZ6gqbKxsbO7u7CqrKuopKWfoJ+ho6KalpSRlI+JhHx6eX15ent8fYCAgoB+g4aFjZCPjZGPkpicnp2dnqGmpKiqqaulpKqrrauh","o6aoqaeuuMDL09HKxszLztDIxcbFtbO2wMXIvr7DxLe1trm2trKzsa2oqKynqresr66wsrK0uLq3tba5ubm4uby9vLu5wcS/wsTEwsDCyM/Rz8W4raWckYR8","fH6Dh4aJkpicnp+fn52doKOkn5yam6Cfn5qYnKGgn5qYl5OPkpiYj4qGg4CAgoaLjpKTjoF/goqPjImRkZufpq2yusDLz87S1tTNzMnCvLm6tKumpaOdm5mW","lJSUk5mnrbCwt7q1sbO2s6+rp6alpqGWjoyIjIiEfXt5c3V4c3d5enx9f359e3+ChoqLioaIiIyUnJqcoKSpqqempqqno6CiqK6yqqWnqaekq7bBy8/T0MjG","ytHQysTGxLW1uMLIwbi9xMi6tbO3tbStrKuoqKmtpqm6q6yps7S1tbm6trOytbW2t7u9wL29u7u/wsPExsTBwMXJzdDNwrGmm4yCeXx/gYKBhouTlZqco5qW","lJukoJ2enJmXkpOQkJOZnpWUl5uakZWXm5OKhISAgoOHjI+TmJeMiImJj4yNjpKapKmtsrrAxcvIytTTycbDurK0sqmioJ6fn6GfmZOUkZCRmaSrsbS1tra8","vry4saqqqaOZi4eHhIWCfXdzcnFydXN1dXx9eX1+f35+f4GChouDhIaKjZGan6GlpqiopqWopqSfoqWrqaqlpKKjqauxu8PGz9DKwsXN0MrGw8a4t7nBxsG3","uMDKwLeytrayrauop6enramot6qqo66ys7a8vLq1ra2utba5vcO/v7y3u8LFx8fEwL6+wsfL0Ma2qJqMgXl5gIKHgoaLj5OUnaWclpWYoKKdn5mSjImIjIyP","lZeVjIyOlJmWlZmViIWDgoOFh4uMj5aZlpKMi4yPkpOTl6Gnq7O6wMPFxsfNz8vJvrGqqaiknZ2cn6CZnqGVlpKUk5Wfqa+ytbi4ubu+u7SyqKOalImJiIKB","fXZ1c3FxcHJyc3V7fnt9fn99enuBgYSJhYGFhYeJk5+jqKqopqKmp6mjo6KipauopKWkp6qpr7W9w8bPzMLFycvHwsPEw7O5x8G/ubrBxr+5srOzsq2sqKan","qayyp62opqSwtra5v7/AvLCur7W3ur3AwMG9u7a7w8jFw8DAwMHByc/KwrOjkoR2e3+Gi4mLjJCPkJuioZ2Zl5mdn52Ri4aBg4WIjpaclJGNjI2UmpaXk42H","hoOFh4mJiouXl5iYkY2Ki5KUk5afo6evt77ExMnIy8vNyr6wpaSknpyanp2dmJ6nmJiYmpqWmKKmrbOwrrCwtbS2r6aelo+IhYN+eXl1cnNwbm1wcXFvd35+","e319fHp8f4CAhISDhIOEhYyapKaqqaajpKKkqamnp6mrqKOkp6yur7C2vL/EzdPKxMrLx8LDw8bCxMDAvLe6wca8trW3s7KtrKenpaqusLCpqaeisre6ur/A","w7+2sLG2uLe7u7vCwb27wMfLw8DCw8LAw8bKxsCyp5GCenuBho2RkZGRk5ehp6iloKCgnpmUj4uHg4aGiZCRkZaVj4+PmZ2fmpeUkY2MiImNjIqNlZaal5WP","iYmMjo+QmqOnqq+6xcvKx8zQ0MW5raWkop2fn5yen5ucnZydnJqYmJudoqKnqKqoqqyvsa2mnpWKhX96eHd1c29xcW5sbXFxbnN7f3x6e318en5+f3+ChIOC","g4WKkp2pqqijoqGhoKasrq6vsKmlpKivtLa4v8XJyM/Zz8nKzcnHx8bFwcHBwcC2uMHHuLW3ubWzr6ypqKmtr6+wqaejpLGyuL6/wMDEuLKysrW3urm8wsXE","w8PJysG7ur+9wcPFxMC6saWWh4F/gIuTm5yWlpmZmZ6loZ2foaadk4qMjoaHiYmMh46SlpSUkJWepaCXmpqZlI2LkZCMjZCRlZWXk5CNiYmIjJeipqeorsHL","zs3Q19O/sqieoqCboJyfnpqamZiYmZycmpibmpqbnaCjpaioqa2qoZqRiYJ7d3ZzdXZzc29yb25wcnJ4fH97eXp6fn58fHx5gICAgICFi5iap66ro56goZ6j","p6ytr62rqKiqsLW6wsfLysnS3dLIxsnIxsfGw8LDwcDExMDBvre1uLm0sK+qrqupqa+ts6uoqae1t7y9v7/DyL+2tLO1t7y5u7/ExMPGyse6trS7vsTGyL+7","uK+nnpKNh4aMlJ2im5mZlJSaoZ6cnp6lpJWNiImHh4eHhoOFk5GQk5KSk52fl5OZnJuTkZOPjJKNj5GUlJeVl5SPjYySoKmrrq+0xcvS0tfPva+loZ+fm5yf","nZybl5OSk5SVmJeZmZiWl5Wam56fpKmvq6Gak4iBfHV2dnZ4d3Zwb25wc3d2d3x9fHt6fIKGgH15enl9fHx9g4eNnaGtr5+bn6GeoqeusbCzs7KwsLG6vsjM","zMvR1N3XysTHxsXExcPFxcPAwsjFwru1s7C0rq6sra+urKioqa6tq6qqu7q9vcDCx8nGxbm7uLm6u7u/xsPCyMnIvrayucPGycrBubavp6KZlo6LkJWanJ6f","mY+SmZ6amp+dmpyYjYeJjIuHiIeIjY6Pj4+NioqTo5eRk5aal5eWkZCUj42MjZCTlpiWlZaVlp+nrK6ztMHJ0dDQxLavpZ6dnZuZm5yamJaSkJCOkJaTkpOU","lJOVlJeXnp+mrqujmpaLgnx1cnR2dHd1cm9uc3Z4eHp8e35/fnt/fH99eXd6fXx6fYd9iJWbpaein6Ojnp+mqrmxt7u5ubu+w8TJy8vQ1Njd1srEwsLDxMTE","xsbEw8TJxL+9uLWxr6+urq2rr6+qqKeoqqyprLW7urzCwcXGxb2/vb6/wLy8wMHAxMfMyL+5tre/yM3Jw7i1r6mhnJaPjI6QlZmcnZWOlZednJmdmpaYnZSL","iI6MioqJjIuIjo2LiIeMk5+clpWXmJmbnZeTk5ONiIuLjI6VlZubm5yio6ursrS+xczOzL2yq6SenJqcmpuamZqYk4+LjY6UlZCNkZCRk5SVlpqfpquqopya","joN8d3Nxc3d1dXJycHN5fHt7fXp/goKDfn5/gXx8e356en6FhIqalp6gop+fpqKdoKm2t7e8wMG/w8fHx8fMz9jW29fKxcDEyMfFw8jHxMXGxMPCv7y5tLGy","sbGvra6tq6qop6mrqae1uLu+vr+/wsK1ubrBwb+9wMDCxMbIysS8vbu6vsfLw8C2sKunpZmRjYqLj5CSmZ+Sj5STmJuanpyal5mdjoqJiIyJi4uKh46Pi4aG","jZObnpydpKOin6Cen5WVkI6NiIyPk5mboqiin6Sqr7K8wMjJysi5r6mlop+dnZ6anJqXlpOPjIyRkJOOjZOSj46SlZmYnqWpopmSjYyBd3RycnN3dXR0dHd3","e31+fX1+fX6AhIqDi4ODf3yBgH1/gomQlpucn5ydmZqcoq2xwbq6vcLFxMTFxMfLzs/W1dnWzcTCxMvKyMnHxsTCxMHCwsC9vbq4sbCyrq6sra2vqq6mpqOe","tbi7u7y8wMHEw7m7vcHAvry+w8TGyca+ubm0t73Iyby3t7OwqaGVj4qHhoqKkZuZj42QkZqcn6KgmJGVm5GHhYiMioyMiIeMjIaGh5KXnaKgnqWopKKkp6Od","lI+PjYiJj5CZoKOnpKWpr7W7vsPGx8bHu7OrqKWlpqGdmpmcl5iVk5COlZSVj5GUkpGRkpSXmpukpp+XiYaFfXR0dXR0dXl2d3h7fH57f35/fX9+fHqDg4GF","goF+goSAgYKHjZSamZiYl5qVmqGwu7+/wsPHxcbFw8PJzs7My87R1tDFw8XEycbGycrHxMC+vb+9v72/tLKwr7Cwraqsq6mlpaaloba5uLq7urq/wMG9vL/B","v7u7vsPCx8rIvbe1tri/ycu+ubi0s6ylm5SMhIGGhoqVlJCMj5WcnZ+ioZWMjpWTiIuMj42Mi4uFg4SHhYeSl5yjm5ecqa+rqaiem5WRko6NkJGXmZ6joZ2j","qK+zu8G6vcW/w724tKuoq6Sjn5qYmZeVkJGOkJOZmZSXlZSRj5CRlpqgpqidkouBfHt1c3V4c3Z6d3p7fX58ent9f36AgH5+g36BgH59goWFhoWEi46VmJmU","jZmbl5ijrri9xcfHyMnGxcXEyc7MycvKz9TPxsHBxMjGy8vJy8rBvr7Av728vrO0rq+wsrCura2po6GjpqO0trq4u7m5u7y7ubu8v7+7ub/ExsnOzcK3s7a4","wcjLwr68t7WxqqCVjYSEhIaLk4yNiYuUmJqanaCWio2Sk4uKio+NkY2Kh3+AfYKHjpWcnZiYqLi9vsa/qpqUlpOSlJiYm5iXl5mZnaersLnAsrbDvb+/u62s","q6ilpJ+amJmXko6MkZGUlZWWlJaVkpCQkZecoqqtno+FgHx4dHN1c3h5e317eYB/fXt8fH5/gH+DhIOCfXx+goCChYmKiI2PlJialJKWmpebp7G5wsnMxcjK","ycbCw8vKysfMy8/VzsPAv8PFys/OysvOyMPAv8C+u8W3tbSvsbW2srCxqaSho6OesbW4tbW2u76+vby5t7i8vb6+xMfKy8zKv7e5usHJysS+vLm3t66lmI+J","h4mKjpaMiYaIjpKTlJmelouOl5KLiIuOjo+Oi4qGgX6AhYyUnpmZpKidn6KtxMmsmpiVlpqcn52XkY+Qlp2mqbG3t7K0wL+8vryvsbKuq6CenZual5KOjZOW","lZeWlpSUlZOUk5aYnKOorJ6RhYN8eHJzdXR4fIB/gH17e3l7fX59gYWHhoeGgn59fX18gYmMjYuOjpOUmpqWlpaVmaaxt8DIz8vLzs/JxcbKy8vMysjP2NDJ","xsLBxM/RzsrLzMrIw72+vb2+vrazsLC2uLm0sayoo6Wim7GztbW2tr7AwcDDwLu8vsG+wMLHycvP0cnDvr/AyMzGvr28u7WwpZ6WjYeKkZOakImFg4iNkJGX","npmOj5uXi4OIiY6Li4qOj4iCgIeTmqKan56Okpebp7THv6mco6GXlpKRkY2NjZeco6mwtra0tby6t7q7s7O3uayjnZicm5KSkpWXl5eVlpaZmZWYk5aWnKSm","qqqekoiBfnZzc3Z2foCDfoF/fXp6en5/en+Gh4iIh4SBfX19goSNjY+PjI2Sl5aYmZaUlZmhrLfCyM/Oy83Pz8fIyszOzsjCzdPPzMXBwcXIzs7HyczLyMLA","wb6+vr27t7Oytbm7tbGuraimpKSxsbWysrS5vcLGyMnEw8K/ubvAxsnKztTTx8G/wMjNzMbFvrm4rqShmI+LjZKXnZaIhIOJiIeMkpqci42ZmYyGhYmMiIaL","kJeSiYWIkZ2inqOSiIuQlp2pvbi2o5ydmY+Njo2LjY6TmqKqsLS7t7m9wLa3tbSwtryzp56amJiXk5iamJiYmJiZnJqWlpaYnaCosK+qn5eOiH53cnR5fYN+","gX18fHt7eX+Bg399hYSGioyHhYB/gYWKkZGPkY+SkpaSkpKVlpeZn6qzvsLJycfKztHNy87S0M7JxcvRzMzFw8HFxsrHxsrKy8jEw8XEwcDBvrq2r7K5uLKw","ra2opKSktbW0tbS2uL7ByMzKy8vGwLq7wMXHy9HX1c7EwcPGz8zGw8C2saikoJqSkpCQkZabjYiEhIOHio+ZoI+NjpGLhYOIh4aHjZSWk4qFhpSgp6OhjIOI","jpOXoressaWXmpaTjIuMio2QkZieqa6yvL69u7GytK+qqayytq6mnZmamZWYmZeYmpqampiYlZSYnZ6rsrm2raWbk4h/d3JzeX+Af318fnx7fX15d4CGjoSF","hoqNiYmIg4KEiJGSk5aWk5aVkI+Pk5mbmp+mrbm+w8jHycnOzMzP19TQ0dLQz83IxcDBxsnJycrJzMvKxMbDwb2+wcO8urKxs7Sxraurq6SkpLKytLW0uLu9","xMnNycnJyL+9vMTFxsvQ1dTMycfGyM/Mw8G+ubCqop6XkY6RkIuRmJOOi4iDhYuUn5+TjZOPh4SIiIeCh4+UmJOJh4uToKapoYmFjJaalZ6po6qslpuWj4mN","jo2Rj4+Xn6mutL/CvbywubazqaenqrOuqaGcmJmYmpuXmJqamZmalJGTmaCkr7y+urCpo5eNf3V0dHyBfXx9gYJ/gIJ5c3V7hYyQiomGiomIh4aHhYeLj5aX","l5aYmZOOjJKVnJ2eoay2vsTKycbGy8zNz9jX2N3b09HLyMfExcbHycjIyMzIy8jGwb+7vsPIxb60sbK2s62qq6qlqKivr7S2tre/wcTJysjHx8PFwsHEw8PG","zdXWzcbFydHYzMO/vbm1sKegmZOPi4uKipSck5GMhYSLlaGgl4+QioGGiY6Kh4aLkpqckpGWnZ+lsaWPi4+apJuYnp+ptJmZl42Hh4mMjY+RkZqlq7XAyMS+","wb68urWurquxrKmkoJyam5yZl5aVl5iWmJWRmJ6jqrS9wby3sKuekoN6dXiAgYB6fIaHhISIeXFzd32Fj42KiIiLjImJh4iKjI+UkpiUmJmVkI2OkpianaOs","tL/Fx8bEwMXM0tXb2tzf39fPysvIx8jGzMnLzcvMzc3PysHBvr3DwsfHtrGzt7Ourayrp6amsLC0t7a3vMHGxsTFxsXGxMbFx8LDxMvW1c7IyMjJ1dTCv727","urOrop2Ui4eIjIyVnZiPiYSGi5WcoJySkYqEiI6OjIqNjI+XoJ2WmaKdnqyylo2MmqGgnJicrLSdlI6Ff36EiIiMj4yTnae0wMzNx8C+v7++urS0ua+oqaCd","m56fmpeYmJWUk5aTlpyjqrG4wsfFwLewopaHe3h8gISKgX+JioaIg3p2dnl5gIuQj4uJjpCOjY6NkZCNkJSUlZaWlJGOj5CTmaCmsbi+wcPDwsDHy8/a3Nvd","393T0c3Mx8bIyMjJztDQzc/OzcnDwb/Avb7Exbqvrq2vr6yqqKWjo7i4trm5u8PFwMTDwcXFxMTFxcXFyMnP1dTOycjGyNHWx7y6vbe4p52clo2GhYmMjpia","joWCho2Vm6CkmI6Hh4iNh4OMjo+NkZ6flpidl5miu6OTl6Cin5uWnrOvm5GLhn9/gIaJi42NlZyms8HL0cvEwcPCxsfCvsG6r6mknJ2cn5uWlZiUlJOUl5qg","qbG3vMLGxcS/tKadi4B5eICHjo2Eg4eIiYB3dHV8foaMkI6RjY2Mj42PkJGUj5GVkpKUmJWRkJGRj5igqLG5wMDFycfDyMzQ1dvb2tnZ08/N0MnGxsjIy87P","0NDSz8/OyMXEv7e3vsC9s66rr62sqKSjnZ21tba7vb3Bw8TAwcHCxcjFxcTCwsjLztHV0cjFw8PM1s29ubq4u6efoZmQhoOKioiSl5aTjZCXnaSinZyUioaF","jIOAiY2NjJOZnZugoJ6aoLS2nZ+lpp6ZmqW3p5qTj4iGhIOGhoyNj5SdqbO9ys/NyMjJyMvOzczLw720r6ejpqKgmZyalpaXmpufpLK6vsLFxsfGw7mono6C","f3+BhYuNjYeDgoeAdnJ1eYKGh4uMjYyMjY2PkpGRkZGTkpOSlZmXkpKVmJmdp663wcTGxMnLys3Q0tPV2dzZ2dLS0M3KxcXIyM3Oz8/R0c/NzMnHyMK3tcDD","vraurq6sq6ulnpmZsbG3u729v8HNyMTAwcTHxcPDv8DExczP19bNx8G9y9XQv7q8urWtqKGek4uGh4eMkZCUmJuan6WjnZmalZGMhoqJhIuJi46Rlp2kpaSj","oKKpwberrayfmqezsKKalY2Gi4iJh4GFjJCVm6WwusLKzMfGy8zS2drV0tDPyr62srOvramopaCjpqWnrLS7wsXIy8fIx8W7q6COiIWAf4OHjImFg4SHiHlz","c3WBh4qEi4qHiIiLj5KPjo6Oj42PkpWbnJWUlp+lqK2ytsDKy8fO09LT0dPV1dja1dLR1dXNycTFx8zKy83O0s/My8fFxcXCuLnBxcG1rq6rp6uqp6CXl7Gx","tbm9vsLA0dDNwr7DyMjGxL+9wcLHz9bX0MjEv8nV2Ma+vru0sqqnopmMiYmOko2OjZSVmJyjnZWRlpeUkIqJiYeHh4qOk5ieoqOio6WprbXHyL+9tLO0sKOd","nZWLhoaIi4aEiIuMkJehrLjByMnKxs3T2N/j4NzZ29jPx8K/v763tbK0tLW1sba9wMHDxMjMys7Lvq6fk4qFgoKDhouJgIODhouHenh7goqFhYWFh4iMjY+R","jI2JiY2QkpSZnJ6dm56kr7K2s7jDzdPNydTb2NfW2Nvb2dXP0dfV08zGxsjHx8vLz9PNycPAwMHBv7m7wcbBta2vq6eqpqOgoJeysrK3vsLDwcfAztHBv8XK","yMbCvsTBxszR2dbPzcbI1ePQxb67trWupqGbkY2Plo+Tjo6RkZSVn5yTkpWXmJWOjYuIh4uKj5qcnZ+cnJ+op6e3sr7GyMW3rqajnZSOiYN/hoeEhYmEho2V","n6a0vsLFy9DR3ODh7ebg4uDc29LKzdHQzMfFwsK/vbi7wMTFwb/Ex8jOzsS2opiLhoOFg4KEhH6BhYaKi4mIh4aFhYaIh4mNkZKSj4yMiomJlJiXmpqbnqSq","r7O3uri8w8/b0snS3N/e2+Dg3NjW1NPW1dPPysfExsfIy9HPycS+vby9vrq7vsHGv7mvsKulpaSinZ2dr6+vs7i+xMG6usnSzr7GxsjHxMnFw8fM0dnb1NPQ","zNXc28jDvMC/tKmkoZyZmqGQj5CPkpCSmp6Xk5CQmJqYlZCJjI6Qk5aampuZm5mhn6CwpqqusL24sKaioJmNiImFf4KHhYWIhYOIjJScqbe/wsfT2d7h5+/q","5ejp5eLZ1tTa2dnSzszNycG9vr6+w8HAxsXJysnBsqCajImHh4N9f4F/g4SJioqJhIaEhYaGiIiIjJGUlI+Ok4uLi4+Xl5mXmJ+nsLq9vcC9v8fM1NjV1d3l","5N/l4tzU0NDR09HQzs7HxcTFyMzT0sjBvrm8v723vMHCxsG8r62qp6Wknpubm7a2tra2usC+s7bEztPHwcXHxMXKyMfJzs/U3d3TysTI1dfLvbjCwry1r6up","opuhmp+TjpSXl56amJOUlo6RmpSRjoyRlpaXlZWWlJibmZmcnZ+ipqi2s7CloJiVi4uKiYGFhYaGg4WEhImIk6GxuL3H0djf5Oft6OXo7e3k2dbV2N/e2c/L","zsvFwbq6vsG+vMXLyMa/uK+hm5GKiIeEgH6Bg4WHiIiKh4iEhYGEh4mHh4mQkpONjI+Rko+PkZGSlZibpLTAyMfHxMbLzc/W29ba4OPn5+LZ09DOzMvLysrL","y8fCxcTHyc3Jwb6+vry+ur3Cw8C/u6+sqqiko6CcnJy5ubm4ubu+uq2ywMnP0MPFxsfIysvJz83O09zf18/FwMvWy7u5wMTEvLm3sZ+al5ydopaRl5uem5eU","lJWKjZCUj4yPj5GUlZWUkZCVlZOVmZeZm6Cmsq6spqGXkYyMiYSDhoeIhoODgYKFhYuZprG2xM/X2+Dm5ebk4uru597X1tjd5d/SzM3LysS9ub7Dwb+/xcrC","vLOpnZmVjoqHhIJ+hIiKhYKDiYiGhYaDhIiHh4KEio+Ui4mNj5CSkI6Sk5aWl6Owv8fJy8jM0c3O1tza297e5ujk3NTQ0MzHxsTEyMvGxcbBwMPFxcG+wL3A","wb7Bxse8u7evsq6rpqSinJycubm5ubu6vLiqsL3GyMvJwcbGycvLyc3O0dXZ2drc08bHztLJx8PFx8bHw7GnoJ2Pkpmin5ianJaRk5abh4uPmI6JjYyNjI6R","kJKQkI+Tm5GTlpqeoquoq6qilo6Nh4aFi42MiH+Ag4OChIeHlJyos8DJ0dbd39/f4+Lm7Ojg2NXX2Njc2s3NycjGwb3Bx8XEwb7Av7i0rrKxrqSckoJ9foWJ","hYWAgoKEgIOEhoSDhoaGhYeNk4uMi42Ojo2QlZaXl5ifrbvJx8bJzdDSzdLc5eXi3t/j5t7W09DMysbBwMPFx8jMycS9wL/Awby6vL7DxcvEura2srSxrKml","oaGcnLm1tbW7vsC3rrC2wcfK08DCwcPLycnLzNDR0dHY2dvWz83V2tTNzNLU18i4sKmmkJOXo6ucl5iVkJKYlZWMlJWSjoyMioeKjZGRj4yOlZOTkpWWm56l","o6arp5yRjImHjI2MiYV/f4SFhYeIiI2Yo6u1wMrS2Nvc3N/j5OXn39rW09PQ1dzQz8fKycTAwcPCwsG9uLa5u7ysm5qYn6KQfYeBgoWFgn6BgH6Ag4SBgYSG","hYeKj4+Rj4qKi4yLkZmXl5mbnai2x8rFxsvS1dTW4+jp5t/c4OLf2dLPzMjGxsTDx8XL0NHOwcC9vb6+ubu7v8PHxr26tLC1sqmloaCgoJyurq6utrrCu6yt","sbrEy9DBvcC/w8XJysvO087L0djb3NfU2eDh3t7l4d3VwritqpecoK2yppyblpOSlpiUlJWXlpCNjI2Ih4qNlJCOkJCOj5GVl5mapqKjqKummI+NiY6Qi4eD","gYKFhoWGiImPmaKrs73H0Nnb29jd3+Hi4+Pa1NPY2tnS0c/PzMjExMG/wMLAu7GrsLqfk46MjpCWoo1/g4KCf3x6enp+gYOBgISMjIyNkZCNjo6IhomMjJCW","mpiZlpqfsMDIyc3U2Nzd3uTl6OXd1tre4dzSz8zFxcfExMjIydHSz8TDwby5u7u5ub/Aw8LAvLGsr66ooaKgoKCgrq6urrS3vbmsrrO7xMzPxbm+v8HDxcjL","z9LNyc3Q1tve29/i5Ofs9fTt4s2/saqpo6u8ta+gnpqUk5SUkJOQk5OVkJCQjIuNjZKTlJKLi5CTlJeUmaCio6WrppiWj42LiomFg4KBhYWHhoiLkJSkrrbA","yM3X19XW193h4uHh2tXQ0tnVzs3Nz9DLw8LDwsLCv7+yrrWkkImGiouMjpqbgoWDgH14eXZ4fH6CgoOIjI6NkJGPjI2OhoWHjZGSl5iVkZOYm6i4w8nL0trf","4uHk4+Xj2dTU2N3Y1M/JyMfHycfIy8vQ0c3Ev7+7uLi7uLe5wb++vb6zq7GtqaOgmZmZma+vr6+3tru7rKu6wcbLzsu9wcPGxsnFys/SzsrK0NPZ2uHg4eLn","8PP6+uzWxry2s7e3tri1qaGgmJSTkpGSkJWXmZaRkpSTkZKSkZSMi4qOjJCPj5SZnZ6gpaObk42Ok5GNiYaCgIOBhoeLiZGZnqy2wszU2NfT1dTZ4OLe39jW","0dLU1M/KysvOy8jExcTFv72+urizlIiHhYWFg4yWoouFhIF/eHl5enp6en+Bg4eGjI6QjYyOjIqGiIuSlpiXlJCUl5untLrBytHa3N7f3+Hd2tTP0tPV09DR","zMbDyMfGyMvPzs7Jwbu5u7q4t7q5tb7Av7u7sKqnqamhnpiYmJivr6+vu7q4u66uwsXHzcvOu8DEx8nKyMjN083JyszP09ba4N/f4+zu9/rx2tDIxL27u7m5","ubOmp6GXlZOSkZGVm5ycmJWVlJWQj5GPi4qLjo2MkJKTmpianaOkn5iUl5OSjo6NhoCBhIqKhIuXl5ynt8DL1d7e29nX29/k3uHZ083KztHV0MnKycjIx8TC","wL27trO5sY+Eh4qLhHuHk6qSiIaCfXt6e317ent+gIKChYiKjouNkY2NiYyNlJaal5OSlZadqLG2u8TN1Nja3dzb2dbTz83O0dHV0s3Hx8bIyMrMz8/NysG8","uLe2t7a7vLu7v765tqqloaeroZ+fmJiYr6+3t7e9vMG9sb/HydLQ0768xcXIycrIzdHLycjMzdDV2dnb3t/l6O/48trUy8nFwcLBwcG9raqnnZeTlZOSlJmb","nZqWlJGQjZWRl46MiI6QkJGVl5uYmZifpqWhnZmOi4mIiIyHhIiSiImSl5meqbG+vs/h6erg4d7g49ze087IwcXM0NLIxsXDxMPDwLu6tq+rsKmNgYSIiX98","f42okouIgoB9f3yAgn+EhoWGhoKFh4yLjZKOjpGQjJOWmZeRkJGZpKqxtLzAy9DS19zX0tHSzszOz9LX09POxsXIyc7MztDOx8PBv7q1t7e4vr26vr/Bu7Ws","oaGlqJ+cnJyYmLW1tbW1vb/FyLTAyMzT2NjKvMHBw8TGyMvRzcTFys/R0dTV1dve5OXr8/PZ0MnFwcHHyMjKxrayrqOdm5iXlZiWlpWVlZSRiouQipCRjo+O","kJGPmJqbmZmcoKOoqamZkY6KhYSLjoOIkpONkpqbn6eyrK++zs/W6ejo4+Pd2NHPycPEys3PzMfCw8LDvry2s62po6Wqh4GAg4B+foKSpY+Ni4mHf35+goWK","i4yNiYmHhIeKiomQkpGUk5KVl5eXkpGTnKOqsrW5wsfP5Ovv6N7Kxc7Q0M/V2NbRzcjJycvQ0M/PzMO7uLy6ubm2ubm6vMDCwLu0rKKgoqWdmJiYmJiwsLCw","sLq/wsm9ucDH1t3c1sS+vsPFxsfLzsnCwsbM0dTT0dXa293i6O3y3szHxsLFytDT1M/BvLOrpqCfnZyYlJOQkJSNi4aGkI6Rk4+OjIyKjpSZm5iamp2iqa6t","nJiRi4SGj5GMiY2Rj46UmaGqsJ+isbvDxdji6efj4NXOzsvJy8vJyc7KxcHHyca5vLGsqqCbqpaBgoaBfoKKpJySkJCOjIJ9foOJj5GTk46Mi4iFg4SHjpOU","maCalZmbm5qVlJukqLK5vcLO3tfP1Nzk48rJ0tLQ0NPW19HNysjHzMvLzs7Bt7Kzubu7uri5ubzAwL29s6yknqCjm5aWlpaWsLCwsLC8wcLLzbq5v83U1d3M","x7zBwsTHysrJwMDDys3Pz9LV1dja3ujs7ubNyMvJytDV29zYzMS8t66npaOgnJiVk5CTi4uIh4yPjY6Ok5CLio2Wmp2cmZuhoKSsqZuTj4aDh5GSj4yNjY6P","kpWdpKWWlJ6vuL/Q3Ojj4d7X0dLPzMvMzM7MyMfIvr7CwbWqq6yuoJunmomIiImQnKOWl5WWlY2EgYSGho2UlpaTkpCOh4eEh4uRlZyin5+foaKcl5iboamz","usPM3M7GyM7U2uXcyM3Pz9HY3dnPysrJysnHyczPxbmwsre5ury4uby/wsC+vLamoaKdnpublpaWlrCwsLu7u8HGyde7ubzDycra1dHEwMPIxsnKyL+8vsXK","0NDQ0dbY3ODo7uvn3MzR09TW2uLh1tDIv7i0rKWgn5+fm5iSkI6OjIeHjI6Pi5KPi42PlZ+blpaXnqCkqamWkIqChIeSlo+Ii4uPjo2TlpibmpSXoqaxv8/i","6uHh2dXV083Mzs/QysXEwbOytruvq7Svp56bnKanoJugopqQm5aYlIqDg4OFhoiMkpidmpSTkpGOjYqJkJieoKKkpqmqpp6coKixt7zI2tTHxsbJ0NDY5MrL","09fa2NXUz8zKy8jKx8nIycG7urm4u7u9u7u9wcbEvrexoZ+jnZqZmZmWlpawt7e3t7e+x8jOwbu4vcLG1tPY0cTAxsfHy8rDu77Eyc3Ly8zU2t7e4ujm5efh","19jZ2uLp39bTyL20rqmhmZifnp+cmJSPkYyHhouLjY+QjpCSmZuVlpSTlJqco6apmpKLhIaLjpaOjoyMj42Jj5GQjY2JiYqRn7TM3uzm39vV0tXTzs/Q0MjE","wcCrqq62sqyjn5ylmJaVmp6bmZOWjouNiYyCfn+DhYSIipGYnJuVl5iUlZiQjpKXnZ6hq7O3s62op6istLnB0t/KxMHDxMfM0N3M0tbZ4d/YzsvMzMvIysjK","y8fHw8K/vLu6vry6vsHFyLy6q6Ciop2Wk5OTk5OTt7e3t7e3vcTK1MS1srK9w9LJzdHNwMHFxsjPzcK+xMfKzMzP1N/j5uHf4+Di6O3n4uPj4d7c1se9squl","oJeUmZuYnJ6ZkY6MioqKiYyOjo+RkpmfmpGRk5SYmqGmqKKUjoaDj5KSio2NjIeIjZOOh4eEhYWFi5SuwtHi5d7a2NXY2tjR0dHJwbq2sKetq6ion5WZopOP","j5CUlJCTkIaDg4iFgH6DhoaHipCTmJyalJWVlJmcmJWRl5efqbW4vbqvqaeprru+ydvdzbu6xsTCys3kzNjb4OHb18vHycjEwsjKzM/NyMfFxcXBwL+7u77B","x8S6t6igpKCck5OTk5OTk7e3t7e1tbW7w9TQuaypt8fNxcXN0sq+w8fIzM7LxMTHycvP1tra4Ofp5uHh4ebr7ebg4dvU0dPMvbSqoJ2VkpSTk5mdmpOOjY+W","k42Nj5CWjoyVnJmYk5WSlpqfoqGeoZ2XkpaWi4iKioeChIqOjIaAhIeKho2Vp7jD0+Hh39vW2NvZ1dDNxby1sKihnpeUmKSinZeTj4+PkJCRjoqHgYGEiIOC","ho2LiYyTmJ2dmpOSkJCWnJuZkpCWnqS0vb67s6uprLC5vs3ez8XAxczEwMrP4cjU2NjY2NXLxsbAv8DCxcvQ0sjIyMTEx8TDv7/CxsfAuLSin6Wil5CQkJOT","k5O3t7GxsbGxubPJ1sW0rbXFy8LFys/Uxr7CxMjPzMnGxcTI0dfV0tji6+3p3uHp6eTd2dnY08nOzsG3qqCfmZWRj5CVmpmRj5KRj46RjY+Rl4yOk5eUmZSX","k5Wcn6aZk5WZnJmalpeKh4ODfoGHiomCgISJi42PlqGqtMXV5eHe19fV19bTyb60qqKblJCOi46UmZuZl5SWk5KRj4iEfn+BgYSHhoiNkJKSmZ2dn5uVk5CQ","kpianpaTl56mtr/Bvbavr6+1u7/M58XAw8TKxMfM3tnH0dTW1dPPx8LCv8LAwsTL0tDKycrEwsTIx8LAx8m/ubevn6CkpJSRkZGRkZGTsbGxsbGxsb2vudK8","xLOxvcfBxsnO0s6+v8PEy87MyMLDxc7SzM/U4enx8OPi6ero39TR0dTLy9DFvq2oo5uVlI6Nj5eVk5qYj4mJj42MjZGOjJGXlZmVkpSXmqOll46Kj5CXm5mc","kYmFhIKFiYiJg4OFjo6PkZmYmqa3w9Xe3tra1NbWz8e6rKGZkYqIio2OlpeYl5OQkpWYmpCHf3x+eXx+g4aJkJKUmJWam5qbmJWUkJGWnJ+Zk5ifqLq+vL22","sLK0t7q9zebGxL/Aw8bGzunKys7R1NLNy8XDwcLEw8THyMzOyMbJxsG/xMrGxcXCvrWzrKSlpaeWlpGRkZGRkbGxsbGxvb29uKnFtcrEtLO8vsbLz9PTxr2+","wcjNzMe+wcbN0MvL0tnm8fHr5Ojy8OHZ09LQ0MzHycO4rqedlZGOi5CTlZugnZiJi4+NiYqRl5CPl6CZlJKUlpuop5qNh4eJjZOVnZSRjYiJjI+QkIiHhouN","kZKSkpOaqLS/zNvb2NXT0czBtKuckouHhoqNjY+Tk5CQkY2Rmp2Rhnx8e3Nzd3uBiouLjpSTlpWZl5SWlZCRlpugnpeZpLG9xMXEvLe3ur2/wMje0cHCv8XI","y+Hd0M3PztHSzsfEwsHCwMHDx8jIycTCxcbFv8PLysW+vbexsKmnq6ygl5eXkZGRkZGxsbG4uLi4uLqovLG0xcezsrzFy9DS2dXDvL7Ax87NxcXJys7ExMzU","3ujq6+3q6ebi2dHQzs3My8jCv7Wso5mXkYuNl5ianp+amZORjYyQkpSYnZyipKOZl5ukpqCYioiDhouOkJeVlpKNjpKXlJORkY6NjI2LjI6NkpqlsL/O1tbW","1tLHvrKmmpKPiomMi4mOlJWRkY2MkpaakomAf3t4cnJ4f4WGg4eJj5CUmZaTlZORj5KUmp+fnKGrt7zDyc7HwsDAv7/E2eDFwcLK0d7a0c/QzMnJzs3FwMHB","wL/Cv8LFxMfBv8LGxsbLz9DHw7y2sbGnqKqxnZeXl5eXl5GRuLi4uLi4uLi+s6+7q7XFwqyxwsrN09ve0MjGv8PKzszJysvPw8HJ09rl5ebv6+PX1dfNzMnH","yMrKxr24r6ebmJeQkpebnJycm5eSjoqMjpOUk5SWm5+gnpygoqGdlpOIhoSFiY6XkZKQjo+NjoyNkI+Ri4uGh4iKioeMmqW2xtDR0tPQxLqwopiSjo2LjomI","kpSLi4mIi5CWl5KNhoF/e3Vxd3uBg3+BgIaOlJiXk5KSjo+Rk5mfm5qfqbG6vcfV1Mm/vcDDw87j49TS3uLXztHRzcvJxsvHxcHAw8TExr+8wMPGwsDDxMXG","xczUxsC6s7Oxqa2wrZqal5eXl5eXl7i4uLi4uLe3t6ywwrCvvsSyqrrGyc3U0dHKys7Cx87S09HR08vFydDa3ODl6u/t1c3QyMrHx8PFxMS6s6uknpqXlJGV","mZydm5yZlYyLjY2Rk5OWlpqbmpucnqKgnZSRkIyGhYeMjZKSj5CQjImGiIuKj4eGhYaEiIqGiZCcqsDJzM7Kx761qqCYk46Ki4qEiI+WhYWKhImNlJaPj4iB","fXp6d3x/g4GFgIGHjpOVkpKVlpORkpigoZueo6mzusDJztbRyL29xMbK0N/j497a0c7Ry87MzMvGwsXFwb/CxcS7uLq+xMbHxcjKxsnOzcK6tbOys62usKya","mpqXl5eXl5e4uLi4s7Ozs7OrrbqurLbBxqyzv8nNx8HLzsjPz8XL09TX19nbzMnQ19rc4uXw6d/R0cXHx8fDwcLDvLKnoJiVk5WVlJaXmZmbm5aNi42SkJGV","lpaZmZyeoKSjnpqVjoyQjYqGfIWPjoqLjI+OhYODg46IhIOBgYSHjImLlqC2w8XHxL64r6adlpeNiIeDgIaJjo+NiYSKkJOTi4eGgHp6eHx+goOFg4eIio+T","ko6Ok5iYmZqhrKWjpaeqs7zCzc/Pzs7EvcHIysjIz9LS0NPKyMzOz83KxsbGxMG+wcC+t7W5usHEyMfLzc3O0cm/tbOxsre0tK2lnZ2dnZ2dl5eXuLOzs7Oz","s7OzsqWyrqizu8G8rrrDyLq7xMzLzdTMytHQ1NbZ39jJydDT19/m8Ond0s7Jx8jIyMTFxr6zqJ+YkpOXlpSWlZienZqWjo2QkpKVkZOTlZaZn6CclpKSj4qI","i4mFgHl+i46KiomOko6GhYWIjIqAhYKEioiLipCdr7i9wr2zr6aemZSPkIqLgn+ChoiJhouHjJGQjYeFhoN9eHh8fYGDg4WHiIqSk5eWk5ueo6Cnrq6traux","tLvFy83PzszQx77AxsfIyMvLysbKxcXMzdPNycXGw8O9vb/Du7Wytbi9vsPJytDQz8/DuK+tr620s7OxoqKdnZ2dnZ2dnbOzs7Ozs7Ovr6+jqreprbe/xrKu","u7+2t8DGysXN1svRz9HV0tbe0srLztTf6ezp2dDPy8jLzMzLy8nCurCmmpiWmZSSlJecnZ6bl5GMjpKTkpCQk5SZnaCdko2NjIiFg4SDgH6AhYuPjpGTkI+O","iYWFiYqGgYSKhYWIiYmOmKars7KupaOblJGPj46LjYeFgYOHiIeIjZGTkIqGhYiFfXp7e3l9gX+FhoeJj5aZl5yiqK2wub24tLOzuL/Dx8zMztHT1svDvcPG","xMbFxsXFwsbGyczOzM3Fx8bDvb/CwLy2s7K3ub2/wsTMztHGvrevra2rsrKysqOjo52dnZ2dnZ2zs7Ozs6+vr6+vo6S1r6eyu8LArLO8tK65xMnEytPUys3O","0dHT297XzczW3ujq6d7Rz8/MzM3R0dHNxsC5raSenZqZk5OWm5ubm5yUjo2PkJCRkpWXm5qbk5CLi4qFfX9+f4KCfXqBhoGKk5yWjo6KiYqLjIiIioODh4iH","i4+aoqWpo5yXlpGNjY2Njo6RioOGh4WEiI+TmZOLiIiHgX16fXx5eXt/gISEhoiQnKOlq7G3vcvIwLy6uL3Ex8vT1dHQ0tnRxsLEwr+/w8PDxsXKx8vJysjF","xcbHxMHBwb68urSyuLi5vMHBxczNwLmztK+wrrO0t6mpo6Ojo52dnZ2ds7Ozr6+vr6+srKyiq6mjqLa+x7Kwv8Kss8LLv8XL18fL0tDP0tbc3tjR2OHj5+ng","1dLSzszO0tjW1dDLw7qwqqSdmpmWmJyal56fmpOSkZKPkpSYmZmWk42LhoaGfnp9e3qCfXl4eX+Ci4yRnZaRjIyIio2UkIiEg4eIg4eLlJudnpuWk5OOioqK","jY6VmZGHhoaEh4qPk5aWjI+KhYF9e3t7ent8fX+AhIGEipaerLW9wsnUysXCwsPEycvO1dfU0tLV18zGxcK8u7u9wMnK0MnKyc3Mx8XHx8TCwb65t7m2tbq7","ubzBw8TMxrm5tri0s7G2trinp6ejo6Ojo52dnbOvr6+vr6mpqampoaOpmqKzucbDscLNuLHAzsXDzNbOyNDNzNHW1dbY19ve5Ofl4dbTz87JxszV2NjV08vF","vbKsqKagnJqal5WdoqCUkZGSlJSamZaSk42KjIeHgXp5fHl6eHV4eHl6fYKKj5edkY6OjYqKi5CIgYKFiYiLkI6TlZSQjoyNjYiHhoiPk5mWhoeHhYWLjZGX","l5KSiYN/e3p7eXh8f39/fICAgoaQm6a6xczW28rGyMnFycvP0dbY2dPU1NLOycXGv72+wL/Dy9HNycrKzMXCxsXDxMK9uLW3tLa6uLm8v8XGzcK4ura4tbKz","tbWypKSkpKSko6Ojo52vr6+pqampqampqaafrKuksLzFzrS7zs6yu83IwszO1MfJzsnO0dDQ0NHW3eDm6OXb09LMxsvOztLW19XPzMW4srSyq6WdmZWVmKKf","l5KPkZKTlpSRjYuJi4qHf313dXZ2fG9scXN4dXl/iZGVnZCJi42GhoqMioeIiYiHi4+OkI+Qi4yLiomMioaNjo+Rl5OJiYqKiY2Tmp2VjoeDfoF9end6fn9+","e3t6gISGjpSlt8PT4OPNycrLyMvMztLX2djY2dfO0NDKxsXEwcHDw8bKz8vFwsTCwL/DwsG/tLGysrK3t7m4u8LDys/DvLG0t7Our6+1paWkpKSkpKSkpKOj","qampqampqampqqqqoKO5p6u8xMm+sMbUvrjEy8HIz9HHxcfKzM7OytDV2drc4O7w3tPMxr/J0M/Q19vc2NPMwLO6wLaroJaWlpeenZeQjY2Pk5GOjYmHhIWD","gn57eXh5eHpsamdtc3F3f4iRkJeVi4uNhYWFh4uKi4+KiIqRkY6NkY6MiImKjoeJiY6QkJGUlJORjo+UmaGflI2HhISBfH19fHx9e3p5fYCGhYiVqbnI1uPm","0c7M0MzLz9XW29bX2NzWz9XSz87HxMfKx8jHxMfJycTExcXBwcLAurGtr7K0tLSztrq+wsnMxLuusrazr66us6Ojo6SkpKSkpKSkpKmpqampqamqqqqqqqOj","u7Kpub/Fzre5y9O8wMfCxM3Qx8jIycvMzsvU1tnf2t/h5+LRycK6ws/S0dXb3tjRy8a8vsrGtaWblZiWl5yZkY+PkJCOjIqKh4F/fnp4d3l6fXh7bG1lYGpw","eoGFi5CYm46NjouGhYiLioqNjIuKi4uNjpKMiISHiYuKiIuOkI6NjpOXlZeWmJmdnZeMh4SDgX1+f359ent6eXp+gYGFlKe1wtPk5dPOzM7Py83S2dzb2tvb","1tfY1tjUz8rO0M7MzMbFx8rHxcfHx8XFwrewq62xsbGvsbO4vr+6v724s7GzuLWvsaqqo6Ojo6SkpKSkpKSpqampqaqqqqqqqampo6i9qK7Cx83HtMbSzL/J","wL/K0M7Lx8jLz83O0NbV0t7e5N3Zz8nEvLvI1tXT1dnY0dDOxsPIvbutoJmWk5SYl5SRkJOSj4uIhIN/fHx6dnV1eXlzfnNtZF5hanaBhIaNlZ6Wk5OMiYeH","h4uOjpCPjouJi5CRjoiDgYiHiYiJjo2OjI6OjIyNj5GTmJ6bj4WFf3x/gIKBf36Bf399fH+BiJaks8DP5OLSyczOzcrLz9TZ3+Lc2NfY2dra09HKz9PT1NPM","ycjIyMXDxMfGxcS5taytsLSzsK61u8K+vMK8trW2sbW0sbimpqajo6Ojo6SkpKSkqampqqqqqqqpqampqaSiubOnusjIzcPBztHKyMO/xtDOzsjFxs3LysrM","zdHW2eHm28zFwru6w9fZzcvT1NLV08q/vcPEt6SemJiWm5uWkY6QjpCMh4J+fXt6fHdydXuDgoB0bWVeXWBsd36DipGalpqWj5CKhoSHj5STjoyMiYiNk5GN","h4SGiYeKi4yMi4yNjImHh4mNkJeenpSHgn58fYGAhoaEgYSDhH5/g46crbnF097j1s/P083KzM/R093f2dbZ2dbV1dDMyszP1t3d1tXMzcnEvsDCx8fHvbWy","rrCzsrGvs7q8x7+7vLe1tLC0srOtraampqajo6Ojo6SkpKmqqqqqqqmpqampra2tpajAp624wMLNwsvP087BwMbRy83KxMXGxcbHyMzP1tna2NfNvrq4v8fI","0tfLzc3Mzc7Eubq9vbmwop6am5+el5GQj46MiYF+fXx7eXp6eHt9gYGAfHBoYWNlbnZ+gYiLlZKXl5OPjIeChpGUkpCJiISHi46RjoyGhImJjY6Njo+LiYeH","hIeGhouVmZ+ajYR+foKFhIqJiIqIhYSCgouToLbFzNHZ39/a1tbTyc3T19nd2tbb3NbPzcvJzc7N0N3c09Ta1MnEwsDBxMjOzL23tLCssLWzsrS5wry4try7","sLSytLG1o6Ojpqampqajo6Ojo6Sqqqqqqampqamtra2traqpuLijqrq/zcbIztXX08jL0MvQzMLDxMHGyc3P09XY2NLSz8S4vL/JwcXR1c3KysrHv7e2u7m6","u7OnoZ6gnpqUko6KgoF9e3h2eXd7fX+DhYWHhIiGenFrb3N5fYCFk42RlpSTkY2Eg4OOkY+Ni4iGiIuNjomLiIOIjo2MjI6Ni4aFhIKGhYSJkJWXkpKJiYSF","iouLjIyLhoaEh4+apa+9yc/R1Nre4dvY1tTT297d29rZ1dPNycfHxsvLzs3E18/T2dfJxb/Aw8DCyc7CuLOvrK+vr7K2wLu0s7e8u62wsbSxqKijo6Ojpqam","pqajo6Ojqqqpqampqa2tra2tr6+vqKfBqKC3vcXNv87V1tPMwM3V09DIxMbLzczO08/U19jSz9PLv7q8wru+yNPRysfEwr26tru8vr28tqyloZ6Yj5GRjYF5","d3d3eHl6e3t/f4GFhoyNkJCEfXp5eYCFioiEi5WSkJCOiIWGi46JiYiKioaJi4qJhoiJioyNjIuLi4mIhIGDhoaDgY2PlZaWlo+KiI2MjY6NioiIh42XoKiy","wczO2tja297f3Nrc2dvb19PS0c/KysPFyMfLz8zMy8nP0tXVzMK+vsG/vsLIxLmzsq+srK6wt8O4tLW8vbqzsLKysqKioqOjo6Ojpqampqajo6mpqampra2t","ra2vr6+vr6ikt7ujq7i8xb/I0NjTxbvD0dbQy8fJycvQ0M7Nz9va1c7NzsS6uLvIvcTPz83DwcDAwMHEwsC8vr+4rKekmpKPko+DenZ1dHl7cHh/d3p9foKF","hoqPkY6LhoCBh4KBgoeLj5GPjIeHiIuGh4eEhYSFiYaFg4WHiouLiY2IiYOGhYKBgIOEgoGIjZCSmpqckouNjo6Pj42IiYuUnqattb/J0szR19bW1dbV19jZ","08vIzc3LzMbBx8jLy8vKysnKz9PQ0c3FvsDCwsPGycS5tbGuqqurtL24tbK5wsO3tbW2tKWloqKioqOjo6Ojpqampqapqamtra2tra+vr6+vqqqqoKG+tKiq","s7y/u83S18q5ucrQ0sjGysDEys3Tz8zZ29XKyMvNx7+5vsbN0czNxcC/wsXHzcfCv7zDxLmuq5+VkpCQg358dnt8fG9zfXh2enx+gIGChImJioiDgoKDhISI","jpOUkY+MiomHg4aBf4GAhIiGhoOGh4qKiImLiYaDhYOCgH+Cg4KAhYqLkJWZnJyVk4+RkZGSkJKXm6KnrrS7w8fHy9bP0M/NzdHS0snCxcbIxsbFyMjJzsjE","wsjNztLSz8/Mxb/DycTGys7KvbOysa6ws7a1sKyss7zFuLi3ubGnp6eioqKioqOjo6Ojpqamqa2tra2tr6+vr6+qqqqqqp+crbu7sbW5wbnJ0dnUxrfCyc7F","yMm6vMLL0dHS29rVzMjL0dHLwr3AwcLPzcfBwsPEzNLSzcrP0cnCt66il5GPjYWBfnp9f4N5dX94e3h7foSDgX+DgoeFhYKFhIWGipCUlZSRjIqIh4KGhX+A","g4aGiYaFh4iIhYWGh4aHgn+ChH9+foGDgYSJiY6SlpaXmJaSlZeTk5SZnZ6jqKyxt7/NyM7My8zNysrMycjCv8PDw8TBxMjJzMrGwcDIzdHS0tLPx8G/xsrH","wsrM0cW/trKwsri6rqqnrbK4u7q9urqurqenp6eioqKioqOjo6Ojpq2tra2vr6+vr6qqqqqqo6Ojn6WyvMW/wsO4xtHU08/EvMbMyMjHvLi+w8zY0dbW0cjB","x8/Q087Hx8nLx8rFwMDDyM/Y09rb29vRyL20q56UkY6Mh4J8e3t/gHt7eHh3e3yEg4F+f3+Af4GFhYiGhYiNjpKSjouIhoiIhomCfX2Bg4eGgYWFh4WDgYCD","g4B9gIGCf4B/gYKGi4yQkpORlJeWmZaXlZKTl5men6OorbO9ysvLysrNy8zJx8TCu7u/w8K8wMLIycfExsbDyMjLzc/V0sbAwMPJxb/GztHJx764t7a2ta+o","qLG2u7O8vcC1tLS0p6enp6eioqKioqOjo6Otra+vr6+vqqqqqqqjo6Ojo6mmrrPGzs/MvcLR1c7P0MfBx8nLysq1u8HK1dHU1M3Cv8LLycvR1NjVz8nKyMO/","xczR1tnf5N/d2M3Ds6qflZOTlI6Ge3p8fn15dnV0dHV5fH58fHl+fnx8foGDg4CHhoyQkYuLhoeJh4WJh4F7f4GEhIGDg4ODgnx9f4B/f31/gIGBf4KFh4mJ","ioyNjI6Ok5STk5ORkZGWmpufpaqvusLKysjJzMzOysXAvrq6wMHAvby/xsXBwMXHycnKyMXIzdHKwcDFyMXDx87Nys3Hw8PBu7GurLO4u7O1u8G5tLS0tLS0","p6enp6eioqKioqOjr6+vr6+qqqqqqqOjo6Ojt7e3qaiuscPK18XDzdLKzNLOxcPCxsTHyb7AytHR0NPPx8LEycbEyc3a3d7Y09HIx8rT2t/e49/c2NfRx7at","oJaTkpSSi359fH57dHZycHBzdHd3dXd9e355fnx7fn6BhIOHjo+LiIiGiIaEiIeFf4GBgoeDgICBg4F+fn18f36Bf4GAgH+AgoaHh4iKi4aHjY6Lj5CMjYyP","kJOXnaKosri+yMjIys3Oy8TBv7m2tby+wL3AwsTCvb2/wcTFyczKxcfKyMG+xsbIxMXIxsfLycTExb2urrC3ur+5vb26ua+vr7S0tLS0p6enp6eioqKioq+v","r6qqqqqqo6Ojo6O3t7e3t7StraivxNLMwMnOzs/T0MW8u77Av8rKxsrSzcrQ0cjCw8bDw8THz9ng5N/Y0c/U2N7n4uPh29va18u7sKGWko2OkY+Gfn16enN0","c3NzcXF0dHJ0d3t9fXx8en2AgH6AhY2OiYaFhIWEgoSGhYSBhYiIhYB+gH98e3t8fH+DgoCBf4B9f4OFiYeIiIWAgYaJjIqJiYmKjI2SmZ2hqrS2vcLExsjK","0MrEwL+3tLO4vsDBwcTCvbe5u7q8wcfNzMrKycXBvsPIxcTGxL/CycbCwcG/sLO1vL23wMC+vLi4r6+vr7S0tLS0p6enp6eioqKvqqqqqqqjo6Ojo7e3t7e3","t7S0u62uq7XIybvDydHT09DLwrm5u73Dxc/T0szIzdDMwsDCwsPFx8fK1d/f2dXU1Nbe4+Lf4NzZ2tjQwLGkmZGMjI6QioB9ent9enV1eHdxcHJ0d3t8fX+B","gHx+f4J/foOJiIaGhIKDgIGEhYODgIKGhYJ/fX56eHd7ent+f3x/gX5+f4GDhoiIiIqGg3+DhomGhImIi4yQkZWepaq0ub3Bx8jLztDMwb69vry3uL3CwsPC","xL23tri6ubzAxMXIzcnBvrq/xMjIyMG7wsTCv8HCv7W4usK4ubq9t7i4uLivr6+vr7S0tLS0p6enp6eiqqqqqqOjo6Ojt7e3t7e3t7TBwcHDr7GsusK6vcbK","0dPPzMrBvL29vcDFycvJxsfMycC6vr/AxcvJx87W3d/X09TU2ODc2dnZ2tnW0sWxopeTjouNjpCIgHx6e3p4eHh4dnJ1dXZ4e31/gICBgYWGhISIh4iGg4OD","gX+DgYSChIeIhYR/fHqAeXd3eHt7f318fX2CgoaFg4mKiIeGgYKChISFhIeHiI2Qk5eYoaiyt7+/wsbKyc7Nx766u8DBvLq8w8bKy8fCu7e0tru/vr7BydDJ","wb++wcLHyMnDvsG+vr7AxsG0v8TAwL64t7e0tLS4uK+vr6+vr7S0tLS0p6enp6qqo6Ojo6O3t7e3t7e3t8HBwcHBw8myrbG8ur3CyM7Ry83OyLy7u72+wsjJ","xMHAxcvHv769v8XNysrN09TY2NPP0NTX1tDS2drT0dPFs6OYkY6KiIuMiYOAe3l9fHl3dnV0cnR3e319fYCBf4KFioSGh4aEg4B/gIGBgoWEgIaMjYmJgHx6","fXd0cnh6fHt8fH1+goSIiIaIiYaFg4CAgYWFiIWIiY6SkZWYnaSstb6/vr/EyczPzsW+uL7ExL+9vsTKzczLxMG9t7S6vr/Aw8bPysG/wMLExMjFvrq8vLy8","v8XJwsDAwsK7u7e3t7S0tLS4r6+vr6+vr7S0tLS0p6ejo6Ojo7e3t7e3t7e3wcHBwcHBw8PJ0rKwtbi+xMfK0MzN0c3Aubq6vcHHx8C7u7/FysW+ubzCy8zK","zM3N09TU0tDNzNDN0tXW0dbTxbWmm5SNiomJiIeHhH14en2CeXV4d3V1eXp9fH+Bf36ChYmIiYeHhIB/fn1+fn+DgYCEi5GQkYmAfHp3cnJ4fHt6eXp+goCE","h4qFiYiGgoB+gIKFiomHjJGWmJ6ho6Gosbi7wMC9v8XNzszJwr7CxMPAurvCys7KysfFwbmys7nAwsXIzcnAvb7ExcfBwby5vbi5ur29wb6+vcG9vLm3t7e3","tLS0tLSvr6+vr6+vr7S0tLS0o6Ojt7e3t7e3t7e3wcHBwcHBw7e3t8rRsrW2vMPEw8rMzc/OyLy4vLzBxMW9t7e6wsrLw7q4v8bQy8nGx8zN1NrUysjN0NHU","09DS1ca5qp2WkIqHhYWFh4eEfnl8c3l8enp3eXl6fHyCgYB/gYKFhoaIiYeCfn57eHp7fn2Cg4+UmJqPhH15eHN0dnt6fXx/f4KFg4iMiYiHiIJ/goKEhoiK","jZGZpKSgo6WqtLO8vsDAvsLHy9HQ0czJyMnGwry2vcjKyMbHxcW8r7G5wMXAwsvDvrq/v8K+wb21uLy8ubW4t7q9urm8ubq2s7Ozt7e0tLS0tK+vr6+vr6+v","r7S0tKO3t7e3t7e3t7fBwcHBwcHBt7e3t7e7x8GztLrDwb/DycnKzs3Bu7+9vb/Fw7y4u73Fzs7Cubi8u8XLysjIydLb287K0NLV1tTNzNLOvK6fmJGNhYCE","g4eJiYmCgIOAgYCAf317fYF8gYOAgYiJh4WFhoSGgn9/fXl2dHd+hZCZn52dk4qFgX15d3h9f4CDhYKDhYCGiYeFhoaAgYGChYWEiJCZqKSkp6mor7m4vMHA","wcPGztLV1tPQytHMysO9ur/FxsPCv8HJxbazs7vFwcHEvre6u77Cvbyxsra5urSytre3u7m4urm5trazs7Ozt7S0tLS0tK+vr6+vr6+vr7S3t7e3t7e3t7fB","wcHBwcG3t7e3t7e7u7jFsK20vr65vcXIyMvOyr69v77CxMfCvru6u8LLy8K4trfAysvIy9HW2tvV0M7Q1NbTzcrNyrusn5iWj4uFhISEh4qMjoqIg4WIiIaB","e35+fn+DiImKjIqGhoWGhYKAgX94eHV8foiUoaWkpJ2TjYWCf3p3fn6DhIaBgICAgoiEiIeIhIKBfoKEhYyWpamtrKyvsrnCwsLGxcHDyc7T0tPRxsbQy8TD","v7m7wcXDv7u7xsnEurW6vb/Awbe2t728vrqvsLK1uLGws7W6u7u4t7e2tbW2trOzs7OztLS0tLS0r6+vr6+vr6+vt7e3t7e3t8HBwcHBwcG3t7e3t7e7rq6u","vbynrbW4ubq/yMjIyszEvL/Av8XJyMW/vLS4ws3OxrO1wb3GyszQ0tXh2dXPz9PU1M/Mzs7AsqKZlpaSjomEg4aLkZCQjo2NkpKQioGBgIGFio2KiYiFh4aI","iYaEgYB/fnt+g4aNlKatrKumn5SKiIV/fX+CgYSDg4OBgISIioyQi4qFg3+Cg4mTobCvtLa1trvDycrHycjExsvNztDN0MLDycK+v768vL/DxL+7t7zFxsO8","uLu/vLu3ube9vbmxrK+ztbavrrK5vLu3uLe3trGxsba2s7Ozs7O0tLS0tLS0r6+vr6+vr7e3t7e3t8HBwcHBwbe3t7e3t7eurq6urq65s6WrsLa3usC/wcXK","zL+3ub3AysrCwsO5tbTEzsu3t7/CvcHFzdPO1tvW1dXX1NPV0cvKw7Omn5yamJWPjIuOkJKUlZaUlJyZmJSOiImIh4qMi4aFhIeJjImKiISAgIKDhYeQlJ6p","srGwr6Wbj4+OiIiHiIiJioqIhoeLjo+OlZaUkouIiY2SnKy6ubu8ubzAxdDLysbHysvKzMfHx8nIwMDAu7q7vb7Dxb++v7q4ubzBv7/Cv7y4uLa1vL63q6eu","s7q2srO0ur25uLa5uba2sbGxsbazs7Ozs7O0tLS0tLSvr6+vr6+3t7e3wcHBwcHBwbe3t7e3t66urq6urq6us72vqaersbSzuLy8wMbAtLS5wMfLwr2/v7Ox","uMPNvre8xbq3ub/M1tzX2tzZ2dra2NHGx7+xpqKio52bmZiWmJuenp6gnp2hn5yZlpCKi4yMi4qHiISJj5CQj4yIhIOJiIqQmJyhrbKzs7Sup52XlpKSkJKT","kpKUkI2OjpGUmJqhnp2YmpudoqezxMDBvr7Bxs7IyMnIysvJyMjEwcHCwL2/wLm6vr+9wL+6uby9u7i9wL/Cwr27tbezs7u8s6qorre4tri1trm6ure3tLq6","traxsbGxsbOzs7Ozs7S0tLS0tLSvr6+vt7e3wcHBwcHBt7e3t7e3t66urq6urq6pqam5u6ihoKatsbK0s7O6w7Wwt7zDycTAvbq0rq20ws2/vca/trm6xM3U","1dnd29zc2tjPysW9rqihpKipo6GjpqenqqqrqKampqSgnpeSkZCOi46NjI2OkpeXmJeRkIyNkpOTlp2hprC0tLS0srCqpKKin5ydnpubmJaTkpKVmqCoq6yn","p6iqra+xt8LNxcHFzc/Ny8rGyMrNxcLDxcHAw729u767vLq2ury7tbe6ubq2ubu9wL28ury6ubW1tbSvrrCztLW4ube5u7q6trOxsbG2trGxsbGxs7Ozs7Oz","s7S0tLS0tK+vr7fBwcHBwcHBt7e3t7e3rq6urq6urqmpqampsbiznZucpaywsK6ysry9sbS8vsbHysC3s66urrTAxczMxsO/wsPK0NTc3dvb3d7XzMnEu7St","rKuusLCssbKztLOxs7CsqKyqp6GamJWSj5KXmJWZmZ6eoJ6bmZmWk5ebl5ylqqywtba4trS1t7e0sbCtrKyqp6CcnJiZm6Kqr7K0uLWytbe9vMDCys3KyMvN","z8zKyMvNy8G/v8TBvsK8tbe3ubayr7C2u7m2srO1s7W3vr69ur2/wrq0sbO3tLGztrW2u7q3tbm8vLqxsbGxsbG2sbGxsbGxs7Ozs7OztLS0tLS0tK/BwcHB","wcG3t7e3t7e3rq6urq6uqampqampsbGqtaycmaCtsK6wsbW7wLO0u8HCxszNw7izsbGutbzEyczLyczJz9bb3Nzj3Nzg1MzEwb64tLKysri+vLi8vr69urm3","s62ys62oo6CbmJicoaGfoaSpp6ajnZycnp2eoqOjqa+ys7W6uLm6u8C/vLvCvL24uLGuqaWioKGpsLW4u8G9uru8wMTFxsrJysXHys7PzszOzsvCuLzBwcDC","wLqzsLSyrqurs7i5s62xtLa3vMC5s77Bv725s7O0tbS4ube1uLy7ubi7vMC9vbGxsbGxsbGxsbGxsbGzs7Ozs7OztLS0tLS0wcHBwcG3t7e3t7eurq6urq6u","qampqampsbGqqqmyqZukq66vsrKztLe2tLm8vr/L1NG/trS1srK3u8DFyM7S0tPa2t3b0tfe2NbLw769vbm4tru8xsbAw8TGxcDAvb23tbOyraqnpqelqq2x","srazsq+oppqan6KeoaarqrG2trW5vLy8t77GyMXFyMPBwMDCurOvsauqsba3ury/v8DBwsTHysrIx8jGxcjKy8vN0c7Kw7u8wcLCw764rbGyr6urrbC1tLSz","t7m6uLvCs7y7vbu8urS0tLq7ubm4u729vry8vL67u729sbGxsbGxsbGxsbGxsbGzs7Ozs7O0tLS0tMHBwbe3t7e3t7eurq6urq6pqampqampsbGqnp6ep7Gs","oqiqr7G0trWztLK2uLq9xtDUy7iwtLGztLi8vsHI0M/T2Nzd3NbO2dLSycK8vLy3uLm/wMbIw8TIycrFwsHAu7e3trSysK+wtre7u7u5vL64sKejn6CioaWp","r7O0ub26vMDAubzAx8rIysrDxsbHvbq3tba4srW6u7u7v8PDyM3KycvKxcfLysfHyc3Ozc/Lx8C6u8DHyMW9tbK0srGus7GxtLm6vsDCvLe1ure1trm6vL28","tbW7vr2+wMLBxcPAwcS+tLS0vb2xsbGxsbGxsbGxsbGxsbOzs7Ozs7O0tLTBwbe3t7e3t66urq6urq6pqampqampsbGenp6enqKos7CrqamtsLe3tbWysLO1","usPIztTJt7KvsrCztb7BxMrO0NDT1dbX09PNz8rAvLi2t7i9v77ByMbBycnFwcHFwcC9vr26uLi1u8HCw7m4uLu+vrirpaSmqKissLe7vr/Av73Awb6/xsfJ","0crIytHGx7y8ubi8vre8vr67vcLHxsjNzcnKx8XDxsjKx8jL0MzMxcLDv73Bx8fCv7u2urm2t7u6tbq/v8bIyce/t7i4srW5vb7Dw7u6vcLEwsHFxsbFwMC/","urq0tLS0vbGxsbGxsbGxsbGxsbGxsbOzs7Ozs7S0t7e3t7e3t66urq6urqmpqampqampsZ6enp6enqKio6i1vLClp6+2u7e3tLCyt7m9xMnR0se3sbGusLS5","wMbKy8bJzcrPzcvJx8vNysC7tba3vcHAxMnHxMXGwsHBxsLAwcDBvr/AvcHIycq7t7i6vsG3sKWlqK2wsrm/xsfHwcDCxMTDwcDGzcbEx8jO0cm8ur2/xMXE","wcDAvb3Dx8bIycvHxsfHycrKyMrHy83KxsPBvrq3vMLDwcDEu7u9vsPBxL6+xMPExMbEvri0sbW2uLi+xcjAwMTJysXCw8THycG+vLy6urS0tLS0sbGxsbGx","sbGxsbGxsbGxs7Ozs7Ozs7e3t7e3rq6urq6urqmpqampqampsZ6enp6enqKio6Ooqra6s6yxuLy7uLKvsra5vMDCyszMxrewrbO0u8DGycPEwcTGx8rDxcXK","zNDNw7y4ubvAw8fHxcbFxsLCxMfEw8DEwsLExMXGycrPx7W3u8PAuLSnqaqwsrm+v73ByMvDw8TGxMTDyM6+vsDDx8/Jyb66w8nHwr+7vcC9vcTFx8fFxsnK","zMrKycrMzMrIycTCvr22sra7wMLCxMC/vcDFx8bBwMC/vb68u7Wvra6zs7W1ub3AxMbJxcHCw8LFx8e8wMC8vLq6tLS0tLSxsbGxsbGxsbGxsbGxsbGxs7Oz","s7O3t7e3rq6urq6uqampqampqampnp6enp6enqKio6OoqKmxtLq3tLm4u7Wvra+yubq9w8XIx8nDurOxtr7BxMbIxcPBxMfJxcXHzMrIy8vLyMbExcbEwMXF","xL7AwcXGycPBw8LFxsnGw8bKz9bJv73AwMG6sK6vs7u6v7+6vMPOxMbGyMO/xMnSvru8wcXFw8bDwMTGvcfAvbu9vcDCxcfFxsfHx8TGwcXMzs/Py8rGwb64","sKuutb3Bv8DAvb++xMXGvLy9u7y8vLiuq6mssLGxs7G3w8XHxsC/w8bExcjCvLzAwLy8urq0tLS0tLSxsbGxsbGxsbGxsbGxsbGzs7Ozt7eurq6urq6uqamp","qampqampnp6enp6enqKio6OoqKmpr6+ys7e2traysaussLa7vsDAw8XIxMbAuLfCxcfIycvKyMTFyMjKy8zJycXKz87Lx8XHw77CwcG+vr2/w8bDvr7AwsfG","xcTBx83N0c7FwsPCurSxs7i6vr7Ew8HGxcbGyMjCv8XHy87LyMvGwsTDw8PDwL3Mvbq4u7+/vsHEw8THxcHAvb2+xcrQ0crMx8S8t7CpqrS3u769vL69tLe/","w7q4uLy9vLm0rampq62trK+0usDBwMDDwcLGxcbFuLi8vMDAvLy6urS0tLS0tLGxsbGxsbGxsbGxsbGxsbGzs7eurq6urq6pqampqampqamenp6enp6enqKi","o6OoqKmpr6+usrCxs7Wzsqysra6wtrm7u8DExcTBwby/x8fDys7My8jExMPFx8jNy8nFycvSzsXFx8G+u768wL+9u7q+wLu6vL3DxcfCwMXIyszJx8XDwby3","tLazub69wMPBvL7Aw8TEwcLHyMnKyc3JysPBwsLFxcG/wb65t7u+vLu/wsPEwb26uL65usDGzs/OzsbBvLewrK2ztri7u7u/vrO1wLu4u7u5u7y6ta2pqq+w","sLC1u7y8ur/EyMLFw8XJu7u4uLy8wMC8vLq6tLS0tLS0tLGxsbGxsbGxsbGxsbGxsbOurq6urq6pqampqampqamenp6enp6enqKio6OoqKmpr6+urq+wrq+x","sLCvrqyprLCzt7rBxsfEvbm6u8DDw8jPzMnGxcbFw8TGyszKycfN0M7Hx8PCwLu9wMC9vrq7ub2+vr+9wMPHxsXExcfLysnCwcC+uLSztba9u7+/wby8vb+/","wcLEyMfJy8jLy8bDxcHBw8S8vb/BvLm6vLy8v8LFwbu3s7W4t7i6wMjNysrEv7y2r66vsre4ury7vr++uLq3tre6vb26trewrKuvrrK2uLm7uri8yMjHxMTM","wMC7u7i4vLzAwLy8urq0tLS0tLS0sbGxsbGxsbGxsbGxsbGxrq6urqmpqampqampqamenp6enp6enqKio6OoqKmpr6+urq+vsK+vrq+qq62rqq2ssbO5vcHF","xcC5sre+v8HDx8vJxMTFxMLDwsXIzczKzs7NxsPDw7++v8K8uLi6urm8vcLDwsPFysvJxMfHysvPxr++u7i1srO1u7m6vL6+vrq7vsHEx8bHxsbHzcrGwsPF","wMPBu7m7vry5t7q/v76+wr21tLa2uLW3vMHKysfMy8K8ta6vra+xtLW4ub2+u7a7uLi4tbm6t7e2tLCtrrG3tK+1ubWzusXJwr/ExMTAwLu7uLi8vMDAvLy6","urS0tLS0tLSxsbGxsbGxsbGxsbGxsa6urqmpqampqampqZ6enp6enp6enqKio6OoqKmpr6+urq+qqqqsrbGwqaipq6uvr7C0uru+wcTFwrewtbm/wMPHxsTB","xcXFx8XBxM3Qzc3OzMfHxMLAwsTDvrezt7i6u7/Dx8jBxcbKysbIx8jNz8m/vbq5tbSytbe6ubq+v8G8vsXJyMvJxsXIys3LyMPAwsXDwbu3uLm+vL6/wsK+","vMG+tbKztbW1t7zEyMjGx8vHwbmzsKusrbKyubW3vLq4tri6uLSzs7W5tbKvrbK2rqyssbe2trjAwb7BxLOzs8DAu7u4uLy8wMC8vLq6tLS0tLS0tLSxsbGx","sbGxsbGxsbGuqampqampqampqZ6enp6enp6enqKio6OoqKmpr6+urqqqqqqqqK6xr6ilpqmtsLOztre5wL+/wsa6sbK2t7m/w8K/w8TBwMLCvcDGysvOzsvJ","ycjDwsLHx7+3srK2ur3Aw8rLxcPFx8nIy8zLzdHMxMC5ureys7K3uLq6vb6/wL7DysnHxsXFys3NzMjBwcHFx8W+urq7wMC7wMPKxL28v7aytLW2usHDw8jM","yMXDxcS/t7GtqqqvsrW1uLi4trW2t7axsLa5t7a2s7S2tLGuq7C0trK1tbm8x7S0s7Ozs8C7u7i4vLzAwLy8urq0tLS0tLS0tLGxsbGxsbGxsbGxqampqamp","qampqZ6enp6enp6enqKio6OoqKmpr6+uqqqqqqqqqKimrammo6iqqq61tbm5ubq7vr/AvbWztri5vcPDwcTEvsDAvbq8vcLIyMjJx8nKyMbDxsS/uLO0ubu+","wsLGycXGxMXIycvPztHSzsnDvbm4tbW1t7q7vLu8u7y/w8fDxcbFxczNzszKxMHAw8TFwcPBwMLBu77Fz8jAvL27uru9vcDCwsbIzc3FwMTFv7m3rrCsrrO0","srW5tra4uLiyra20uLi3tLa6ubaxrqqws7OztLa4xa+vtLSzs7Ozs7u7uLi8vMDAvLy6urS0tLS0tLS0sbGxsbGxsbGxsampqampqampnp6enp6enp6enqKi","o6OoqKmpr6+uqqqqqqqqqKimpq2ooKKnqqmrsba5u7u7vL28u7y/vLm5u7/DxMXHxMC/wb+8uLu7w8XExcfIyMnGxcbCwby3tbq8wL/Aw8THycbIy8rN0NHR","z8zHw7y6t7W2t7m8v7y7vrq6u8LExMHHzMnLzs3My8jFxcbHyMbExcXJzcbEycfFxcC8urq7u7u+wcPFx8zNysXCxL68trWvrq+wsra4u7a1trezr6yusre5","u7i9vreyraqvtLextLa6v7+vr6+0tLOzs7Ozu7u4uLy8wMC8vLq6tLS0tLS0tLS0sbGxsbGxsbGpqampqampnp6enp6enp6enqKio6OoqKmpr6+qqqqqqqqq","qKimpqaoqKChqKusrbCxubi3uru6urnAv8HCwsDCwsXHy8nFwMPDu7m4vb/BwcLEx8bIyMfGx8XDvb28vMDAwcLAxcrIycvNzdPX1NHLx8TAu7m3uLi3vL6/","vL69t7m5wcPCxcfN0NDPzM/Qz8zNyMzMycbIyc3MycvHyMTFwLu8u7q6vsLEx8rJyM7Lx8fAvLi5tLaxsre5ur66trOysa6rr7K3ub6/vLe1sK2utLW0s7S5","vr6/r6+vr7S0s7Ozs7Ozu7i4vLzAwLy8urq0tLS0tLS0tLSxsbGxsbGxqampqampnp6enp6enp6enqKio6OoqKmpr6+qqqqqqqqqqKimpqaoqKCgnqWtsbOz","trq3t7a6uLe5vby+wsjGxcPEx8nJyMHAwcG9ubnAxsLBxMbBxMfGyMfExsLAwMPCw8XCxMPKysjJztLS19LPzcfHxL65t7e6ubu6vL6/wLy9vL7Cw8XGy83T","0M3S1NDKwsXK0NTMysvKzc3Ny8rHxsG/wL67vMHIxcbIxcLHycvHxcG9vru8uby+vLu+vrWwra6qqa6wtLfAxby2sq2rsbS1tra3uLi+vr+vr6+vtLSzs7Oz","s7O7uLi8vMDAvLy6urS0tLS0tLS0tLGxsbGxsampqamenp6enp6enp6enqKio6OoqKmpr6qqqqqqqqqqqKimpqamqKCgnp6iq7C0t7m7u7u4tba4t7q6u77E","yMjFxsnMysTAvMTFwr/AwsPCv77DwcPDxMTFx8PBxcjIyMjHyMfKysvJyM/P0dLSzcvIyMbAubS1ubu6ure8wcG8v767wcLMy8zN0dHT0dPWz8rT2NXZz8/T","1NPOzs3MycbGwsfFwcPFyMrIxcDAxMTKy8nHxcLBwcG8v768urq3ra+qqaitsre8v8C4tK+ur6+vtbW3urq4uL6+r6+vr6+0tLOzs7Ozs7O4uLy8wMC8vLq6","tLS0tLS0tLS0tLGxsbGpqamenp6enp6enp6enqKio6OoqKmpr6qqqqqqqqqqqKimpqamqKCgnp6ioqirr7a4uLm3tbS3u7u8vLi9v8XEvsXLz8vIw8HExsfI","xMTCvbi7wsXEwcXDwcHCw8XKx8XJy8zLzsrLys7Nzc7R0dHNzczIvbi2s7a6ube5vMHCvb67vr7EzNDP0NDS09jT0tzQ0Nbez8nMzM/S08/Ky8rKyMPGxcTE","xsbIycbCv8LFx8nIxsS+wcK9vLm7tra2uLCtq6eorrK4uLi4tbOrrKyutLa3s7O6uri4vr6vr6+vr7S0s7Ozs7Ozs7i4vLzAwLy8urq0tLS0tLS0tLS0sbGx","qamenp6enp6enp6enqKio6OoqKmpr6qqqqqqqqqqqKimpqampqCgnp6ioqioqLG4t7a0s7W5ury7vLu8vb6/vb7Ax8rIyMjIx8bIysfFxL67usHExcTAwMHE","w8PEx8TCx83N0NPUz8zS1NPPzszOzczMxMC+u7Szubq6u7u+ubq6ub2+xMvKztHT1djQz9LQxsbKzcvLx8rP0NXVzczMy8jGyMXDw8XCxMTFwsHAv8HGw8PB","wLy/vry4t7m3tLayra2pr7Szs7CytrOvqKqxsrW8q6uzs7q6uLi+r6+vr6+vtLSzs7Ozs7OzuLi8vMDAvLy6urS0tLS0tLS0tLSxsZ6enp6enp6enp6enqKi","o6OoqKmpqqqqqqqqqqqqqKimpqampqCgnp6ioqioqKittre5tbO3vb68vLu5vb6+vrzAv8TFxMbMzMzKy8fFw8HAwL7CwcLDwMC9vsDDw8TCwMTMz9DZ3NrT","1NjX1dLNzMzLx8S+vry4trW5u7q/vru3trm7wsXHyc7T1trRzc7SycC8wMTGzMjL0tbb39bQzs3MzMrIxMbFwsDExMDDwcDAv8K/wL7BwcTBuri8u7a2s7Cu","rbS1s62ssLGwrau0tbO5rq6rq7Ozurq4uL6vr6+vr6+0tLOzs7Ozs7OzuLy8wMC8vLq6tLS0tLS0tLS0tLSenp6enp6enp6enqKio6OoqKmpqqqqqqqqqqqq","qKimpqampqCgnp6ioqioqKitra+1uLS0uLq9vLu5uLzAvrm8wMPDwsHDx8rMzcrGxMTCw8PCwMLBwcC/ur2+wMHAwsPHzMrKz9fZ19vb19XTzcjJxsPDv724","uLWztr27vLu1t7i6wMLFw8fO0tvWzMzLzsm/ucDCxsnDx8zW2t7a19jS0NDVzsrJw8PAwcTDwMDEw7+9v8DAwMTGxb28u7y5uLOwr7K6uLGsq62srq21uLey","ra2urqurs7O6uri4vq+vr6+vr7S0s7Ozs7Ozs7O4vLzAwLy8urq0tLS0tLS0tLS0np6enp6enp6enqKio6OoqKmpqqqqqqqqqqqqqKimpqampqagnp6ioqio","qKitra+vtbSztri2u7q3t7q7vby4vby+wsPCw8fJy83JxsXFxcPBvr2+u7y9vry9vbu9vsHEyczLxcbL0dXf29jRz83LysTEvr+6t7Gxr7a5u7y7t7q6vMHG","xMPFyNPa18rJxsLCwL+/wcPFvsLFzc7V09XW1dHS2djPy8fGw8G/xcLCyMvGwb67vsPHycW+urm8uby0s7W6v7uxq6qqq7K3vLWpqa2tra6uq6uzs7q6uLiv","r6+vr6+vtLSzs7Ozs7Ozs7i8vMDAvLy6urS0tLS0tLS0tJ6enp6enp6enqKio6OoqKmqqqqqqqqqqqqqqKimpqampqagnp6ioqioqKitra+vr7S0rLK2t7i5","uLi8vby8vr69vsLDw8DHx8jJycjHycXBv727ubi4uLq7u7m5vL6/v8TLz87Fxs3T29nX09LNzMrHwbu5uLGvrq60tr27vLm5u73Cw8fKycvS19jRzM3DxsbA","wMHDwcC7w8fL0c7Q0NHR0tfb2M/KycfFw8PCwsnOx8S9vb2/wcbHwrm3uby5t7W5v8TAt66wsrW5vLarq6mtra2trq6rq7Ozurq4uK+vr6+vr6+0tLOzs7Oz","s7Ozs7y8wMC8vLq6tLS0tLS0tLSenp6enp6enqKio6OoqKmqqqqqqqqqqqqqqKimpqampqagnp6ioqioqKitra+vr7S0rKyssrO3uLy7vLy+vsHBwLy9v72+","wcHHxcTHyMzGwsHCv7m5ubm7vLm1t7i7u7jAxczPy8rO0tbZ1dbR0M3Kx8C5tLOzrq6usbW5vbu6ubm+wMjIxsXDxc/b297c0tPRzMe/w8XEvr/Ey8jM0M3Q","0NDW2tfOy8zLx8LAwL/CxcbFwr++vr2+xMO9ubi8vLu4v8TFwb23t7u/tK6traurqa2tra2urqurs7O6uri4r6+vr6+vr7S0s7Ozs7Ozs7OzvLzAwLy8urq0","tLS0tLS0np6enp6enqKio6OoqKmqqqqqqqqqqqqqqKimpqampqamnp6ioqioqKitra+vr6+0rKysrLKvtbi6uLe6vb7BxsS/vcC+vMDCyMTHyMnNysLAw8O+","vLu4ubm5uLW4uru+v8fO08/PzM/S1NPU1tLQysa+uLOytbGtrKuxtLa5vLq2vcO/wcLCwcLK1NXX3uXm18/Hwb7Aw8HAwL/Dx8zLzs7O0tLSzcnLy8bAv8DC","v8DDwsXEwMG/vsDBwMC4ur2+vsLGxsTBxcW5tLKyra2tq6utra2tra6uq6uzs7q6uK+vr6+vr6+vtLSzs7Ozs7Ozs7O8vMDAvLy6urS0tLS0tJ6enp6enqKi","o6OoqKmqqqqqqqqqqqqqqKimpqampqamnp6ioqioqKitra+vr6+0rKysrKyvr7C2trS0u77BwcS+u8K9u7q7xMTFx8XFysvIwcPCv7y5urq6vr27ub6+v8PD","xsvN0NDX08zQ1dbQzcvIwry2sbWyra6vr6+ytLm4uru/u7y/wsDAyNHPy9Pe2NXTzNHFy8vIxL+6vMLExczRzMrOy8zKyMjEv7/Aw8DEw8LDxMbFw8C9vr+/","u728wMLDzcvJxcTAvbe3sq2tra2rq62tra2trq6rq7Ozurq4r6+vr6+vr6+0tLOzs7Ozs7Ozs7y8wMC8vLq6tLS0tLSenp6enqKio6OoqKqqqqqqqqqqqqqq","qKimpqampqamnp6ioqioqKitra+vr6+vrKysrKyvr7CwtrCvtLzBw8TGw8a5wbq9vsPCxcfExMnNx8XAwby7vL65t7y9vr2/v8PCusLFzczS2dva0tHW1M7I","xcG9t7SysK6urK2ssLa7uru6vMO8v8HEx9DQycjK0dXQ1c7LyMDAxcbGwb/DxL/DycrIxcTFyMvHwb26v8nKysjBxMPGzcTEvLu9wMDBwMPDx8rLxsTDvr63","t7eyra2trautra2tra2urqurs7O6urivr6+vr6+vr7S0s7Ozs7Ozs7Ozs7zAwLy8urq0tLS0np6enqKio6OoqKqqqqqqqqqqqqqqqKimpqampqamnp6ioqio","qKitra+vr6+vrKysrKysr7CwsLCwsra8v8HDwcLCwL67vb25vMLGxsPGyMrIxsC8vLy/vLi8u7u9vsTMyMDAwMrLzNTZ1trX0tLMxcPAv7q2s7KztLKvrbK1","u7y7ubm/xcjJzc3QzsvHx8jLztPOyMW+wMHCvL3BxMbEwsPKxcLCxcjLxsO/vsPIyszIx8TGxMLEwLy7u8DBw8HAxcfFx8PBvr6+t7e3t62tra2tq62tra2t","ra6uq6uzs7q6uK+vr6+vr6+vtLSzs7Ozs7Ozs7OzvMDAvLy6urS0tJ6enqKio6OoqKqqqqqqqqqqqqqqqKimpqampqampp6ioqioqKitra+vr6+vrKysrKys","r7CwsLCwsrK2u7y8wcTDw8TAvL28ubvCxMTExsXGycbDu7m7vry4uL69vLu5ucjJwLy/wcXIy8zR19TPzMTAwLy7t7e2uLSzs6+0t7m7vLi4vsPIyszN0c7M","ycfMz83OyMfDv76/w7i8vsDIxsTEx8fExMXFxsTCwsHBxsfKzMPFwsjEx7zAt7W4vL7AvcLAwcLBwb6+vr63t7e3ra2tra2rra2tra2trq6rq7Ozurqvr6+v","r6+vr6+0tLOzs7Ozs7Ozs7O8wMC8vLq6tLSenqKio6OoqKqqqqqqqqqqqqqqqKimpqampqampp6ioqioqKitra+vr6+vr6ysrKysrLCwsLCwsrKyu7u5vsHD","w8PBv73AvLq7wMDAyMbGxcbHxsC7uby9vLq9vLq5u77By829vL/Cw8LFzNPRzMzHwcC8urm3ury6ubi1s7e4uru4tLjAxcnMzM3MysvIyczKxsPDwby5ube3","uLa8wsPBwsTGyM3Ix8K/wMLDxsXGxsfDwsLGyMLLvbS1tbi6uLu8vr28vMG+vr6+t7e3t62tra2tra2tra2tra2urqurs7O6uq+vr6+vr6+vr7S0s7Ozs7Oz","s7Ozs7zAwLy8urq0nqKio6OoqqqqqqqqqqqqqqqqqKimpqampqampp6ioqioqKitra+vr6+vr6ysrKysrLCwsLCwsrKyu7u5ub68wcHEvr3Gwr+7ur+/wcTJ","y8jFxcfHw7+/wr6/vMG8vb/AwcHHzc3GwcHFxc7Oy8nIxsTAwb6+u729u7m5t7a3t7i7ure5wMfLzM7OysnFwMDFxMG9ub2+u7Sztre0ur/EwrzCxMfJx8bA","vr7AxMfLx8TGxcPExMbExLy0srS9uLW3u7e3vLy8wb6+vr63t7e3ra2tra2tra2tra2tra6uq6uzs7q6r6+vr6+vr6+vtLSzs7Ozs7Ozs7Ozs8DAvLy6uqKi","o6OoqqqqqqqqqqqqqqqqqKimpqampqampp6ioqioqKitra+vr6+vr6ysrKysrLCwsLCwsrKysru5ubm8vLe9u7u8v727v72/vsDEyc3LxsTIxsbEw8jFvru/","wb+/v7++wcPIyczPzsvLzMzIxsbExMO/wL+/vr+8urW3tba4ur27vcTKy83Qzc3Hvrm4vMG/ure5t7ezsbW4uLq/xb6/v8XOycbFwb6+v8HFysjExsTExcTG","wsK+uLWytLWvtbGxt7y8vLy+vr6+t7e3t7etra2tra2tra2tra2trq6rq7Ozurqvr6+vr6+vr6+0tLOzs7Ozs7Ozs7OzwMC8vLqio6Ooqqqqqqqqqqqqqqqq","qKimpqampqampqaioqioqKitra+vr6+vr6+srKysrKywsLCwsrKysru5ubm8vLe3vbW3ubq3tbm9wcHCxsnIxsLDxsXFwsXLysS8vcLAvL2+wL+/w8fFyczM","ysvLxsLDxcPAwMLEvsDDwLu6u7q3t7e7v8HFyczM0tLRy8XCvri5ubm1tbOzt7q+v7/CxcTIxcPGycjHw8C/wL+/w8jFwsHCxsbGxsnHw7u2s7Owq6uxsbG3","vLy8vL6+vr63t7e3ra2tra2tra2tra2tra2urqurs7O6r6+vr6+vr6+vr7S0s7Ozs7Ozs7Ozs7PAwLy8o6OoqqqqqqqqqqqqqqqqqKimpqampqampqaioqio","qKitra+vr6+vr6+srKysrKywsLCwsrKysrK5ubm5vLe3t7W1t7S1tLGzt7zAw8TBxcfFwsXEwLvBxsjExcjGxMC9v8DAwMDBwMTJycfLyMLBv7/BvsLEwcHC","wcC8vLq6t7W1usHExsfM0NHT1tXQzMi+vLm5ubi2t7m6wMLEw8jK0MvGxsfHxMLAwsS/v8LFx8TDw8LEyMrHxsO+uraxsaursbGxsby8vLy+vr6+vre3t7et","ra2tra2tra2tra2tra6uq6uzs7qvr6+vr6+vr6+vtLSzs7Ozs7Ozs7Ozs8DAvKOoqqqqqqqqqqqqqqqqqKimpqampqampqaioqioqKitra+vr6+vr6+srKys","rKywsLCwsLKysrK5ubm5vLe3t7W1tbS0tbGurbK3vsTBv8DDwsHBv7y7vcPCxMXKy8nExMTDw8TDv7/CxMbGycfAwcDCvsG/v8HDwcG/v726vLu0usDDxMXF","yczNztbb3N7YzsTDwLy/wb68vsLBwMHMzc3MysTCwsTEw76/vrm+xMXGxMTCw8TFxMO/u7m5sbGrq6uxsbGxvLy8vL6+vr63t7e3t62tra2tra2tra2tra2t","rq6rq7Ozuq+vr6+vr6+vr6+0tLOzs7Ozs7Ozs7OzwMCqqqqqqqqqqqqqqqqqqKimpqampqampqaioqioqKitra+vr6+vr6+srKysrKyssLCwsLKysrK5ubm5","ube3t7e1tbS0tLGxrqyvtLrCxMG8v8DEwL26uby+wMPHyMfHw8DEw8HEw8PBwcLDwsLHw76/w7a3v72/w8LBw8TByb/Cxb3DwsDAxMfN09je3eHj39jW08vG","ysnFwr7Aw8bIxcfIx8rKxcHCxMLCv767vMHGxsfGwcPDxMG+ubm5ubGxsaursbGxsby8vLy8vr6+vre3t7etra2tra2tra2tra2tra2urqurs7O6r6+vr6+v","r6+vr7S0s7Ozs7Ozs7Ozs7OzqqqqqqqqqqqqqqqqqKimpqampqampqaioqioqKitra+vr6+vr6+vrKysrKyssLCwsLKysrKyubm5ube3t7e1tbW0tLGxsays","r7C2v7+9u727vby7ubi5urzCxsXEv7u7vLq7vMDBwcG/wsvPx8C7vr+4uru+wsbBxMfIzLm4usHKwb7BxcrKys3Q0NbV1NHNz9LR0c/Pzs7Kw8HFxsPEwcbH","y8XBv8PBwMG+vr/DxcTGxcfDxsXBwbm5ubm5sbGrq6uxsbGxvLy8vL6+vr6+t7e3t62tra2tra2tra2tra2tra6uq6uzs7qvr6+vr6+vr6+vtLSzs7Ozs7Oz","s7Ozs6qqqqqqqqqqqqqqqKimpqampqampqamoqioqKitra+vr6+vr6+vrKysrKyssLCwsLCysrKyubm5ube3t7e3tbW0tLSxsaysrLCwtra4uLm3tri6ubW1","t7e7vb+/v7u4ube5ubu/v8LAv8LMwMLIvLy/vLzAwsTEw8THxsjGyMbIxcLBv7/Dx8PFx8fJzczKxsXFyMnHxsXLysO9v7+/vbu9w8PCwL/Bvr/AwMPBxcnJ","x8fIyMTEwcG5ubm5ubGxsaursbGxsbG8vLy8vr6+vre3t7e3ra2tra2tra2tra2tra2trq6rq7Ozr6+vr6+vr6+vr6+0tLOzs7Ozs7Ozs7Oqqqqqqqqqqqqq","qKimpqampqampqamoqioqKitra+vr6+vr6+vrKysrKysrLCwsLCysrKyubm5ubm3t7e3tbW1tLSxsbGsrLCwsLa2uLS6ura3t7a0srO4uLq7u7q4u7e3t7e9","vcO+vsC+wsG/u7m+vr68vr3Av8DExsbHxcHCxsPFx7y6w8HDwr/AwsTEw8LDvsDEv8C+w8XAuLi5vL+6vL29vL2+vb2/vLq+wMTHysfDwcHExMHBwbm5ubm5","sbGrq6uxsbGxvLy8vLy+vr6+t7e3t62tra2tra2tra2tra2tra2urqurs7Ovr6+vr6+vr6+vr7S0s7Ozs7Ozs7OzqqqqqqqqqqqqqKimpqampqampqamoqio","qKitra+vr6+vr6+vrKysrKysrLCwsLCysrKysrm5ubm3t7e3t7W1tLS0sbGsrKywsLa2trS0urq4uLa2s6+xtbm9u7q5urq2s7G3u7/Bv729vsDBvry8vb2+","vLy7v8HBxMTFxsXDwsLEx8XBv7y7v8TGv72/v729u7y+v769vMLAvLa6urq7uLi5u72+vru6u7u8v76/xsbGw8HBxMTEwcG5ubm5ubGxsaursbGxsbG8vLy8","vr6+vr63t7e3ra2tra2tra2tra2tra2tra6uq6uzs6+vr6+vr6+vr6+vtLSzs7Ozs7Ozs6qqqqqqqqqqqKimpqampqampqamoqioqKitra+vr6+vr6+vr6ys","rKysrLCwsLCwsrKysrm5ubm3t7e3t7W1tbS0sbGxrKywsLC2trS0tLq4uLi4uLKvr7O7vbu2ubq6ubi0s7i8vby6vL7Bvb6+wL67u769v76+wMTDw8XIx8HD","xcvHubKwsLK2v7+2u76+ura7u7+/wsG9vLm0tbe2uLa5u7i9vrq3ubq6u727urrGxsPBwcHExMHBwbm5ubm5sbGrq6uxsbGxsby8vLy+vr6+t7e3t7etra2t","ra2tra2tra2tra2trq6rq7Ozr6+vr6+vr6+vr6+0tLOzs7Ozs7OqqqqqqqqqqKimpqampqampqamoqioqKitra+vr6+vr6+vr6ysrKysrKywsLCwsrKysrm5","ubm5t7e3t7e1tbS0tLGxrKyssLC2tra0tLS4uLi4uLiyra2wtbe4ubi4urm1u7i1ubu4ubvCwL6/vsLDv7u+v8O/vsHEw8XGycjFwcDHyMW6t7i4urSxr7K4","t7a2vMC8v8W6urm4s7K2ubW1uLm7vbq4urq4uLi4u7q6xsbGwcHBxMTEwcG5ubm5ubGxsaursbGxsbG8vLy8vL6+vr63t7e3ra2tra2tra2tra2tra2tra2u","rqurs7Ovr6+vr6+vr6+vr7S0s7Ozs7OzqqqqqqqqqKimpqampqampqampqioqKitra+vr6+vr6+vr6ysrKysrKywsLCwsrKysrK5ubm5t7e3t7e1tbW0tLGx","sayssLCwtra0tLS0uLi4uLi4ra2tsK+ztLW4ubizsre6uLq3s7a6v8C7v8LExL+7ucDEwMDFyMfIxsrJycW/wsfHxcC9uLixrKyzur29wL69uLm7ubWys7Gx","sbSzt7e6u7q3tri4uLi4uLu6urrGxsHBwcHExMHBwbm5ubm5sbGrq6uxsbGxsby8vLy+vr6+vre3t7etra2tra2tra2tra2tra2tra6uq6uzr6+vr6+vr6+v","r6+vtLSzs7Ozs6qqqqqqqKimpqampqampqampqioqKitra+vr6+vr6+vr6ysrKysrKywsLCwsLKysrK5ubm5t7e3t7e3tbW0tLSxsaysrLCwtra2tLS0tLi4","uLi4ra2tra+vs7SxtLm4s7G4ury5tLS3u8LDvb3CxcC8uLe+xMXCxMjMysnIycnDwcS/vsPFxMHBvbi3ub2+u7+8vLm3tbWzs7KysbGzsbS3t7a0sLC4uLi4","uLi4urq6xsbGwcHBxMTEwcG5ubm5ubGxsaursbGxsbGxvLy8vL6+vr63t7e3t62tra2tra2tra2tra2tra2trq6rq7Ovr6+vr6+vr6+vr6+0tLOzs7Oqqqqq","qKimpqampqampqampqioqKitra+vr6+vr6+vr6+srKysrKyssLCwsLKysrK5ubm5ube3t7e3tbW1tLSxsbGsrLCwsLa2tLS0tLi4uLi4uK2tra+vr7OxsbS5","sbO1tLa7tbOztbm/wr+9w8LCvLq8u8LHxMPIyc7LysrDw8TEv7q6vby6u7u5tLW4ubq3t7e1trWzsbCvrrCys6+xtLCwtLCwuLi4uLi4uLq6urrGxsHBwcHE","xMHBwbm5ubm5sbGrq6uxsbGxsby8vLy8vr6+vre3t7etra2tra2tra2tra2tra2tra2urqurs6+vr6+vr6+vr6+vr7S0s7OzqqqqqKimpqampqampqampqio","qKitra+vr6+vr6+vr6+srKysrKyssLCwsLKysrKyubm5ube3t7e3t7W1tLS0sbGsrKywsLa2trS0tLS4uLi4uLitra2vr6+xsbG0sbGztbSxs7K0srG3wMG+","vsHGwb+8ury9v7/Dx8nLzMrHwMDCw762tLa3tbS3tLGytbS0s7Szsq6ysKypq6urrKursbSwsLSwsLC4uLi4uLi4urq6xsbBwcHBxMTEwcG5ubm5ubGxsaur","sbGxsbGxvLy8vL6+vr6+t7e3t62tra2tra2tra2tra2tra2tra6uq6uzr6+vr6+vr6+vr6+vtLSzs6qqqKimpqampqampqampqioqKitra+vr6+vr6+vr6+s","rKysrKyssLCwsLCysrKyubm5ube3t7e3t7W1tbS0sbGxrKywsLC2trS0tLS0uLi4uLitra2tr6+vsbGxsbGxs7WxsbOytLKyt7u8wsHBw8TAvbq5urq+wcXK","zMvLxcPDvr27t7W2trKysa6usLa0sbOxr66sramkpaWrq6yrq7G0sLCwsLCwuLi4uLi4uLq6urrGxsHBwcHExMHBwbm5ubm5sbGrq6uxsbGxsbG8vLy8vr6+","vre3t7e3ra2tra2tra2tra2tra2tra2trq6rq7Ovr6+vr6+vr6+vr6+0tLOqqKimpqampqampqampqioqKitra+vr6+vr6+vr6+srKysrKysrLCwsLCysrKy","ubm5ubm3t7e3t7e1tbS0tLGxrKyssLC2tra0tLS0uLi4uLi4ra2tr6+vr7GxsbGxsbOxsbGzsrSysre7vMK8vby9vbu6uLW2vb/Dx8nKx8bIxsC7u7m0tra1","sqyrq620tLSwr6ympq2ppKWlq6usq6urtLCwsLCwsLC4uLi4uLi6urq6xsbBwcHBxMTEwcG5ubm5ubGxsaursbGxsbGxvLy8vLy+vr6+t7e3t62tra2tra2t","ra2tra2tra2tra2urqurs6+vr6+vr6+vr6+vr7S0qKimpqampqampqampqaoqKitra+vr6+vr6+vr6+vrKysrKysrLCwsLCysrKysrm5ubm3t7e3t7e1tbW0","tLGxsayssLCwtra0tLS0tLi4uLi4uK2tra+vr7GxsbGxsbGzsbGxs7KysrK3u7y8vL28vb27uri1r7W4wMPJycbDxMXCurW1sbS2ta+spqattLS0sK+spqat","qaSlpaWrrKurq7SwsLCwsLCwuLi4uLi4uLq6urrGwcHBwcHExMHBwbm5ubm5sbGrq6uxsbGxsbG8vLy8vr6+vr63t7e3ra2tra2tra2tra2tra2tra2tra6u","q6uvr6+vr6+vr6+vr6+vtA=="].join(""),Lo=2*Math.PI,Je=400,po=121,$r=38,mx=100,Ef=93,la=535,Er=(t,n=0,e=1)=>Math.max(n,Math.min(e,t)),ze=t=>(t=Er(t),t*t*(3-2*t)),an=(t,n,e)=>t+(n-t)*e;function Ne(t,n){const e=Math.sin(t*127.1+n*311.7)*43758.5453123;return e-Math.floor(e)}function Xe(t,n){const e=Math.floor(t),o=Math.floor(n),r=ze(t-e),s=ze(n-o);return an(an(Ne(e,o),Ne(e+1,o),r),an(Ne(e,o+1),Ne(e+1,o+1),r),s)}const sh=[];for(const[t,n,e,o,r,s,i]of[[0,11,160,26,27,59,54],[1,13,260,38,43,86,66],[2,15,397,47,65,105,88]])for(let a=0;a<n;a++){const c=f=>Ne(a+t*57,f+17),u=Lo*(a+(c(1)-.5)*.77+t*.37)/n,l=e+(c(2)-.5)*2*o,d=u+(c(3)-.5)*2.7;sh.push({x:l*Math.cos(u),z:l*Math.sin(u),cos:Math.cos(d),sin:Math.sin(d),w:s*(.78+.45*c(4)),d:i*(.74+.55*c(5)),h:r*(.67+.36*c(6)),phase:Lo*c(7),spurs:3+Math.floor(c(8)*4)})}function vx(t,n){const e=Math.hypot(t,n);if(e<=Ef||e>=la)return-8;const o=t+19*(Xe(t*.024+19,n*.024)-.5),r=n+19*(Xe(t*.024,n*.024+41)-.5);let s=0,i=0;for(const p of sh){const h=o-p.x,x=r-p.z;if(Math.abs(h)>p.w*1.8||Math.abs(x)>p.w*1.8)continue;const b=(h*p.cos+x*p.sin)/p.w,M=(-h*p.sin+x*p.cos)/p.d,y=Math.hypot(b,M);if(y>=1.42)continue;const w=Math.atan2(M,b),S=.62+.38*Math.cos(p.spurs*w+p.phase+y*2.7+.45*Math.sin(w*2-p.phase)),_=1-ze(y/1.34),L=Math.pow(_,1.22),C=ze(y/.25),E=.5+.5*Math.cos(2*w+p.phase+.8*Math.sin(w*3+y)),P=p.h*(L*(1-C*.29*(1-S))+.28*Math.sin(Math.PI*Er(y/1.34))*S*_+.11*E*_*C);P>s?(i=s,s=P):P>i&&(i=P)}const a=s+i*.24,c=ze(a/15),u=(Xe(t*.043,n*.043)-.5)*9,l=(1-Math.abs(2*Xe(t*.112+13,n*.112)-1)-.64)*5.4,d=(Xe(t*.23,n*.23)-.5)*2.8,f=7*(Xe(t*.062+4,n*.062-9)-.5),g=(1-Math.abs(2*Xe((t+f)*.117+n*.038,n*.067-t*.026)-1)-.61)*2.3+(Xe(t*.31,n*.31)-.5)*.85;return-8+ze((e-Ef)/31)*ze((la-e)/39)*Math.max(0,a+u*c+l*c+d*c+g*c)}function zl(t,n){const e=Math.hypot(t,n);if(e<=$r||e>=la)return-8;const o=Math.atan2(n,t),r=56+6*Math.sin(o*3+.5)+3*Math.sin(o*7)+6.2*(Xe(t*.076,n*.076)-.5)+2.1*(Xe(t*.21,n*.21)-.5),s=39+12*Xe(t*.035-8,n*.035+19),i=ze((e-r)/s),a=-5.45+i*(7.8+5.4*Xe(t*.034,n*.034)+2.3*Xe(t*.095+7,n*.095)+.65*Xe(t*.22,n*.22+8))+i*(1-i)*2.8*(Xe(t*.19+3,n*.19-7)-.5),c=2.4+2.8*Xe(t*.035+4,n*.035-9)+1*Xe(t*.11,n*.11),u=ze((e-80)/22)*(1-ze((e-181)/55)),l=vx(t,n),d=an(a,Math.max(l,an(-8,c,u)),ze((e-88)/58));return an(-8,d,ze((e-$r)/8))}function gx(){let t=0;for(let n=1;n<po;n++){const e=n/(po-1),o=an($r,la,.72*e+.28*e*e);if(t=n,o>=mx)break}return t*Je*6}function xx(){const t=[],n=[];for(let e=0;e<po;e++){const o=e/(po-1),r=an($r,la,.72*o+.28*o*o);for(let s=0;s<Je;s++){const i=s/Je*Lo,a=r*Math.cos(i),c=r*Math.sin(i);t.push(a,zl(a,c),c)}}for(let e=0;e<po-1;e++)for(let o=0;o<Je;o++){const r=e*Je+o,s=e*Je+(o+1)%Je,i=r+Je,a=s+Je;(o+e)%2?n.push(r,s,a,r,a,i):n.push(r,s,i,s,a,i)}return{position:Float32Array.from(t),index:Uint16Array.from(n)}}const Mx={sunset:{near:[.066,.102,.049]},moonlight:{near:[.01,.019,.017]}},ih={sunset:{near:[.07,.125,.077],far:[.29,.39,.43],mist:[.24,.34,.35]},moonlight:{near:[.01,.025,.024],far:[.034,.062,.093],mist:[.025,.048,.063]}},bx={sunset:ha,moonlight:hr},Rl=Object.fromEntries(Object.entries(bx).map(([t,n])=>[t,n.map(e=>e/Math.hypot(...n))]));function Gi(t,n,e,o,r){const s=Math.hypot(o[0],o[2]);let i=0;if(n>-5)for(const a of[5,12,23,40,65,95]){const c=t+a*o[0]/s,u=e+a*o[2]/s,l=r?.relief&&n>0&&Math.hypot(t,e)>135?lr(r,c,u)?.y??zl(c,u):zl(c,u);i=Math.max(i,(l-n)/a)}return 1-ze((i-o[1]/s+.085)/.22)}function Af(t,n,e){const o=e==="moonlight",r=Mx[e],s=Rl[e],i=new Float32Array(t.position.length);for(let a=0;a<t.position.length;a+=3){const c=t.position[a],u=t.position[a+1],l=t.position[a+2],d=Math.hypot(c,l),f=n[a]*s[0]+n[a+1]*s[1]+n[a+2]*s[2],m=Gi(c,u,l,s,t),g=Er(n[a+1]),v=Ds(c,l,u,g),p=.32+.16*g,h=1.03*Math.max(0,f)*(.1+.9*m),x=(Xe(c*.18+4,l*.18)-.5)*.16+(Xe(c*.064,l*.064+5)-.5)*.19,b=Xe(c*.033+31,l*.033-17),M=Xe(c*.082-8,l*.082+9),y=.82+.32*b+.12*M,S=.84+.28*Xe((c+l*.42)*.14,u*.19-l*.035),_=o?[.019,.025,.027]:[.115,.111,.092],L=o?[.019,.027,.024]:[.085,.091,.065],C=o?[.017,.032,.021]:[.075,.11,.055],E=ze((u+.45)/2),P=ze((d-82)/65),A=o?[.91,1.03,1.1]:[1.13,1,.82],T=ze((u+.15)/1.25),q=ih[e],D=Er((d-105)/425),R=.06+.66*ze(D),z=(1-ze((u+3)/(o?19:23)))*(.055+.1*D),N=o?[.023,.032,.035]:[.142,.135,.108],k=o?[.018,.04,.025]:[.08,.142,.082],O=.29+.17*g,K=1.25*Math.max(0,f)*(.13+.87*m);for(let G=0;G<3;G++){const B=an(_[G]*S,r.near[G]*y*(G===0?.9+.25*b:G===2?1.12-.23*b:1),v),W=an(an(L[G],C[G],E),B,P)*Math.max(.12,p+h*A[G]+x)*(o?1.18:1),J=an(an(L[G],k[G],E),an(N[G]*S,q.near[G],v),P)*Math.max(.12,O+K*A[G]+x)*(o?1.18:1),$=Math.max(.001,an(an(J,q.far[G],R),q.mist[G],z));i[a+G]=an($,Math.max(.001,W),T)}}return i}function Ds(t,n,e,o){const r=Xe(t*.045+31,n*.045-17)*.68+Xe(t*.115,n*.115+9)*.32;return ze((o-.42)/.36)*ze((e+6)/7)*(.16+.84*ze((r-.18)/.46))}function lr(t,n,e){const o=Math.hypot(n,e);if(o<=$r||o>=la)return null;const r=(-.72+Math.sqrt(.72*.72+1.12*(o-$r)/(la-$r)))/.56,s=Math.floor(r*(po-1)),i=Math.floor((Math.atan2(e,n)+Lo)%Lo/Lo*Je),a=t.position,c=t.index;for(let u=Math.max(0,s-1);u<=Math.min(po-2,s+1);u++)for(let l=-1;l<=1;l++){const d=(i+l+Je)%Je,f=(u*Je+d)*6;for(let m=f;m<f+6;m+=3){const g=c[m]*3,v=c[m+1]*3,p=c[m+2]*3,h=a[v]-a[g],x=a[v+2]-a[g+2],b=a[p]-a[g],M=a[p+2]-a[g+2],y=n-a[g],w=e-a[g+2],S=h*M-x*b,_=(y*M-w*b)/S,L=(h*w-x*y)/S,C=1-_-L;if(Math.min(C,_,L)<-1e-6)continue;const E=a[v+1]-a[g+1],P=a[p+1]-a[g+1],A=E*M-x*P,T=x*b-h*M,q=h*P-E*b;return{y:C*a[g+1]+_*a[v+1]+L*a[p+1],up:T/Math.hypot(A,T,q),ids:[g/3,v/3,p/3],weights:[C,_,L]}}}return null}function ch(t){const n=[];for(const[e,o,r]of[[64,107,5],[107,218,4.3],[218,342,6.1],[342,505,9]])for(let s=-Math.ceil(o/r);s<=o/r;s++)for(let i=-Math.ceil(o/r);i<=o/r;i++){const a=Ne(s+e,i+o),c=(s+.12+.76*Ne(s+e,i+3))*r,u=(i+.12+.76*Ne(s-7,i+o))*r,l=Math.hypot(c,u);if(l<e||l>=o)continue;const d=lr(t,c,u);if(!d||d.y<(l<107?.65:-1.4)||d.up<.52)continue;const f=Ds(c,u,d.y,d.up);if(a>f*(l<107?.64:.88))continue;const m=(2+3.7*Math.pow(Ne(s+23,i-17),.75))*(.8+.24*f)*(l<107?.62+.28*ze((d.y-.65)/4):1);n.push({x:c,z:u,y:d.y,h:m,seed:a,hit:d,pine:Ne(s+91,i+11)>.47})}return n}function yx(t,n=ch(t),{withSprigs:e=!1}={}){const o=[],r=[],s=[],i=[],a=[],c=[];let u;function l(v,p,h,x,b,M,y,w){const S=o.length/3;o.push(p,h,x);const _=.085+.915*(1-ze((Math.hypot(v.x,v.z)-110)/108));a.push(_*(b?-.8:v.pine?1:.86));const L=Math.sqrt(Math.max(0,1-y*y)),C=Math.cos(M)*L,E=Math.sin(M)*L;for(const[P,A]of[["sunset",s],["moonlight",i]]){const T=P==="moonlight",q=Rl[P],{visibility:D,patch:R,variation:z}=u[P],N=C*q[0]+y*q[1]+E*q[2],k=b?.38+.72*Math.max(0,N)*(.15+.85*D)+w:.48+.43*Math.max(0,(N+.18)/1.18)*(.1+.9*D)+.13*Math.max(0,y)+w*.72,O=b?T?[.027,.023,.019]:[.115,.084,.049]:T?v.pine?[.008,.016,.016]:[.011,.02,.014]:v.pine?[.046,.083,.043]:[.075,.119,.053],K=b||T?0:.045*D*Math.max(0,y+.12)*(.42+.58*R),G=T?[.91,1.03,1.1]:[1.1,1,.87];for(let B=0;B<3;B++){const Y=b?1:B===0?.89+.28*R:B===2?1.13-.23*R:1;A.push(O[B]*Math.max(.15,k)*z*G[B]*Y+K*(B===0?1:B===1?.82:.29))}}return S}function d(v,p,h,x,b,M){const y=h.map((T,q)=>T-p[q]),w=Math.hypot(...y),S=y.map(T=>T/w),_=Math.abs(S[1])>.9?[1,0,0]:[0,1,0],L=(T,q)=>[T[1]*q[2]-T[2]*q[1],T[2]*q[0]-T[0]*q[2],T[0]*q[1]-T[1]*q[0]],C=L(S,_),E=Math.hypot(...C);C.forEach((T,q)=>C[q]=T/E);const P=L(S,C),A=o.length/3;for(let T=0;T<2;T++)for(let q=0;q<M;q++){const D=q/M*Lo,R=T?b:x,z=T?h:p,N=C.map((k,O)=>k*Math.cos(D)+P[O]*Math.sin(D));l(v,z[0]+R*N[0],z[1]+R*N[1],z[2]+R*N[2],!0,Math.atan2(N[2],N[0]),N[1],-.04)}for(let T=0;T<M;T++){const q=A+T,D=A+(T+1)%M,R=q+M,z=D+M;r.push(q,D,R,D,z,R)}for(let T=1;T<M-1;T++)r.push(A,A+T+1,A+T,A+M,A+M+T,A+M+T+1)}function f(v,p,h,x,b,M,y,w,S,_,L=!1,C=L?12:6){const E=o.length/3,P=L?v.pine?[[-.78,.53],[-.34,.91],[.08,1],[.53,.78]]:[[-.78,.55],[-.32,.93],[.14,1],[.65,.67]]:_>5?v.pine?[[-.69,.72],[-.12,1],[.52,S]]:[[-.7,.64],[.04,1],[.59,S]]:[[-.48,.94],[.34,S]],A=l(v,p,h-M,x,!1,w,-1,-.15);for(let q=0;q<P.length;q++)for(let D=0;D<_;D++){const R=w+Lo*D/_+q*.075,[z,N]=P[q],k=1+(L?.19:.15)*Math.cos(3*R+w*.7)+(L?.1:.055)*Math.sin(5*R-v.seed*19)+.1*(Ne(D+w*10,v.seed*29)-.5),O=.1*z,K=N*k,G=.135*Math.cos(2*R+w)*Math.sin(Math.PI*(q+1)/(P.length+1)),B=Math.cos(R)*N/Math.max(b,.01),Y=z/Math.max(M,.01),W=Math.sin(R)*N/Math.max(y,.01),j=Math.hypot(B,Y,W);l(v,p+b*(Math.cos(R)*K+O*Math.cos(w)),h+M*(z+G),x+y*(Math.sin(R)*K+O*Math.sin(w)),!1,Math.atan2(W,B),Y/j,(q/(P.length-1)-.5)*.13+(k-1)*.24)}const T=l(v,p+b*.1*Math.cos(w),h+M,x+y*.1*Math.sin(w),!1,w,1,.1);for(let q=0;q<_;q++){const D=(q+1)%_;r.push(A,E+1+q,E+1+D);for(let R=0;R<P.length-1;R++){const z=E+1+R*_+q,N=E+1+R*_+D,k=z+_,O=N+_;r.push(z,k,N,N,k,O)}r.push(T,E+1+(P.length-1)*_+D,E+1+(P.length-1)*_+q)}if(e&&Math.hypot(v.x,v.z)<107){const q=C;for(let D=0;D<q;D++){const R=D%P.length,z=(Math.floor(D*_/q)+Math.floor(w*3))%_,N=E+1+R*_+z,k=o.slice(N*3,N*3+3),O=[k[0]-p,k[1]-h,k[2]-x],K=Math.hypot(...O),G=O.map(j=>j/K),B=.83+.35*Ne(D+w*31,v.seed*73),Y=Math.min(K*.22,.043*B),W=k.map((j,J)=>j-G[J]*Y);c.push({pine:v.pine,root:W,out:G,roll:w+D*2.399,scale:B,anchor:k,crownStart:E,crownEnd:o.length/3,sunset:s.slice(N*3,N*3+3),moonlight:i.slice(N*3,N*3+3)})}}}function m(v,p,h,x,b,M,y,w,S,_,L=!1){if(!L){f(v,p,h,x,b,M,y,w,S,_,!1);return}f(v,p,h,x,b*.69,M*.76,y*.69,w,S,6,!1,0);const C=5;for(let E=0;E<C;E++){const P=w+E*Lo/C+(Ne(E+w*17,v.seed*71)-.5)*.32,A=.43+.1*Ne(E+9,w*31),T=(Ne(E+w,17)-.47)*.55,q=.4+.12*Ne(E+27,v.seed*43),D=.58+.16*Ne(E+41,w*23);f(v,p+b*A*Math.cos(P),h+M*T,x+y*A*Math.sin(P),b*q,M*D,y*q*(.88+.16*Ne(E+12,w*19)),P,.68,5,!1,3)}}function g(v,p,h,x){const b=(S,_)=>[S[1]*_[2]-S[2]*_[1],S[2]*_[0]-S[0]*_[2],S[0]*_[1]-S[1]*_[0]],M=S=>{const _=Math.hypot(...S);return S.map(L=>L/_)},y=o.length/3;for(let S=0;S<p.length;S++){const _=p[Math.max(0,S-1)],L=p[Math.min(p.length-1,S+1)],C=M(L.map((T,q)=>T-_[q])),E=Math.abs(C[1])>.9?[1,0,0]:[0,1,0],P=M(b(C,E)),A=b(C,P);for(let T=0;T<x;T++){const q=T/x*Lo,D=P.map((N,k)=>N*Math.cos(q)+A[k]*Math.sin(q)),R=h[S],z=p[S];l(v,z[0]+R*D[0],z[1]+R*D[1],z[2]+R*D[2],!0,Math.atan2(D[2],D[0]),D[1],-.025)}}for(let S=0;S<p.length-1;S++)for(let _=0;_<x;_++){const L=y+S*x+_,C=y+S*x+(_+1)%x,E=L+x,P=C+x;r.push(L,C,E,C,P,E)}const w=y+(p.length-1)*x;for(let S=1;S<x-1;S++)r.push(y,y+S+1,y+S,w,w+S,w+S+1)}for(const v of n){const{x:p,y:h,z:x,h:b,seed:M}=v,y=M*Lo,w=b*.095,S=p+w*Math.cos(y),_=x+w*Math.sin(y),L=Math.hypot(p,x),C=.72*Xe(p*.034+12,x*.034-7)+.28*Xe(p*.095,x*.095+5),E=(.79+M*.37)*(.86+.28*C);u={};for(const R of["sunset","moonlight"])u[R]={patch:C,variation:E,visibility:Gi(p,h+b*.65,x,Rl[R],t)};const P=R=>[p+(S-p)*R,h-.48+(b*.87+.48)*R,x+(_-x)*R],A=L<107,T=[0,.34,.7,1],q=T.map((R,z)=>{const N=P(R),k=z===1?b*.032:z===2?-b*.021:0;return[N[0]+k*Math.sin(y+.6),N[1],N[2]-k*Math.cos(y+.6)]}),D=R=>{if(!A)return P(R);let z=R<T[1]?0:R<T[2]?1:2;return q[z].map((N,k)=>an(N,q[z+1][k],(R-T[z])/(T[z+1]-T[z])))};if(L<218){const R=A?8:4,z=A?12:6;A?g(v,q,[b*.046,b*.032,b*.02,b*.007],R):d(v,q[0],q[3],b*.041,b*.008,R);const N=A?5:L<152?4:3,k=.89+.33*Ne(M*81,73),O=.085*(Ne(M*61,31)-.8);for(let B=0;B<N-1;B++){const Y=y+B*2.399+(Ne(B+M*73,19)-.5)*.45,W=(v.pine?.42+B*.115:.433+B*.103)+O*(1-B*.19)+.034*(Ne(M*113,B)-.5),j=b*k*(v.pine?.26-B*.022:.25-B*.012)*(.85+.25*Ne(B+M*31,17)),J=D((b*W+.48)/(b*.87+.48)),$=J[0]+Math.cos(Y)*j,F=J[2]+Math.sin(Y)*j,V=h+b*(W+.045),ot=D((b*(W-.19)+.48)/(b*.87+.48)),U=[$,V,F],st=ot.map((at,xt)=>an(at,U[xt],.54));st[1]-=b*.044,A?g(v,[ot,st,U],[b*.018,b*.011,b*.0035],5):d(v,ot,U,b*.017,b*.004,3);const mt=b*(v.pine?.24-B*.018:.25-B*.012)*(.86+.23*Ne(B,M*19)),ft=b*(v.pine?.1:.16)*(.82+.36*Ne(B+7,M*39));if(m(v,$,V,F,mt*(A?.83:1),ft,mt*(A?.68:.74+.2*Ne(B+19,M*41)),Y,v.pine?.66:.75,z,A),A)for(let at=0;at<2;at++){const xt=Y+(at?-.83:.69)+(Ne(B+at*7,M*71)-.5)*.35,it=mt*(at?.6:.71),St=$+it*Math.cos(xt),Mt=F+it*Math.sin(xt),Ft=V+ft*(at?-.15:.23+.16*Ne(B,M*59));d(v,U,[St,Ft,Mt],b*.0045,b*.0018,4),m(v,St,Ft,Mt,mt*(at?.43:.51),ft*(at?.63:.73),mt*(at?.38:.45),xt,.72,8,!1)}}const K=D(.96),G=b*(v.pine?.16:.205);m(v,K[0],h+b*.853,K[2],G,b*.153,G*.87,y+.8,.72,z,A)}else{d(v,[p,h-.48,x],[S,h+b*.87,_],b*.037,b*.009,4);for(let R=0;R<(L>342?2:3);R++){const z=y+R*2.399,N=v.pine?.37+R*(L>342?.42:.225):L>342?.6+R*.17:R===2?.77:.53+R*.105,k=b*(v.pine?.3-R*.069:R===2?.25:.3)*(.88+.24*Ne(R+M*31,17)),O=h+b*N+(v.pine?b*.045:0),K=b*(v.pine?.24-R*.015:.27),G=k*(.76+.23*Ne(R,M*19)),B=O-K*.29,Y=(B-h+.48)/(b*.87+.48),W=D(Y);m(v,W[0]+Math.cos(z)*k*.13,O,W[2]+Math.sin(z)*k*.13,k,K,G,z,v.pine?.52:.73,L<342?5:4)}}}return{position:Float32Array.from(o),index:Uint32Array.from(r),colors:{sunset:Float32Array.from(s),moonlight:Float32Array.from(i)},detail:Float32Array.from(a),sites:n,sprigs:c}}function wx(t,n,e){const o=t.position.length/3,r=2*Je,s=o+r,i=new Float32Array(t.position.length+r*3+e.position.length),a=Array.from(t.index),c={};i.set(t.position),i.set(e.position,s*3);for(let g=0;g<2;g++)for(let v=0;v<Je;v++){const p=(g?(po-1)*Je:0)+v,h=o+g*Je+v;i.set([t.position[p*3],-11,t.position[p*3+2]],h*3)}for(let g=0;g<Je;g++){const v=(g+1)%Je,p=g,h=v,x=(po-1)*Je+g,b=(po-1)*Je+v,M=o+g,y=o+v,w=o+Je+g,S=o+Je+v;a.push(h,p,M,h,M,y,x,b,w,b,S,w,M,w,y,y,w,S)}const u=new Uint32Array(a.length+e.index.length);u.set(a);for(let g=0;g<e.index.length;g++)u[a.length+g]=e.index[g]+s;const l=new Map,d=5;for(const g of e.sites){const v=`${Math.floor(g.x/d)},${Math.floor(g.z/d)}`;l.has(v)||l.set(v,[]),l.get(v).push(g)}const f=new Float32Array(o);for(let g=0;g<o;g++){const v=i[g*3],p=i[g*3+2],h=Math.floor(v/d),x=Math.floor(p/d);let b=0;for(let M=-1;M<=1;M++)for(let y=-1;y<=1;y++)for(const w of l.get(`${h+M},${x+y}`)||[]){const S=Math.hypot(v-w.x,p-w.z);b=Math.max(b,(1-ze(S/(w.h*.46+.65)))*.3)}f[g]=1-b}for(const g of["sunset","moonlight"]){c[g]=new Float32Array(i.length),c[g].set(n[g]);for(let v=0;v<o;v++){const p=i[v*3+1],h=Math.hypot(i[v*3],i[v*3+2]),x=Er((h-105)/425),b=.06+.66*ze(x),M=(1-ze((p+3)/(g==="moonlight"?19:23)))*(.055+.1*x),y=ih[g],w=ze((p+.15)/1.25);for(let S=0;S<3;S++){const _=c[g][v*3+S],L=an(y.far[S]*b,y.mist[S],M);c[g][v*3+S]=an(L+Math.max(0,_-L)*f[v],_*f[v],w)}}for(let v=o;v<s;v++)c[g].set(g==="sunset"?[.06,.07,.05]:[.007,.012,.015],v*3);c[g].set(e.colors[g],s*3)}const m=new Float32Array(i.length/3);return e.detail&&m.set(e.detail,s),{position:i,index:u,colors:c,forestDetail:m,terrainVertexCount:s,terrainIndexCount:a.length}}function Sx(t,n,e=105,o=!1){const{position:r,index:s}=t,i=new Map,a=(po-1)*Je*6;for(let c=n;c<s.length;c+=3){if(o&&c>=a&&c<t.terrainIndexCount)continue;const u=s[c]*3,l=s[c+1]*3,d=s[c+2]*3,f=(r[u]+r[l]+r[d])/3,m=(r[u+2]+r[l+2]+r[d+2])/3,g=typeof e=="function"?e(f,m):`${Math.floor(f/e)},${Math.floor(m/e)}`;i.has(g)||i.set(g,[]),i.get(g).push(s[c],s[c+1],s[c+2])}return[...i].map(([c,u])=>({key:c,index:Uint32Array.from(u)}))}function _x(t,n,e){const o=new Float32Array(e.position.length/3);for(let r=0;r<t.position.length;r+=3){const s=t.position[r],i=t.position[r+1],a=t.position[r+2],c=Math.hypot(s,a),u=Er(n[r+1]),l=Ds(s,a,i,u),d=Er((c-105)/425);o[r/3]=ze((c-96)/35)*ze((i-.8)/3)*(.48+.52*(1-l))*(.55+.45*(1-u))*(1-.7*ze(d))}return o}function Lx(t,n,e){const o=new Float32Array(e.position.length/3);for(let r=0;r<t.position.length;r+=3){const s=t.position[r],i=t.position[r+1],a=t.position[r+2],c=Math.hypot(s,a),u=Er(n[r+1]);o[r/3]=ze((i+.15)/1.8)*ze((c-63)/24)*(.18+.82*Ds(s,a,i,u))}return o}function Cx(t){const n=[],e=new Map,o=Uint32Array.from(t,r=>{let s=e.get(r);return s===void 0&&(s=n.length,e.set(r,s),n.push(r)),s});return{ids:n,index:n.length<=65535?Uint16Array.from(o):o}}const Tx=[[157,-8,5.75,4,25,17,7.4,0,.038],[152,65,3.81,4,25,14,7,23,.034],[159,159,1.78,4,32,18,6.4,45,.032],[0,169,7.56,4.5,28,19,8,90,.042],[-95,186,8.54,4,32,18,7.7,117,.034],[-154,69,19.92,3,22,13,6.2,156,.027],[-232,-24,5.82,4.4,35,17,7.5,186,.039],[-140,-71,4.68,4,29,17,7.2,207,.039],[-92,-92,7.39,4.5,19,17,8,225,.047],[-80,-139,3.55,4.5,30,21,8.2,240,.05],[-28,-179,8.08,4.5,39,21,8.2,261,.04],[-16,-156,4.26,3.6,25,13,5.8,264,.026],[25,-159,7.63,4,30,17,7.6,279,.034],[57,-129,9.53,4,21,15,7.5,295,.037],[93,-84,11.42,3,18,14,6,318,.028],[198,-53,24.55,2.5,25,13,5.5,345,.025]],Eu=Object.freeze(Tx.map(([t,n,e,o,r,s,i,a,c])=>Object.freeze({x:t,y:Math.max(i+.35,e+o),z:n,floor:e,rx:r,ry:i,rz:s,cos:Math.cos(a*Math.PI/180),sin:Math.sin(a*Math.PI/180),sigma:c}))),Ex=1.22,No=t=>Number(t).toFixed(7),Ax=Eu.map(t=>`tau+=mistEllipsoid(eye,dir,limit,vec3(${No(t.x)},${No(t.y)},${No(t.z)}),vec3(${No(1/t.rx)},${No(1/t.ry)},${No(1/t.rz)}),vec2(${No(t.cos)},${No(t.sin)}),${No(t.sigma)});`).join(`
`);`${Ax}${No(Ex)}${pa}`;const $e=160,xs=280,xc=.8,qf=-8,Df=80,qx=.023,lo=(t,n=0,e=1)=>Math.min(e,Math.max(n,t)),Va=t=>(t=lo(t),t*t*(3-2*t)),Ta=2*xs/$e;function Mc(t,n,e){const o=lo((n+xs)/Ta-.5,0,$e-1),r=lo((e+xs)/Ta-.5,0,$e-1),s=Math.floor(o),i=Math.floor(r),a=Math.min(s+1,$e-1),c=Math.min(i+1,$e-1),u=o-s,l=r-i;return(t[i*$e+s]*(1-u)+t[i*$e+a]*u)*(1-l)+(t[c*$e+s]*(1-u)+t[c*$e+a]*u)*l}function Dx(t){const n=$e**2,e=new Float32Array(n),o=new Float32Array(n),r=new Float32Array(n),s=new Float32Array(n),i=new Float32Array(n),a=new Float32Array(n),c=new Float32Array(n);let u=new Float32Array(n),l=new Float32Array(n),d=new Float32Array(n),f=0;const m=new Uint8Array(n*4);for(let b=0;b<$e;b++)for(let M=0;M<$e;M++){const y=b*$e+M,w=(M+.5)*Ta-xs,S=(b+.5)*Ta-xs,_=Math.hypot(w,S);a[y]=w,c[y]=S;const L=lr(t,w,S);if(e[y]=L?.y??-8,_<102||_>273||!L){o[y]=e[y];continue}let C=0,E=0;const P=w+4.8*Math.sin(S*.073+w*.024)+2.1*Math.sin(w*.181-S*.097),A=S+4*Math.sin(w*.057-S*.031)+1.9*Math.cos(S*.17+w*.103);for(const R of Eu){const z=P-R.x,N=A-R.z,k=(R.cos*z+R.sin*N)/(R.rx*1.16),O=(-R.sin*z+R.cos*N)/(R.rz*1.12),K=1-k*k-O*O;if(K<=0)continue;const G=Va(K/.58)*R.sigma/.047;C+=G,E+=G*(R.y+R.ry+1)}const T=C>0?E/C:e[y];o[y]=Math.max(e[y],Math.min(34,T+1*Math.sin(w*.08+S*.065)));const q=o[y]-e[y],D=.7+.16*Math.sin(w*.117+S*.064)+.1*Math.sin(w*.235-S*.19)+.09*Math.cos(S*.31+w*.043);r[y]=lo(C*.92)*Va(q/3.5)*Va((_-102)/9)*Va((273-_)/9)*Va((e[y]+.12)/1.2)*lo(D,.3,1),u[y]=r[y]*(.7+.3*Math.sin(w*.051-S*.094)**2)}for(let b=0;b<$e;b++)for(let M=0;M<$e;M++){const y=b*$e+M,w=a[y],S=c[y],_=(e[b*$e+Math.min(M+1,$e-1)]-e[b*$e+Math.max(M-1,0)])/(2*Ta),L=(e[Math.min(b+1,$e-1)*$e+M]-e[Math.max(b-1,0)*$e+M])/(2*Ta),C=.74+.28*Math.sin(S*.037),E=.34-.24*Math.cos(w*.041),P=(C*_+E*L)/(.2+_*_+L*L);s[y]=lo(C-P*_-.32*_+.22*Math.sin(w*.081+S*.061),-1.55,1.55),i[y]=lo(E-P*L-.32*L-.22*Math.cos(w*.081+S*.061),-1.55,1.55)}function g(b=xc){for(let M=0;M<n;M++){const y=a[M],w=c[M],S=1+.16*Math.sin(f*.21+y*.016+w*.013),_=y-.5*b*s[M]*S,L=w-.5*b*i[M]*S,C=Mc(s,_,L)*S,E=Mc(i,_,L)*S,P=Mc(u,y-b*C,w-b*E),A=r[M],T=A>.01?.035:.22,q=1-Math.exp(-b*T);d[M]=o[M]-e[M]>.4?lo(P*(1-q)+A*q):0}[l,u,d]=[u,d,l],f+=b}function v(){for(let b=0;b<n;b++)m[4*b]=Math.round(lo((e[b]-qf)/Df)*255),m[4*b+1]=Math.round(lo((o[b]-qf)/Df)*255),m[4*b+2]=Math.round(lo(l[b])*255),m[4*b+3]=Math.round(lo(u[b])*255)}for(let b=0;b<9;b++)g();v();let p=0,h=0;function x(b){b=Math.max(0,b);const M=Math.floor(b/xc);let y=!1;for(;p<M;)g(),p++,y=!0;return h=lo(b/xc-p),y&&v(),{changed:y,blend:h}}return{bytes:m,ground:e,top:o,potential:r,vx:s,vz:i,update:x,advance:g,pack:v,get current(){return u},get previous(){return l},get blend(){return h}}}const xr={uValleyField:{value:null},uValleyBlend:{value:0}};function Px(t,n){const e=Dx(n),o=new t.DataTexture(e.bytes,$e,$e,t.RGBAFormat,t.UnsignedByteType);return o.name="Valley moisture / terrain / temporal states",o.colorSpace=t.NoColorSpace,o.minFilter=o.magFilter=t.LinearFilter,o.generateMipmaps=!1,o.needsUpdate=!0,xr.uValleyField.value=o,xr.uValleyBlend.value=0,{update(r=0){const s=e.update(r);return xr.uValleyBlend.value=s.blend,s.changed&&(o.needsUpdate=!0),s.changed},dispose(){o.dispose(),xr.uValleyField.value===o&&(xr.uValleyField.value=null)}}}const zx=Eu.map(t=>`flowSpan(eye.xz,dir.xz,a,lo,hi,vec2(${t.x.toFixed(2)},${t.z.toFixed(2)}),${(Math.max(t.rx,t.rz)*1.16+16).toFixed(3)},covered);`).join(`
`),Au=`
uniform sampler2D uValleyField;
uniform float uValleyBlend;
float flowDensity(vec3 p){
 if(p.y<.12||p.y>35.||length(p.xz)<102.||length(p.xz)>273.)return 0.;
 vec4 data=texture2D(uValleyField,p.xz/560.+.5);
 float floorY=data.r*80.-8.,topY=data.g*80.-8.,height=topY-floorY;
 float humidity=mix(data.b,data.a,uValleyBlend);
 float bottom=smoothstep(.05,.95,p.y-floorY),upper=1.-smoothstep(max(floorY+.8,topY-max(1.4,height*.39)),max(floorY+1.,topY),p.y);
 float radial=length(p.xz);return ${qx.toFixed(3)}*humidity*bottom*upper*smoothstep(.4,2.,height)*smoothstep(102.,110.,radial)*(1.-smoothstep(265.,273.,radial));
}
void flowSpan(vec2 eye,vec2 dir,float a,float lo,float hi,vec2 center,float radius,inout vec2 covered){
 vec2 p=center-eye;float b=dot(p,dir),disc=b*b-a*(dot(p,p)-radius*radius);if(disc<=0.)return;float r=sqrt(disc),start=max(lo,(b-r)/a),end=min(hi,(b+r)/a);if(end>start){covered.x=min(covered.x,start);covered.y=max(covered.y,end);}
}
float flowOpticalDepth(vec3 eye,vec3 dir,float limit,float night){
 // Clip against the outer cylinder and the thin vertical weather layer.
 float a=dot(dir.xz,dir.xz);if(a<1e-7)return 0.;
 float b=dot(eye.xz,dir.xz),c=dot(eye.xz,eye.xz)-273.*273.,disc=b*b-a*c;if(disc<=0.)return 0.;
 float lo=max(0.,(-b-sqrt(disc))/a),hi=min(limit,(-b+sqrt(disc))/a);
 if(dot(eye.xz,eye.xz)<102.*102.){float d=b*b-a*(dot(eye.xz,eye.xz)-102.*102.);lo=max(lo,(-b+sqrt(max(0.,d)))/a);}
 if(abs(dir.y)<1e-6){if(eye.y<.12||eye.y>35.)return 0.;}else{vec2 v=(vec2(.12,35.)-eye.y)/dir.y;lo=max(lo,min(v.x,v.y));hi=min(hi,max(v.x,v.y));}
 if(hi<=lo)return 0.;
 vec2 covered=vec2(hi,lo);
 ${zx}
 lo=covered.x;hi=covered.y;if(hi<=lo)return 0.;
 int count=int(clamp(ceil((hi-lo)/3.5),1.,64.));float ds=(hi-lo)/float(count),tau=0.;
 for(int i=0;i<64;i++){if(i>=count||tau>5.)break;tau+=flowDensity(eye+dir*(lo+(float(i)+.5)*ds))*ds;}
 return tau*mix(1.,1.08,night);
}
vec3 valleyMist(vec3 surface,vec3 eye,vec3 dir,float limit,float night){
 float tau=flowOpticalDepth(eye,dir,limit,night);vec3 l=mix(${pa},vec3(-.445,.199,-.873),night);
 float phase=pow(max(0.,dot(dir,l)),4.);vec3 source=mix(vec3(.36,.342,.322),vec3(.023,.039,.055),night)+mix(vec3(.166,.061,.006),vec3(.008,.014,.020),night)*phase;
 return mix(source,surface,exp(-tau));
}`;function Rx(t){const n="gl_FragColor=vec4(atmosphere.rgb+celestial*atmosphere.a,1.0);";if(!t.includes(n))throw Error("Night sky composite changed");return Au+t.replace(n,"gl_FragColor=vec4(valleyMist(atmosphere.rgb+celestial*atmosphere.a,cameraPosition,d,1200.,1.),1.0);")}const Ix=Au+`
 varying vec3 skyRay;uniform samplerCube skyProbe;
 void main(){
   vec3 d=normalize(skyRay);
   vec4 probe=textureCube(skyProbe,weatherRay(d));
   // Angular coverage, in linear HDR before exposure. The mirror pass also
   // uses this direction and the same transmissivity through the clouds.
   float arc=length(d-${pa});
   float aa=max(.0001,.55*fwidth(arc));
   float disk=1.-smoothstep(.0105-aa,.0105+aa,arc);
   vec3 corona=vec3(1.,.44,.099)*(.85*exp(-arc*16.)+3.5*exp(-arc*65.));
   vec3 sun=vec3(32.,18.,8.)*disk+corona;
   float streaks=sin(d.x*18.+d.y*31.)*.009+sin(d.z*37.+d.x*12.)*.006;
   float high=smoothstep(.12,.395,d.y+streaks);
   probe.rgb*=mix(vec3(.95,.85,.8),vec3(.72,.86,1.09),high);
   probe.rgb+=vec3(.33,.099,.025)*(1.-smoothstep(.07,.235,d.y))*exp(-arc*2.3);
   gl_FragColor=vec4(valleyMist(probe.rgb+sun*probe.a,cameraPosition,d,1200.,0.),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`;function bc(t,n){return t?{size:256,steps:n?24:22}:n?{size:512,steps:40}:{size:384,steps:32}}function Ox(t,n,{mobile:e=!1}={}){const o=new Uint8Array(262144);let r=74831;for(let x=0;x<o.length;x++)r=Math.imul(r,1664525)+1013904223>>>0,o[x]=r>>>24;const s=new uu(o,64,64,64);s.format=_i,s.minFilter=s.magFilter=qn,s.wrapS=s.wrapT=s.wrapR=ro,s.needsUpdate=!0;const i={value:0};let a=bc(e,!1);const c=new Ri(t),u=new Map,l=new Map,d=t.extensions.has("EXT_color_buffer_float");let f=null,m=null,g=null;function v(){const x=fx(px);g=new qo(x,gc,gc,_i,oo),g.colorSpace=uo,g.generateMipmaps=!0,g.minFilter=Hn,g.magFilter=qn,g.needsUpdate=!0;const b=new pt(...hr),M=new pt().crossVectors(b,new pt(0,1,0)).normalize(),y=new pt().crossVectors(M,b),w=new ae;w.setAttribute("position",new It([-1,-1,0,3,-1,0,-1,3,0],3));const S=new wn({name:"月夜·逐像素天象",uniforms:{...xr,skySeconds:i,skyProbe:{value:null},moonAtlas:{value:g},moonDirection:{value:b},moonRight:{value:M},moonUp:{value:y},moonRadius:{value:_u},moonRadianceScale:{value:ah}},vertexShader:Tf,fragmentShader:Cf+Rx(dx),depthWrite:!1,depthTest:!0,depthFunc:ia,fog:!1,toneMapped:!0}),_=new me(w,S);return _.name="月夜·无穷远天幕",_.frustumCulled=!1,_.renderOrder=1e5,_.visible=!1,_.layers.set(Oe.aboveWater),n.add(_),_}function p(){const x=new ae;x.setAttribute("position",new It([-1,-1,0,3,-1,0,-1,3,0],3));const b=new wn({name:"夕照·山岚天幕",uniforms:{...xr,skySeconds:i,skyProbe:{value:null}},vertexShader:Tf,fragmentShader:Cf+Ix,depthWrite:!1,depthTest:!0,depthFunc:ia,fog:!1,toneMapped:!0}),M=new me(x,b);return M.name="夕照·远天与山岚",M.frustumCulled=!1,M.renderOrder=1e5,M.visible=!1,M.layers.set(Oe.aboveWater),n.add(M),M}const h=(x,{size:b,steps:M})=>{const y=new Zi(b,{type:d?Jo:oo,generateMipmaps:!0,minFilter:Hn,depthBuffer:!1}),w=new qs,S=new vs(100,32,24),_=new wn({name:"体积云·HDR环境预积分",side:eo,depthWrite:!1,depthTest:!1,toneMapped:!1,uniforms:{weather:{value:s},lightDir:{value:new pt(...gs(x).keyPosition).normalize()},night:{value:x==="moonlight"?1:0},steps:{value:M}},vertexShader:lx,fragmentShader:ux});w.add(new me(S,_));const L=new fu(.1,200,y);let C;const E=t.getRenderTarget(),P=t.xr.enabled;try{return L.update(t,w),C=c.fromCubemap(y.texture),{target:y,env:C,size:b,steps:M}}catch(A){throw y.dispose(),C?.dispose(),A}finally{t.setRenderTarget(E),t.xr.enabled=P,S.dispose(),_.dispose()}};return{update(x){i.value=x},skyTexture:x=>u.get(x)?.target.texture,prefilter:x=>c.fromCubemap(x),setTheme(x,b=!1){const M=bc(e,b),y=u.get(x);if(f&&(f.visible=!1),m&&(m.visible=!1),(!y||y.steps<M.steps)&&!l.has(x))try{x==="moonlight"&&!f&&(f=v()),x==="sunset"&&!m&&(m=p());const w=h(x,M);u.set(x,w),y?.target.dispose(),y?.env.dispose()}catch(w){l.set(x,String(w)),console.warn("Sky probe fallback:",w)}if(u.has(x)){a=u.get(x);const{target:w,env:S}=a;n.environment=S.texture,x==="moonlight"?(f.material.uniforms.skyProbe.value=w.texture,f.visible=!0,n.background=null):(m.material.uniforms.skyProbe.value=w.texture,m.visible=!0,n.background=null)}else n.background=new Vt(gs(x).background),n.environment=null;return u.has(x)},stats:()=>({type:"3D cumulus / self-shadowed HDR volume with wind",weatherTime:i.value,size:a.size,steps:a.steps,cachedThemes:u.size,hdr:d,failures:Object.fromEntries(l),liveRaymarch:!1,nightCelestial:f?.visible?"screen-resolution HDR composite":"inactive",moonAtlasSource:hx,moonAtlasBytes:gc**2}),dispose(){s.dispose(),n.background=null,n.environment=null,f&&(f.removeFromParent(),f.geometry.dispose(),f.material.dispose()),m&&(m.removeFromParent(),m.geometry.dispose(),m.material.dispose()),g?.dispose();for(const{target:x,env:b}of u.values())x.dispose(),b.dispose();c.dispose(),u.clear(),a=bc(e,!1)}}}const lh=Object.freeze({x0:-47,z0:-40,width:94,depth:104,nx:220,nz:240}),yr=(t,n=0,e=1)=>Math.max(n,Math.min(e,t)),Wn=(t,n,e)=>t+(n-t)*e,nn=(t,n,e)=>{const o=yr((e-t)/(n-t));return o*o*(3-2*o)},ar=Math.PI*2;function Le(t,n,e=0){let o=Math.imul(t,374761393)^Math.imul(n,668265263)^Math.imul(e+31,1274126177);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296}function Ho(t,n,e=0){const o=Math.floor(t),r=Math.floor(n),s=nn(0,1,t-o),i=nn(0,1,n-r);return Wn(Wn(Le(o,r,e),Le(o+1,r,e),s),Wn(Le(o,r+1,e),Le(o+1,r+1,e),s),i)}function Nx(t,n){const e=Math.floor(t),o=Math.floor(n),r=nn(0,1,t-e),s=nn(0,1,n-o),i=(a,c)=>{const u=Math.sin(a*127.1+c*311.7)*43758.5453;return u-Math.floor(u)};return Wn(Wn(i(e,o),i(e+1,o),r),Wn(i(e,o+1),i(e+1,o+1),r),s)}function Qr(t,n){return Math.max(0,Math.min(Math.hypot(t,n/.89)-6.25,(Math.hypot((t-2)/13,(n-23)/12.5)-1)*12.5))}function uh(t,n){return[-.3-.86*Math.max(0,Math.hypot(t,n/.89)-6.25)**1.18,-.3-.86*Math.max(0,(Math.hypot((t-2)/13,(n-23)/12.5)-1)*12.5)**1.18,-4.65]}function yc(t,n,e){const o=[1/0,1/0,1/0];for(const r of[t-e,t+e])for(const s of[n-e,n+e]){const i=uh(r,s);for(let a=0;a<3;a++)o[a]=Math.min(o[a],i[a])}return Math.max(...o)}function fh(t,n){const e=Qr(t,n);return-(.34+Math.min(4.35,e**1.18*.86))+(Nx(t*2.7,n*2.7)-.5)*.065*Math.min(e,1)}function is(t,n){const e=Qr(t,n),o=Ho(t*.26+18,n*.26,17)*.69+Ho(t*.74,n*.74,4)*.31;return nn(.3,.77,o)*(1-.68*nn(2.8,7,e))}function dh(t,n){const e=Qr(t,n),o=fh(t,n),r=is(t,n),s=.13*Math.pow(1-Ho(t*.63+9,n*.34,71),2),i=.105*(.5+.5*Math.sin(e*5.4+4.2*Ho(t*.27,n*.27,72)))*(1-nn(3,6,e)),a=.08+.12*Ho(t*.85,n*.85,3)+r*.43+.075*Ho(t*2.2,n*2.2,6)+.18*nn(.25,.75,r)*(1-nn(2,5,e))+s+i,c=Math.max(-5.12,o-a*nn(.04,.65,e)),u=Math.hypot(t,n),l=-5.16+.035*(Ho(t*.14,n*.14,91)-.5);return Wn(Wn(c,l,nn(36,53,u)),-7.8,nn(72,115,u))}const wc=t=>t<=.04045?t/12.92:((t+.055)/1.055)**2.4,ir=(t,n,e)=>[wc(t/255),wc(n/255),wc(e/255)],Gx=ir(153,138,110),Kx=ir(96,99,84),Ux=ir(130,127,113),kx=ir(114,96,73);function qu(t,n){const e=Qr(t,n),o=nn(.3,5,e),r=is(t,n),s=Ho(t*.31,n*.31,21),i=Ho(t*2.8,n*2.8,22);return Gx.map((a,c)=>Wn(Wn(Wn(a,Kx[c],o),kx[c],nn(.39,.81,s)*.66),Ux[c],r*.65)*(.88+.14*s+.09*i))}const{x0:za,z0:Ra,width:Fx,depth:Hx,nx:Gn,nz:cr}=lh,Ko=Fx/Gn,Uo=Hx/cr;function Du(){const t=(Gn+1)*(cr+1),n=new Float32Array(t),e=new Float32Array(t),o=new Float32Array(t*3),r=new Float32Array(t*3),s=new Float32Array(t*2),i=new Uint16Array(Gn*cr*6);let a=0;for(let u=0;u<=cr;u++)for(let l=0;l<=Gn;l++,a++){const d=za+l*Ko,f=Ra+u*Uo;n[a]=fh(d,f),e[a]=dh(d,f),o.set([d,e[a],f],a*3),r.set(qu(d,f),a*3),s.set([d/1.35,-f/1.35],a*2)}for(let u=0;u<cr;u++)for(let l=0;l<Gn;l++){const d=za+l*Ko,f=Ra+u*Uo;if(d>17||d+Ko<-17||f>16||f+Uo<-16)continue;const m=u*(Gn+1)+l,g=m+Gn+1,v=[m,m+1,g,g+1],p=v.map(b=>uh(o[b*3],o[b*3+2]));let h=0,x=1/0;for(let b=0;b<3;b++){let M=0;for(let y=0;y<4;y++)M=Math.max(M,e[v[y]]-p[y][b]+.002);M<x&&(h=b,x=M)}if(x>0)for(let b=0;b<4;b++){const M=v[b];e[M]=Math.min(e[M],p[b][h]-.002),o[M*3+1]=e[M]}}let c=0;for(let u=0;u<cr;u++)for(let l=0;l<Gn;l++){const d=u*(Gn+1)+l,f=d+Gn+1,m=f+1,g=d+1;i.set([d,f,g,f,m,g],c),c+=6}return{original:n,height:e,position:o,color:r,uv:s,index:i}}function _r(t,n,e){const o=yr((n-za)/Ko,0,Gn),r=yr((e-Ra)/Uo,0,cr),s=Math.min(Gn-1,Math.floor(o)),i=Math.min(cr-1,Math.floor(r)),a=o-s,c=r-i,u=i*(Gn+1)+s,l=u+Gn+1;return a+c<=1?t[u]+a*(t[u+1]-t[u])+c*(t[l]-t[u]):t[l+1]+(1-a)*(t[l]-t[l+1])+(1-c)*(t[u+1]-t[l+1])}function Fr(t,n,e,o){const r=n-o,s=n+o,i=e-o,a=e+o,c=Math.max(0,Math.floor((r-za)/Ko)),u=Math.min(Gn-1,Math.floor((s-za)/Ko)),l=Math.max(0,Math.floor((i-Ra)/Uo)),d=Math.min(cr-1,Math.floor((a-Ra)/Uo));let f=1/0,m=-1/0;const g=(v,p)=>{const h=_r(t,v,p);f=Math.min(f,h),m=Math.max(m,h)};for(let v=l;v<=d;v++)for(let p=c;p<=u;p++){const h=za+p*Ko,x=Ra+v*Uo,b=Math.max(r,h),M=Math.min(s,h+Ko),y=Math.max(i,x),w=Math.min(a,x+Uo);g(b,y),g(b,w),g(M,y),g(M,w);for(const S of[b,M]){const _=x+Uo*(1-(S-h)/Ko);_>=y&&_<=w&&g(S,_)}for(const S of[y,w]){const _=h+Ko*(1-(S-x)/Uo);_>=b&&_<=M&&g(_,S)}}return{min:f,max:m}}function Bx(t,{step:n=.53}={}){const e=[];let o=0;const r=new Map,s=(c,u)=>`${Math.floor(c)},${Math.floor(u)}`;function i(c){for(let l=-1;l<=1;l++)for(let d=-1;d<=1;d++)for(const f of r.get(`${Math.floor(c.x)+l},${Math.floor(c.z)+d}`)??[])if(Math.hypot(c.x-f.x,c.z-f.z)<c.bound+f.bound+.008)return!1;const u=s(c.x,c.z);return r.has(u)||r.set(u,[]),r.get(u).push(c),e.push(c),!0}for(let c=-29;c<=73;c++)for(let u=-38;u<=38;u++){const l=(u+.22+.56*Le(u,c,10))*n,d=(c+.22+.56*Le(u,c,11))*n,f=Qr(l,d);if(f<.18||f>9.5||Math.abs(l)<1.35&&d>4.5&&d<12.3)continue;const m=is(l,d),g=.055+m*.64;if(Le(u,c,12)>g)continue;const v=Le(u,c,13),p=.055+.145*v**2,h=.59+.3*Le(u,c,14),x=p*1.18,b=Math.min(Fr(t.original,l,d,x).min-.014,yc(l,d,x)-.004,We-.045),M=_r(t.height,l,d),y=Fr(t.height,l,d,x),w=Math.min(b,M+p*(.45+.47*Le(u,c,15)));if(w-M<.022){o++;continue}const S=Math.min(M-.035,y.min-.012);i({x:l,z:d,radius:p,stretch:h,yaw:ar*Le(u,c,16),phase:ar*Le(u,c,17),seed:Le(u,c,18),base:S,top:w,cap:b,bound:x})}for(let c=-12;c<=28;c++)for(let u=-14;u<=14;u++){if(Le(u,c,42)>.62)continue;const l=(u+.25+Le(u,c,43)*.45)*1.4,d=(c+.25+Le(u,c,44)*.45)*1.4,f=Qr(l,d),m=is(l,d);if(f<.35||f>6||m<.28||Math.abs(l)<1.6&&d>4&&d<13)continue;const g=.22+.16*Le(u,c,45),v=g*1.18,p=Math.min(Fr(t.original,l,d,v).min-.014,yc(l,d,v)-.004,We-.045),h=_r(t.height,l,d),x=Fr(t.height,l,d,v),b=Math.min(p,h+g*.65);if(b-h<.06){o++;continue}i({x:l,z:d,radius:g,stretch:.65+.22*Le(u,c,46),yaw:ar*Le(u,c,47),phase:ar*Le(u,c,48),seed:Le(u,c,49),base:Math.min(h-.04,x.min-.015),top:b,cap:p,bound:v})}let a=0;for(let c=-45;c<=115&&a<420;c++)for(let u=-61;u<=61&&a<420;u++){const d=(u+.18+.64*Le(u,c,81))*.32,f=(c+.18+.64*Le(u,c,82))*.32,m=Qr(d,f);if(m<.42||m>3.7||Math.abs(d)<1.5&&f>4.2&&f<12.6)continue;const g=is(d,f),v=Ho(d*.8+11,f*.8,83);if(g<.3||v<.57||Le(u,c,84)>.65*nn(.5,.83,v))continue;const p=.041+.071*Le(u,c,85)**1.4,h=p*1.18,x=_r(t.height,d,f),b=Fr(t.height,d,f,h),M=Math.min(Fr(t.original,d,f,h).min-.014,yc(d,f,h)-.004,We-.045),y=Math.min(M,x+p*(.55+.27*Le(u,c,86)));y-x<.018||i({x:d,z:f,radius:p,stretch:.58+.34*Le(u,c,87),yaw:ar*Le(u,c,88),phase:ar*Le(u,c,89),seed:Le(u,c,90),base:Math.min(x-.023,b.min-.009),top:y,cap:M,bound:h})&&a++}return{stones:e,rejected:o,clusterCount:a}}const Sc=[ir(128,127,116),ir(150,142,122),ir(107,115,107),ir(160,150,133),ir(117,108,96)];function hh(t){const n=t.radius>.22?14:t.radius<.085?7:9,e=t.radius>.22?6:3,o=[],r=[],s=[],i=[],a=Sc[Math.min(Sc.length-1,Math.floor(t.seed*Sc.length))],c=Math.cos(t.yaw),u=Math.sin(t.yaw),l=t.top-t.base;function d(m,g,v,p,h){const x=.91+.11*Math.sin(h*2+t.phase+p*4)+.045*Math.cos(h*5-p*8+t.phase),b=Wn(.7,1,nn(.08,.68,p));o.push(t.x+m*c-v*u,t.base+g,t.z+m*u+v*c),r.push(...a.map((M,y)=>M*x*b*(y===1?1.02:1))),s.push((m+v*.38)/.33+t.seed*11,(v*.48+g)/.33+t.seed*7)}d(0,0,0,0,0);for(let m=0;m<e;m++){const g=(m+1)/(e+1),v=Math.pow(Math.sin(Math.PI*g),.62)*(1.02-.18*g);for(let p=0;p<n;p++){const h=p/n*ar,x=1+.075*Math.sin(h*3+t.phase)+.045*Math.cos(h*5+t.phase*.7+g*2),b=Math.cos(h)*t.radius*v*x,M=Math.sin(h)*t.radius*t.stretch*v*x;d(b,l*yr(g+.035*Math.sin(h*2+t.phase)*Math.sin(Math.PI*g)),M,g,h)}}const f=o.length/3;d(0,l,0,1,0);for(let m=0;m<n;m++){const g=(m+1)%n;i.push(0,1+m,1+g);for(let v=0;v<e-1;v++){const p=1+v*n+m,h=1+v*n+g,x=p+n,b=h+n;i.push(p,x,h,h,x,b)}i.push(f,1+(e-1)*n+g,1+(e-1)*n+m)}return{position:o,color:r,uv:s,index:i}}function Wx(t){const n=new Map;for(const e of t){const o=`${Math.floor(e.x/11)},${Math.floor(e.z/11)}`;n.has(o)||n.set(o,{position:[],color:[],uv:[],index:[]});const r=n.get(o),s=hh(e),i=r.position.length/3;r.position.push(...s.position),r.color.push(...s.color),r.uv.push(...s.uv);for(const a of s.index)r.index.push(a+i)}return n}const Ki=(t,n)=>(t%n+n)%n;function _c(t,n,e,o){const r=t*e,s=n*e,i=Math.floor(r),a=Math.floor(s),c=nn(0,1,r-i),u=nn(0,1,s-a),l=(d,f)=>Le(Ki(d,e),Ki(f,e),o);return Wn(Wn(l(i,a),l(i+1,a),c),Wn(l(i,a+1),l(i+1,a+1),c),u)}function jx(t,n){const o=t*39,r=n*39,s=Math.floor(o),i=Math.floor(r);let a=1/0,c=.5;for(let v=-1;v<=1;v++)for(let p=-1;p<=1;p++){const h=s+v,x=i+p,b=Ki(h,39),M=Ki(x,39),y=h+.18+.64*Le(b,M,51),w=x+.18+.64*Le(b,M,52),S=.19+.25*Le(b,M,53),_=o-y,L=r-w,C=Le(b,M,59)*ar,E=Math.cos(C),P=Math.sin(C),A=_*E-L*P,T=_*P+L*E,q=1+.12*Math.sin(Math.atan2(T,A)*3+Le(b,M,60)*ar),D=Math.hypot(A,T*(.82+.76*Le(b,M,54)))/(S*q);D<a&&(a=D,c=Le(b,M,55))}const u=_c(t,n,113,56),l=_c(t,n,14,57),d=_c(t,n,27,58),f=(1-u)**5,m=(1-nn(.6,1.04,a))*nn(.15,.58,c)*(.35+.65*nn(.25,.75,l)),g=.75+l*.14+u*.075-f*.14+m*(.03+c*.18)-nn(.62,.96,d)*.085;return{color:[yr(g*1.025),yr(g),yr(g*.948)],height:.45+l*.09+u*.055+m*.2-f*.07,roughness:yr(.87+l*.1-m*.15)}}const Ya=Object.freeze({size:512,x0:-22,z0:-18,width:44,depth:60});function Xx(t,{size:n=Ya.size,x0:e=Ya.x0,z0:o=Ya.z0,width:r=Ya.width,depth:s=Ya.depth}={}){const i=new Uint8Array(n*n).fill(255),a=r/n,c=s/n;let u=0;for(const l of t){const d=l.radius*1.9,f=Math.cos(l.yaw),m=Math.sin(l.yaw),g=Math.max(0,Math.floor((l.x-d-e)/a)),v=Math.min(n-1,Math.ceil((l.x+d-e)/a)),p=Math.max(0,Math.floor((l.z-d-o)/c)),h=Math.min(n-1,Math.ceil((l.z+d-o)/c));for(let x=p;x<=h;x++)for(let b=g;b<=v;b++){const M=e+(b+.5)*a-l.x,y=o+(x+.5)*c-l.z,w=(M*f+y*m)/l.radius,S=(-M*m+y*f)/(l.radius*l.stretch),_=Math.hypot(w,S);if(_>=1.75)continue;u++;const L=(1-nn(.48,1.75,_))*.37,C=x*n+b;i[C]=Math.min(i[C],Math.round(255*(1-L)))}}return{data:i,size:n,x0:e,z0:o,width:r,depth:s,visited:u}}function Vx(t,n){const e=qe(),o=qe(),r=3.14,s=2310979,i=13605715,a=15647869;for(let c=0;c<6;c++){let f=function(v,p,h=0){const x=r*Math.cos(Math.PI/6)+.116+h;return qt(x*l-v*d,p,x*d+v*l)},m=function(v,p,h,x,b,M){const y=_t(M),w=e.vertex(f(v,h-x*.5,b),y,h*2,v);e.vertex(f(p,h-x*.5,b),y,h*2,p),e.vertex(f(p,h+x*.5,b),y,(h+x)*2,p),e.vertex(f(v,h+x*.5,b),y,(h+x)*2,v),e.quad(w,w+1,w+2,w+3)},g=function(v,p=.0052){pe(o,v.map(([h,x])=>f(h,x,.012)),p,p,v.length-1,4,i)};const u=(c+.5)*Te/6,l=Math.cos(u),d=Math.sin(u);for(const v of[-1,1]){const p=c===1?.84:.011;m(v*p,v*1.3,4.27,.162,.003,s);for(const x of[-1,1])m(v*p,v*1.31,4.27+.089*x,.016,.006,10774070),m(v*p,v*1.31,4.27+.064*x,.006,.007,a),g([[v*1.278,4.27],[v*1.278,4.27+.047*x],[v*1.192,4.27+.047*x],[v*1.192,4.27+.018*x],[v*1.229,4.27+.018*x]]);const h=c===1?2:6;for(let x=0;x<h;x++){const b=v*(1.164-(x+.5)*.168);g([[b-.084,4.27],[b-.038,4.293],[b,4.319],[b+.038,4.293],[b+.084,4.27]]),g([[b-.084,4.27],[b-.038,4.247],[b,4.221],[b+.038,4.247],[b+.084,4.27]])}}}un(t,e.geometry(!0),so("额枋·石绿彩画",{...n.wood,roughness:.84,side:ye}),"六面额枋·石绿底",!1),un(t,o.geometry(),so("额枋·旧金",{roughness:.49,metalness:.43}),"六面额枋·如意回纹",!1)}function Yx(t,n,e,o){const r=Math.min(t,n,e);return r<.018||!["wood","stone"].includes(o)?0:Math.min(o==="stone"?.006:.003,r*.12)}function ph(t,n,e,o=.003){if(![t,n,e,o].every(v=>Number.isFinite(v)&&v>0))throw new Error("Invalid bevel dimensions");const r=[t/2,n/2,e/2],s=Math.min(o,...r.map(v=>v*.25)),i=r.map(v=>v-s),a=[],c=[],u=[],l=[],d=(v,p)=>v.map((h,x)=>h-p[x]),f=(v,p)=>[v[1]*p[2]-v[2]*p[1],v[2]*p[0]-v[0]*p[2],v[0]*p[1]-v[1]*p[0]],m=(v,p)=>v.reduce((h,x,b)=>h+x*p[b],0);function g(v,p){const h=Math.sqrt(m(p,p)),x=p.map(S=>S/h);m(f(d(v[1],v[0]),d(v[2],v[0])),x)<0&&v.reverse();const b=p.findIndex(S=>Math.abs(S)===Math.max(...p.map(Math.abs))),M=(b+1)%3,y=(b+2)%3,w=a.length/3;for(const S of v)a.push(...S),c.push(...x),u.push(S[M]/(r[M]*2)+.5,S[y]/(r[y]*2)+.5);for(let S=1;S<v.length-1;S++)l.push(w,w+S,w+S+1)}for(let v=0;v<3;v++)for(const p of[-1,1]){const h=(v+1)%3,x=(v+2)%3,b=[0,0,0];b[v]=p,g([[-1,-1],[1,-1],[1,1],[-1,1]].map(([M,y])=>{const w=[0,0,0];return w[v]=r[v]*p,w[h]=i[h]*M,w[x]=i[x]*y,w}),b);for(const M of[-1,1]){const y=[0,0,0];y[v]=p,y[h]=M,g([[0,-1],[1,-1],[1,1],[0,1]].map(([w,S])=>{const _=[0,0,0];return _[v]=(w?i[v]:r[v])*p,_[h]=(w?r[h]:i[h])*M,_[x]=i[x]*S,_}),y)}}for(const v of[-1,1])for(const p of[-1,1])for(const h of[-1,1]){const x=[v,p,h];g([0,1,2].map(b=>i.map((M,y)=>(y===b?r[y]:M)*x[y])),x)}return{position:a,normal:c,uv:u,index:l}}function Yo(t,n,e,o=.003){const r=ph(t,n,e,o),s=new ae;return s.setAttribute("position",new It(r.position,3)),s.setAttribute("normal",new It(r.normal,3)),s.setAttribute("uv",new It(r.uv,2)),s.setIndex(r.index),s}function Gs(t,n,e){const o=t+n/(2*Math.cos(Math.PI/6)),r=t-n/(2*Math.cos(Math.PI/6)),s=new zo,i=new As;for(let f=0;f<6;f++){const m=f*Math.PI/3;f?(s.lineTo(Math.cos(m)*o,Math.sin(m)*o),i.lineTo(Math.cos(-m)*r,Math.sin(-m)*r)):(s.moveTo(Math.cos(m)*o,Math.sin(m)*o),i.moveTo(Math.cos(-m)*r,Math.sin(-m)*r))}s.closePath(),i.closePath(),s.holes.push(i);const a=new Po(s,{depth:e,bevelEnabled:!1,steps:1});a.rotateX(-Math.PI/2),a.translate(0,-e/2,0);const{position:c,normal:u,uv:l}=a.attributes,d=Math.PI/3;for(let f=0;f<c.count;f+=3){const m=(c.getX(f)+c.getX(f+1)+c.getX(f+2))/3,g=(c.getZ(f)+c.getZ(f+1)+c.getZ(f+2))/3,v=(Math.floor((Math.atan2(g,m)+Math.PI*2)/d)+.5)*d;for(let p=f;p<f+3;p++){const h=-Math.sin(v)*c.getX(p)+Math.cos(v)*c.getZ(p),x=Math.abs(u.getY(p))>.5?Math.cos(v)*c.getX(p)+Math.sin(v)*c.getZ(p):c.getY(p);l.setXY(p,x/.22,h/2)}}return a}function mh(t,n,e=0){const o=t.attributes.position;for(let r=0;r<o.count;r++)o.setZ(r,o.getZ(r)*(1+2*(o.getX(r)+e)*Math.tan(Math.PI/6)/n));return t.computeVertexNormals(),t}function Jx(t,n,e,o,r,s,i){const a=[],c=[],u=[];for(let f=0;f<2;f++)for(let m=0;m<=2;m++){const g=Xt.lerp(n,e,m/2),v=t.getPointAt(g),p=t.getTangentAt(g),h=new pt(p.z,0,-p.x).normalize();m===0&&i&&(v.copy(i.point),h.copy(i.across));for(const x of[o,r]){const b=v.clone().addScaledVector(h,x);a.push(b.x,b.y+(f?-.5:.5)*s,b.z),u.push(b.x,b.z)}}for(let f=0;f<2;f++){const m=f*2;c.push(m,m+2,m+1,m+1,m+2,m+3,m+6,m+7,m+8,m+7,m+9,m+8)}const l=[0,1,3,5,4,2];for(let f=0;f<l.length;f++){const m=l[f],g=l[(f+1)%l.length],v=a.length/3,p=new pt(...a.slice(m*3,m*3+3)).distanceTo(new pt(...a.slice(g*3,g*3+3)));for(const h of[m,g,m+6,g+6])a.push(...a.slice(h*3,h*3+3));u.push(0,s,p,s,0,0,p,0),c.push(v,v+1,v+2,v+1,v+3,v+2)}const d=new ae;return d.setAttribute("position",new It(a,3)),d.setAttribute("uv",new It(u,2)),d.setIndex(c),d.computeVertexNormals(),d}function Pu(t,n,e=.004,o){const r=Math.min(e,n/4),s=t.map(p=>new Yt(p.x,p.z)),i=wr.area(s)>0,a=t.map((p,h)=>{const x=s[(h+t.length-1)%t.length],b=s[h],M=s[(h+1)%t.length],y=b.clone().sub(x).normalize(),w=M.clone().sub(b).normalize(),S=new Yt(-y.y,y.x).multiplyScalar(i?1:-1),_=new Yt(-w.y,w.x).multiplyScalar(i?1:-1),L=S.clone().add(_).multiplyScalar(r/Math.max(.15,1+S.dot(_)));return L.length()>r*2.5&&L.setLength(r*2.5),p.clone().add(new pt(L.x,0,L.y))}),c=[a,t.map(p=>p.clone().add(new pt(0,-r,0))),t.map(p=>p.clone().add(new pt(0,r-n,0))),a.map(p=>p.clone().add(new pt(0,-n,0)))],u=[],l=[],d=[],f=t.reduce((p,h)=>p.add(h),new pt).multiplyScalar(1/t.length);function m(p,h){p[1].clone().sub(p[0]).cross(p[2].clone().sub(p[0])).dot(h)<0&&p.reverse();const x=u.length/3,b=Math.abs(h.y)>.9;for(const M of p)u.push(M.x,M.y,M.z),l.push(b?M.x*1.3:(Math.abs(h.x)>Math.abs(h.z)?M.z:M.x)*1.3,b?M.z*1.3:M.y*1.3);for(let M=1;M<p.length-1;M++)d.push(x,x+M,x+M+1)}const g=o||wr.triangulateShape(a.map(p=>new Yt(p.x,p.z)),[]);for(const p of g)m(p.map(h=>c[0][h]),new pt(0,1,0)),m(p.map(h=>c[3][h]),new pt(0,-1,0));for(let p=0;p<3;p++)for(let h=0;h<t.length;h++){const x=(h+1)%t.length,b=t[h].clone().add(t[x]).multiplyScalar(.5).sub(f);b.y=0,m([c[p][h],c[p][x],c[p+1][x],c[p+1][h]],b)}const v=new ae;return v.setAttribute("position",new It(u,3)),v.setAttribute("uv",new It(l,2)),v.setIndex(d),v.computeVertexNormals(),v}function vh(t,n,e,o,r,s,i){const a=Jx(t,n,e,o,r,s,i),c=[0,1,3,5,4,2].map(l=>new pt().fromBufferAttribute(a.attributes.position,l)),u=Pu(c,s,Math.min(.005,(r-o)*.06),[[0,1,5],[1,2,5],[5,2,4],[2,3,4]]);return a.dispose(),u}function Zx(t,n){const e=n*Math.cos(Math.PI/6);let o=t.map(r=>r.clone());for(let r=0;r<6&&o.length;r++){const s=Math.PI/6+r*Math.PI/3,i=Math.cos(s),a=Math.sin(s),c=[];for(let u=0;u<o.length;u++){const l=o[u],d=o[(u+1)%o.length],f=l.x*i+l.y*a-e,m=d.x*i+d.y*a-e;f<=1e-9&&c.push(l),(f<-1e-9&&m>1e-9||f>1e-9&&m<-1e-9)&&c.push(l.clone().lerp(d,f/(f-m)))}o=c}return o.filter((r,s)=>r.distanceToSquared(o[(s+1)%o.length])>1e-12)}function $x(t){const n=Math.min(...t.map((i,a)=>i.distanceTo(t[(a+1)%t.length]))),e=Pu(t.map(i=>new pt(i.x,.012,i.y)),.012,Math.min(.0025,n*.08)),{position:o,normal:r,uv:s}=e.attributes;for(let i=0;i<o.count;i++)Math.abs(r.getY(i))>.5?s.setXY(i,o.getX(i)*1.3,o.getZ(i)*1.3):s.setXY(i,(Math.abs(r.getX(i))>.5?o.getZ(i):o.getX(i))*1.3,o.getY(i)*1.3);return e}const Il=.683;function Qx(){const t=[[0,0],[.258,0],[.272,.005],[.28,.015],[.282,.027],[.28,.035],[.274,.039],[.273,.045],[.278,.051],[.28,.062],[.279,.081],[.269,.098],[.252,.11],[.233,.121],[.216,.138],[.207,.154],[.204,.169],[.203,.186],[.205,.2],[.21,.209],[.213,.215],[.213,.222],[.207,.228],[.204,.23],[.204,.235],[.214,.239],[.217,.245],[.217,.257],[.213,.264],[.202,.272],[.198,.279],[.194,.285],[.188,.287],[0,.287]],n=ho(t,48),{position:e,uv:o}=n.attributes,r=t.length;for(let i=0;i<e.count;i++){const a=o.getX(i),c=e.getY(i),u=e.getX(i),l=e.getZ(i),d=Math.hypot(u,l),f=a*Math.PI*2,m=i%r,g=[0,.14,.52,.86,1,.72,.4,.12,0][m-9]??0,p=1+((63e-5*Math.sin(7*f+c*35)+48e-5*Math.cos(17*f-c*20))*(m<2||m>=31?0:1)+g*(.0048+.0048*Math.cos(12*f)))/Math.max(.1,d);e.setXYZ(i,u*p,c,l*p),m<2||m>=32?o.setXY(i,u*1.3,l*1.3):o.setXY(i,a*2,c*1.3)}n.computeVertexNormals();const s=n.attributes.normal;for(let i=0;i<r;i++){const a=r*48+i,c=new pt().fromBufferAttribute(s,i).add(new pt().fromBufferAttribute(s,a));if(i===0||i===r-1)for(let u=i;u<e.count;u+=r)s.setXYZ(u,0,i===0?-1:1,0);else c.normalize(),s.setXYZ(i,c.x,c.y,c.z),s.setXYZ(a,c.x,c.y,c.z)}return n}function tM(){const t=ho([[0,0],[.169,0],[.174,.021],[.176,.186],[.177,.3],[.176,.62],[.171,1.2],[.157,2.35],[.142,3.19],[.14,3.35],[0,3.35]],40),{position:n,uv:e}=t.attributes;for(let o=0;o<n.count;o++)e.setXY(o,e.getX(o)*3,n.getY(o)/2.45);return t}function Pf(t,n){const e=t,o=n/2;return ho([[e-.012,-o],[e-.003,-o],[e,-o+.002],[e,-o+.005],[e-.002,-o+.008],[e-.001,-o+.011],[e-.001,o-.011],[e-.002,o-.008],[e,o-.005],[e,o-.002],[e-.003,o],[e-.012,o],[e-.012,-o]],40)}function eM(t){const n=t/2,e=new zo;e.moveTo(-n,.052),e.lineTo(n,.052),e.lineTo(n,-.003),e.quadraticCurveTo(n-.07,-.003,n-.12,-.07),e.lineTo(-n+.12,-.07),e.quadraticCurveTo(-n+.07,-.003,-n,-.003),e.closePath();const o=new Po(e,{depth:.145,bevelEnabled:!1,curveSegments:3,steps:1});return o.translate(0,0,-.0725),o}function Ms(t){return-.03+Math.sin(t*Math.PI)*.46}function nM(t,n){const e=(s,i)=>{const a=Math.cos(s*Math.PI)*.46*Math.PI/6.5,c=Math.hypot(1,a),u=5+s*6.5-i*.16*a/c,l=Ms(s)-.24+i*.16/c;return new Yt(-u,l)},o=[];for(let s=0;s<=2;s++)o.push(e(Xt.lerp(t,n,s/2),1));for(let s=2;s>=0;s--)o.push(e(Xt.lerp(t,n,s/2),-1));const r=new Po(new zo(o),{depth:.21,bevelEnabled:!1,steps:1});return r.rotateY(Math.PI/2),r.translate(-.105,0,0),r}const Yr=.57;function Lc(t,n){return[4.7+t*Math.cos(Yr)+n*Math.sin(Yr),16.3-t*Math.sin(Yr)+n*Math.cos(Yr)]}const Ui=[{side:-1,end:[-5.39,-1.63],height:1.935},{side:1,end:[4.82,1.13],height:1.68}].map(t=>{const n=[2.29*t.side,0],e=t.end[0]-n[0],o=t.end[1],r=[(t.end[0]+n[0])/2,o/2];return{...t,start:n,mid:r,yaw:-Math.atan2(o*t.side,e*t.side),length:Math.hypot(e,o)}}),ki=[[-1.48,11.8],[1.51,11.8]],ko={x:-7.93,z:18.26},ta={x:8.38,z:30.32,angle:Math.atan2(1.08,5.92)},oM=(t,n,e,o,r)=>[t+e*Math.cos(r)+o*Math.sin(r),n+o*Math.cos(r)-e*Math.sin(r)],Ol=(t,n)=>oM(ta.x,ta.z,t,n,ta.angle),gh=[[-1.15,17.89,.84,.87],[-.42,17.75,.62,.55],[.46,17.27,.56,.45],[2.77,18.77,.59,.63],[3.38,18.77,.45,.42],[9.77,14.92,.5,.68],[9.49,15.42,.66,.59],[8.95,15.47,.47,.44],[9.86,18.74,.71,.56],[10.37,18.25,.6,.66],[9.65,19.27,.46,.38],[-7.28,17.87,.61,.68],[-6.85,18.29,.54,.53],[-7.51,18.73,.49,.42],[1.61,28.5,.77,.78],[2.36,28.75,.59,.55],[.93,28.06,.48,.45],[6.21,31.16,.62,.53],[5.77,30.85,.72,.74],[5.32,30.34,.63,.62],[10.38,30.33,.47,.49],[10.42,29.77,.61,.52]];function rM(t){for(const n of Ui){const[e,o]=Lc(...n.mid);t.stamp(e,o,n.length*.57,.29,Yr+n.yaw,.31,1,.6);for(const[r,s]of[n.start,n.end])t.stamp(...Lc(r,s),.32,.33,0,.245,1,.61)}for(const n of[-1,1])t.stamp(...Lc(n*1.64,0),.86,.3,Yr,.29,1,.55);for(const[n,e]of ki)t.stamp(n,e,.35,.35,0,.22,1,.56);for(let n=0;n<=6;n++){const[e,o]=Ol(0,.12+n*.286);t.stamp(e,o,1.46,.43,ta.angle,.26,1,.5)}t.stamp(ko.x,ko.z,.54,.51,.65,.61,1,.57);for(const[n,e,o]of gh)t.stamp(n,e,o*.66,o*.61,0,.44,.83,.43)}function Nl(t,n=!1,e=!1){return t.onBeforeCompile=o=>{o.vertexShader=`varying vec3 masonryP;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
masonryP=(modelMatrix*vec4(transformed,1.)).xyz;`),o.fragmentShader=`varying vec3 masonryP;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 site=(masonryP.xz-vec2(4.7,16.3))*mat2(.841901,-.539632,.539632,.841901);
      float y=masonryP.y;
      float u=${e?"masonryP.z+.81*masonryP.x":"site.x+.36*site.y"};
      float top=${e?"3.04":"abs(site.x)<2.32?3.36:(site.x<0.?1.94:1.69)"};
      vec2 st=vec2(u,y);
      float bloom=texture2D(normalMap,st*.61+.083).g;
      float salt=texture2D(normalMap,st*vec2(1.52,.19)+.032*bloom).r;
      float pits=texture2D(normalMap,st*vec2(4.1,3.2)).g;
      float low=1.-smoothstep(.29,.81,y+.29*(bloom-.5)+.28*(salt-.5));
      float drip=1.-smoothstep(.026,.42,top-y+.34*(salt-.45));
      float streak=pow(clamp(1.-salt,0.,1.),2.)*(1.-smoothstep(.0,1.3,top-y));
      float run=.49*sin(u*11.13+2.6*bloom)+.37*sin(u*22.+salt*3.);
      float waterline=texture2D(map,st*vec2(.57,1.26)).g;
      float old=texture2D(normalMap,vec2(.391*u,y*.41)).r;
      float limeDust=smoothstep(.43,.58,.45*salt+.33*old+.22*pits);
      float spall=smoothstep(.62,.78,.64*pits+.36*bloom);
      float lip=1.-smoothstep(.025,.127,top-y);
      vec3 grain=vec3(1.)+vec3(.23,.20,.18)*(bloom-.5)+.09*(pits-.5);
      float damp=clamp(low*(.74+.41*run)+.44*drip+.58*streak+.14*limeDust,0.,1.);
      diffuseColor.rgb*=grain*(.86+.15*waterline+.08*old-.18*spall-.32*lip-.19*drip);
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.51,.58,.48),damp);
      ${n?`
       float kiln=.5+.5*sin(dot(floor(st*vec2(3.86,6.4)),vec2(3.65,9.43)));
       diffuseColor.rgb*=vec3(.8,.84,.83)*(.89+.11*kiln+.22*(salt-.5));
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.062,.080,.034),low*spall*.58);`:`
       float rim=abs(length(vec2(site.x,y-1.18))-1.739);
       float contact=${e?"0.":"(1.-smoothstep(.0,.118,rim))*(1.-smoothstep(.19,.36,abs(site.y)))"};
       diffuseColor.rgb*=vec3(1.03,1.008,.97)*(1.-.28*contact);
       diffuseColor.rgb*=.84+.24*smoothstep(.2,1.96,y)+.054*run*drip;`}
    `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
       roughnessFactor=clamp(.94+.16*(pits-.5)-.17*damp,.54,1.);`)},t.customProgramCacheKey=()=>"garden-masonry-"+Number(n)+"-"+Number(e),t}function aM(t,n){const e=ln(5625),o=qe(),r=qe(),s=qe(),i=(v,p,h)=>qt(v,p,h);function a(v,p,h,x,b,M,y,w,S=.004,_=0){const L=Yo(p,h,x,Math.min(S,p/5,h/5,x/5));L.rotateZ(_),L.translate(b,M,y);const C=L.attributes.position,E=[];for(let A=0;A<C.count;A++){const T=qt().fromBufferAttribute(C,A);E.push(v.vertex(T,_t(w,.85+.14*L.attributes.normal.getY(A)),T.x+.63*T.z,T.y+.26*T.z))}const P=L.index.array;for(let A=0;A<P.length;A+=3)v.tri(E[P[A]],E[P[A+1]],E[P[A+2]]);L.dispose()}function c(v,p,h,x){pe(v,p.map(b=>i(...b)),h,h*.92,Math.max(2,p.length*2-2),5,x,0,.018)}const u=4674400,l=3358018,d=8491158,f=6846332,m=[[4.86,3.198,.046,.451,d],[4.9,3.247,.061,.517,l],[5.04,3.307,.058,.601,f],[5.2,3.364,.074,.693,u]];for(const[v,p,h,x,b]of m)a(o,v,h,x,0,p,0,b,.009);for(const v of[-1,1]){const p=(x,b,M)=>[x,b,M*v],h=(x,b,M)=>c(o,x.map(y=>p(...y)),b,M);for(let x=0;x<38;x++){const b=(x-18.5)*.13,M=3.386+.006*Math.sin(x*8.67),y=[6714497,5134691,6121585,5463907][x%4];pe(r,[qt(b,M,v*.35),qt(b,M,v*.473)],.056,.054,1,12,y,x,.012),h([[b-.053,M-.039,.455],[b,M-.092,.455],[b+.053,M-.039,.455]],.011,f);for(let w=0;w<5;w++){const S=w*Te/5;pe(o,[qt(b+.009*Math.cos(S),M+.009*Math.sin(S),v*.476),qt(b+.034*Math.cos(S),M+.034*Math.sin(S),v*.477)],.01,.006,1,4,8818837)}}a(o,2.16,.205,.055,0,3.048,v*.215,l,.013);for(let x of[-1,1]){a(o,2.22,.026,.065,0,3.048+x*.109,v*.233,f),a(o,.036,.21,.066,x*1.091,3.048,v*.235,d);for(let w=0;w<5;w++){const S=x*(.128+.208*w);h([[S-.104,3.015,.255],[S,3.08,.26],[S+.104,3.015,.255]],.011,d),h([[S-.104,3.015,.255],[S,2.983,.26],[S+.104,3.015,.255]],.009,f)}const b=2.237*x;a(o,.179,2.66,.096,b,1.846,v*.221,f,.009);for(const w of[-1,1])a(o,.026,2.59,.041,b+.065*w,1.843,v*.281,u);for(const[w,S,_,L]of[[.528,.273,.096,.146],[.614,.226,.072,.121],[2.935,.256,.075,.143],[3.02,.3,.072,.18],[3.117,.36,.13,.22]])a(o,S,_,L,b,w,v*(.182+L*.5),u,.009);for(let w=0;w<11;w++)a(o,.177,.064,.024,b,.786+.19*w,v*.264,f);const M=x*1.946;for(const w of[-1,1])h([[M-.157,2.54,.23],[M,2.54+w*.194,.239],[M+.157,2.54,.23]],.014,u);for(let w=0;w<11;w++){const S=w/10,_=x*(1.235+.81*S);a(o,.049,.075,.05,_,3.127,v*.234,w%2?f:u)}const y=2.36*x;h([[y,3.04,.272],[2.411*x,3.12,.304],[2.47*x,3.246,.323],[2.532*x,3.28,.37]],.036,f)}}for(const v of[-1,1])c(r,[[0,3.534,0],[1.62*v,3.54,0],[2.28*v,3.577,0],[2.56*v,3.693,0]],.062,u),c(r,[[2.27*v,3.535,0],[2.47*v,3.61,0],[2.47*v,3.753,0],[2.389*v,3.765,0],[2.37*v,3.713,0]],.029,f);for(const v of Ui){const p=v.yaw,h=v.length,x=v.height*.54,b=(M,y,w)=>[v.mid[0]+M*Math.cos(p)+w*Math.sin(p),y,v.mid[1]-M*Math.sin(p)+w*Math.cos(p)];for(const M of[-1,1]){for(const y of[-1,1])c(s,[b(-.574,x+.553*y,.167*M),b(.574,x+.553*y,.167*M)],.021,5653301),c(s,[b(.554*y,x-.57,.167*M),b(.554*y,x+.57,.167*M)],.021,5653301);for(let y=0;y<2;y++){const w=Math.round(h/.326)+y,S=h/w;for(let _=0;_<w;_++){const L=(_+.5)*S-h*.5,C=(A,T)=>qt(...b(L+A,T,.197*M)),E=.019+.111*y,P=o.vertex(C(-S*.48,E),_t(u,e(.6,1)),L,E);o.vertex(C(S*.48,E),_t(u),L+S,E),o.vertex(C(S*.48,E+.104),_t(f),L+S,E+.104),o.vertex(C(-S*.48,E+.104),_t(f),L,E+.104),o.quad(P,P+1,P+2,P+3)}}}}const g=new Ge;g.name="月洞·梅纹门楼",g.position.set(4.7,.01,16.3),g.rotation.y=Yr,t.add(g);for(const[v,p,h]of[[o,"月洞·砖雕门楼","stone"],[r,"月洞·脊吻与滴水","tile"],[s,"月洞·漏窗木线","wood"]]){const x=so(p,{...n[h],side:ye,roughness:.93,normalScale:new Yt(.67,.67)});un(g,v.geometry(!0),x,p)}return{drips:76,piers:2,lintel:!0}}const zf=Math.PI*2;function sM(){const t=[],n=(r,s,i,a,c=.038)=>t.push([r,s,i,a,c]);for(const r of[-1,1]){for(const s of[-1,1])n(0,r*.45,s*.45,0,.051),n(.222*s,.222*r,.445*s,.445*r),n(.112*s,.338*r,.112*s,.454*r,.031),n(.338*s,.112*r,.454*s,.112*r,.031);n(0,r*.23,0,r*.46,.042),n(r*.23,0,r*.46,0,.042)}const o=r=>{const s=.198+.034*Math.cos(4*r);return[s*Math.cos(r),s*Math.sin(r)]};for(let r=0;r<32;r++)n(...o(zf*r/32),...o(zf*(r+1)/32),.031);return t}function iM(t,n){const e=[],o=[],r=[],s=n*6;for(const a of[-1,1]){const c=e.length/3;for(let l=0;l<=s;l++){const d=t*(l/s-.5),f=.045*(.5+.5*Math.cos(l*Math.PI/3))**1.45,m=.046*(d*2/t)**6;for(const[g,v]of[[0,.102],[.112,.051],[.227,.011],[.263,0],[.263,-.041],[0,.022]])e.push(d,v+m+f,g*a),o.push(d/.38,(g+.4*v)/.38)}const u=(l,d,f)=>a>0?r.push(l,f,d):r.push(l,d,f);for(let l=0;l<s;l++)for(let d=0;d<6;d++){const f=c+6*l+d,m=c+6*l+(d+1)%6;u(f,f+6,m),u(m,f+6,m+6)}for(let l=0;l<4;l++){const d=c+s*6;u(c+5,c+l,c+l+1),u(d+5,d+l+1,d+l)}}const i=new ae;return i.setAttribute("position",new It(e,3)),i.setAttribute("uv",new It(o,2)),i.setIndex(r),i.computeVertexNormals(),i}function cM(t,{brick:n,lime:e,mortar:o,uv:r}){let s=82410,i=0,a=0;function c(l,d,f,m){const g=l.attributes.position,v=[],p=.9+.1*Rt(s++,41);if(d.vertexColors){for(let x=0;x<g.count;x++){const b=g.getY(x),M=g.getX(x),y=g.getZ(x),w=1-Xt.smoothstep(b+.024*Math.cos(11*M),-.1,.46),S=d===e?Xt.smoothstep(b,1.48,2):0,_=p*(.987+.013*Math.cos(5*y+17*M+b*4)-.22*w-.053*S);v.push(_*(1-.069*w),_,_*(1-.115*w))}l.setAttribute("color",new It(v,3))}const h=new me(l,d);return h.castShadow=!0,h.receiveShadow=!0,h.name=m,f.add(h),h}function u(l,d,f,m,g,v,p,h,x,b=0,M=0){const y=b?Yo(v,p,h,b):new da(v,p,h);return M&&y.rotateZ(M),y.translate(f,m,g),c(r(y,d===e?.82:.43),d,l,x)}for(const l of[-1,1])u(t,n,l*1.624,-.052,0,1.468,.141,.486,"月门·石槛下脚",.009);for(const l of Ui){const d=new Ge;t.add(d),d.name="庭院·斜折漏窗墙",d.rotation.y=l.yaw,d.position.set(l.mid[0],0,l.mid[1]);const f=l.length,m=l.height,g=m*.54,v=(w,S,_,L,C,E,P,A,T,q)=>u(d,w,S,_,L,C,E,P,A,T,q);v(o,0,.067,0,f,.37,.343,"折墙·入土灰基");const p=new zo,h=(w,S,_,L,C)=>{w.moveTo(S,L),w.lineTo(_,L),w.lineTo(_,C),w.lineTo(S,C),w.closePath()};h(p,-f/2,f/2,.222,m);const x=new As;h(x,-.531,.531,g+.531,g-.531),p.holes.push(x);const b=new Po(p,{depth:.286,bevelEnabled:!0,bevelSegments:1,bevelSize:.005,bevelThickness:.005,steps:1});b.translate(0,0,-.143),c(r(b,.82),e,d,"折墙·灰泥与通透窗洞");for(const w of[-1,1]){const S=w<0;v(n,0,g+.493*w,0,S?1.176:1.084,.086,S?.423:.367,"漏窗·承台横楣",.007),v(n,.493*w,g,0,.084,.905,.368,"漏窗·竖框",.005),v(n,.46*w,g,0,.028,.941,.232,"漏窗·回口");const _=w*(f/2-.082);v(e,_,m/2+.045,0,.315,m-.009,.353,"折墙·收头柱",.007),v(n,_,.075,0,.383,.382,.412,"折墙·石柱脚",.012);const L=Math.floor(f/.38);for(let C=0;C<L;C++)v(n,f*((C+.5)/L-.5),.118,w*.176,f/L-.012,.222,.029,"折墙·墙裙面砖")}v(n,0,.275,0,f+.054,.077,.394,"折墙·压顶线脚",.004);for(const[w,S,_,L,C]of sM())v(n,(w+_)*.5,g+(S+L)*.5,0,Math.hypot(_-w,L-S)+.009,C,.107+.004*(i%5),"漏窗·菱花棂",0,Math.atan2(L-S,_-w)),i++;v(n,0,m+.012,0,f+.18,.086,.397,"折墙·出挑檐口",.006);const M=Math.round((f+.26)/.147);a+=M;const y=iM(f+.26,M);y.translate(0,m+.04,0),c(y,n,d,"折墙·双坡筒瓦"),v(n,0,m+.182,0,f+.3,.103,.12,"折墙·压脊",.012)}return{screens:Ui.length,windowBars:i,roofChannels:a}}const pr=Math.PI*2,vn=(t,n=0,e=1)=>Math.min(e,Math.max(n,t)),ea=Xt.lerp;function Ea(t,n,e){let o=Math.imul(t,374761393)^Math.imul(n,668265263)^e;return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296}function he(t,n,e,o,r){const s=t*e,i=n*o,a=Math.floor(s),c=Math.floor(i),u=s-a,l=i-c,d=u*u*(3-2*u),f=l*l*(3-2*l),m=a>=0&&a<e?a:(a%e+e)%e,g=c>=0&&c<o?c:(c%o+o)%o,v=m+1===e?0:m+1,p=g+1===o?0:g+1;return ea(ea(Ea(m,g,r),Ea(v,g,r),d),ea(Ea(m,p,r),Ea(v,p,r),d),f)}function lM(t,n){const r=t*14,s=n*11,i=Math.floor(r),a=Math.floor(s);let c=1/0,u=1/0,l=.5;for(let d=-1;d<=1;d++)for(let f=-1;f<=1;f++){const m=i+f,g=a+d,v=(m%14+14)%14,p=(g%11+11)%11,h=Ea(v,p,8162),x=Ea(v,p,6321),b=Math.hypot(m+.1+h*.8-r,g+.1+x*.8-s);b<c?(u=c,c=b,l=h):b<u&&(u=b)}return{gap:u-c,tone:l}}const uM=Object.freeze({patina:879,wood:0,bark:117,stone:529,tile:911,plaster:380,endgrain:771,linen:0,paper:0,gateBrick:1207,gateLime:1561,sediment:2671});function Rf(t,n,e){const o=vn((t-n)/(e-n));return o*o*(3-2*o)}function fM(t,n,e){const o=uM[t],r=he(n,e,5,5,71+o),s=he(n,e,96,96,109+o);if(t==="gateBrick"){const i=he(n,e,38,51,717),a=he(n,e,229,237,1003),c=Math.pow(1-he(n,e,89,101,621),7),u=he(n,e,9,7,914),l=he(n,e,87,13,361),d=vn((he(n,e,61,59,527)-.75)*4),f=.73+r*.07+u*.1+i*.065-c*.37+d*.15;return{color:[f*.975,f,f*1.014],height:.5+i*.07+a*.045+l*.02-c*.4,roughness:.76+i*.15+c*.16+d*.08}}if(t==="gateLime"){const i=he(n,e,13,8,511),a=he(n,e,241,239,149),c=Math.pow(1-he(n,e,121,119,131),7),u=.91+r*.025+i*.035+a*.018-c*.17;return{color:[u,u*.997,u*.982],height:.5+i*.025+a*.052-c*.24,roughness:.84+i*.11+c*.05}}if(t==="sediment")return jx(n,e);if(t==="wood"){const i=Math.sin((n-.34)*Math.PI),a=Math.sin((e-.58)*Math.PI),c=Math.exp(-(i*i*54+a*a*21)),u=he(n,e,8,3,512)*4+c*8,l=Math.pow(.5+.5*Math.sin(n*pr*41+u),12),d=Math.pow(he(n,e,151,16,219),4),f=he(n,e,14,3,92),m=he(n,e,230,29,201),g=Math.pow(he(n,e,76,4,721),18),v=.72+f*.17+r*.055-l*.12-d*.2-c*.14-g*.34;return{color:[v*1.028,v,v*.955],height:.51-l*.1-d*.22-g*.65+m*.022,roughness:.61+f*.22+d*.16+g*.18}}if(t==="bark"){const i=lM(n+he(n,e,19,23,413)*.035,e+he(n,e,27,13,829)*.027),a=Math.exp(-i.gap*34)*(.48+he(n,e,32,41,339)*.52),c=he(n,e,22,43,631),u=Math.pow(1-c,6),l=Math.pow(he(n,e,18,155,172),13),d=vn((he(n,e,27,32,901)-.69)*5)*vn((r-.43)*3),f=.6+c*.13+r*.09+i.tone*.12-a*.23-u*.22+l*.32;return{color:[f*.98+d*.09,f+d*.13,f*.947+d*.1],height:.48+c*.1+s*.045-a*.35-u*.25+l*.12,roughness:.8+c*.16+a*.1}}if(t==="stone"){const i=he(n,e,241,239,552),a=he(n,e,29,35,308),c=.093*(r-.5)+.035*(a-.5)+.009*(s-.5),u=he(n+c,e+c,6,24,1171),l=he(n+c,e+c,7,9,681),d=Math.exp(-Math.abs(l-.54)*69)*(.24+.76*u),f=Math.exp(-Math.abs(l-.495)*108)*vn((.53-u)*3.4),m=Math.pow(1-s,11)*(.18+.82*a),g=vn((i-.84)*7),v=.635+.122*r+.105*u+.086*a+.073*i+.137*d-.176*f-.22*m+.027*g,p=Math.max(0,r-.61)*.11;return{color:[v+p,v+.003*g,v*.985-p],height:.46+.052*a+.043*s+.032*i-.22*m+.013*d-.105*f,roughness:.675+.13*a+.092*u+.14*m-.051*d-.028*g}}if(t==="patina"){const i=he(n,e,9,51,119),a=vn((.63-r)*1.8)*(.26+.74*he(n,e,21,19,18)),c=he(n,e,97,22,812),u=.92+.045*i+.045*c-.23*a;return{color:[u-.12*a,u+.055*a,u+.17*a],height:.5,roughness:.6+.125*c+.25*a+.055*(1-i)}}if(t==="tile"){const i=he(n,e,167,155,723),a=he(n,e,9,8,816),c=Math.pow(1-i,7),u=he(n,e,3,7,816),l=he(n,e,196,212,627),d=Math.sin((e*38+Math.sin(n*pr)*.16)*pr),f=vn((he(n,e,24,19,71)-.66)*3)*a,m=.64+r*.12+a*.18-u*.1-c*.29+f*.17;return{color:[m*.968+a*.015,m,m*1.013-a*.026],height:.49+i*.065+l*.025-c*.3+d*.016,roughness:.64+a*.2+c*.22+f*.12}}if(t==="plaster"){const i=he(n,e,11,6,105),a=he(n,e,206,198,402),c=Math.pow(1-s,6),u=.83+r*.06+i*.055+a*.025-c*.15;return{color:[u,u*.997,u*.975],height:.5+i*.025+a*.045-c*.16,roughness:.82+i*.14}}if(t==="endgrain"){const i=n-.47,a=e-.54,c=Math.atan2(a,i),u=Math.hypot(i,a),l=u*(1+.035*Math.sin(3*c+.4)+.021*Math.cos(5*c-1.1))+.01*Math.sin(17*u+2*c)*Math.min(1,u*8),d=l*170+1.25*Math.sin(l*22)+.53*Math.sin(l*47),f=Math.pow(.5+.5*Math.sin(d),5),m=Math.pow(.5+.5*Math.sin(d-.7),2),g=Math.pow(1-he(n,e,137,151,771),8)*(.45+.55*m),v=Math.pow(.5+.5*Math.cos(c*37+Math.sin(u*15)),16)*Rf(u,.04,.24),p=Math.pow(.5+.5*Math.cos(c*7+.23*Math.sin(u*12)+.3),100)*Rf(u,.16,.51)*(.5+.5*he(n,e,12,12,726)),h=.79+r*.075-f*.14-m*.025-g*.24+s*.022+v*.025-p*.31;return{color:[h*1.025,h,h*.945],height:.51-f*.085-g*.22-p*.29+v*.016+s*.019,roughness:.69+f*.09+g*.12+p*.13}}if(t==="linen"){const i=Math.sin(n*pr*32),a=Math.sin(e*pr*32),c=i*a,u=.965+c*.022+s*.009;return{color:[u,u,u*.994],height:.5+c*.055,roughness:1}}if(t==="paper"){const i=he(n,e,56,9,112),a=he(n,e,13,68,731),c=Math.pow(.5+.5*Math.cos(n*pr*8),28),u=Math.pow(Math.abs(Math.cos(e*Math.PI)),6),l=Math.pow(.5+.5*Math.cos(22*pr*e+.21*Math.sin(8*n*pr)),4),d=he(n,e,37,48,270),f=.802+i*.12+a*.055+d*.063-c*.154-u*.18-l*.124;return{color:[f,f*.993,f*.97],height:.5,roughness:1}}throw new Error(`Unknown surface: ${t}`)}function Ks(t,n,e,o=!1){const r=document.createElement("canvas");r.width=r.height=n;const s=r.getContext("2d"),i=s.createImageData(n,n);i.data.set(e),s.putImageData(i,0,0);const a=new jn(r);return a.name=t,a.wrapS=a.wrapT=ro,a.colorSpace=o?Sn:uo,a.anisotropy=8,a}function dM(t,n){const e=document.createElement("canvas");e.width=e.height=n;const o=e.getContext("2d");o.drawImage(t,0,0,n,n);const r=o.getImageData(0,0,n,n).data,s=Math.max(8,Math.round(n*.025));for(let f=0;f<2;f++)for(let m=0;m<s;m++){const g=m/s,v=.5*(1-g*g*(3-2*g));for(let p=0;p<n;p++){const h=(f?m*n+p:p*n+m)*4,x=(f?(n-1-m)*n+p:p*n+n-1-m)*4;for(let b=0;b<3;b++){const M=r[h+b],y=r[x+b];r[h+b]=ea(M,y,v),r[x+b]=ea(y,M,v)}}}const i=[0,0,0],a=new Float32Array(n*n);for(let f=0;f<a.length;f++){for(let m=0;m<3;m++)i[m]+=r[f*4+m];a[f]=(r[f*4]*.2126+r[f*4+1]*.7152+r[f*4+2]*.0722)/255}for(let f=0;f<3;f++)i[f]=Math.max(1,i[f]/a.length);const c=new Float32Array(a.length),u=new Float32Array(a.length),l=5,d=11;for(let f=0;f<n;f++){let m=0;for(let g=-l;g<=l;g++)m+=a[f*n+(g+n)%n];for(let g=0;g<n;g++)c[f*n+g]=m/d,m+=a[f*n+(g+l+1)%n]-a[f*n+(g-l+n)%n]}for(let f=0;f<n;f++){let m=0;for(let g=-l;g<=l;g++)m+=c[(g+n)%n*n+f];for(let g=0;g<n;g++)u[g*n+f]=m/d,m+=c[(g+l+1)%n*n+f]-c[(g-l+n)%n*n+f]}return{pixels:r,means:i,luminance:a,low:u}}function ka(t,n){const e=t==="patina"||t==="linen"||t==="paper"?128:t==="plaster"||t==="endgrain"||t==="gateBrick"||t==="sediment"?256:t==="gateLime"?384:512,o=new Uint8ClampedArray(e*e*4),r=new Float32Array(e*e),s=new Uint8ClampedArray(e*e*4),i=n?dM(n,e):null;for(let m=0;m<e;m++)for(let g=0;g<e;g++){const v=m*e+g,p=fM(t,g/e,m/e);if(i){const h=t==="stone"?.52:t==="tile"?.53:t==="wood"?.66:1;p.color=p.color.map((M,y)=>M*(1-h)+i.pixels[v*4+y]/i.means[y]*.77*h);const x=i.luminance[v]-i.low[v],b=t==="bark"?.72:t==="wood"?.225:t==="stone"?.23:.32;p.height=.5+x*b+(p.height-.5)*(t==="bark"?.145:.426),p.roughness=t==="bark"?vn(p.roughness*.48+(.77-x*.22)*.52,.6,.98):vn(p.roughness*.77+(.7-x*.47)*.23,.51,.98)}for(let h=0;h<3;h++)o[v*4+h]=vn(p.color[h])*255;o[v*4+3]=255,r[v]=p.height,s.set([255,Math.round(vn(p.roughness)*255),255,255],v*4)}if(i){for(let m=0;m<e;m++){const g=m*e*4;o.copyWithin(g+(e-1)*4,g,g+4)}o.copyWithin((e-1)*e*4,0,e*4)}const a=Ks(`${t}-albedo`,e,o,!0);if(i&&(a.userData.source=`authored-${t}-v6`),t==="paper")return{map:a};if(t==="patina"){const m=Ks("patina-roughness",e,s);return m.userData.gltfMetallicRoughness=!0,{map:a,roughnessMap:m}}const c=new Uint8ClampedArray(e*e*4),u=(m,g)=>r[(g+e)%e*e+(m+e)%e],l=t==="bark"?4.5:t==="linen"?.8:t==="plaster"?2:3.2;for(let m=0;m<e;m++)for(let g=0;g<e;g++){const v=vn((u(g-1,m)-u(g+1,m))*l,-.65,.65),p=vn((u(g,m+1)-u(g,m-1))*l,-.65,.65),h=Math.hypot(v,p,1);c.set([Math.round((v/h*.5+.5)*255),Math.round((p/h*.5+.5)*255),Math.round((.5/h+.5)*255),255],(m*e+g)*4)}const d=Ks(`${t}-normal`,e,c);if(t==="linen")return{map:a,normalMap:d};const f=Ks(`${t}-roughness`,e,s);return f.userData.gltfMetallicRoughness=!0,{map:a,normalMap:d,roughnessMap:f}}function mi(t,n,e){const o=document.createElement("canvas");o.width=n,o.height=e;const r=o.getContext("2d",{willReadFrequently:!0});return r.imageSmoothingQuality="high",r.drawImage(t,0,0,n,e),r}function Cc(t,n,e=!1){const o=new jn(n.canvas);return o.name=t,o.colorSpace=e?Sn:uo,o.wrapS=o.wrapT=ro,o.anisotropy=8,o}function If(t,n,e){const o=t==="wood",r=t==="crag"?512:448,s=o?384:r,i=o?512:r,a=mi(n,n.width,n.height),c=a.getImageData(0,0,n.width,n.height),u=c.width,l=c.height;for(let M=0;M<2;M++)for(let y=0;y<4;y++){const w=(1-y/4)**2*.5;for(let S=0;S<(M?u:l);S++){const _=(M?y*u+S:S*u+y)*4,L=(M?(l-1-y)*u+S:S*u+u-1-y)*4;for(let C=0;C<3;C++){const E=c.data[_+C],P=c.data[L+C];c.data[_+C]=ea(E,P,w),c.data[L+C]=ea(P,E,w)}}}a.putImageData(c,0,0);const d=Cc(t+"-albedo",a,!0),f=mi(e,s,i),m=f.getImageData(0,0,s,i),g=m.data,v=o?690:155;for(let M=0;M<g.length;M+=4){const y=(g[M]-127.5)/v,w=(g[M+1]-127.5)/v,S=127.5/Math.sqrt(y*y+w*w+1);g[M]=127.5+y*S,g[M+1]=127.5+w*S,g[M+2]=127.5+S}f.putImageData(m,0,0);const p=mi(e,256,256),h=p.getImageData(0,0,256,256);for(let M=0;M<h.data.length;M+=4){const y=vn(.58+h.data[M+2]/590,.59,.99);h.data[M]=255,h.data[M+1]=255*y,h.data[M+2]=255}p.putImageData(h,0,0);const x=Cc(t+"-normal",f),b=Cc(t+"-roughness",p);b.userData.gltfMetallicRoughness=!0;for(const M of[d,x,b])M.userData.source="polyhaven-"+t+"-52";return{map:d,normalMap:x,roughnessMap:b}}function hM(t={}){const n=Object.fromEntries(["wood","bark","stone","tile","plaster","endgrain","linen","paper","patina"].map(o=>{const r=t[o+"Detail"],s=t[o];return[o,s&&r?If(o,s,r):ka(o,s)]}));t.crag&&t.cragDetail&&(n.crag=If("crag",t.crag,t.cragDetail));const e=n.tile;for(const[o,r]of[["normalMap",384],["roughnessMap",256]]){const s=e[o],i=mi(s.image,r,r);if(o==="normalMap"){const a=i.getImageData(0,0,r,r),c=a.data;for(let u=0;u<c.length;u+=4){const l=c[u]-127.5,d=c[u+1]-127.5,f=c[u+2]-127.5,m=127.5/Math.sqrt(l*l+d*d+f*f);c[u]=127.5+l*m,c[u+1]=127.5+d*m,c[u+2]=127.5+f*m}i.putImageData(a,0,0)}s.image=i.canvas,s.needsUpdate=!0}for(const o of Object.values(n.linen))o.repeat.set(8,24);return n}function pM(){const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d"),o=e.createImageData(128,128);for(let i=0;i<128;i++)for(let a=0;a<128;a++){const c=(a+.5)/128,u=(i+.5)/128,l=he(c,u,106,104,661),d=he(c,u,35,46,241),f=he(c,u,6,7,487),m=he(c,u,13,10,915),g=c+.045*f+.007*d,v=u+.09*m+.014*d+.003*l,p=he(g,v,8,45,646),h=he(g,v,5,6,561),x=Math.exp(-Math.abs(h-.5)*113)*(.25+.75*p),b=Math.exp(-Math.abs(h-.534)*82)*r(m),M=Math.pow(1-l,6)*(.58+.42*f),y=.59+.14*f+.145*p+.086*d+.095*l+.155*x-.195*b-.39*M,w=vn((f-.65)*3.4)*(1-.77*d);o.data.set([255*vn(y-.049*w),255*vn(y+.006*f),255*vn(y-.016-.095*w),255],4*(i*128+a))}function r(i){return Xt.smoothstep(i,.16,.75)}e.putImageData(o,0,0);const s=new jn(n);return s.name="山石·方解石细脉",s.wrapS=s.wrapT=ro,s.anisotropy=4,s.colorSpace=Sn,s}const Aa=Object.freeze({radius:1.47,centerY:1.17,outerRadius:1.7,bricks:44,depth:.464}),Of=(t,n)=>new Yt(t,n);function vi(t,n=.32){const{position:e,normal:o,uv:r}=t.attributes;for(let s=0;s<e.count;s++){const i=Math.abs(o.getX(s)),a=Math.abs(o.getY(s)),c=Math.abs(o.getZ(s));a>=i&&a>=c?r.setXY(s,e.getX(s)/n,e.getZ(s)/n):r.setXY(s,(i>c?e.getZ(s):e.getX(s))/n,e.getY(s)/n)}return t}function mM(t,n){const e=[];for(let o=0;o<t.length;o++){const r=t[o],s=t[(o+1)%t.length];r.y>=n&&e.push(r),(r.y-n)*(s.y-n)<0&&e.push(r.clone().lerp(s,(n-r.y)/(s.y-r.y)))}return e}function Tc(t,n,{inner:e=1.479,outer:o=1.7,depth:r=Aa.depth,bevel:s=.005,segments:i=4}={}){const a=[];for(let g=0;g<=i;g++){const v=Xt.lerp(t,n,g/i);a.push(Of(Math.cos(v)*o,Aa.centerY+Math.sin(v)*o))}for(let g=i;g>=0;g--){const v=Xt.lerp(t,n,g/i);a.push(Of(Math.cos(v)*e,Aa.centerY+Math.sin(v)*e))}const c=mM(a,.012+s),u=new zo(c);u.closePath();const l=new Po(u,{depth:r-2*s,bevelEnabled:s>0,bevelSize:s,bevelThickness:s,bevelSegments:1,steps:1});l.translate(0,0,-r/2+s);const{position:d,normal:f,uv:m}=l.attributes;for(let g=0;g<d.count;g++){const v=d.getX(g),p=d.getY(g)-Aa.centerY;let h=Math.atan2(p,v);for(;h<t-.01;)h+=Math.PI*2;const x=Math.hypot(v,p),b=(h-t)*(e+o)/2,M=Math.abs(f.getZ(g))>.5,y=Math.abs((f.getX(g)*v+f.getY(g)*p)/x)>.65,w=(t+n)/2,S=-Math.sin(w)*v+Math.cos(w)*p,_=Math.cos(w)*v+Math.sin(w)*p-e;m.setXY(g,(M?S:y?b:x-e)/.32,(M?_:d.getZ(g))/.32)}return l}function Us(t,n,e,o=!0){const{position:r,normal:s,uv:i}=t.attributes,a=new Float32Array(r.count*3),c=e.name.includes("青砖")?.65+Rt(n,101)*.34:.92+Rt(n,101)*.08,u=(Rt(n,105)-.5)*.045;for(let l=0;l<r.count;l++){const d=o?(1-Xt.smoothstep(r.getY(l),.02,.46))*.12:0,f=Math.max(Math.abs(s.getX(l)),Math.abs(s.getY(l)),Math.abs(s.getZ(l)))<.94?.025:0,m=c-d+f;a.set([Math.min(1,m+u),Math.min(1,m+d*.05),Math.min(1,m-u-d*.12)],l*3),i.setXY(l,i.getX(l)+Rt(n,106)*5,i.getY(l)+Rt(n,107)*5)}return t.setAttribute("color",new It(a,3)),e.vertexColors=!0,t}function vM({gate:t,mats:n}){for(const b of[...t.children])b.userData.gateCoping||(b.removeFromParent(),b.geometry?.dispose());const e=ka("gateBrick"),o=new Me({name:"月洞门·手作青砖",color:"#8b969b",...e,normalScale:new Yt(.55,.55),roughness:1,vertexColors:!0}),r=new Me({name:"月洞门·细砂灰泥",color:"#d6d6c8",...ka("gateLime"),normalScale:new Yt(.34,.34),roughness:1,vertexColors:!0});Nl(r),Nl(o,!0);const s=new Me({name:"月洞门·灰缝",color:"#747971",...e,normalScale:new Yt(.26,.26),roughness:1}),i=(b,M,y)=>{const w=new me(b,M);return w.name=y,w.castShadow=!0,w.receiveShadow=!0,t.add(w),w},{centerY:a,radius:c,outerRadius:u,bricks:l}=Aa,d=u+.016,f=Math.asin(a/d),m=new zo;m.moveTo(-2.35,0),m.lineTo(-Math.sqrt(d**2-a**2),0),m.absarc(0,a,d,Math.PI+f,-f,!0),m.lineTo(2.35,0),m.lineTo(2.35,3.34),m.lineTo(-2.35,3.34),m.closePath();const g=new Po(m,{depth:.38,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2,curveSegments:96,steps:1});g.translate(0,0,-.19),vi(g,.82),i(Us(g,10,r),r,"月洞门·双面灰泥墙");const v=Math.asin(a/c),p=-v,h=Math.PI+v*2;i(Tc(p,p+h,{inner:c,outer:d,depth:.418,bevel:0,segments:176}),s,"月洞门·内退灰缝底层");for(let b=0;b<l;b++){const y=Tc(p+b/l*h+.0063,p+(b+1)/l*h-.0063);i(Us(y,20+b,o),o,`月洞门·径向券砖·${b+1}`)}for(const b of[-.21,.21]){const M=Tc(p,p+h,{inner:1.718,outer:1.746,depth:.026,bevel:.002,segments:176});M.translate(0,0,b),i(Us(M,90,o),o,"月洞门·外缘细线脚")}let x=0;for(const b of[-1,1])for(let M=0;M<4;M++){const y=.014+M*.132,w=y+.12,S=Math.sqrt(d**2-(a-w)**2)+.042,_=2.35-S,L=M%2?3:2;for(let C=0;C<L;C++){const E=_/L-.009,P=Yo(E,.12,.424,.004);P.translate(b*(S+_/L*(C+.5)),(y+w)/2,0),vi(P),i(Us(P,100+x,o),o,"月洞门·错缝墙裙"),x++}}for(const b of[-1.97,1.97])for(const M of[-.209,.209]){const y=new me(new Vo(.148,.014,5,32),o);y.position.set(b,2.54,M),y.castShadow=!0,y.receiveShadow=!0,t.add(y);for(let w=0;w<4;w++){const S=w*Math.PI/2,_=new me(new Vo(.048,.008,4,18),o);_.position.set(b+Math.cos(S)*.048,2.54+Math.sin(S)*.048,M),_.castShadow=!0,_.receiveShadow=!0,t.add(_)}}return t.userData.wings=cM(t,{brick:o,lime:r,mortar:s,uv:vi}),t.userData.masonry={...Aa,wallBricks:x,jointDepth:.023,uvMetres:.32,twoSided:!0},{ringBricks:l,wallBricks:x,medallions:4}}const Ia=(t,n,e)=>new pt(t,n,e);function Gl(t,n){const e=t.getTangentAt(n);return{point:t.getPointAt(n),across:Ia(e.z,0,-e.x).normalize()}}const xh=()=>({point:Ia(0,.015,11.505),across:Ia(1,0,0)});function gM(t,n){const e=[],o=[],r=[];for(let a=0;a<=128;a++){const{point:c,across:u}=a?Gl(t,n+(1-n)*a/128):xh();for(const l of[-1,1]){const d=c.x+u.x*l*.898,f=c.z+u.z*l*.898;for(const m of[c.y+.028,-.116])e.push(d,m,f),r.push(d+1.4*m,f-.81*m)}if(a){const l=a*4;for(const[d,f]of[[0,2],[2,3],[3,1],[1,0]])o.push(l-4+d,l+d,l-4+f,l-4+f,l+d,l+f)}}for(const a of[0,512]){const c=[a,a+2,a+1,a+2,a+3,a+1];o.push(...a?c.reverse():c)}const i=new ae;return i.setAttribute("position",new It(e,3)),i.setAttribute("uv",new It(r,2)),i.setIndex(o),i.computeVertexNormals(),i}function xM({garden:t,mats:n,box:e,mesh:o,path:r,start:s}){let i=714600;const a=(x,b)=>(x.name=b,x.userData.surfaceSeed=i++,x),c=(x,b,M,y,w,S,_=n.stone,L=0)=>{const C=e(x,b,M,y,w,S,_,t);return C.rotation.y=L,a(C,"听水台·承石")};a(o(gM(r,s),n.stoneDark,null,t),"园路·通长灰土路基");const u=Ms(0)+.09,l=.677,d=(l-u)/4;for(let x=0;x<4;x++){const b=3.535+x*.416,M=l-d*x,y=2.13-.032*x;a(c(y-.068,M+.019,.408,0,(M-.159)/2,b-.018,n.stoneDark),"踏跺·落地踢面"),a(c(y,.073,.414,0,M-.0365,b),"踏跺·整石踏面");for(const w of[-1,1])a(c(.151,M+.16,.41,w*(y*.5+.062),(M-.04)*.5,b,n.stoneDark),"踏跺·垂带石")}a(c(1.826,.169,.224,0,u-.0845,4.893,n.stone),"石桥·过渡落脚石");const f=(x,b,M)=>{const[y,w]=Ol(x,b);return Ia(y,M,w)},m=[[-.904,0],[.904,0],[1.5,.53],[1.5,1.57],[1.09,1.96],[-1.09,1.96],[-1.5,1.57],[-1.5,.53]],g=(x,b,M,y,w)=>a(o(Pu(x.map(([S,_])=>f(S,_,b)),M,.005),y,null,t),w);g(m,.036,.17,n.stoneDark,"听水台·八角基座");const v=.995,p=m.map(([x,b])=>[.62*x,v+(b-v)*.62]);g(p,.075,.042,n.stone,"听水台·整心石");for(let x=0;x<8;x++){const b=(x+1)%8,M=[m[x],m[b],p[b],p[x]],y=M.reduce((S,_)=>S+_[0]/4,0),w=M.reduce((S,_)=>S+_[1]/4,0);g(M.map(([S,_])=>[y+(S-y)*.979,w+(_-w)*.979]),.075,.042,x%3===0?n.stoneDark:n.stone,"听水台·攒边石")}function h(x,b,M,y,w,S,_){const[L,C]=Ol(x,b);return c(M,w,y,L,S,C,_,ta.angle)}for(const x of[.685,1.39])h(-1.12,x,.37,.195,.06,.105,n.stoneDark),h(-1.12,x,.292,.151,.259,.2605,n.stone),h(-1.12,x,.396,.219,.057,.4165,n.stoneDark);h(-1.12,1.038,.465,1.34,.091,.4875,n.stone);for(const[x,b]of ki){a(c(.528,.094,.528,x,-.058,b,n.stoneDark),"石灯·入土基石"),a(c(.458,.044,.458,x,.008,b,n.stone),"石灯·须弥座");const M=ho([[0,.928],[.329,.938],[.387,.943],[.389,.97],[.356,.976],[.275,1.001],[.202,1.036],[.129,1.092],[.064,1.167],[0,1.168]],4);M.rotateY(Math.PI/4);const y=M.attributes.position;for(let S=0;S<y.count;S++)y.setY(S,y.getY(S)+.028*(Math.hypot(y.getX(S),y.getZ(S))/.39)**4);M.computeVertexNormals(),a(o(vi(M,.7),n.stoneDark,Ia(x,0,b),t),"石灯·收分坡檐");const w=ho([[0,1.146],[.071,1.161],[.075,1.182],[.046,1.198],[.053,1.229],[.041,1.257],[.014,1.283],[0,1.301]],12);a(o(w,n.stone,Ia(x,0,b),t),"石灯·宝珠")}return{treads:4,rise:d,lanternFootings:ki.length,apronFlags:9,bedTop:.058,bedBottom:-.116}}function MM(t,n,e,o){const r=ln(903702),s=n.getLength()*(1-e),i=qe(),a=qe(),c=[],u=M=>e+(1-e)*M/s,l=new Me({name:"园路·旧青石与雨痕",...o.stone,roughness:.94,normalScale:new Yt(.91,.91),vertexColors:!0}),d=so("园路·黑白卵石",{roughness:.97,side:ye});let f=0,m=0,g=0;function v(M,y,w,S,_,L){const C=vh(n,u(M),u(y),w,S,_,M===0?xh():void 0),{position:E,normal:P}=C.attributes,A=r(0,17),T=r(0,13),q=r(-.0024,.0015),D=r(-.002,.002),R=_t(L,r(.74,1.09)),z=r(-.67,.53),N=Math.cos(z),k=Math.sin(z),O=[],K=Gl(n,u((M+y)/2));for(let B=0;B<E.count;B++){const Y=E.getX(B),W=E.getY(B),j=E.getZ(B),J=P.getY(B),$=(Y-K.point.x)*K.across.x+(j-K.point.z)*K.across.z,F=(Y-K.point.x)*-K.across.z+(j-K.point.z)*K.across.x,V=Math.max(0,1-Math.abs($)*1.48),ot=J>.95?1:J>.1?.78:.62,U=i.vertex(qt(Y,W+q+D*F-.003*V,j),R.clone().multiplyScalar(ot),A+(.94*N*Y+.94*k*j)+.32*W,T+(.91*N*j-.91*k*Y)+.63*W),st=Math.min($-w,S-$,(y-M)*.5-Math.abs(F));c.push(V,Math.max(0,st),A/17,J),O.push(U)}const G=C.index.array;for(let B=0;B<G.length;B+=3)i.tri(O[G[B]],O[G[B+1]],O[G[B+2]]);C.dispose(),f++}let p=0,h=0;for(;p<s-.001;){let M=p+r(.38,.57);s-M<.28&&(M=s);const w=[-.57,...h%4===0?[0]:h%4===2?[r(-.27,-.135),r(.22,.39)]:[r(.09,.27)*(h%3?1:-1)],.57];for(let S=1;S<w.length;S++)v(p?p+.004:0,M-.0037,w[S-1]+.003,w[S]-.003,.092,[10132888,10856352,11907491,10001823,11775648][Math.floor(r(0,5))]);p=M,h++}const x=Math.round(s/.535);for(const M of[-1,1]){let y=function(S,_,L,C,E,P,A=1){const{point:T,across:q}=Gl(n,u(S)),D=T.clone().addScaledVector(q,M*_),R=qt(-q.z,0,q.x),z=_t(P,r(.78,1.11)*A),N=Math.cos(E),k=Math.sin(E),O=r(.011,.017);D.y+=.028;const K=a.vertex(D.clone().add(qt(0,O,0)),z);for(let G=0;G<7;G++){const B=Te*G/7,Y=L*Math.cos(B)*r(.89,1.12),W=C*Math.sin(B)*r(.91,1.07),j=D.clone().addScaledVector(q,M*(Y*N-W*k)).addScaledVector(R,Y*k+W*N);a.vertex(j.add(qt(0,.005,0)),z.clone().multiplyScalar(.77)),a.vertex(j.add(qt(0,-.011,0)),z.clone().multiplyScalar(.42))}for(let G=0;G<7;G++){const B=K+1+2*G,Y=K+1+2*((G+1)%7);M>0?(a.tri(K,Y,B),a.quad(B,Y,Y+1,B+1)):(a.tri(K,B,Y),a.quad(Y,B,B+1,Y+1))}m++};for(let S=0;S<x;S++){const _=S*s/x,L=(S+1)*s/x;for(const[C,E,P,A]of[[.573,.612,.103,5527381],[.773,.889,.119,7568252]])v(S?_+.004:_,L-.004,M<0?-E:C,M<0?-C:E,P,A)}const w=Math.round(s/.48);for(let S=0;S<w;S++){const _=s/w,L=_*(S+.5);for(let C=0;C<5;C++){const E=Te*C/5+.26*S;y(L+.039*Math.sin(E),.692+.039*Math.cos(E),.026,.014,E,13089956)}y(L,.692,.014,.014,0,11173460),g++;for(let C=0;C<11;C++)for(let E=0;E<4;E++){const P=_*((C+.5)/11-.5)+r(-.004,.004),A=(E-1.5)*.037+r(-.003,.003);Math.hypot(P,A)<.081||y(L+P,.692+A,r(.015,.02),r(.017,.023),r(-.65,.65),[4804685,5199442,5922392,7434087,3488827][Math.floor(r(0,5))])}}}const b=i.geometry(!0);return b.setAttribute("paving",new It(c,4)),l.onBeforeCompile=M=>{M.vertexShader=`attribute vec4 paving; varying vec4 vPaving;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPaving=paving;`),M.fragmentShader=`varying vec4 vPaving;
`+M.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 st=vMapUv;
      vec3 vein=texture2D(map,st*vec2(.57,1.89)+.03).rgb;
      vec3 grit=texture2D(map,st*3.34+.314).rgb;
      float scuff=texture2D(map,st*vec2(.33,.51)+vec2(.21,.039)).g;
      float moss=(1.-smoothstep(.07,.37,vPaving.x))*(1.-smoothstep(.32,.66,vein.g+.20*grit.r));
      float porous=smoothstep(.24,.65,.6*scuff+.4*vein.g);
      float damp=(1.-porous)*(.45+.48*(1.-vPaving.x));
      diffuseColor.rgb*=.53+.72*vein.g+.32*grit.r+.17*vPaving.z;
      diffuseColor.rgb*=mix(vec3(1.),vec3(.37,.53,.52),damp);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.046,.058,.021),moss*.58);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor=clamp(.81+.21*grit.g-.29*vPaving.x-.39*damp,.3,.96);`)},un(t,b,l,"曲径·错缝青石"),un(t,a.geometry(),d,"曲径·卵石梅花边",!1),{flags:f,pebbles:m,flowers:g,length:s}}function Nf(t=!1){const n=[],e=[],o=[],r=t?6:8,s=1,i=(r+1)*(s+1);for(let u=0;u<2;u++)for(let l=0;l<=s;l++)for(let d=0;d<=r;d++){const f=d/r,m=l/s,g=Math.sin(f*Math.PI)*(t?-.14:.42);if(n.push((f-.5)*(.94+.06*m),g-u*.09+.18*m,m-.5),e.push(f,m),d<r&&l<s){const v=u*i+l*(r+1)+d,p=v+r+1;u===0?o.push(v,p,v+1,p,p+1,v+1):o.push(v,v+1,p,p,v+1,p+1)}}const a=[];for(let u=0;u<=r;u++)a.push(u);for(let u=1;u<=s;u++)a.push(u*(r+1)+r);for(let u=r-1;u>=0;u--)a.push(s*(r+1)+u);for(let u=s-1;u>0;u--)a.push(u*(r+1));for(let u=0;u<a.length;u++){const l=a[u],d=a[(u+1)%a.length],f=n.length/3;for(const m of[l,d,l+i,d+i])n.push(...n.slice(m*3,m*3+3)),e.push(...e.slice(m*2,m*2+2));o.push(f,f+1,f+2,f+1,f+3,f+2)}const c=new ae;return c.setAttribute("position",new It(n,3)),c.setAttribute("uv",new It(e,2)),c.setIndex(o),c.computeVertexNormals(),c.userData.shellLayerSize=i,c}function yn(t,n){const e=(u,l)=>{const d=Math.sin(u*127.1+l*311.7)*43758.5453;return d-Math.floor(d)},o=Math.floor(t),r=Math.floor(n),s=t-o,i=n-r,a=s*s*(3-2*s),c=i*i*(3-2*i);return Xt.lerp(Xt.lerp(e(o,r),e(o+1,r),a),Xt.lerp(e(o,r+1),e(o+1,r+1),a),c)}function oc(t,n){const e=yn(t*.46+14,n*.46+5),o=yn(t*1.84+12,n*1.84),r=yn(t*5.37,n*5.37-6),s=Xt.smoothstep(.47*o+.36*r+.17*(1-e),.61,.81);return{wet:e,clump:o,pore:r,earth:s}}function bM(t){const e=document.createElement("canvas");e.width=e.height=1024;const o=e.getContext("2d"),r=o.createImageData(1024,1024),{lerp:s,smoothstep:i}=Xt;for(let c=0;c<1024;c++)for(let u=0;u<1024;u++){const l=(u+.5)/16-32,d=(c+.5)/16-16,f=c*1024+u,{wet:m,clump:g,pore:v,earth:p}=oc(l,d),h=i(yn(l*.81+8,d*.81),.4,.8),x=(t?.cut[f]??0)/255,b=Math.max(p,i(x+.38*(v-.5)+.29*(g-.5),.095,.83)),M=(1-.66*(t?.shade[f]??0)/255)*(.72+g*.21+v*.38),y=116-37*m+33*(v-.5);r.data[4*f]=M*s(70+30*h-13*m,y,b),r.data[4*f+1]=M*s(89+15*h-4*m,y*.761,b),r.data[4*f+2]=M*s(35+7*m-5*h,y*.532,b),r.data[4*f+3]=255}o.putImageData(r,0,0);const a=new jn(e);return a.colorSpace=Sn,a.wrapS=a.wrapT=ro,a.anisotropy=8,a}function Mh(t=!1,n=0){const e=[],o=[],r=[],s=[];let i=4271+n*713;const a=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,c=new Vt("#49351c"),u=new Vt("#769050"),l=new Vt("#bc9253");for(let f=0;f<(t?21:6);f++){const m=f*2.39996+.65*a(),g=f<6,v=g?.165+a()*.171:.076+a()*.139,p=t?g?5:3:2,h=(t?.00164:.0038)+a()*(t?.0025:.0028),x=(g?.041:.023)+.087*a(),b=a()**1.6,M=Math.sqrt(a())*.049,y=m+1.14*a(),w=Math.cos(y)*M,S=Math.sin(y)*M,_=(a()-.5)*1.88,L=a()>.92,C=a(),E=new Vt("#95b95b"),P=u.clone().lerp(E,.63*C).lerp(l,L?.82:C*.13).multiplyScalar(.55+.61*a());for(let A=0;A<=p;A++){const T=A/p,q=A===p,D=T*(.17+.83*T)*(1+.26*b),R=m+_*T*.42,z=m+_*T,N=h*(1-.49*T-.29*T*T),k=A===0?-.018:v*T*(1-b*T*T*.72),O=c.clone().lerp(P,Math.min(1,T*1.88)).multiplyScalar(.47+.57*T);A===p&&O.lerp(l,L?.55:.044),O.multiplyScalar(1.8);const K=e.length/3,G=t?3:2;for(const B of q?[0]:t?[-1,0,1]:[-1,1]){e.push(w+Math.cos(R)*x*D-Math.sin(z)*B*N,k+(t&&!q&&!B?h*.24:0),S+Math.sin(R)*x*D+Math.cos(z)*B*N);const Y=B===0&&!q?1.12:B===1?.91:1;o.push(O.r*Y,O.g*Y,O.b*Y),r.push((B+1)*.5,T)}if(A)for(let B=0;B<G-1;B++){const Y=K-G+B;q?s.push(Y,Y+1,K):s.push(Y,Y+1,K+B,Y+1,K+B+1,K+B)}}}const d=new ae;return d.setAttribute("position",new It(e,3)),d.setAttribute("color",new It(o,3)),d.setAttribute("uv",new It(r,2)),d.setIndex(s),d.computeVertexNormals(),d}function bh(t,n,e,o=!1){const r=ln(54072),s=qe();let i=0,a=0,c=0;const u=[9799032,7432541,8812131,6641476,10918784];for(const f of n){if(f.edge<.27||r()>.184)continue;const{x:m,y:g,z:v,wear:p}=f,{earth:h,wet:x}=oc(m,v),b=r(.63,1.21),M=r(0,Te),y=te(M,1),w=te(M+1.571,1),S=(_,L,C)=>{const E=qt(m,0,v).addScaledVector(y,_*b).addScaledVector(w,L*b);return E.y=e(E.z,E.x)+C*b,E};if(o&&r()<.55){const _=_t(r()<.5?11501127:9794110,r(.61,1.13)),L=r(.043,.11);for(const C of[-1,1]){const E=s.vertex(S(0,0,.002),_);s.vertex(S(L*.51,L*.056*C,.003),_),s.vertex(S(L*.51,L*.056*C+.0017,.003),_),s.vertex(S(L,L*.18*C,.001),_),s.tri(E,E+1,E+2),s.tri(E+1,E+3,E+2)}a++}else if((h>.24||p>.06||f.height<.098)&&r()<.63){const _=r(.004,.022),L=_*r(.42,.74),C=_t(u[Math.floor(r(0,u.length))],r(.58,1.03)),E=s.vertex(S(_*.13,-_*.07,L),C);for(let P=0;P<6;P++){const A=Te*P/6,T=_*r(.82,1.22);s.vertex(S(T*Math.cos(A),.68*T*Math.sin(A),.16*L),C.clone().multiplyScalar(r(.41,.84))),s.vertex(S(T*.87*Math.cos(A),.59*T*Math.sin(A),-.52*L),C.clone().multiplyScalar(.24))}for(let P=0;P<6;P++){const A=E+1+P*2,T=E+1+(P+1)%6*2;s.tri(E,T,A),s.quad(A,T,T+1,A+1)}i++}else if(r()<.18+.26*p&&f.height<.31){const _=r(.001,.004),L=r(.025,.071),C=L*r(.1,.22),E=_t(r()<.66?9594423:11833424,r(.5,1.18));let P;for(let A=0;A<=5;A++){const T=A/5,q=T*L,D=5e-4+Math.sin(Math.PI*T)*C,R=_+.0032*Math.sin(T*6.1)**2,z=s.vertex(S(q,-D,R+.0017),E);s.vertex(S(q,0,R),E.clone().multiplyScalar(1.28)),s.vertex(S(q,D,R+.0031*T),E.clone().multiplyScalar(.81)),A&&(s.quad(P,z,z+1,P+1),s.quad(P+1,z+1,z+2,P+2)),P=z}a++}else if(x>.43&&f.height>.105&&r()<.093){const _=qt(m,g,v),L=te(M,.03,r(.052,.113)),C=_.clone().add(L),E=_t(7642179,r(.56,.94)),P=s.vertex(_,E);s.vertex(_.clone().addScaledVector(w,.002),E),s.vertex(C,E),s.tri(P,P+1,P+2);for(let A=0;A<3;A++){const T=te(M+A*Te/3,1,.16),q=te(M+A*Te/3+1.57,1),D=s.vertex(C,E.clone().multiplyScalar(.49));for(const[R,z]of[[.014,-.009],[.022,-.007],[.019,0],[.022,.007],[.014,.009]])s.vertex(C.clone().addScaledVector(T,R*b).addScaledVector(q,z*b).addScaledVector(on,Math.abs(z)*.48),E.clone().multiplyScalar(1.14+14*z));for(let R=1;R<=4;R++)s.tri(D,D+R,D+R+1)}c++}}const l=s.geometry(),d=un(t,l,so("岸土·碎石草木",{roughness:.97,side:ye}),o?"松汀·落针与苔草":"庭岸·砂砾与落叶",!1);return d.receiveShadow=!0,{stones:i,fallen:a,herbs:c}}const Ec=[4814390,7509322,9877086,5536576,3764292];function yM(t,n,e,o,r,s,i,a){const c=n.distanceTo(e),u=e.clone().sub(n).normalize(),l=o.clone().normalize(),d=qt().crossVectors(u,l).normalize(),f=5,m=10;for(let g=0;g<=m;g++){const v=g/m,p=4*v*(1-v),h=n.clone().lerp(e,v).addScaledVector(r,p),x=s*(.57+.55*Math.sin(2.78*v))*(1-.97*v**3),b=v*(.46+.52*Math.sin(a)),M=l.clone().multiplyScalar(Math.cos(b)).addScaledVector(d,Math.sin(b)),y=d.clone().multiplyScalar(Math.cos(b)).addScaledVector(l,-Math.sin(b));for(let w=0;w<f;w++){const S=w*.5-1,_=x*(.29*Math.exp(-8*S*S)+.045*Math.sin(11*v+a)*S),L=h.clone().addScaledVector(M,x*S).addScaledVector(y,_),C=i.clone().multiplyScalar((.28+.76*v**.59)*(w===2?1.21:w===1?.77:.93));g>7&&C.lerp(_t(11174719),.19*(g-7)*(.5+.5*Math.cos(a*14)));const E=t.vertex(L,C,S,v*c);g&&w&&t.quad(E-1-f,E-f,E,E-1)}}}function yh(t,n,e,o,r,s,i){const a=t.vertex(n,i.clone().multiplyScalar(.33));let c;for(let l=1;l<=4;l++){const d=l*.2,f=n.clone().lerp(e,d).addScaledVector(r,4*d*(1-d)),m=s*Math.sin(Math.PI*d)**.67*(1.26-.48*d),g=i.clone().multiplyScalar(.46+.58*d),v=t.vertex(f.clone().addScaledVector(o,-m),g);t.vertex(f.clone().addScaledVector(on,s*.32),g.clone().multiplyScalar(1.34)),t.vertex(f.clone().addScaledVector(o,m),g.clone().multiplyScalar(.82)),c?(t.quad(c,v,v+1,c+1),t.quad(c+1,v+1,v+2,c+2)):(t.tri(a,v,v+1),t.tri(a,v+1,v+2)),c=v}const u=t.vertex(e,i);t.tri(c,u,c+1),t.tri(c+1,u,c+2)}function wM(t,n,e){const o=e(.34,.64),r=e(0,Te),s=n.clone().add(te(r,e(.05,.18),o)),i=pe(t,[n,n.clone().lerp(s,.54),s],.008,.005,4,4,9611856);for(let u=0;u<3;u++){const l=i(.34+.2*u),d=te(r+Math.PI*u,.08,.18);yh(t,l,l.clone().add(d),te(r+1.57,1),qt(.011,.025,0),.016,_t(10726999))}const a=_t([7493309,7626921,9995995,14207982,5658536][Math.floor(e(0,5))]),c=1.7*r;for(let u=0;u<6;u++){const l=u%2===0,d=r+u*Te/6+.055*Math.sin(u+c),f=13,m=te(d,1),g=te(d+1.571,1),v=.89+.13*Math.sin(3*c+u*5);for(let p=0;p<=15;p++){const h=p/15,x=Math.sin(h*Math.PI),b=(.0016+(l?.033:.025)*x**.59)*(.51+1.19*h)*v,M=s.clone().addScaledVector(m,v*(l?.104*h+.014*x-.018*h**4:.043*Math.sin(3.07*h))).addScaledVector(on,v*(l?.041*x-.055*h*h:.1*h)).addScaledVector(g,.009*h*h*Math.sin(c+u));for(let y=0;y<f;y++){const w=(y-6)/6,S=Math.abs(w),_=.5+.5*Math.cos(w*19+4*h+u*.4),L=.01*x**.6*S**1.7*Math.sin(21*h-4*w+c+u)+.0024*x*Math.cos(11*w+4*h+u),C=M.clone().addScaledVector(g,w*b+L*.54).addScaledVector(on,.008*x*(1-w*w)+L).addScaledVector(m,.008*x*w*w+.004*S*L),E=a.clone().lerp(_t(15984893),.045+.33*S**4+(l?0:.18));E.multiplyScalar(.66+.31*_+.16*h),l&&(E.lerp(_t(16775405),Math.exp(-w*w*6-(h-.44)**2*11)),E.lerp(_t(16760358),Math.exp(-w*w*48-(h-.48)**2*21)));const P=t.vertex(C,E,w,2+h);y&&p&&t.quad(P-f-1,P-f,P,P-1)}}}for(let u=0;u<3;u++){const l=te(r+Te*u/3,.018,.043);pe(t,[s,s.clone().add(l)],.0034,.0021,2,4,16761957)}}function Gf(t,n){const e=so(t,{side:ye,roughness:.96});return e.onBeforeCompile=o=>{o.uniforms.windTime=n,o.vertexShader=`varying vec2 ribCoords; uniform float windTime;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    ribCoords=uv;
    float bend=.65*sin(windTime*.84+position.x*1.26+position.z*.71)+.35*sin(position.y*3.4+windTime*1.73);
    transformed.xz+=vec2(.048,.022)*bend*smoothstep(1.5,3.,position.y)*(1.-smoothstep(4.1,6.6,position.y));`),o.fragmentShader=`varying vec2 ribCoords;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float petal=step(1.9,ribCoords.y);
      float u=ribCoords.x,h=ribCoords.y-2.;
      float thread=(u*(7.+3.4*h)+.28*sin(6.*h+8.*u)+.18*cos(4.*h-20.*u))*6.283;
      float resolving=1.-smoothstep(.86,3.3,fwidth(thread));
      float silk=pow(.5+.5*cos(thread),4.)*resolving;
      float marking=smoothstep(.12,.31,abs(u))*(1.-smoothstep(.34,.77,h));
      diffuseColor.rgb*=1.-petal*silk*(.12+.46*marking);
      float strand=ribCoords.x*33.+.73*sin(ribCoords.y*37.)+.18*sin(ribCoords.x*53.);
      float vein=sin(strand)*.116+.051*sin(strand*2.61);
      float resolveVein=1.-smoothstep(.65,2.76,fwidth(strand));
      float greenLeaf=step(diffuseColor.r*1.22,diffuseColor.g);
      diffuseColor.rgb*=1.+resolveVein*vein*(.61+.39*greenLeaf);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.96,.94,.88),greenLeaf);`).replace("#include <opaque_fragment>",`
   #if NUM_DIR_LIGHTS > 0
     float back=clamp(dot(normalize(vViewPosition),-directionalLights[0].direction),0.,1.);
     float through=.5+.5*abs(dot(normal,directionalLights[0].direction));
     outgoingLight+=diffuseColor.rgb*directionalLights[0].color*through*(.014+.057*pow(back,6.));
   #endif
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"willow-transmission-55",e}function SM(t,{mats:n,shoreEdge:e,groundAt:o}){const r=ln(113768),s=qe(),i=qe(),a=qe(),c={value:0},u=qt(7.32,o(14.25,7.32)-.19,14.25),l=pe(s,[u,qt(7.18,.89,14.34),qt(7.51,2.25,14.16),qt(7.46,3.42,14.53),qt(7.94,4.6,14.64),qt(7.78,6.29,14.35)],.215,.073,29,13,10982004,1.3,.138);for(let x=0;x<8;x++){const b=x*2.4;pe(s,[l(.115),u.clone().add(te(b,.21,.35)),u.clone().add(te(b,.56,.091))],.092,.022,5,6,8943955,x)}const d=[[[7.62,3.47,14.39],[8.45,4.96,14.48],[9.53,5.36,14.28],[10.46,5.99,14.29],[11.53,6.11,14.44]],[[7.95,4.19,14.28],[8.47,5.77,14.11],[9.09,6.37,13.57],[10.18,6.67,13.32]],[[7.37,3.71,14.39],[6.85,4.63,14.03],[5.38,4.83,13.68],[4.33,5.41,13.92]],[[7.55,4.87,14.22],[7.18,5.43,13.94],[6.1,6.52,14.4],[5.61,6.8,14.24]],[[7.85,5.51,14.45],[8.89,6.26,15.56],[10.47,6.29,15.95]],[[7.42,3.97,14.56],[6.79,5.31,15.32],[5.32,5.61,15.34]],[[7.56,4.68,14.46],[8.21,4.52,15.32],[9.72,4.88,15.9]],[[7.94,5.52,14.32],[7.03,6.62,14.25],[7.16,7.18,13.21]]];let f=0;for(const[x,b]of d.entries()){const M=pe(s,[l([.49,.59,.53,.76,.82,.55,.66,.87][x]),...b.map(y=>qt(...y))],.119,.009,18,8,11640190,x);for(let y=0;y<12;y++){const w=y*2.4+x,S=M(.15+y*.075),_=S.clone().add(te(w,r(.35,.94),r(.12,.67))),L=pe(s,[S,S.clone().lerp(_,.63).addScaledVector(on,.12),_],.026,.0048,6,4,9536596,w);for(let C=0;C<3;C++){const E=L(.48+.255*C),P=w+C*1.83,A=E.x>8.5&&E.z<14.9,T=Math.max(.31,Math.min(r(.79,2.88),E.y-(A?r(4.55,5.72):r(2.1,4.05)))),q=E.clone().add(te(P,r(.19,.55),-T)),D=pe(i,[E,E.clone().add(te(P,.24,-.12*T)),q.clone().add(qt(-.092,.49*T,.04)),q],.0056,.0017,8,3,9008182,w),R=Math.floor(T/.075)+3;for(let z=1;z<=R;z++){const N=z/R,k=D(N),O=P+2.4*z+r(-.25,.25),K=r(.119,.234)*(.64+.41*Math.sin(N*2.66)),G=k.clone().add(te(O,K*r(.24,.87),-K*r(.51,.97))),B=_t(Ec[(z+x)%Ec.length],r(.48,1.12));yh(i,k,G,te(O+1.57,1,r(-.32,.32)),te(O,.015,.025),.012,B),f++}}}}const m=n.bark.clone();m.vertexColors=!0,m.color.setHex(11903628),m.name="岸柳·老皮";function g(x,b){const M=x.geometry(b),y=M.attributes.position;for(let w=0;w<y.count;w++){const S=y.getX(w),_=y.getY(w),L=Math.max(0,S-7.12);y.setXYZ(w,S-.39*L-.52,_-.52*L*Xt.smoothstep(_,1.7,4.75),y.getZ(w)+.24*L)}return M.computeBoundingBox(),M.computeBoundingSphere(),M.computeVertexNormals(),M}un(t,g(s,!0),m,"桥畔·垂柳主干");const v=un(t,g(i,!1),Gf("垂柳·春梢",c),"桥畔·新柳",!1);v.userData.renderMotionMargin={x:.06,y:.01,z:.03};let p=0;function h(x,b){const M=r(0,Te);for(let y=0;y<13;y++){const w=M+2.4*y,S=r(.19,.53),_=x.clone().add(te(w,S*r(.31,.96),S*r(.22,1.05)));yM(a,x,_,te(w+1.57,1),te(w,.022,S*.33),r(.0034,.0116),_t(Ec[y%5],r(.5,.93)),w)}b&&(wM(a,x,r),p++)}for(let x=0;x<158;x++){const b=4.705+r(-.09,.8),M=e(b,r(.884,1.018));Math.abs(M.x)<1.97||M.x>10.3||(M.y=o(M.z,M.x)-.035,h(M,r()<.32))}for(let x=0;x<103;x++){const b=r(-.33,1.38),M=r(5.33,6.52);h(qt(Math.cos(b)*M,-.083,Math.sin(b)*M*.88),r()<.145)}return un(t,a.geometry(!0),Gf("溪畔·菖蒲与鸢尾",c),"水际·花汀",!0),{counts:{leafCount:f,blossoms:p},update(x){c.value=x}}}function wh(t,n=!1){const e=t[0].index!==null,o=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),s={},i={},a=t[0].morphTargetsRelative,c=new ae;let u=0;for(let l=0;l<t.length;++l){const d=t[l];let f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in d.attributes){if(!o.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(d.attributes[m]),f++}if(f!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in d.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;i[m]===void 0&&(i[m]=[]),i[m].push(d.morphAttributes[m])}if(n){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(u,m,l),u+=m}}if(e){let l=0;const d=[];for(let f=0;f<t.length;++f){const m=t[f].index;for(let g=0;g<m.count;++g)d.push(m.getX(g)+l);l+=t[f].attributes.position.count}c.setIndex(d)}for(const l in s){const d=Kf(s[l]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,d)}for(const l in i){const d=i[l][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let f=0;f<d;++f){const m=[];for(let v=0;v<i[l].length;++v)m.push(i[l][v][f]);const g=Kf(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(g)}}return c}function Kf(t){let n,e,o,r=-1,s=0;for(let u=0;u<t.length;++u){const l=t[u];if(n===void 0&&(n=l.array.constructor),n!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(o===void 0&&(o=l.normalized),o!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=l.gpuType),r!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=l.count*e}const i=new n(s),a=new rn(i,e,o);let c=0;for(let u=0;u<t.length;++u){const l=t[u];if(l.isInterleavedBufferAttribute){const d=c/e;for(let f=0,m=l.count;f<m;f++)for(let g=0;g<e;g++){const v=l.getComponent(f,g);a.setComponent(f+d,g,v)}}else i.set(l.array,c);c+=l.count*e}return r!==void 0&&(a.gpuType=r),a}function zu(t,n=1e-4){n=Math.max(n,Number.EPSILON);const e={},o=t.getIndex(),r=t.getAttribute("position"),s=o?o.count:r.count;let i=0;const a=Object.keys(t.attributes),c={},u={},l=[],d=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let x=0,b=a.length;x<b;x++){const M=a[x],y=t.attributes[M];c[M]=new y.constructor(new y.array.constructor(y.count*y.itemSize),y.itemSize,y.normalized);const w=t.morphAttributes[M];w&&(u[M]||(u[M]=[]),w.forEach((S,_)=>{const L=new S.array.constructor(S.count*S.itemSize);u[M][_]=new S.constructor(L,S.itemSize,S.normalized)}))}const m=n*.5,g=Math.log10(1/n),v=Math.pow(10,g),p=m*v;for(let x=0;x<s;x++){const b=o?o.getX(x):x;let M="";for(let y=0,w=a.length;y<w;y++){const S=a[y],_=t.getAttribute(S),L=_.itemSize;for(let C=0;C<L;C++)M+=`${~~(_[d[C]](b)*v+p)},`}if(M in e)l.push(e[M]);else{for(let y=0,w=a.length;y<w;y++){const S=a[y],_=t.getAttribute(S),L=t.morphAttributes[S],C=_.itemSize,E=c[S],P=u[S];for(let A=0;A<C;A++){const T=d[A],q=f[A];if(E[q](i,_[T](b)),L)for(let D=0,R=L.length;D<R;D++)P[D][q](i,L[D][T](b))}}e[M]=i,l.push(i),i++}}const h=t.clone();for(const x in t.attributes){const b=c[x];if(h.setAttribute(x,new b.constructor(b.array.slice(0,i*b.itemSize),b.itemSize,b.normalized)),x in u)for(let M=0;M<u[x].length;M++){const y=u[x][M];h.morphAttributes[x][M]=new y.constructor(y.array.slice(0,i*y.itemSize),y.itemSize,y.normalized)}}return h.setIndex(l),h}const Sh=1.1;function Ps(t,n,e,o,r,s,i){const a=t*Math.PI/3,c=a+Math.PI/3,u=o+(r-o)*n;return new pt(Xt.lerp(Math.cos(a),Math.cos(c),e)*u,s+i*(1-n)**1.75+.1*n**7+.34*n**4*(2*e-1)**6,Xt.lerp(Math.sin(a),Math.sin(c),e)*u)}function Ru(t,n,e,o,r=!1){const s=Math.min(.005,o*.06),i=(s+.011)*n,a=e?Math.min(.017,o*.13)*(2*t-1)**2:Math.min(.035,o*.23)*Math.sin(Math.PI*t);return(e?s+.003:Math.min(.017,o*.13)+s*2+.009)+a+i-(r?s:0)}function Ja(t,n,e){const{row:o,column:r,rows:s,lanes:i,pan:a,inner:c,outer:u,base:l,height:d}=t,f=Math.max(0,(o-.22)/s),m=(o+1)/s,g=(r+(a?.5:0))/i,v=(a?.475:.26)/i,p=(c+(u-c)*(f+m)/2)/i,h=Ps(0,Xt.lerp(f,m,e),g+(n*2-1)*v,c,u,l,d);return h.y+=Ru(n,e,a,p),h}function _M(t,n,e){const o=t.pan?4:6,r=Math.min(o-1,Math.floor(n*o)),s=Math.min(1,Math.floor(e*2)),i=Ja(t,n,e),a=[Ja(t,r/o,s/2),Ja(t,(r+1)/o,s/2),Ja(t,r/o,(s+1)/2),Ja(t,(r+1)/o,(s+1)/2)];for(const c of[[0,1,2],[2,1,3]]){const[u,l,d]=c.map(v=>a[v]),f=(l.z-d.z)*(u.x-d.x)+(d.x-l.x)*(u.z-d.z),m=((l.z-d.z)*(i.x-d.x)+(d.x-l.x)*(i.z-d.z))/f,g=((d.z-u.z)*(i.x-d.x)+(u.x-d.x)*(i.z-d.z))/f;if(m>=-1e-7&&g>=-1e-7&&m+g<=1+1e-7)return m*u.y+g*l.y+(1-m-g)*d.y}throw new Error("Tile contact lies outside the adjacent shell")}function LM(t,n,e,o){const r=t.clone(),s=r.attributes.position,i=t.userData.shellLayerSize,a=new pt,c=new pt;for(let u=0;u<s.count;u++){const l=u<i*2?u>=i:(u-i*2)%4>=2;if(a.fromBufferAttribute(s,u),l||(a.y-=.09),a.applyMatrix4(n),l){c.copy(a).applyAxisAngle(new pt(0,1,0),e*Math.PI/3),c.z=Math.abs(c.z);const d=c.x+c.z/Math.sqrt(3),f=Xt.clamp((d-o.inner)/(o.outer-o.inner),0,1),m=Xt.clamp(2*c.z/(Math.sqrt(3)*d),0,1);a.y=Math.min(a.y-.001,Ps(0,f,m,o.inner,o.outer,o.base,o.height).y-.002)}else a.y+=7e-4;s.setXYZ(u,a.x,a.y,a.z)}return r.computeVertexNormals(),r.computeBoundingBox(),r.computeBoundingSphere(),r}function CM({row:t,column:n,rows:e,lanes:o,pan:r,inner:s,outer:i,base:a,height:c}){const u=r?4:6,l=2,d=Math.max(0,(t-.22)/e),f=(t+1)/e,m=r?(n+.5)/o:n/o,g=(r?.475:.26)/o,v=(s+(i-s)*(d+f)/2)/o,p={row:t,column:n,rows:e,lanes:o,pan:r,inner:s,outer:i,base:a,height:c},h=t<e-1,x=(t+.78)/e,b=(t+2)/e,M=[],y=[],w=[],S=(u+1)*(l+1);for(let C=0;C<2;C++)for(let E=0;E<=l;E++)for(let P=0;P<=u;P++){const A=P/u,T=C&&h&&E===1?x:Xt.lerp(d,f,E/l),q=(T-d)/(f-d),D=m+(A*2-1)*g,R=Ps(0,T,D,s,i,a,c);if(R.y+=Ru(A,q,r,v,C===1),C&&h&&E>0&&(R.y=Math.min(R.y,_M({...p,row:t+1},A,(T-x)/(b-x))-.001)),M.push(R.x,R.y,R.z),y.push(A,q),P<u&&E<l){const z=C*S+E*(u+1)+P,N=z+u+1;C?w.push(z,N,z+1,N,N+1,z+1):w.push(z,z+1,N,N,z+1,N+1)}}const _=[];for(let C=0;C<=u;C++)_.push(C);for(let C=1;C<=l;C++)_.push(C*(u+1)+u);for(let C=u-1;C>=0;C--)_.push(l*(u+1)+C);for(let C=l-1;C>0;C--)_.push(C*(u+1));for(let C=0;C<_.length;C++){const E=_[C],P=_[(C+1)%_.length],A=M.length/3;for(const T of[E,P,E+S,P+S])M.push(...M.slice(T*3,T*3+3));y.push(0,0,1,0,0,1,1,1),w.push(A,A+2,A+1,A+1,A+2,A+3)}const L=new ae;return L.setAttribute("position",new It(M,3)),L.setAttribute("uv",new It(y,2)),L.setIndex(w),L.computeVertexNormals(),L}function TM(t,n,e,o,r){const s=[],i=e;let a=0;for(let l=0;l<t.rows;l++)for(let d=n?0:1;d<t.lanes;d++){const f=CM({...t,row:l,column:d,pan:n}),m=i[a++],g=new Uint8Array(f.attributes.position.count*3),{uv:v}=f.attributes,p=n?4:6,h=(p+1)*3*2,x=Rt(a,11)*13,b=Rt(a,18)*13;for(let M=0;M<v.count;M++){const y=M<h?Math.floor(M/(p+1))%3/2:1,S=M>=h?1.09:.94+y*.055,_=n?.008*(1-y):0;g.set([m.r*S,m.g*S,m.b*S+_].map(L=>Math.round(Xt.clamp(L/Sh,0,1)*255)),M*3),v.setXY(M,v.getX(M)*.59+x,v.getY(M)*.83+b)}f.setAttribute("color",new Zo(g,3,!0)),s.push(f)}const c=wh(s);for(const l of s)l.dispose();const u=new ao(c,r,6);for(let l=0;l<6;l++)u.setMatrixAt(l,new Ee().makeRotationY(-l*Math.PI/3)),u.setColorAt(l,o[l]);return u.userData.tileCount=a*6,u.userData.roofSpec=t,u.castShadow=u.receiveShadow=!0,u}function EM(){const t=ho([[0,0],[.083,0],[.093,.009],[.095,.023],[.078,.034],[.073,.049],[.065,.053],[.076,.064],[.074,.084],[.061,.111],[.027,.132],[.016,.145],[0,.149]],16),{position:n,uv:e}=t.attributes;for(let r=0;r<n.count;r++){const s=n.getX(r),i=n.getZ(r),a=n.getY(r);if(a>=.059){const c=Math.atan2(s,i),u=1+.109*Math.cos(8*c);n.setXYZ(r,s*u,a,i*u)}e.setXY(r,e.getX(r)*.52,a*1.35)}t.computeVertexNormals();const o=t.attributes.normal;for(let r=0;r<n.count;r++)Math.hypot(n.getX(r),n.getZ(r))<1e-7&&o.setXYZ(r,0,n.getY(r)>.1?1:-1,0);for(let r=1;r<12;r++){const s=qt().fromBufferAttribute(o,r).add(qt().fromBufferAttribute(o,208+r)).normalize();for(const i of[r,208+r])o.setXYZ(i,s.x,s.y,s.z)}return t}function AM(t,n){const e=qe(),o=qe(),r=qe(),s=15121528,i=5077099;function a(l,d,f,m,g,v=0){let p;for(let h=0;h<f.length;h++){const[x,b,M=1]=f[h];let y;for(let w=0;w<m;w++){const S=Te*w/m,_=1+v*Math.sin(8*S),L=d.clone().add(te(S,x*_,b)),C=l.vertex(L,_t(g,M*(.94+.06*Math.cos(S*3+b*13))),w/m,b*3.31);w||(y=C)}if(h)for(let w=0;w<m;w++){const S=(w+1)%m;l.quad(p+w,y+w,y+S,p+S)}p=y}}for(let l=0;l<6;l++){let h=function(x,b,M,y){let _;for(let L=0;L<42;L++){const C=L*Te/42,E=v.clone().multiplyScalar(Math.cos(C)).add(qt(0,Math.sin(C),0));for(let P=0;P<12;P++){const A=Te*P/12,T=m.clone().addScaledVector(E,b+M*Math.cos(A)).addScaledVector(p,M*.62*Math.sin(A)),q=_t(y,.88+.105*Math.cos(C*4+Math.cos(A)));if(x===r){const R=.5+.5*Math.sin(C*5+1.3*Math.sin(C*3)+Math.cos(A*2)+l);q.lerp(_t(3436129),.38*R**2).lerp(_t(15199701),.45*(1-R)**4)}const D=x.vertex(T,q,L/42,P/12);!L&&!P&&(_=D)}}for(let L=0;L<42;L++)for(let C=0;C<12;C++){const E=_+L*12,P=_+(L+1)%42*12,A=(C+1)%12;x.quad(E+C,P+C,P+A,E+A)}};const f=Ps(l,1,0,1,4.66,4.48,1.94).clone().add(qt(0,-.455,0));a(e,f,[[.009,-.174],[.011,-.157],[.008,.161],[.018,.189],[.012,.222],[.011,.435]],12,s),a(e,f,[[.018,.105,.44],[.046,.078,.55],[.063,.029,.42],[.093,-.012,.45],[.096,-.033,.7],[.108,-.039],[.111,-.032],[.108,-.019],[.099,-.015,.73],[.078,.024,.8],[.064,.092],[.052,.115],[.019,.142],[.009,.145,.75]],48,12094805,.011);for(let x=0;x<8;x++){let b;for(let M=0;M<=8;M++){const y=M/8,w=.0505-.058*y,S=.331*(1-.14*y-.84*y**4),_=w>.024?.078-(w-.024)*.014/.068:.078+(.024-w)*.021/.039;let L;for(let C=-3;C<=3;C++){const E=x*Te/8+S*C/3,P=C===0?.0039:Math.abs(C)===2?.0035:Math.abs(C)===1?.0015:-.0035,A=(_+P*(1-.73*y**3))*(1+.011*Math.sin(E*8)),T=f.clone().add(te(E,A,w)),q=e.vertex(T,_t(C===0?15385469:Math.abs(C)===2?12427363:9267258,.88-.22*y),.42*E,w*5);C===-3&&(L=q)}if(M)for(let C=0;C<6;C++)e.quad(b+C,b+C+1,L+C+1,L+C);b=L}}a(e,f,[[.063,.085],[.068,.086],[.068,.089],[.063,.091]],32,s),a(e,f,[[.092,-.013],[.101,-.011],[.098,-.008],[.093,-.009]],32,13872501),a(e,f,[[.069,.048],[.075,.051],[.076,.062],[.067,.066]],36,i);for(const[x,b]of[[.052,.075],[.063,.074],[-.029,.111]])a(e,f,[[b-.003,x-.0018],[b+6e-4,x-.0013],[b+6e-4,x+7e-4],[b-.002,x+.0017]],44,13870424);a(e,f,[[.01,-.093],[.031,-.079],[.029,-.058],[.009,-.049]],10,s),a(o,f,[[.005,-.312],[.012,-.299],[.005,-.186],[.016,-.165],[.018,-.153],[.007,-.139]],12,10168096);const m=f.clone().add(qt(0,-.231,0)),g=(l+.98)*Te/6,v=te(g,1),p=te(g+1.571,1);h(r,.04,.019,10080685),h(e,.059,.003,s);for(const x of[-1,1]){const b=(M,y,w)=>m.clone().addScaledVector(v,M*x).addScaledVector(p,w).addScaledVector(on,y);pe(o,[b(.001,.08,0),b(.008,.063,.011),b(.009,.042,.015),b(.008,.023,.011),b(.006,.015,-.001),b(.004,.028,-.014),b(.006,.049,-.013),b(.003,.073,-.004)],.0027,.0027,16,5,x>0?9842973:12139558),pe(o,[b(.003,-.013,.001),b(.007,-.034,.015),b(.008,-.052,.011),b(.004,-.067,0),b(.005,-.054,-.011),b(.005,-.039,-.015),b(.003,-.013,.001)],.0027,.0027,14,5,11746853)}a(e,f,[[.007,-.318],[.017,-.311],[.014,-.291],[.007,-.286]],8,s);for(let x=0;x<17;x++){const b=f.clone().add(qt(0,-.309,0)),M=te(x*2.39996,.006+.011*Math.sqrt(x/16));pe(o,[b.clone().addScaledVector(M,.25),b.clone().addScaledVector(M,.83).add(qt(.003,-.046,0)),b.clone().addScaledVector(M,1.15).add(qt(.008,-.132-.012*Math.sin(x*14+l),.006))],.0037,.00175,4,4,x%5===0?13925185:9974313)}}const c=qt(0,8,0);a(e,c,[[.174,-.06,.62],[.215,-.042],[.219,-.013],[.19,.01],[.169,.048],[.147,.065]],28,11700044),a(e,c,[[.14,.044],[.176,.077],[.153,.101],[.121,.118],[.095,.167],[.072,.177]],32,i,.078),a(e,c,[[.08,.132],[.146,.179],[.18,.197],[.182,.213],[.172,.23],[.061,.248],[.052,.263],[.084,.292],[.104,.352],[.095,.403],[.041,.464],[.032,.53],[.001,.582]],24,13869923);for(const l of[-1,1])for(const d of[-1,1]){const f=(g,v)=>qt(l*(.757-g),3.95+d*(.224-v),2.86),m=[[.165,0],[.057,0],[.057,.046],[0,.046],[0,.131],[.034,.131],[.034,.085],[.099,.085],[.099,.039],[.132,.039]];for(let g=1;g<m.length;g++)pe(e,[f(...m[g-1]),f(...m[g])],.0041,.0041,1,4,s,0,0);pe(e,[f(.166,0),f(.757,0)],.0026,.0026,1,4,s,0,0),pe(e,[f(0,.132),f(0,.224)],.0034,.0034,1,4,s,0,0)}un(t,e.geometry(!0),so("风铎·旧铜错金",{...n,metalness:.8,roughness:.56,side:ye}),"檐铎与匾角·金线");const u=new xo({name:"青玉·玉环",vertexColors:!0,roughness:.31,ior:1.6,clearcoat:.49,clearcoatRoughness:.16,side:ye});return un(t,r.geometry(),u,"檐铎·平安扣"),un(t,o.geometry(),so("檐铎·朱绳",{roughness:.83,side:ye}),"檐铎·丝穗"),{bells:6,jade:6,finial:1,fretCorners:4,bridgeCaps:22}}function qM(t){for(const n of["檐铎与匾角·金线","檐铎·平安扣","檐铎·丝穗"]){const e=t.getObjectByName(n),o=e.geometry,{normal:r,uv:s}=o.attributes,i=new ec(new Int16Array(r.count*3),3,!0);for(let a=0;a<r.count;a++)i.setXYZ(a,r.getX(a),r.getY(a),r.getZ(a));if(o.setAttribute("normal",i),s){const a=new Qi(new Uint16Array(s.count*2),2);for(let c=0;c<s.count;c++)a.setXY(c,s.getX(c),s.getY(c));o.setAttribute("uv",a)}}}function _h(t,n,e){const o=t.map(([c,u])=>new Yt(c,u)),r=new zo(o);r.holes.push(new As(n.map(([c,u])=>new Yt(c,u))));const s=new Po(r,{depth:e,steps:1,bevelEnabled:!1});s.translate(0,0,-e/2);const{position:i,uv:a}=s.attributes;for(let c=0;c<i.count;c++)a.setXY(c,i.getX(c)*3.2,i.getY(c)*1.8+i.getZ(c));return s}const Fi=(t,n,e)=>{const o=t/2,r=n/2,s=e;return[[o-s,r],[-o+s,r],[-o,r-s],[-o,-r+s],[-o+s,-r],[o-s,-r],[o,-r+s],[o,r-s]]};function DM(){return _h(Fi(.301,.303,.082),Fi(.244,.246,.065),.048)}function PM({p:t,q:n,beam:e,mesh:o,mats:r}){const s=-Math.atan2(n.z-t.z,n.x-t.x),i=DM();for(let a=0;a<6;a++){const c=(d,f)=>t.clone().lerp(n,(a+.5+d/.45)/6).setY(f),u=c(0,1.295),l=o(i,r.darkWood,u);l.rotation.y=s,l.name="花窗·八角海棠心";for(const d of[-1,1]){e(c(d*.139,1.295),c(d*.207,1.295),.033,.036,r.darkWood);const f=c(0,1.295+d*.143),m=c(0,1.295+d*.239),g=o(new da(.035,.099,.034),r.darkWood,f.lerp(m,.5));g.rotation.y=s}}}function zM({garden:t,box:n,beam:e,mesh:o,mats:r},s){const i=s*.94,a=(l,d)=>qt(i,Ms(l)+d,5+l*6.5),c=_h(Fi(.372,.324,.087),Fi(.281,.234,.071),.071),u=EM();for(let l=0;l<=10;l++){const d=l*.1,f=a(d,0);if(n(.125,.736,.126,i,f.y+.338,f.z,r.stone,t),n(.189,.151,.19,i,f.y+.057,f.z,r.stone,t),n(.16,.039,.155,i,f.y+.154,f.z,r.stoneDark,t),n(.158,.048,.158,i,f.y+.666,f.z,r.stone,t),o(u,r.stone,a(d,.687),t).name="白石桥·覆莲望柱头",l===10)continue;const m=d+.008,g=d+.092;for(const[x,b,M,y]of[[.115,.111,.14,r.stone],[.187,.123,.033,r.stoneDark],[.559,.083,.065,r.stone],[.62,.133,.067,r.stone]])e(a(m,x),a(g,x),b,M,y,t).name="白石桥·地栿与寻杖";const v=c.clone(),p=v.attributes.position;for(let x=0;x<p.count;x++)p.setY(x,p.getY(x)+Ms(d+.05+p.getX(x)/6.5));v.computeVertexNormals();const h=o(v,r.stone,qt(i,.364,f.z+.325),t);h.name="石桥·八方透心",h.rotation.y=-Math.PI/2;for(const x of[.014,.086])e(a(d+x-.006,.364),a(d+x+.006,.364),.059,.064,r.stone,t)}c.dispose()}const Lh=(t,n)=>({x:n*Math.cos(t),z:n*.89*Math.sin(t)}),gi=[[.476,7.68,.53,.259,.94,.31],[.55,7.26,.73,.291,.59,.11],[.601,7.82,.32,.265,1,.27],[.685,7.44,.69,.234,.13,.18],[.748,7.85,.47,.317,1,.21],[.79,7.25,.86,.279,.87,.29],[.88,7.66,.49,.275,.71,.045],[.924,7.28,.64,.289,1,.31],[.982,7.88,.39,.247,.84,.08],[1.085,7.46,.62,.199,.28,.12]].map(([t,n,e,o,r,s],i)=>({...Lh(t,n),rise:e,span:o,open:r,tilt:s,i})),xi=[[.427,7.2,.22,.218,-.14],[.495,8.06,.064,.269,.13],[.6,7.19,.27,.252,.38],[.68,7.99,.096,.315,-.11],[.714,7.1,.19,.222,.24],[.796,8.18,.067,.229,.14],[.852,7.31,.33,.263,.32],[.901,8.04,.139,.314,-.22],[.981,7.105,.208,.188,.45],[1.025,7.51,.105,.243,.25],[1.081,7.99,.085,.259,-.18],[1.153,7.36,.22,.209,.33]].map(([t,n,e,o,r],s)=>({...Lh(t,n),rise:e,radius:o,tilt:r,i:s})),os={x:6.81,z:3.13,dx:-3.16,dz:2.75,radius:1.13};function RM(t,n,e){if(t<.5||t>10||n<.35||n>9)return;const{dx:o,dz:r}=os,s=t-os.x,i=n-os.z,a=Math.min(1,Math.max(0,(s*o+i*r)/(o*o+r*r))),c=s-o*a,u=i-r*a,l=Math.sqrt(c*c+u*u),d=l-os.radius;d<e[0]&&(e[0]=d,e[1]=l>1e-7?c/l:.6565,e[2]=l>1e-7?u/l:.7543)}function IM(){const t=ln(53012),n=[],e=[[7.2,-2.6,.8,.71,19],[7.9,-.38,1.04,1.66,22],[7.12,1.11,.46,.94,18],[8.02,2.25,.78,.81,13],[7.27,4.19,.68,.69,14],[6.59,5.44,.86,.76,10],[4.55,6.69,1.48,.47,8],[9.25,-3.24,.93,1.67,7]];for(const[o,r,s,i,a]of e)for(let c=0;c<a;c++){const u=t(0,Te),l=Math.sqrt(t()),d=o+Math.cos(u)*l*s,f=r+Math.sin(u)*l*i;Math.hypot(d,f/.89)<6.92||n.some(m=>Math.hypot(m.x-d,m.z-f)<.088)||[...xi,...gi].some(m=>Math.hypot(m.x-d,m.z-f)<(m.radius??.175)+.22)||n.push({x:d,z:f,a:t(0,Te),size:t(.71,1.29),phi:t(0,Te),speed:t(.31,.61)})}return n}function OM(t,n){const e=n*t.speed+t.phi,o=t.x+.064*Math.sin(.71*e)+.031*Math.sin(n*.29),r=t.z+.085*Math.cos(.71*e)+.038*Math.cos(n*.31),{height:s,dx:i,dz:a}=xu(o,r,n);return{x:o,z:r,y:s+.0017,dx:i,dz:a,a:t.a+.37*Math.sin(.51*e)+.15*Math.cos(e)}}function NM(t){const n=IM(),e=qe(),o=[];for(const[u,l]of n.entries()){const d=e.vertex(qt(),_t(16762561));o.push([0,0,0]);for(let f=0;f<12;f++){const m=f*Te/12,g=(1+Math.cos(m))*.5,v=.0165*Math.sin(m)*(.48+.84*g),p=.0227*Math.cos(m)-(f===0?.006:0),h=v*v*8+.0027*g**3+.001*(.5+.5*Math.sin(m+u));o.push([v*l.size,h,p*l.size]),e.vertex(qt(),_t(f>=4&&f<=8?15311782:u%3?16773090:15909846)),e.tri(d,d+1+f,d+1+(f+1)%12)}}const r=e.geometry(),s=r.attributes.position,i=r.attributes.normal;function a(u){let l=0;for(const d of n){const{x:f,y:m,z:g,a:v,dx:p,dz:h}=OM(d,u),x=Math.cos(v),b=Math.sin(v);for(let M=0;M<13;M++,l++){const[y,w,S]=o[l],_=x*y-b*S,L=b*y+x*S;s.setXYZ(l,f+_,m+w+p*_+h*L,g+L)}}s.needsUpdate=!0,r.computeVertexNormals()}s.setUsage(jo),i.setUsage(jo),a(0),r.computeBoundingBox(),r.boundingBox.expandByVector(qt(.25,.053,.284)),r.computeBoundingSphere(),r.boundingSphere.radius+=.4;const c=un(t,r,so("落英·水上花瓣",{side:ye,roughness:.5}),"东岸·随波落英",!1);return c.userData.deformingGeometry=!0,c.userData.renderMotionMargin={x:.25,y:.053,z:.284},{count:n.length,update:a}}const ks=t=>Math.max(0,Math.min(1,t));function GM(t,n,e,o){const r=Be(n,t),s=Be(o,e),i=Be(t,e),a=_o(r,r),c=_o(r,s),u=_o(s,s),l=_o(r,i),d=_o(s,i),f=a*u-c*c;let m=f>1e-16?ks((c*d-u*l)/f):0,g=ks((c*m+d)/Math.max(u,1e-16));return m=ks((c*g-l)/Math.max(a,1e-16)),g=ks((c*m+d)/Math.max(u,1e-16)),{s:m,t:g,distance:Math.hypot(...Be(Qe(t,Pe(r,m)),Qe(e,Pe(s,g))))}}function KM(t,n){const e=t.segments,o=Array.from({length:e+1},(i,a)=>n.at(a/e)),r=o.map((i,a)=>bu(t,a/e,n.length)),s=Math.max(...r)+.008;return{branch:t,points:o,radii:r,length:n.length,lo:[0,1,2].map(i=>Math.min(...o.map(a=>a[i]))-s),hi:[0,1,2].map(i=>Math.max(...o.map(a=>a[i]))+s)}}function UM(t,n){if(t.lo.some((r,s)=>r>n.hi[s]||t.hi[s]<n.lo[s])||t.branch.parent<=0&&n.branch.parent<=0)return!1;const e=t.branch.parent===n.branch.id,o=n.branch.parent===t.branch.id;for(let r=0;r<t.points.length-1;r++)for(let s=0;s<n.points.length-1;s++){const i=Math.max(t.radii[r],t.radii[r+1]),a=Math.max(n.radii[s],n.radii[s+1]),c=i+a;if(t.points[r].some((f,m)=>Math.min(t.points[r][m],t.points[r+1][m])>Math.max(n.points[s][m],n.points[s+1][m])+c||Math.max(t.points[r][m],t.points[r+1][m])<Math.min(n.points[s][m],n.points[s+1][m])-c))continue;const{s:u,t:l,distance:d}=GM(t.points[r],t.points[r+1],n.points[s],n.points[s+1]);if(!(d>c*1.04)&&!(e&&(r+u)/(t.points.length-1)*t.length<3.1*c)&&!(o&&(s+l)/(n.points.length-1)*n.length<3.1*c)&&!(t.branch.parent===n.branch.parent&&(r+u)/(t.points.length-1)*t.length<2.2*c&&(s+l)/(n.points.length-1)*n.length<2.2*c))return!0}return!1}const kM=4.66*Math.cos(Math.PI/6)+.26,bs=Object.freeze([Object.freeze({id:"west",x:-5.05,y:-.045,z:-1.2,angle:7*Math.PI/6,size:1.2,island:!0,seed:4817,rootRadius:.65}),Object.freeze({id:"east",x:4.8,y:-.045,z:-2.25,angle:-Math.PI/6,size:1.06,island:!0,seed:8221,rootRadius:.62}),Object.freeze({id:"arrival",x:-3.25,y:-.07,z:14.8,angle:Math.PI,size:1.16,island:!1,seed:6713,rootRadius:.72})]),Uf={west:{lean:1.1,twist:.12,limbs:[[8,2.02,.77,.23,.33],[77,1.48,1.48,-.28,.13],[147,1.14,1.04,.24,.21],[230,1.19,1.43,-.1,.09],[289,1.42,1.79,.24,-.06]]},east:{lean:-.65,twist:-.18,limbs:[[-3,1.46,1.77,-.18,.07],[69,1.65,1.1,.29,.26],[144,1.04,1.48,-.18,.1],[213,1.2,1.15,.24,.19],[291,1.32,1.88,-.17,-.05]]},arrival:{lean:.78,twist:-.2,limbs:[[4,1.57,1.38,-.24,.13],[79,1.82,1.02,.21,.3],[150,1.1,1.55,.2,.08],[216,1.24,1.24,-.23,.13],[285,1.88,1.02,.3,.27]]}};function FM(t,n,e){const o=Math.max(Math.abs(e),Math.abs(t)*Math.sqrt(3)/2+Math.abs(e)*.5),r=Math.max(Math.hypot(t,e)-4.25,n-.78,-.16-n),s=Math.max(o-3.18,n-4.43,.65-n),i=Math.max(o-kM,n-6.65,4.05-n),a=Math.max(o-2.42,n-8.5,5.9-n),c=Math.max(Math.abs(t)-1.33,3.25-e,e-5.3,n-1.1,-.5-n);return Math.min(r,s,i,a,c)}function qa(t,n,e,o){const r=t.x+n,s=t.y+e,i=t.z+o;return t.island?FM(r,s,i):-.9-r}function HM(t,n){const e=Math.cos(t.angle),o=Math.sin(t.angle);return[t.size*(n[0]*e-n[2]*o),t.size*n[1],t.size*(n[0]*o+n[2]*e)]}function kf(t){return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}const rr=(t,n)=>t.map((e,o)=>e+n[o]),On=(t,n)=>t.map((e,o)=>e-n[o]),zn=(t,n)=>t.map(e=>e*n),rs=t=>Math.hypot(...t),Fs=t=>zn(t,1/(rs(t)||1));function ja(t){const n=t.slice(0,-1).map((i,a)=>{const c=t[a+1],u=t[a-1]??On(zn(i,2),c),l=t[a+2]??On(zn(c,2),i);let d=Math.sqrt(rs(On(i,u))),f=Math.sqrt(rs(On(c,i))),m=Math.sqrt(rs(On(l,c)));f<1e-4&&(f=1),d<1e-4&&(d=f),m<1e-4&&(m=f);const g=zn(rr(On(zn(On(i,u),1/d),zn(On(c,u),1/(d+f))),zn(On(c,i),1/f)),f),v=zn(rr(On(zn(On(c,i),1/f),zn(On(l,i),1/(f+m))),zn(On(l,c),1/m)),f);return{p1:i,p2:c,t1:g,t2:v}});function e(i){const a=n.length*Math.max(0,Math.min(1,i)),c=Math.min(n.length-1,Math.floor(a)),u=a-c,{p1:l,p2:d,t1:f,t2:m}=n[c],g=u*u,v=g*u;return l.map((p,h)=>(2*v-3*g+1)*p+(v-2*g+u)*f[h]+(-2*v+3*g)*d[h]+(v-g)*m[h])}const o=[0];let r=e(0);for(let i=1;i<=200;i++){const a=e(i/200);o.push(o.at(-1)+rs(On(a,r))),r=a}function s(i){const a=Math.max(0,Math.min(1,i))*o.at(-1);let c=0,u=200;for(;u-c>1;){const d=c+u>>1;o[d]<a?c=d:u=d}const l=(a-o[c])/(o[u]-o[c]||1);return e((c+l)/200)}return{sample:e,at:s,length:o.at(-1)}}function BM(t){const n=kf(t.seed),e=(C,E)=>C+(E-C)*n(),o=kf(t.seed^2083033905),r=(C,E)=>C+(E-C)*o(),s=2*Math.PI,i=(C,E,P)=>HM(t,[C,E,P]),a=[],c=[],u=[],l=[],d=[];let f=0,m=0,g=0;function v(C,E,P,A,T=-1,q=null){E*=t.size,P*=t.size;const D=ja(C),R={points:C,r0:E,r1:P,segments:A,parent:T,parentT:q,id:a.length},z=Math.max(E,P)*1.32+.018;if(A===16&&qa(t,...C.at(-1))<.13||C.some(k=>qa(t,...k)<z))return f++,null;for(let k=0;k<=A*4;k++){const O=D.at(k/(A*4));if(qa(t,...O)<z)return f++,null}const N=KM(R,D);return l.some(k=>UM(N,k))?(g++,null):(l.push(N),a.push(R),{at:D.at,id:R.id,curve:D,data:R})}const p=(C,E,P,A,T,q)=>{const D=Math.cos(E),R=Math.sin(E),z=(N,k,O)=>rr(C,i(D*P*N-R*O,k,R*P*N+D*O));return[C,z(.23,A*.26+q*.7,T*.44),z(.64,A*.7+q*.92,T),z(1,A,0)]};function h(C,E,P,A,T,q,D,R,z,N=0){const k=C.at(E),O=bu(C.data,E,C.curve.length)/t.size,K=Math.min(D,O*.76);if(K<R*1.12)return null;for(const[G,B]of[0,.27,-.27,.49,-.49,.73,-.73,.15,-.15].entries()){const Y=G>=7?.64:1-.036*G,W=v(p(k,P+B,A*Y,T*(G>=7?.83:1+.025*G),q*Y,N*Y),K,R,z,C.id,E);if(W)return W}return null}function x(C){const E=On(C.at(1),C.at(.94));return Math.atan2(E[2],E[0])-t.angle}function b(C,E,P,A,T,q,D,R,z=0,N=-1){const k=rr(E.surface,zn(E.radial,-45e-5)),O=(C==="leaf"?wu[z]*1.22+.004:Yd*.66)*A+.004;return qa(t,...k)<O?(m++,!1):((C==="leaf"?c:u).push({node:k,axis:P,scale:A,color:T,slot:z,roll:r(0,s),branch:q,ring:D,angle:R,radial:E.radial,nodeId:N}),!0)}const M=Uf[t.id]??Uf.west,{lean:y,twist:w}=M,S=v([i(0,-.15,0),i(-.025*y,.14,0),i(-.106*y,.39,w*.32),i(-.083*y,.61,w*.85),i(.092*y,.86,w),i(.26*y,1.1,w*.58)],.159,.063,24);if(!S)throw new Error(`Unsafe tree trunk: ${t.id}`);for(let C=0;C<6;C++){const E=C*s/6+e(-.15,.15),P=e(.36,.48),A=.17+e(-.025,.025),T=S.at(A);v([i(Math.cos(E)*P,-.1,Math.sin(E)*P),i(Math.cos(E)*P*.65,-.048,Math.sin(E)*P*.65),i(Math.cos(E)*P*.28,.025,Math.sin(E)*P*.28),T],.01,.065,12,S.id,A)}const _=[],L=[];for(const[C,[E,P,A,T,q]]of M.limbs.entries()){const D=E*Math.PI/180,R=[.5,.65,.72,.85,.985][C],z=[.092,.082,.073,.067,.061][C],N=h(S,R,D,P,A,T,z,.016,28,q);N&&_.push({primary:N,a:D})}for(const{primary:C,a:E}of _)for(let P=0;P<10;P++){const A=P===9,T=A?x(C):E+(P%2?1:-1)*e(.48,1.53),q=A?.956:.25+P*.078+e(-.019,.019),D=P===1||P===4,R=Math.max(0,-Math.cos(T)),z=(D?e(.32,.56):e(.54,.91))*(1-.22*R),N=A?e(.1,.31):D?e(.66,1):e(.08,.61),k=h(C,q,T,z,N,e(-.19,.19),.028-P*.0014,.006,14,D?-.045:e(.04,.16));k&&L.push({secondary:k,b:T})}for(const{secondary:C,b:E}of L)for(let P=0;P<8;P++){const A=P===7,T=A?x(C):E+(P%2?1:-1)*e(.43,1.48),q=A?e(.24,.39):e(.2,.44),D=A?e(.06,.22):P<5?e(.1,.4):e(-.035,.25),R=h(C,A?.979:.12+P*.123,T,q,D,e(-.078,.078),.0065,.00125,16,e(-.055,.06));if(!R)continue;R.data.age=1;const z=Wa(R.curve,R.data),N=r(0,s),k=r(.52,.96),O=Math.min(1,Math.max(0,.48-.13*R.at(.5)[0]+.1*(R.at(.5)[1]-1.6))),K=r(.61,.967)+.103*O,G=Math.min(14,Math.max(3,Math.floor(R.curve.length/r(.025,.04))));let B=-1;for(let J=0;J<G;J++){const $=Math.max(B+1,Math.min(15-(G-1-J),Math.round(1+14*J/Math.max(1,G-1)+r(-.27,.27))));B=$;const F=N+J*2.399963,V=d.length,ot={id:V,branch:R.id,ring:$,az:F,terminal:!1};d.push(ot);const U=di(z,$,F),st=.16+J/G*.2+(1-k)*.11;if(o()<st){const ft=Fs(rr(U.radial,zn(U.tangent,.7+r(-.18,.28)))),at=o()<.2?0:o()<.55?1:2;b("leaf",U,ft,r(.84,1.1),[r(.87,1.04),r(.94,1.04),r(.83,.99)],R.id,$,F,at,V)}else b("leaf",U,Fs(rr(U.radial,zn(U.tangent,1))),r(.85,1.14),[1,1,1],R.id,$,F,3,V);const mt=(J===0?.62:J>=G-2?.68:.97)*(.82+.22*k);if(o()<mt){const ft=o()<.5?-1:1,at=o()<.6+.22*k;for(const xt of at?[-1,1]:[ft]){const it=F+xt*1.06,St=di(z,$,it),Mt=Fs(rr(rr(St.radial,zn(St.tangent,r(-.08,.23))),[0,.11,0])),Ft=o(),X=k-(J===G-1?.16:0),I=Ft<X?0:Ft<X+(1-X)*.62?1:2;b("flower",St,Mt,r(.96,1.16),[1,K*r(.94,1),(.79+.24*K)*r(.97,1)],R.id,$,it,I,V)}}}const Y=N+G*2.399963,W=di(z,16,Y),j=d.length;d.push({id:j,branch:R.id,ring:16,az:Y,terminal:!0}),b("leaf",W,Fs(rr(W.radial,zn(W.tangent,1))),r(.85,1.15),[.96,1,.9],R.id,16,Y,2,j)}return{site:t,branches:a,leaves:c,flowers:u,nodes:d,rejectedBranches:f,rejectedOrnaments:m,avoidedContacts:g}}function Ac(t=!1,n=!1){const e=qe(),o=ln(330);for(let r=0;r<(n?1:2);r++){const s=r*2.81+.11,i=te(s,.02,.006+r*.003),a=te(s,.93,o(.19,.58)).normalize(),c=qt().crossVectors(a,on).normalize(),u=qt().crossVectors(c,a).normalize(),l=(h,x,b=0)=>i.clone().addScaledVector(c,Math.cos(h)*x).addScaledVector(u,Math.sin(h)*x).addScaledVector(a,b),d=o(.82,1.16),f=e.vertex(i,_t(t?9384758:14845573)),m=e.vertex(qt(),_t(7878961)),g=e.vertex(l(0,.006),_t(12076116)),v=e.vertex(l(3.14,.006),_t(12270663));if(e.tri(m,g,v),t&&r===1){const h=e.vertex(i.clone().addScaledVector(a,.026*d),_t(16770523));for(let x=0;x<5;x++)e.vertex(l(s+x*Te/5,.011*d,.012*d),_t(x%2?15697303:16095378));for(let x=0;x<5;x++){const b=h+1+x,M=h+1+(x+1)%5;e.tri(f,M,b),e.tri(h,b,M)}continue}for(let h=0;h<5;h++){const x=s+h*Te/5,b=o(.024,.032)*d*(t?.87:1),M=o(.004,.012)*d*(t?1.46:1),y=e.vertex(l(x-.623,b*.659,M*.64),_t(16771810));e.vertex(l(x-.281,b,M),_t(16775406)),e.vertex(l(x,b*.951,M*.78),_t(16772063)),e.vertex(l(x+.282,b*.975,M*.94),_t(16775925)),e.vertex(l(x+.606,b*.68,M*.74),_t(16770523)),e.tri(f,y,y+1),e.tri(f,y+1,y+2),e.tri(f,y+2,y+3),e.tri(f,y+3,y+4)}const p=e.vertex(l(0,.006,.004),_t(16761431));e.vertex(l(2.1,.006,.004),_t(16768663)),e.vertex(l(4.2,.006,.004),_t(16690244)),e.tri(p,p+1,p+2)}if(!n){const r=e.vertex(qt(),_t(9986361));e.vertex(qt(.004,.011,.008),_t(11838289)),e.vertex(qt(-.004,.012,.007),_t(12169315)),e.vertex(qt(.001,.024,.013),_t(14732680)),e.tri(r,r+1,r+2),e.tri(r+2,r+1,r+3)}return e.geometry()}function WM(t,n){const e=ln(93206),o=ln(480311),r=qe(),s=[],i=[],a=[],c=[],u=ln(61502),l=bs.find(q=>q.id==="east"),d=qt(l.x,l.y,l.z),f=qt(.76,0,-.649923),m=qt(-f.z,0,f.x),g=([q,D,R])=>d.clone().addScaledVector(f,q).addScaledVector(m,R).addScaledVector(on,D),v=q=>{const D=3.49+1.23*Xt.smoothstep(q.y,3.16,3.79),R=q.x*.8660254-q.z*.5;return q.addScaledVector(f,Math.log1p(Math.exp(6*(D-R)))/5.88)},x=((q,D,R,z=14,N=10)=>pe(r,q.map(g).map(v),D,R,z,N,12954781,e(0,7),.128))([[0,-.19,0],[-.06,.26,.03],[.06,.68,.05],[.42,1.04,.06],[.55,1.47,-.04],[.36,1.91,-.21],[.25,2.17,-.28]],.262,.126,34,20);for(let q=0;q<10;q++){const D=te(q*2.39,e(.36,.57),-.039);pe(r,[x(.18),d.clone().addScaledVector(D,.49).addScaledVector(on,.065),d.clone().add(D)],.096,.022,7,7,12100238,q)}const b=[[[.42,1.15,.04],[1.01,1.46,.21],[1.98,1.47,.43],[2.41,1.86,.64],[3.39,1.98,.93],[4.08,2.24,1.05]],[[.44,2.01,-.22],[-.12,2.48,.08],[-.78,2.49,.23],[-1.35,2.78,.56],[-1.98,2.88,.56]],[[.29,2.13,-.25],[.14,2.78,-.47],[.52,3.23,-.76],[.38,4.02,-.73],[.68,4.57,-1.21],[.48,5.28,-1.29]],[[.3,2.13,-.25],[.67,2.7,-.29],[1.24,2.98,-.16],[1.84,3.09,-.31],[2.62,3.64,-.33],[3.36,3.68,-.73]],[[.5,1.51,0],[.66,2.19,1.08],[1.22,2.44,1.68],[1.59,2.93,2.28],[1.5,3.41,2.83]],[[.48,1.92,-.16],[1.12,2.18,-1.22],[1.24,2.71,-1.57],[1.97,2.97,-2.21],[2.23,3.55,-2.82]],[[.5,3.23,-.76],[1.12,3.88,-.54],[1.62,4.28,-.42],[2.24,4.62,-.37],[2.73,5.03,-.03]],[[.38,4.02,-.73],[.07,4.6,-.47],[-.13,4.97,-.65],[-.31,5.49,-.57]]];let M=0;function y(q,D,R){v(D);const z=q.clone().lerp(D,.55).add(te(e(0,Te),.07,e(.015,.12))),N=pe(r,[q,v(z),D],.0064,.0016,4,3,12877920,e(0,4),.03),k=Math.min(11,Math.max(4,Math.floor(q.distanceTo(D)/.076))),O=e(0,Te);for(let B=0;B<k;B++){const Y=(B+.85)/k,W=O+2.39996*B,j=N(Y),J=e(1.19,1.64)*(1.13-.22*Y),$=e(.56,1),F=e(-.15,1.04),V=N(Math.min(1,Y+.025)).sub(N(Math.max(0,Y-.025))).normalize();V.addScaledVector(te(W,$,F),.124).normalize();const ot=R.clone().lerp(_t(16775151),e(.019,.4)).multiplyScalar(e(.52,1.05)*(.56+.44*Y)),U=W+e(-.28,.28),st={pos:j,dir:V,rot:U,scale:qt(J,J,J),tone:ot},mt=o()<.04+.56*Y*Y,ft=u();ft<.018+.024*(1-Y)||(ft<.143+.058*(1-Y)?c.push(st):mt?i.push(st):s.push(st))}const K=N(.94),G=o(.62,1.14);a.push({pos:K,dir:D.clone().sub(K).normalize(),rot:O,scale:qt(G,G,G),tone:_t([10195534,11908693,11501631,9478984][Math.floor(o(0,4))],o(.61,.99))}),M++}const w=[];for(const[q,D]of b.entries()){const R=q>=6?w[2]:x,z=g(D[0]);let N=R(0);const k=q>=6?23:34;for(let B=1;B<=k;B++){const Y=R(B/k);Y.distanceToSquared(z)<N.distanceToSquared(z)&&(N=Y)}const O=[.13,.089,.112,.104,.086,.074,.055,.047][q],K=pe(r,[N,...D.slice(1).map(g).map(v)],O,.012,23,10,12954781,e(0,7),.128),G=Math.min(.22,1.85*O/Math.max(.36,N.distanceTo(K(.45))/.45));pe(r,[N,K(G*.25),K(G*.62),K(G)],O*1.35,O*.68,7,12,13284517,q*1.693,.088),w.push(K);for(let B=0;B<13;B++){const Y=.23+.77*(B/12),W=K(Y),j=e(-.81,.81)+B*2.4,J=(.73+.42*Math.sin(Y*3.1))*e(.59,1.44),$=q===1,F=te(j,J*($?.58:1),J*e(.25,.91));$&&F.addScaledVector(m,.38);const V=W.clone().add(F),ot=W.clone().lerp(V,.46).add(te(j+1.57,e(-.21,.21),e(.03,.21))),U=pe(r,[W,v(ot),v(V)],.029-.013*Y,.005,7,5,13343110,e(0,5)),st=_t([14181772,16759761,16773875,16762838,16774655,16093095][Math.floor(e(0,6))]);for(let mt=0;mt<10;mt++){const ft=j+mt*2.4,at=U(.19+.09*mt),xt=q===0&&Y>.59&&mt%2===0?e(-.81,-.18):e(.16,.69),it=at.clone().add(te(ft,e(.17,.53),xt)).addScaledVector(F,.2);y(at,it,st),mt%3===0&&y(at,at.clone().add(te(ft+1.53,e(.13,.39),e(.1,.57))),st)}}}const S=n.clone();S.name="东汀·蟠桃老干",S.vertexColors=!0,S.color.set(10523524),S.map&&(S.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      vec3 trunkP=(vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition;
      vec2 cambium=vMapUv*vec2(1.9,2.25)+vec2(.33,.19);
      float barkGrain=texture2D(map,cambium).g;
      float lichen=smoothstep(.55,.82,barkGrain)*smoothstep(.19,.85,inverseTransformDirection(normalize(vNormal),viewMatrix).y);
      float cool=1.-smoothstep(.04,.71,trunkP.y+.11*barkGrain);
      diffuseColor.rgb*=mix(vec3(.61,.70,.78),vec3(1.32,1.24,1.16),smoothstep(.26,.75,barkGrain));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.117,.141,.064),lichen*.30);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.64,.69,.63),cool);
      roughnessFactor=clamp(roughnessFactor+.063*barkGrain-.125*cool,.52,.97);`)}),un(t,r.geometry(!0),S,"东汀·临波桃枝");const _=so("东汀·五瓣春桃",{side:ye,roughness:.96});_.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace("#include <opaque_fragment>",`
    #if NUM_DIR_LIGHTS > 0
    float back=max(0.,-dot(normal,directionalLights[0].direction));
    float farBloom=smoothstep(6.,19.,length(vViewPosition));
    vec3 petalN=inverseTransformDirection(normal,viewMatrix);
    float shade=clamp(dot(petalN,vec3(-.43,.82,.37))*.3+.7,.35,1.);
    vec3 diffuseBloom=diffuseColor.rgb*(directionalLights[0].color*vec3(.122,.223,.367)+vec3(.191,.124,.129));
    outgoingLight=mix(outgoingLight,diffuseBloom*(.84+.20*shade),.18+.59*farBloom);
    outgoingLight+=diffuseColor.rgb*(.015+.039*back)*directionalLights[0].color;
    #endif
    #include <opaque_fragment>`)},_.customProgramCacheKey=()=>"spring-translucent";const L=qe();for(let q=0;q<2;q++){const D=q*2.487,R=te(D,1),z=te(D+1.57,1),N=(Y,W,j)=>R.clone().multiplyScalar(Y).addScaledVector(z,W).addScaledVector(on,j),k=q?.095:.124,O=L.vertex(qt(),_t(7616035)),K=Y=>N(k*Y,0,k*(.105+(.56+.46*q)*Y-.474*Y*Y+.167*Math.sin(Y*3.14)));let G;for(let Y=1;Y<6;Y++){const W=Y/6,j=(q?.011:.014)*Math.sin(W*Math.PI)**.77,J=K(W),$=L.vertex(J.clone().addScaledVector(z,-j).addScaledVector(on,-.004),_t(Y===1?12026684:11519356));L.vertex(J,_t(15068851)),L.vertex(J.clone().addScaledVector(z,j).addScaledVector(on,-.003),_t(9414757)),Y===1?(L.tri(O,$,$+1),L.tri(O,$+1,$+2)):(L.quad(G,$,$+1,G+1),L.quad(G+1,$+1,$+2,G+2)),G=$}const B=L.vertex(K(1),_t(15199126));L.tri(G,B,G+1),L.tri(G+1,B,G+2)}br(t,L.geometry(),so("东汀·铜红初叶",{roughness:.76,side:ye}),"东汀·叶芽",a,!1);const C=[...s,...c,...i],E=new Map;function P(q,D=0,R=0,z=0){return Math.floor(q.x*3+D)+128*Math.floor(q.y*3+R)+16384*Math.floor(q.z*3+z)}for(const q of C){const D=P(q.pos);E.set(D,1+(E.get(D)??0))}for(const q of C){const D=q.pos;let R=0;for(let N=0;N<4;N++)R+=(E.get(P(D,-N*.43,N*.73,-N*.37))??0)/(1+.32*N);const z=1-Math.exp(-R*.019);q.tone.multiplyScalar(1.08-.63*z),q.tone.g*=1-.14*z,q.tone.b*=1+.15*z}br(t,Ac(),_,"东汀·花簇",s),br(t,Ac(!0),_,"东汀·含苞",i),br(t,Ac(!1,!0),_,"东汀·单花",c);const A=s.length+i.length,T=A+c.length;return{sprays:b.length*13,twigs:M,spurs:T,pairs:A,singles:c.length,flowers:A*2+c.length,open:s.length*2+i.length+c.length,closed:i.length,youngLeaves:a.length*2,root:d.toArray()}}function Fa(t,n,e=2){const o=new tc(1,e);o.deleteAttribute("normal");const r=zu(o,1e-4);o.dispose();const{position:s,uv:i}=r.attributes,a=g=>Rt(n,920+g),c=.37*(a(0)-.5),u=.32*(a(1)-.5),l=a(2)*6.28,d=.54+a(3)*.28,f=.58+a(4)*.21,m=2.9+1.65*a(5);for(let g=0;g<s.count;g++){const v=s.getX(g),p=s.getY(g),h=s.getZ(g),x=p+v*c+h*u,b=Math.pow(Math.abs(v)**m+Math.abs(h)**m+Math.abs(x)**m,1/m),M=Math.max(b,x/d,-x/f,.8*v+.36*p-.73*h+.11,-.86*v+.39*p+.58*h+.07,.27*v-.43*p+.95*h+.09),y=x/M+.065*Math.sin(3*v+l)+.22-.46*a(6),w=.06*Math.sin(7*h+2*v+l)*Math.cos(6*x-3*v)+.039*Math.cos(9*v-4*h+l),S=t*(1+w-.115*Math.exp(-y*y*69))/M;s.setXYZ(g,S*v,S*p,S*h),i.setXY(g,i.getX(g)*5.7*t,i.getY(g)*2.9*t)}return r.computeVertexNormals(),r}function Ff(t,n,e,o,r){const s=l=>Rt(n,810+l),i=new pt(Math.cos(e),0,Math.sin(e)),a=new pt(-i.z,0,i.x),c=.76+.4*s(0);t.scale.set(c*(1.05+.51*s(1)),.58+.72*s(2),.69+.35*s(3)),t.rotation.set(.25*(s(4)-.5),-e-Math.PI/2+.73*(s(5)-.5),.28*(s(6)-.5),"YXZ"),t.position.addScaledVector(a,.32*(s(7)-.5)).addScaledVector(i,.19*(s(8)-.5)),t.name="临水·层理驳石";const u=s(9)<.2?0:s(10)<.65?2:3;for(let l=0;l<u;l++){const d=1e3+n*4+l,f=.096+.152*s(11+l),m=t.position.clone().addScaledVector(a,(l===0?-.37:l===1?.34:0)+.19*(s(20+l)-.5)).addScaledVector(i,.23+.13*s(24+l));m.y=-.165+.071*s(30+l);const g=o(Fa(f,d,1),r,m,t.parent);g.name="临水·嵌缝片石",g.scale.set(1.25,.64+.38*s(40+l),.88),g.rotation.set(.32*(s(44+l)-.5),-e+1.1+.82*s(50+l),.52*(s(60+l)-.5),"YXZ"),g.userData.surfaceSeed=61e4+d}}function Ch(t,n=e=>e.name.startsWith("临水·")){const r=new Float32Array(1351680).fill(-2),s=new pt,i=s.clone(),a=s.clone();function c(u,l,d,f){u.fromBufferAttribute(l,d).applyMatrix4(f),u.x=(u.x+13)*32,u.z=(u.z+7)*32}for(const u of t.children){if(!u.isMesh||!n(u))continue;u.updateMatrixWorld(!0);const l=u.geometry.attributes.position,d=u.geometry.index.array;for(let f=0;f<d.length;f+=3){if(c(s,l,d[f],u.matrixWorld),c(i,l,d[f+1],u.matrixWorld),c(a,l,d[f+2],u.matrixWorld),Math.max(s.y,i.y,a.y)<-.1)continue;const m=i.x-s.x,g=i.z-s.z,v=a.x-s.x,p=a.z-s.z,h=m*p-g*v;if(Math.abs(h)<1e-8)continue;const x=Math.max(s.x,i.x,a.x),b=Math.max(s.z,i.z,a.z);for(let M=Math.ceil(Math.min(s.z,i.z,a.z));M<=b;M++)for(let y=Math.ceil(Math.min(s.x,i.x,a.x));y<=x;y++){const w=((y-s.x)*p-(M-s.z)*v)/h,S=((M-s.z)*m-(y-s.x)*g)/h;if(w<0||S<0||w+S>1)continue;const _=y+M*960;r[_]=Math.max(r[_],s.y+w*(i.y-s.y)+S*(a.y-s.y))}}}return(u,l,d=0)=>{const f=Math.round((u+13)*32)+960*Math.round((l+7)*32);let m=r[f];for(let g=-d;g<=d;g++)for(let v=-d;v<=d;v++)m=Math.max(m,r[f+g+v*960]);return m}}function jM(t,n){const e=new Xo,o=new pt;function r(a){a.updateMatrix();const c=new Xo,u=a.geometry.attributes.position;for(let l=0;l<u.count;l++)c.expandByPoint(o.fromBufferAttribute(u,l).applyMatrix4(a.matrix));return c}for(const a of t)a.bounds=r(a.rock),e.union(a.bounds);let s=0,i=0;for(let a=0;a<t.length;){const c=Math.min(t.length-a,3+Math.floor(3*Rt(a,9601))),u=.013+.032*Rt(a,9603);for(let l=0;l<c;l++){const{i:d,a:f,radius:m,rock:g,bounds:v}=t[a+l];if(v.min.x===e.min.x||v.max.x===e.max.x||v.max.z===e.max.z)continue;const p=g.clone(),h=w=>Rt(d,9710+w),x=l-(c-1)/2,b=f-.018*x+.011*(h(1)-.5),M=Math.exp(-x*x*.72);g.geometry=Fa(m,4400+d),g.position.copy(n(b,1-u*(.4+.67*h(2))+.011)),g.position.y=-.194+.072*h(3)+.036*M,g.scale.set(1.02+.38*h(4)+.12*M,.43+.31*h(5)+.53*M,.72+.33*h(6)),g.rotation.set(.33*(h(7)-.5),-b-Math.PI/2+.71*(h(8)-.5),.28*(h(9)-.5),"YXZ");const y=r(g);y.min.x<e.min.x||y.max.x>e.max.x||y.max.z>e.max.z?(g.geometry.dispose(),g.copy(p)):(p.geometry.dispose(),i++,g.name="外汀·斜纹坡石")}s++,a+=c}return{groups:s,count:i}}const{smoothstep:Mi,lerp:XM}=Xt,Hf=-34,Bf=-17,Kl=134,qc=200,Hs=.2,mr=Kl+1,VM=[[-22.46,11.7,7.5,1.29],[-24,7.54,9.11,-.21],[-22.48,4.1,6.97,.83],[-24.29,-.66,8.41,1.87],[-22.38,-6.27,7.33,2.4],[-20.03,-9.12,6.95,2.1],[-16.45,-9.83,8.15,-.02],[-12.86,-10.02,4.69,1.38]];function YM(t,n){const e=yn(t*.43,n*.43),o=yn(t*.81+6,n*.81),r=yn(t*2.6,n*2.6),s=t+.82*(e-.5),i=n+1.37*(yn(t*.37,n*.37+2)-.5),a=(1-Math.hypot((s+25.5)/5.86,(i-3.52)/15.6))*5.86,c=(1-Math.hypot((s+20.42)/9.59,(i+9.9)/4.19))*4.19,u=Math.max(a,c)+.29*(o-.5)+.093*(r-.5),l=.17+.52*yn(t*.32,n*.22+2)+.26*yn(t*.236,n*.61),d=.58*f(-24,7,3.6,4.5)+.48*f(-22,-6,3.5,5)+.39*f(-16,-11,3,2.2);function f(g,v,p,h){return Math.max(0,1-((t-g)/p)**2-((n-v)/h)**2)**2}const m=We+.64*Mi(u,-.22,1.7)+(l+d)*Mi(u,0,3.1)+.19*(o-.5)+.125*(e-.5)+.053*(r-.5);return XM(-5.6,m,Mi(u,-1.68,.05))}function JM(){const t=qe(),n=new Float32Array(mr*(qc+1)),e=ln(56208),o=[];for(let s=0;s<=qc;s++)for(let i=0;i<=Kl;i++){const a=Hf+i*Hs,c=Bf+s*Hs,u=YM(a,c),l=i+s*mr;n[l]=u;const d=Mi(u,-.2,.36),f=yn(a*.58,c*.58),m=_t(6707015).lerp(_t(12635819),d).multiplyScalar(.82+.17*f),g=t.vertex(qt(a,u,c),m,a/64+.5,-c/64+.75);i&&s&&t.quad(g-mr-1,g-1,g,g-mr),u>-.26&&u<.04&&e()<.19&&o.push([a,u,c])}function r(s,i){const a=(s-Hf)/Hs,c=(i-Bf)/Hs,u=Math.floor(a),l=Math.floor(c);if(u<0||l<0||u>=Kl||l>=qc)return-1/0;const d=a-u,f=c-l,m=l*mr+u,g=n;return d+f<=1?(1-d-f)*g[m]+d*g[m+1]+f*g[m+mr]:(d+f-1)*g[m+1+mr]+(1-d)*g[m+mr]+(1-f)*g[m+1]}return{geometry:t.geometry(!0),height:r,riprap:o}}function Wf(t,n){return n>-5.62&&n<16.75&&t>-20.13||n>-6.28&&n<-1.9&&t>-21.1&&t<-15.85}function ZM(t,n,e){const{geometry:o,height:r,riprap:s}=JM(),i=ln(55145),a=n.soil??n.stoneDark,c=un(t,o,a,"苔丘与听雨汀岸");c.userData.westSoil=!0;const u=VM.map(([p,h,x,b])=>{const M=r(p,h);return e(p,M,h,x,b),[p,h,.084*x]}),l=[[],[],[]],d=[];for(const[p,h,x]of s){if(Wf(p,x))continue;const b=i(.135,.54)*(.62+.82*yn(p*.54,x*.54)),M=Math.atan2(r(p,x+.13)-r(p,x-.13),r(p+.13,x)-r(p-.13,x)),y=i(.38,.93)*b,w=_t([12304292,14079177,12103067,12897722][Math.floor(i(0,4))]);d.push([p,x,b*.91,h+y*.62]),l[Math.floor(i(0,3))].push({pos:qt(p,h-.11,x),dir:qt(i(-.21,.21),1,i(-.16,.16)).normalize(),rot:-M-1.57+i(-.48,.48),scale:qt(b*1.21,y,b*.86),tone:w})}const f=(n.bankRock??n.stoneDark).clone();f.vertexColors=!1,f.name="松汀·层岩",f.color.setHex(12961212),l.forEach((p,h)=>{const x=Fa(1,5519+h,2),b=x.attributes.position;for(let M=0;M<b.count;M++)x.attributes.uv.setXY(M,.46*b.getX(M)+.2*b.getY(M),.48*b.getZ(M)-.246*b.getY(M));br(t,x,f,"松汀·水蚀层岩"+h,p)});const m=[];let g=0,v=0;for(let p=-15;p<20;p+=.149)for(let h=-32;h<-10;h+=.149){const x=h+i(-.063,.063),b=p+i(-.063,.063),M=r(x,b);if(M<-.079||Wf(x,b)||u.some(([A,T,q])=>(x-A)**2+(b-T)**2<q*q)||d.some(([A,T,q,D])=>M<D&&(x-A)**2+(b-T)**2<q*q))continue;const y=Math.hypot(r(x+.07,b)-r(x-.07,b),r(x,b+.07)-r(x,b-.07))/.14;if(y>.85)continue;const{wet:w,earth:S,clump:_}=oc(x,b),L=(.48+.85*_)*(.65+.64*w)*(.98-.72*S),C=i(.64,1.22),E=i(.61,1.35)*L,P=b<-6.4?"north":"west";P==="north"?g++:v++,m.push({x,y:M-.001,z:b,west:!0,bank:P,edge:Math.max(0,M+.15)*2,wear:0,height:Math.min(1.46,.25+.86*E),spread:i(1.08,1.48)*(1-.48*y),angle:i(0,Te),color:[C*(.94+.48*(1-w)),C*(.87+w*.18),C*(.65+.48*w)]})}return{height:r,placements:m,metrics:{north:g,west:v,rocks:d.length}}}const as=1.25;function $M(t){const n=t.instanceColor;if(!n||n.normalized||!n.array.every(o=>o>=0&&o<=as))throw Error("Bad tree tint range");const e=new Uint8Array(n.array.length);for(let o=0;o<e.length;o++)e[o]=Math.round(255*n.array[o]/as);t.instanceColor=new ca(e,3,!0),t.userData.instanceTintScale=as,t.getColorAt=function(o,r){return r.fromBufferAttribute(this.instanceColor,o).multiplyScalar(as)}}function QM(t){const n=[...t].map(([o,r])=>{const[s,i]=o.split(",").map(Number);return{i:s,j:i,id:o,items:r}});let e=0;for(const o of n){if(o.items.length>170)continue;const r=n.filter(s=>s!==o&&s.items.length>170&&s.items.length<2750&&s.j<2==o.j<2&&Math.abs(s.i-o.i)+Math.abs(s.j-o.j)===1).sort((s,i)=>s.items.length-i.items.length)[0];r&&(r.items.push(...o.items),t.delete(o.id),e++)}return e}function Th(t,n,e,o=!1){const r=new Map,s=new Ha,i=new Map;for(const c of n){const u=Math.floor(c.x/5)+","+Math.floor(c.z/5);r.has(u)||r.set(u,[]),r.get(u).push(c)}const a=QM(r);for(const[c,u]of r){const[l,d]=c.split(",").map(Number),f=Math.abs(13*l+31*d)%7;if(!i.has(f)){const g=Mh(!1,f);g.computeBoundingBox(),g.boundingSphere=g.boundingBox.getBoundingSphere(new Tr),i.set(f,g)}const m=new ao(i.get(f),e,u.length);m.name="草坪·"+(o?"松汀·":"")+c,m.userData.meadowDetail=!0,m.userData.variant=f,m.userData.deformingGeometry=!0,m.userData.renderMotionMargin={x:.36,y:.003,z:.36},m.instanceColor=new ca(new Uint8Array(u.length*3),3,!0),m.getColorAt=function(g,v){return v.fromBufferAttribute(this.instanceColor,g)},u.forEach(({x:g,y:v,z:p,height:h,spread:x,angle:b,color:M},y)=>{s.position.set(g,v,p),s.rotation.y=b,s.scale.set(x,h,x),s.updateMatrix(),m.setMatrixAt(y,s.matrix),m.instanceColor.setXYZ(y,...M.map(w=>Math.min(1,w/1.8)))}),m.receiveShadow=!0,m.computeBoundingBox(),m.computeBoundingSphere(),m.boundingSphere.radius+=.38,t.add(m)}return a}function Eh({meadowMap:t}={}){const n=t?null:new qo(new Uint8Array([70,86,43,255]),1,1);n&&(n.colorSpace=Sn,n.needsUpdate=!0);const e={value:0},o=new Me({name:"草地·细叶与枯梢",vertexColors:!0,roughness:.98,side:ye});return o.onBeforeCompile=r=>{r.uniforms.meadowGround={value:t??n},r.uniforms.breezeTime=e;const s=`varying vec3 bladeWorld; varying vec3 bladeInfo;
`;r.vertexShader=s+`uniform float breezeTime;
`+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec2 origin=instanceMatrix[3].xz;
      float seed=fract(52.982*fract(dot(origin,vec2(4.871,3.147))));
      float tip=clamp(position.y*4.68,0.,1.);
      float theta=dot(origin,vec2(1.37,.49))+sin(origin.y*2.3)-breezeTime*1.46;
      float gust=sin(theta)*.74+.26*cos(2.1*theta+origin.x*.9);
      float tilt=.68*seed-.34;
      float drift=sin(origin.x*1.95+sin(origin.y*2.1)*.78)+cos(origin.y*1.69);
      float damp=clamp(length(instanceMatrix[1].xyz),.03,1.18);
      float sway=.033*gust+.030*drift+.027*(seed-.4);
      transformed.xz=mat2(cos(tilt),-sin(tilt),sin(tilt),cos(tilt))*transformed.xz;
      vec2 downwind=vec2(.85,.53);
      transformed.xz*=.83+.31*seed;
      transformed.y*=.75+.38*fract(seed*4.51);
      transformed.xz+=tip*tip*sway*damp*vec2(dot(downwind,normalize(instanceMatrix[0].xz)),dot(downwind,normalize(instanceMatrix[2].xz)));
      bladeWorld=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
      bladeInfo=vec3(tip,seed,clamp(length(instanceMatrix[1].xyz),.01,1.));`),r.fragmentShader=s+`uniform sampler2D meadowGround;
`+r.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 turf=texture2D(meadowGround,vec2(bladeWorld.x,-bladeWorld.z)/64.+vec2(.5,.75)).rgb;
        float tip=bladeInfo.x,age=bladeInfo.y;
        float occluded=1.-smoothstep(.04,.59,tip);
        float parched=smoothstep(.83,1.29,turf.r/max(.012,turf.g));
        float distanceFade=smoothstep(7.,22.,length(vViewPosition));
        vec3 pigment=diffuseColor.rgb*(1.09+.18*bladeInfo.z)*mix(vec3(.99,.91,.83),vec3(1.22,1.04,.89),age);
        pigment=mix(pigment,vec3(.198,.132,.051)*(.39+tip),.54*parched);
        diffuseColor.rgb=mix(pigment,turf,clamp(.19+.53*occluded+.46*distanceFade,.0,.85));
        diffuseColor.rgb*=.66+.47*smoothstep(.08,.95,tip);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        // Small bundles receive light around the midrib. Avoid the hard
        // reverse-side highlights of a shiny double-sided plastic strip.
        vec3 leafNormal=normal;
        vec3 skyNormal=mat3(viewMatrix)*vec3(0.,1.,0.);
        normal=normalize(mix(normal,skyNormal,.51+.23*distanceFade));`).replace("#include <opaque_fragment>",`
        #if NUM_DIR_LIGHTS > 0
          float forward=pow(max(0.,dot(-normalize(vViewPosition),directionalLights[0].direction)),4.);
          float transmission=(.012+.081*forward)*(.21+.79*tip)*(.31+.69*abs(dot(leafNormal,directionalLights[0].direction)));
          outgoingLight+=diffuseColor.rgb*vec3(.87,1.,.44)*directionalLights[0].color*transmission*(.14+.86*getShadowMask());
        #endif
        outgoingLight*=mix(.72,1.12,smoothstep(.01,.48,tip));
        float upward=smoothstep(.06,.89,tip);
        vec3 skyReturn=diffuseColor.rgb*vec3(.076,.109,.053)*upward;
        outgoingLight+=skyReturn;
        #include <opaque_fragment>`)},o.customProgramCacheKey=()=>"meadow-light-55",n&&o.addEventListener("dispose",()=>n.dispose()),{material:o,windTime:e}}function tb(){const n=new Float32Array(147456),e=new Uint8Array(384*384*4),o=(c,u)=>(u+384)%384*384+(c+384)%384;let r=74182;function s(){return r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296}for(const c of[6,12,24,48,96,192,384]){const u=Float32Array.from({length:c*c},s),l=.165*(6/c)**.24;for(let d=0;d<384;d++)for(let f=0;f<384;f++){const m=f*c/384,g=d*c/384,v=Math.floor(m),p=Math.floor(g),h=m-v,x=g-p,b=h*h*(3-2*h),M=x*x*(3-2*x),y=(v+1)%c,w=(p+1)%c,S=(1-M)*((1-b)*u[p*c+v]+b*u[p*c+y])+M*((1-b)*u[w*c+v]+b*u[w*c+y]);n[d*384+f]+=(S-.5)*l}}for(let c=0;c<8100;c++){const u=Math.floor(s()*384),l=Math.floor(s()*384),d=.66+4.1*s()**5,f=(.021+.048*s())*(s()<.17?-1:1),m=.66+s()*.74,g=Math.ceil(d*1.6);for(let v=-g;v<=g;v++)for(let p=-g;p<=g;p++){const h=(p*p+v*v*m)/(d*d);h<=1&&(n[o(u+p,l+v)]+=f*(1-h*h))}}const i=c=>Math.max(0,Math.min(255,c));for(let c=0;c<384;c++)for(let u=0;u<384;u++){const l=(f,m)=>n[o(u+f,c+m)],d=4*(c*384+u);e[d]=i(128+875*(l(-1,0)-l(1,0))),e[d+1]=i(128+875*(l(0,-1)-l(0,1))),e[d+2]=i(128+812*l(0,0)),e[d+3]=i(134+1730*(l(0,0)-.25*(l(2,0)+l(-2,0)+l(0,2)+l(0,-2))))}const a=new qo(e,384,384);return a.wrapS=a.wrapT=ro,a.generateMipmaps=!0,a.minFilter=Hn,a.magFilter=qn,a.needsUpdate=!0,a.anisotropy=4,a.name="河岸·土壤起伏",a}function eb(t,n,e,o){const r=tb();t.addEventListener("dispose",()=>r.dispose());for(const s of[t,n]){const i=s===t;s.onBeforeCompile=a=>{a.uniforms.bankOther={value:i?o.map:e},a.uniforms.humus={value:r},a.vertexShader=`varying vec3 vBank;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBank=(modelMatrix*vec4(transformed,1.)).xyz;`),a.fragmentShader=`uniform sampler2D bankOther,humus; varying vec3 vBank;
`+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          vec2 local=vec2(vBank.x,-vBank.z)+vec2(.38,1.3)*vBank.y;
          vec3 grain=texture2D(${i?"bankOther":"map"},local*.85).rgb;
          vec3 green=texture2D(${i?"map":"bankOther"},vec2(vBank.x,-vBank.z)/64.+vec2(.5,.75)).rgb;
          vec4 hum=texture2D(humus,local*1.19);
          mat2 spin=mat2(.81,.586,-.586,.81);
          vec4 micro=texture2D(humus,spin*local*3.164+.137);
          vec4 bed=texture2D(humus,local*.327);
          float altitude=vBank.y+.025*(bed.b-.5)+.014*(hum.b-.5);
          float sod=smoothstep(-.168,-.058,altitude);
          float dry=smoothstep(-.179,-.049,altitude+.048*(micro.b-.5));
          float wear=smoothstep(.83,1.31,green.r/max(green.g,.01));
          float soil=max(wear,1.-sod);
          vec3 clay=vec3(.145,.086,.042)*(.49+.63*grain.r+.44*bed.b);
          float grit=smoothstep(.55,.85,hum.a)*(.41+.59*micro.a);
          float ao=clamp(.46+.61*hum.a+.27*micro.a,.38,1.35);
          float nap=smoothstep(.23,.71,bed.b+.46*(hum.b-.5)+.31*(micro.b-.5));
          float cavity=smoothstep(.15,.56,.58*bed.b+.42*hum.a);
          vec3 fleck=mix(vec3(.64,.68,.67),vec3(1.26,1.06,1.04),nap);
          vec3 plant=mix(green*fleck,clay,wear*(.38+.56*nap));
          vec3 bankRGB=mix(clay,plant,sod)*(.67+.33*cavity);
          bankRGB*=mix(.51,1.,dry)*ao*(.51+.59*hum.b+.38*micro.b);
          bankRGB=mix(bankRGB,vec3(.25,.217,.158),grit*(.18+.59*soil));
          diffuseColor.rgb=${i?"bankRGB":"mix(diffuseColor.rgb,bankRGB,smoothstep(-.35,-.184,vBank.y))"};`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
          roughnessFactor=mix(.65+.2*grit,1.,dry);`).replace("#include <normal_fragment_maps>",`
          vec2 slope=(hum.rg-.5)+.56*(vec2(micro.rg-.5)*spin)+.36*(bed.rg-.5);
          vec3 n=mat3(viewMatrix)*vec3(slope.x,0.,-slope.y);
          normal=normalize(normal+(n-normal*dot(normal,n))*(1.02-.32*soil));`).replace("#include <opaque_fragment>",`
          outgoingLight-=(reflectedLight.indirectSpecular+reflectedLight.directSpecular)*sod*.84;
          #include <opaque_fragment>`)},s.customProgramCacheKey=()=>i?"meadow-55":"bank-earth-55"}}const Ul=Object.freeze([Object.freeze({id:"evergreen",x:-3.24,z:.46,y:-.085,scale:1.18}),Object.freeze({id:"bamboo",x:3.43,z:1.66,y:-.085,scale:1.18})]),Ah=Object.freeze([Object.freeze({x:-2.22,z:12.7,y:-.079,island:!1}),Object.freeze({x:2.7,z:12.95,y:-.079,island:!1}),Object.freeze({x:-3.85,z:3.1,y:-.054,island:!0}),Object.freeze({x:4.12,z:3.25,y:-.054,island:!0})]);function qh(t){return Array.from({length:7},(n,e)=>{const o=e*2.399963+t*.43,r=e===0?.035:.13+.23*Math.sqrt(e/6);return{x:Math.cos(o)*r,z:Math.sin(o)*r,angle:o+.65}})}const nb=Ah.map((t,n)=>({...t,clumps:qh(n)}));function ob(t,n,e){if(!e){const r=t-4.7,s=n-16.3,i=r*Math.cos(.57)-s*Math.sin(.57),a=r*Math.sin(.57)+s*Math.cos(.57);if(Ul.some(c=>Math.hypot(i-c.x,a-c.z)<.4*c.scale+.055))return!0}return nb.some(o=>o.island===e&&o.clumps.some(r=>Math.hypot(t-o.x-r.x,n-o.z-r.z)<.105))}const $o=.098;function rb(t,n,e){let o=!1,r=1/0;for(let s=0,i=e.length-1;s<e.length;i=s++){const a=e[i],c=e[s],u=c.x-a.x,l=c.z-a.z,d=Xt.clamp(((t-a.x)*u+(n-a.z)*l)/(u*u+l*l||1),0,1);r=Math.min(r,(t-a.x-d*u)**2+(n-a.z-d*l)**2),a.z>n!=c.z>n&&t<(c.x-a.x)*(n-a.z)/(c.z-a.z)+a.x&&(o=!o)}return Math.sqrt(r)*(o?1:-1)}function Hi(t,n,e){let o=1/0;for(let r=1;r<e.length;r++){const s=e[r-1],i=e[r],a=i.x-s.x,c=i.z-s.z,u=Xt.clamp(((t-s.x)*a+(n-s.z)*c)/(a*a+c*c||1),0,1);o=Math.min(o,(t-s.x-u*a)**2+(n-s.z-u*c)**2)}return Math.sqrt(o)}function ab({islandOutline:t,shoreOutline:n,pathPoints:e,surfaceHeight:o,cover:r,groundAt:s}){return(i,a,c)=>{const u=rb(i,a,c?t:n);let l=s?s(a,i):c?-.045:-.07;if(u<.055&&(u<-.26||!o||(l=o(i,a,c),!Number.isFinite(l)||l<-.118)))return null;const d=r?.sample(i,a)??0;if(d>.91||ob(i,a,c))return null;let f;if(c){const m=Math.max(Math.abs(i*Math.sqrt(3)/2+a*.5),Math.abs(a),Math.abs(i*Math.sqrt(3)/2-a*.5));if(m<3.73||Math.abs(i)<1.32&&a>2.9||bs.some(g=>g.island&&Math.hypot(i-g.x,a-g.z)<g.rootRadius))return null;f=m-3.67}else{if(f=Hi(i,a,e),f<.985)return null;const m=(i-4.7)*Math.cos(.57)-(a-16.3)*Math.sin(.57),g=(i-4.7)*Math.sin(.57)+(a-16.3)*Math.cos(.57);if(Math.abs(m)<2.51&&Math.abs(g)<.4||bs.some(v=>!v.island&&Math.hypot(i-v.x,a-v.z)<v.rootRadius)||[-1.48,1.51].some(v=>Math.hypot(i-v,a-11.8)<.34))return null}return{edge:u,walk:f,height:l,wear:d}}}function sb(t){const n=ab(t),e=[],o={island:0,arrival:0,bankEdges:0,blades:0,minimumPathClearance:1/0,spacing:$o,distribution:"jittered cells following actual land outlines"};for(const r of[!0,!1]){const s=r?t.islandOutline:t.shoreOutline,i=t.surfaceHeight?.28:0,a=Math.min(...s.map(d=>d.x))-i,c=Math.max(...s.map(d=>d.x))+i,u=Math.min(...s.map(d=>d.z))-i,l=Math.max(...s.map(d=>d.z))+i;for(let d=Math.floor(a/$o);d<=Math.ceil(c/$o);d++)for(let f=Math.floor(u/$o);f<=Math.ceil(l/$o);f++){const m=(d+200)*1024+f+200+(r?0:1e6),g=G=>Rt(m,G),v=(d+.5)*$o,p=(f+.5)*$o;let h=v+(g(1)-.5)*$o*.64,x=p+(g(2)-.5)*$o*.64,b=n(h,x,r);if(b||(h=v,x=p,b=n(h,x,r)),!b)continue;const M=yn(h*.78+4,x*.78),y=yn(h*.44,x*.44),w=yn(h*2.3+9,x*2.3),S=Xt.smoothstep(b.edge,-.04,.26),_=1-Xt.smoothstep(b.wear+.16*(w-.5),.04,.99);let L=(.42+g(3)*.44)*(.54+.55*M+.44*w)*(.13+.87*_),C=(.78+g(4)*.4)*(.55+.45*_);if(L*=.63+.37*S+.19*(1-Xt.smoothstep(b.edge,.26,.64))*S,C*=.28+.72*S,t.shelter&&b.edge<1.05){const G=t.shelter(h,x),B=t.shelter(h,x,3);G>b.height?(L=Math.min(L,Math.max(.008,(G-b.height-.05)/.34)*.34),C*=.19):B>b.height&&(L*=.53,C*=.37)}const E=Xt.smoothstep(w*.66+M*.34,.54,.84),P=yn(.54*h+.25*x,.65*x-.13*h),A=r?.49+.48*E:.33+.44*P+.51*E;L*=A*(.79+.39*g(11));const T=r?b.walk<.22:b.walk<1.18;T&&(C=Math.min(C,.59));const{wet:q,earth:D,pore:R}=oc(h,x),z=.68+.43*g(6)+.16*w,N=Xt.smoothstep(.74*y+.26*R+.18*g(5),.64,.95),k=(1-D*.94)*(.73+.38*q+.22*g(7)),O=1-Xt.smoothstep(b.edge,.05,1.1);L=Math.min(1.53,L*k*(1.39+.41*g(8)+.38*O)),C*=Xt.clamp(.6+L*.84+g(10)*.3,.39,1.22)*(.99-.64*D),T&&(C=Math.min(.58,C));const K=[z*(.81+.68*N),z*(.93+.15*q-.1*N),z*(.88+.19*q-.34*N)];e.push({x:h,z:x,y:b.height-.001,wear:b.wear,edge:b.edge,height:L,spread:C,angle:g(9)*Math.PI*2,color:K,island:r}),b.edge<.055&&o.bankEdges++,o[r?"island":"arrival"]++,o.blades+=6,r||(o.minimumPathClearance=Math.min(o.minimumPathClearance,b.walk))}}return{placements:e,counts:o}}function kl(t,n={value:0},e=!1){const o=so(t,{side:ye,roughness:.975});return o.onBeforeCompile=r=>{r.uniforms.breeze=n,e&&(r.vertexShader=`varying vec2 leafST;
`+r.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 leafST=uv;`),r.fragmentShader=`varying vec2 leafST;
`+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
     float t=leafST.y,u=abs(leafST.x);
     float midrib=1.-smoothstep(.01,.058+fwidth(u),u);
     float ribs=t*7.1-u*(.52+.64*t)+.18*sin(7.*t+u);
     float branch=pow(.5+.5*cos(ribs*6.283),9.)*(1.-smoothstep(.12,.42,fwidth(ribs)));
     float flecks=cos(leafST.x*20.+t*44.)*cos(16.*t-7.*u);
     float clarity=1.-smoothstep(.012,.092,fwidth(t));
     float surface=step(.0001,t);
     diffuseColor.rgb*=1.+surface*clarity*(.34*midrib+.19*branch+.092*flecks);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.26,.225,.086),.18*surface*smoothstep(.73,.98,u));
   `)),r.vertexShader=`uniform float breeze;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   #ifdef USE_INSTANCING
    vec2 ground=instanceMatrix[3].xz;
    float a=dot(ground,vec2(1.37,.49))+sin(ground.y*2.3)-breeze*1.46;
    float flutter=sin(a)*.74+.26*cos(2.1*a+ground.x*.9);
    transformed.xz+=vec2(.034,.014)*max(0.,position.y)*flutter;
   #endif`),r.fragmentShader=r.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`).replace("#include <opaque_fragment>",`
    #if NUM_DIR_LIGHTS > 0
     vec3 beam=directionalLights[0].direction;
     float back=pow(max(0.,dot(-normalize(vViewPosition),beam)),5.);
     float transmit=max(0.,.33-dot(beam,normal));
     outgoingLight+=diffuseColor.rgb*directionalLights[0].color*(.024+.114*back)*transmit*getShadowMask();
    #endif
    #include <opaque_fragment>`)},o.customProgramCacheKey=()=>"woodland-light-55-"+Number(e),o}function Dh(t,n,e,o,r,s,i){const a=te(e+1.571,1,.09*Math.cos(17*e)),c=te(e,o,s),u=t.vertex(n,i.clone().multiplyScalar(.44));let l;for(let f=1;f<4;f++){const m=f/4,g=n.clone().addScaledVector(c,m).addScaledVector(on,r*.74*Math.sin(m*Math.PI)),v=r*Math.sin(m*Math.PI)**.78*(.82+.31*m),p=t.vertex(g.clone().addScaledVector(a,-v),i.clone().multiplyScalar(.57+.29*m),-1,m);t.vertex(g.clone().addScaledVector(on,.28*v),i.clone().multiplyScalar(.87+.38*m),0,m),t.vertex(g.addScaledVector(a,v),i.clone().multiplyScalar(.68+.34*m),1,m),l===void 0?(t.tri(u,p,p+1),t.tri(u,p+1,p+2)):(t.quad(l,p,p+1,l+1),t.quad(l+1,p+1,p+2,l+2)),l=p}const d=t.vertex(n.clone().add(c),i,0,1);t.tri(l,d,l+1),t.tri(l+1,d,l+2)}function ib(){const t=qe(),n=ln(8762),e=pe(t,[qt(),qt(.023,.08,.013),qt(.01,.178,.024)],.0038,.0013,4,3,6903093);for(let o=0;o<12;o++){const r=.08+o*.083,s=o*2.39996;Dh(t,e(r),s,n(.045,.091)*(1.24-.32*r),n(.013,.021),n(-.027,.039)+.02*r,_t([6586690,4287552,9480787,5732414][o%4],.49+.72*r))}return t.geometry(!0)}function cb(){const t=qe(),n=ln(65455);for(let e=0;e<5;e++){const o=e*Te/5,r=te(o+1.57,1),s=te(o,1),i=n(.87,1.07);for(let a=0;a<=6;a++)for(let c=0;c<5;c++){const u=(c-2)/2,l=a/6,d=.0013+.009*l+.012*Math.sin(Math.PI*l**1.6),f=.043*Math.sin(l*2.02)*i+.004*u*u*l+.002*Math.sin(4*o+6*u)*l,m=s.clone().multiplyScalar(.003+.036*l**1.6-.007*u*u*l).addScaledVector(r,d*u).addScaledVector(on,f),g=_t(10298177).lerp(_t(16756653),.18+l*.72+.09*u*u);e===0&&a<5&&n()<.43&&g.multiplyScalar(.58);const v=t.vertex(m,g);a&&c&&t.quad(v-6,v-5,v,v-1)}}for(let e=0;e<6;e++){const o=e*2.4,r=te(o,.009,n(.042,.054)),s=t.vertex(qt(),_t(16028549));t.vertex(r,_t(16761201)),t.vertex(r.clone().add(qt(.0018,-.001,.001)),_t(16772555)),t.tri(s,s+1,s+2)}return t.geometry()}function lb(){const t=qe(),n=ln(693),e=r=>qt(.49*r,.29*Math.sin(2.42*r)+.035*r,.045*Math.sin(4*r)),o=pe(t,Array.from({length:6},(r,s)=>e(s/5)),.004,8e-4,13,3,9020499);for(let r=0;r<15;r++)for(const s of[-1,1]){const i=.083+r*.06+(s===1?.029:0),a=o(i),c=(.025+.096*Math.sin(Math.PI*i**.77))*(1-.47*i),u=_t(r%2?8495427:7376184,n(.6,1.13)*(.63+.63*i));for(let l=0;l<=5;l++){const d=l/5,f=8e-4+.014*Math.sin(Math.PI*d)**.65*(1-.52*i)*(l===3?.78:1),m=a.clone().add(qt(c*d*(.34+.65*i),.018*Math.sin(d*3)-.031*d*d,c*s*d)),g=t.vertex(m.clone().add(qt(-f,0,0)),u);t.vertex(m.clone().add(qt(0,.19*f,0)),u.clone().multiplyScalar(1.39)),t.vertex(m.add(qt(f,0,0)),u.clone().multiplyScalar(.81)),l&&(t.quad(g-3,g,g+1,g-2),t.quad(g-2,g+1,g+2,g-1))}}return t.geometry()}function jf(t){const n=qe(),e=ln(t?5612:1279);for(let o=0;o<(t?4:3);o++){const r=o*2.39996,s=te(r,e(.04,.12),t?e(.23,.46):e(.138,.235)),i=pe(n,[qt(),s.clone().multiplyScalar(.54).add(qt(-.024,.041,.005)),s],.0016,75e-5,4,3,8819783);if(t)for(let a=0;a<13;a++){const c=r+2.4*a,u=i(.764+.018*a),l=u.clone().add(te(c,.009*(1-a/18),.019)),d=n.vertex(u,_t(9601092));n.vertex(l,_t(13677943)),n.vertex(u.clone().lerp(l,.57).add(te(c+1.57,.004)),_t(16768401)),n.vertex(l.clone().add(te(c,.005,.024)),_t(16572843)),n.tri(d,d+1,d+2),n.tri(d+2,d+1,d+3)}else{for(let c=0;c<4;c++)Dh(n,i(.13+c*.124),r+c*2.4,.051,.011,.022,_t(7509055));const a=n.vertex(s.clone().addScaledVector(on,.006),_t(16559415));for(let c=0;c<7;c++){const u=c*Te/7+r,l=te(u,.005),d=te(u+1.57,.0073),f=s.clone().add(te(u,.017,e(.003,.012))),m=n.vertex(s.clone().add(l),_t(16768345));n.vertex(f.clone().sub(d),_t(16446701)),n.vertex(f.clone().add(l),_t(16776169)),n.vertex(f.add(d),_t(16247518)),n.tri(m,m+1,m+2),n.tri(m,m+2,m+3),n.tri(a,m,c===6?a+1:m+4)}}}return n.geometry()}function ub(t,{sites:n,bank:e,placements:o,groundAt:r,shelter:s,pathPoints:i,windTime:a}){const c=ln(55197),u=qe(),l=kl("林下·草叶与花序",a),d=kl("映山红·细脉",a,!0),f=[ib(),cb(),lb(),jf(!0),jf(!1)],m=["杜鹃叶丛","映山红","溪蕨","细穗","野花"],g=[0,0,0,0,0],v={},p=w=>v[w]??=f.map(()=>[]);function h(w,S,_,L,C,E){w.push({pos:S,dir:_.normalize(),rot:L,scale:qt(C,C,C),tone:E})}const x=_t(16777215);function b(w,S,_,L,C){const E=C?e.height(w,S):r(S,w);if(!Number.isFinite(E)||E<-.09||!C&&S>8&&Hi(w,S,i)<1.08+.84*_)return;const P=p(C?"松汀":S<8?"亭山":S<19?"月洞":"南园"),A=_t([14412745,16773053,13626325,16776150][L%4]),T=_t([16761808,16732783,16748187,16770796,15629231][L%5]),q=[.53,.15,.72,.24,.51,.035][L%6],D=qt(w,E-.042,S),R=_*c(.49,.91);for(let z=0;z<10;z++){const N=z*2.4,k=Math.sqrt((.5+z)/10),O=R*(1-.56*k*k)*c(.82,1.16),K=D.clone().add(te(N,_*k*.79,O)),G=pe(u,[D,D.clone().add(te(N,_*k*.35,O*.66)),K],.014*_,.003,4,3,6900011);for(let B=0;B<10;B++){const Y=.37+.069*B,W=G(Y),j=B*2.4+z,J=te(j,c(.2,1.32),c(.32,1.13)),$=(.64+.54*_)*c(.71,1.35),F=c(0,Te);if(h(P[0],W,J,F,$,A.clone().multiplyScalar(.45+.54*Y)),B<4||c()>q)continue;const V=new Eo().setFromUnitVectors(on,J).multiply(new Eo().setFromAxisAngle(on,F)),ot=qt(.01,.178,.024).multiplyScalar($).applyQuaternion(V).add(W);for(let U=0;U<3;U++){const st=J.clone().add(te(j+2.09*U,.79,.07));h(P[1],ot,st,N+U,c(.59,1.07),T.clone().lerp(x,c(0,.28)))}}}}[...n,[.75,19.83,.78],[-1.69,20.42,.81],[8.91,19.23,.72],[-3.25,16.64,.74],[3.06,27.79,.94],[4.23,1.98,.43],[3.25,3.84,.54],[-2.24,4.37,.47],[5.14,-1.57,.66],[5.63,1.27,.52],[4.62,2.95,.48],[1.88,4.71,.54],[5.31,-.16,.69],[-5.12,.24,.59],[-4.34,-2.71,.61],[-3.47,-3.22,.72],[-1.71,-4.25,.58],[1.14,-4.62,.75],[3.15,-3.84,.53],[4.33,-3.12,.55],[-4.23,2.6,.58],[-3.74,3.06,.52],[3.86,13.01,.43],[-1.47,14.48,.61],[-4.46,25.3,1.19],[.33,29.62,1.04],[9.44,25.7,.94]].forEach(([w,S,_],L)=>b(w,S,_,L,!1)),[[-12.22,-10.43,.62],[-13.66,-9.3,.85],[-14.68,-10.41,1.25],[-15.68,-8.16,.91],[-17.64,-7.76,1.23],[-19.6,-8,1.48],[-14.88,-12.08,1.03],[-24,-3,1.21],[-21.5,4.8,1.13],[-22.63,10.5,.86],[-23.49,12.89,1.47],[-24.9,15.62,1.12],[-26.83,2.03,1.41],[-23.43,-5.15,1.18],[-28.41,5.18,1.18],[-21.86,.24,.94],[-21,8.8,.69]].forEach(([w,S,_],L)=>b(w,S,_,L+3,!0)),un(t,u.geometry(),so("杜鹃·细枝",{roughness:1}),"林下·分枝");for(const w of[o,e.placements])for(const S of w){const{x:_,y:L,z:C,west:E,island:P,wear:A,height:T,edge:q}=S;if(q<.17||A>.38||T<.13||!E&&s(_,C,2)>L+.015)continue;const D=p(E?"松汀":P?"亭山":C<19?"月洞":"南园"),R=qt(_,L-.007,C),z=yn(.95*_,.95*C),N=yn(_*1.64+17,C*1.64);if(N>.66&&T>.28&&c()<.057&&(E||P||Hi(_,C,i)>1.5)){const k=c(.52,.95)*(P?.65:1);for(let O=0;O<6;O++){const K=O*2.4+S.angle;h(D[2],R,te(K,.19,1),K,k*c(.56,1.07),_t(O%2?10732664:15132095))}}else if(z>.54&&c()<.1&&T>.22)h(D[3],R,on.clone(),S.angle,c(.51,.89)*Math.min(1.53,T+.46),_t(16770212));else if((z<.28||N>.8)&&c()<.26&&T>.15){const k=N>.8?16773079:z<.21?14861311:16765142;h(D[4],R,te(S.angle,.21,1),S.angle,c(.42,1.03)*Math.min(1,T+.59),_t(k))}}for(const[w,S]of Object.entries(v))S.forEach((_,L)=>{g[L]+=_.length;const C=br(t,f[L],L===0?d:l,w+"·"+m[L],_,L<3);C&&(C.boundingBox.expandByScalar(.029),C.boundingSphere.radius+=.029)});return Object.fromEntries(m.map((w,S)=>[w,g[S]]))}const Dc=-6.35,Bs=15.26,ga=-18.65,Pc=-3.8,fb=Array.from({length:7},(t,n)=>[-3.78-.329*n,16.91-.234*n]);function db(t,n,e,o,r={}){const s=ln(891),i=qe(),a=qe(),c=qe(),u=qe(),l=qe(),d=[],f=6765358,m=8341555,g=9585965,v=3680803,p=5662325,h=4082774,x=9866875,b=12236195,M=16775405,y=(n.plainLantern??n.lantern).clone();y.name="半廊·绢灯",y.emissiveIntensity=.28;const w=_t(16047788),S=(F,V,ot,U,st=6)=>pe(i,[F,V],ot,ot,1,st,U,1.2,0);let _,L,C;function E(F,V,ot){_=qt(F,0,V),L=qt(Math.cos(ot),0,Math.sin(ot)),C=qt(-Math.sin(ot),0,Math.cos(ot))}function P(F,V,ot){return _.clone().addScaledVector(L,F).addScaledVector(C,ot).add(qt(0,V))}function A(F,V,ot){const U=V[0],st=V[1].distanceTo(U),mt=V[3].distanceTo(U),ft=F===i,at=st>mt,xt=F===u?.91:F===c?1.24:F===a?.56:1,it=ft?.48:xt,St=ft?1.63:xt,Mt=(U.x*.36+U.z*.63+U.y*.197)%1,Ft=(U.x*.455+U.z*.29+U.y*.621)%1,X=V.map((I,Q)=>{const lt=Q===1||Q===2?st:0,vt=Q>=2?mt:0;if(F===l)return F.vertex(I,ot,lt/st,vt/mt);if(F===c||F===u){const ct=V[1].clone().sub(U).cross(V[3].clone().sub(U)),Ut=Math.abs(ct.y)<Math.max(Math.abs(ct.x),Math.abs(ct.z));return F.vertex(I,ot,(Ut?I.x+I.z:I.x)/it,(Ut?I.y:I.z)/St)}return F.vertex(I,ot,Mt+(at?vt:lt)/it,Ft+(at?lt:vt)/St)});F.quad(...X)}function T(F,V,ot,U,st,mt,ft,at=!1){const xt=at?l:ft===M?c:ft===b||ft===x?u:i,it=at?w:_t(ft,s(.86,1.04)),St=Array.from({length:8},(Mt,Ft)=>P(F+(Ft&1?.5:-.5)*U,V+(Ft&2?.5:-.5)*st,ot+(Ft&4?.5:-.5)*mt));for(const Mt of[[0,2,3,1],[4,5,7,6],[1,3,7,5],[0,4,6,2],[0,1,5,4],[2,6,7,3]])A(xt,Mt.map(Ft=>St[Ft]),it)}function q(F,V,ot,U=m,st=5){S(P(...F),P(...V),ot,U,st)}function D(F,V,ot){const U=ot;q([F,U+.24,V],[F,U+.68,V],.014,v),T(F,U,V,.244,.408,.244,0,!0);for(const st of[-1,1]){T(F,U+.21*st,V,.29,.04,.29,v);for(const mt of[-1,1])T(F+mt*.119,U,V+st*.119,.018,.415,.018,f)}for(let st=-2;st<=2;st++)for(const mt of[-1,1])T(F,U+st*.078,V+.123*mt,.245,.008,.006,9723696),T(F+.123*mt,U+st*.078,V,.006,.008,.245,9723696);T(F,U-.245,V,.16,.05,.16,m),q([F,U-.263,V],[F,U-.44,V],.021,11684661)}function R(F,V,ot=.46){const U=P(F,0,V),st=_r(e.height,U.x,U.z),mt=Math.min(-.35,st-.16);d.push([U.x,mt,U.z]),T(F,(mt-.088)*.5,V,ot,-.088-mt,ot,x),T(F,-.062,V,ot+.13,.142,ot+.13,b)}function z(F,V,ot){T(F,.92,V,ot,.086,.107,f),T(F,.417,V,ot,.07,.09,m);for(let U=1;U<6;U++)T(F-ot*.5+U*ot/6,.674,V,.053,.52,.053,m);for(let U=0;U<6;U++){const st=F-ot*.5+(U+.5)*ot/6,mt=[[st,.457,V],[st+.15,.665,V],[st,.858,V],[st-.15,.665,V]];for(let ft=0;ft<4;ft++)q(mt[ft],mt[(ft+1)%4],.019,m,4)}}function N(F,V,ot,U,st=0){const mt=Math.ceil(F/.176),ft=Math.min(F*.42,1.56),at=(xt,it,St,Mt=0)=>{const Ft=Math.abs(xt)*2/F,I=(st?.25:.095)*Math.max(0,1-(1-Ft)*.5*F/ft)**2,Q=it*ot*St;return P(xt*(1-st*(1-it)),U+Mt+V*((1-it)*.63+(1-it)**2*.37)+I*(.62+.83*it*it),Q)};for(const xt of[-1,1]){for(let St=0;St<=mt;St++){const Mt=F*(St/mt-.5),Ft=Mt-F/mt,X=_t(h,s(.7,1.25)),I=[];for(let Ut=0;Ut<=5;Ut++){const At=Ut/5,zt=(Ut-1)/5;if(I.push(at(Mt,At,xt,.024)),!St||!Ut)continue;const Dt=[at(Ft,zt,xt),at(Ft,At,xt),at(Mt,At,xt),at(Mt,zt,xt)];A(a,xt>0?Dt:Dt.reverse(),X);const Tt=Dt.map(Ot=>Ot.clone().add(qt(0,-.109,0))).reverse();A(i,Tt,_t(f,.71))}if(pe(a,I,.043,.043,5,5,p,St,.01),!St)continue;const Q=at(Ft,1,xt),lt=at(Mt,1,xt);A(i,[Q,lt,lt.clone().add(qt(0,-.114,0)),Q.clone().add(qt(0,-.114,0))],_t(v));const vt=at(Mt,1,xt,.023),ct=vt.clone().addScaledVector(C,.036*xt);pe(a,[vt,ct],.054,.053,1,9,7831424),pe(a,[ct,ct.clone().addScaledVector(C,.008*xt)],.029,.024,1,6,3819084),S(at(Ft,1,xt,-.098),at(Mt,1,xt,-.098),.036,9527625),S(at(Mt,.75,xt,-.135),at(Mt,1,xt,-.135),.036,m)}for(const St of[.02,.48,.79,.956]){const Mt=Array.from({length:15},(Ft,X)=>at(F*(X/14-.5),St,xt,-.129));pe(i,Mt,.063,.063,16,6,f)}const it=Array.from({length:23},(St,Mt)=>at(F*(Mt/22-.5),0,xt,.028));xt===1&&pe(a,it,.095,.095,24,8,h);for(const St of[-1,1]){const Mt=Array.from({length:8},(X,I)=>at(F*St*.5,I/7,xt,.039));pe(a,Mt,.081,.064,8,7,p);const Ft=F*St*.5;if(st){const X=(I,Q,lt=0)=>at(Ft,Q,xt,lt).addScaledVector(C,(I-1)*ot*Q*xt).addScaledVector(qt(0,1,0),-.138*Q*Q*(1-I*I));for(let I=0;I<16;I++){const Q=I/16,lt=(I+1)/16,vt=[X(lt,0,.018)],ct=_t(h,s(.8,1.16));for(let Ut=1;Ut<=5;Ut++){const At=Ut/5,zt=(Ut-1)/5,Dt=[X(Q,zt),X(Q,At),X(lt,At),X(lt,zt)];if(Ut===1){const Tt=a.vertex(Dt[0],ct,0,0),Ot=Dt[1].distanceTo(Dt[0])/.56;a.vertex(Dt[1],ct,0,Ot),a.vertex(Dt[2],ct,Dt[1].distanceTo(Dt[2])/.56,Ot),a.tri(Tt,Tt+1,Tt+2)}else A(a,Dt,ct);vt.push(X(lt,At,.024))}pe(a,vt,.019,.04,5,5,p,1,.01),S(X(lt,1,-.037),X(Q,1,-.037),.079,v)}}else{const X=I=>P(Ft,U-.12,ot*I*xt);for(let I=0;I<5;I++){const Q=I/5,lt=(I+1)/5;A(i,[at(Ft,Q,xt),at(Ft,lt,xt),X(lt),X(Q)],_t(f,.79)),S(at(Ft,Q,xt,-.058),at(Ft,lt,xt,-.058),.069,v)}S(X(0),X(1),.078,v)}}}}function k(F,V,ot){for(let st of[-1,1])T(F+st*(V+1.24)*.25,1.567,ot,(V-1.24)*.5,2.696,.142,M),T(F+st*.64,1.64,ot,.091,1.38,.228,v);T(F,.622,ot,1.24,.806,.146,M),T(F,2.573,ot,1.24,.695,.146,M);for(let st of[-1,1])T(F,1.64+st*.625,ot,1.435,.087,.254,v);for(let st=-2;st<=2;st++){T(F+st*.225,1.64,ot,.026,1.2,.043,f);for(let mt=0;mt<3;mt++){const ft=F+st*.225,at=.998+(mt+.51)*.425;for(const xt of[-1,1])for(const it of[-1,1])q([ft+.111*xt,at,ot],[ft,at+.193*it,ot],.014,f,4)}}T(F,.423,ot,V,.32,.208,x)}function O(F,V,ot,U,st,mt){E(F,V,ot);const ft=U/st,at=Math.ceil(U/.82);for(let xt=0;xt<at;xt++){const it=U*((xt+.5)/at-.5);T(it,.074,0,U/at-.009,.228,2.34,x);for(const St of[-1,1])T(it,.158,St*1.176,U/at-.012,.05,.057,7562836)}T(0,.225,0,U,.095,2.38,b);for(let xt=0;xt<=st;xt++){const it=(xt-st*.5)*ft;for(const St of[-1,1]){const Mt=St*.955;if(R(it,Mt),T(it,.335,Mt,.328,.147,.328,x),T(it,.426,Mt,.28,.035,.28,b),T(it,.458,Mt,.236,.03,.236,x),T(it,.483,Mt,.202,.028,.202,v),T(it,2.862,Mt,.324,.086,.227,m),q([it,.37,Mt],[it,3.03,Mt],.088,g,10),T(it,2.991,Mt,.418,.181,.264,f),xt<st){q([it,2.44,Mt],[it+.49,2.895,Mt],.054,g,5),q([it+ft,2.44,Mt],[it+ft-.49,2.895,Mt],.054,g,5),mt&&St===-1&&(xt===1||xt===2||xt===5)?k(it+ft/2,ft-.055,Mt-.013):z(it+ft/2,Mt,ft-.085);for(let Ft=0;Ft<9;Ft++){const X=it+(Ft+.5)*ft/9;T(X,2.8,Mt,.036,.215,.062,m);for(const I of[-1,1])q([X,2.695,Mt],[X+I*ft/18,2.798,Mt],.012,11762754,4),q([X,2.905,Mt],[X+I*ft/18,2.798,Mt],.012,11762754,4)}for(const Ft of[-1,1]){const X=Ft===1?it:it+ft,I=(Q,lt)=>P(X+Ft*Q,lt,Mt);pe(i,[I(.048,2.31),I(.187,2.455),I(.37,2.602),I(.627,2.671)],.038,.015,8,5,6108710);for(let Q=0;Q<4;Q++){const lt=.129+.103*Q;T(X+Ft*lt,2.531+.037*Q,Mt,.043,.256-.068*Q,.08,f)}}T(it+ft*.5,2.644,Mt,ft,.019,.109,12356692),T(it+ft*.5,2.706,Mt,ft,.045,.104,3557191),T(it+ft*.5,2.678,Mt,ft,.057,.089,f)}}T(it,2.943,0,.166,.166,2.79,f),xt<st&&!(xt%2)&&(T(it+.5*ft,2.932,0,.12,.142,2.14,f),D(it+.5*ft,.72,2.203))}for(const xt of[-1,1])T(0,2.946,xt*.955,U+.3,.172,.2,f),T(0,2.899,xt*1.246,U+.26,.127,.127,v);N(U+.98,.766,1.529,3.071)}O((Dc+ga+1.23)/2,Bs,Math.PI,Dc-ga-1.23,4,!1);const K=Bs-1.23,G=Pc+2.33;O(ga,(K+G)/2,-Math.PI/2,K-G,6,!0),E(ga,Bs,0),T(0,.102,0,2.59,.318,2.59,b);for(const F of[-1,1])for(const V of[-1,1])R(F*1.075,V*1.075),q([F*1.075,.246,V*1.075],[F*1.075,3.33,V*1.075],.112,g,10),F===1&&T(0,3.215,V*1.075,2.67,.18,.21,f),V===1&&T(F*1.075,3.195,0,.212,.187,2.65,f);z(0,1.094,2.16),T(-1.087,.92,0,.1,.086,2.2,f),T(-1.087,.416,0,.1,.07,2.2,m);for(let F=-3;F<=3;F++)T(-1.087,.665,.29*F,.057,.52,.057,m);N(3.79,1.132,1.885,3.317,.77),T(0,3.239,0,.185,.16,2.37,f),D(0,0,2.58),E(ga,Pc,-Math.PI/2),T(0,.032,0,4.77,.322,5.66,x),T(0,.228,0,4.81,.101,5.72,b);for(let F=-1;F<=1;F++)for(const V of[-1,1])R(F*2.1,V*2.39,.61),q([F*2.1,.204,V*2.36],[F*2.1,3.364,V*2.36],.124,g,12),T(F*2.1,.364,V*2.36,.36,.255,.36,b);for(const F of[-1,1]){T(0,3.285,F*2.36,4.98,.28,.243,f),T(0,3.016,F*2.36,4.39,.127,.168,f),T(F*2.1,3.296,0,.212,.251,5.31,f),T(F*1.054,.962,2.35,2.04,.11,.14,f),T(F*1.054,.691,2.35,1.98,.444,.077,g),k(F*1.032,2.064,-2.36),D(F*1.09,2.421,2.401);for(let V=0;V<7;V++)T(F*(.126+V*.294),3.155,2.36,.048,.29,.058,m)}const B=2.086,Y=1.86,W=.762,j=.925;for(const F of[-1,1]){T(B,1.719,F*(2.34+j)*.5,.148,2.94,2.34-j,M);const V=F>0?3.189:Y-j,ot=F>0?Y+j:.249;T(B,(V+ot)*.5,0,.148,V-ot,2*j,M)}T(B,.53,0,.219,.52,4.68,x);const J=(F,V=0,ot=W)=>P(B+V,Y+ot*Math.sin(F),ot*Math.cos(F));for(let F=0;F<48;F++){const V=F*Te/48,ot=(F+1)*Te/48,U=st=>j/Math.max(Math.abs(Math.sin(st)),Math.abs(Math.cos(st)));for(const st of[-.074,.074])A(c,[J(V,st),J(ot,st),J(ot,st,U(ot)),J(V,st,U(V))],_t(M)),S(J(V,st),J(ot,st),.048,v,6);A(i,[J(V,.074),J(ot,.074),J(ot,-.074),J(V,-.074)],_t(v));for(const st of[.219,.638])S(J(V,0,st),J(ot,0,st),.019,f,5)}for(let F=0;F<8;F++){const V=F*Te/8;S(J(V,0,.64),J(V),.025,f);for(const ot of[-1,1]){const U=J(V+ot*.3927,0,.47);S(J(V,0,.22),U,.016,f),S(U,J(V,0,.64),.016,f)}}for(const F of[-1,1]){const V=F*1.05;T(V,.729,2.125,1.924,.072,.49,m),T(V,1.187,2.495,1.98,.072,.091,f);for(let ot=0;ot<8;ot++){const U=V+(ot-3.5)*.228;pe(i,[P(U,.759,2.31),P(U,.83,2.437),P(U,1.063,2.413),P(U,1.172,2.493)],.033,.027,5,5,m)}for(const ot of[-1,1])T(V+ot*.72,.49,1.956,.071,.42,.084,f)}for(const F of[-1,1])T(-2.08,1.736,F*1.734,.15,2.898,1.232,M);E(ga,Pc,0),N(6.964,1.53,2.973,3.445,.585),E(Dc,Bs,0);for(let F=0;F<3;F++)T(.2+.345*F,.021-F*.046,0,.347,.305-.09*F,2.29,b);const $=[[i,"疏影廊·髹木","wood",1.33,.74,.46],[a,"疏影廊·黛瓦","tile",1.5,.78,.58],[c,"疏影廊·白灰","plaster",1.04,.98,.46],[u,"疏影廊·石作","stone",1.29,1,.52]];for(const[F,V,ot,U,st,mt]of $){const ft=F.geometry(!0),at=so(V,{side:ye,...r[ot],roughness:st,normalScale:new Yt(mt,mt)}),{position:xt,color:it}=ft.attributes;for(let St=0;St<xt.count;St++){const Mt=xt.getY(St),Ft=xt.getX(St),X=xt.getZ(St),I=.047*Math.sin(Ft*3.18+X*4.1)+.021*Math.sin(Ft*16.77-X*13.22),Q=1-Xt.smoothstep(Mt+I,F===u?-.11:.31,F===u?.18:.79),lt=F===c?Xt.smoothstep(Mt+I,2.23,3.22):0,vt=U*(1-.18*lt-.19*Q),ct=F===u?.07*Q:0;it.setXYZ(St,Math.min(1,it.getX(St)*vt*(1-ct)),Math.min(1,it.getY(St)*vt),Math.min(1,it.getZ(St)*vt*(1+ct*.34)))}F===c&&Nl(at,!1,!0),un(t,ft,at,V)}return un(t,l.geometry(!0),y,"疏影廊·纱灯",!1),{bays:10,piers:d,windows:6,lamps:8,surfaces:$.map(([,,F])=>F)}}function hb(){const t=ln(1636),n=qe();for(let e=0;e<3;e++){const o=e*2.4,r=te(o,t(.163,.273),t(.087,.165)),s=te(o+1.57,1),i=n.vertex(qt(),_t(4798762));n.vertex(s.clone().multiplyScalar(.012),_t(7558456)),n.vertex(r,_t(8938298)),n.tri(i,i+1,i+2);for(let a=0;a<21;a++){const c=a*2.39996+e*.8,u=a/21,l=r.clone().multiplyScalar(.16+.84*u),d=te(c,t(.061,.196)*(1.19-.52*u),t(.019,.137)).addScaledVector(r,.35),f=qt().crossVectors(d,r).normalize().multiplyScalar(t(.008,.021)),m=n.vertex(l,_t(1980457,.76+u*.47));n.vertex(l.clone().addScaledVector(d,.32).add(f),_t(4349748)),n.vertex(l.add(d),_t(a%4===0?10330964:7310672,t(.67,1.13))),n.tri(m,m+1,m+2)}}return n.geometry()}function pb(){const t=qe(),n=ln(486),e=pe(t,[qt(),qt(.05,.146,.012),qt(.18,.293,.031)],.006,.0018,2,3,7959875);for(let o=0;o<7;o++){const r=(o%2?-.85:.85)+n(-.48,.48),s=e(.073+o*.15),i=te(r,n(.176,.38),n(-.18,.018)),a=te(r+1.57,1,n(-.42,.43)),c=n(.012,.026),u=n(.04,.089),l=t.vertex(s,_t(3427113));for(let f=1;f<=2;f++){const m=f/3,g=s.clone().addScaledVector(i,m).addScaledVector(on,4*m*(1-m)*u),v=c*(1.32-.62*m),p=t.vertex(g.clone().addScaledVector(a,-v),_t(7439175,.52+.61*m));t.vertex(g.clone().addScaledVector(on,.24*v),_t(11385716,.6+.44*m)),t.vertex(g.addScaledVector(a,v),_t(6785361,.56+.57*m)),f===1?(t.tri(l,p,p+1),t.tri(l,p+1,p+2)):(t.quad(p-3,p-2,p+1,p),t.quad(p-2,p-1,p+2,p+1))}const d=t.vertex(s.add(i),_t(11121514));t.tri(d-3,d-2,d),t.tri(d-2,d-1,d)}return t.geometry()}function mb(t,n,e,o,r,s,i,a,c,u=.064,l=.28){const f=[[-l,.74],[-.006,1],[.22*i,.982],[.59*i,.845],[.845*i,.61],[.968*i,.25]],m=c(0,6.28);let g;for(const[h,[x,b]]of f.entries())for(let M=0;M<21;M++){const y=Te*M/21,w=b*(1+u*(Math.sin(3*y+m)+.41*Math.cos(7*y+m)+c(-.34,.34))),S=qt(n+r*Math.cos(y)*w,e+x+i*u*c(-.63,.42),o+s*Math.sin(y)*w),_=t.vertex(S,_t(a,(.48+.121*h)*c(.76,1.08)),S.x*.58,S.z*.58);if(!h&&!M&&(g=_),h){const L=g+21*(h-1)+M,C=g+21*(h-1)+(M+1)%21;t.quad(L,L+21,C+21,C)}}const v=t.vertex(qt(n,e+i,o),_t(a),n*.58,o*.58),p=t.vertex(qt(n,e-l,o),_t(a,.27));for(let h=0;h<21;h++){const x=g+h,b=g+(h+1)%21;t.tri(p,x,b),t.tri(v,b+105,x+105)}}function vb(t,{mats:n,surfaces:e,groundAt:o,pondGrid:r,grassMaterial:s,understory:i,placements:a=[],shelter:c,pathPoints:u,windTime:l}){const d=db(t,n,r,o,e),f=ln(3119),m=qe(),g=qe(),v=qe(),p=[],h=[],x=[10531971,10600078,9023380,7903095,9022848],b=[],M=[];function y(A,T,q,D,R){const z=qt(A,T,q),N=(O,K,G)=>te(R+O,K*D,G*D),k=pe(m,[[0,0,-.044],[.1,.06,.161],[-.18,.055,.301],[.09,.17,.465],[.43,.195,.572],[.14,.089,.743],[-.39,.16,.851],[.34,.223,.95]].map(O=>z.clone().add(N(...O))),.043*D,.006*D,41,17,10784120,A+q,.212);b.push([A,T,q]);for(let O=0;O<8;O++){const K=2.4*O,G=Math.sin(3*K+A),B=pe(m,[k(.13+.016*G),z.clone().add(N(K,.037,.048+.009*G)),z.clone().add(N(K+.13*G,.071,.012)),z.clone().add(N(K-.12,.093,-.007)),z.clone().add(N(K,.139,-.079))],D*.018,D*.002,10,8,10652785,K,.17);pe(m,[B(.46),z.clone().add(N(K+.31,.08,.007)),z.clone().add(N(K+.42,.117,-.049))],D*.008,D*.001,5,5,9336150,G,.2)}for(let O=0;O<11;O++){const K=(O+.42)/11,G=k(.39+.61*K),B=O*2.398+f(-.28,.27),Y=(.52-.272*K)*f(.64,1.2),W=G.clone().add(N(B,Y,.023+.073*K)),j=pe(m,[G,G.clone().add(N(B-.22,Y*.38,-.026)),G.clone().add(N(B+.03,Y*.67,.037)),W],.017*D*(1.2-.5*K),D*.003,11,6,11506817,O,.109);pe(m,[k(.39+.61*K-.014),G,j(.115),j(.24)],.022*D*(1.19-.5*K),.012*D*(1.23-.5*K),5,7,11242088,O,.23);for(let J=0;J<6;J++){const $=j(.317+.134*J),F=B+(J%2?1:-1)*f(.63,1.58),V=f(.096,.175),ot=$.clone().add(N(F,V,.073)),U=pe(m,[$,$.clone().add(N(F,V*.69,.006)),ot],.0063*D,.0018*D,5,4,6770756,O+J);for(let st=0;st<6;st++){const mt=f(-2,2)+F,ft=f(.13,.257)*D*(1-.17*K),at=U(.18+st*.151+f(.006,.041));p.push({pos:at,dir:te(mt,.17,1).normalize(),rot:mt,scale:qt(ft,ft*.72,ft*.84),tone:_t(x[Math.floor(f(0,5))],f(.53,.95)+K*.13)})}}}}function w(A,T,q,D,R){for(let z=0;z<D;z++){const N=2.39996*z,k=R*Math.sqrt(z/D),O=q*f(.55,1.077),K=A+Math.cos(N)*k,G=T+Math.sin(N)*k,B=o(G,K);if(!Number.isFinite(B))continue;const Y=qt(K,B-.1,G),W=f(.083,.219),j=F=>Y.clone().add(te(N+.15,W*O*F**1.78,O*F)),J=.0077*O,$=pe(v,[j(0),j(.4),j(.7),j(1)],J,.0048,14,6,8491356,z,.048);M.push(Y.toArray());for(let F=2;F<=14;F++){const V=F/14;if(F<10&&pe(v,[$(V-.002),$(V+.004)],J*(1.27-.9*V),J*(1.26-.9*V),1,6,12957042),F<6)continue;const ot=N+2.4*F,U=$(V).add(te(ot,f(.44,.82)*q/5,f(-.04,.4))),st=pe(v,[$(V),$(V).add(te(ot,.34,.25)),U],.012,.003,3,3,9345358);for(let mt=0;mt<4;mt++){const ft=f(.57,1.24),at=te(ot+f(-1.8,1.8),f(.55,1.1),f(.13,.68)).normalize();h.push({pos:st(.25+mt*.25),rot:ot,dir:at,scale:qt(ft,ft,ft),tone:_t(x[z%5],f(.55,1.26))})}}}}const S=ZM(t,n,y);i&&(S.metrics.litter=bh(i,S.placements,(A,T)=>S.height(T,A),!0)),Th(t,S.placements,s??Eh().material,!0);for(const[A,T,q,D]of[[-6.17,23.09,5.58,-.4],[11.24,18.91,5.77,.75],[1.91,30.25,4.27,-.75]])y(A,o(T,A),T,q,D);for(const A of[[-2.35,18.46,4.66,12,.92],[-3.6,19.6,5.92,14,.85],[-4.75,20,4.3,10,.68],[9.44,16.29,4.45,14,.67],[10.65,17.44,5.18,10,.732],[12.44,21.28,5.19,19,.94],[12.32,23.17,4.46,11,.793],[2.59,27.98,3.88,12,.58]])w(...A);for(const[A,[T,q]]of fb.entries())mb(g,T,o(q,T)-.045,q,.322,.29,.086+f(0,.015),13024672,f,.095);const _=[[-5.48,19.53,1.07],[-4.39,21.4,.94],[-6.63,21.12,1.31],[-6.01,24.55,1.4],[-4.37,25.13,1.21],[-2.2,18.46,.86],[1.36,18.99,.68],[2.51,17.82,.53],[9.87,16.12,.78],[11.39,17.98,.95],[11.53,20.44,1.41],[10.15,22.35,1.07],[9.51,20.79,.87],[9.2,15.97,.55],[-3.54,13.98,.79],[1.95,28.59,1.42],[-2.4,24.75,.98]],L=kl("西园·松针与箬叶",l),C=i&&ub(i,{sites:_,bank:S,placements:a,groundAt:o,shelter:c,pathPoints:u,windTime:l}),E=n.bark.clone();E.color.setHex(13354422),E.vertexColors=!0,E.name="西园·松皮",E.map&&(E.onBeforeCompile=A=>{A.fragmentShader=A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 p=vMapUv;
      vec3 grain=texture2D(map,p*vec2(2.23,1.46)+vec2(.311,.813)).rgb;
      float ridges=texture2D(map,p*vec2(4.7,1.18)+.058*grain.rb).g;
      vec3 barkP=(vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition;
      vec2 grainUV=vec2(dot(barkP.xz,vec2(.73,.91)),barkP.y);
      float flake=texture2D(map,grainUV*vec2(2.23,.91)+.2*grain.gb).r;
      float fissure=smoothstep(.24,.63,ridges*.61+flake*.39);
      float rootMoss=(1.-smoothstep(.2,1.28,barkP.y+flake*.31))*smoothstep(.42,.61,grain.g);
      float lichens=smoothstep(.62,.84,grain.g)*smoothstep(.35,.63,ridges);
      diffuseColor.rgb*=(.45+.99*grain.r)*(.46+.91*fissure);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.127,.14,.093),max(rootMoss*.57,lichens*.48));`)});const P=n.stoneDark.clone();return P.name="西园·青石汀步",P.color.set(15988716),P.vertexColors=!0,un(t,g.geometry(!0),P,"西廊·引步石"),un(t,m.geometry(!0),E,"西廊·松干"),un(t,v.geometry(),L,"竹庭·修篁"),br(t,hb(),L,"疏影廊·云松",p),br(t,pb(),L,"竹庭·林叶",h),{walk:d,shore:S.metrics,understory:C,pineRoots:b,culms:M.length,fans:p.length,shoots:h.length}}const Fl=Object.freeze({x:5.75,z:-.57,h:.56});function gb({mesh:t,box:n,garden:e,mats:o}){const{x:r,z:s,h:i}=Fl,a=Math.PI,c=new Ge;c.name="石畔·六角小灯",c.position.set(r,0,s),c.rotation.y=1.26,e.add(c);const u=(g,v=o.stoneDark,p=6)=>{const h=t(ho(g,p),v,null,c);return h.rotation.y=a/6,h};u([[0,-.245],[.259,-.245],[.248,.137],[.238,.157],[.203,.161],[.185,.19],[.178,.228],[.165,.24],[.166,.312],[.192,.335],[.197,.356],[0,.356]]),u([[0,.353],[.231,.353],[.237,.375],[.231,.394],[.19,.398],[0,.398]],o.stone),u([[0,.397],[.17,.397],[.17,.717],[0,.717]],o.lantern);const l=(g,v,p,h,x,b,M)=>{const y=n(p,x,b,v*Math.sin(g),h,v*Math.cos(g),M,c);return y.rotation.y=g,y};for(let g=0;g<6;g++){const v=g*a/3;l(v+a/6,.17,.023,.553,.324,.023,o.darkWood);for(const p of[-1,1])l(v,.15,.17,.556+.121*p,.01,.009,o.darkWood);for(const p of[-1,1])for(const h of[-1,1]){const x=l(v,.151,.007,.556+p*.051,.119,.007,o.darkWood);x.position.x+=.029*h*Math.cos(v),x.position.z-=.029*h*Math.sin(v),x.rotateZ(p*h*.514)}}u([[0,.699],[.202,.699],[.212,.724],[.214,.738],[0,.738]],o.darkWood);const d=u([[0,.73],[.213,.73],[.303,.741],[.304,.762],[.264,.768],[.185,.784],[.114,.815],[.048,.853],[0,.857]]),f=d.geometry.attributes.position;for(let g=0;g<f.count;g++)f.setY(g,f.getY(g)+.026*(Math.hypot(f.getX(g),f.getZ(g))/.304)**4);d.geometry.computeVertexNormals();const m=d.geometry.attributes.normal;for(let g=0;g<m.count;g++)f.getX(g)===0&&f.getZ(g)===0&&m.setXYZ(g,0,f.getY(g)>.8?1:-1,0);return u([[0,.851],[.061,.851],[.062,.867],[.033,.873],[.038,.9],[.028,.923],[0,.952]],o.stoneDark,10),new pt(r,i,s)}const En=(t=0,n=0,e=0)=>new pt(t,n,e),bi=Math.PI*2,Tn=(t,n,e)=>En(n*Math.cos(t),e,n*Math.sin(t));function Ph(t){const n=new ae;for(const[e,o]of[["position",3],["normal",3],["uv",2],["color",3]])t[e]&&n.setAttribute(e,new It(t[e],o));return n.setIndex(t.index),t.normal||n.computeVertexNormals(),n}function Xf(t,n){const e=[],o=[],r=[],s=[],i=(f,m,g=1)=>{const v=new Vt(m).multiplyScalar(g);return v.multiplyScalar(1/Math.max(1,v.r,v.g,v.b)),e.push(f.x,f.y,f.z),o.push(v.r,v.g,v.b),e.length/3-1};function a(f,m){for(let g=0;g<f.length;g++){const v=m*(1-.74*g/(f.length-1));for(let p=0;p<3;p++){const h=bi*p/3,x=i(f[g].clone().add(Tn(h,v,0)),"#736641",.74+.21*p);if(g===0)continue;const b=x+(p===2?-2:1);r.push(x-3,b-3,x,b-3,b,x)}}}function c(f,m,g,v,p,h,x=0){const b=f.clone().addScaledVector(m,.48),M=m.clone().normalize(),y=En(-Math.sin(g),x,Math.cos(g));y.addScaledVector(M,-y.dot(M)).normalize();const w=y.clone().cross(M).normalize();w.y<0&&w.negate();const S=i(f,p,h*.65);i(b.clone().addScaledVector(y,-v),p,.9*h),i(b.clone().addScaledVector(w,v*.31),p,1.15*h),i(b.clone().addScaledVector(y,v),p,.96*h),i(f.clone().add(m),p,h*1.15),s.push({start:r.length,a:S,lift:v*.31}),r.push(S,S+1,S+2,S,S+2,S+3,S+1,S+4,S+2,S+2,S+4,S+3)}const u=t==="willow",l=[];if(u){for(let f=0;f<=9;f++){const m=f/9;l.push(En(.095*Math.sin(m*2.2)+.08*m,-m,.039*Math.sin(4*m+n)*m))}a(l,.0034);for(let f=1;f<=30;f++){const m=f*.3,g=Math.min(8,Math.floor(m)),v=l[g].clone().lerp(l[g+1],m-g),p=f*2.39996+n*1.33,h=(.061+.047*Rt(f,76))*(1-.37*f/30),x=Tn(p,h,-.053-.055*Rt(f,11));c(v,x,p,.01+.006*Rt(f,12),["#7d993e","#9eae51","#678336","#b0bb67"][(f+n)%4],.78+.25*Rt(f,85),.63*(Rt(f,23)-.5))}for(const f of[-1,1]){const m=f===1?1:4,g=l[m],v=1.45*f+.61*n,p=[g,...[.33,.68,1].map(h=>g.clone().add(Tn(v+.31*h,.18*Math.sin(h*2.6),-.43*h)))];a(p,.0019);for(let h=0;h<8;h++){const x=.28+h*.38,b=Math.floor(x),M=p[b].clone().lerp(p[b+1],x-b),y=v+2.4*h,w=.09+.036*Rt(h,457+f);c(M,Tn(y,w,-.044-.043*Rt(h,776)),y,.013+.003*Rt(h,810),h%2?"#90ab4e":"#7f9e44",.81+.19*Rt(h,722),.12)}}}else{const f=[En(),En(.029,.41,.07),En(.19,.74,.09),En(.41,.98,.11)];a(f,.014);for(let m=0;m<3;m++){const g=n*1.2+m*2.39996,v=f[1+m%2],p=v.clone().add(Tn(g,.25,.12)),h=v.clone().add(Tn(g,.38,.31));a([v,p,h],.009);for(let x=0;x<6;x++){const b=x/5,M=x*2.39996+g,y=b>.5?p.clone().lerp(h,2*b-1):v.clone().lerp(p,2*b);c(y,Tn(M,.13+.069*Rt(x,m+643),.1*b-.021),M,.041+.02*Rt(x,130),["#526938","#75843e","#879946","#435c31"][(m+x)%4],.66+.29*b,.41*Math.sin(M))}}for(let m=0;m<6;m++){const g=m*2.39996,v=m/5;c(f[2].clone().lerp(f[3],v),Tn(g,.166,.066),g,.057,m%2?"#98a451":"#698343",.84)}if(n===1){const m=f[3];for(let v=0;v<5;v++){const p=v*bi/5;c(m,Tn(p,.062,.052+.012*Math.sin(p)),p,.032,v%2?"#f4e2c6":"#f8eee0",1)}const g=i(m.clone().add(En(0,.045,0)),"#f3c64a");for(let v=0;v<5;v++)i(m.clone().add(Tn(v*bi/5,.027,.025)),"#e8a249");for(let v=0;v<5;v++)r.push(g,g+1+v,g+1+(v+1)%5)}}const d=Ph({position:e,color:o,index:r});return M3(d,s),d}function xb({garden:t,mats:n,groundAt:e,shelter:o,breeze:r=[]}){const s=e(ko.z,ko.x),i=new Ge;i.name="西汀·垂柳",i.userData.batchRegion=!0,i.position.set(ko.x,s,ko.z),t.add(i);const a=new Me({name:"庭院·透光叶簇",side:ye,vertexColors:!0,roughness:.74});a.onBeforeCompile=x=>{x.fragmentShader=x.fragmentShader.replace("#include <aomap_fragment>",`#include <aomap_fragment>
      #if NUM_DIR_LIGHTS > 0
        float transmit = max(0., -dot(normal,directionalLights[0].direction));
        reflectedLight.indirectDiffuse+=diffuseColor.rgb*directionalLights[0].color*vec3(.087,.107,.046)*transmit;
      #endif`)},a.customProgramCacheKey=()=>"court-thin-leaves-v47";let c=0;function u(x,b,M,y){const w=ja(x.map(C=>C.toArray())),S=yu(Wa(w,{r0:b,r1:M,parent:c?0:-1,segments:y})),_=Ph(S),L=new me(_,n.bark);return L.name="柳木·连续收分枝",L.userData.surfaceSeed=831030+c++,L.castShadow=L.receiveShadow=!0,i.add(L),C=>En(...w.at(C))}const l=u([En(0,-.24,0),En(-.055,.39,-.05),En(-.36,1.16,-.115),En(-.39,1.87,.08),En(-.56,2.45,.03),En(-.89,3.18,-.06),En(-.9,4.36,.34)],.236,.026,23);for(let x=0;x<6;x++){const b=x*bi/6+.34;u([l(.117),Tn(b,.202,.146),Tn(b,.438,.027),Tn(b,.76,-.14)],.108,.024,6)}const d=[[],[]],f=[[],[]],m=new Ha;function g(x,b,M,y,w,S,_,L){m.position.copy(b),m.rotation.set(0,-M,y,"YXZ"),m.scale.set(w,S,_),m.updateMatrix(),x.push({matrix:m.matrix.clone(),color:new Vt(L)})}let v=1/0;for(let x=0;x<9;x++){const b=x*2.399963+.64,M=l(.39+x*.069),y=1.52+.72*Rt(x,246)-.057*x,w=.96+Rt(x,241)*.85,S=(L,C,E=0)=>M.clone().add(Tn(b+E,L,C)),_=u([M,S(y*.26,w*.65,-.13),S(y*.65,w*.92,.04),S(y,.92*w),S(y*1.21,w*.76,.11)],.092-.005*x,.009,13);for(let L=0;L<4;L++){const C=x*4+L,E=_(.36+L*.202),P=b+(L%2?1:-1)*(.57+Rt(x,314+L)),A=.58+.42*Rt(C,18),T=u([E,E.clone().add(Tn(P,.31,.31)),E.clone().add(Tn(P,A*.77,.36)),E.clone().add(Tn(P+.12,A,.157))],.033,.0045,7);for(let q=0;q<6;q++){const D=C*6+q,R=T(.15+.165*q),z=ko.x+R.x,N=ko.z+R.z;let k=e(N,z)??-.15;for(let G=0;G<12;G++){const B=G*Math.PI/6;k=Math.max(k,e(N+.55*Math.sin(B),z+.55*Math.cos(B))??-.15)}const O=Math.min(.73+.84*Rt(D,55)+q*.128,R.y-.61,(R.y+s-k-.275)/1.116),K=.86+.35*Rt(D,43);g(d[D%2],R,P+Math.sin(D*3.58)*1.47,.127*(Rt(D,15)-.31),K,O,K,[12833412,15461809,14084270,16447182][(x+L+q)%4]),v=Math.min(v,R.y-O)}}}function p(x,b,M,y){const w=new ao(b,a,M.length);if(w.name=x,w.receiveShadow=w.castShadow=!0,M.forEach(({matrix:S,color:_},L)=>{w.setMatrixAt(L,S),w.setColorAt(L,_)}),y.add(w),y===i){const S=w.instanceMatrix.array.slice(),_=w.instanceMatrix.array;w.instanceMatrix.setUsage(jo),w.userData.renderMotionMargin={x:.15,y:.04,z:.09},w.userData.deformingGeometry=!0,r.push(L=>{for(let C=0;C<S.length;C+=16){const E=S[C+12]*.73+S[C+14]*.66,P=.031*Math.sin(L*1.15+E)+.014*Math.sin(L*.83-E*.6),A=Math.cos(P),T=Math.sin(P);for(let q=C;q<C+12;q+=4)_[q]=A*S[q]-T*S[q+1],_[q+1]=T*S[q]+A*S[q+1]}w.instanceMatrix.needsUpdate=!0})}}let h=0;for(const[x,[b,M,y,w]]of gh.entries()){const S=e(M,b);if(!(o(b,M)>S)){h++;for(let _=0;_<11;_++){const L=11*x+_,C=_*2.39996+x*.972,E=Math.sqrt(_/11),P=.84+.34*Rt(L,315),A=b+y*E*.17*Math.cos(C),T=M+y*E*.17*Math.sin(C),q=En(A,e(T,A)-.013,T),D=y*P*.87,R=(_+x*3)%5===0&&x%3!==0;g(f[+R],q,C,-.695*E,D,w*(1-.2*E)*P,D,[14148785,14934215,13227191,16248026][(x+_)%4])}}}for(const x of[0,1]){p("垂柳·下垂小枝"+x,Xf("willow",x),d[x],i);const b=Xf("shrub",x);for(const M of[!1,!0]){const y=f[x].filter(w=>w.matrix.elements[14]>24===M);y.length&&p(x?"石畔·白花枝":"石畔·常绿灌木",b,y,t)}}return{willowLimbs:c,tresses:d.flat().length,leaves:d.flat().length*46,lowest:v,shrubs:h,shrubSprays:f.flat().length,flowers:f[1].length}}function Vf(t,n){const e=(s,i,a,c,u)=>{const l=Math.max(0,1-((t-s)/a)**2-((n-i)/c)**2);return u*l*l*(3-2*l)},o=e(-5.6,24.2,4.98,5.47,.68)+e(-5.95,20.1,3.52,3.17,.294)+e(-4.21,28.12,3.93,3.05,.356)+e(1.05,29.65,4.83,3.56,.179)+e(10.81,23,3.04,4.82,.5)+e(11.5,20.7,2.34,2.21,.162)+e(3.41,25.24,2.49,1.88,.065),r=Xt.smoothstep(Math.hypot((t+.17)*.54,n-23.31),.92,1.52)*Xt.smoothstep(Math.hypot(t-ko.x,n-ko.z),.62,1.27);return o*r*(1+.063*Math.sin(3.67*t+2*n)+.057*Math.cos(3*n-t*1.33))}function Mb(t,n=-.89,e=26){if(t.index)throw Error("Expected an extruded court with an unindexed cap");const{position:o}=t.attributes;t.computeBoundingBox();const r=t.boundingBox.max.y,s=new Map,i=[];for(let b=0;b<o.count;b+=3)if([0,1,2].every(M=>o.getY(b+M)>r-1e-5))for(let M=b;M<b+3;M++){const y=o.getX(M),w=o.getZ(M);s.set(y.toFixed(5)+"/"+w.toFixed(5),{x:y,z:w,a:Math.atan2(w-23,y-2)})}else i.push(b,b+1,b+2);const a=[...s.values()].sort((b,M)=>b.a-M.a),c=[2,r+Vf(2,23),23],u=[],l=a.length;if(l<120)throw Error("Incomplete shoreline");for(let b=1;b<=e;b++){for(const M of a){const y=2+(M.x-2)*b/e,w=23+(M.z-23)*b/e,S=1-Xt.smoothstep(b/e,.82,1);c.push(y,r+S*Vf(y,w),w)}for(let M=0;M<l;M++){const y=1+(b-1)*l+M,w=1+(b-1)*l+(M+1)%l;b===1?u.push(0,w,y):u.push(y-l,w,y,y-l,w-l,w)}}const d=new ae;d.setAttribute("position",new It(c,3)),d.setIndex(u),d.computeVertexNormals();const f={position:[],normal:[],uv:[],color:[]};for(const b of i)for(const M of Object.keys(f)){const y=t.attributes[M],w=y.itemSize;for(let S=0;S<w;S++)f[M].push(y.array[b*w+S])}const m=new Map,g=(b,M)=>64*M+b,v=d.attributes.position.array;let p=0;for(let b=0;b<u.length;b+=3){const M=u[b]*3,y=u[b+1]*3,w=u[b+2]*3,S=v[M],_=v[M+2],L=v[y],C=v[y+2],E=v[w],P=v[w+2],A=(L-S)*(P-_)-(E-S)*(C-_);if(A>=-1e-10)throw Error("Overlapping or inverted lawn cells");const T=[S,_,v[M+1]+n,(P-_)/A,(S-E)/A,(_-C)/A,(L-S)/A,v[y+1]-v[M+1],v[w+1]-v[M+1]];for(let q=Math.floor(Math.min(_,C,P));q<=Math.max(_,C,P);q++)for(let D=Math.floor(Math.min(S,L,E));D<=Math.max(S,L,E);D++){const R=g(D,q);m.has(R)||m.set(R,[]),m.get(R).push(T)}for(const q of[M,y,w]){const D=v[q],R=v[q+2];p=Math.max(p,v[q+1]-r),f.position.push(D,v[q+1],R);const z=d.attributes.normal.array;f.normal.push(z[q],z[q+1],z[q+2]),f.uv.push(D/64+.5,-R/64+.75),f.color.push(1,1,1)}}const h=new ae;for(const[b,M]of Object.entries(f))h.setAttribute(b,new It(M,b==="uv"?2:3));function x(b,M){const y=m.get(g(Math.floor(b),Math.floor(M)));if(y)for(const w of y){const S=b-w[0],_=M-w[1],L=w[3]*S+w[4]*_,C=w[5]*S+w[6]*_;if(L>=-1e-6&&C>=-1e-6&&L+C<=1.000001)return w[2]+L*w[7]+C*w[8]}}return d.dispose(),{geometry:h,height:x,metrics:{peak:p,cells:u.length/3,vertices:c.length/3,rim:l}}}const Ws=(...t)=>new pt(...t);function bb({mesh:t,tube:n,group:e,brass:o,bamboo:r}){const s=[[0,-.027],[.084,-.027],[.089,-.023],[.089,-.018],[.081,-.014],[.08,.003],[.084,.006],[.084,.011],[.078,.015],[.062,.016],[.046,.024],[.035,.037],[.024,.041],[0,.041]];for(const c of[-1,1]){const u=ho(s,20);c===-1&&u.rotateX(Math.PI);const l=c===1?-.25:-.81;t(u,o,Ws(0,l,0),e).name="悬灯·卷沿铜座";const d=new Vo(.077,.0031,5,22).rotateX(Math.PI*.5);t(d,r,Ws(0,l+c*.018,0),e).name="悬灯·竹编收边"}const i=ho([[0,-.885],[.011,-.885],[.015,-.881],[.013,-.876],[.008,-.874],[.007,-.851],[.01,-.849],[.01,-.846],[0,-.846]],16);t(i,o,null,e).name="悬灯·坠扣";const a=ho([[0,-.914],[.012,-.914],[.019,-.908],[.02,-.899],[.016,-.89],[.007,-.884],[0,-.884]],16);t(a,r,null,e).name="悬灯·穗头",t(new Vo(.015,.0035,5,16).rotateX(Math.PI/2),o,Ws(0,-.911,0),e);for(let c=0;c<18;c++){const u=c*Math.PI/9,l=.017+.008*Rt(c,5),d=.142+.022*Rt(c,8),f=p=>Ws(Math.cos(u)*l*(.51+.57*p)+.004*p*p,-.906-d*p,Math.sin(u)*l*(.54+.54*p)+.011*p*p),m=n([f(0),f(.46),f(1)],.0036,r,e,4,4);m.name="悬灯·散丝垂穗";const g=m.geometry.attributes.position,v=[];for(let p=0;p<g.count;p++){const h=Xt.clamp((-.906-g.getY(p))/d,0,1);v.push(.59+.4*h,.1+.13*h,.12+.09*h)}m.geometry.setAttribute("color",new It(v,3))}}function yb(t){t.vertexShader=`varying vec2 vFabricUV;
`+t.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vFabricUV=uv;`),t.fragmentShader&&(t.fragmentShader=`varying vec2 vFabricUV;
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 edgeDist=min(vFabricUV,1.-vFabricUV)*vec2(.76,2.59);
      float edging=min(edgeDist.x,edgeDist.y*.54);
      float px=max(.0004,fwidth(edging)*.56);
      float hem=1.-smoothstep(.012-px,.012+px,edging);
      float stitch=1.-smoothstep(.00072,.00072+px,abs(edging-.009));
      float weight=1.-smoothstep(.0,.31,abs(vFabricUV.y-.388));
      float thin=abs(dot(normalize(vNormal),normalize(vViewPosition)));
      float pleat=.5+.5*sin(23.7*vFabricUV.x+.42*sin(vFabricUV.y*7.2));
      float fabricThickness=.74+.64*weight+.62*(1.-thin)+.14*pleat+.67*hem;
      diffuseColor.a=clamp(1.-exp(-diffuseColor.a*fabricThickness*1.3),.19,.93);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.91,.78,.56),.47*hem+.45*stitch);`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
      #if NUM_DIR_LIGHTS > 0
        float opposite=max(0.,-dot(normal,directionalLights[0].direction));
        reflectedLight.indirectDiffuse+=diffuseColor.rgb*directionalLights[0].color*
          opposite*(.049-.028*hem)*(1.-.4*weight);
      #endif`))}function Hl(t,n,e,o){const r=t[n],s=t[e],i=s.clone().sub(r);let a=.52**2,c=-1;for(let u=n+1;u<e;u++){const l=t[u].clone().sub(r),d=Xt.clamp(l.dot(i)/(i.lengthSq()||1),0,1),f=l.addScaledVector(i,-d).lengthSq();f>a&&(a=f,c=u)}if(c<0){o.push(r);return}Hl(t,n,c,o),Hl(t,c,e,o)}function wb(t){const{width:n,height:e}=t.image,o=document.createElement("canvas");o.width=n,o.height=e;const r=o.getContext("2d");r.drawImage(t.image,0,0);const s=r.getImageData(0,0,n,e).data,i=new Map,a=new Map;function c(d,f){a.has(d)||a.set(d,[]),a.get(d).push(f)}for(let d=0;d<e-1;d++)for(let f=0;f<n-1;f++){let b=function(M,y,w,S,_,L,C){if(L<128==C<128)return;const E=(127.5-L)/(C-L);i.has(M)||i.set(M,new Yt(y+E*S+.5,w+E*_+.5)),x.push(M)};if(f<n*.11||f>n*.89||d<e*.11||d>e*.89)continue;const m=d*n+f,g=s[4*m],v=s[4*m+4],p=s[4*(m+n+1)],h=s[4*(m+n)];if(Math.max(g,v,p,h)<128||Math.min(g,v,p,h)>=128)continue;const x=[];b(m*2,f,d,1,0,g,v),b(m*2+3,f+1,d,0,1,v,p),b((m+n)*2,f,d+1,1,0,h,p),b(m*2+1,f,d,0,1,g,h),x.length===4&&g<128!=g+v+p+h<510&&x.unshift(x.pop());for(let M=0;M<x.length;M+=2)c(x[M],x[M+1]),c(x[M+1],x[M])}const u=[],l=new Set;for(const d of a.keys()){if(l.has(d))continue;let f=d,m;const g=[];for(;f!=null&&!l.has(f);){g.push(i.get(f)),l.add(f);const p=a.get(f).find(h=>h!==m);m=f,f=p}if(f!==d||g.length<6)continue;g.push(g[0]);const v=[];Hl(g,0,g.length-1,v),!(v.length<3||Math.abs(wr.area(v))<2)&&u.push(v.map(p=>new Yt((p.x/n-.5)*1.55,(p.y/e-.5)*(t.flipY?-.48:.48))))}return u}function Sb(t,n){let e=!1;for(let o=0,r=t.length-1;o<t.length;r=o++){const s=t[o],i=t[r];s.y>n.y!=i.y>n.y&&n.x<(i.x-s.x)*(n.y-s.y)/(i.y-s.y)+s.x&&(e=!e)}return e}function _b(t){const n=wb(t).sort((o,r)=>Math.abs(wr.area(r))-Math.abs(wr.area(o))),e=[];for(const o of n){const r=e.find(s=>Sb(s.loop,o[0]));wr.isClockWise(o)===!!r&&o.reverse(),r?r.shape.holes.push(new As(o)):e.push({loop:o,shape:new zo(o)})}return e.length?new Po(e.map(o=>o.shape),{steps:1,depth:.0062,bevelThickness:.0011,bevelSize:67e-5,bevelSegments:1}):null}const na=2.59,wa=-.29,$n={frequency:2,rate:.72,drift:.44,amplitude:.08,secondary:.035};function Yf(t,n,e){const o=(na/2-t)/na,r=t*$n.frequency+n*$n.rate+e,s=Math.sin(r)*$n.amplitude+Math.sin(n*$n.drift+e)*$n.secondary;return{offset:s*o,slope:Math.cos(r)*$n.frequency*$n.amplitude*o-s/na}}function zc(t,n,e=1,o=0){const r=n-wa,s=1-Math.exp(-((r/.475)**2)),i=32*t+.32*Math.sin(8*t+o*.76)+.47*Math.sin(2.3*n+e*7*t)*s,a=Math.sin(i)*(.054+.009*Math.cos(12*t+o))+.009*Math.sin(2*i+.28),c=.041*Math.sin(2.08*r)*s*e;return{x:t*(.2+.74*s)+c,z:Math.sin(n*1.2)*.06+a*s+Math.sin(t*32)*.011*(1-s)}}const Qo=t=>Number.isInteger(t)?`${t}.0`:String(t),Lb=`uniform float uClothTime;
  attribute float clothPhase;
  vec2 clothWave(float y) {
    float weight = (${Qo(na/2)} - y) / ${Qo(na)};
    float phase = y * ${Qo($n.frequency)} + uClothTime * ${Qo($n.rate)} + clothPhase;
    float wave = sin(phase) * ${Qo($n.amplitude)} + sin(uClothTime * ${Qo($n.drift)} + clothPhase) * ${Qo($n.secondary)};
    return vec2(wave * weight, cos(phase) * ${Qo($n.frequency*$n.amplitude)} * weight - wave / ${Qo(na)});
  }
`;function Cb(t){const n=new Set,e=new Map;t.traverse(o=>{o.isMesh&&n.add(o.material)});for(const o of n){if(!o.bumpMap)continue;const r=o.bumpMap;if(!e.has(r)){const s=r.image,i=Math.min(1,256/Math.max(s.width,s.height)),a=document.createElement("canvas");a.width=Math.max(1,Math.round(s.width*i)),a.height=Math.max(1,Math.round(s.height*i));const c=a.getContext("2d");c.drawImage(s,0,0,a.width,a.height);const u=c.getImageData(0,0,a.width,a.height),l=c.createImageData(a.width,a.height),d=(m,g)=>u.data[((g+a.height)%a.height*a.width+(m+a.width)%a.width)*4]/255;for(let m=0;m<a.height;m++)for(let g=0;g<a.width;g++){const v=(d(g-1,m)-d(g+1,m))*2,p=(d(g,m+1)-d(g,m-1))*2,h=Math.hypot(v,p,1),x=(m*a.width+g)*4;l.data.set([Math.round((v/h*.5+.5)*255),Math.round((p/h*.5+.5)*255),Math.round((.5/h+.5)*255),255],x)}c.putImageData(l,0,0);const f=new jn(a);f.wrapS=r.wrapS,f.wrapT=r.wrapT,f.flipY=r.flipY,f.repeat.copy(r.repeat),f.offset.copy(r.offset),f.rotation=r.rotation,f.anisotropy=r.anisotropy,f.name=`${r.name||"surface"}-normal`,e.set(r,f)}o.normalMap=e.get(r),o.normalScale.setScalar(o.bumpScale*16),o.bumpMap=null,o.bumpScale=1}}const Tb=-.119,Jf=(t,n,e)=>t+(n-t)*e,Eb=(t,n,e)=>{const o=Math.max(0,Math.min(1,(e-t)/(n-t)));return o*o*(3-2*o)};function Ab({position:t,normal:n,uv:e,color:o,index:r},s,i=Tb){const a={position:[],normal:[],uv:[],color:[]},c={position:[],normal:[],uv:[],color:[]};function u(g){return[...t.slice(g*3,g*3+3),...n.slice(g*3,g*3+3),...e.slice(g*2,g*2+2),...o.slice(g*3,g*3+3)]}const l=g=>g[1]+s-i;function d(g,v){const p=[];for(let h=0;h<g.length;h++){const x=g[h],b=g[(h+1)%g.length],M=l(x),y=l(b),w=v?M>=0:M<0,S=v?y>=0:y<0;if(w&&p.push(x),w!==S){const _=M/(M-y);p.push(x.map((L,C)=>Jf(L,b[C],_)))}}return p}function f(g,v,p){for(let h=1;h+1<v.length;h++){const x=[v[0],v[h],v[h+1]],b=x[0],M=x[1],y=x[2],w=M[0]-b[0],S=M[1]-b[1],_=M[2]-b[2],L=y[0]-b[0],C=y[1]-b[1],E=y[2]-b[2],P=[S*E-_*C,_*L-w*E,w*C-S*L],A=Math.hypot(...P);if(A<1e-11)continue;const T=Math.abs(P[0])>Math.abs(P[2]);for(const q of x){g.position.push(...q.slice(0,3));const D=Math.hypot(...q.slice(3,6))||1;if(g.normal.push(q[3]/D,q[4]/D,q[5]/D),p){const R=q[1]+s,z=1-Eb(-.42,-.13,R),N=.94+.06*Math.sin(R*47+Math.sin(q[0]*1.8+q[2]*2.3)),k=[.235,.17,.108].map((O,K)=>O*N*Jf(1,K===2?.85:.68,z));g.color.push(...k),Math.abs(P[1])/A>.84?g.uv.push(q[0]/.95,-q[2]/.95):g.uv.push((T?q[2]:q[0])/.95,R/.95)}else g.uv.push(...q.slice(6,8)),g.color.push(...q.slice(8,11))}}}const m=r?.length??t.length/3;for(let g=0;g<m;g+=3){const v=[u(r?r[g]:g),u(r?r[g+1]:g+1),u(r?r[g+2]:g+2)];f(a,d(v,!0),!1),f(c,d(v,!1),!0)}return{turf:a,earth:c}}function qb(t,n,e,o,r){let s=1/0;for(let g=1;g<t.length;g+=3)s=Math.min(s,t[g]);const i=new Map;for(let g=0;g<t.length;g+=3){const v=t[g],p=t[g+1],h=t[g+2];Math.abs(p-s)>1e-5||Math.hypot(v-e,h-o)<.02||i.set(`${v.toFixed(5)},${h.toFixed(5)}`,[v,h])}const a=[...i.values()].sort((g,v)=>Math.atan2(g[1]-o,g[0]-e)-Math.atan2(v[1]-o,v[0]-e));if(a.length<3)throw new Error("No complete bank foundation perimeter");const c=s+n,u=Array(a.length).fill(c-.035),l={position:[],normal:[],uv:[],color:[]};for(let g=0;g<a.length;g++){const v=(g+1)%a.length,p=a[g],h=a[v],x=Math.hypot(p[0]-h[0],p[1]-h[1])*.5+.025,b=r((p[0]+h[0])*.5,(p[1]+h[1])*.5,x).min-.08;u[g]=Math.min(u[g],b),u[v]=Math.min(u[v],b)}const d=(g,v,p,h,x,b)=>{const M=v.map((_,L)=>_-g[L]),y=p.map((_,L)=>_-g[L]),w=[M[1]*y[2]-M[2]*y[1],M[2]*y[0]-M[0]*y[2],M[0]*y[1]-M[1]*y[0]],S=Math.hypot(...w);if(!(S<1e-10))for(const[_,L]of[[g,h],[v,x],[p,b]])l.position.push(..._),l.normal.push(...w.map(C=>C/S)),l.uv.push(...L),l.color.push(.14,.105,.078)};let f=0;const m=[e,Math.min(...u)-.02,o];for(let g=0;g<a.length;g++){const v=(g+1)%a.length,p=a[g],h=a[v],x=Math.hypot(p[0]-h[0],p[1]-h[1]),b=[p[0],c,p[1]],M=[h[0],c,h[1]],y=[p[0],u[g],p[1]],w=[h[0],u[v],h[1]],S=f/.95,_=(f+x)/.95;d(y,b,w,[S,u[g]/.95],[S,c/.95],[_,u[v]/.95]),d(w,b,M,[_,u[v]/.95],[S,c/.95],[_,c/.95]),d(m,y,w,[e/.95,-o/.95],[p[0]/.95,-p[1]/.95],[h[0]/.95,-h[1]/.95]),f+=x}return{...l,rim:a,lower:u,top:c}}function Db(t,n,e,o,r=0){if(![0,1,2].includes(o))throw new RangeError("Invalid timber axis");const s=(o+1)%3,i=(o+2)%3,a=[1/0,1/0,1/0],c=[-1/0,-1/0,-1/0];for(let w=0;w<t.length;w+=3)for(let S=0;S<3;S++)a[S]=Math.min(a[S],t[w+S]),c[S]=Math.max(c[S],t[w+S]);const u=c[o]-a[o],l=Math.max(1e-6,u*1e-5),d=Math.max(1e-6,c[s]-a[s],c[i]-a[i])*(r?1.35:1),f=(c[s]+a[s])*.5,m=(c[i]+a[i])*.5,g=(c[s]-a[s])/(2*d),v=(c[i]-a[i])/(2*d),p=w=>{const S=Math.sin(r*17.137+w*71.61)*43758.5453;return S-Math.floor(S)};let h=0,x=0;if(r){const w=(S,_,L)=>{const C=Math.max(0,.49-S);return S<_*.42?(p(L)>.5?1:-1)*Math.min(C,S+.1+p(L+9)*.055):(p(L)-.5)*Math.min(C*2,.19)};h=w(g,v,1),x=w(v,g,2)}const b=[],M=[],y=e?.length??t.length/3;for(let w=0;w<y;w+=3){const S=[e?e[w]:w,e?e[w+1]:w+1,e?e[w+2]:w+2];(u>l&&[-1,1].some(L=>S.every(C=>L*n[C*3+o]>.995&&Math.abs(t[C*3+o]-(L>0?c[o]:a[o]))<=l))?M:b).push(...S)}return{side:b,end:M,uv(w){return[.5+(n[w*3+o]>=0?1:-1)*((t[w*3+s]-f)/d+h),.5+(t[w*3+i]-m)/d+x]}}}function Pb(t,n,e=null){const o=new Map,r=[],s=[];for(const a of n)o.has(a)||(o.set(a,r.length),r.push(a)),s.push(o.get(a));const i={};for(const[a,{array:c,itemSize:u}]of Object.entries(t)){const l=new c.constructor(r.length*u);for(let d=0;d<r.length;d++){const f=r[d];if(a==="uv"&&e){const m=e(f);l[d*u]=m[0],l[d*u+1]=m[1]}else for(let m=0;m<u;m++)l[d*u+m]=c[f*u+m]}i[a]=l}return{attributes:i,index:r.length>65535?Uint32Array.from(s):Uint16Array.from(s)}}function zb(t,n){const e=[],o=new Map,r=new Set;t.traverse(a=>{a.isMesh&&!a.isInstancedMesh&&!a.userData.deforming&&["wood","darkWood"].includes(a.material?.name)&&Number.isInteger(a.geometry.userData.timberAxis)&&!a.geometry.morphAttributes.position?.length&&e.push(a)});const s={components:0,triangles:0,materials:0};for(const[a,c]of e.entries()){const u=c.geometry,{position:l,normal:d,uv:f}=u.attributes;if(!l||!d||!f||Object.values(u.attributes).some(p=>p.isInterleavedBufferAttribute||p.normalized))continue;const m=Db(l.array,d.array,u.index?.array,u.userData.timberAxis,c.userData.surfaceSeed??a+1);if(!m.end.length||!m.side.length)continue;const g=(p,h)=>{const x=Pb(u.attributes,p,h),b=new ae;for(const[M,y]of Object.entries(x.attributes)){const w=u.attributes[M];b.setAttribute(M,new rn(y,w.itemSize,w.normalized).setUsage(w.usage))}return b.setIndex(new rn(x.index,1)),b.userData={...u.userData},b};if(!o.has(c.material)){const p=n.clone();p.name=`${c.material.name}·木端面`,p.color.copy(c.material.color),p.vertexColors=c.material.vertexColors,o.set(c.material,p)}const v=c.clone(!1);v.name=`${c.name||"木构"}·截面年轮`,v.geometry=g(m.end,m.uv),v.material=o.get(c.material),c.geometry=g(m.side,null),c.parent.add(v),r.add(u),s.components++,s.triangles+=m.end.length/3}const i=new Set;t.traverse(a=>{a.isMesh&&i.add(a.geometry)});for(const a of r)i.has(a)||a.dispose();return s.materials=o.size,s}const Zf=(t,n,e)=>new pt(t,n,e);function Rb({mesh:t,mats:n,corners:e}){const o={bays:0,panels:0,pendants:0,lanternSeats:0,openings:[]};for(let r=0;r<6;r++){let l=function(f,m,g=0){return s.clone().addScaledVector(a,f).addScaledVector(c,g).add(Zf(0,m,0))},d=function(f,m,g,v,p=n.darkWood,h="挂落·小木作"){const x=l(...f),b=l(...m),M=b.clone().sub(x),y=M.length();M.normalize();const w=new da(y,g,v);p!==n.brass&&Sr(w,"x");const S=new pt().crossVectors(c,M).normalize(),_=t(w,p,x.lerp(b,.5));_.quaternion.setFromRotationMatrix(new Ee().makeBasis(M,S,c)),_.name=h};const s=e[r],i=e[(r+1)%6],a=i.clone().sub(s).normalize(),c=Zf(a.z,0,-a.x),u=s.distanceTo(i);d([.132,4.066],[u-.132,4.066],.126,.098,n.wood,"额垫板");for(const f of[-1,1])d([.096,4.028,f*.057],[u-.096,4.028,f*.057],.024,.032,n.darkWood,"压口线");if([0,1,2,4].includes(r)){const f=u*.5+(r===1?1.02:0);d([f,4.147,-.057],[f,4.147,.171],.077,.088,n.wood,"悬灯·出挑榫座"),d([f,4.116,.066],[f,4.116,.149],.031,.054,n.brass,"悬灯·承托铜片"),o.lanternSeats++}if(r!==1){o.bays++,o.openings.push(u-2*1.173);for(const f of[-1,1]){const m=h=>f===1?h:u-h,g=(h,x,b=0)=>[m(h),x,b],v=(h,x,b,M,y,w)=>d(g(h,b),g(x,b),M,y,w),p=(h,x,b,M,y,w)=>d(g(h,x),g(h,b),M,y,w);v(.344,1.172,3.755,.038,.062,n.wood),v(.358,1.161,3.727,.019,.046),v(.344,1.174,3.906,.029,.062),p(1.147,3.718,3.912,.048,.076,n.wood),p(1.147,3.663,3.719,.028,.032),p(1.147,3.654,3.684,.045,.045,n.brass);for(const h of[.59,.866])p(h,3.772,3.897,.025,.043),v(h+.006,h+.136,3.827,.023,.037,n.wood),p(h+.136,3.816,3.891,.023,.038,n.wood);p(.459,3.775,3.894,.027,.047,n.wood),o.panels++,o.pendants++}}}return o}const vr=(t,n,e)=>new pt(t,n,e);function $f(t,n=.028,e=.03){const o=Yo(t,n,e,.002),r=o.attributes.position;for(let s=0;s<r.count;s++)r.setX(s,r.getX(s)*(1-(n-2*r.getY(s))/t));return o.computeVertexNormals(),Sr(o,"x")}function Ib({mesh:t,box:n,beam:e,cylinder:o,tube:r,mats:s,endgrain:i,corners:a}){const c={ashlarBlocks:0,timberPegs:0,bracketKeys:0,miteredFrameRails:0,benchLegs:0,benchBearers:0,benchAprons:0,benchStretchers:0,benchBackSupports:0,handrailCaps:0,beamMouldings:0};for(const[f,m,g,v]of[[4.045,.32,.302,7],[4.211,.03,.22,8]])for(let p=0;p<6;p++){const h=vr(Math.cos(p*Math.PI/3)*f,m,Math.sin(p*Math.PI/3)*f),x=vr(Math.cos((p+1)*Math.PI/3)*f,m,Math.sin((p+1)*Math.PI/3)*f);for(let b=0;b<v;b++){const M=h.clone().lerp(x,(b+.012)/v),y=h.clone().lerp(x,(b+.988)/v);e(M,y,.045,g,s.stone).name="台基·独立灰石砌块",c.ashlarBlocks++}}for(let f=0;f<6;f++){const m=a[f],g=a[(f+1)%6],v=m.clone().normalize();for(const p of[3.66,4.02]){const h=p>3.9?.153:.158,x=m.clone().addScaledVector(v,h);x.y=p;const b=o(.016,.016,.006,...x.toArray(),i,12);b.quaternion.setFromUnitVectors(vr(0,1,0),v),b.name="木柱·透榫木销",c.timberPegs++}for(let p=0;p<3;p++){const h=4.34+p*.18,x=.56+p*.22;for(const b of[-1,1]){const M=m.clone().addScaledVector(v,b*(x*.5-.015));M.y=h+.014;const y=n(.026,.044,.09,...M.toArray(),i);y.rotation.y=-f*Math.PI/3,y.name="斗拱·出榫端头",c.bracketKeys++}}if(f!==1){const p=m.clone().multiplyScalar(.86),h=g.clone().multiplyScalar(.86),x=h.clone().sub(p).normalize(),b=vr(x.z,0,-x.x);for(const M of[-.093,.093]){const y=p.clone().addScaledVector(b,M);y.y=1.2175;const w=h.clone().addScaledVector(b,M);w.y=1.2175;const S=e(y,w,.177,.018,s.darkWood);mh(S.geometry,p.distanceTo(h),M),S.name="坐凳·双拼木板"}for(const M of[.1,.9]){const y=p.clone().lerp(h,M);y.y=1.2278,o(.008,.008,.002,...y.toArray(),i,8).name="坐凳·木销"}}}for(const f of[-1,1]){const m=t($f(1.67),s.darkWood,vr(0,3.95+f*.266,2.866));m.rotation.z=f>0?0:Math.PI,m.name="匾额·攒角倒棱边框";const g=t($f(.56),s.darkWood,vr(f*.821,3.95,2.866));g.rotation.z=-f*Math.PI/2,g.name="匾额·攒角倒棱边框",c.miteredFrameRails+=2;for(const v of[-.78,.78]){const p=o(.01,.01,.005,v,3.95+f*.222,2.885,s.brass,10);p.rotation.x=Math.PI/2,p.name="匾框·旧铜钉"}}let u=0;const l=(f,m,g,v)=>{const p=t(f,m,g);return p.name=v,p.userData.surfaceSeed=1e5+u++,p.userData.pavilionDetailV10=!0,p},d=(f,m,g,v,p,h)=>{const x=Sr(Yo(g,v,f.distanceTo(m),Math.min(.004,g*.12,v*.12)),"z"),b=l(x,p,f.clone().lerp(m,.5),h);return b.quaternion.setFromUnitVectors(vr(0,0,1),m.clone().sub(f).normalize()),b};for(let f=0;f<6;f++){const m=a[f],g=a[(f+1)%6],v=g.clone().sub(m).normalize(),p=vr(v.z,0,-v.x);for(const w of[4.154,4.386]){const S=m.clone().lerp(g,.075).addScaledVector(p,.121);S.y=w;const _=m.clone().lerp(g,.925).addScaledVector(p,.121);_.y=w,d(S,_,.016,.022,s.darkWood,"额枋·细木线脚"),c.beamMouldings++}if(f===1)continue;const h=m.clone().lerp(g,.044),x=m.clone().lerp(g,.956);h.y=x.y=1.626,d(h,x,.139,.03,s.wood,"栏杆·倒圆压顶"),c.handrailCaps++;const b=m.clone().multiplyScalar(.86),M=g.clone().multiplyScalar(.86),y=(w,S,_)=>{const L=b.clone().lerp(M,w).addScaledVector(p,S);return L.y=_,L};for(const w of[.13,.5,.87]){const S=m.clone().lerp(g,w).addScaledVector(p,-.025);S.y=1.546,d(y(w,.164,1.205),S,.04,.052,s.darkWood,"坐凳·靠背联结撑"),c.benchBackSupports++}for(const w of[.13,.87]){d(y(w,-.166,1.082),y(w,.166,1.082),.066,.06,s.darkWood,"坐凳·穿带承托"),c.benchBearers++;for(const S of[-.12,.12]){const _=Sr(Yo(.056,.398,.056,.003),"y"),L=l(_,s.darkWood,y(w,S,.881),"坐凳·落地榫腿");L.rotation.y=-Math.atan2(v.z,v.x),c.benchLegs++}}for(const w of[-1,1])d(y(.12,w*.148,1.061),y(.88,w*.148,1.061),.032,.106,s.darkWood,"坐凳·收边牙条"),c.benchAprons++,d(y(.13,w*.12,.846),y(.87,w*.12,.846),.03,.035,s.darkWood,"坐凳·下部横枨"),c.benchStretchers++}return c}function Ob(t){t.updateMatrixWorld(!0);const n=new Map,e=[],o=new Set,r=new Ee;t.traverse(a=>{if(!a.isMesh||a.isInstancedMesh||a.userData.deforming)return;let c=a.parent;for(;c.parent&&c.parent!==t&&!c.userData.dynamic&&!c.userData.batchRegion;)c=c.parent;const u=`${c.uuid}:${a.material.uuid}:${a.castShadow}:${a.receiveShadow}`;n.has(u)||n.set(u,{parent:c,material:a.material,geometries:[],castShadow:a.castShadow,receiveShadow:a.receiveShadow});let l=a.geometry.clone();for(const d of Object.keys(l.attributes))["position","normal","uv","color"].includes(d)||l.deleteAttribute(d);if(a.material.vertexColors&&!l.attributes.color&&l.setAttribute("color",new It(new Float32Array(l.attributes.position.count*3).fill(1),3)),a.material.vertexColors||l.deleteAttribute("color"),l.attributes.uv||l.setAttribute("uv",new It(new Float32Array(l.attributes.position.count*2),2)),!l.index){const d=zu(l,1e-5);l.dispose(),l=d}r.copy(c.matrixWorld).invert(),l.applyMatrix4(r.multiply(a.matrixWorld)),n.get(u).geometries.push(l),e.push(a),o.add(a.geometry)});for(const a of e)a.removeFromParent();for(const a of o)a.dispose();for(const{parent:a,material:c,geometries:u,castShadow:l,receiveShadow:d}of n.values()){const f=wh(u);if(!f)throw new Error(`Cannot batch ${a.name}: incompatible geometry attributes`);const m=new me(f,c);m.name=`${a.name||"木构"}·${c.name||c.type}`,m.castShadow=l,m.receiveShadow=d,f.computeBoundingBox(),f.computeBoundingSphere(),a.add(m);for(const g of u)g.dispose()}t.traverse(a=>{a.isInstancedMesh&&(a.computeBoundingBox(),a.computeBoundingSphere(),a.userData.deformingGeometry&&(a.boundingBox.expandByScalar(.08),a.boundingSphere.radius+=.08)),a.updateMatrix(),a.userData.dynamic||(a.matrixAutoUpdate=!1)});const s=new Set,i=new Map;t.traverse(a=>{if(!a.isMesh)return;const c=i.get(a.geometry)??{uv:!1,color:!1};c.uv||=Object.entries(a.material).some(([u,l])=>u!=="envMap"&&l?.isTexture),c.color||=a.material.vertexColors,i.set(a.geometry,c)}),t.traverse(a=>{if(!a.isMesh||s.has(a.geometry))return;s.add(a.geometry);const c=a.geometry,u=i.get(c);u.uv||c.deleteAttribute("uv"),u.color||c.deleteAttribute("color");const{normal:l,uv:d,color:f}=c.attributes;if(l){const g=["桃树·一年生枝","wood","darkWood","tile","tileLight","bark","stone","stoneDark","bankRock","tileDark","月洞门·手作青砖","园趣·花瓣与细叶","山石·青灰石灰岩","园趣·细叶脉络"].includes(a.material.name)?new hu(new Int8Array(l.count*3),3,!0):new ec(new Int16Array(l.count*3),3,!0);g.setUsage(l.usage);for(let v=0;v<l.count;v++)g.setXYZ(v,l.getX(v),l.getY(v),l.getZ(v));c.setAttribute("normal",g)}if(d){const g=d.array.every(v=>v>=0&&v<=1)?new Ka(new Uint16Array(d.count*2),2,!0):new Qi(new Uint16Array(d.count*2),2);for(let v=0;v<d.count;v++)g.setXY(v,d.getX(v),d.getY(v));c.setAttribute("uv",g)}if(f&&!(f.array instanceof Uint8Array)&&f.array.every(m=>m>=0&&m<=1)){const m=new Zo(new Uint8Array(f.count*3),3,!0);for(let g=0;g<f.count;g++)m.setXYZ(g,f.getX(g),f.getY(g),f.getZ(g));c.setAttribute("color",m)}})}function Rc(t){const n=new Set,e=new Set,o=new Set;let r=0,s=0,i=0,a=0;t.traverse(l=>{if(!l.isMesh)return;r++;const d=l.geometry,f=l.isInstancedMesh?l.count:1;if(i+=(d.index?.count??d.attributes.position.count)/3*f,l.isInstancedMesh&&(s+=f,a+=l.instanceMatrix.array.byteLength+(l.instanceColor?.array.byteLength??0)),!n.has(d)){n.add(d);for(const m of Object.values(d.attributes))a+=m.array.byteLength;a+=d.index?.array.byteLength??0}e.add(l.material);for(const m of Object.values(l.material))m?.isTexture&&o.add(m)});let c=0,u=0;for(const l of o){let d=l.image?.width??0,f=l.image?.height??0;for(c+=d*f*4;d&&f&&(u+=d*f*4,!(!l.generateMipmaps||d===1&&f===1));)d=Math.max(1,Math.floor(d/2)),f=Math.max(1,Math.floor(f/2))}return{triangles:i,geometryBytes:a,meshes:r,instances:s,geometries:n.size,materials:e.size,textures:o.size,textureBytes:c,textureBytesWithMipmaps:u}}const zh=t=>t<8?-.045:-.07,Bl=[[-.65,19.4,1.77,2.28,1.18,.69,0],[8.93,17.75,1.27,1.42,.91,-.83,1],[4.96,1.29,2.7,2.85,.95,1.055,2]],Wl=[[.47,19.15,.88,.93,.55,.74],[-1.59,19.9,.74,.78,.61,.43],[-2.13,20.52,.92,.42,.53,.88],[1.31,18.94,.54,.47,.44,-.32],[-.06,20.02,.53,.48,.43,-.71],[1.93,19.28,.4,.32,.31,.17],[-2.92,16.08,.73,.58,.48,.22],[-3.82,16.32,.48,.36,.38,.6],[8.24,18.52,.66,.55,.42,.96],[9.57,17.61,.63,.48,.51,-.34],[9.13,18.23,.45,.34,.33,-.3],[8.64,19.1,.38,.23,.28,.32],[.51,14.77,.59,.52,.4,1.04],[-.01,15.26,.48,.3,.37,-.96],[-2.16,22.87,.648,.616,.47,.32],[-2.32,23.6,.403,.34,.33,-.93],[2.55,27.96,1.18,.93,.75,.33],[1.43,28.47,.87,.52,.57,.65],[3.53,28.07,.51,.42,.47,1.17],[9.48,26.86,.65,.51,.54,-.21],[-6.94,17.51,1.08,.79,.71,.27],[-6.17,17.97,.74,.41,.46,.57],[5.09,1.16,.58,.42,.39,.89],[4.55,2.32,.44,.31,.29,.25],[-2.45,4.04,.68,.64,.43,.14],[-1.85,4.23,.42,.41,.35,-.2],[-4.78,1.83,.58,.43,.46,.58],[-4.95,1.17,.42,.58,.38,-.76],[-1.32,-4.37,.79,.64,.42,.31],[-.51,-4.45,.49,.37,.35,.1],[2.54,-3.97,.49,.46,.32,-.15]],jl=[[5.49,20.68,.248,.104,.409,.32],[4.98,20.83,.202,.091,.326,.16],[4.49,21.12,.247,.092,.388,.58],[4.03,21.31,.194,.088,.319,.28],[3.51,21.5,.242,.097,.364,.18],[2.98,21.49,.236,.095,.318,-.12],[2.49,21.38,.199,.085,.294,.08],[1.96,21.49,.247,.091,.396,.25],[1.43,21.53,.205,.097,.287,.31],[.92,21.84,.256,.102,.366,.41],[.42,22.04,.208,.092,.317,.3],[-.13,22.38,.265,.093,.402,.49]],Rh=[-.17,23.31,1.06,.144,.337,.2];function Nb(t){const o=new Uint8Array(1048576),r=new Uint8Array(1024*1024);function s(a,c,u,l,d,f,m,g){const v=Math.cos(d),p=Math.sin(d),h=Math.max(u,l)+f,x=(a+32)*16-.5,b=(c+16)*16-.5,M=h*16;for(let y=Math.ceil(b-M);y<=b+M;y++)for(let w=Math.ceil(x-M);w<=x+M;w++){const S=(w-x)/16,_=(y-b)/16,L=(S*v-_*p)/u,C=(S*p+_*v)/l,E=(Math.sqrt(L*L+C*C)-1)*Math.min(u,l),P=Math.max(0,Math.min(1,1-E/f)),A=y*1024+w,T=P*P*(3-2*P);o[A]=Math.max(o[A],255*m*T),r[A]=Math.max(r[A],255*g*T*T)}}for(const[a,c,u,,l,d]of Bl)s(a,c,u*.45,l*.49,d,.53,1,.63);for(const[a,c,u,,l,d]of Wl)s(a,c,u*.89,l*.89,d,.39,1,.55);for(const[a,c,u,,l,d]of jl)s(a,c,u,l,d,.21,1,.18);for(const[a,c,u,,l,d]of[Rh])s(a,c,u,l*1.25,d,.44,1,.26);for(const{x:a,z:c,rootRadius:u}of bs)s(a,c,u*.72,u*.78,0,.47,1,.38);for(const{x:a,z:c}of t)s(a,c,.88,.88,0,.37,.96,.28);for(let a=0;a<6;a++){const c=a*Math.PI/3;s(3.56*Math.sin(c),3.56*Math.cos(c),2.18,.14,c,.21,.88,.45)}function i(a,c){const u=(a+32)*16-.5,l=(c+16)*16-.5,d=Math.floor(u),f=Math.floor(l),m=u-d,g=l-f,v=d+1024*f;return((1-g)*(o[v]*(1-m)+o[v+1]*m)+g*(o[v+1024]*(1-m)+o[v+1024+1]*m))/255}return rM({stamp:s}),s(Fl.x,Fl.z,.232,.232,0,.13,1,.65),{cut:o,shade:r,sample:i,stamp:s}}function Gb(t,n,e=zh){const o=[],r=[],s=[];function i(u,l,d,f){const m=new Vt(f);return r.push(m.r,m.g,m.b),o.push(u,l,d),o.length/3-1}let a=0;for(const[u,[l,d,f]]of[[.68,20.02,.58],[-1.12,20.66,.34],[1.78,18.41,.37],[7.98,19.36,.39],[-1.46,22.21,.35],[.99,23.29,.41],[-2.1,15.69,.46],[2.12,27.19,.61],[-3.06,4.21,.23],[3.31,3.73,.26]].entries())for(let m=0;m<11;m++){const g=31*u+m,v=2.399963*g,p=f*Math.sqrt(Rt(g,233)),h=l+p*Math.cos(v),x=d+p*Math.sin(v),b=e(x,h);if(t.sample(h,x)>.37||n(h,x,2)>b)continue;const M=.175+.162*Rt(g,152),y=.022+.015*Rt(g,951),w=h+.066*Math.sin(v),S=x-.052*Math.cos(v),_=b+M,L=i(h-.002,b-.01,x,"#355023");i(h+.002,b-.01,x+.001,"#40502a"),i(w+.001,_,S+.001,"#8b9b46"),i(w-.001,_,S-.001,"#808e3a"),s.push(L,L+1,L+2,L,L+2,L+3);for(const P of[-1,1]){const A=(h+w)*.5,T=(x+S)*.5,q=i(A,b+M*.5,T,"#496629");i(A+P*.036,b+M*.63,T-.012,"#6b8737"),i(A+P*.066,b+M*.72,T+.018,"#98a541"),i(A+P*.024,b+M*.59,T+.019,"#718333"),s.push(q,q+1,q+2,q,q+2,q+3)}const C=i(w,_+.005,S,"#ecad3e"),E=(P,A,T,q)=>i(w+A*Math.cos(P),_+T,S+A*Math.sin(P),q);for(let P=0;P<6;P++)E(v+P*Math.PI/3,y*.23,0,"#ffda63");for(let P=0;P<6;P++){const A=C+1+P,T=C+1+(P+1)%6,q=v+(P+.5)*Math.PI/3,D=g%4?"#fff9df":"#d7c9ee",R=E(q-.29,y*.85,y*.23,D);E(q,y,y*.27,"#fff9ef"),E(q+.29,y*.85,y*.18,D),s.push(C,A,T,A,R,R+1,A,R+1,T,T,R+1,R+2)}a++}const c=new ae;return c.setIndex(s),c.setAttribute("position",new It(o,3)),c.setAttribute("color",new It(r,3)),c.computeVertexNormals(),{geometry:c,count:a}}function Kb(t){const n=[],e=[],o=[],r=(u,l)=>Rt(u,721+l);function s(u,l,d,f){return n.push(u,l,d),e.push(f.r,f.g,f.b),n.length/3-1}function i(u,l,d,f,m,g,v,p,h){const x=Math.cos(d),b=Math.sin(d),M=h?6:4,y=new Vt;let w;for(let S=0;S<=M;S++){const _=S/M,L=_*_,C=u+x*m*L,E=l+b*m*L,P=-.22+f*(_-.4*m/f*_*_*_);if(y.copy(v).lerp(p,_),h&&_>.78&&y.set("#c8a169"),S===M){o.push(w,w+1,s(C,P,E,y));break}const A=h?_>.78?.01:.0026:g*(1-.75*L),T=d+_*.68,q=Math.sin(T)*A,D=-Math.cos(T)*A,R=s(C-q,P,E-D,y);s(C+q,P,E+D,y),S&&o.push(w,w+1,R,R,w+1,R+1),w=R}}let a=0;for(const[u,l]of[[-.52,.9],[-.11,1.2],[.25,.75],[.81,1.1],[.94,.72],[2.14,.76],[2.66,1],[3.09,1.13],[3.66,.75],[4.98,.82]])for(let d=0;d<7;d++){const f=a++,m=u+(r(f,1)-.5)*.145,g=6.22*(1+.025*Math.sin(7*m)+.012*Math.sin(13*m+.7))-.18+r(f,2)*.34;let v=g*Math.cos(m),p=.89*g*Math.sin(m);if(t){let b=!1;for(let M=0;M<50;M++){const y=m+.014*(M%5-2),w=g-.105*Math.floor(M/5);if(v=w*Math.cos(y),p=.89*w*Math.sin(y),!(t(v,p,4)>-.06||w>6.22*(1+.025*Math.sin(7*y)+.012*Math.sin(13*y+.7))-.09)){b=!0;break}}if(!b)continue}const h=l*(.52+r(f,3)*.42),x=new Vt("#343d1d");for(let b=0;b<18;b++){const M=f*31+b,y=b===0&&f%2===0,w=new Vt().setHSL(.17+.065*r(M,4),.29+.19*r(M,7),.33+.29*r(M,9),Sn),S=v+.11*(r(M,10)-.5),_=p+.11*(r(M,11)-.5),L=m+b*2.39996,C=h*(y?1.32:.61+.49*r(M,5));let E=h*(y?.14:.14+.64*r(M,6));if(t)for(let P=1;P<=8;P++){const A=P/8,T=E*A*A;if(t(S+T*Math.cos(L),_+T*Math.sin(L),1)>-.22+C*A-.4*T*A-.025){E*=.18;break}}i(S,_,L,C,E,.007+.008*r(M,8),x,w,y)}}const c=new ae;return c.setAttribute("position",new It(n,3)),c.setAttribute("color",new It(e,3)),c.setIndex(o),c.computeVertexNormals(),c}const Ub=2*Math.PI;function kb(){const t=[],n=[],e=[],o=[],r=(a,c=[1,1,1],u=[.5,.5])=>{const l=t.length/3;return t.push(...a),n.push(...c),e.push(...u),l},s=(a,c,u)=>o.push(a,c,u);function i(){const a=t.map(()=>0);for(let c=0;c<o.length;c+=3){const[u,l,d]=o.slice(c,c+3).map(m=>t.slice(m*3,m*3+3)),f=Xn(Be(l,u),Be(d,u));for(let m=0;m<3;m++)for(let g=0;g<3;g++)a[o[c+m]*3+g]+=f[g]}for(let c=0;c<a.length;c+=3)a.splice(c,3,...dn(a.slice(c,c+3)));return{position:t,color:n,uv:e,index:o,normal:a}}return{position:t,color:n,uv:e,index:o,vertex:r,tri:s,finish:i}}function Fb(t,n,e,o){const r=[];for(const[a,c,u=0,l=0]of n){const d=[];for(let f=0;f<e;f++){const m=f/e*Ub;d.push(t.vertex([u+c*Math.cos(m),a,l-c*Math.sin(m)],o,[.5,a/.26]))}r.push(d)}for(let a=0;a<r.length-1;a++)for(let c=0;c<e;c++){const u=(c+1)%e,l=r[a][c],d=r[a][u],f=r[a+1][c],m=r[a+1][u];t.tri(l,d,f),t.tri(d,m,f)}const s=t.vertex([n[0][2]??0,n[0][0],n[0][3]??0],o),i=t.vertex([n.at(-1)[2]??0,n.at(-1)[0],n.at(-1)[3]??0],o);for(let a=0;a<e;a++){const c=(a+1)%e;t.tri(s,r[0][c],r[0][a]),t.tri(i,r.at(-1)[a],r.at(-1)[c])}}function Hb(t=0,n=!0){const e=kb(),o=.035,r=n?12:8,s=2;Fb(e,n?[[0,.0028],[.018,.0025,0,.002],[o,.003,0,.004]]:[[0,.0028],[o,.003,0,.004]],n?5:4,[.88,.85,.62]);const i=e.vertex([0,o,.004],[.96,1,.86],[.5,0]),a=[];for(let u=1;u<r;u++){const l=u/r,d=.031*(1-.035*t)*Math.sin(Math.PI*l)**.9*(1+(u%2?.055:-.035)),f=[];for(let m=0;m<=s;m++){const g=m/s*2-1,v=g*d+Math.sin(Math.PI*l)*(.003*t),p=o+l*.225,h=.004+.014*Math.sin(Math.PI*l)*(1-.62*Math.abs(g))+.034*l*l+.006*t*Math.sin(l*Math.PI);f.push(e.vertex([v,p,h],[.9+.08*(1-Math.abs(g)),.94+.06*(1-Math.abs(g)),.9+.09*(1-Math.abs(g))],[m/s,l]))}a.push(f)}const c=e.vertex([0,.26,.038],[.88,.93,.82],[.5,1]);for(let u=0;u<s;u++)e.tri(i,a[0][u],a[0][u+1]),e.tri(a.at(-1)[u],c,a.at(-1)[u+1]);for(let u=0;u<a.length-1;u++)for(let l=0;l<s;l++){const d=a[u][l],f=a[u][l+1],m=a[u+1][l],g=a[u+1][l+1];e.tri(d,m,f),e.tri(f,m,g)}return e.finish()}function Bb(t,n=!1){const e=t.axis,o=Math.abs(e[1])>.94?[0,0,1]:[0,1,0],r=dn(Xn(e,o)),s=dn(Xn(r,e)),i=n?t.roll:(t.roll-Math.PI)*.22,a=Math.cos(i),c=Math.sin(i);return{x:Qe(Pe(r,a),Pe(s,-c)),y:e,z:Qe(Pe(r,c),Pe(s,a))}}function Wb(t=!1,n=0){const e=[],o=[],r=[],s=[];for(let u=0;u<=13;u++){const l=u/13,d=Math.sin(Math.PI*l),f=Math.sqrt(Math.max(0,1-(2*l-1)**2)),m=.0029+(t?.04:.063)*f*(.48+.67*l);for(let g=0;g<=8;g++){const v=g/8*2-1,p=Math.sign(v)*Math.abs(v)**1.37,h=Math.abs(p),x=(1-p*p)*d,b=d*h**3*Math.sin(19*l+n+2*p),M=p*m+.0037*Math.sin(n+4*l)*d,y=t?.145*l+.009*x-.008*p*p*l*l:.053*Math.sin(Math.PI*l)-.078*l*l+.013*p*p*d+.003*Math.exp(-44*p*p)*d,w=t?.091*Math.sin(2.28*l)-.024*x:.188*l-.05*l**4-.007*p*p*l;e.push(M+.004*b,y+.007*b,w+.006*b);const S=new Vt(t?"#bba6dc":"#7b57a3"),_=(.5+.5*Math.cos(19*p+3*l+n))**3*(1-l);if(S.lerp(new Vt("#f3e6fa"),.09+.41*h**3+.29*(1-l)**2),S.multiplyScalar(.81+.19*l-.23*_),t||S.lerp(new Vt("#ffcf55"),Math.exp(-52*p*p)*Math.exp(-((l-.31)**4)/.0019)),o.push(S.r,S.g,S.b),r.push((p+1)/2,l),u<13&&g<8){const L=u*9+g,C=L+1,E=L+8+1;s.push(L,E,C,C,E,E+1)}}}const c=new ae;for(const[u,l,d]of[["color",o,3],["position",e,3],["uv",r,2]])c.setAttribute(u,new It(l,d));return c.setIndex(s),c.computeVertexNormals(),c}function jb(){const e=document.createElement("canvas");e.width=128,e.height=256;const o=e.getContext("2d"),r=o.createImageData(128,256),s=new Float32Array(128*256);for(let f=0;f<256;f++)for(let m=0;m<128;m++){const g=m/127,v=f/255,p=Math.abs(g-.5),h=Math.exp(-p*150),x=Math.exp(-Math.abs(Math.sin((v-p*.39)*Math.PI*15))*24)*(1-h),b=(Math.sin(m*1.37+f*.79)+Math.sin(m*.71-f*1.57))*.5,M=.83+v*.07-p*.12+h*.12+x*.035+b*.008,y=(f*128+m)*4;r.data.set([Math.min(255,M*255),Math.min(255,(M+.018)*255),Math.min(255,(M-.055)*255),255],y),s[f*128+m]=.5+h*.1+x*.04+b*.004}o.putImageData(r,0,0);const i=new jn(e);i.name="园趣·细叶脉络",i.colorSpace=Sn,i.anisotropy=4;const a=document.createElement("canvas");a.width=128,a.height=256;const c=a.getContext("2d"),u=c.createImageData(128,256),l=(f,m)=>s[Math.min(255,Math.max(0,m))*128+Math.min(127,Math.max(0,f))];for(let f=0;f<256;f++)for(let m=0;m<128;m++){const g=new pt((l(m-1,f)-l(m+1,f))*2,(l(m,f+1)-l(m,f-1))*2,1).normalize();u.data.set([Math.round((g.x*.5+.5)*255),Math.round((g.y*.5+.5)*255),Math.round((g.z*.5+.5)*255),255],(f*128+m)*4)}c.putImageData(u,0,0);const d=new jn(a);return d.name="园趣·叶脉微表面",d.anisotropy=4,{map:i,normalMap:d}}const Ic=Math.PI*2,Ce=(t,n,e)=>new pt(t,n,e),Ue=(t,n=0)=>Rt(t,200+n);function Xb({garden:t,pavilion:n,gate:e,mats:o,porcelain:r,surfaces:s,shelter:i,cover:a,groundAt:c}){const u={planters:0,bambooCulms:0,irisFlowers:0,pebbles:0,fallenPetals:0,teaObjects:0},l=new Me({name:"园趣·花瓣与细叶",color:"#ffffff",vertexColors:!0,roughness:.8,side:ye}),d=new Me({name:"陶盆·窑变灰褐",color:"#796b57",...s.tile,normalScale:new Yt(.25,.25),roughness:.9}),f=new Me({name:"盆土",color:"#453f2d",...s.stone,roughness:.96}),m=new xo({name:"茶汤·琥珀清润",color:"#b58138",vertexColors:!0,roughness:.049,metalness:0,ior:1.333,clearcoat:0}),g=new Me({name:"园趣·细叶脉络",color:"#ffffff",vertexColors:!0,...jb(),normalScale:new Yt(.2,.2),roughness:.72,side:ye});let v=0;const p=(z,N,k,O,K,G)=>{const B=new me(z,N);if(B.name=K,k&&B.position.copy(k),B.castShadow=!0,B.receiveShadow=!0,N.vertexColors||G){const Y=G?new Vt(G):new Vt().setScalar(.88+Ue(v++,1)*.12),W=new Float32Array(z.attributes.position.count*3),j=z.attributes.color;for(let J=0;J<W.length;J+=3)W.set([Y.r*(j?.getX(J/3)??1),Y.g*(j?.getY(J/3)??1),Y.b*(j?.getZ(J/3)??1)],J);z.setAttribute("color",new It(W,3))}return O.add(B),B},h=(z,N,k,O,K,G,B,Y,W)=>{const j=Yo(z,N,k,Math.min(.003,N*.12));return(B===o.darkWood||B===o.wood)&&Sr(j,k>z?"z":"x"),p(j,B,Ce(O,K,G),Y,W)},x=(z,N,k,O,K,G)=>p(new vu(new Jr(z),10,N,5,!1),k,null,O,K,G),b=(z,N,k,O,K,G=32)=>p(ho(z,G),N,k,O,K);function M(z,N,k,O,K,G){const B=new tc(1,1),Y=B.attributes.position,W=B.attributes.normal,j=new Float32Array(Y.count*2);for(let $=0;$<Y.count;$++){const F=Math.abs(W.getX($));j[$*2]=(F>.6?Y.getZ($):Y.getX($))*.16,j[$*2+1]=Y.getY($)*.16}B.setAttribute("uv",new It(j,2));const J=p(B,G%3?o.stoneDark:o.stone,Ce(z,N,k),K,"园趣·水磨卵石");return J.scale.set(O,O*(.42+Ue(G,2)*.22),O*(.7+Ue(G,3)*.35)),J.rotation.y=Ue(G,4)*Ic,u.pebbles++,J}function y({x:z,z:N,y:k,scale:O}){const K=new Ge;K.name="门畔·陶盆小景",K.position.set(z,k,N),K.scale.setScalar(O),e.add(K),b([[0,0],[.23,0],[.24,.05],[.29,.08],[.37,.42],[.4,.44],[.4,.49],[.35,.49],[.33,.43],[.27,.12],[0,.12]],d,Ce(0,0,0),K,"门畔·厚壁陶盆",40),p(new ms(.335,.335,.016,32),f,Ce(0,.417,0),K,"门畔·盆中土");for(const G of[.115,.39]){const B=p(new Vo(G<.2?.297:.365,.006,4,40),o.stoneDark,Ce(0,G,0),K,"门畔·陶盆弦纹");B.rotation.x=Math.PI/2}for(let G=0;G<12;G++){const B=G*2.39996,Y=.12+Ue(G,5)*.17;M(Math.cos(B)*Y,.432,Math.sin(B)*Y,.025+Ue(G,6)*.016,K,G)}return u.planters++,K}function w(z){const N=new ae;for(const[k,O]of[["position",3],["normal",3],["uv",2],["color",3]])z[k]&&N.setAttribute(k,new It(z[k],O));return N.setIndex(z.index),N}function S(z,N,k,O,K,G,B,Y){const W={points:z.map($=>$.toArray()),r0:N,r1:k,segments:O,parent:0},j=ja(W.points),J=Wa(j,W);return p(w(yu(J)),G,null,K,B,Y),{curve:j,rings:J}}function _(z,N,k,O,K,G,B){const Y=di(z.rings,N,k),W=dn(Qe(Y.radial,Pe(Y.tangent,.48))),j=Qe(Y.surface,Pe(Y.radial,-4e-4)),J={axis:W,roll:Math.PI+.55*Math.sin(k)},$=Bb(J),F=w(Hb(N%3,!1));F.scale(K/.062,O/.26,O/.26);const V=p(F,g,Ce(...j),G,"园趣·有叶柄的卷曲叶",B),ot=new Ee().makeBasis(Ce(...$.x),Ce(...$.y),Ce(...$.z));V.quaternion.setFromRotationMatrix(ot)}const L=y(Ul[0]),C=S([Ce(0,.39,0),Ce(.045,.65,-.045),Ce(-.075,.91,.035),Ce(-.11,1.17,.05),Ce(-.035,1.49,.02)],.058,.017,24,L,o.bark,"门畔·盆景主干");let E=0,P=0;for(let z=0;z<9;z++){const N=z*2.399963,k=.83+z%3*.21,O=.24+Ue(z,7)*.17,K=Ce(...C.curve.at(.36+z*.066)),G=Ce(Math.cos(N)*O-.08,k+.18,Math.sin(N)*O),B=S([K,K.clone().lerp(G,.42).add(Ce(0,.03,0)),G],.018,.005,12,L,o.bark,"门畔·盆景承枝");for(let Y=0;Y<5;Y++){const W=z*5+Y,j=N+Y*2.399963,J=Ce(...B.curve.at(.25+Y*.16)),$=J.clone().add(Ce(Math.cos(j)*(.12+Ue(W,8)*.1),.04+Ue(W,9)*.08,Math.sin(j)*(.12+Ue(W,10)*.1))),F=S([J,J.clone().lerp($,.5).add(Ce(0,.017,0)),$],.0043,.0012,8,L,o.bark,"门畔·盆景细枝");for(let V=0;V<4;V++)_(F,2+V*2,j+V*2.399963,.12+Ue(W+V,11)*.045,.044+Ue(W+V,12)*.014,L,V===3?"#8c9b60":"#677f48"),E++}}const A=y(Ul[1]);for(let z=0;z<6;z++){const N=z*2.399963,k=Math.cos(N)*(.09+z*.014),O=Math.sin(N)*(.09+z*.014),K=1.43+Ue(z,16)*.76,G=(z-2.5)*.035,B=new Ge;B.position.set(k,.399,O),B.rotation.z=G,A.add(B);const Y=F=>.025*(1-F)+.011*F,W=[[0,0],[Y(0),0]];for(let F=1;F<=8;F++){const V=F/9,ot=K*V,U=Y(V);W.push([U*1.006,ot-.026],[U*.985,ot-.011],[U*1.12,ot-.005],[U*1.12,ot+.004],[U*.99,ot+.014])}W.push([Y(1),K],[0,K]),b(W,l,Ce(0,0,0),B,"门畔·收分竹秆与连续竹节",12);const j=B.children[0],J=j.geometry.attributes.color,$=new Vt(z%2?"#718654":"#84965e");for(let F=0;F<J.count;F++)J.setXYZ(F,J.getX(F)*$.r,J.getY(F)*$.g,J.getZ(F)*$.b);for(let F=4;F<=8;F++){const V=K*F/9,ot=z*2.2+F*2.4,U=.26+Ue(z*9+F,19)*.15,st=Ce(Math.cos(ot)*U,V+.1+Ue(F,20)*.055,Math.sin(ot)*U),mt=S([Ce(0,V,0),Ce(Math.cos(ot)*U*.44,V+.07,Math.sin(ot)*U*.44),st],.0052,.0013,10,B,l,"门畔·竹枝","#677847");for(let ft=0;ft<5;ft++)_(mt,2+ft*2,ot+ft*2.399963,.19+Ue(z*10+ft,21)*.09,.027+Ue(ft,22)*.012,B,ft%2?"#6f8552":"#9baf72"),P++}u.bambooCulms++}function T(z,N,k){const O=[],K=[],G=[];for(let J=0;J<12;J++){const $=J/12,F=.019*(.55+.45*Math.sin(Math.PI*$))*Math.pow(1-$,.53);for(let V=0;V<=2;V++){const ot=V-1;O.push(ot*F+k*$*$,z*($-.13*$*$),N*$*$+.008*(1-Math.abs(ot))*Math.sin(Math.PI*$)),K.push(V/2,$)}if(J<11)for(let V=0;V<2;V++){const ot=J*3+V,U=ot+3;G.push(ot,U,ot+1,ot+1,U,U+1)}}const W=O.length/3;O.push(k,z*.87,N),K.push(.5,1);for(let J=0;J<2;J++)G.push(33+J,W,33+J+1);const j=new ae;return j.setAttribute("position",new It(O,3)),j.setAttribute("uv",new It(K,2)),j.setIndex(G),j.computeVertexNormals(),j}for(const[z,N]of Ah.entries()){const k=new Ge;k.name="临水·鸢尾与卵石",k.position.set(N.x,N.y,N.z),t.add(k);for(const[O,K]of qh(z).entries()){const G=K.x,B=K.z;for(let J=0;J<7;J++){const $=(J-3)*.011,F=(J-3)*.095,V=(.85-.11*Math.abs(J-3))*(.93+Ue(O*7+J,20+z)*.22),ot=p(T(V,.06+Ue(J,22)*.06,F),g,Ce(G+Math.cos(K.angle)*$,0,B-Math.sin(K.angle)*$),k,"临水·折脊鸢尾剑叶",J%2?"#778b54":"#506f4c");ot.rotation.y=K.angle}if(O%2)continue;const Y=.83+Ue(O,25+z)*.18,W=Ce(G+.047,Y,B+.025);x([Ce(G,0,B),Ce(G+.024,Y*.67,B),W],.007,l,k,"临水·鸢尾花茎","#677d4e"),b([[0,-.021],[.013,-.016],[.021,.006],[.015,.022],[0,.022]],l,W.clone(),k,"临水·鸢尾花托",10);const j=new Ge;j.position.copy(W).add(Ce(0,.019,0)),j.rotation.y=K.angle,j.scale.setScalar(.52+.17*Ue(O,77+z)),k.add(j);for(let J=0;J<6;J++){const $=K.angle+J*2.4,F=p(Wb(J>=3,$),l,Ce(0,0,0),j,"临水·鸢尾花瓣","#ffffff");F.rotation.set(.065*Math.cos($),J*Ic/3+(J<3?0:Math.PI/3)+.045*Math.sin($),.11*Math.sin($),"YXZ"),F.scale.set(.9+.16*Ue(J,178+O),.9+.2*Ue(O,112+J),.95+.12*Ue(O,J+z+95))}u.irisFlowers++}for(let O=0;O<12;O++){const K=O*2.399963,G=.43+Ue(O,31+z)*.13;M(Math.cos(K)*G,-.005,Math.sin(K)*G,.045+Ue(O,35+z)*.032,k,O+z*14)}}for(const[z,[N,k]]of[[-2.52,.88],[-2.72,-.47],[-3.5,14.7]].entries())for(let O=0;O<12;O++){const K=Ue(O,43+z)*Ic,G=Math.sqrt(Ue(O,47+z))*.37;let B=N+Math.cos(K)*G,Y=k+Math.sin(K)*G;if(z<2){const J=Math.floor(Y/.62)%2===0?0:.52,$=(F,V)=>V*Math.floor(F/V)+Xt.clamp(F-V*Math.floor(F/V),.026,V-.026);Y=$(Y,.62),B=$(B-J,1.04)+J}const W=z===2?c(Y,B):Il,j=p(Mu(O+z*14),l,Ce(B,W+4e-5,Y),z===2?t:n,"桃径·零落花瓣",O%3?"#ffe2e9":"#fffafa");j.scale.setScalar(.84+.38*Ue(O,71+z)),j.rotation.y=K,j.castShadow=!1,u.fallenPetals++}const q=new Ge;q.name="亭内·双人茶席细作",n.add(q),h(.43,.014,.32,-.6,1.442,-.7,o.darkWood,q,"茶席·承水底盘");const D=.32/8;for(let z=0;z<8;z++)h(.43,.013,D-.0032,-.6,1.4555,-.86+(z+.5)*D,o.wood,q,"茶席·沥水格栅");for(const z of[-.824,-.376])h(.018,.039,.356,z,1.4545,-.7,o.darkWood,q,"茶席·茶盘包边");for(const z of[-.869,-.531])h(.43,.039,.018,-.6,1.4545,z,o.darkWood,q,"茶席·茶盘包边");const R=S([Ce(-.99,1.49,-.49),Ce(-.99,1.63,-.49),Ce(-.985,1.82,-.51),Ce(-.91,1.99,-.49)],.004,.0017,24,q,o.bark,"茶席·瓶中枝");if(Yg({tea:q,add:p,lathe:b,box:h,tube:x,cutting:R,mats:o,porcelain:r,teaLiquid:m,accents:l}),b([[0,0],[.034,0],[.035,.009],[.045,.035],[.051,.061],[.052,.077],[.049,.096],[.039,.118],[.026,.146],[.02,.167],[.019,.2],[.022,.22],[.026,.229],[.025,.232],[.021,.233],[.018,.23],[.014,.19],[.021,.13],[.037,.06],[0,.02]],r,Ce(-.99,1.435,-.49),q,"茶席·一枝瓶",44),_(R,15,.53,.067,.016,q,"#92a976"),_(R,19,3.31,.062,.015,q,"#a0b779"),p(Kb(i),l,null,t,"汀岸·莎草与秋穗","#ffffff"),a&&i){const z=Gb(a,i,c);p(z.geometry,l,null,t,"庭草·碎花","#ffffff"),u.meadowFlowers=z.count}return u.teaObjects=7,u.bonsaiLeaves=E,u.bambooLeaves=P,u.hollowTeapotSpout=!0,t.userData.gardenCraft=u,u}const Oc=Array.from({length:8},(t,n)=>[n&1,n>>1&1,n>>2&1]),Vb=(t,n,e)=>Math.min(t,n)-Math.max(e-Math.abs(t-n),0)**2/(4*e);function Yb(t,n=.03){const e=t.filter(D=>D.parent<0||D.parent===0),o=e.map(D=>Wa(ja(D.points),D)),r=o.flatMap(D=>D.rings),s=.064,i=[0,1,2].map(D=>Math.floor(Math.min(...r.map(R=>R.center[D]-R.radius-s))/n)-2),a=[0,1,2].map(D=>Math.ceil(Math.max(...r.map(R=>R.center[D]+R.radius+s))/n)+2),c=a[0]-i[0]+1,u=a[1]-i[1]+1;a[2]-i[2]+1;const l=c*u,d=(D,R,z)=>D+R*c+z*l,f=D=>[D%c,Math.floor(D/c)%u,Math.floor(D/l)],m=(D,R,z)=>[(D+i[0]+.173)*n,(R+i[1]+.307)*n,(z+i[2]+.419)*n],g=new Map;for(const{rings:D}of o){const R=new Map;for(let z=0;z<D.length-1;z++){const N=D[z],k=D[z+1],O=Be(k.center,N.center),K=_o(O,O),G=Math.max(N.radius,k.radius)+s,B=[0,1,2].map(W=>Math.max(0,Math.floor((Math.min(N.center[W],k.center[W])-G)/n)-i[W])),Y=[0,1,2].map(W=>Math.min(a[W]-i[W],Math.ceil((Math.max(N.center[W],k.center[W])+G)/n)-i[W]));for(let W=B[2];W<=Y[2];W++)for(let j=B[1];j<=Y[1];j++)for(let J=B[0];J<=Y[0];J++){const $=(J+i[0]+.173)*n-N.center[0],F=(j+i[1]+.307)*n-N.center[1],V=(W+i[2]+.419)*n-N.center[2],ot=Math.max(0,Math.min(1,($*O[0]+F*O[1]+V*O[2])/K)),U=Math.hypot($-ot*O[0],F-ot*O[1],V-ot*O[2])-(N.radius+(k.radius-N.radius)*ot);if(U>s)continue;const st=d(J,j,W);U<(R.get(st)??s)&&R.set(st,U)}}for(const[z,N]of R)g.set(z,Vb(g.get(z)??s,N,.036))}const v=new Set,p=D=>g.get(D)??s;for(const[D,R]of g){if(R>=0)continue;const[z,N,k]=f(D);for(const[O,K,G]of Oc)z>=O&&N>=K&&k>=G&&v.add(d(z-O,N-K,k-G))}const h=[],x=[],b=[],M=[],y=new Map,w=Oc.map(([D,R,z])=>d(D,R,z)),S=[[0,1,3,7],[0,3,2,7],[0,2,6,7],[0,6,4,7],[0,4,5,7],[0,5,1,7]];for(const D of v){const R=w.map(O=>p(D+O));if(R.every(O=>O<0)||R.every(O=>O>=0))continue;const z=f(D),N=Oc.map(O=>m(z[0]+O[0],z[1]+O[1],z[2]+O[2])),k=(O,K)=>{const G=D+w[O],B=D+w[K],Y=G<B?`${G}:${B}`:`${B}:${G}`;if(y.has(Y))return y.get(Y);const W=R[O]/(R[O]-R[K]),j=Qe(N[O],Pe(Be(N[K],N[O]),W)),J=h.length/3;return h.push(...j),x.push(0,0,0),b.push((j[0]*.83+j[2]*.56)*2.6,j[1]/.9),y.set(Y,J),J};for(const O of S){const K=O.filter(F=>R[F]<0),G=O.filter(F=>R[F]>=0);if(!K.length||!G.length)continue;const B=F=>Pe(F.reduce((V,ot)=>Qe(V,N[ot]),[0,0,0]),1/F.length),Y=Be(B(G),B(K));let W;K.length===1?W=G.map(F=>k(K[0],F)):G.length===1?W=K.map(F=>k(F,G[0])):W=[k(K[0],G[0]),k(K[0],G[1]),k(K[1],G[1]),k(K[1],G[0])];const[j,J,$]=W.slice(0,3).map(F=>h.slice(F*3,F*3+3));_o(Xn(Be(J,j),Be($,j)),Y)<0&&W.reverse(),M.push(W[0],W[1],W[2]),W.length===4&&M.push(W[0],W[2],W[3])}}const _=Int32Array.from({length:h.length/3},(D,R)=>R);function L(D){let R=D;for(;_[R]!==R;)R=_[R];for(;_[D]!==D;){const z=_[D];_[D]=R,D=z}return R}for(let D=0;D<M.length;D+=3){const R=L(M[D]);_[L(M[D+1])]=R,_[L(M[D+2])]=R}const C=new Map;for(let D=0;D<_.length;D++){const R=L(D);C.set(R,(C.get(R)??0)+1)}const E=[...C].sort((D,R)=>R[1]-D[1])[0][0],P=new Int32Array(_.length).fill(-1),A=[],T=[],q=[];for(let D=0;D<_.length;D++)L(D)===E&&(P[D]=A.length/3,A.push(...h.slice(D*3,D*3+3)),T.push(...b.slice(D*2,D*2+2)));for(let D=0;D<M.length;D+=3)P[M[D]]>=0&&q.push(P[M[D]],P[M[D+1]],P[M[D+2]]);h.length=b.length=M.length=x.length=0;for(const D of A)h.push(D);for(const D of T)b.push(D);for(const D of q)M.push(D);for(let D=0;D<A.length;D++)x.push(0);for(let D=0;D<M.length;D+=3){const R=M[D]*3,z=M[D+1]*3,N=M[D+2]*3,k=Xn(Be(h.slice(z,z+3),h.slice(R,R+3)),Be(h.slice(N,N+3),h.slice(R,R+3)));for(const O of[R,z,N])for(let K=0;K<3;K++)x[O+K]+=k[K]}for(let D=0;D<x.length;D+=3){const R=dn(x.slice(D,D+3));x[D]=R[0],x[D+1]=R[1],x[D+2]=R[2]}return{position:h,normal:x,uv:b,index:M,scaffoldIds:e.map(D=>D.id),gridStep:n,removedComponents:C.size-1}}function Jb(t){const n=Yb(t.branches),e=new Set(n.scaffoldIds);return[{data:Zb(n,t.branches),young:!1,scaffold:!0},...t.branches.filter(o=>!e.has(o.id)).map(o=>({data:yu(Wa(ja(o.points),o)),young:o.r0<.012,branch:o.id}))]}function Zb(t,n){const e=n.filter(g=>t.scaffoldIds.includes(g.id)).map(g=>Wa(ja(g.points),g)),o=e.map(g=>g.rings.slice(0,-1).map((v,p)=>{const h=g.rings[p+1],x=Be(h.center,v.center);return{a:v,b:h,d:x,den:_o(x,x),i:p,count:g.rings.length-1,length:g.length}})),r=t.position.length/3,s=new Uint16Array(r),i=new Map;function a(g,v){let p=1/0,h=null,x=0,b=v;const M=v<0?o.length:v+1;for(let T=Math.max(0,v);T<M;T++)for(const q of o[T]){const D=q.a,R=q.b,z=q.d,N=g[0]-D.center[0],k=g[1]-D.center[1],O=g[2]-D.center[2],K=Math.max(0,Math.min(1,(N*z[0]+k*z[1]+O*z[2])/q.den)),G=D.radius+(R.radius-D.radius)*K,B=N-K*z[0],Y=k-K*z[1],W=O-K*z[2];if(B*B+Y*Y+W*W>(p+G)**2)continue;const j=Math.hypot(B,Y,W),J=Math.abs(j-G)+.06*j;J<p&&(p=J,h=q,x=K,b=T)}const{a:y,b:w,d:S,i:_,count:L,length:C}=h,E=Be(Be(g,y.center),Pe(S,x)),P=dn(Qe(Pe(y.n,1-x),Pe(w.n,x))),A=dn(Qe(Pe(y.q,1-x),Pe(w.q,x)));return{u:Math.atan2(_o(E,A),_o(E,P))/(2*Math.PI)+.5,v:(_+x)/L*C/.9,cost:p,branch:b}}for(let g=0;g<r;g++){const v=a(t.position.slice(g*3,g*3+3),-1);s[g]=v.branch,i.set(g*o.length+v.branch,v)}const c=[],u=[],l=[],d=[],f=new Map,m=e.map(g=>Math.max(1,Math.round(g.rings[0].radius*2*Math.PI/.42)));for(let g=0;g<t.index.length;g+=3){const v=t.index.slice(g,g+3),p=v.map(M=>s[M]),h=p[0]===p[1]||p[0]===p[2]?p[0]:p[1]===p[2]?p[1]:p[0],x=v.map(M=>{const y=M*o.length+h;return i.has(y)||i.set(y,a(t.position.slice(M*3,M*3+3),h)),i.get(y)}),b=Math.max(...x.map(M=>M.u))-Math.min(...x.map(M=>M.u))>.5;for(let M=0;M<3;M++){const y=v[M],w=x[M],S=b&&w.u<.5?1:0,_=(y*o.length+h)*2+S;f.has(_)||(f.set(_,c.length/3),c.push(...t.position.slice(y*3,y*3+3)),u.push(...t.normal.slice(y*3,y*3+3)),l.push((w.u+S)*m[h],w.v)),d.push(f.get(_))}}return{...t,position:c,normal:u,uv:l,index:d}}const Bi=new WeakMap,Xl=95e4;function $b(t,n,e,o=e,r=.055,s=n){Bi.set(t,{low:n,medium:o,high:e,diameter:r,far:s})}function Qb(t,n){return t>(n===2?24:32)?2:t>(n>=1?8:11)?1:0}function z6(t){return Bi.get(t)?.high??t.geometry}function ty(t,n=Xl){let e=n;const o=new Map;for(const r of[...t].sort((s,i)=>i.priority-s.priority||s.id-i.id)){let s=r.wanted;for(;s>0&&r.costs[s]>e;)s--;e-=r.costs[s],o.set(r.id,s)}return{result:o,used:n-e}}function ey(t){const n=[];let e=0,o=0;return t.traverse(r=>{if(!r.isGroup||!r.name.startsWith("桃树·"))return;const s=r.children.filter(i=>Bi.has(i));if(s.length){e++;for(const i of s){const a=Bi.get(i),c=i.boundingBox,u=[a.low,a.medium,a.high],l=f=>(f.index?.count??f.attributes.position.count)/3,d=u.map(f=>Math.max(0,l(f)-l(a.low))*i.count);n.push({id:n.length,group:r,mesh:i,box:c,v:a,costs:d,geometries:u,tier:0})}}}),{mirrorEntries:n.map(r=>({mesh:r.mesh,simple:r.v.far})),update(r,s,i=!1){let a=!1,c=0;const u=r.position,l=2*Math.tan(r.fov*Math.PI/360);for(const f of n){const m=f.group.position,g=f.box,v=u.x-m.x,p=u.y-m.y,h=u.z-m.z,x=Math.max(.2,Math.hypot(Math.max(g.min.x-v,0,v-g.max.x),Math.max(g.min.y-p,0,p-g.max.y),Math.max(g.min.z-h,0,h-g.max.z))),b=f.v.diameter*s/(l*x);f.distant=b<(i?f.distant?3.35:2.8:f.distant?5.05:4.1),f.wanted=Qb(b,f.tier),f.priority=f.v.diameter/x,c+=f.costs[f.wanted]}const d=c>Xl?ty(n):null;o=d?d.used:c;for(const f of n){const m=d?d.result.get(f.id):f.wanted,g=f.distant?f.v.far:f.geometries[m];g!==f.mesh.geometry&&(f.tier=m,f.mesh.geometry=g,a=!0)}return a},stats(){return{trees:e,distant:n.filter(r=>r.distant).length,nearDetail:n.filter(r=>r.tier>0).length,macroRegions:n.filter(r=>r.tier===2).length,extraTriangles:o,budget:Xl}}}}function Rr(t){const n=new ae;for(const[e,o]of[["position",3],["normal",3],["uv",2],["color",3]])t[e]&&n.setAttribute(e,new It(t[e],o));return n.setIndex(t.index),n}function ny(t,n,e){const o=new xo({name:"桃叶·叶柄与叶脉",vertexColors:!0,roughness:.68,side:ye,sheen:.2,sheenColor:new Vt("#b9c98a")}),r=new xo({name:"桃花·花萼五瓣与花蕊",color:16777215,vertexColors:!0,roughness:.77,side:ye,sheen:.32,sheenColor:new Vt("#f5c4c4")});for(const v of[o,r]){const p=v===r?"vec3(.139,.127,.101)":"vec3(.073,.118,.036)";v.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
        #ifdef USE_INSTANCING_COLOR
          vColor.rgb*=${as};
        #endif`),h.fragmentShader=h.fragmentShader.replace("#include <opaque_fragment>",`
        #if NUM_DIR_LIGHTS > 0
          float backLight=max(0.,-dot(normal,directionalLights[0].direction));
          outgoingLight+=diffuseColor.rgb*directionalLights[0].color*${p}*backLight;
        #endif
        #include <opaque_fragment>`)},v.customProgramCacheKey=()=>v.name+"-transmitted"}const s=[...Array.from({length:4},(v,p)=>Rr(hc(p,!1))),...Array.from({length:3},(v,p)=>Rr(pi(!1,p,!0)))],i=[...Array.from({length:4},(v,p)=>Rr(hc(p,!0))),...Array.from({length:3},(v,p)=>Rr(pi(!0,p)))],a=[...Array.from({length:3},(v,p)=>Rr(hc(p,"medium"))),i[3],...Array.from({length:3},(v,p)=>Rr(pi("medium",p)))];for(let v=0;v<s.length;v++){const p=s[v];p.computeBoundingBox();for(const h of[a[v],i[v]])h.computeBoundingBox(),p.boundingBox.union(h.boundingBox);p.boundingSphere=p.boundingBox.getBoundingSphere(new Tr)}const c=s.map((v,p)=>H3(p)),u=[o,o,o,o,r,r,r],l=new pt,d=new Ee,f=[new pt,new pt,new pt],m=[],g=n.clone();g.name="桃树·一年生枝",g.color.set("#9b6858"),g.roughness=.66,g.normalScale.multiplyScalar(.12);for(const v of bs){if(v.id==="east")continue;const p=BM(v),h=new Ge;h.name=`桃树·${v.id}`,h.userData.batchRegion=!0,h.position.set(v.x,v.y,v.z),t.add(h);let x=1/0;const b=(_,L)=>{const C=_.attributes.position;for(let E=0;E<C.count;E++){l.fromBufferAttribute(C,E),L&&l.applyMatrix4(L);const P=qa(v,l.x,l.y,l.z);if(x=Math.min(x,P),P<-1e-5)throw new Error(`Tree geometry crosses eave guard: ${v.id}`)}};for(const{data:_,young:L,scaffold:C}of Jb(p)){L&&g3(h,_);const E=Rr(_);b(E);const P=new me(E,L?g:n);P.name=C?"桃树·连续融合根颈与主枝":"桃树·收分细枝",P.castShadow=P.receiveShadow=!0,h.add(P)}const M=[];for(let _=0;_<4;_++)M.push({slot:_,batch:p.leaves.filter(L=>L.slot===_)});const y=[...p.flowers].sort((_,L)=>_.node[1]-L.node[1]),w=[];for(const _ of[y.slice(0,Math.ceil(y.length/2)),y.slice(Math.ceil(y.length/2))]){_.sort((C,E)=>C.node[2]-E.node[2]);const L=Math.ceil(_.length/2);w.push(_.slice(0,L),_.slice(L))}for(const _ of w)for(let L=0;L<3;L++)M.push({slot:4+L,batch:_.filter(C=>C.slot===L)});for(const{slot:_,batch:L}of M){if(!L.length)continue;const C=s[_],E=i[_],P=new ao(C,u[_],L.length);P.name=_>=4?["桃花·盛放","桃花·初绽","桃花·花蕾"][_-4]:_===3?"桃树·叶芽":`桃叶·嫩叶${_+1}`;const A=C.boundingBox,T=Math.hypot(Math.max(Math.abs(A.min.x),Math.abs(A.max.x)),Math.max(Math.abs(A.min.y),Math.abs(A.max.y)),Math.max(Math.abs(A.min.z),Math.abs(A.max.z)));L.forEach((q,D)=>{const R=Gg(q,_>=4);f[0].fromArray(R.x).multiplyScalar(q.scale),f[1].fromArray(R.y).multiplyScalar(q.scale),f[2].fromArray(R.z).multiplyScalar(q.scale),d.makeBasis(...f),d.setPosition(...q.node);const z=qa(v,...q.node)-T*q.scale;if(z<0)for(const N of[C,a[_],E])b(N,d);else x=Math.min(x,z);P.setMatrixAt(D,d),P.setColorAt(D,new Vt().setRGB(...q.color))}),$M(P),P.castShadow=P.receiveShadow=!0,P.computeBoundingBox(),P.computeBoundingSphere(),$b(P,C,E,a[_],_>=4?Yd:wu[_],c[_]),h.add(P)}const S={id:v.id,branches:p.branches.length,leaves:p.leaves.filter(_=>_.slot<3).length,leafBuds:p.leaves.filter(_=>_.slot===3).length,blossoms:p.flowers.filter(_=>_.slot<2).length,flowerBuds:p.flowers.filter(_=>_.slot===2).length,rejectedBranches:p.rejectedBranches,rejectedOrnaments:p.rejectedOrnaments,minimumEaveMargin:Number.isFinite(x)?x:null};m.push(S),e.branches+=S.branches,e.leaves+=S.leaves,e.blossoms+=S.blossoms}return m}function oy(t){const{x:n,z:e,dx:o,dz:r,radius:s}=os,i=Math.hypot(o,r),a=o/i,c=r/i,u=s+.15,l=(_,L)=>[n+_*a-L*c,e+_*c+L*a],d=66,f=26,m=(i+2*u)/d,g=2*u/f,v=[],p=[],h=[],x=[],b=[],M=Xt.smoothstep;for(let _=0;_<=f;_++)for(let L=0;L<=d;L++){const C=L*m-u,E=_*g-u,[P,A]=l(C,E),T=Math.hypot(Math.max(0,-C,C-i),E),q=.046*Math.sin(P*7+A*4)+.03*Math.sin(P*13-3*A)+.023*Math.cos(P*21+A*16),D=Math.max(0,T+q*.38),R=1-M(D,.014,s-.048),N=_r(t.height,P,A)-.071,k=Math.min(-.5,-.79+E*.24+q*.65),O=Math.max(0,k-N),K=N+R*(.78*O+.078*Math.sin(C*4.4+E*3.9)),G=.5+.25*Math.sin(5.3*P-4.1*A)+.25*Math.cos(7*P+1.3*A),B=(.86+.26*Rt(L,_+81)+q)*(.85+.27*G),Y=qu(P,A).map((j,J)=>Xt.lerp(j,[.217,.176,.105][J],R)*B),W=b.length;v.push(P,K,A),b.push(K),h.push(C/.415,(E+(K+.7)*.76)/.415),x.push(...Y),L&&_&&p.push(W-d-2,W-1,W-d-1,W-1,W,W-d-1)}function y(_,L){const C=_-n,E=L-e,P=(C*a+E*c+u)/m,A=(-C*c+E*a+u)/g,T=Math.floor(P),q=Math.floor(A),D=P-T,R=A-q,z=q*(d+1)+T,N=z+d+1,k=D+R<=1?b[z]*(1-D-R)+b[z+1]*D+b[N]*R:b[N+1]*(D+R-1)+b[N]*(1-D)+b[z+1]*(1-R);return Math.max(k,_r(t.height,_,L))}const w=[];for(let _=0;_<640&&w.length<167;_++){const L=Rt(_,251)*(i+1.09)-.545,C=(Rt(_,252)-.53)*1.61,[E,P]=l(L,C),A=.024+.155*Rt(_,253)**2*(C<0?1:.66);if(Math.hypot(Math.max(0,-L,L-i),C)+1.14*A>s-.015||w.some(N=>Math.hypot(E-N.x,P-N.z)<(A+N.radius)*.88+.008))continue;const T=y(E,P);if(T>-.46||T<-2.17)continue;const q={x:E,z:P,radius:A,base:T-A*1.32,top:T+A*.87,yaw:_*2.4,stretch:.59+.25*Rt(_,254),seed:Rt(_,255),phase:Rt(_,256)*6};w.push(q);const D=hh(q),R=v.length/3;v.push(...D.position),x.push(...D.color.map((N,k)=>N*(k%3===0?1.25:1.1)));const z=1.9*A;for(let N=0;N<b.length;N++){const k=Math.hypot(v[N*3]-E,v[N*3+2]-P)/z;if(k>1)continue;const O=.46+.54*M(k,.18,.94);for(let K=0;K<3;K++)x[3*N+K]*=O}h.push(...D.uv);for(const N of D.index)p.push(N+R)}const S=new ae;S.setIndex(p);for(const[_,L,C]of[["position",v,3],["color",x,3],["uv",h,2]])S.setAttribute(_,new It(L,C));return S.computeVertexNormals(),{geometry:S,height:y,stones:w.length}}const ys=Math.PI*2,kn=(t,n,e)=>new pt(t,n,e),sn=t=>new Vt(t),ry=t=>Math.min(1,Math.max(0,t)),oa=(t,n,e)=>Xt.smoothstep(t,n,e),ay=kn(0,1,0);function Wi(){const t=[],n=[],e=[],o=[];function r(a,c,u=0,l=0){return t.push(a.x,a.y,a.z),e.push(c.r,c.g,c.b),n.push(u,l),t.length/3-1}function s(a,c,u,l){o.push(a,c,u,a,u,l)}function i(){const a=new ae;a.setIndex(o);for(const[c,u,l]of[["position",t,3],["color",e,3],["uv",n,2]])a.setAttribute(c,new It(u,l));return a.computeVertexNormals(),a}return{v:r,quad:s,index:o,finish:i}}function sy(t){const n=document.createElement("canvas"),e=128;n.width=n.height=e;const o=n.getContext("2d"),r=o.createImageData(e,e);for(let i=0;i<e;i++)for(let a=0;a<e;a++){const c=(a+.5)/e,u=1-(i+.5)/e,l=2*c-1,d=Rt(i*e+a,517)-.5,f=(x,b)=>Math.exp(-Math.pow(Math.sin(x*Math.PI)*b,2)),m=f(l+.033*Math.sin(u*8)*l,16+23*u),g=f((l*6+.15*Math.sin(7*l+u*3))*Math.sqrt(u+.15),7),v=f(u*9-Math.abs(l)*.84+.13*Math.sin(9*l+u*8),8)*Math.min(1,u*3),p=t?.852+.12*m+.076*v+.054*g+.056*d+.046*Math.sin(l*5+u*8):.97-.055*g+.036*d,h=(i*e+a)*4;r.data[h]=255*p,r.data[h+1]=255*p*(t?1+.02*v:1-.15*g*u-.053*m),r.data[h+2]=255*p*(t?1-.21*m:1-.063*g*u),r.data[h+3]=255}o.putImageData(r,0,0);const s=new jn(n);return s.colorSpace=Sn,s.wrapS=ro,s.anisotropy=4,s.name=t?"荷叶·放射叶脉":"芙蕖·纵向丝脉",s}function Qf(t,n){const e=new Me({name:t,map:sy(n),vertexColors:!0,side:ye,roughness:n?.56:.75});return e.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <aomap_fragment>",`#include <aomap_fragment>
      #if NUM_DIR_LIGHTS > 0
        float thinLight=clamp(.15-dot(normal,directionalLights[0].direction),0.,1.);
        reflectedLight.indirectDiffuse+=directionalLights[0].color*diffuseColor.rgb*
          thinLight*${n?".063":".115"};
      #endif`)},e.customProgramCacheKey=()=>n?"veined-leaf-46":"cupped-bloom-46",e}function iy(){const{v:t,index:n,quad:e,finish:o}=Wi(),r=48,s=[.036,.12,.27,.44,.64,.81,.94,1],i=t(kn(0,0,0),sn("#dce49c"),.5,0);for(const[a,c]of s.entries())for(let u=0;u<=r;u++){const l=ys*u/r,d=c*(1+.035*Math.sin(3*l)+.028*Math.sin(7*l+1.3)-.043*Math.cos(l+.2)),f=Math.cos(16*l),m=.075*Math.sin(3*l)+.048*Math.sin(5*l+1.7)+.039*Math.cos(8*l),g=.17*c+.074*c*c+c**3*m+.021*f*c-.062*oa(c,.81,1)*(.5+.5*Math.cos(4*l)),v=sn("#568458").lerp(sn("#9cb451"),.13+.12*Math.cos(4*l+c*5)+.17*f).lerp(sn("#d2d995"),1-oa(c,0,.15)).lerp(sn("#a3b462"),.53*oa(c,.94,1)),p=t(kn(d*Math.cos(l),g,d*Math.sin(l)),v,.5+16*u/r,c);u!==0&&(a?e(p-r-2,p-r-1,p,p-1):n.push(i,p,p-1))}return o()}function t0(t,n,e,o,r){const{x:s,z:i,i:a}=n,c=2.4*a+(r?1.6:0),u=s*.982+.109*Math.cos(c),l=i*.982+.092*Math.sin(c),d=o(u,l)-.05,f=kn(u,d,l),m=kn(.098*Math.cos(c+1),0,.074*Math.sin(c+1)),g=(r?.009:.0082)*(.91+.19*Rt(a,17)),v=7;for(let p=0;p<=7;p++){const h=p/7,x=f.clone().lerp(e,h).addScaledVector(m,Math.sin(h*Math.PI));for(let b=0;b<v;b++){const M=ys*b/v,y=g*(1.21-.28*h),w=x.clone().add(kn(y*Math.cos(M),0,y*Math.sin(M))),S=sn("#47522b").lerp(sn("#91a044"),oa(w.y,-.46,.52)).multiplyScalar(.77+.22*(b%2)),_=t.v(w,S);p&&b&&t.quad(_-v-1,_-1,_,_-v),p&&b===v-1&&t.quad(_-v,_,_-b,_-v-b)}}return{x:u,y:d,z:l,depth:We-d}}function cy(t,n,e,o){const{open:r,span:s,i}=n,a=s*.5,c=r<.25?[5,5]:[8,7,5];for(const[u,l]of c.entries())for(let d=0;d<l;d++){const f=100*i+10*u+d,m=d*ys/l+i*2.39996+u*.436+.073*Rt(f,70),g=.942+.123*Rt(f,52),v=.91+.19*Rt(f,51),p=ry(r*1.09-.225*u),h=sn(i%3===0?"#ed6096":i%3===1?"#e8588c":"#fa82ab"),x=sn(u===0&&r<.3?"#92a44c":"#ffd998"),b=sn(r<.5?"#ffa9c6":u===2?"#fff2e9":"#ffe3ed"),M=(1-.125*u)*p*g,y=(1.17-.13*u-.82*p+.15*u*p)*g;for(let w=0;w<=8;w++){const S=w/8,_=Math.sin(Math.PI*S**1.18),L=(.017+.33*_**.63)*v*(1-.074*u)*(.62+.38*r),C=.081+M*S+(.205-.135*p)*Math.sin(S*Math.PI)-.125*(1-p)*S*S,E=.022*u+y*S+.046*Math.sin(Math.PI*S)-.052*p*S**4*(.4+Rt(f,54));for(let P=0;P<=(w===8?0:4);P++){const A=w===8?0:P*.5-1,T=A*A*_,q=C-.083*T,D=L*A+.057*S*S*Math.sin(f),R=E+.083*T+.017*Math.cos(3*A)*_+.068*A*_+.018*S*S*Math.cos(f*2),z=kn(q*Math.cos(m)-D*Math.sin(m),R,q*Math.sin(m)+D*Math.cos(m)).multiplyScalar(a).applyQuaternion(o).add(e),N=x.clone().lerp(b,oa(S,0,.38)).lerp(h,oa(S+.094*A*A,.41+.21*r,1)*(.76+.23*Rt(f,12))).multiplyScalar(.74+.26*oa(S,0,.57)),k=t.v(z,N,(A+1)/2,S);if(w===8)for(let O=k-5;O<k-1;O++)t.index.push(O,O+1,k);else w&&P&&t.quad(k-6,k-5,k,k-1)}}}return c.reduce((u,l)=>u+l,0)}function ly(){const{v:t,quad:n,index:e,finish:o}=Wi(),r=(a,c,u)=>kn(Math.cos(u)*a,c,Math.sin(u)*a);let s=0;for(const[a,c,u]of[[.103,-.015,"#a77623"],[.131,.197,"#edb623"],[.144,.226,"#ffe673"],[.12,.24,"#efc93e"]]){for(let l=0;l<16;l++)t(r(a,c,ys*l/16),sn(u));if(s)for(let l=0;l<16;l++){const d=s+l,f=s+(l+1)%16;n(d-16,d,f,f-16)}s+=16}const i=t(kn(0,.246,0),sn("#f3db51"));for(let a=0;a<16;a++)e.push(i,48+(a+1)%16,48+a);for(let a=0;a<10;a++){const c=r(.086*Math.sqrt(a/10),.25,2.39996*a),u=t(c,sn("#86542a"));for(let l=0;l<5;l++)t(c.clone().add(r(.016,-.006,ys*l/5)),sn("#bd8d21"));for(let l=0;l<5;l++)e.push(u,u+1+(l+1)%5,u+1+l)}for(let a=0;a<36;a++){const c=a*2.39996,u=.197+.095*Rt(a,791),l=r(u,.193+.088*Rt(a,39),c),d=r(.13,.042,c),f=r(.0064,0,c+Math.PI/2),m=sn("#ffc337"),g=t(d.clone().sub(f),m);t(l.clone().sub(f),sn("#fff081")),t(l.clone().add(f),sn("#ffe680")),t(d.clone().add(f),m),n(g,g+1,g+2,g+3);const v=t(l.clone().add(kn(0,.028,0)),sn("#fff8a8"));for(let p=0;p<4;p++)t(l.clone().add(r(.012,0,p*Math.PI/2)),sn("#ffad20"));for(let p=0;p<4;p++)e.push(v,v+1+(p+1)%4,v+1+p)}return o()}function uy(t,n,e){const o=new Ge;o.name="亭东·一汀荷香",t.add(o);const r=oy(n),s=new me(r.geometry,new Me({name:"浅滩·砂泥与砾石",vertexColors:!0,roughness:1,...e,normalScale:new Yt(.75,.75)}));s.receiveShadow=!0,o.add(s);const i=Wi(),a=Wi(),c=[];let u=0;const l=new Me({name:"莲蓬·花蕊",side:ye,vertexColors:!0,roughness:.72}),d=new ao(ly(),l,gi.filter(x=>x.open>.48).length),f=new ao(iy(),Qf("碧荷·叶盘",!0),xi.length),m=new Ee;function g(x,b){x.name=b,x.castShadow=x.receiveShadow=!0,o.add(x)}function v(x){return kn(x.x,We+x.rise,x.z)}let p=0;for(const x of gi){const b=v(x),M=new Eo().setFromAxisAngle(kn(1,0,.56*Math.sin(x.i)).normalize(),x.tilt);if(c.push(t0(a,x,b,r.height,!1)),u+=cy(i,x,b,M),x.open>.48){const y=x.span*.5;d.setMatrixAt(p,m.compose(b,M,kn(y,y,y))),d.setColorAt(p++,sn("#fff9e9"))}}for(const x of xi){const b=v(x),M=x.radius;c.push(t0(a,x,b,r.height,!0));const y=new Eo().setFromAxisAngle(ay,x.i*2.39996).multiply(new Eo().setFromAxisAngle(kn(1,0,0),x.tilt));f.setMatrixAt(x.i,m.compose(b,y,kn(M,M*(.77+.58*Rt(x.i,31)),M*.983))),f.setColorAt(x.i,sn(["#e5f7df","#cce7ef","#fffabe","#e1f5e4"][x.i%4]))}g(d,"金蕊与莲蓬"),g(f,"荷叶·放射叶脉");const h=new Me({vertexColors:!0,name:"荷梗·入泥",roughness:.77});return g(new me(a.finish(),h),"荷梗"),g(new me(i.finish(),Qf("芙蕖·叠瓣",!1)),"荷花"),{pebbles:r.stones,plants:gi.length,leaves:xi.length,petals:u,receptacles:p,roots:c}}const Sa=(t,n,e)=>Math.min(t,n)-Math.max(0,e-Math.abs(t-n))**2/(4*e),js=(t,n,e)=>-Sa(-t,-n,e);function Ih(t,n,e,o){const r=o*2.4;o===1&&(t+=.38*n-.14,e+=.22*n),o===2&&(t=-t+.21*n,e-=.14*n),t+=.075*Math.sin(3*n+r)+.045*Math.sin(6*e+2*n)-.08*n,e+=.107*Math.sin(t*4-.74*n+r)+.05*Math.sin(6*n);const s=(c,u,l,d,f,m)=>Math.hypot((t-c)/d,(n-u)/f,(e-l)/m)-1;let i=s(-.04,-.74,.01,.91,.47,.84);i=Sa(i,s(-.045,.04,.03,.67,.77,.62),.24),i=Sa(i,s(.27,.48,.085,.53,.41,.6),.16),i=Sa(i,s(-.34,-.04,-.12,.51,.44,.57),.15),o!==1&&(i=Sa(i,s(-.12,.64,-.06,.31,.43,.44),.14)),o!==2&&(i=Sa(i,s(-.61,.32,-.12,.24,.32,.4),.13));const a=(c,u,l,d,f)=>1-Math.hypot((t-c-f*e+.034*Math.cos(n*19))/l,(n-u-.11*e+.043*Math.sin(t*7))/d);return i=js(i,a(-.23,o===1?.14:-.15,.26,o===1?.34:.26,-.22)*.44,.125),o!==1&&(i=js(i,a(.34,.38,.168,.224,.31)*.43,.11)),o===1&&(i=js(i,a(.53,-.22,.29,.11,-.07)*.4,.065)),o||(i=js(i,a(.52,-.44,.155,.141,.13)*.35,.1)),i+=.082*Math.sin(t*18+n*5+r+Math.sin(7*e))*Math.cos(e*8-n*3)+.043*Math.sin(e*16+t*5)*Math.cos(n*15+r)+.033*Math.cos(t*31+n*20-e*9)+.054*Math.sin(n*11+t*3+r),i}function fy(t=0,n=23){return Oh(n,(e,o,r)=>Ih(e,o,r,t),t)}function Oh(t,n,e=0,o=!1){const r=2.8/t,s=o?4:0;t+=2*s;const i=t+1,a=[1,i,i*i],c=i**3,u=new Float32Array(c),l=new Int32Array(c).fill(-1),d=[],f=[],m=[],g=[],v=w=>(w-s)*r-1.4;for(let w=0;w<i;w++)for(let S=0;S<i;S++)for(let _=0;_<i;_++)u[_+i*S+i*i*w]=n(v(_),v(S),v(w));for(let w=0;w<(o?1:2);w++){const S=u.slice();for(let _=1;_<i-1;_++)for(let L=1;L<i-1;L++)for(let C=1;C<i-1;C++){const E=C+i*L+i*i*_;u[E]=.52*S[E]+.08*(S[E+1]+S[E-1]+S[E+i]+S[E-i]+S[E+i*i]+S[E-i*i])}}const p=Array.from({length:8},(w,S)=>(S&1)+(S>>1&1)*i+(S>>2)*i*i);let h;do{h=!1;for(let w=1;w<i-1;w++)for(let S=1;S<i-1;S++)for(let _=1;_<i-1;_++){const L=_+i*S+i*i*w;if(!(Math.abs(u[L])>.6)){for(let C=0;C<3;C++){const E=L+a[C],P=L+a[(C+1)%3],A=E+P-L;if(u[L]<0==u[A]<0&&u[E]<0==u[P]<0&&u[L]<0!=u[E]<0){const T=u[L]<0?u[L]>u[A]?L:A:u[E]>u[P]?E:P;u[T]=.018,h=!0}}if(o){let C=0,E=-1;for(let A=0;A<8;A++){const T=L+p[A];u[T]<0&&(C|=1<<A,(E<0||u[T]>u[E])&&(E=T))}const P=Math.min(C,255-C);(P===66||P===36||P===24||P===126)&&(u[E]=.018,h=!0)}}}}while(h);if(o){let w=0;for(let E=1;E<c;E++)u[E]<u[w]&&(w=E);const S=new Uint8Array(c),_=[w];S[w]=1;for(let E=0;E<_.length;E++)for(const P of a)for(const A of[_[E]-P,_[E]+P])!S[A]&&u[A]<0&&(S[A]=1,_.push(A));for(let E=0;E<c;E++)!S[E]&&u[E]<0&&(u[E]=.025);const L=new Int32Array(c);let C=1;S[0]=1;for(let E=0;E<C;E++){const P=L[E];for(const A of a)for(const T of[P-A,P+A])T>=0&&T<c&&!S[T]&&(S[T]=1,L[C++]=T)}for(let E=0;E<c;E++)S[E]||(u[E]=-.025)}const x=[];for(let w=0;w<8;w++)for(let S=0;S<3;S++)w&1<<S||x.push([w,S,p[w],p[w]+a[S]]);for(let w=0;w<i-1;w++)for(let S=0;S<i-1;S++)for(let _=0;_<i-1;_++){const L=_+i*S+i*i*w,C=u[L]<0;if(!p.some(D=>u[L+D]<0!==C))continue;let E=0,P=0,A=0,T=0;for(const[D,R,z,N]of x){const k=u[L+z],O=u[L+N];if(k<0==O<0)continue;const K=k/(k-O);E+=(D&1)+(R===0?K:0),P+=(D>>1&1)+(R===1?K:0),A+=(D>>2)+(R===2?K:0),T++}const q=l[L]=d.length/3;if(E=v(_+E/T),P=v(S+P/T),A=v(w+A/T),o)d.push(E,P,A);else{d.push(E*.5,(P+1)*.5,A*.5),m.push(E*.87+.34*A+.1*P,P*1.56+.24*A-.13*E);const D=.5+.5*Math.cos(14*E+P*3+Math.sin(A*8)),R=.5+.27*Math.sin(7*E-P*3)+.23*Math.sin(A*14+P*4+e),z=.62+.24*R+.12*D,N=Xt.smoothstep(R-.53*P,.58,1.02),k=new Vt("#cac6b9").lerp(new Vt("#69733e"),N).multiplyScalar(z);g.push(k.r,k.g,k.b)}for(let D=0;D<3;D++){if(u[L+a[D]]<0===C)continue;const R=a[(D+1)%3],z=a[(D+2)%3],N=l[L-R],k=l[L-z],O=l[L-R-z];if(Math.min(N,k,O)<0)throw Error("Open boundary in garden limestone");C?f.push(q,N,O,q,O,k):f.push(q,k,O,q,O,N)}}const b=new ae;if(o)return b.setAttribute("position",new It(d,3)),b.setIndex(f),b;for(const[w,S,_]of[["position",d,3],["uv",m,2],["color",g,3]])b.setAttribute(w,new It(S,_));b.setIndex(f),b.computeVertexNormals();const{normal:M,color:y}=b.attributes;for(let w=0;w<M.count;w++){const S=2*d[w*3],_=2*d[w*3+1]-1,L=2*d[w*3+2];let C=0;for(const P of[.13,.32,.51]){const A=Ih(S+P*M.getX(w),_+P*M.getY(w),L+P*M.getZ(w),e);C+=Math.min(1,Math.max(0,1-A/(P*1.55)))}const E=1-.17*C;y.setXYZ(w,y.getX(w)*E,y.getY(w)*E,y.getZ(w)*E)}return b}const cs=Object.freeze({x:4.96,z:1.29,yaw:1.055}),Ze=Math.sin,Fo=Math.cos,yi=Math.abs,e0=Math.sqrt,ss=Xt.smoothstep;function dy(t,n){const{x:e,z:o,yaw:r}=cs;return[e+t*Fo(r)+n*Ze(r),o-t*Ze(r)+n*Fo(r)]}const Dn=(t,n,e)=>Math.min(t,n)-Math.max(0,e-yi(t-n))**2/(4*e),Ro=(t,n,e)=>-Dn(-t,n,e);function n0(t,n,e){const o=t+.036*Ze(6.8*n-4*e)+.021*Ze(15*e+9*t-2*n)+.015*Fo(11*n+3*t),r=n-.18*ss(n,1.91,2.6)+.038*Ze(6*t+3*e)+.025*Fo(13*e+10*t+n)+.017*Ze(12*n-4*e),s=e+.038*Ze(4*n+8*t)+.022*Ze(10*n-5*t)+.026*Fo(11*t+9*e);function i(m,g,v,p,h,x,b=0,M=0){const y=yi((o-m-b*(r-g))/p),w=yi((r-g)/h),S=yi((s-v-M*(r-g))/x);return(.61*e0(y*y+w*w+S*S)+.39*Math.max(y,w,S)-1)*Math.min(p,h,x)}let a=i(.02,.08,-.02,1.41,.34,.52,.08);a=Dn(a,i(.34,.48,-.06,.55,.79,.44,-.26),.09),a=Dn(a,i(.16,1.22,-.06,.46,.83,.33,.13,-.14),.08),a=Dn(a,i(-.24,1.69,.005,.52,.52,.38,-.52,.14),.08),a=Dn(a,i(-.16,2.115,-.025,.34,.55,.32,.24),.06),a=Dn(a,i(-.48,2.165,.04,.21,.39,.27,.22,-.14),.06),a=Dn(a,i(.28,1.99,-.105,.245,.39,.24,-.25,.21),.062),a=Dn(a,i(.56,1.49,-.04,.297,.54,.31,.27,-.2),.055),a=Dn(a,i(-.58,1.12,.06,.205,.63,.27,.06,-.11),.072),a=Dn(a,i(-.82,.5,-.09,.43,.48,.39,-.15),.06),a=Dn(a,i(-1.003,.74,-.06,.303,.65,.31,.22,-.14),.065),a=Dn(a,i(-1.3,.45,.03,.168,.42,.258,.23,-.23),.06),a=Dn(a,i(-.48,.49,.139,.57,.35,.34,.43),.09),a=Dn(a,i(.95,.55,.115,.35,.55,.26,-.44),.065),a=Dn(a,i(1.26,.2,.05,.24,.29,.32,-.11),.045),a=Dn(a,i(.71,.98,.17,.207,.45,.18,.26),.045);function c(m,g,v,p,h,x,b){const M=r-g-x*s,y=o-m-h*s-b*M;return(e0((y/v)**2+(M/p)**2)-1)*Math.min(v,p)}a=Ro(a,c(-.253,1.119,.181,.364,.23,.075,.36),.053),a=Ro(a,c(.124,1.785,.107,.217,-.19,.02,-.52),.051),a=Ro(a,c(-.237,2.298,.201,.165,.54,-.16,.26),.038),a=Ro(a,i(.38,1.16,.31,.174,.345,.21,.57),.043),a=Ro(a,c(-.875,.637,.125,.143,.13,-.17,-.21),.038),a=Ro(a,i(.685,.594,.334,.205,.204,.178,.61),.045),a=Ro(a,i(-.245,.433,.412,.233,.129,.18,.26),.04),a=Ro(a,i(-.31,1.74,.381,.16,.28,.22,.44),.052),a=Ro(a,i(.063,.79,.395,.195,.26,.17,-.3),.043),a=Ro(a,i(-.48,.79,-.29,.33,.4,.16,.52),.047);const u=Ze(13*o-4.1*r+Ze(s*7)+.64*Fo(5*r+2*o)),l=Ze(29*o-5.5*r+1.28*Fo(9*s+r*5)+.42*Ze(11*r)),d=Ze(23*s+11*o+2.8*r+.48*Ze(r*8)),f=Ze(11*r+4.5*o-3*s+.66*Ze(8*o+3*s));return a+.065*Math.max(0,u)**4+.018*l+.018*d+.038*Math.max(0,f)**8+.014*Ze(o*49+r*19-s*37)*Fo(r*32-18*s)+.01*Ze(53*s+13*r)*Ze(39*o-7*r)}function hy(t=65){const i=Oh(t,(v,p,h)=>n0(v*1.25,p*1.225+1.135,h*.65),0,!0);i.scale(1.25,1.225,.65),i.translate(0,1.135,0),i.computeVertexNormals();const{position:a,normal:c}=i.attributes,u=[],l=[],d=new Vt("#313f45"),f=new Vt("#c6cdc8"),m=new Vt("#758451"),g=new Vt;for(let v=0;v<a.count;v++){const p=a.getX(v),h=a.getY(v),x=a.getZ(v),b=c.getX(v),M=c.getY(v),y=c.getZ(v);let w=0;for(const P of[.07,.156,.32]){const A=n0(p+P*b,h+P*M,x+P*y);w+=ss(1-A/P,.19,1.06)}w/=3;const S=Ze(11.11*h+3.5*p-3*x+.7*Ze(8*p)),_=Ze(20*p+6*x-5*h+Fo(13*x+4*h)),L=.47*Ze(45*p-12*x+13*h)+.36*Ze(26*x+22*h-14*p)+.17*Fo(66*h+53*p),C=ss(.45-.5*h+.42*M+.2*_+.18*L+.17*S+.17*w,-.04,.42),E=.61+.108*S+.091*_+.11*L+.216*M-.42*w;g.copy(d).lerp(f,ss(E,-.3,1.18)).lerp(m,.84*C).multiplyScalar((1-.64*w)*(.52+.48*ss(h,-.045,.39))),l.push(g.r,g.g,g.b),u.push(1.18*p-.73*x+.12*h,h*1.39+.4*x+.12*p)}return i.setAttribute("uv",new It(u,2)),i.setAttribute("color",new It(l,3)),i}const o0=new pt(0,1,0),Xs=(t,n,e=0)=>new pt(Math.cos(t)*n,e,Math.sin(t)*n);function py(t,n){const e=[],o=[],r=[],s=[],i=new Vt;function a(h,x,b){return e.push(h.x,h.y,h.z),i.set(x).multiplyScalar(b),o.push(i.r,i.g,i.b),e.length/3-1}function c(h,x){r.push(h,h+1,x,x,h+1,x+1)}let u=0,l=0;function d(h,x,b,M){const y=x<.65?11:18;for(let w=0;w<y;w++){const S=b*113+w,_=w*2.399963+M+.21*Rt(S,231),L=(w+.3)/y,C=x*(.21+.16*Rt(S,818))*(1-.11*L),E=x*(.092+.235*L)*(.77+.56*Rt(S,459)),P=x*(.004+.0047*Rt(S,721)),A=Rt(S,717),T=[7969106,11253605,9546316,6455365,4681798][w%5];let q;for(let D=0;D<=5;D++){const R=D*.2,z=R*C*(1.52-.61*R-.73*R*R*L),N=E*(.04+.96*R**1.49),k=h.clone().add(Xs(_+.18*A*R*R,N,z));if(D===5){r.push(q,q+1,a(k,T,1.04));break}const O=Xs(_+1.5708+.34*R,P*(.92-.5*R**3),.003*A),K=D===0?2901296:T,G=.29+.81*Math.sqrt(R),B=a(k.clone().sub(O),K,G);a(k.add(O),K,.72*G),D&&c(q,B),q=B}u++}}function f(h,x,b,M,y){for(let w=0;w<y;w++){const S=M+(w*2.39996%(Math.PI*1.14)-1.78)*.82,_=x*(.42+.21*Rt(b,w+237)),L=.46+.53*Rt(b,w+27),C=Xs(S,1),E=Xs(S+1.57,1),P=T=>h.clone().addScaledVector(C,_*T*(.29+.68*T)).addScaledVector(o0,_*(T*(1.72-1.09*T)*L+.04*Math.sin(5*T))).addScaledVector(E,_*.061*Math.sin(4.6*T));let A;for(let T=0;T<=10;T++){const q=T/10,D=P(q),R=(.0035-.0026*q)*x,z=a(D.clone().addScaledVector(E,-R),4937783,.65+.3*q);if(a(D.clone().addScaledVector(E,R),11516761,.64+.31*q),T&&c(A,z),A=z,!(T<2||T===10))for(const N of[-1,1]){const k=N<0?P(q-.1).lerp(D,.62):D,O=_*(.048+.165*Math.sin(Math.PI*(q-.03))**.92)*(1.04-.21*q),K=N*O,G=k.clone().addScaledVector(E,K).addScaledVector(C,_*(.053+.107*q));G.y+=O*(.15-.4*q);const B=k.clone().lerp(G,.41);B.y+=.013*x;const Y=[5801282,8429382,6654017,8824660][(b+w)%4],W=.57+.41*q,j=a(k,5532721,W*.8);a(B.clone().addScaledVector(C,-.032*_),Y,W*.79),a(B.clone().addScaledVector(o0,.009*x),10927983,W),a(B.addScaledVector(C,.043*_),Y,W),a(G,10008929,W+.08),r.push(j,j+1,j+2,j,j+2,j+3,j+1,j+4,j+2,j+2,j+4,j+3)}}l++}}const m=new mu(new pt,new pt(0,-1,0),0,3.4);t.updateWorldMatrix(!0,!1);const g=[[-1.58,.08,.84],[-1.55,.33,.69],[-1.31,.45,.92],[-1.13,.55,.64],[-.94,.58,.78],[-.68,.58,1],[-.45,.62,.76],[.18,.68,.7],[.4,.64,.93],[.6,.64,.68],[.84,.51,.74],[1.1,.44,.89],[1.39,.33,1],[1.51,.08,.94],[-1.18,-.47,1.05],[.24,-.62,.71],[.7,-.45,.88],[1.48,-.25,.87],[-.82,.63,.85,4],[.92,.57,.92,4],[-1.53,-.14,.9,4],[1.56,-.17,.9,4]],v=[...g,[-1.06,.22,.58,4],[-.62,.31,.4],[.59,.3,.53,3],[1.13,.2,.46],[-.1,.31,.46,3],[.25,.24,.42]];for(const[h,[x,b,M,y]]of v.entries()){let w;const S=h>=g.length;for(let L=0;L<25;L++){const C=.032*Math.sqrt(L),E=2.39996*L,[P,A]=dy(x+C*Math.cos(E),b+C*Math.sin(E));if(Math.hypot(P,A/.89)>5.99||Math.hypot(P,A)<4.31||s.some(q=>Math.hypot(P-q[0],A-q[2])<.093))continue;m.ray.origin.set(P,3.12,A);const T=m.intersectObject(t,!1)[0];if(S){if(!T||T.point.y<.12||T.point.y>1.05||T.face.normal.y<.61)continue;w=T.point.clone(),w.y-=.009}else{if(T||n(P,A,1)>-.045)continue;w=new pt(P,-.055,A)}break}if(!w)continue;s.push(w.toArray());const _=Math.PI/2-cs.yaw+(b<0?Math.PI:0)+(x<-.7?.53:x>.68?-.66:0);y?f(w,M,h,_,y):d(w,M,h,_)}const p=new ae;return p.setAttribute("position",new It(e,3)),p.setAttribute("color",new It(o,3)),p.setIndex(r),p.computeVertexNormals(),{geometry:p,metrics:{roots:s,blades:u,fronds:l,triangles:r.length/3}}}function Vs(t,n,e,o=!0){const r=t.attributes.position,s=[];for(let i=0;i<r.count;i++){const a=r.getX(i),c=r.getY(i),u=r.getZ(i),l=Math.sin(4*a+2*u+7*c+n),d=Xt.smoothstep(.6*l-c,.04,.84),f=new Vt(e).multiplyScalar(.62+.27*Rt(n,901)+.1*l);o&&f.lerp(new Vt("#657042"),d*.87),s.push(f.r,f.g,f.b)}return t.setAttribute("color",new It(s,3)),t}function my(t){const e=[],o=[],r=[];for(const[i,a]of[[.84,-1.24],[1,.36],[.95,.84],[.78,1]])for(let c=0;c<21;c++){const u=c*Math.PI*2/21,l=i*(.93+.059*Math.sin(3*u+t)+.042*Math.cos(6*u+.3*t)+.067*(Rt(t,c+41)-.5)),d=g=>Math.sign(g)*Math.abs(g)**(.64+.22*Rt(t,472)),f=l*d(Math.cos(u)),m=l*d(Math.sin(u));e.push(f,a+.051*Rt(c,t),m),o.push(f*.32+.091*a+.41*t,-m*.49+.143*a-.73*t)}for(let i=0;i<21;i++){const a=(i+1)%21;for(let c=0;c<3;c++){const u=c*21+i,l=c*21+a;r.push(u,u+21,l,l,u+21,l+21)}i>0&&i<20&&r.push(0,i,a,63,63+a,63+i)}const s=new ae;return s.setIndex(r),s.setAttribute("position",new It(e,3)),s.setAttribute("uv",new It(o,2)),s.computeVertexNormals(),s}function vy(t){const n=[],e=[],o=[];function r(u,l,d,f,m=1){const g=new Vt(f).multiplyScalar(m);return e.push(g.r,g.g,g.b),n.push(u,l,d),n.length/3-1}const s=u=>u*(1.68-1.17*u),i=u=>u*(.54+.45*u),a=t?9:14;for(let u=0;u<=a;u++){const l=u/a,d=i(l),f=s(l),m=.038*Math.sin(l*5);if(!t){const p=.0018+.081*Math.sin(Math.PI*l)**.85*(1.19-.34*l);for(let h=0;h<=8;h++){const x=h*.25-1,b=Math.abs(x),M=.5+.5*Math.cos(39*l-6*b),y=.021*b*b*Math.sin(4.7*l)+.009*Math.sin(l*17+3*x)*b*b,w=(.013*(1-b)+.004*M+y)*Math.sin(Math.PI*l),S=h===4?"#94aa62":h===0||h===8?"#83a651":"#528041",_=r(d+.022*b*b*Math.sin(l*5),f+w,m+x*p,S,(.42+.53*l)*(.78+.29*M));u&&h&&o.push(_-10,_-9,_-1,_-9,_,_-1)}continue}const g=.009-.006*l,v=r(d,f,m-g,"#90a54d",.46+.54*l);if(r(d,f+.003*Math.sin(l*Math.PI),m,"#a5b96b",.41+.59*l),r(d,f+.024*g,m+g,"#728c4c",.47+.53*l),u)for(let p=0;p<2;p++)o.push(v+p-3,v+p-2,v+p,v+p-2,v+p+1,v+p);if(!(!u||u===a))for(const p of[-1,1]){const h=(.037+Math.sin(Math.PI*l**.75)*.135)*(p===1?1:.91),x=r(d+.013,f+.019,m+p*h*.47,"#65803d",.64+.42*l);r(d+.047,f+.034,m+p*h*.44,"#96b950",.7+.3*l),r(d+.082,f+.009,m+p*h*.4,"#516f32",.7+.3*l),r(d+.096,f-.025,m+p*h,"#82a84e",.81+.19*l),o.push(v+1,x,x+1,v+1,x+1,x+2,x,x+3,x+1,x+1,x+3,x+2)}}const c=new ae;return c.setIndex(o),c.setAttribute("position",new It(n,3)),c.setAttribute("color",new It(e,3)),c.computeVertexNormals(),c}function gy(t,n,e,o,r=zh){const s=new Me({name:"山石·青灰石灰岩",vertexColors:!0,...n.crag??{...n.stone,map:pM()},roughness:.98,normalScale:new Yt(.9,.9)}),i=new Me({name:"蕨草·林下叶",side:ye,vertexColors:!0,roughness:.94}),a=["亭畔","月门庭"].map(T=>{const q=new Ge;return q.name=T,t.add(q),q}),c=new Me({name:"汀步·旧青石",vertexColors:!0,...n.stone,roughness:1,normalScale:new Yt(.89,.89)});function u(T,q,D,R,z,N,k,O,K=s){const G=new me(T,K);G.position.set(q,D,R),G.scale.set(z,N,k),G.rotation.y=O,G.castShadow=G.receiveShadow=!0,a[+(R>8)].add(G)}for(const[T,q,D,R,z,N,k]of Bl)k!==2&&u(fy(k,[30,24][k]),T,r(q,T)-.04,q,D,R,z,N);const l=hy(),d=a[0];d.name="相依峰";const f=new me(l,s);f.position.set(cs.x,0,cs.z),f.rotation.y=cs.yaw,f.castShadow=f.receiveShadow=!0,d.add(f);const m={triangles:l.index.count/3,position:f.position.toArray()};l.computeBoundingBox(),m.height=l.boundingBox.max.y;const g=[],v=["#b2b2a9","#979e98","#c3bbab","#97978c"];let p=0;for(const[T,[q,D,R,z,N,k]]of Wl.entries()){const O=r(D,q);u(Vs(Fa(1,T+480,1),T,v[T%4]),q,O+z*.19,D,R,z,N,k);const K=T*2.39996;for(let G=0;G<4;G++){const B=K+.72*G,Y=.038+.105*Rt(T,G+831),W=q+Math.cos(B)*R*1.08,j=D+Math.sin(B)*N*1.17;D<8&&Math.hypot(W,j/.89)>5.91||(u(Vs(Fa(1,T*4+G,0),T*4+G,v[(T+G)%4]),W,r(j,W)+.004,j,Y*1.3,Y*.81,Y,B),p++)}for(const G of[-1,1]){const B=K+G*.97,Y=Math.cos(B)*R*1.07,W=Math.sin(B)*N*1.07,j=q+Y*Math.cos(k)+W*Math.sin(k),J=D+W*Math.cos(k)-Y*Math.sin(k);D<8&&(Math.hypot(j,J/.89)>5.68||Math.abs(j)<1.44)||g.push([j,J,.32+.26*Rt(T,941+G),Math.atan2(J-D,j-q)])}}for(const[T,[q,D,R,z,N,k]]of jl.entries())u(Vs(my(T),T,"#b6b5a5"),q,r(D,q)-.022,D,R,z,N,k,c);const[h,x,b,M,y,w]=Rh,S=(T,q,D,R,z,N)=>{const k=Yo(D,R,z,.018);u(Vs(k,7880+N,"#bbb7a9",N!==0),h+T*Math.cos(w),q,x-T*Math.sin(w),1,1,1,w,c)};S(0,.392-M/2,b*2,M,y*2,0);for(const T of[-1,1])S(T*.706,.07,.27,.356,.464,T),S(T*.706,-.048,.39,.089,.562,T+3);const _=Ch({children:a.flatMap(T=>T.children)},()=>!0),L=(T,q,D=0)=>Math.max(e(T,q,D),_(T,q,D)),C=py(f,L),E=new me(C.geometry,i);E.castShadow=E.receiveShadow=!0,d.add(E),m.planting=C.metrics;let P=0,A=0;for(const T of[!0,!1])for(const q of a){const D=[];for(const[z,[N,k,O,K]]of g.entries()){if(q!==a[+(k>8)]||T!==(z%3===0))continue;let G=N,B=k;for(let W=0;W<6&&L(G,B)>r(B,G);W++)G+=.056*Math.cos(K),B+=.056*Math.sin(K);if(L(G,B)>r(B,G)||(B>8?Hi(G,B,o)<1.21:Math.hypot(G,B/.89)>5.66))continue;const Y=D.length;for(let W=0;W<(T?5:6);W++){const j=z*17+W,J=O*(1.04+.49*Rt(j,773)),$=new Ha;$.position.set(G,r(B,G)-.013,B);const F=K+((W*2.399+1.8)%4.45-2.22);$.rotation.set(.16*Rt(j,780),-F,.72*Rt(j,778)-.22,"YXZ"),$.scale.set(J,J*(.82+.51*Rt(j,775)),J),$.updateMatrix();let V=!0;for(let ot=1;ot<=7;ot++){const U=ot/7,st=new pt(U*(.54+.45*U),U*(1.68-1.17*U),.038*Math.sin(U*5)).applyMatrix4($.matrix);if(L(st.x,st.z)>st.y-.025){V=!1;break}}V&&D.push({matrix:$.matrix,id:j})}D.length>Y&&A++}if(!D.length)continue;const R=new ao(vy(T),i,D.length);D.forEach(({matrix:z,id:N},k)=>{R.setMatrixAt(k,z),R.setColorAt(k,new Vt().setRGB(.81+.44*Rt(N,19),.84+.28*Rt(N,24),.82+.48*Rt(N,37)))}),R.name=q.name+(T?"·凤尾蕨":"·玉簪叶"),R.receiveShadow=!0,q.add(R),P+=D.length}return{rockery:m,peaks:Bl.length,rocks:Wl.length,steps:jl.length,benches:1,chips:p,planting:A,fronds:P}}function Vl(t){const n=new ae;for(const[e,o]of[["position",3],["normal",3],["uv",2]])n.setAttribute(e,new It(t[e],o));return t.index&&n.setIndex(t.index),n.computeBoundingBox(),n.computeBoundingSphere(),n}function xy({mesh:t,mats:n,garden:e}){const{stones:o,beds:r}=Dp();let s=0;for(const i of o){const a=t(Vl(Nu(i.x0,i.x1,i.t0,i.t1,i)),n.stone,null,e);a.name="石桥·通宽错缝拱腹券石",a.userData.surfaceSeed=19e4+s++}for(const i of r){const a=t(Vl(Nu(i.x0,i.x1,i.t0,i.t1,i)),n.stoneDark,null,e);a.name="石桥·退缝承托灰床",a.userData.surfaceSeed=19e4+s++}return{vaultStones:o.length,vaultBeds:r.length}}function My(){return Vl(qp())}function by(){const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d"),o=e.createImageData(128,128);for(let s=0;s<128;s++)for(let i=0;i<128;i++){const a=Pp(i/127,1-s/127),c=Math.round(255*(a<=.0031308?a*12.92:1.055*Math.pow(a,1/2.4)-.055)),u=(s*128+i)*4;o.data.set([c,c,c,255],u)}e.putImageData(o,0,0);const r=new jn(n);return r.name="悬灯·纸罩透光分布",r.colorSpace=Sn,r.wrapS=ro,r}const go=Object.freeze({length:14.4,beam:4.1,draft:.56,x:21,z:-22,yaw:.91}),ua=2*Math.PI,Ar=(t,n=0,e=1)=>Math.max(n,Math.min(e,t)),ke=(t,n,e)=>t+(n-t)*e,Bn=(t,n)=>t.map((e,o)=>e+n[o]),fn=(t,n)=>t.map((e,o)=>e-n[o]),no=(t,n)=>t.map(e=>e*n),Co=(t,n)=>t.reduce((e,o,r)=>e+o*n[r],0),Mo=(t,n)=>[t[1]*n[2]-t[2]*n[1],t[2]*n[0]-t[0]*n[2],t[0]*n[1]-t[1]*n[0]],Fn=t=>no(t,1/(Math.hypot(...t)||1)),Ir=[[-7.2,.42,.76,.24],[-6.5,1.05,.7,-.12],[-5.3,1.63,.62,-.4],[-3.8,1.94,.57,-.54],[-1.8,2.05,.56,-.56],[.5,2.05,.57,-.56],[2.8,1.92,.61,-.52],[4.7,1.49,.71,-.34],[6.1,.84,.86,-.05],[7.2,.105,1.02,.44]];function Nc(t,n){let e=0;for(;e<Ir.length-2&&t>Ir[e+1][0];)e++;const o=Ir[e],r=Ir[e+1],s=Ir[Math.max(0,e-1)],i=Ir[Math.min(Ir.length-1,e+2)],a=r[0]-o[0],c=Ar((t-o[0])/a),u=(r[n]-s[n])/(r[0]-s[0]),l=(i[n]-o[n])/(i[0]-o[0]),d=(2*c**3-3*c*c+1)*o[n]+(c**3-2*c*c+c)*a*u+(-2*c**3+3*c*c)*r[n]+(c**3-c*c)*a*l;return Ar(d,Math.min(o[n],r[n]),Math.max(o[n],r[n]))}function qr(t){return{width:Nc(t,1),sheer:Nc(t,2),keel:Nc(t,3)}}const To=[0,.08,.18,.29,.41,.53,.65,.77,.89,1],r0=[.5,.65,.77,.86,.925,.965,.99,1.004,1.008,1];function ra(t,n,e=1){const{width:o,sheer:r,keel:s}=qr(t);let i=0;for(;i<To.length-2&&n>To[i+1];)i++;const a=ke(r0[i],r0[i+1],Ar((n-To[i])/(To[i+1]-To[i])));return[t,ke(s,r,n),e*o*a]}function Zn(t,n=0){const{width:e,sheer:o}=qr(t);return o+.045*(1-Ar(Math.abs(n)/e))}function Bo(t,n={heave:0,pitch:0,roll:0}){let[e,o,r]=t;const s=Math.cos(n.pitch),i=Math.sin(n.pitch),a=Math.cos(n.roll),c=Math.sin(n.roll);[e,o]=[s*e-i*o,i*e+s*o],[o,r]=[a*o-c*r,c*o+a*r];const u=Math.cos(go.yaw),l=Math.sin(go.yaw);return[go.x+u*e+l*r,We+n.heave+o,go.z-l*e+u*r]}function Gc(t){const n=(a,c)=>{const u=Bo([a,0,c]);return xu(u[0],u[2],t).height-We};let e=0;for(const a of[-5,-2.5,0,2.5,5])for(const c of[-1.25,0,1.25])e+=n(a,c)/15;const o=(n(5,-1)+n(5,1))*.5,r=(n(-5,-1)+n(-5,1))*.5;let s=0,i=0;for(const a of[-3,0,3])s+=n(a,1.45)/3,i+=n(a,-1.45)/3;return{heave:e,pitch:Math.atan2(o-r,10),roll:-Math.atan2(s-i,2.9)}}const Yl=Object.freeze({hull:"#695041",deck:"#a47a5e",trim:"#634b3b",frame:"#a06d50",panel:"#785943",roof:"#506b63",roofEdge:"#405a50",brass:"#a38a55",iron:"#434a45",rope:"#9b8060",linen:"#e2d4b8",paper:"#ead8a6",ceramic:"#b8c8bd",seal:"#965448"});class bo{constructor(){this.position=[],this.uv=[],this.color=[],this.index=[],this.smoothPairs=[]}vertex(n,e=[0,0],o=[1,1,1]){const r=this.position.length/3;return this.position.push(...n),this.uv.push(...e),this.color.push(...o),r}tri(n,e,o){this.index.push(n,e,o)}quad(n,e,o,r){this.tri(n,e,o),this.tri(n,o,r)}append(n){const e=this.position.length/3;this.position.push(...n.position),this.uv.push(...n.uv),this.color.push(...n.color);for(const o of n.index)this.index.push(e+o);for(const[o,r]of n.smoothPairs??[])this.smoothPairs.push([e+o,e+r])}normals(){const n=new Float64Array(this.position.length);for(let e=0;e<this.index.length;e+=3){const o=this.index[e],r=this.index[e+1],s=this.index[e+2],i=c=>this.position.slice(c*3,c*3+3),a=Mo(fn(i(r),i(o)),fn(i(s),i(o)));for(const c of[o,r,s])for(let u=0;u<3;u++)n[c*3+u]+=a[u]}for(let e=0;e<n.length;e+=3){const o=Math.hypot(n[e],n[e+1],n[e+2])||1;for(let r=0;r<3;r++)n[e+r]/=o}return Array.from(n)}result(){const n=this.normals();for(const[e,o]of this.smoothPairs){const r=Fn(Bn(n.slice(e*3,e*3+3),n.slice(o*3,o*3+3)));n.splice(e*3,3,...r),n.splice(o*3,3,...r)}return{position:this.position,uv:this.uv,color:this.color,index:this.index,normal:n}}}const ws=Array.from({length:97},(t,n)=>ke(-7.2,7.2,n/96));function yy(t,n=.003){const e=new Set([0,t.length-1]);function o(r,s){const i=fn(t[s],t[r]),a=Co(i,i)||1;let c=0,u=-1;for(let l=r+1;l<s;l++){const d=Math.hypot(...fn(t[l],Bn(t[r],no(i,Ar(Co(fn(t[l],t[r]),i)/a)))));d>c&&(c=d,u=l)}c>n&&(e.add(u),o(r,u),o(u,s))}return o(0,t.length-1),[...e].sort((r,s)=>r-s).map(r=>t[r])}const fo=t=>[t,t,t];function wy(){const t=new bo;let n=[];for(const o of ws){const{sheer:r}=qr(o),s=[],i=(a,c)=>{const u=1-.27*(1-Ar((a[1]+.14)/.36)),l=.94+.025*Math.sin(o*2.1+c*5.1);s.push(t.vertex(a,[c,o/2],fo(u*l)))};i([o,r+.045,0],0);for(const a of[...To].reverse())i(ra(o,a,1),(1-a)*2.6+.12);for(const a of To)i(ra(o,a,-1),2.9+a*2.6);n.push(s)}const e=n[0].length;for(let o=0;o<n.length-1;o++)for(let r=0;r<e;r++)t.quad(n[o][r],n[o][(r+1)%e],n[o+1][(r+1)%e],n[o+1][r]);for(const o of[0,n.length-1]){const r=ws[o],{keel:s,sheer:i}=qr(r),a=t.vertex([r,(s+i)*.5,0],[.5,.5],fo(.88));for(let c=0;c<e;c++){let u=n[o][c],l=n[o][(c+1)%e];o===0?t.tri(a,l,u):t.tri(a,u,l)}}return t}function Za(t,n,e=[1,0,0],o=[1,1,1],r=0){const s=new bo,i=Fn(e),a=Math.abs(i[1])>.95?[0,0,1]:[0,1,0],c=Fn(Mo(i,a)),u=Mo(c,i),l=[i,u,c],d=n.indexOf(Math.max(...n)),f=l[d],m=p=>Bn(t,Bn(no(i,p[0]),Bn(no(u,p[1]),no(c,p[2])))),g=(p,h)=>{const x=Co(p,f);if(Math.abs(Co(h,f))>.95)return[Co(p,l[(d+1)%3])/.22+.5,Co(p,l[(d+2)%3])/.22+.5];const b=Fn(Mo(h,f));return[Co(p,b)/.22+.5,x/2+.5]};if(r>0){const p=ph(...n,r);for(let h=0;h<p.position.length;h+=3){const x=p.position.slice(h,h+3),b=m(x),M=Fn(fn(m(p.normal.slice(h,h+3)),t));s.vertex(b,g(fn(b,t),M),o)}return s.index.push(...p.index),s}const v=[[-1,-1,-1],[-1,-1,1],[-1,1,-1],[-1,1,1],[1,-1,-1],[1,-1,1],[1,1,-1],[1,1,1]];for(const p of[[0,2,3,1],[4,5,7,6],[0,1,5,4],[2,6,7,3],[0,4,6,2],[1,3,7,5]]){const h=p.map(M=>m(v[M].map((y,w)=>y*n[w]/2))).reverse(),x=Fn(Mo(fn(h[1],h[0]),fn(h[2],h[0]))),b=h.map(M=>s.vertex(M,g(fn(M,t),x),o));s.quad(...b)}return s}function Sy(t,n,e,o=8,r=e,s=[1,1,1]){return Nh([t,n],[e,r],o,s)}function Nh(t,n,e=8,o=[1,1,1]){const r=new bo,s=[];let i=0,a=null;const c=Math.hypot(...fn(t[0],t.at(-1)))<1e-8;c&&(t=t.slice(0,-1));for(let u=0;u<t.length;u++){const l=t[u],d=Fn(fn(t[c?(u+1)%t.length:Math.min(u+1,t.length-1)],t[c?(u+t.length-1)%t.length:Math.max(0,u-1)])),f=Math.abs(d[1])>.9?[0,0,1]:[0,1,0],m=a?fn(a,no(d,Co(a,d))):Mo(d,f);a=Fn(Math.hypot(...m)>1e-4?m:Mo(d,f));const g=Mo(d,a),v=Array.isArray(n)?n[u]:n,p=[];u&&(i+=Math.hypot(...fn(l,t[u-1])));for(let h=0;h<=e;h++){const x=h*ua/e;p.push(r.vertex(Bn(l,Bn(no(a,v*Math.cos(x)),no(g,v*Math.sin(x)))),[h/e*v*ua/.22,i/2],o))}r.smoothPairs.push([p[0],p[e]]),s.push(p)}for(let u=0;u<s.length-(c?0:1);u++)for(let l=0;l<e;l++){const d=(u+1)%s.length;r.quad(s[u][l],s[u][l+1],s[d][l+1],s[d][l])}for(const u of c?[]:[0,s.length-1]){const l=r.vertex(t[u],[.5,.5],o),d=s[u].slice(0,e).map(f=>r.vertex(r.position.slice(f*3,f*3+3),r.uv.slice(f*2,f*2+2),o));for(let f=0;f<e;f++){const m=d[f],g=d[(f+1)%e];u===0?r.tri(l,g,m):r.tri(l,m,g)}}return r}function Gh(t,n=4){const e=[];for(let o=0;o<t.length-1;o++){const r=t[Math.max(0,o-1)],s=t[o],i=t[o+1],a=t[Math.min(t.length-1,o+2)];for(let c=0;c<n;c++){const u=c/n,l=u*u,d=l*u;e.push(s.map((f,m)=>.5*(2*f+(-r[m]+i[m])*u+(2*r[m]-5*f+4*i[m]-a[m])*l+(-r[m]+3*f-3*i[m]+a[m])*d)))}}return e.push(t.at(-1)),e}function _y(t){const n=Gh(t,5),e=new bo,o=[],r=[],s=20;for(let i=0;i<n.length;i++){const a=i/(n.length-1),c=Fn(fn(n[Math.min(n.length-1,i+1)],n[Math.max(0,i-1)])),u=Fn(Mo(c,[0,0,1])),l=Mo(c,u),d=ke(.037,.02,a)+.003*Math.sin(a*Math.PI),f=d-.0045,m=g=>Array.from({length:s},(v,p)=>{const h=p*ua/s;return e.vertex(Bn(n[i],Bn(no(u,g*Math.cos(h)),no(l,g*Math.sin(h)))),[p/s,a])});o.push(m(d)),r.push(m(f))}for(let i=0;i<n.length-1;i++)for(let a=0;a<s;a++){const c=(a+1)%s;e.quad(o[i][a],o[i][c],o[i+1][c],o[i+1][a]),e.quad(r[i][c],r[i][a],r[i+1][a],r[i+1][c])}for(let i=0;i<s;i++){const a=(i+1)%s;e.quad(o[0][a],o[0][i],r[0][i],r[0][a]),e.quad(o.at(-1)[i],o.at(-1)[a],r.at(-1)[a],r.at(-1)[i])}return e}function Ly(t,n,e,o,r,s){const i=new bo,a=[],c=32,u=Math.min(.085,r*.23),l=[[0,.91],[.15,.99],[.4,1],[.68,.985],[.88,.94],[1,.83]];for(const[d,f]of l){const m=[];for(let g=0;g<c;g++){const v=g*ua/c,p=Math.cos(v),h=Math.sin(v),x=(Math.sign(p)*(o/2-u)+u*p)*f,b=(Math.sign(h)*(r/2-u)+u*h)*f;m.push(i.vertex([t+x,n+s*d,e+b],[x/.22+.5,b/.22+.5],fo(.92+.08*d)))}a.push(m)}for(let d=0;d<a.length-1;d++)for(let f=0;f<c;f++)i.quad(a[d][f],a[d+1][f],a[d+1][(f+1)%c],a[d][(f+1)%c]);for(const d of[0,a.length-1]){const f=i.vertex([t,n+s*l[d][0]+(d?s*.045:0),e],[.5,.5]);for(let m=0;m<c;m++){const g=a[d][m],v=a[d][(m+1)%c];d===0?i.tri(f,g,v):i.tri(f,v,g)}}return i}function a0(t,n,e){const o=new bo,r=[],s=[[0,.66],[.13,.72],[.37,.8],[.69,.91],[1,1]],i=[[1,.65],[.65,1],[-.65,1],[-1,.65],[-1,-.65],[-.65,-1],[.65,-1],[1,-.65]];for(const[a,c]of s){const u=Bn(t,no(fn(n,t),a)),l=.025*Math.sin(Math.PI*a),d=i.map(([f,m],g)=>o.vertex([u[0]+f*e*c/2,u[1],u[2]+m*e*c/2+l],[g/8,a*.22]));r.push(d)}for(let a=0;a<r.length-1;a++)for(let c=0;c<8;c++)o.quad(r[a][c],r[a+1][c],r[a+1][(c+1)%8],r[a][(c+1)%8]);for(const a of[0,r.length-1]){const c=o.vertex(a?n:t,[.5,.5]);for(let u=0;u<8;u++){const l=r[a][u],d=r[a][(u+1)%8];a===0?o.tri(c,l,d):o.tri(c,d,l)}}return o}function Cy(t,n){const e=n*.89,o=Zn(t,e)+.017,r=o+.415;return{x:t,z:e,sign:n,y:o,seat:r,length:1.3,depth:.5,backZ:n*1.125,backTopZ:n*1.205,backTop:r+.53,feet:[-.49,.49].flatMap(s=>[-.174,.174].map(i=>{const a=t+s,c=e+i;return{foot:[a,Zn(a,c)+.014,c],head:[t+s*.93,r-.029,e+i*.9]}}))}}function Ty(t,n){const e=new bo,o=-1+2*t/n,r=-1+2*(t+1)/n,s=[];for(const i of ws){const{width:a}=qr(i),c=Math.min(.004,a*.018),u=a*o+c,l=a*r-c,d=.87+.12*(.5+.5*Math.sin(t*5.12));s.push([e.vertex([i,Zn(i,u)+.017,u],[u/.22,i/2],fo(d)),e.vertex([i,Zn(i,l)+.017,l],[l/.22,i/2],fo(d))])}for(let i=0;i<s.length-1;i++)e.quad(s[i][0],s[i][1],s[i+1][1],s[i+1][0]);return e}function Ys(t,n,e,o,r=24){const s=new bo,i=[];for(const[a,c]of o){const u=[];for(let l=0;l<r;l++){const d=l*ua/r;u.push(s.vertex([t+a*Math.cos(d),n+c,e+a*Math.sin(d)],[l/r,c/.2]))}i.push(u)}for(let a=0;a<i.length-1;a++)for(let c=0;c<r;c++)s.quad(i[a][c],i[a+1][c],i[a+1][(c+1)%r],i[a][(c+1)%r]);for(const a of[0,i.length-1]){const c=s.vertex([t,n+o[a][1],e],[.5,.5]);for(let u=0;u<r;u++){const l=i[a][u],d=i[a][(u+1)%r];a===0?s.tri(c,l,d):s.tri(c,d,l)}}return s}const Ey=Object.freeze([[.033,0],[.039,.006],[.043,.02],[.053,.058],[.053,.065],[.049,.068],[.045,.065],[.044,.058],[.033,.021],[.03,.013]]),Ay=.7525,qy=.6,Dy=2.67,Py=1.63;function Wo(t){const n=Ar((Math.abs(t+.35)-3.15)/.68);return Py-.13*n*n*(3-2*n)}function Nn(t,n){const e=Ar(Math.abs(n)/Wo(t)),o=Math.pow(Math.abs((t+.35)/4.2),5);return Dy+.49*(1-e*e)+.19*o+.23*o*e**4+.026*e**8}function zy(t,n,e){const o=new bo,r=22,s=[];for(const i of[t,n]){const a=[];for(let c=0;c<=r;c++){const u=ke(-Wo(i),Wo(i),c/r);a.push(o.vertex([i,Nn(i,u),u],[i/.22,u/2],fo(e)))}s.push(a)}for(let i=0;i<r;i++)o.quad(s[0][i],s[0][i+1],s[1][i+1],s[1][i]);return o}function Ry(){const t=new bo,n=52,e=22,o=-4.18,r=3.48,s=[],i=[];for(let a=0;a<=n;a++){const c=ke(o,r,a/n),u=[],l=[];for(let d=0;d<=e;d++){const f=ke(-Wo(c),Wo(c),d/e),m=[c/.22,f/2];u.push(t.vertex([c,Nn(c,f)-.018,f],m,fo(.8))),l.push(t.vertex([c,Nn(c,f)-.061,f],m,fo(.94)))}s.push(u),i.push(l)}for(let a=0;a<n;a++)for(let c=0;c<e;c++)t.quad(s[a][c],s[a][c+1],s[a+1][c+1],s[a+1][c]),t.quad(i[a][c+1],i[a][c],i[a+1][c],i[a+1][c+1]);for(let a=0;a<n;a++)t.quad(s[a][0],s[a+1][0],i[a+1][0],i[a][0]),t.quad(s[a][e],i[a][e],i[a+1][e],s[a+1][e]);for(let a=0;a<e;a++)t.quad(s[0][a],i[0][a],i[0][a+1],s[0][a+1]),t.quad(s[n][a],s[n][a+1],i[n][a+1],i[n][a]);return t}const Jl=[2.42,2.16,0],ji=[7.25,1.14,0];function Iy(){const t=new Map,n={},e=(A,T,q)=>{t.has(A)||t.set(A,new bo),t.get(A).append(T),q&&(n[q]=(n[q]||0)+1)},o=(A,T,q,D,R=[1,0,0],z=1)=>e(A,Za(T,q,R,fo(z),["frame","trim","panel","deck"].includes(A)&&Math.min(...q)>=.065?.0035:0),D),r=(A,T,q,D,R,z=D)=>e(A,Sy(T,q,D,8,z),R),s=(A,T,q,D,R=8)=>e(A,Nh(T,q,R),D),i=(A,T,q,D,R=10)=>s(A,Gh(T),q,D,R),a=(A,T,q,D,R,z)=>o(A,no(Bn(T,q),.5),[Math.hypot(...fn(q,T)),R,D],z,fn(q,T)),c=wy();e("hull",c,"closedHull");for(let A=0;A<17;A++)e("deck",Ty(A,17),"deckPlanks");for(const A of[-1,1]){for(let T=1;T<To.length-1;T++)s("trim",yy(ws.map(q=>{const D=ra(q,To[T],A);return D[2]+=A*.002,D})),.0045,"plankSeams",5);for(const T of[.46,.82,1])s(T===1?"frame":"trim",ws.map(q=>{const D=ra(q,T,A);return D[2]+=A*.015,T===1&&(D[1]+=.025),D}),T===1?.055:.033,"longitudinalWales");for(const[T,q]of[[-6.25,-4.2],[3.48,6.15]]){const D=[];for(let R=0;R<=4;R++){const z=ke(T,q,R/4),N=A*(qr(z).width-.14),k=Zn(z,N)+.017,O=.64;o("frame",[z,k+O/2,N],[.07,O,.07],"deckStanchions"),D.push([z,k+O,N])}i("trim",D,.04,"deckRails");for(let R=0;R<D.length-1;R++)a("frame",Bn(D[R],[0,-.26,0]),Bn(D[R+1],[0,-.26,0]),.035,.045,"deckRails")}}for(const A of[-6.85,6.68]){const T=qr(A).width;o("trim",[A,Zn(A,0)+.05,0],[.13,.09,T*1.65],"endBeams")}s("trim",[[7.12,.48,0],[7.2,.72,0],[7.2,1.04,0]],.063,"stem"),s("brass",[[7.207,.62,0],[7.244,.79,0],[7.247,.98,0],[7.225,1.045,0]],.031,"stemShoe",8);for(const A of[-1,1])for(const T of[-5.6,-4.2,-2.8,-1.4,0,1.4,2.8,4.2,5.6]){const q=ra(T,.82,A);r("iron",[T,q[1],q[2]+A*.039],[T,q[1],q[2]+A*.055],.016,"waleBolts")}const u=[-3.72,-2.18,-.64,.9,2.44,3.12],l=1.28;for(const A of[-1,1])for(const T of u){const q=A*l,D=Zn(T,q)+.017,R=Nn(T,q)-.09;o("trim",[T,D+.045,q],[.21,.09,.22],"columnShoes"),o("frame",[T,(R+D+.09)/2,q],[.13,R-D-.09,.13],"cabinPosts"),o("brass",[T,D+.105,q],[.145,.04,.145],"postCollars"),o("trim",[T,R-.044,q],[.22,.1,.24],"capitalBlocks");const z=q-A*.31,N=Nn(T,z)-.075;i("frame",[[T,R-.3,q],[T,R-.17,q-A*.09],[T,N-.1,z],[T,N,z]],.038,"roofKnees",8);for(const k of[-.055,.055])r("brass",[T+k,D+.046,q+A*.108],[T+k,D+.046,q+A*.117],.013,"shoePins")}for(const A of[-1,1]){const T=A*l,q=u.map(D=>[D,Nn(D,T)-.09,T]);s("trim",q,.072,"eaveBeams",8);for(let D=0;D<u.length-1;D++){const R=u[D],z=u[D+1],N=(R+z)/2,k=Zn(N,T)+.018,O=k+.65;a("trim",[R,O,T],[z,O,T],.09,.095,"cabinSills"),a("frame",[R,k+.13,T],[z,k+.13,T],.07,.07,"cabinSills");const K=k+.13,G=(K+O)/2;for(let B=1;B<=3;B++){const Y=ke(R,z,B/4);o("frame",[Y,G,T],[.036,O-K,.043],"balusters")}for(let B=0;B<4;B++){const Y=ke(R,z,B/4),W=ke(R,z,(B+1)/4),j=(Y+W)/2,J=(W-Y)*.32,$=(O-K)*.31,F=[[j,G+$,T],[j+J*.72,G+$*.58,T],[j+J,G,T],[j+J*.72,G-$*.58,T],[j,G-$,T],[j-J*.72,G-$*.58,T],[j-J,G,T],[j-J*.72,G+$*.58,T],[j,G+$,T]];s("panel",F,.014,"lowerFretwork",6),a("panel",[j,G+$,T],[j,O-.02,T],.022,.021,"fretLinks"),a("panel",[j,K+.02,T],[j,G-$,T],.022,.021,"fretLinks"),a("panel",[Y,G,T],[j-J,G,T],.019,.022,"fretLinks"),a("panel",[j+J,G,T],[W,G,T],.019,.022,"fretLinks")}for(const[B,Y]of[[R,1],[z,-1]]){const W=Nn(B,T)-.09;i("trim",[[B,W-.25,T],[B+Y*.09,W-.15,T],[B+Y*.22,W-.07,T],[B+Y*.3,Nn(B+Y*.3,T)-.09,T]],.031,"eaveKnees",6)}if(D<3){const B=O+.012,Y=2.35,W=ke(B,Y,.72);a("trim",[R,Y,T],[z,Y,T],.055,.06,"windowHeaders");for(const j of[1/3,2/3]){const J=ke(R,z,j);o("frame",[J,(B+Y)/2,T],[.047,Y-B,.049],"windowMullions")}a("frame",[R,W,T],[z,W,T],.033,.043,"windowTransoms");for(let j=0;j<3;j++){const J=ke(R,z,j/3),$=ke(R,z,(j+1)/3),F=(J+$)/2;i("panel",[[J,W+.02,T],[ke(J,F,.65),W+.06,T],[F,Y-.018,T],[ke(F,$,.35),W+.06,T],[$,W+.02,T]],.014,"lattice",6)}}}}for(const A of u){const T=Array.from({length:19},(q,D)=>{const R=ke(-Wo(A),Wo(A),D/18);return[A,Nn(A,R)-.075,R]});s("frame",T,.052,"roofRibs"),A!==u[0]&&A!==u.at(-1)&&a("trim",[A,2.55,-l],[A,2.55,l],.12,.09,"tieBeams")}for(const A of[u[0],u.at(-1)]){const T=Nn(A,l)-.24,q=2.65;i("frame",[[A,T,-l],[A,q-.1,-.94],[A,q,-.46],[A,q,0],[A,q,.46],[A,q-.1,.94],[A,T,l]],.052,"entranceArches",10);for(const D of[-.92,.92]){const R=q-.1;r("trim",[A,R+.035,D],[A,Nn(A,D)-.075,D],.025,"headerHangers")}}e("roofEdge",Ry(),"roofShell");const d=52;for(let A=0;A<d;A++){const T=ke(-4.18,3.48,A/d),q=ke(-4.18,3.48,(A+1)/d);e("roof",zy(T,q-.003,.88+.11*(.5+.5*Math.sin(A*2.39996))),"roofBoards")}for(const A of[-1,1]){const T=Array.from({length:25},(q,D)=>{const R=ke(-4.18,3.48,D/24),z=A*Wo(R);return[R,Nn(R,z)-.027,z]});s("roofEdge",T,.05,"roofFascia"),s("trim",T.map(q=>[q[0],q[1]-.052,q[2]*.985]),.028,"eaveShadowBead",6)}for(const A of[-4.18,3.48]){const T=Array.from({length:25},(q,D)=>{const R=ke(-Wo(A),Wo(A),D/24);return[A,Nn(A,R)-.022,R]});s("roofEdge",T,.045,"endFascia"),s("trim",T.map(q=>[q[0],q[1]-.06,q[2]*.985]),.026,"endShadowBead",6)}const f=Array.from({length:25},(A,T)=>{const q=ke(-4.2,3.5,T/24);return[q,Nn(q,0)+.018,0]});s("roofEdge",f,.036,"ridge");const m=[];for(const A of[-1,1])for(const T of[-2.45,-.98]){const q=Cy(T,A),{z:D,y:R,seat:z,backZ:N,backTopZ:k,backTop:O}=q;m.push(q),e("frame",Za([T,z,D],[1.3,.07,.5],[1,0,0],fo(1),.012),"benchSeats"),e("linen",Ly(T,z+.034,D-A*.018,1.055,.425,.061),"seatCushions"),s("trim",[[T-.62,z-.005,D-A*.234],[T-.3,z-.005,D-A*.249],[T+.3,z-.005,D-A*.249],[T+.62,z-.005,D-A*.234]],.014,"seatEdgeBeads",8);for(const{foot:K,head:G}of q.feet)e("frame",a0(K,G,.075),"benchLegs");for(const K of[-.174,.174])e("trim",Za([T,z-.085,D+K],[1.05,.097,.063],[1,0,0],fo(.96),.008),"benchAprons"),a("trim",[T-.49,R+.17,D+K],[T+.49,R+.17,D+K],.035,.043,"benchStretchers");for(const K of[-.49,.49])a("trim",[T+K,z-.085,D-.17],[T+K,z-.085,D+.17],.055,.084,"benchSideAprons"),a("trim",[T+K,R+.17,D-.17],[T+K,R+.17,D+.17],.037,.041,"benchStretchers");for(const K of[-.575,.575]){i("frame",[[T+K,z-.09,N],[T+K,z+.12,N],[T+K,z+.34,N+A*.036],[T+K,O,k]],.032,"benchBackPosts",10);const G=D-A*.13;i("frame",[[T+K,z+.026,G],[T+K,z+.16,G],[T+K,z+.2,G+A*.018]],.023,"armSupports",8),i("frame",[[T+K,z+.2,G-A*.032],[T+K,z+.22,G+A*.06],[T+K,z+.26,N-A*.035],[T+K,z+.3,N+A*.03]],.033,"benchArms",12)}i("frame",[[T-.607,O-.015,k],[T-.39,O+.018,k],[T,O+.033,k],[T+.39,O+.018,k],[T+.607,O-.015,k]],.037,"benchCrestRails",12),a("trim",[T-.575,z+.135,N],[T+.575,z+.135,N],.048,.055,"backLowerRails");for(const K of[-.36,-.18,0,.18,.36])i("panel",[[T+K,z+.135,N],[T+K,z+.24,N+A*.021],[T+K,z+.39,N+A*.057],[T+K,O+.013,k]],.019,"backSplats",8)}const g=.05,v=Zn(g,0)+.017;e("frame",Za([g,v+.72,0],[1.05,.065,.67],[1,0,0],fo(1),.011),"teaTable");for(const A of[-.38,.48])for(const T of[-.25,.25]){const q=[A,Zn(A,T)+.014,T],D=[g+(A-g)*.94,v+.7,T*.93];e("frame",a0(q,D,.075),"tableLegs")}for(const A of[-.23,.23])e("trim",Za([g,v+.632,A],[.89,.115,.066],[1,0,0],fo(.96),.008),"tableAprons"),a("trim",[-.38,v+.22,A],[.48,v+.22,A],.037,.043,"tableStretchers");for(const A of[-.36,.46])a("trim",[A,v+.632,-.23],[A,v+.632,.23],.066,.1,"tableAprons"),a("trim",[A,v+.22,-.23],[A,v+.22,.23],.035,.043,"tableStretchers");const p=v+Ay;o("trim",[.05,p+.012,0],[.82,.024,.44],"teaTray");for(const A of[-.207,.207])o("frame",[.05,p+.03,A],[.82,.035,.026],"trayRims");for(const A of[-.347,.447])o("frame",[A,p+.03,0],[.026,.035,.39],"trayRims");const h=p+.024,x=-.015;e("ceramic",Ys(x,h,0,[[.078,0],[.095,.014],[.119,.045],[.128,.086],[.114,.128],[.082,.158],[.074,.165]],32),"teaPot"),e("ceramic",Ys(x,h+.165,0,[[.082,0],[.083,.008],[.071,.017],[.039,.029],[.025,.033]],24),"teaLid"),e("ceramic",Ys(x,h+.194,0,[[.024,0],[.02,.007],[.026,.014],[.026,.022],[.02,.029],[.008,.032]],32),"teaKnob"),e("ceramic",_y([[x+.098,h+.064,0],[x+.151,h+.072,0],[x+.198,h+.11,0],[x+.252,h+.159,0]]),"teaSpout"),i("ceramic",[[x-.1,h+.122,0],[x-.166,h+.152,0],[x-.208,h+.111,0],[x-.191,h+.055,0],[x-.111,h+.047,0]],.014,"teaHandle",10);for(const A of[-.114,.114])e("ceramic",Ys(.3,h,A,Ey,24),"teaCups");o("panel",[-7.32,.015,0],[.31,.93,.105],"rudderBlade"),r("iron",[-7.31,-.39,0],[-7.31,.81,0],.052,"rudderStock");for(const A of[.29,.59])a("brass",[-7.18,A,0],[-7.31,A,0],.11,.07,"rudderPintles");a("frame",[-7.31,.78,0],[-6.15,.82,0],.085,.09,"tiller"),r("frame",[-7.45,1.06,.69],[-3.46,1.08,.69],.041,"oarShaft",.055),o("frame",[-7.15,1.06,.69],[.94,.045,.24],"oarBlade");for(const A of[-6.15,-4.58]){const T=Zn(A,.69)+.017;o("trim",[A,(T+1.01)/2,.69],[.13,1.01-T,.16],"oarCradles")}for(const[A,T]of[[6.05,0],[-6.02,-.45]]){const q=Zn(A,T)+.017;o("trim",[A,q+.065,T],[.16,.13,.15],"cleatBase"),o("brass",[A,q+.17,T],[.35,.07,.09],"cleatCross"),o("brass",[A,q+.12,T],[.09,.1,.09],"cleatStem")}r("brass",[7.18,1.03,0],ji,.045,"fairlead"),s("rope",[[6.05,Zn(6.05,0)+.18,0],[6.55,Zn(6.55,0)+.13,0],ji],.021,"bowLine");const[y,w,S]=Jl;r("brass",[y,2.55,S],[y,w+.18,S],.019,"lanternHanger");const _=[];for(let A=0;A<=12;A++){const T=A/12,q=w+ke(-.18,.18,T),D=.05+.13*Math.sin(Math.PI*T);_.push({y:q,r:D})}const L=new bo,C=[];for(const{y:A,r:T}of _){let q=[];for(let D=0;D<=24;D++){const R=D/24*ua;q.push(L.vertex([y+T*Math.cos(R),A,S+T*Math.sin(R)],[D/24,(A-w+.18)/.36]))}C.push(q)}for(let A=0;A<C.length-1;A++)for(let T=0;T<24;T++)L.quad(C[A][T],C[A+1][T],C[A+1][T+1],C[A][T+1]);e("paper",L,"lanternShell");for(let A=0;A<8;A++){const T=A*ua/8;s("trim",_.map(({y:q,r:D})=>[y+(D+.006)*Math.cos(T),q,S+(D+.006)*Math.sin(T)]),.009,"lanternRibs",6)}for(const A of[w-.18,w+.18])r("brass",[y,A-.025,S],[y,A+.025,S],.061,"lanternCollars");r("seal",[y,w-.205,S],[y,w-.32,S],.017,"lanternTassel",.012);for(const A of[-1,1]){o("trim",[.1,2.48,A*1.337],[1.55,.24,.05],"nameBoard");for(const T of[-.47,.67])r("brass",[T,2.56,A*1.337],[T,Nn(T,A*1.28)-.09,A*1.28],.018,"nameBoardHangers")}o("trim",[-.25,1.21,-1.235],[1.02,.25,.045],"dedicationBoard");const E=Object.fromEntries([...t].map(([A,T])=>[A,T.result()])),P=E.paper.normal;for(let A=0;A<=12;A++){const T=A*25*3,q=T+72,D=Fn(Bn(P.slice(T,T+3),P.slice(q,q+3)));P.splice(T,3,...D),P.splice(q,3,...D)}return{batches:E,hull:c.result(),features:n,seating:m}}function Oy(t){const{sheer:n}=qr(t);return[[n+.045,0],...[...To].reverse().map(e=>ra(t,e,1).slice(1)),...To.map(e=>ra(t,e,-1).slice(1))]}function Ny(t,n){const e=Oy(t),o=[];for(let a=0;a<e.length;a++){const c=e[a],u=e[(a+1)%e.length],l=c[0]<=n,d=u[0]<=n;if(l&&o.push(c),l!==d){let f=(n-c[0])/(u[0]-c[0]);o.push([n,ke(c[1],u[1],f)])}}let r=0,s=0;for(let a=0;a<o.length;a++){const c=o[a],u=o[(a+1)%o.length],l=c[0]*u[1]-c[1]*u[0];r+=l,s+=(c[0]+u[0])*l}const i=o.filter(a=>Math.abs(a[0]-n)<1e-9);return{area:Math.abs(r/2),centroid:Math.abs(r)>1e-9?s/(3*r):0,width:i.length?Math.max(...i.map(a=>a[1]))-Math.min(...i.map(a=>a[1])):0}}function Gy(t=0){const e=go.length/800;let o=0,r=0,s=0,i=0,a=0;for(let c=0;c<=800;c++){const u=-go.length/2+c*e,l=(c===0||c===800?.5:1)*e,d=Ny(u,t);o+=d.area*l,i+=d.area*d.centroid*l,a+=d.area*u*l,r+=d.width*l,s+=d.width**3/12*l}return{volume:o,displacementKg:o*1e3,waterplane:r,centreOfBuoyancyY:i/o,centreOfBuoyancyX:a/o,transverseBM:s/o}}const Ky=Object.freeze([10.7,0,.25]);function Uy(t,n,e,o=12){const r=(l,d)=>[ke(t[0],n[0],l),ke(t[1],n[1],l)-4*d*l*(1-l),ke(t[2],n[2],l)],s=Math.hypot(n[0]-t[0],n[2]-t[2])/o,i=(n[1]-t[1])/o,a=l=>{let d=0;for(let f=1;f<=o;f++){const m=i-4*l*(o-2*f+1)/(o*o);d+=Math.hypot(s,m)}return d};let c=0,u=Math.max(.1,e);for(let l=0;l<20;l++){const d=(c+u)/2;a(d)>e?u=d:c=d}return Array.from({length:o+1},(l,d)=>r(d/o,(c+u)/2))}function ky(t){const n=Fn(t),e=[];for(const o of[-7.76,7.42])for(const r of[-.72,3.34])for(const s of[-2.25,2.25]){const i=Bo([o,r,s]);if(e.push(i),n[1]>.01)for(const a of[We,-5.2])i[1]>a&&e.push(i.map((c,u)=>c-n[u]*(i[1]-a)/n[1]))}return e}function Fy(t=16/9,n=!1){const e=t<1,o=Bo([0,1.2,0]),r=Bo(e?[15.2,6.4,8.2]:[8.8,5.7,15.8]),s=fn(r,o),i=Fn(no(s,-1)),a=Fn(Mo(i,[0,1,0])),c=Mo(a,i),u=Math.tan(39*Math.PI/360);let l=Math.hypot(...s);for(const d of[-7.78,7.46])for(const f of[-.16,3.4])for(const m of[-2.25,2.25]){const g=fn(Bo([d,f,m]),o),v=Co(g,a),p=Co(g,c),h=Co(g,i);l=Math.max(l,Math.abs(v)/(u*t*.85)-h,Math.abs(p)/(u*.75)-h)}return{position:Bn(o,no(Fn(s),Math.min(70,l))),target:o}}function $a(t,n,e,o){const r=t.clone();return r.name=`依汀画舫·${n}`,r.color.set(Yl[n]),r.vertexColors=!0,r.roughness=e,o!==void 0&&(r.metalness=o),r}function s0(t,n){const e=document.createElement("canvas");e.width=n?512:384,e.height=112;const o=e.getContext("2d");o.fillStyle="#273b32",o.fillRect(0,0,e.width,112),o.strokeStyle="#bda471",o.lineWidth=3,o.strokeRect(6,6,e.width-12,100),o.strokeStyle="#7b7656",o.lineWidth=1,o.strokeRect(13,13,e.width-26,86),o.font='58px "Songti SC", "STSong", "Noto Serif CJK SC", serif',o.textAlign="center",o.textBaseline="middle",o.fillStyle="#e3d2a6",o.fillText(t,e.width/2,58,e.width-46);const r=new jn(e);return r.colorSpace=Sn,r.anisotropy=4,r.name=`依汀·${t}`,r}function Hy(t,n,e){const o=new ae;o.setAttribute("position",new It(t.position,3));const r=new ec(new Int16Array(t.normal.length),3,!0);for(let a=0;a<r.count;a++)r.setXYZ(a,...t.normal.slice(a*3,a*3+3));o.setAttribute("normal",r);const s=new Zo(new Uint8Array(t.color.length),3,!0);for(let a=0;a<s.count;a++)s.setXYZ(a,...t.color.slice(a*3,a*3+3));o.setAttribute("color",s),o.setAttribute("uv",new It(t.uv,2)),o.setIndex(new Ka(t.index,1)),o.computeBoundingBox(),o.computeBoundingSphere();const i=new me(o,n);return i.name=`依汀画舫·${e}`,i.castShadow=!0,i.receiveShadow=!0,i.matrixAutoUpdate=!1,i.updateMatrix(),o.boundingBox.min.y>.14?i.layers.set(Oe.aboveWater):o.boundingBox.max.y<-.14&&i.layers.set(Oe.belowWater),i}const By=t=>new pt(...t);function Wy(t,{mats:n,surfaces:e,porcelain:o,pondGrid:r,lightPositions:s}){const{batches:i,features:a}=Iy(),c=new Ge;c.name="依汀画舫 · 予张依婷",c.userData.dynamic=!0,c.rotation.order="YXZ",t.add(c);const u={};for(const $ of["hull","deck","trim","frame","panel","roof","roofEdge"])u[$]=$a($==="hull"||$==="trim"||$==="panel"?n.darkWood:n.wood,$,$==="hull"?.78:.86,0);u.brass=$a(n.brass,"brass",.62,.65),u.iron=$a(n.brass,"iron",.81,.65),u.rope=$a(n.bark,"rope",.95,0),u.rope.normalScale.set(.24,.24),u.linen=new Me({name:"依汀·素麻坐垫",color:Yl.linen,...e.linen,roughness:1,vertexColors:!0}),u.ceramic=$a(o,"ceramic",.25,0),u.paper=n.lantern,u.seal=new Me({name:"依汀·朱色灯穗",color:Yl.seal,roughness:.95,vertexColors:!0});for(const[$,F]of Object.entries(i))c.add(Hy(F,u[$],$));const l=new Me({name:"依汀画舫·描金匾额",map:s0("依汀画舫",!0),roughness:.88}),d=new Me({name:"依汀画舫·赠记",map:s0("予张依婷",!1),roughness:.9});function f($,F,V,ot,U,st,mt){const ft=new Do(F,V),at=new me(ft,$);at.name=$.name,at.position.set(ot,U,st),at.rotation.y=mt,at.castShadow=!1,at.receiveShadow=!0,at.layers.set(Oe.aboveWater),at.matrixAutoUpdate=!1,at.updateMatrix(),c.add(at)}f(l,1.48,.205,.1,2.48,1.363,0),f(l,1.48,.205,.1,2.48,-1.363,Math.PI),f(d,.96,.21,-.25,1.21,-1.211,0);const m=Bo(Ky),g=_r(r.height,m[0],m[2]),v=n.stoneDark.clone();v.vertexColors=!1,v.name="依汀·沉水石";const p=new me(Yo(.86,.52,.74,.055),v);p.name="依汀画舫·沉水系泊碇石",p.position.set(m[0],g+.22,m[2]),p.receiveShadow=!0,p.layers.set(Oe.belowWater),t.add(p);const h=[m[0],g+qy,m[2]],x=u.iron.clone();x.vertexColors=!1;const b=new me(new Vo(.09,.018,6,16),x);b.name="依汀画舫·系泊环",b.position.set(m[0],g+.51,m[2]),b.layers.set(Oe.belowWater),t.add(b);const M=u.rope.clone();M.vertexColors=!1;const y=new me(new Vo(.033,.018,6,16),M);y.name="依汀画舫·碇环缆眼",y.rotation.y=Math.PI/2,y.position.set(...h),y.layers.set(Oe.belowWater),t.add(y);const w=12,S=8,_=new ae,L=new It(new Float32Array((w+1)*S*3),3).setUsage(jo),C=new It(new Float32Array(L.array.length),3).setUsage(jo),E=[],P=[];for(let $=0;$<=w;$++)for(let F=0;F<S;F++)if(E.push(F/S,$/w*3),$<w){const V=$*S+F,ot=$*S+(F+1)%S;P.push(V,ot,ot+S,V,ot+S,V+S)}_.setAttribute("position",L),_.setAttribute("normal",C),_.setAttribute("uv",new It(E,2)),_.setIndex(P);const A=u.rope.clone();A.vertexColors=!1;const T=new me(_,A);T.name="依汀画舫·定长泊缆",T.userData.dynamic=!0,T.castShadow=!1,T.receiveShadow=!0,T.frustumCulled=!0,t.add(T);const q=Bo(ji,Gc(0)),D=Math.hypot(...q.map(($,F)=>$-h[F]))*1.035,R=By(Bo(Jl,Gc(0)));s.push(R);const z=new pt,N=new pt,k=new pt,O=new pt,K=new pt,G=new pt,B=new pt(0,0,1),Y=Array.from({length:S},($,F)=>[Math.cos(F/S*Math.PI*2),Math.sin(F/S*Math.PI*2)]);let W=NaN;function j($){if($===W)return;W=$;const F=Gc($);c.position.set(go.x,We+F.heave,go.z),c.rotation.set(F.roll,go.yaw,F.pitch,"YXZ"),R.set(...Bo(Jl,F));const V=Bo(ji,F),ot=Uy(V,h,D,w);for(let U=0;U<=w;U++){z.set(...ot[U]),K.set(...ot[Math.max(0,U-1)]),G.set(...ot[Math.min(w,U+1)]),N.subVectors(G,K).normalize(),k.crossVectors(N,B).normalize(),O.crossVectors(N,k);for(let st=0;st<S;st++){const[mt,ft]=Y[st],at=U*S+st,xt=k.x*mt+O.x*ft,it=k.y*mt+O.y*ft,St=k.z*mt+O.z*ft;L.setXYZ(at,z.x+xt*.02,z.y+it*.02,z.z+St*.02),C.setXYZ(at,xt,it,St)}}L.needsUpdate=C.needsUpdate=!0}j(0),_.computeBoundingBox(),_.computeBoundingSphere(),_.boundingBox.expandByScalar(.15),_.boundingSphere.radius+=.15;const J=Object.values(i).reduce(($,F)=>$+F.index.length/3,0);return c.userData.design={length:go.length,beam:go.beam,draft:go.draft,hydrostatics:Gy(),features:a,triangleCount:J,materialBatches:Object.keys(i).length,anchor:h,ropeLength:D,theme:"依汀画舫·予张依婷"},{boat:c,update:j,stats:c.userData.design}}const In=Math.PI*2;let wi=48;const Cn=()=>(wi=wi*1664525+1013904223>>>0,wi/4294967296),jt=(t,n,e)=>new pt(t,n,e);function jy(){const t=document.createElement("canvas");t.width=1024,t.height=320;const n=t.getContext("2d");n.fillStyle="#233d35",n.fillRect(0,0,1024,320),n.strokeStyle="#c4a86a",n.lineWidth=4,n.strokeRect(17,17,990,286),n.strokeStyle="#7f7953",n.lineWidth=2,n.strokeRect(29,29,966,262),n.font='192px "Songti SC", "STSong", serif',n.textAlign="center",n.textBaseline="middle",n.fillStyle="#e4cf99",n.fillText("长衣亭",512,174);const e=new jn(t);return e.colorSpace=Sn,e.anisotropy=8,e}function i0(t,n){if(n!==void 0)return Cn(),Fa(t,n);const e=new tc(t,2),o=e.attributes.position,r=Cn()*10;for(let i=0;i<o.count;i++){const a=o.getX(i)/t,c=o.getY(i)/t,u=o.getZ(i)/t,l=1+Math.sin(a*5.8+u*3.2+r)*.12+Math.cos(c*7.2-a*2.1)*.085;o.setXYZ(i,a*t*l,Math.max(-.6,c*l)*t,u*t*l)}e.deleteAttribute("normal");const s=zu(e,1e-4);return s.computeVertexNormals(),e.dispose(),s}function Xy({plaqueMap:t,surfaceImages:n,pondGrid:e}={}){wi=1622933552;const o=new Ge;o.name="长衣亭 · 予张依婷";const r=new Ge;r.name="六角重檐亭",o.add(r);const s=new Ge;s.name="临水桃花庭",o.add(s);const i=hM(n),a=new Jr([jt(0,.012,11.05),jt(0,.015,11.53),jt(.2,.022,12.385),jt(1.04,.028,13.35),jt(2.7,.03,14.8),jt(4.7,.03,16.3),jt(6.4,.03,19.6),jt(7.3,.03,24.4),jt(ta.x,.03,ta.z)]),c=a.getSpacedPoints(200),u=Nb(c),l=bM(u),d={sediment:ka("sediment"),stone:i.stone},f={wood:new xo({clearcoat:.21,clearcoatRoughness:.38,color:"#ac5033",...i.wood,normalScale:new Yt(.84,.84),roughness:.83}),darkWood:new xo({clearcoat:.27,clearcoatRoughness:.31,color:"#633f30",...i.wood,normalScale:new Yt(.69,.69),roughness:.75}),stone:new Me({color:"#e0daca",...i.stone,normalScale:new Yt(.53,.53),roughness:.96}),stoneDark:new Me({color:"#96988e",...i.stone,normalScale:new Yt(.69,.69),roughness:1}),bankRock:new Me({color:"#a2a499",...i.crag??i.stone,normalScale:new Yt(.87,.87),roughness:1}),tile:new Me({color:"#5a6d73",...i.tile,normalScale:new Yt(.43,.43),roughness:.85}),tileLight:new Me({color:"#788587",...i.tile,normalScale:new Yt(.45,.45),roughness:.82}),tileDark:new Me({color:"#353b37",roughness:.8}),brass:new Me({color:"#d7ad6c",...i.patina,roughness:.54,metalness:.84}),soil:new Me({color:"#ffffff",vertexColors:!0,roughness:1,map:l,normalMap:d.sediment.normalMap,normalScale:new Yt(.46,.46)}),bark:new Me({color:"#907f6d",...i.bark,normalScale:new Yt(.82,.82),roughness:1}),leaf:new Me({color:"#71886b",roughness:.85,side:ye}),lantern:new Me({color:"#eedcaf",...i.paper,roughness:.92,emissive:"#ffbf70",emissiveMap:by(),emissiveIntensity:.25})};for(const[Z,nt]of Object.entries(f))nt.name=Z;const m=new Me({name:"木端面",color:"#956f51",...i.endgrain,normalScale:new Yt(.4,.4),roughness:1}),g=new Me({name:"悬灯·烟褐竹骨",color:"#8b563b",roughness:.77,vertexColors:!0}),v=[],p=[],h=[],x=[],b={value:0},M={roofTiles:0,ridgeCaps:0,branches:0,leaves:0,blossoms:0,pavingStones:0};function y(Z,nt,ht,Gt=r){const Lt=new me(Z,nt);return ht&&Lt.position.copy(ht),Lt.castShadow=!0,Lt.receiveShadow=!0,Gt.add(Lt),Lt}function w(Z,nt,ht,Gt,Lt,oe,$t=f.wood,le=r){const Se=$t===f.stone||$t===f.stoneDark,ge=$t===f.wood||$t===f.darkWood,ue=Yx(Z,nt,ht,Se?"stone":ge?"wood":"other"),Zt=ue?Yo(Z,nt,ht,ue):new da(Z,nt,ht);if(ge&&Sr(Zt,nt>=Z&&nt>=ht?"y":ht>=Z?"z":"x"),Se){const{position:ie,normal:we,uv:xe}=Zt.attributes;for(let Ke=0;Ke<ie.count;Ke++){const yt=Math.abs(we.getX(Ke)),re=Math.abs(we.getY(Ke)),fe=Math.abs(we.getZ(Ke));re>=yt&&re>=fe?xe.setXY(Ke,(ie.getX(Ke)+Gt)*1.3,(ie.getZ(Ke)+oe)*1.3):xe.setXY(Ke,(yt>fe?ie.getZ(Ke)+oe:ie.getX(Ke)+Gt)*1.3,(ie.getY(Ke)+Lt)*1.3)}}return y(Zt,$t,jt(Gt,Lt,oe),le)}function S(Z,nt,ht,Gt,Lt,oe,$t,le=24,Se=r){const ge=new ms(Z,nt,ht,le);if($t===f.wood||$t===f.darkWood){ge.userData.timberAxis=1;const{position:ue,normal:Zt,uv:ie}=ge.attributes,we=Math.max(1,Math.round((Z+nt)*Math.PI/.22));for(let xe=0;xe<ue.count;xe++)Math.abs(Zt.getY(xe))>.9?ie.setXY(xe,ue.getX(xe)/.22,ue.getZ(xe)/2):ie.setXY(xe,ie.getX(xe)*we,ue.getY(xe)/2)}if($t===f.stone||$t===f.stoneDark){const{position:ue,normal:Zt,uv:ie}=ge.attributes,we=Math.max(1,Math.round((Z+nt)/2*In*1.3));for(let xe=0;xe<ue.count;xe++)Math.abs(Zt.getY(xe))>.9?ie.setXY(xe,(ue.getX(xe)+Gt)*1.3,(ue.getZ(xe)+oe)*1.3):ie.setXY(xe,ie.getX(xe)*we,(ue.getY(xe)+Lt)*1.3)}return y(ge,$t,jt(Gt,Lt,oe),Se)}function _(Z,nt,ht,Gt,Lt=f.wood,oe=r){const $t=w(ht,Gt,Z.distanceTo(nt),...Z.clone().add(nt).multiplyScalar(.5).toArray(),Lt,oe);if(Lt===f.wood||Lt===f.darkWood){$t.geometry.userData.timberAxis=2;const{position:le,normal:Se,uv:ge}=$t.geometry.attributes;for(let ue=0;ue<le.count;ue++){const Zt=Math.abs(Se.getX(ue)),ie=Math.abs(Se.getY(ue)),we=Math.abs(Se.getZ(ue));we>=Zt&&we>=ie?ge.setXY(ue,le.getX(ue)/.22+.5,le.getY(ue)/.22+.5):ge.setXY(ue,(Zt>ie?le.getY(ue):le.getX(ue))/.22+.5,le.getZ(ue)/2+.5)}}return $t.quaternion.setFromUnitVectors(jt(0,0,1),nt.clone().sub(Z).normalize()),$t}function L(Z,nt,ht,Gt=r,Lt=24,oe=6){const $t=new Jr(Z),le=new vu($t,Lt,nt,oe,!1);if(ht===f.wood||ht===f.darkWood||ht===f.stone){const Se=le.attributes.uv,ge=ht!==f.stone,ue=Math.max(1,Math.round(In*nt/(ge?.48:.78))),Zt=$t.getLength()/(ge?1.97:.78);for(let ie=0;ie<Se.count;ie++)Se.setXY(ie,Se.getY(ie)*ue,Se.getX(ie)*Zt)}return y(le,ht,null,Gt)}function C(Z){const{position:nt,uv:ht}=Z.attributes;Z.computeBoundingBox();const Gt=Z.boundingBox.max.y,Lt=[];for(let oe=0;oe<nt.count;oe++)ht.setXY(oe,nt.getX(oe)/64+.5,-nt.getZ(oe)/64+.75);for(let oe=0;oe<nt.count;oe++){const $t=Xt.smoothstep(Gt-nt.getY(oe),.035,.22);Lt.push(1-$t*.08,1-$t*.5,1-$t*.52)}return Z.setAttribute("color",new It(Lt,3)),Z}for(const[Z,nt,ht,Gt]of[[4.18,.26,.03,f.stoneDark],[4.02,.34,.32,f.stone],[3.91,.12,.55,f.stone],[3.87,.06,.64,f.stoneDark]])S(Z,Z+.025,nt,0,ht,0,Gt,6).rotation.y=Math.PI/6;r.children.at(-1).userData.priorSurfaceCount=3;for(let Z=-6;Z<=5;Z++)for(let nt=-4;nt<=4;nt++){const ht=nt*1.04+Math.abs(Z)%2*.52,Gt=Z*.62,Lt=Zx([new Yt(ht+.006,Gt+.006),new Yt(ht+1.034,Gt+.006),new Yt(ht+1.034,Gt+.614),new Yt(ht+.006,Gt+.614)],3.74);Lt.length<3||Math.abs(wr.area(Lt))<.001||(y($x(Lt),f.stone,jt(0,Il-.012,0)).name="六角裁边·错缝铺石",M.pavingStones++)}const E=Array.from({length:6},(Z,nt)=>jt(Math.cos(nt*In/6)*3.14,0,Math.sin(nt*In/6)*3.14)),P=Qx(),A=tM(),T=Array.from({length:3},(Z,nt)=>eM(.56+nt*.22));y(Gs(3.14,.23,.29),f.wood,jt(0,4.27,0)).name="抹角环梁",y(Gs(3.14*.82,.2,.21),f.darkWood,jt(0,4.44,0)).name="内环梁",y(Gs(3.14,.095,.105),f.darkWood,jt(0,3.96,0)).name="额枋";for(let Z=0;Z<6;Z++){const nt=E[Z],ht=E[(Z+1)%6];y(P,f.stone,jt(nt.x,Il,nt.z)).name="柱础·鼓墩与收分",y(A,f.wood,jt(nt.x,.95,nt.z)).name="木柱·微鼓收分",y(Pf(.181,.052),f.brass,jt(nt.x,1.029,nt.z)).name="箍脚·卷边铜箍",y(Pf(.149,.071),f.brass,jt(nt.x,4.12,nt.z)).name="箍头·卷边铜箍";for(const[Lt,oe]of[[nt,ht],[ht,nt]]){const $t=oe.clone().sub(Lt).normalize();_(jt(Lt.x,3.5,Lt.z),jt(Lt.x+$t.x*.64,4.21,Lt.z+$t.z*.64),.105,.13);const le=new zo;le.moveTo(0,0),le.lineTo(.65,0),le.lineTo(.65,-.098),le.bezierCurveTo(.61,-.162,.543,-.069,.492,-.151),le.bezierCurveTo(.421,-.267,.292,-.154,.254,-.323),le.bezierCurveTo(.23,-.435,.157,-.339,.128,-.455),le.lineTo(0,-.455),le.closePath();const Se=y(Sr(new Po(le,{depth:.1,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelSegments:2,curveSegments:5,steps:1}).translate(0,0,-.05),"x"),f.wood,jt(Lt.x+$t.x*.06,4.05,Lt.z+$t.z*.06));Se.rotation.y=-Math.atan2($t.z,$t.x),Se.name="梁柱·曲线雀替"}const Gt=Z*In/6;for(let Lt=0;Lt<3;Lt++){const oe=.56+Lt*.22,$t=4.34+Lt*.18,le=y(Sr(T[Lt],"x"),f.wood,jt(nt.x,$t,nt.z));le.rotation.y=-Gt;const Se=w(.14,.07,oe*.75,nt.x,$t+.087,nt.z);Se.rotation.y=-Gt;for(const ge of[-1,1]){const ue=jt(nt.x+Math.cos(Gt)*ge*(oe*.5-.065),$t+.081,nt.z+Math.sin(Gt)*ge*(oe*.5-.065));w(.12,.058,.15,...ue.toArray(),f.darkWood).rotation.y=-Gt}}if(w(.26,.09,.26,nt.x,4.285,nt.z,f.darkWood).rotation.y=-Gt,Z!==1){const Lt=nt.clone().lerp(ht,.07),oe=nt.clone().lerp(ht,.93),$t=nt.clone().lerp(ht,.044),le=nt.clone().lerp(ht,.956);for(const Zt of[1.02,1.57])_(jt($t.x,Zt,$t.z),jt(le.x,Zt,le.z),.105,.09).name="栏杆·入柱横枋";for(let Zt=0;Zt<=6;Zt++){const ie=Lt.clone().lerp(oe,Zt/6),we=w(.066,.49,.066,ie.x,1.295,ie.z);we.rotation.y=-Math.atan2(ht.z-nt.z,ht.x-nt.x),we.name="栏杆·入榫立棂"}PM({p:Lt,q:oe,beam:_,mesh:y,mats:f});const Se=nt.clone().multiplyScalar(.86),ge=ht.clone().multiplyScalar(.86),ue=_(jt(Se.x,1.16,Se.z),jt(ge.x,1.16,ge.z),.38,.1,f.darkWood);mh(ue.geometry,Se.distanceTo(ge)),ue.name="坐凳·转角合榫座板"}_(jt(nt.x,4.38,nt.z),jt(0,5.42,0),.14,.16,f.darkWood)}S(.16,.16,1.34,0,5.27,0,f.darkWood);for(let Z=0;Z<3;Z++){const nt=2.4-Z*.58,ht=4.46+Z*.34;y(Gs(nt,.13,.16),f.darkWood,jt(0,ht,0)).name="藻井抹角环梁";for(let Gt=0;Gt<6;Gt++){const Lt=Gt*In/6;Z<2&&_(jt(Math.cos(Lt)*nt,ht,Math.sin(Lt)*nt),jt(Math.cos(Lt)*(nt-.58),ht+.34,Math.sin(Lt)*(nt-.58)),.075,.12,f.wood)}}function q(Z,nt,ht,Gt,Lt){const oe=(Zt,ie,we)=>Ps(Zt,ie,we,Z,nt,ht,Gt),$t=nt>3?21:14,le=[],Se=[],ge={cap:Array.from({length:6},()=>new pt),pan:Array.from({length:6},()=>new pt)},ue=(Zt,ie,we,xe)=>{const Ke=.73+Cn()*.34,yt=new Vt().setRGB(Ke,Ke*(.97+Cn()*.05),Ke*.95);ge[xe?"pan":"cap"][Zt].add(jt(yt.r,yt.g,yt.b)),Zt===0&&(xe?Se:le).push(yt)};for(let Zt=0;Zt<6;Zt++){const ie=[],we=[],xe=[];for(let gt=0;gt<=22;gt++)for(let Kt=0;Kt<=24;Kt++){ie.push(...oe(Zt,gt/22,Kt/24).toArray());const Qt=Z+(nt-Z)*gt/22;if(we.push(Kt/24*Qt/.22,gt/22*(nt-Z)/2),gt<22&&Kt<24){const Wt=gt*25+Kt,ve=Wt+24+1;xe.push(Wt,ve,Wt+1,ve,ve+1,Wt+1)}}const re=new ae;re.setAttribute("position",new It(ie,3)),re.setAttribute("uv",new It(we,2));const fe=re.clone();fe.setIndex(xe),fe.translate(0,-.055,0),fe.computeVertexNormals(),y(fe,f.darkWood).name="屋面望板·檐下";const _e=xe.slice();for(let gt=0;gt<_e.length;gt+=3)[_e[gt+1],_e[gt+2]]=[_e[gt+2],_e[gt+1]];re.setIndex(_e),re.computeVertexNormals(),y(re,f.tileDark).name="屋面基层";const Ve=[];for(let gt=0;gt<=24;gt++)Ve.push(gt);for(let gt=24;gt>=0;gt--)Ve.push(550+gt);const H=[],rt=[],dt=[];for(let gt=0;gt<Ve.length;gt++){if(gt===24||gt===Ve.length-1)continue;const Kt=new pt().fromArray(ie,Ve[gt]*3),Qt=new pt().fromArray(ie,Ve[(gt+1)%Ve.length]*3),Wt=H.length/3;H.push(...Kt.toArray(),...Qt.toArray(),Kt.x,Kt.y-.055,Kt.z,Qt.x,Qt.y-.055,Qt.z),rt.push(0,1,Kt.distanceTo(Qt),1,0,0,Kt.distanceTo(Qt),0),dt.push(Wt,Wt+2,Wt+1,Wt+1,Wt+2,Wt+3)}const ut=new ae;ut.setAttribute("position",new It(H,3)),ut.setAttribute("uv",new It(rt,2)),ut.setIndex(dt),ut.computeVertexNormals(),y(ut,f.darkWood).name="望板封边";for(let gt=0;gt<$t;gt++)for(let Kt=0;Kt<Lt;Kt++)ue(Zt,gt,(Kt+.5)/Lt,!0),Kt>0&&ue(Zt,gt,Kt/Lt,!1);for(let gt=1;gt<Lt;gt++){const Kt=oe(Zt,1,gt/Lt),Qt=Kt.clone().sub(oe(Zt,.995,gt/Lt)).normalize(),Wt=nt/Lt*.29;Kt.y+=Ru(.5,1,!1,nt/Lt)-Wt,v.push({end:Kt,facing:Qt,radius:Wt})}const et=Array.from({length:25},(gt,Kt)=>oe(Zt,1,Kt/24).add(jt(0,-.11,0)));L(et,.052,f.darkWood,r,30,8).userData.priorSurfaceCount=Lt-1,L(et.map(gt=>gt.clone().add(jt(0,-.078,0))),.025,f.darkWood,r,30,6);const Ct=nt>3?22:16;for(let gt=0;gt<Ct;gt++){const Kt=oe(Zt,gt/Ct,0).add(jt(0,.065,0)),Qt=oe(Zt,(gt+1)/Ct,0).add(jt(0,.065,0)),Wt=Qt.clone().sub(Kt).normalize(),ve=jt(Wt.z,0,-Wt.x).normalize(),Re=Wt.clone().cross(ve).normalize(),Ie=y(Nf(!1),f.tileLight,Kt.clone().lerp(Qt,.5));Ie.scale.set(.14,.13,Kt.distanceTo(Qt)*1.035),Ie.quaternion.setFromRotationMatrix(new Ee().makeBasis(ve,Re,Wt)),Ie.name="垂脊·分节搭接陶瓦",M.ridgeCaps++,Ie.updateMatrix(),y(LM(Ie.geometry,Ie.matrix,Zt,{inner:Z,outer:nt,base:ht,height:Gt}),f.tileDark).name="垂脊·随形承托"}const Bt=oe(Zt,1,0),ne=jt(Math.cos(Zt*In/6),0,Math.sin(Zt*In/6));L([Bt.clone().add(jt(0,.04,0)),Bt.clone().addScaledVector(ne,.065).add(jt(0,.065,0)),Bt.clone().addScaledVector(ne,.105).add(jt(0,.13,0))],.058,f.tileLight,r,12,8);for(const gt of[.2,.4,.63,.83])L(Array.from({length:9},(Kt,Qt)=>oe(Zt,gt,Qt/8).add(jt(0,-.21,0))),.065,f.darkWood,r,12,8);for(let gt=1;gt<17;gt++){const Kt=Array.from({length:10},(Re,Ie)=>oe(Zt,.05+Ie/9*.92,gt/17).add(jt(0,-.12,0)));L(Kt,.035,f.wood,r,18,6);const Qt=Kt.at(-1),Wt=Qt.clone().sub(Kt.at(-2)).normalize(),ve=y(new qd(.0345,12),m,Qt.clone().addScaledVector(Wt,7e-4));ve.quaternion.setFromUnitVectors(jt(0,0,1),Wt),ve.name="椽头·木材年轮端面"}for(let gt=1;gt<13;gt++)L(Array.from({length:8},(Kt,Qt)=>oe(Zt,.045+Qt/7*.94,gt/13).add(jt(0,-.0565,0))),.0015,f.darkWood,r,9,3).name="檐下·望板拼缝"}for(const Zt of[!1,!0]){const ie=ge[Zt?"pan":"cap"],we=ie.map(yt=>new Vt().setRGB(yt.x/ie[0].x,yt.y/ie[0].y,yt.z/ie[0].z)),xe=(Zt?f.tile:f.tileLight).clone();xe.vertexColors=!0,xe.color.multiplyScalar(Sh);const Ke=TM({inner:Z,outer:nt,base:ht,height:Gt,rows:$t,lanes:Lt},Zt,Zt?Se:le,we,xe);Ke.name=`${nt>3?"下檐":"上檐"}·${Zt?"曲面板瓦":"曲面筒瓦"}`,r.add(Ke),M.roofTiles+=Ke.userData.tileCount}}q(1,4.66,4.48,1.94,27),S(1.21,1.36,.48,0,6.22,0,f.wood,6).rotation.y=Math.PI/6,q(.2,2.49,6.12,1.81,17),S(.235,.244,.1,0,7.95,0,f.tileLight).userData.priorSurfaceCount=4,r.add(F3(v,f.tileLight)),M.eaveEnds=v.length;const D=w(1.62,.53,.08,0,3.95,2.81,f.darkWood);D.name="长衣亭匾额";const R=y(new Do(1.55,.48),new Me({name:"匾额",map:t||jy(),roughness:.48}),jt(0,3.95,2.855));R.name="长衣亭题字";const z=_b(R.material.map);if(z){const Z=new Me({name:"匾额·贴金浮字",color:"#f5d58c",metalness:.48,roughness:.31});y(z,Z,jt(0,3.95,2.855)).name="长衣亭·贴金行笔"}for(const Z of[-.62,.62])w(.025,.15,.035,Z,4.25,2.8,f.brass);M.spandrels=Rb({mesh:y,mats:f,corners:E}),M.craft=Ib({mesh:y,box:w,beam:_,cylinder:S,tube:L,mats:f,endgrain:m,corners:E});const N=new xo({name:"轻纱",color:"#f4e8d3",...i.linen,normalScale:new Yt(.26,.26),side:ye,transparent:!0,opacity:.58,roughness:.88,sheen:.52,sheenColor:new Vt("#fff4e4"),depthWrite:!1});N.forceSinglePass=!0,N.onBeforeCompile=Z=>{yb(Z),Z.uniforms.uClothTime=b,Z.vertexShader=Lb+Z.vertexShader,Z.vertexShader=Z.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      objectNormal.y -= objectNormal.z * clothWave(position.y).y;
      objectNormal = normalize(objectNormal);`),Z.vertexShader=Z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      transformed.z += clothWave(position.y).x;`)},N.customProgramCacheKey=()=>"pavilion-cloth-v50";for(const Z of[0,2,3]){const nt=E[Z],ht=E[(Z+1)%6],Gt=nt.clone().lerp(ht,.5).multiplyScalar(.89);for(const Lt of[-1,1]){const oe=new Ge;oe.userData.dynamic=!0,oe.userData.verticalSweep=0,oe.position.set(Gt.x,0,Gt.z),oe.rotation.y=-Math.atan2(ht.z-nt.z,ht.x-nt.x),r.add(oe);const $t=new Do(.76,na,38,34),le=$t.attributes.position;for(let Zt=0;Zt<le.count;Zt++){const ie=le.getY(Zt),we=le.getX(Zt),xe=zc(we,ie,Lt,Z),Ke=(1+Math.cos(32*we+Z*.34))*.015+.017*(1-(we/.38)**2),yt=ie-Ke*Math.pow(Math.max(0,-ie/1.295),5);le.setXYZ(Zt,xe.x,yt,xe.z)}$t.computeVertexNormals(),$t.setAttribute("clothPhase",new It(new Float32Array(le.count).fill(Z+Lt),1)),$t.computeBoundingBox(),$t.boundingBox.expandByVector(jt(0,0,.119)),$t.boundingSphere=$t.boundingBox.getBoundingSphere(new Tr);const Se=y($t,N,jt(Lt*.93,2.77,0),oe);Se.castShadow=!1,Se.userData.deforming=!0,Se.userData.verticalSweep=0;const ge=new Ge;ge.name=`束帘系环·${Z}·${Lt}`,ge.userData.dynamic=!0,ge.userData.verticalSweep=0,ge.userData.clothTiePhase=Z+Lt,ge.position.set(Lt*.93,2.77+wa,zc(0,wa).z+Yf(wa,0,Z+Lt).offset),oe.add(ge),x.push(ge);const ue=new Vo(.09,.005,4,20);ue.rotateX(Math.PI/2),ue.scale(1,1,.36),y(ue,f.brass,null,ge),y(new vs(.012,8,6),f.brass,jt(.015,0,.035),ge);for(const Zt of[-1,1]){const ie=.019*Zt;L([jt(.015,0,.035),jt(ie,-.039,.044),jt(.013*Zt,-.097,.039)],.0021,f.brass,ge,7,4);const we=y(new vs(.008,8,6),f.brass,jt(.013*Zt,-.107,.039),ge);we.scale.y=1.85}}}const k=zp(f.lantern);for(const Z of[0,1,2,4]){const nt=E[Z].clone().lerp(E[(Z+1)%6],.5).multiplyScalar(1.04);Z===1&&(nt.x=-1.02);const ht=new Ge;ht.name="悬灯",ht.position.set(nt.x,4.12,nt.z),ht.userData.dynamic=!0,r.add(ht),ht.userData.verticalSweep=.05,S(.015,.015,.3,0,-.132,0,f.brass,8,ht).name="悬灯·接梁吊杆";const Gt=y(My(),k,null,ht);Gt.name="悬灯·双面薄纸罩";for(let Lt=0;Lt<8;Lt++){const oe=Array.from({length:17},($t,le)=>{const[Se,ge,ue]=Rp(le/16,Lt/8),Zt=Lt*In/8;return jt(Se+.003*Math.cos(Zt),ge,ue+.003*Math.sin(Zt))});L(oe,.0045,g,ht,20,6).name="悬灯·贴合纸罩竹骨"}bb({mesh:y,tube:L,group:ht,brass:f.brass,bamboo:g}),p.push(ht),h.push(jt(nt.x,3.59,nt.z))}const O=new ms(6.22,6.8,.55,64),K=O.attributes.position;for(let Z=0;Z<K.count;Z++){const nt=K.getX(Z),ht=K.getZ(Z),Gt=Math.atan2(ht,nt),Lt=1+Math.sin(Gt*7)*.025+Math.sin(Gt*13+.7)*.012;K.setX(Z,nt*Lt),K.setZ(Z,ht*Lt*.89)}O.computeVertexNormals();const G=y(C(O),f.soil,jt(0,-.32,0),s);for(let Z=0;Z<47;Z++){const nt=Z/47*In;if(nt>.99&&nt<2.13)continue;const ht=6.1+Cn()*.28,Gt=y(i0(.34+Cn()*.24,Z),f.bankRock,jt(Math.cos(nt)*ht,-.13+Cn()*.1,Math.sin(nt)*ht*.88),s);Gt.scale.set(1.35,.6+Cn()*.5,.9),Gt.rotation.set(Cn(),Cn()*4,Cn()),Ff(Gt,Z,nt,y,f.bankRock);const Lt=.54+.49*(.5+.5*Math.sin(3.71*Z+1.4));Gt.scale.y*=Lt,Gt.scale.x*=.96+.23*Math.sin(2.7*Z+.6),Gt.position.y-=.045+.085*(1-Lt),Gt.rotation.x-=.113}const B=new Jr(Array.from({length:65},(Z,nt)=>jt(0,Ms(nt/64),5+nt/64*6.5)));for(let Z=0;Z<24;Z++)y(vh(B,(Z+.01)/24,(Z+.99)/24,-.915,.915,.18),f.stone,null,s).name="石桥曲面桥板";for(const Z of[-1,1]){const nt=new Ge;nt.name="白石桥·"+(Z<0?"西栏":"东栏"),nt.userData.batchRegion=!0,s.add(nt),zM({garden:nt,box:w,beam:_,mesh:y,mats:f},Z);for(let ht=0;ht<32;ht++)y(nM((ht+.008)/32,(ht+.992)/32),f.stone,jt(Z*.79,0,0),s).name="石桥·顺拱楔形券石";for(const ht of[5.05,11.45])w(.43,.73,.7,Z*.75,-.35,ht,f.stoneDark,s)}const Y=xy({mesh:y,mats:f,garden:s});Object.assign(M,Y);for(const Z of[5.05,11.45]){const nt=w(1.07,.73,.7,0,-.35,Z,f.stoneDark,s);nt.name="石桥·通宽桥台承托",nt.userData.surfaceSeed=191e3+Math.round(Z*100)}const W=jt(2,-.03,23),j=13,J=12.5;function $(Z,nt=1){const ht=1+Math.sin(Z*5+.4)*.025+Math.sin(Z*11)*.018;return jt(W.x+Math.cos(Z)*j*nt*ht,W.y,W.z+Math.sin(Z)*J*nt*ht)}const F=new zo;for(let Z=0;Z<=120;Z++){const nt=$(Z/120*In);Z===0?F.moveTo(nt.x,-nt.z):F.lineTo(nt.x,-nt.z)}const V=new Po(F,{depth:.65,bevelEnabled:!0,bevelThickness:.17,bevelSize:.3,bevelSegments:2,steps:1});V.rotateX(-Math.PI/2);const ot=y(C(V),f.soil,jt(0,-.89,0),s),U=Mb(ot.geometry,ot.position.y);ot.geometry.dispose(),ot.geometry=U.geometry,M.relief=U.metrics;const st=(Z,nt)=>Z<8?-.045:mt(nt,Z);function mt(Z,nt){return U.height(Z,nt)??-.07}let ft=0,at=1;for(let Z=0;Z<30;Z++){const nt=(ft+at)/2;a.getPointAt(nt).z<11.505?ft=nt:at=nt}M.court=xM({garden:s,mats:f,box:w,mesh:y,path:a,start:at});for(let Z=0;Z<189;Z++)Cn();const xt=[];for(let Z=0;Z<93;Z++){const nt=Z/93*In,ht=$(nt);if(ht.z<12&&Math.abs(ht.x)<1.35)continue;const Gt=.28+Cn()*.28,Lt=y(i0(Gt,ht.z<18?Z+100:void 0),f.bankRock,ht.add(jt(0,-.13,0)),s);Lt.scale.set(1.5,.55+Cn()*.55,.8),Lt.rotation.set(Cn(),Cn()*In,Cn()),Lt.name="临水·外岸",ht.z<18?Ff(Lt,Z+100,Math.atan2(ht.z-23,ht.x-2),y,f.bankRock):xt.push({i:Z,rock:Lt,radius:Gt,a:nt})}M.court.bank=jM(xt,$);const it=new Ge;it.name="月洞门·桥头入园",it.position.set(4.7,.01,16.3),it.rotation.y=.57,s.add(it);for(const Z of[-1,1]){const nt=w(5.06,.09,.42,0,3.37,Z*.25,f.tileDark,it);nt.rotation.x=Z*.23,nt.userData.gateCoping=!0;for(let ht=0;ht<38;ht++){const Gt=y(Nf(!1),f.tileLight,jt((ht-18.5)*.13,3.43,Z*.25),it);Gt.scale.set(.124,.13,.42),Gt.rotation.set(Z*.23,Z<0?Math.PI:0,0),M.roofTiles++,Gt.userData.gateCoping=!0,ht===0&&Z<0&&(Gt.userData.priorSurfaceCount=11)}}L([jt(-2.51,3.48,0),jt(0,3.5,0),jt(2.51,3.48,0)],.065,f.tileLight,it,20,8).userData.gateCoping=!0;for(const[Z,nt]of ki){w(.42,.15,.42,Z,.1,nt,f.stoneDark,s),w(.24,.52,.24,Z,.4,nt,f.stone,s),w(.34,.06,.34,Z,.69,nt,f.stoneDark,s);for(const Gt of[-1,1])for(const Lt of["x","z"]){const oe=w(Lt==="x"?.003:.22,.22,Lt==="z"?.003:.22,Z+(Lt==="x"?Gt*.11:0),.81,nt+(Lt==="z"?Gt*.11:0),f.lantern,s),$t=oe.geometry.attributes.uv;for(let le=0;le<$t.count;le++)$t.setXY(le,.028+$t.getX(le)*.068,.06+$t.getY(le)*.88);oe.name="石灯·独立薄纸窗"}const ht=w(.28,.028,.28,Z,.927,nt,f.stoneDark,s);ht.name="石灯·承檐顶框",ht.userData.surfaceSeed=192e3+Math.round(Z*100);for(const Gt of[-.13,.13])for(const Lt of[-.13,.13])w(.04,.24,.04,Z+Gt,.82,nt+Lt,f.stone,s);s.children.at(-1).userData.priorSurfaceCount=1,h.push(jt(Z,.83,nt))}const St=new xo({name:"青瓷茶器",color:"#a1cbb9",roughness:.23,ior:1.49,clearcoat:.64,clearcoatRoughness:.105,vertexColors:!0});M.treeAudit=ny(s,f.bark,M);const{material:Mt,windTime:Ft}=Eh({meadowMap:l}),X=Array.from({length:64},(Z,nt)=>{const ht=Math.PI/2-nt*In/64,Gt=1+Math.sin(ht*7)*.025+Math.sin(ht*13+.7)*.012;return{x:Math.cos(ht)*6.22*Gt,z:Math.sin(ht)*6.22*Gt*.89}}),I=Array.from({length:120},(Z,nt)=>$(nt/120*In));G.updateWorldMatrix(!0,!1),ot.updateWorldMatrix(!0,!1);const Q=new mu(jt(0,1,0),jt(0,-1,0),0,1.13),lt=(Z,nt,ht)=>(Q.ray.origin.set(Z,1,nt),Q.intersectObject(ht?G:ot)[0]?.point.y),vt=Ch(s),{placements:ct,counts:Ut}=sb({islandOutline:X,shoreOutline:I,pathPoints:c,surfaceHeight:lt,cover:u,shelter:vt,groundAt:st});M.court.mergedMargins=Th(s,ct,Mt),M.grass=Ut,o.userData.detailCounts=M;const At=new Me({name:"岸基·湿润土壤",vertexColors:!0,roughness:1,...d.sediment,normalScale:new Yt(.65,.65)});eb(f.soil,At,l,d.sediment);const zt=e??Du();for(const Z of[G,ot]){let oe=function(Zt){const ie=new ae;for(const[we,xe]of[["position",3],["normal",3],["uv",2],["color",3]])ie.setAttribute(we,new It(Zt[we],xe));return ie};const nt=Z.geometry,ht=nt.attributes,{turf:Gt,earth:Lt}=Ab({position:ht.position.array,normal:ht.normal.array,uv:ht.uv.array,color:ht.color.array,index:nt.index?.array},Z.position.y);Z.geometry=oe(Gt);const $t=y(oe(Lt),At,Z.position.clone(),s);$t.name="完整岸基·泥土剖面";const[le,Se]=Z===G?[0,0]:[2,23],ge=qb(ht.position.array,Z.position.y,le,Se,(Zt,ie,we)=>Fr(zt.height,Zt,ie,we)),ue=y(oe(ge),At,null,s);ue.name="岸基·连续埋入湖底",ue.castShadow=!1,nt.dispose()}const Dt=[];M.courtPlants=xb({garden:s,mats:f,groundAt:st,shelter:vt,breeze:Dt}),Rg(o),M.moonGate=vM({gate:it,mats:f}),Object.assign(M.court,it.userData.wings),M.gardenCraft=Xb({garden:s,pavilion:r,gate:it,mats:f,porcelain:St,surfaces:i,shelter:vt,cover:u,groundAt:st}),M.timberCuts=zb(o,m),M.gardenStones=gy(o,i,vt,c,st),M.lotus=uy(o,zt,d.sediment);const Tt=gb({mesh:y,box:w,garden:s,mats:f});Cb(o),Ob(o);const Ot=NM(o);M.peachDrift=Ot.count,M.jewels=AM(o,i.patina),qM(o),M.springTree=WM(o,f.bark);const Jt=o.getObjectByName("东汀·临波桃枝").geometry,{normal:Nt,uv:ce}=Jt.attributes,tt=new hu(new Int8Array(3*Nt.count),3,!0),Et=new Qi(new Uint16Array(2*ce.count),2);for(let Z=0;Z<Nt.count;Z++)tt.setXYZ(Z,Nt.getX(Z),Nt.getY(Z),Nt.getZ(Z)),Et.setXY(Z,ce.getX(Z),ce.getY(Z));Jt.setAttribute("normal",tt),Jt.setAttribute("uv",Et);const Pt=new Ge;Pt.name="疏影西廊与竹庭";const kt=new Ge;kt.name="庭岸·四时草木",M.westGarden=vb(Pt,{mats:f,surfaces:i,groundAt:st,pondGrid:zt,grassMaterial:Mt,understory:kt,placements:ct,shelter:vt,pathPoints:c,windTime:Ft}),Vx(kt,i),M.gateCarving=aM(kt,i),M.walk=MM(kt,a,at,i);const wt=SM(kt,{mats:f,shoreEdge:$,groundAt:st});M.waterfront=wt.counts,M.groundLitter=bh(kt,ct,st),Pt.updateMatrixWorld(!0),Pt.userData.geometryMetrics=Rc(Pt);const bt=new Ge;bt.name="依汀画舫及泊碇";const ee=Wy(bt,{mats:f,surfaces:i,porcelain:St,pondGrid:zt,lightPositions:h});return h.push(Tt),bt.userData.geometryMetrics=Rc(bt),bt.userData.design=ee.stats,o.userData.geometryMetrics=Rc(o),o.userData.design={type:"original-artistic-pavilion",units:"metres",roofDeckThickness:.055,pavingRadius:3.74,revision:56},{root:o,outerRoot:Pt,terrain:kt,boatRoot:bt,silkLamp:k,boatStats:ee.stats,lanternMaterial:f.lantern,lightPositions:h,islandLight:Tt,pondSurfaces:d,update(Z){Ot.update(Z),wt.update(Z),Ft.value=Z;for(const nt of Dt)nt(Z);b.value=Z,ee.update(Z);for(const nt of x)nt.position.z=zc(0,wa).z+Yf(wa,Z,nt.userData.clothTiePhase).offset,nt.updateMatrixWorld(!0);p.forEach((nt,ht)=>{nt.rotation.z=Math.sin(Z*.63+ht)*.018,nt.updateMatrixWorld(!0),h[ht].set(0,-.53,0).applyMatrix4(nt.matrixWorld)})}}}const Vy={wood:"wood-color-52.jpg",woodDetail:"wood-detail-52.jpg",bark:"bark-color-52.jpg",barkDetail:"bark-detail-52.jpg",stone:"facing-color-52.jpg",stoneDetail:"facing-detail-52.jpg",crag:"crag-color-52.jpg",cragDetail:"crag-detail-52.jpg",tile:"blue-clay.jpg"};async function Yy(t,n=e=>new Id().loadAsync(e)){const e=await Promise.all(Object.entries(Vy).map(async([o,r])=>[o,await Kh(()=>n(`${t}textures/${r}`),()=>{})]));return Object.fromEntries(e)}async function Kh(t,n,e=12e3){let o;try{return await Promise.race([Promise.resolve().then(t),new Promise((r,s)=>{o=setTimeout(()=>s(new Error("Asset load timed out")),e)})])}catch(r){return console.warn("Using local material fallback:",r.message),n()}finally{clearTimeout(o)}}const Js=Object.freeze([[-6.9,5.8],[5.7,7.2],[-8.8,-1.8],[8.8,.1],[-3,-8.5],[3.5,-8.4]]);function Uh(t,n){const e=Math.hypot(t,n/.89)-6.25,o=(Math.hypot((t-2)/13,(n-23)/12.5)-1)*12.5,r=Math.max(0,Math.min(e,o));return-(.34+Math.min(4.35,r**1.18*.86))+.04}function xa(t,n,e){let o=1/0,r=0,s=0;for(let i=0;i<3;i++){const a=i===1?2:0,c=i===1?23:0,u=i===0?7.35:i===1?14.6:15.8,l=i===0?6.72:i===1?14.1:14.4,d=(t-a)/u,f=(n-c)/l,m=Math.hypot(d,f),g=i===2?-1:1,v=(m-1)*Math.min(u,l)*g;if(v<o){o=v;const p=d/u,h=f/l,x=Math.hypot(p,h)||1;r=p/x*g,s=h/x*g,m<1e-8&&(r=1,s=0)}}return e[0]=o,e[1]=r,e[2]=s,e[3]=Uh(t,n),RM(t,n,e),e}const Jy=192,Zy=18,Hr=.1,Ss=6,Xi=(t,n,e)=>Math.max(n,Math.min(e,t)),$y=(t,n,e)=>{const o=Xi((e-t)/(n-t),0,1);return o*o*(3-2*o)};function Qy(t,n,e){return!Number.isFinite(t+n+e)||t<0||n<=.015||e<=0?0:.02*Xi(e/.6,.5,1.4)*Xi(n/.46,0,1.4)**2*Math.exp(-3.2*t)}function t5(t,n,e,o,r){if(r[0]=r[1]=r[2]=0,t<=0||t>=e)return r;const s=.22+.31*t,i=n/s;if(Math.abs(i)>=1)return r;const a=Math.PI*t/e,c=Math.sin(a),u=c*c,l=1-i*i,d=l*l,f=Math.sqrt(n*n+.04),m=6.8,g=m*(t-.74*(f-.2)),v=Math.cos(g),p=Math.sin(g),h=u*d,x=Math.sin(2*a)*Math.PI/e*d+u*4*l*i*i*.31/s,b=-u*4*l*i/s;return r[0]=o*h*v,r[1]=o*(x*v-h*m*p),r[2]=o*(b*v+h*m*.74*n/f*p),r}function e5({size:t=Jy,half:n=Zy,shoreMask:e=!0}={}){const o=2*n/t,r=Float32Array.from({length:t},(f,m)=>-n+(m+.5)*o),s=new Float32Array(t*t),i=new Float32Array(t*t),a=new Float32Array(t*t),c=new Uint8Array(t*t*4),u=new Float64Array(3);for(let f=0;f<t;f++)for(let m=0;m<t;m++){const g=f*t+m;a[g]=e?$y(.02,.38,We-Uh(r[m],r[f])):1,c[g*4]=c[g*4+1]=128,c[g*4+3]=255}let l={sources:0,visited:0,maxSlope:0,ms:0,updates:0};function d(f){const m=performance.now();s.fill(0),i.fill(0);let g=0,v=0,p=0;for(let h=0;h+Ss<=f.length;h+=Ss){const x=f[h],b=f[h+1],M=f[h+2],y=f[h+3],w=f[h+4],S=f[h+5];if(!Number.isFinite(x+b+M+y+w+S))continue;const _=Qy(We-b,w,S);if(_<12e-5)continue;const L=Xi(1.5+w*2.3,1.5,2.8),C=.22+.31*L,E=Math.cos(y),P=Math.sin(y),A=-P,T=E,q=x-E*L,D=M-P*L,R=Math.max(0,Math.floor((Math.min(x,q)-C+n)/o)),z=Math.min(t-1,Math.ceil((Math.max(x,q)+C+n)/o)),N=Math.max(0,Math.floor((Math.min(M,D)-C+n)/o)),k=Math.min(t-1,Math.ceil((Math.max(M,D)+C+n)/o));if(!(R>z||N>k)){g++;for(let O=N;O<=k;O++)for(let K=R;K<=z;K++){v++;const G=O*t+K;if(a[G]===0)continue;const B=r[K]-x,Y=r[O]-M,W=-(B*E+Y*P),j=B*A+Y*T;t5(W,j,L,_,u),s[G]+=(E*u[1]-A*u[2])*a[G],i[G]+=(P*u[1]-T*u[2])*a[G]}}}for(let h=0;h<s.length;h++){const x=s[h],b=i[h],M=x*x+b*b,y=M>Hr*Hr?Hr/Math.sqrt(M):1;p=Math.max(p,M),c[h*4]=128+Math.round(x*y/Hr*127),c[h*4+1]=128+Math.round(b*y/Hr*127)}return l={sources:g,visited:v,maxSlope:Math.min(Hr,Math.sqrt(p)),ms:performance.now()-m,updates:l.updates+1},c}return{data:c,size:t,half:n,update:d,stats:()=>({...l})}}function n5(t=512){const n=new Uint8Array(t*t*2),e=new qo(n,t,t,Ji);e.minFilter=e.magFilter=qn,e.generateMipmaps=!1,e.needsUpdate=!0;const o=t/36;function r(s,i){n.fill(0);const a=1/Math.sqrt(1.333**2-1+i.y**2);for(let c=0;c<s.length;c+=Ss){const u=We-s[c+1],l=s[c+3],d=s[c+5];if(!(u>0&&d>0))continue;const f=(18+s[c]+i.x*u*a)*o-.5,m=(18+s[c+2]+i.z*u*a)*o-.5,g=Math.cos(l),v=Math.sin(l),p=o*d*.63,h=o*(d*.18+.043),x=Math.min(255,Math.round(u*60));for(let b=Math.max(0,Math.floor(m-p));b<=Math.min(t-1,m+p);b++)for(let M=Math.max(0,Math.floor(f-p));M<=Math.min(t-1,f+p);M++){const y=((M-f)*g+(b-m)*v)/p,w=((b-m)*g-(M-f)*v)/h,S=Math.max(0,1-y*y-w*w),_=2*(M+b*t);255*S>n[_]&&(n[_]=Math.round(255*S),n[_+1]=x)}}e.needsUpdate=!0}return{tex:e,update:r}}function o5(t){const n=!!(t?.createQuery&&t?.getQueryParameter);let e=null,o=0,r=0,s=0,i=null;const a=t?.ANY_SAMPLES_PASSED;function c(){i=null,r=0,o++}function u(d){return!n||((!i||i.some((f,m)=>Math.abs(f-d[m])>1e-8))&&(c(),i=d.slice()),e&&t.getQueryParameter(e.query,t.QUERY_RESULT_AVAILABLE)&&(e.epoch===o&&(r=t.getQueryParameter(e.query,t.QUERY_RESULT)?0:r+1),t.deleteQuery(e.query),e=null),r<2)?!1:(s++,!0)}let l=!1;return{hidden:u,invalidate:c,begin(){if(!n||e)return;const d=t.createQuery();d&&(t.beginQuery(a,d),e={query:d,epoch:o},l=!0)},end(){l&&(t.endQuery(a),l=!1)},dispose(){e&&t.deleteQuery(e.query),e=null},stats:()=>({occluded:r>=2,skipped:s})}}class rc extends me{constructor(n,e={}){super(n),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new fr;const o=this,r=e.color!==void 0?new Vt(e.color):new Vt(8355711),s=e.textureWidth||512,i=e.textureHeight||512,a=e.clipBias||0,c=e.shader||rc.ReflectorShader,u=e.multisample!==void 0?e.multisample:4,l=new Ga,d=new pt,f=new pt,m=new pt,g=new Ee,v=new pt(0,0,-1),p=new gn,h=new pt,x=new pt,b=new gn,M=new Ee,y=this.camera,w=new Ao(s,i,{samples:u,type:Jo}),S=new wn({name:c.name!==void 0?c.name:"unspecified",uniforms:Es.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=w.texture,S.uniforms.color.value=r,S.uniforms.textureMatrix.value=M,this.material=S,this.onBeforeRender=function(_,L,C){if(f.setFromMatrixPosition(o.matrixWorld),m.setFromMatrixPosition(C.matrixWorld),g.extractRotation(o.matrixWorld),d.set(0,0,1),d.applyMatrix4(g),h.subVectors(f,m),h.dot(d)>0===!0&&this.forceUpdate===!1)return;h.reflect(d).negate(),h.add(f),g.extractRotation(C.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(m),x.subVectors(f,v),x.reflect(d).negate(),x.add(f),y.position.copy(h),y.up.set(0,1,0),y.up.applyMatrix4(g),y.up.reflect(d),y.lookAt(x),y.far=C.far,y.updateMatrixWorld(),y.projectionMatrix.copy(C.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(y.projectionMatrix),M.multiply(y.matrixWorldInverse),M.multiply(o.matrixWorld),l.setFromNormalAndCoplanarPoint(d,f),l.applyMatrix4(y.matrixWorldInverse),p.set(l.normal.x,l.normal.y,l.normal.z,l.constant);const P=y.projectionMatrix;b.x=(Math.sign(p.x)+P.elements[8])/P.elements[0],b.y=(Math.sign(p.y)+P.elements[9])/P.elements[5],b.z=-1,b.w=(1+P.elements[10])/P.elements[14],p.multiplyScalar(2/p.dot(b)),P.elements[2]=p.x,P.elements[6]=p.y,P.elements[10]=p.z+1-a,P.elements[14]=p.w,o.visible=!1;const A=_.getRenderTarget(),T=_.xr.enabled,q=_.shadowMap.autoUpdate;_.xr.enabled=!1,_.shadowMap.autoUpdate=!1,_.setRenderTarget(w),_.state.buffers.depth.setMask(!0),_.autoClear===!1&&_.clear(),_.render(L,y),_.xr.enabled=T,_.shadowMap.autoUpdate=q,_.setRenderTarget(A);const D=C.viewport;D!==void 0&&_.state.viewport(D),o.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),o.material.dispose()}}}rc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};class ac extends me{constructor(n,e={}){super(n),this.isRefractor=!0,this.type="Refractor",this.camera=new fr;const o=this,r=e.color!==void 0?new Vt(e.color):new Vt(8355711),s=e.textureWidth||512,i=e.textureHeight||512,a=e.clipBias||0,c=e.shader||ac.RefractorShader,u=e.multisample!==void 0?e.multisample:4,l=this.camera;l.matrixAutoUpdate=!1,l.userData.refractor=!0;const d=new Ga,f=new Ee,m=new Ao(s,i,{samples:u,type:Jo});this.material=new wn({name:c.name!==void 0?c.name:"unspecified",uniforms:Es.clone(c.uniforms),vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,transparent:!0}),this.material.uniforms.color.value=r,this.material.uniforms.tDiffuse.value=m.texture,this.material.uniforms.textureMatrix.value=f;const g=(function(){const b=new pt,M=new pt,y=new Ee,w=new pt,S=new pt;return function(L){return b.setFromMatrixPosition(o.matrixWorld),M.setFromMatrixPosition(L.matrixWorld),w.subVectors(b,M),y.extractRotation(o.matrixWorld),S.set(0,0,1),S.applyMatrix4(y),w.dot(S)<0}})(),v=(function(){const b=new pt,M=new pt,y=new Eo,w=new pt;return function(){o.matrixWorld.decompose(M,y,w),b.set(0,0,1).applyQuaternion(y).normalize(),b.negate(),d.setFromNormalAndCoplanarPoint(b,M)}})(),p=(function(){const b=new Ga,M=new gn,y=new gn;return function(S){l.matrixWorld.copy(S.matrixWorld),l.matrixWorldInverse.copy(l.matrixWorld).invert(),l.projectionMatrix.copy(S.projectionMatrix),l.far=S.far,b.copy(d),b.applyMatrix4(l.matrixWorldInverse),M.set(b.normal.x,b.normal.y,b.normal.z,b.constant);const _=l.projectionMatrix;y.x=(Math.sign(M.x)+_.elements[8])/_.elements[0],y.y=(Math.sign(M.y)+_.elements[9])/_.elements[5],y.z=-1,y.w=(1+_.elements[10])/_.elements[14],M.multiplyScalar(2/M.dot(y)),_.elements[2]=M.x,_.elements[6]=M.y,_.elements[10]=M.z+1-a,_.elements[14]=M.w}})();function h(b){f.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),f.multiply(b.projectionMatrix),f.multiply(b.matrixWorldInverse),f.multiply(o.matrixWorld)}function x(b,M,y){o.visible=!1;const w=b.getRenderTarget(),S=b.xr.enabled,_=b.shadowMap.autoUpdate;b.xr.enabled=!1,b.shadowMap.autoUpdate=!1,b.setRenderTarget(m),b.autoClear===!1&&b.clear(),b.render(M,l),b.xr.enabled=S,b.shadowMap.autoUpdate=_,b.setRenderTarget(w);const L=y.viewport;L!==void 0&&b.state.viewport(L),o.visible=!0}this.onBeforeRender=function(b,M,y){y.userData.refractor!==!0&&g(y)&&(v(),h(y),p(y),x(b,M,y))},this.getRenderTarget=function(){return m},this.dispose=function(){m.dispose(),o.material.dispose()}}}ac.RefractorShader={name:"RefractorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`

		uniform mat4 textureMatrix;

		varying vec4 vUv;

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform vec3 color;
		uniform sampler2D tDiffuse;

		varying vec4 vUv;

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function r5(t){const{nx:n,nz:e}=lh,o=n+1,r=[];for(let v=0;v<e;v++)r.push(v*o);for(let v=0;v<n;v++)r.push(e*o+v);for(let v=e;v>0;v--)r.push(v*o+n);for(let v=n;v>0;v--)r.push(v);const s=[.025,.055,.095,.15,.22,.31,.43,.58,.76,1],i=r.length,a=t.position.length/3,c=a+i*s.length;if(c>=65535)throw new Error("Sediment continuation exceeds 16-bit index budget");const u=new Float32Array(c*3),l=new Float32Array(c*3),d=new Float32Array(c*2),f=new Uint16Array(t.index.length+s.length*i*6);u.set(t.position),l.set(t.color),d.set(t.uv),f.set(t.index);let m=r,g=t.index.length;for(let v=0;v<s.length;v++){const p=s[v],h=[];for(let x=0;x<i;x++){const b=r[x],M=t.position[b*3],y=t.position[b*3+2],w=Math.hypot(M,y),S=(w+(115-w)*p)/w,_=M*S,L=y*S,C=dh(_,L),E=a+v*i+x;u.set([_,C,L],E*3),l.set(qu(_,L),E*3),d.set([_/1.35,-L/1.35],E*2),h.push(E)}for(let x=0;x<i;x++){const b=(x+1)%i;f.set([m[x],h[x],h[b],m[x],h[b],m[b]],g),g+=6}m=h}return{position:u,color:l,uv:d,index:f,nearVertexCount:a,perimeterCount:i,ringCount:s.length}}function a5(t=256,n=159046){const e=t*t,o=new Float32Array(e),r=new Float32Array(e),s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,i=Float32Array.from({length:t},(d,f)=>Math.cos(Math.PI*2*f/t));for(let d=0;d<104;d++){const f=4+48*s()**2,m=.87+(s()+s()-1)*1.24,g=Math.round(Math.cos(m)*f),v=Math.round(Math.sin(m)*f),p=(.26+.74*s())*Math.exp(-f*.018)/Math.hypot(g,v),h=Math.floor(s()*t);for(let x=0,b=0;x<t;x++){let M=h+v*x+t*t;for(let y=0;y<t;y++,b++,M+=g){const w=p*i[M%t];o[b]+=w*g,r[b]+=w*v}}}let a=0;for(let d=0;d<e;d++)a+=o[d]*o[d]+r[d]*r[d];const c=.332*Math.sqrt(e/a),u=new Uint8Array(4*e);for(let d=0;d<e;d++){const f=o[d]*c,m=r[d]*c,g=127.5/Math.sqrt(1+f*f+m*m);u[4*d]=Math.round(127.5+f*g),u[4*d+1]=Math.round(127.5+m*g),u[4*d+2]=Math.round(127.5+g),u[4*d+3]=255}const l=new qo(u,t,t);return l.name="微风·池面细波",l.wrapS=l.wrapT=ro,l.generateMipmaps=!0,l.magFilter=qn,l.minFilter=Hn,l.needsUpdate=!0,l}const Zs=Object.freeze({low:Object.freeze({label:"流畅",dpr:1.65,pixels:1536e3,shadow:1024,reflection:.58,refraction:.72,waterMax:768,reflectionHz:8,refractionHz:18,wakeHz:15,shadowHz:3,nearBlades:2.9,grassNear:9,grassFar:20,reflectionTaps:1}),balanced:Object.freeze({label:"均衡",dpr:1.8,pixels:252e4,shadow:1536,reflection:.6,refraction:.74,waterMax:1280,reflectionHz:12,refractionHz:30,wakeHz:20,shadowHz:5,nearBlades:4.6,grassNear:15,grassFar:32,reflectionTaps:3}),high:Object.freeze({label:"精细",dpr:2,pixels:48e5,shadow:3072,reflection:.85,refraction:1,waterMax:2048,reflectionHz:24,refractionHz:60,wakeHz:24,shadowHz:10,nearBlades:6.9,grassNear:26,grassFar:48,reflectionTaps:5})});function kh(t,n,e,o){return Math.min(Math.max(.1,e),o.dpr,Math.sqrt(o.pixels/Math.max(1,t*n)))}function c0(t,n,e,o,r){const s=Math.min(e*o,r/Math.max(1,t,n));return[Math.max(1,Math.round(t*s)),Math.max(1,Math.round(n*s))]}function s5(t="balanced"){let n=t,e=0,o=0,r=0,s=0;return{get level(){return n},get frameMs(){return r},reset(i=n){n=i,e=o=r=s=0},sample(i){if(!Number.isFinite(i)||i<=0||i>5e3||(i=Math.min(i,1e3),r=r?r*.94+i*.06:i,s+=i,s<1800))return null;e=r>32?e+i:Math.max(0,e-i*2),o=r<18.5?o+i:0;const a=["low","balanced","high"];let c=a.indexOf(n);return e>=2200&&c>0?(n=a[c-1],e=o=s=0,n):o>=14e3&&c===0?(n="balanced",e=o=s=0,n):null}}}function l0(){let t=null,n=-1/0;return{invalidate(){t=null,n=-1/0},shouldRender(e,o,r){return!t||t.length!==e.length||e.some((s,i)=>Math.abs(s-t[i])>1e-8)||r>0&&o-n>=1/r-1e-8},commit(e,o){(!t||t.length!==e.length)&&(t=new Float64Array(e.length)),t.set(e),n=o}}}function i5(t,n,e=1){const o=n.grassNear+(e===1?2:-2),r=n.grassFar+(e===.25?-3:3);return t<=o?1:t<=r?.5:.25}function c5(t,n,e){let o=!1,r=null,s=0;function i(){const a=s;r=t(c=>{if(!(!o||a!==s)){r=null;try{e(c)}catch(u){throw o=!1,s++,u}o&&a===s&&r===null&&i()}})}return{start(){o||(o=!0,s++,i())},stop(){o=!1,s++,r!==null&&n(r),r=null},get running(){return o}}}const l5=`
  #include <common>
  #include <fog_pars_vertex>
  uniform float time;
  uniform mat4 reflectionMatrix;
  uniform mat4 refractionMatrix;
  varying vec4 reflectionCoord;
  varying vec4 refractionCoord;
  varying vec3 worldSurface;
  varying vec3 largeNormal;
  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vec2 p = worldPosition.xz;
    float a = dot(p, vec2(0.83, 0.37)) - time * 0.77;
    float b = dot(p, vec2(-0.49, 1.17)) - time * 0.95;
    float wave = sin(a) * 0.014 + sin(b) * 0.008;
    worldPosition.y += wave;
    // Both projective matrices are already world-space. Remove the per-vertex
    // inverse of the object's fixed transform, including on large water grids.
    // Transport the *view ray* to the resting plane, not a displaced
    // vertex to the mirror camera. At grazing angles projecting the crest
    // through the mirror used to put UVs outside its texture and smear edges.
    vec3 toSurface=worldPosition.xyz-cameraPosition;
    float ratio=(modelMatrix[3].y-cameraPosition.y)/min(-.00001,toSurface.y);
    vec4 datum=vec4(cameraPosition+ratio*toSurface,1.);
    reflectionCoord = (reflectionMatrix*datum)/max(ratio,.00001);
    refractionCoord = refractionMatrix * worldPosition;
    vec2 slope = cos(a) * vec2(0.83, 0.37) * 0.014 + cos(b) * vec2(-0.49, 1.17) * 0.008;
    largeNormal = normalize(vec3(-slope.x, 1.0, -slope.y));
    worldSurface = worldPosition.xyz;
    vec4 mvPosition = viewMatrix * worldPosition;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`,u5=`
  #include <common>
  #include <fog_pars_fragment>
  #include <packing>
  uniform sampler2D reflectionMap;
  uniform sampler2D refractionMap;
  uniform sampler2D depthMap;
  uniform sampler2D normalMap0;
  uniform float inspect;
  uniform sampler2D fishShade;
  uniform sampler2D fishWakeMap;
  uniform float fishWakeHalf;
  uniform float fishWakeSlope;
  uniform float fishWakeReady;
  uniform mat4 inverseRefractionViewProjection;
  uniform mat4 refractionViewProjection;
  uniform mat4 waterShadowMatrix;
  uniform sampler2D waterShadowMap;
  uniform vec2 waterShadowTexel;
  uniform float waterShadowReady;
  uniform float waterShadowBias;
  uniform float waterShadowNormalBias;
  uniform float waterShadowRadius;
  uniform vec3 sunDirection;
  uniform vec3 sunColor;
  uniform vec3 scatterColor;
  uniform float illumination;
  uniform vec3 absorption;
  uniform float waterIor;
  uniform float waterLevel;
  uniform float causticStrength;
  uniform vec2 reflectionTexel;
  uniform int reflectionTaps;
  uniform float time;
  varying vec4 reflectionCoord;
  varying vec4 refractionCoord;
  varying vec3 worldSurface;
  varying vec3 largeNormal;

  // Depth 1 is background, not a point on a fictitious distant lake floor.
  bool floorPosition(vec2 uv, out vec3 floorPoint) {
    float depth = texture2D(depthMap, uv).r;
    if (depth > 0.999999) { floorPoint = vec3(0.0); return false; }
    // The inverse of the actual oblique refraction VP is prepared once per
    // pass. A single homogeneous transform replaces two per depth sample.
    vec4 worldPoint = inverseRefractionViewProjection * vec4(uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
    if(abs(worldPoint.w) < 0.000001) { floorPoint = vec3(0.0); return false; }
    floorPoint = worldPoint.xyz / worldPoint.w;
    return floorPoint.y <= waterLevel + 0.025;
  }
  float edgeRoom(vec2 uv) {
    vec2 edge = min(uv, 1.0 - uv);
    return smoothstep(0.0, 0.045, min(edge.x, edge.y));
  }
  float dielectricFresnel(float c) {
    c = clamp(c, 0.0, 1.0);
    float ct = sqrt(max(0.0, 1.0 - (1.0-c*c)/(waterIor*waterIor)));
    float rs = (c-waterIor*ct)/(c+waterIor*ct);
    float rp = (waterIor*c-ct)/(waterIor*c+ct);
    return 0.5*(rs*rs+rp*rp);
  }
  vec2 slopeFromMap(vec3 n) { return n.xy / max(0.35, n.z); }
  // r180 PCF shadow target contains RGBA-packed depth. Reuse the existing
  // directional light shadow; no extra shadow pass and no light shader variant.
  float pondSunVisibility(vec3 point) {
    if(waterShadowReady < 0.5) return 1.0;
    vec4 projected=waterShadowMatrix*vec4(point+vec3(0.0,waterShadowNormalBias,0.0),1.0);
    vec3 q=projected.xyz/projected.w;
    if(any(lessThan(q,vec3(0.0)))||any(greaterThan(q,vec3(1.0)))) return 1.0;
    vec2 delta=waterShadowTexel*waterShadowRadius;
    float result=0.0;
    for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
      vec2 uv=clamp(q.xy+vec2(float(i),float(j))*delta,waterShadowTexel*.5,1.0-waterShadowTexel*.5);
      float depth=unpackRGBAToDepth(texture2D(waterShadowMap,uv));
      result+=step(q.z+waterShadowBias,depth);
    }
    float fade=smoothstep(0.0,0.025,min(min(q.x,q.y),min(1.0-q.x,1.0-q.y)));
    return mix(1.0,result/9.0,fade);
  }
  vec2 projectUnderwater(vec3 point, vec2 fallback) {
    vec4 clip=refractionViewProjection*vec4(point,1.0);
    return clip.w>0.0001 ? clip.xy/clip.w*0.5+0.5 : fallback;
  }

  // Bounded small-slope ray-focusing estimate. The three independent wave
  // curvatures modify the Jacobian of the transmitted light footprint. This
  // is a micro-wave approximation, not another light or an emissive overlay.
  float pondCausticFocus(vec2 q,float depth) {
    float path=min(2.4,max(0.0,depth))*(1.0-1.0/waterIor);
    vec3 h=-vec3(.0045*10.5*10.5,.0065*8.1*8.1,.0075*5.55*5.55)*cos(vec3(
      10.5*dot(q,vec2(.932,.362))-time*2.5,
      8.1*dot(q,vec2(-.479,.878))-time*2.0,
      5.55*dot(q,vec2(.267,.964))-time*1.5))*path;
    float xx=1.0+dot(h,vec3(.932*.932,.479*.479,.267*.267));
    float zz=1.0+dot(h,vec3(.362*.362,.878*.878,.964*.964));
    float xz=dot(h,vec3(.932*.362,-.479*.878,.267*.964));
    return clamp(1.0/max(.52,xx*zz-xz*xz),.66,1.8);
  }
  void main() {
    vec3 toEye = normalize(cameraPosition - worldSurface);
    vec2 p = worldSurface.xz;
    // Distinct directions and wavelengths; detail is filtered by projected
    // footprint so distant ripples do not turn into shimmering white noise.
    // Compute derivatives before the conditional fetches. Texture gradients
    // remain defined even when neighbouring fragments choose different LODs.
    vec2 px=dFdx(p),pz=dFdy(p);
    float footprint = max(length(px), length(pz));
    float detailFade = 1.0 - smoothstep(0.10, 0.55, footprint);
    float mediumFade = 1.0 - smoothstep(0.45, 2.5, footprint);
    vec2 wind=vec2(.802,.597);
    vec2 crossWind=vec2(-wind.y,wind.x);
    float gust=.61+.19*sin(dot(p,wind)*.79-time*.63)+.16*cos(dot(p,crossWind)*1.65+time*.36);
    vec2 drift=wind*time;
    // Shallow coves and lee sides are calmer. A short wave band rides on
    // longer ripples with the deep-water dispersion relation, omega² = g*k.
    float coast=length(p/vec2(1.,.89))-6.22;
    float openWater=smoothstep(.28,3.3,coast);
    float windSkin=(.65+.44*openWater)*(.34+.97*gust);
    vec2 q0=p*.129-drift*.066;
    vec2 slopes=slopeFromMap(texture2D(normalMap0,q0).xyz*2.-1.)*.094;
    mat2 yaw=mat2(.819,-.574,.574,.819);
    vec2 q1=yaw*p*.382-drift*.116+vec2(.431,.061);
    vec2 q2=vec2(-p.y,p.x)*.87-crossWind*.184*time;
    vec2 cap=slopeFromMap(textureGrad(normalMap0,q1,yaw*px*.382,yaw*pz*.382).xyz*2.-1.);
    slopes+=(cap*yaw)*.068*mediumFade;
    vec2 micro=slopeFromMap(texture2D(normalMap0,q2).xyz*2.-1.);
    slopes+=vec2(micro.y,-micro.x)*.043*detailFade;
    float train=dot(p,wind)*11.45+.93*sin(dot(p,crossWind)*2.43-time*1.3)-time*10.6;
    float band=1.-smoothstep(.61,2.97,fwidth(train));
    slopes+=wind*cos(train)*.014*band;
    float ripple=dot(p,crossWind)*33.7+1.37*sin(dot(p,wind)*5.31+time*.51)-time*18.13;
    float resolve=1.-smoothstep(.73,2.89,fwidth(ripple));
    slopes+=crossWind*(.011+.013*gust)*cos(ripple)*resolve*openWater;
    vec2 serpentine=vec2(dot(p,wind),dot(p,crossWind));
    float riffle=serpentine.x*24.1+cos(serpentine.y*11.3-time*1.18)*1.1+sin(serpentine.x*12.9-time*2.19)-time*4.8;
    slopes+=wind*.016*cos(riffle)*resolve*gust;
    slopes*=windSkin*(1.-.08*inspect);
    // A few independent rings where falling petals reach the east cove.
    for(int i=0;i<3;i++){
      float j=float(i);
      vec2 origin=vec2(7.67+2.68*j,2.56-2.13*j);
      vec2 off=p-origin;
      float r=length(off),age=mod(time+1.26+2.13*j,6.3);
      float front=r-.51*age;
      float packet=exp(-front*front*23.)*smoothstep(.0,.31,age)*(1.-smoothstep(.71,2.57,age));
      slopes+=.043*off/max(.025,r)*sin(57.*front+2.9*age)*packet*(1.-smoothstep(.021,.072,footprint));
    }
    // A single filtered sample of the local CPU wake field, independent of fish count.
    vec2 wakeUV=p/(2.0*fishWakeHalf)+0.5;
    if(fishWakeReady>0.5 && footprint<0.6 && all(greaterThan(wakeUV,vec2(0.0))) && all(lessThan(wakeUV,vec2(1.0)))){
      vec2 wake=(textureLod(fishWakeMap,wakeUV,0.0).rg*255.0-128.0)*(fishWakeSlope/127.0);
      float rim=smoothstep(0.0,0.04,min(min(wakeUV.x,wakeUV.y),min(1.0-wakeUV.x,1.0-wakeUV.y)));
      slopes+=wake*1.69*rim*(1.0-smoothstep(0.12,0.6,footprint));
    }
    vec3 normal = normalize(largeNormal + .94*vec3(slopes.x, 0.0, slopes.y));
    float ndv = max(0.001, dot(normal, toEye));
    vec2 refractUV = clamp(refractionCoord.xy / refractionCoord.w, 0.002, 0.998);
    vec3 bed;
    bool hasBed = floorPosition(refractUV, bed);
    float verticalDepth = hasBed ? max(0.0, worldSurface.y - bed.y) : 45.0;
    vec2 screenSlope = (viewMatrix * vec4(normal - vec3(0.0,1.0,0.0), 0.0)).xy;
    // Distortion is perspective-scaled and vanishes at the exact waterline;
    // reject foreground silhouettes and discontinuities in the depth buffer.
    float viewDistance = max(1.0, distance(cameraPosition, worldSurface));
    vec2 distortion = screenSlope * (0.092 + 0.095 / viewDistance);
    // Vertical changes in slope dominate a grazing view of reflecting water.
    // Project the horizontal slope in view space even near the horizon.
    distortion.y += dot(normal.xz,normalize(toEye.xz+vec2(1e-7))) * .149 * (1.-ndv);

    distortion=clamp(distortion,vec2(-.042),vec2(.042));
    // Screen-space refraction with a physical direction. Estimate the hit on
    // the local depth plane, then reject depth discontinuities (fish silhouettes,
    // bridge legs and banks). A bounded footprint avoids off-screen smearing.
    vec3 transmittedRay=refract(-toEye,normal,1.0/waterIor);
    float verticalCos=max(0.12,-transmittedRay.y);
    // Use a continuous reference sheet for screen displacement, then
    // reconstruct depth from that same UV. Using a different parallax offset
    // for fish and bed tore the contours at the depth discontinuities.
    float sheet=.37*min(1.,viewDistance*.28);
    vec2 hitUV=projectUnderwater(worldSurface+transmittedRay*(sheet/verticalCos),refractUV);
    vec2 offset=hitUV-refractUV;
    offset*=min(1.,.014/max(.0001,length(offset)));
    float immersion=smoothstep(.014,.22,verticalDepth);
    // Let the resolved wave facets bend the whole submerged scene. This is
    // continuous across a swimming silhouette, including the fin membrane.
    vec2 waviness=screenSlope*vec2(.065,.083)*(.52+.48*ndv)*(1.-.62*smoothstep(5.,18.,viewDistance));
    vec2 candidate=refractUV+clamp(offset+waviness,vec2(-.025),vec2(.025))*edgeRoom(refractUV)*immersion;
    vec3 refractedHit;
    if(hasBed && floorPosition(candidate,refractedHit)){
      refractUV=candidate;bed=refractedHit;verticalDepth=max(0.,worldSurface.y-bed.y);
    }
    float travel=hasBed?clamp(verticalDepth/verticalCos,0.0,45.0):45.0;
    // The oblique capture uses the real eye. Its path along the view ray
    // diverges from the refracted path near the horizon. Hide submerged
    // silhouettes on the far side of the critical-angle band.
    float angleFade=1.-smoothstep(.095,.45,toEye.y);
    travel=min(45.,travel*(1.+.47*angleFade));
    float directVisibility=pondSunVisibility(worldSurface);
    vec3 transmission = exp(-absorption * travel);
    vec3 bottomLight=hasBed?textureLod(refractionMap,refractUV,0.).rgb:vec3(0.);
    // The refraction target was shaded in air. Approximate the missing incoming light path (sun/sky mixture)
    // without treating the entire shaded refraction target as direct light
    // or applying another absorption pass to reflected radiance.
    if(hasBed && sunDirection.y>0.0){
      float incomingCos=sqrt(max(.01,1.0-(1.0-sunDirection.y*sunDirection.y)/(waterIor*waterIor)));
      float incomingShare=.20+clamp(max(sunColor.r,max(sunColor.g,sunColor.b))*.10,0.0,.32);
      vec3 incoming=exp(-absorption*min(45.0,verticalDepth/incomingCos));
      bottomLight*=mix(vec3(1.0),incoming,incomingShare);
    }
    // Subtle moving caustic bands on shallow surfaces, faded with depth,
    // night lighting and pixel footprint. This is an artistic approximation.
    if(hasBed && causticStrength>0.0 && footprint<.20 && sunDirection.y>0.0) {
      // The light does not enter at the camera's surface intersection.
      // Trace the solar ray back to its own entry point; use that shadow
      // instead of attaching the camera-side shadow to the moving bottom.
      float depth=max(0.0,waterLevel-bed.y);
      vec3 transmittedSun=refract(-sunDirection,vec3(0.0,1.0,0.0),1.0/waterIor);
      vec2 q=bed.xz-transmittedSun.xz*(depth/max(.1,-transmittedSun.y));
      float resolved=1.0-smoothstep(.06,.20,footprint);
      float entryVisibility=pondSunVisibility(vec3(q.x,waterLevel,q.y));
      if(entryVisibility>0.0){
        float focus=pondCausticFocus(q,depth);
        bottomLight*=mix(1.0,focus,causticStrength*exp(-depth*.85)*detailFade*resolved*entryVisibility);
      }
    }
    if(hasBed&&verticalDepth>.29&&abs(bed.x)<18.&&abs(bed.z)<18.){
      vec3 lightPath=refract(-sunDirection,vec3(0.,1.,0.),1./waterIor);
      vec2 entry=bed.xz-lightPath.xz*max(0.,waterLevel-bed.y)/max(.1,-lightPath.y);
      vec2 occ=texture2D(fishShade,entry/36.+.5).rg;
      float gap=verticalDepth-occ.g*4.25;
      bottomLight*=1.-.57*occ.r*smoothstep(.19,.47,gap)*exp(-.73*max(0.,gap))*(.45+.55*directVisibility);
    }
    float openness=mix(.52,1.,directVisibility);
    float particulate=.86+.11*sin(dot(p,vec2(.64,.78))-.33*time)+.06*sin(p.x*2.01+p.y*1.23+.42*time);
    vec3 diffuseWater=scatterColor*(1.-transmission)*illumination*openness*particulate;
    vec3 body=bottomLight*transmission+diffuseWater;
    float veil=1.-exp(-travel*.235);
    vec3 skyTint=mix(vec3(.017,.061,.074),vec3(.089,.197,.174),illumination);
    body=mix(body,skyTint*(.57+.43*openness),veil*.39);
    // Fine interference from two capillary wave trains. These bands are
    // projected in pond coordinates, including over a passing koi's back.
    if(hasBed && causticStrength>0.0 && sunDirection.y>0.0){
      vec2 w=bed.xz*vec2(8.8,9.6)+bed.y*vec2(.77,-1.45);
      vec2 flow=w+1.26*sin(w.yx*.847+vec2(.63,-.43)*time)+.58*sin(w.yx*1.46-.27*time);
      float phase=sin(flow.x+.37*time)+sin(flow.y-.44*time)+.54*sin(dot(flow,vec2(.76,.94))+.28*time);
      float ridge=exp(-phase*phase*12.);
      float falloff=exp(-.41*verticalDepth)*smoothstep(.095,.41,verticalDepth)*detailFade;
      body*=1.+(ridge-.17)*.78*falloff*(.39+.61*directVisibility);
    }
    float fresnel = dielectricFresnel(ndv);
    vec2 reflectUV = clamp(reflectionCoord.xy / reflectionCoord.w, 0.002, 0.998);
    reflectUV = clamp(reflectUV + vec2(-distortion.x, distortion.y)*.92*edgeRoom(reflectUV), 0.002, 0.998);
    // A compact footprint filter for reflection detail; the normal field still
    // provides the actual spatial distortion, not a uniform blur overlay.
    vec2 blur = reflectionTexel * (0.65 + 1.3 * (1.0-detailFade));
    vec3 reflected = texture2D(reflectionMap, reflectUV).rgb;
    if(reflectionTaps==3){
      reflected=reflected*.60+texture2D(reflectionMap,clamp(reflectUV+blur*.7,.002,.998)).rgb*.20+texture2D(reflectionMap,clamp(reflectUV-blur*.7,.002,.998)).rgb*.20;
    }else if(reflectionTaps==5){
      reflected*=.56;
      reflected+=texture2D(reflectionMap,clamp(reflectUV+vec2(blur.x,0.0),.002,.998)).rgb*.11;
      reflected+=texture2D(reflectionMap,clamp(reflectUV-vec2(blur.x,0.0),.002,.998)).rgb*.11;
      reflected+=texture2D(reflectionMap,clamp(reflectUV+vec2(0.0,blur.y),.002,.998)).rgb*.11;
      reflected+=texture2D(reflectionMap,clamp(reflectUV-vec2(0.0,blur.y),.002,.998)).rgb*.11;
    }
    // The suspended jade tint is strongest over open water. The reeds
    // and fish remain visible in the shallow shelf.
    float lakeDepth=1.-exp(-max(verticalDepth,0.)*.71);
    body*=mix(vec3(.965,1.,1.),vec3(.63,1.10,1.16),lakeDepth);
    // A grazing eye sees a path several metres longer than a top-down eye.
    float longPath=1.-smoothstep(.04,.49,ndv);
    body*=mix(vec3(1.),vec3(.45,.68,.77),longPath);
    // The unresolved normal distribution softens the reflectance shoulder
    // but preserves the zero-angle Fresnel limit and readable fish.
    float glancing=smoothstep(.02,.76,1.-ndv);
    float sheetLight=.023+.082*glancing+.027*inspect;
    float film=clamp(fresnel+sheetLight*(1.-fresnel),0.,1.);
    // Recovery at the horizon is smooth even when a local wave normal
    // tilts toward the viewer while the real eye is almost level.
    film=mix(film,1.,1.-smoothstep(.004,.105,toEye.y));
    vec3 radiance=mix(body,reflected,film);
    vec3 reflectionPeak=max(vec3(0.),reflected-.64);
    radiance+=reflectionPeak*(.098*glancing+.027*inspect);

    // Dielectric GGX with Smith masking, using V·H rather than view Fresnel
    // for direct specular. Derivatives widen unresolved glints at distance.
    vec3 halfDirection = normalize(sunDirection + toEye);
    float ndh = max(dot(normal, halfDirection), 0.0);
    float ndl = max(dot(normal, sunDirection), 0.0);
    float vdh = max(dot(toEye, halfDirection), 0.0);
    float alpha=clamp(.011+.013*windSkin+.18*length(fwidth(normal)),.013,.097);
    float a2 = alpha*alpha;
    float denom = ndh*ndh*(a2-1.0)+1.0;
    float distribution = a2/(PI*denom*denom);
    float gv = 2.0*ndv/(ndv+sqrt(a2+(1.0-a2)*ndv*ndv));
    float gl = 2.0*ndl/(ndl+sqrt(a2+(1.0-a2)*ndl*ndl));
    float specular = distribution*gv*gl*dielectricFresnel(vdh)/(4.0*ndv);
    // The sky probe already carries the finite disk. Preserve fine golden
    // glints on the water without clipping a broad white strip at sundown.
    float gleam=specular/(1.+specular*mix(.28,.19,smoothstep(.48,.8,illumination)));
    float skinShadow=smoothstep(.006,.29,verticalDepth);
    // The unresolved facets preserve a soft rim surrounding the small
    // specular peaks. Shade both lobes with the actual bridge and foliage.
    float width=.051+.032*gust;
    float soft=width*width/max(.000047,pow(max(0.,1.+(width*width-1.)*ndh*ndh),2.));
    float halo=.064*soft*dielectricFresnel(vdh)/(ndv+.18);
    radiance+=sunColor*(.19*halo)*directVisibility*skinShadow;
    radiance += sunColor * gleam*.33*directVisibility*skinShadow;
    // No screen-depth fog tint: the reflection target already integrates
    // the world-space valley medium on its own reflected optical path.
    // Keep the near water transmission and Fresnel balance unchanged.
    gl_FragColor = vec4(radiance, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;async function f5({renderer:t,mobile:n,reducedMotion:e,sun:o}){const r=a5();r.anisotropy=Math.min(4,t.capabilities.getMaxAnisotropy());const s=new Do(240,240,192,192),i=s.attributes.position;for(let G=0;G<i.count;G++)i.setXY(G,Ii(i.getX(G)/120),Ii(i.getY(G)/120,-8));s.computeBoundingBox(),s.computeBoundingSphere();const a=new rc(s,{textureWidth:1,textureHeight:1,multisample:0,clipBias:0}),c=new ac(s,{textureWidth:1,textureHeight:1,multisample:0,clipBias:0});a.matrixAutoUpdate=c.matrixAutoUpdate=!1;const u=a.getRenderTarget(),l=c.getRenderTarget();l.depthTexture=new Cs(1,1,Lr);const d=e5(),f=n5(n?384:512),m=new qo(d.data,d.size,d.size,to,oo);m.minFilter=m.magFilter=qn,m.generateMipmaps=!1,m.needsUpdate=!0;const g=Es.merge([Ht.fog,{time:{value:0},fishWakeHalf:{value:d.half},fishWakeSlope:{value:Hr},fishWakeReady:{value:0},reflectionMatrix:{value:new Ee},refractionMatrix:{value:new Ee},inverseRefractionViewProjection:{value:new Ee},refractionViewProjection:{value:new Ee},waterShadowMatrix:{value:new Ee},waterShadowMap:{value:null},waterShadowTexel:{value:new Yt(1,1)},waterShadowReady:{value:0},waterShadowBias:{value:0},waterShadowNormalBias:{value:.008},waterShadowRadius:{value:1},sunDirection:{value:o.position.clone().normalize()},sunColor:{value:new Vt("#ffe5bd")},scatterColor:{value:new Vt().setRGB(...kr.scatterDay)},absorption:{value:new pt(...kr.absorption)},waterIor:{value:kr.ior},waterLevel:{value:We},reflectionTexel:{value:new Yt(1,1)},reflectionTaps:{value:3},causticStrength:{value:.42},illumination:{value:1}}]);Object.assign(g,{fishShade:{value:f.tex},fishWakeMap:{value:m},reflectionMap:{value:u.texture},refractionMap:{value:l.texture},depthMap:{value:l.depthTexture},normalMap0:{value:r},inspect:{value:0}});const v=new wn({name:"Depth-Aware Lake",uniforms:g,vertexShader:l5,fragmentShader:u5,fog:!0}),p=new me(s,v);p.rotation.x=-Math.PI/2,p.position.y=We,p.name="清波·深度透射水面";const h=Oe.fish;a.camera.layers.enable(Oe.aboveWater),c.camera.layers.enable(h),c.camera.layers.enable(Oe.belowWater),c.camera.layers.enable(Oe.pondFloor);let x=[];const b=o5(t.getContext?.());p.renderOrder=9e3,p.onAfterRender=()=>b.end();const M=new fr,y=new Ee,w=new Float64Array(32),S=l0(),_=l0();let L=null,C=0,E=0,P=0,A=0,T=null,q=-1/0;const D=()=>{b.invalidate(),S.invalidate(),_.invalidate(),q=-1/0};let R=G=>G(),z=G=>G(),N=1,k=1;p.onBeforeRender=(G,B,Y)=>{w.set(Y.matrixWorld.elements,0),w.set(Y.projectionMatrix.elements,16);const W=w;if(b.hidden(W)){A=0,b.begin();return}const J=!L||S.shouldRender(W,C,e?0:L.reflectionHz),$=!L||_.shouldRender(W,C,e?0:L.refractionHz);if(A=0,J||$){const mt=G.getRenderTarget(),ft=G.shadowMap.autoUpdate,at=G.xr.enabled,xt=B.background;p.visible=!1;try{if(y.copy(p.matrixWorld).invert(),J){a.matrixWorld.copy(p.matrixWorld),M.copy(Y,!1);const it=M.projectionMatrix.elements;it[8]*=-1;for(const St of[0,5,8,9])it[St]*=.91;M.projectionMatrixInverse.copy(M.projectionMatrix).invert(),N=Mf(u,M,.048),R(()=>a.onBeforeRender(G,B,M)),g.reflectionMatrix.value.copy(a.material.uniforms.textureMatrix.value).multiply(y),S.commit(W,C),E++,A++}if($){if(c.matrixWorld.copy(p.matrixWorld),B.background=null,T){const it=T(Y);it&&f.update(it,g.sunDirection.value),!e&&it&&C-q>=1/(L?.wakeHz??20)-1e-8&&(d.update(it),m.needsUpdate=!0,q=C,g.fishWakeReady.value=d.stats().sources>0?1:0)}k=Mf(l,Y,.025),z(()=>c.onBeforeRender(G,B,Y)),g.refractionMatrix.value.copy(c.material.uniforms.textureMatrix.value).multiply(y),g.refractionViewProjection.value.multiplyMatrices(c.camera.projectionMatrix,c.camera.matrixWorldInverse),g.inverseRefractionViewProjection.value.copy(g.refractionViewProjection.value).invert(),_.commit(W,C),P++,A++}}finally{p.visible=!0,B.background=xt,G.setRenderTarget(mt),G.shadowMap.autoUpdate=ft,G.xr.enabled=at}}b.begin();const F=o.shadow,V=F?.map,ot=G.shadowMap.type,U=ot===Yi||ot===$i,st=!!(G.shadowMap.enabled&&U&&o.castShadow&&V?.texture);g.waterShadowReady.value=st?1:0,g.waterShadowMap.value=st?V.texture:null,st&&(g.waterShadowMatrix.value.copy(F.matrix),g.waterShadowTexel.value.set(1/V.width,1/V.height),g.waterShadowBias.value=F.bias,g.waterShadowNormalBias.value=F.normalBias,g.waterShadowRadius.value=Math.max(1,F.radius*.75))};let O=!1;function K(G,B,Y,W){const j=Y?1024:2048,J=Math.min(devicePixelRatio,1.5,j/Math.max(G,B)),$=W??(L?kh(G,B,devicePixelRatio,L):J),[F,V]=c0(G,B,$,L?.reflection??1,L?.waterMax??j),ot=L?.refraction??1,[U,st]=c0(G,B,$,O?1:ot,L?.waterMax??j),mt=u.width!==F||u.height!==V||l.width!==U||l.height!==st;(u.width!==F||u.height!==V)&&u.setSize(F,V),(l.width!==U||l.height!==st)&&l.setSize(U,st),g.reflectionTexel.value.set(1/F,1/V),mt&&D()}return K(innerWidth,innerHeight,n),{water:p,resize:K,invalidate:D,inspectKoi(G){G!==O&&(O=G,g.inspect.value=G?1:0,K(innerWidth,innerHeight,n))},setRefractionDetail(G){z=G,D()},setMirrorDetail(G){R=G,D()},setFishSurfaceSource(G){T=G,g.fishWakeReady.value=0,D()},setQuality(G){L=G,g.reflectionTaps.value=G.reflectionTaps,K(innerWidth,innerHeight,n)},dispose(){b.dispose(),p.removeFromParent(),a.dispose(),c.dispose(),v.dispose(),s.dispose(),r.dispose(),m.dispose(),f.tex.dispose()},async prepare(G,B){if(typeof G.compileAsync!="function")return;const Y=G.getRenderTarget();try{G.setRenderTarget(l),await G.compileAsync(B,c.camera)}finally{G.setRenderTarget(Y)}},setSubmergedObjects(G){x.forEach(({object:B,mask:Y})=>{B.layers.mask=Y}),x=[],G.forEach(B=>B.traverse(Y=>{x.push({object:Y,mask:Y.layers.mask}),Y.layers.set(h)}))},update(G){C=G,g.time.value=e?0:G},setTheme(G){D(),g.sunDirection.value.copy(o.position).normalize(),g.sunColor.value.copy(o.color).multiplyScalar(o.intensity),g.scatterColor.value.setRGB(...G?kr.scatterNight:kr.scatterDay),g.illumination.value=G?.32:1,g.causticStrength.value=G?0:.63},stats:()=>({...b.stats(),reflectionFraction:N,refractionFraction:k,time:g.time.value,reflectionSize:[u.width,u.height],refractionSize:[l.width,l.height],reflectionPasses:E,refractionPasses:P,lastPasses:A,depthTexture:!!l.depthTexture,waveLayers:5,fishWake:d.stats(),wakeTextureBytes:d.data.byteLength,directShadow:!!g.waterShadowReady.value,absorption:[...kr.absorption]})}}function d5({detail:t=!1,surfaces:n,refractionOnly:e=!1,grid:o}={}){const r=o??Du(),{stones:s,rejected:i,clusterCount:a}=Bx(r),c=Wx(s),u=new Me({name:"湖底·冲积泥沙",vertexColors:!0,roughness:1,...t?n?.sediment??ka("sediment"):{},normalScale:new Yt(.6,.6)}),l=new Me({name:"湖底·天然水磨石",vertexColors:!0,roughness:.96,...t?n?.stone??ka("stone"):{},normalScale:new Yt(.52,.52)});function d(p){const h=new ae;return h.setAttribute("position",new It(p.position,3)),h.setAttribute("uv",new It(p.uv,2)),h.setAttribute("color",new Zo(Uint8Array.from(p.color,x=>Math.round(Math.max(0,Math.min(1,x))*255)),3,!0)),h.setIndex(new Ka(p.index,1)),h.computeVertexNormals(),h.computeBoundingBox(),h.computeBoundingSphere(),h}const f=r5(r),m=new me(d(f),u);m.name="浅滩与沉积湖底",m.receiveShadow=!0,m.castShadow=!1;let g=0;if(t){const p=Xx(s),h=document.createElement("canvas");h.width=h.height=p.size;const x=h.getContext("2d"),b=x.createImageData(p.size,p.size);for(let w=0;w<p.data.length;w++){const S=p.data[w];b.data.set([S,S,S,255],w*4)}x.putImageData(b,0,0);const M=new jn(h);M.name="湖底·石体接触遮蔽",M.colorSpace=uo,M.flipY=!1,M.channel=1,M.anisotropy=4;const y=new Ka(new Uint16Array(f.position.length/3*2),2,!0);for(let w=0;w<y.count;w++)y.setXY(w,Xt.clamp((f.position[w*3]-p.x0)/p.width,0,1),Xt.clamp((f.position[w*3+2]-p.z0)/p.depth,0,1));m.geometry.setAttribute("uv1",y),u.aoMap=M,u.aoMapIntensity=.9,g=p.size*p.size*4}let v=f.index.length/3;for(const[p,h]of c){const x=new me(d(h),l);x.name=`湖底·砂砾和卵石 ${p}`,x.receiveShadow=!0,x.castShadow=!1,m.add(x),v+=h.index.length/3}return m.userData.pondBed={stones:s.length,patches:c.size,rejected:i,clusterCount:a,triangles:v,refractionOnly:e,occlusionBytes:g},e&&m.traverse(p=>p.layers.set(Oe.pondFloor)),m}const h5=2*Math.PI,u0=t=>t*t*(3-2*t);function $s(t,n){let e=Math.imul(t,374761393)+Math.imul(n,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function tr(t,n){const e=Math.floor(t),o=Math.floor(n),r=u0(t-e),s=u0(n-o);return(1-s)*((1-r)*$s(e,o)+r*$s(e+1,o))+s*((1-r)*$s(e,o+1)+r*$s(e+1,o+1))}const p5=[[3,.31,6],[7,.24,4],[12,.4,6],[16,.3,3.7],[19,.297,4.2],[21.4,.26,2.8],[24,.21,2.2],[30.8,.2,2.6],[33,.237,4.6],[36.6,.228,3.8],[40,.19,4.6],[46,.16,4],[50,.19,2.4],[52,.16,1.8],[61,.155,2.8],[66,.193,4.8],[73,.25,6],[82,.36,8],[91,.23,6],[96,.265,6],[110,.33,9],[122,.245,8],[131,.18,7],[149,.33,12],[160,.27,8],[184,.24,10],[201,.34,7],[211,.26,7],[221,.32,11],[242,.24,9],[260,.31,9],[269,.26,9],[280,.34,9],[302,.21,12],[321,.35,10],[328,.32,8],[349,.22,13]];function m5(t,n){let e=.094;for(const[o,r,s]of p5){const i=Math.abs((t-o+540)%360-180);if(i>s*2)continue;const a=.079+(r-.079)*Math.exp(-.84*(i/s)**1.73);e=Math.max(e,a)}return e*(n===0?.78:1)}function v5(t,n){const r=[],s=[],i=[];for(let c=0;c<=19;c++)for(let u=0;u<=192;u++){const l=(n+u/192*15)%360,d=l*h5/360,f=Math.sin(d),m=Math.cos(d),g=c/19,v=112*f+27*t,p=112*m-26*t,h=Math.sin(Math.PI*g)**.92,x=1.52*(tr(v*.23+3*g,p*.23)-.5)+.25*(tr(v,p+2*g)-.5),b=t===0?514:625,M=b+74*(g-.5)+51*(tr(v*.088,p*.088)-.5)+13*(tr(v*.51,p*.51)-.5)+6*(tr(v*1.9+2*g,p*1.9)-.5),y=m5((l+360+x*.75+(t?0:3.2))%360,t),w=1-.47*Math.exp(-(((l-27)/3.3)**2))-.28*Math.exp(-(((l-56.5)/3)**2)),S=y*w,_=tr(v*.52+g*.6,p*.52+g),L=tr(v*1.5+g*2,p*1.5),C=tr(v*3.8,p*3.8+g*3),E=(_-.5)*.021+(L-.5)*.011+(C-.5)*.004,P=t?1:.79+.25*tr(v*.11,p*.11),A=(S*P+E)*b*h-5;r.push(-M*f,A,-M*m);const T=(.45+.34*_+.15*L)*(.61+.39*g);if(i.push(.095*T,.155*T,.18*T),u&&c){const q=c*193+u;s.push(q-192-2,q-192-1,q,q-192-2,q,q-1)}}const a=new ae;return a.setAttribute("position",new It(r,3)),a.setAttribute("color",new It(i,3)),a.setIndex(s),a.computeVertexNormals(),a.computeBoundingSphere(),a}function g5(t,n){const e=new Cr({name:"岚峰·层岩",vertexColors:!0,side:ye,fog:!1});e.onBeforeCompile=o=>{Object.assign(o.uniforms,{phaseNight:n,sunDir:{value:new pt(...ha)},moonDir:{value:new pt(...hr)}}),o.vertexShader=`varying vec3 rockP,rockN;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
rockP=position;rockN=normal;`),o.fragmentShader=`varying vec3 rockP,rockN;
   uniform vec3 sunDir,moonDir; uniform float phaseNight;
   float mineralHash(vec2 p){vec3 u=fract(p.xyx*.1031);u+=dot(u,u.yzx+33.33);return fract((u.x+u.y)*u.z);}
   float mineral(vec2 p){vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);
    return mix(mix(mineralHash(i),mineralHash(i+vec2(1.,0)),f.x),mix(mineralHash(i+vec2(0,1)),mineralHash(i+1.),f.x),f.y);}
  `+o.fragmentShader.replace("#include <opaque_fragment>",`
   float dusk=phaseNight;
   vec3 beam=mix(sunDir,moonDir,dusk),d=normalize(rockP-cameraPosition);
   vec3 n=normalize(rockN);if(dot(n,d)>0.)n=-n;
   vec2 u=vec2(rockP.x-rockP.z*.66+rockP.y*.14,rockP.y*.29+rockP.z*.15);
   float seam=mineral(u*.41+mineral(u*.16)*2.);
   float cuts=.4*seam+.35*mineral(u*1.25)+.25*mineral(rockP.xy*2.+rockP.z);
   float haze=pow(max(0.,dot(beam,d)),11.);
   float altitude=rockP.y+24.*mineral(rockP.xz*.032)+6.*cuts;
   float sunlit=smoothstep(.04,.71,dot(n,beam)+.52*(cuts-.49));
   float wisps=mineral(vec2(u.x*.026,rockP.y*.11)+cuts*.13);
   float mist=1.-smoothstep(47.,188.,altitude+14.*wisps);
   mist+=.19*exp(-pow(abs(altitude-104.+15.*wisps)/17.,2.));
   float farBand=smoothstep(566.,594.,length(rockP.xz));
   vec3 stone=mix(vec3(.046,.089,.116),vec3(.004,.012,.027),dusk)*(.31+1.32*cuts);
   stone+=sunlit*(.32+.63*cuts)*mix(vec3(.236,.14,.082),vec3(.032,.046,.071),dusk);
   vec3 air=mix(vec3(.38,.36,.346)+vec3(.62,.218,.048)*haze,vec3(.044,.092,.152),dusk);
   outgoingLight=mix(stone,air,clamp(.041+.136*farBand+.39*mist+.145*haze,0.,.94));
   #include <opaque_fragment>`)};for(let o=0;o<2;o++)for(let r=0;r<360;r+=15){const s=new me(v5(o,r),e);s.name="岚峰·"+o+"·"+r,s.layers.set(Oe.aboveWater),t.add(s)}return()=>e.dispose()}function x5(t,n,e=512){const r=e/320,s=new Uint8Array(e*e*2),i=[ha,hr];for(const c of n)if(!(Math.hypot(c.x,c.z)>148))for(let u=0;u<2;u++){const[l,d,f]=i[u],m=-l/Math.hypot(l,f),g=-f/Math.hypot(l,f);let v=0;for(;v<=c.h*5;v+=.65){const M=lr(t,c.x+v*m,c.z+v*g);if(M&&M.y>=c.y+c.h*.62-v*d/Math.hypot(l,f))break}if(v>c.h*5)continue;const p=(c.x+v*m+160)*r-.5,h=(c.z+v*g+160)*r-.5,x=(.51*c.h+.21*v+.75)*r,b=(c.h*(c.pine?.33:.47)+.48)*r;for(let M=Math.max(0,Math.floor(h-x));M<=Math.min(e-1,h+x);M++)for(let y=Math.max(0,Math.floor(p-x));y<=Math.min(e-1,p+x);y++){const w=y-p,S=M-h,_=1-((w*m+S*g)/x)**2-((w*g-S*m)/b)**2;if(_<=0)continue;const L=(M*e+y)*2+u;s[L]=Math.max(s[L],Math.round(255*_*_*(3-2*_)))}}const a=new qo(s,e,e,Ji);return a.name="林冠·日月斜影",a.magFilter=qn,a.minFilter=Hn,a.generateMipmaps=!0,a.needsUpdate=!0,a}const M5=`
float mountainHash(vec2 p){
  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float mountainNoise(vec2 p){
  vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(mountainHash(i),mountainHash(i+vec2(1,0)),f.x),
    mix(mountainHash(i+vec2(0,1)),mountainHash(i+vec2(1,1)),f.x),f.y);
}
float mountainDetail(vec3 p,float mask){
  // Derivatives are evaluated before divergent control flow, so the detail
  // disappears smoothly before its projected wavelength is under a pixel.
  vec2 strata=vec2((p.x+.39*p.z)*.24,p.y*.61+p.z*.067);
  vec2 grain=p.xz*.67+p.y*vec2(.19,.24);
  vec2 layersUV=strata*vec2(.56,1.8)+vec2(7.1,3.7);
  float s=1.0-smoothstep(.28,.83,max(length(dFdx(strata)),length(dFdy(strata))));
  float l=1.0-smoothstep(.28,.83,max(length(dFdx(layersUV)),length(dFdy(layersUV))));
  float g=1.0-smoothstep(.25,.76,max(length(dFdx(grain)),length(dFdy(grain))));
  if(mask<.001 || s+l+g<.001)return 1.0;
  float relief=0.0;
  if(s>.001)relief+=s*.34*(mountainNoise(strata)-.5);
  if(l>.001)relief+=l*.18*(mountainNoise(layersUV)-.5);
  if(g>.001)relief+=g*.20*(mountainNoise(grain)-.5);
  return clamp(1.0+mask*relief,.80,1.18);
}
// Stable bark and foliage relief, filtered at the projected pixel footprint.
// This modulates existing baked linear radiance, not an extra light source.
float landscapeCanopyPatch(vec3 p,float mask){
  // Metre-scale variation visible in a wide view. A filter based on the
  // projected footprint prevents shimmer and returns unity when unresolved.
  vec2 q=p.xz*.58+p.y*vec2(.15,-.19);
  float f=1.-smoothstep(.35,1.10,max(length(dFdx(q)),length(dFdy(q))));
  if(mask<=.001||f<.001)return 1.;
  float a=mountainNoise(q),b=mountainNoise(q*.43+vec2(17.3,7.1));
  return 1.+f*(.45*(a-.5)+.25*(b-.5));
}
float forestSurfaceDetail(vec3 p,float mask){
  vec2 cluster=(p.xz+p.y*vec2(.42,-.57))*4.4;
  vec2 leaves=(p.xz+p.y*vec2(-.61,.38))*13.7;
  vec2 bark=vec2((p.x+p.z*.43)*12.1,p.y*1.6+p.z*.29);
  float ca=1.-smoothstep(.26,.83,max(length(dFdx(cluster)),length(dFdy(cluster))));
  float la=1.-smoothstep(.26,.83,max(length(dFdx(leaves)),length(dFdy(leaves))));
  float ba=1.-smoothstep(.26,.83,max(length(dFdx(bark)),length(dFdy(bark))));
  if(abs(mask)<.001)return 1.;
  if(mask<0.)return clamp(1.+(-mask)*ba*.34*(mountainNoise(bark)-.5),.79,1.16);
  float shade=0.;
  if(ca>.001)shade+=ca*.49*(mountainNoise(cluster)-.5);
  if(la>.001){
    float leaf=mountainNoise(leaves);
    // Small contrasted leaf clusters, not a smooth painted noise gradient.
    shade+=la*(.30*(smoothstep(.34,.68,leaf)-.5)+.10*(leaf-.5));
  }
  return clamp(1.+mask*shade,.73,1.22);
}


`,b5=`
uniform sampler2D forestBroadAtlas;
uniform sampler2D forestPineAtlas;
vec4 foliageAtlasSample(sampler2D atlas,vec3 p,vec3 dx,vec3 dy,vec3 weights){
  return textureGrad(atlas,p.yz,dx.yz,dy.yz)*weights.x
        +textureGrad(atlas,p.xz,dx.xz,dy.xz)*weights.y
        +textureGrad(atlas,p.xy,dx.xy,dy.xy)*weights.z;
}
vec3 forestFoliageAtlas(vec3 p,float mask){
  vec3 dx=dFdx(p),dy=dFdy(p);float pixel=max(length(dx),length(dy));
  float resolve=1.-smoothstep(.12,.43,pixel);
  if(mask<.03||resolve<.001)return vec3(1.,1.,0.);
  if(mask<.80){
    vec2 q=(p.xz+p.y*vec2(.73,-.49))*1.58;
    float density=.64*mountainNoise(q)+.36*mountainNoise(2.1*q+3.13);
    float gaps=smoothstep(.26,.53,density);
    return vec3(mix(1.,.54+.91*density,resolve),mix(1.,gaps,resolve),resolve);
  }
  vec3 normal=abs(cross(dx,dy));vec3 w=normal/max(max(normal.x,normal.y),max(normal.z,1e-12));
  w=pow(w,vec3(8.));w/=max(dot(w,vec3(1.)),1e-8);
  vec4 texel;
  if(mask>.94)texel=foliageAtlasSample(forestPineAtlas,p/1.6,dx/1.6,dy/1.6,w);
  else texel=foliageAtlasSample(forestBroadAtlas,p/1.6,dx/1.6,dy/1.6,w);
  float shade=.34+1.07*texel.r;
  float cluster=mountainNoise((p.xz+p.y*vec2(.52,-.71))*3.2);
  float coverage=smoothstep(.41,.82,texel.a+.77*(cluster-.52));
  shade*=.55+.94*cluster;
  return vec3(mix(vec2(1.),vec2(shade,coverage),resolve),resolve);
}
`,y5=`
uniform sampler2D groundCanopyAtlas;
uniform float groundNight;
varying float vGroundCover;
vec3 groundCanopy(vec3 p,float mask){
  float r=length(p.xz);
  // Smaller shrubs and meadow texture by the shore, broader unresolved canopy
  // on distant slopes. The coordinates depend only on world position.
  float scale=mix(7.0,22.0,smoothstep(93.,185.,r));
  vec2 q=(p.xz+p.y*vec2(.16,-.11))/scale;
  vec2 dx=dFdx(q),dy=dFdy(q);
  if(mask<.001)return vec3(1.);
  vec4 cell=textureGrad(groundCanopyAtlas,q,dx,dy);
  float gx=cell.r*2.-1.,gz=cell.g*2.-1.;
  vec2 light=mix(${pa}.xz,vec2(-.445,-.873),groundNight);
  float shade=clamp(.71+.49*cell.b-.67*dot(vec2(gx,gz),light)+.38*(cell.a-.5),.41,1.49);
  vec3 pigment=mix(vec3(.89,1.015,1.08),vec3(1.13,1.025,.85),cell.a);
  return mix(vec3(1.),shade*pigment,mask);
}
`;function w5(t,n=null,e=null){return t.onBeforeCompile=o=>{o.vertexShader=`attribute float terrainDetail; attribute float forestDetail; varying vec3 vMountainPoint; varying float vMountainDetail; varying float vForestDetail;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vMountainPoint=position; vMountainDetail=terrainDetail; vForestDetail=forestDetail;`),e&&(o.uniforms??={},o.uniforms.groundCanopyAtlas={value:e.texture},o.uniforms.groundNight=e.night,o.vertexShader=`attribute float groundCover; varying float vGroundCover;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vGroundCover=groundCover;`)),n&&(o.uniforms??={},o.uniforms.forestBroadAtlas={value:n[0]},o.uniforms.forestPineAtlas={value:n[1]}),o.fragmentShader=`varying vec3 vMountainPoint; varying float vMountainDetail; varying float vForestDetail;
`+M5+(n?b5:"")+(e?y5:"")+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb*=mountainDetail(vMountainPoint,vMountainDetail);
      ${n?"vec3 foliageCoverage=forestFoliageAtlas(vMountainPoint,vForestDetail);":""}
      // The leaf atlas fully replaces analytic leaves when resolved. Pass
      // a zero weight so that derivative setup stays in uniform control flow.
      float forestBaseDetail=forestSurfaceDetail(vMountainPoint,${n?"foliageCoverage.z>=.999?0.:":""}vForestDetail);
      diffuseColor.rgb*=landscapeCanopyPatch(vMountainPoint,vForestDetail);
      ${e?"diffuseColor.rgb*=groundCanopy(vMountainPoint,vGroundCover);":""}
      ${n?"diffuseColor.rgb*=mix(forestBaseDetail,1.,foliageCoverage.z)*foliageCoverage.x; diffuseColor.a*=foliageCoverage.y;":"diffuseColor.rgb*=forestBaseDetail;"}`)},t.customProgramCacheKey=()=>(n?"mountain-world-detail-v39-atlas":"mountain-world-detail-v39")+(e?"|ground-canopy":""),t}function f0(t,n=null,e=null){if(w5(t,n,e),!e)return t;const o=t.onBeforeCompile,r=t.customProgramCacheKey();return t.onBeforeCompile=function(s,...i){o.call(this,s,...i),e.shade&&(s.uniforms.crownShadow={value:e.shade},s.fragmentShader=`uniform sampler2D crownShadow;
`+s.fragmentShader);const a="return mix(vec3(1.),shade*pigment,mask);";if(!s.fragmentShader.includes(a))throw Error("Ground shader changed");s.fragmentShader=s.fragmentShader.replace(a,`
    // Fine structure is smaller and rotated relative to the large crowns;
    // explicit gradients select the correct mip in both water reflections
    // and the main view. Reuse the same resident atlas.
    mat2 rotation=mat2(.819,.574,-.574,.819);
    vec2 fine=rotation*q*2.37+vec2(.37,.68);
    vec4 small=textureGrad(groundCanopyAtlas,fine,rotation*dx*2.37,rotation*dy*2.37);
    float fineResolved=1.-smoothstep(.22,.85,max(length(dx),length(dy))*2.37);
    float crevice=clamp((small.b-.70)*.50+(small.a-.50)*.20,-.26,.22);
    float fineShade=1.+fineResolved*crevice;
    float contact=clamp(.88+.18*cell.b,.82,1.06);
    // A modest shift towards yellow-green on sunlit canopy tips, blue-green
    // in sheltered foliage. Preserve the existing linear colour space.
    vec3 finePigment=mix(vec3(.95,1.,1.055),vec3(1.045,1.025,.94),small.a);
    ${e.shade?`
    vec2 treeShade=textureLod(crownShadow,p.xz/320.+.5,0.).rg;
    float cover=mix(.40*treeShade.r,.24*treeShade.g,groundNight);
    shade*=1.-cover*smoothstep(.1,1.2,p.y)*(1.-smoothstep(136.,159.,r));
    `:""}
    return mix(vec3(1.),shade*pigment*fineShade*contact*mix(vec3(1.),finePigment,fineResolved),mask);
  `)},t.customProgramCacheKey=()=>r+"|terrain-relief-v43-"+!!e.shade,t}function d0(t){return t.every(n=>Number.isFinite(n)&&n>=0&&n<=1)?Uint16Array.from(t,n=>Math.round(n*65535)):t}const S5=t=>Uint16Array.from(t,n=>Math.round(Math.max(0,Math.min(1,n))*65535)),_5=t=>Int16Array.from(t,n=>Math.round(Math.max(-1,Math.min(1,n))*32767));function L5(t,n,e=60,o=105,r=218){const s=Math.hypot(t,n),i=s<r?e:o;return`${i}:${Math.floor(t/i)},${Math.floor(n/i)}`}const C5=2*Math.PI,wo=(t,n)=>t.map((e,o)=>e+n[o]),An=(t,n)=>t.map(e=>e*n),ls=(t,n)=>[t[1]*n[2]-t[2]*n[1],t[2]*n[0]-t[0]*n[2],t[0]*n[1]-t[1]*n[0]],us=t=>An(t,1/(Math.hypot(...t)||1));function T5(t){const n=[],e=[],o=[],r=[],s=(d,f)=>{let m=n.length/3;return n.push(...d),e.push(...f),m},i=d=>[.024*Math.sin(d*2.8),.022*d*d,.21*d],u=n.length/3;for(let d=0;d<=5;d++){const f=d/5,m=i(f),g=.0045*(1-.78*f);for(let v=0;v<5;v++){const p=v/5*C5;s(wo(m,[g*Math.cos(p),g*Math.sin(p),0]),[.79,.35,.22])}}for(let d=0;d<5;d++)for(let f=0;f<5;f++){const m=u+d*5+f,g=u+d*5+(f+1)%5,v=m+5,p=g+5;o.push(m,g,v,g,p,v)}for(let d=1;d<4;d++){o.push(u,u+d+1,u+d);const f=u+25;o.push(f,f+d,f+d+1)}function l(d,f,m,g,v,p){const h=us(f),x=us(ls(h,Math.abs(h[1])>.92?[1,0,0]:[0,1,0])),b=us(ls(x,h)),M=wo(An(x,Math.cos(v)),An(b,Math.sin(v))),y=ls(M,h),w=s(d,[.72,.79,.67]);r.push({root:w,base:d});let S=[w,w,w];const _=p?3:4;for(let C=1;C<_;C++){const E=C/_,P=wo(d,wo(An(h,m*E),An(y,-m*(p?.13:.11)*E*E))),A=g*Math.pow(Math.sin(Math.PI*E),p?.65:.85)/2,T=.8+.2*Math.sin(E*Math.PI*.78),q=[T*.96,T,T*.91],D=s(wo(P,An(M,-A)),q),R=s(wo(P,An(y,A*(p?.1:.29))),[q[0]*.94,q[1]*.94,q[2]*.94]),z=s(wo(P,An(M,A)),q);C===1?o.push(w,D,R,w,R,z):o.push(S[0],D,S[1],D,R,S[1],S[1],R,S[2],R,z,S[2]),S=[D,R,z]}const L=s(wo(d,wo(An(h,m),An(y,-m*(p?.13:.11)))),[.95,1,.91]);o.push(S[0],L,S[1],S[1],L,S[2])}if(t)for(let d=0;d<7;d++){const f=.25+.11*d,m=i(f),g=d*2.399;for(const v of[-1,1])l(m,[Math.cos(g+v*.19)*.76,Math.sin(g+v*.19)*.76,.8],.128+.014*(d%3),.011,g*.3,!0)}else{for(let d=0;d<5;d++){const f=.25+.16*d,m=i(f),g=d*2.399;l(m,[Math.cos(g)*.88,Math.sin(g)*.62,.68],.108+.014*(d%3),.048+.005*(d%2),g*.4,!1)}l(i(.95),[.08,.14,1],.105,.042,.5,!1)}return{position:Float32Array.from(n),color:Float32Array.from(e),index:Uint16Array.from(o),attachments:r,stem:i}}function E5(t){const n=us(t.out),e=us(ls(Math.abs(n[1])>.92?[1,0,0]:[0,1,0],n)),o=ls(n,e),r=t.roll,s=Math.cos(r),i=Math.sin(r),a=wo(An(e,s),An(o,i)),c=wo(An(e,-i),An(o,s)),u=t.scale;return[...An(a,u),0,...An(c,u),0,...An(n,u),0,...t.root,1]}const Fh=145e3;function A5(t,n,e,o,r=new Set,s=Fh){const i=n/(2*Math.tan(e*Math.PI/360)),a=[];for(const l of t){const d=l.center[0]-o[0],f=l.center[1]-o[1],m=l.center[2]-o[2],g=l.center[1]+o[1]+.3,v=Math.max(.4,Math.min(Math.hypot(d,f,m),Math.hypot(d,g,m))-l.radius),p=.2*i/v;p>(r.has(l.id)?3:4.2)&&a.push({tile:l,footprint:p})}a.sort((l,d)=>d.footprint-l.footprint||l.tile.id-d.tile.id);const c=new Set;let u=0;for(const{tile:l}of a)u+l.triangles>s||(c.add(l.id),u+=l.triangles);return{chosen:c,used:u}}function q5(t,n){const e=new Ge;e.name="近岸树木·真实叶簇细节";const o=new Cr({name:"林木·叶簇与细枝",vertexColors:!0,fog:!1,side:ye}),r=[!1,!0].map(d=>{const f=T5(d),m=new ae;return m.setAttribute("position",new rn(f.position,3)),m.setAttribute("color",new rn(f.color,3)),m.setIndex(new rn(f.index,1)),m.computeBoundingSphere(),m}),s=new Map;for(const d of t){const f=`${Math.floor(d.root[0]/12)},${Math.floor(d.root[2]/12)}`;s.has(f)||s.set(f,[[],[]]),s.get(f)[d.pine?1:0].push(d)}const i=[],a=new Ee,c=new Vt;let u=new Set,l=0;for(const[d,f]of s){const m={id:i.length,meshes:[],triangles:0},g=new Xo;f.forEach((p,h)=>{if(!p.length)return;const x=new ao(r[h],o,p.length);x.name=`林木叶簇·${d}·${h?"松针":"阔叶"}`,x.layers.set(Oe.aboveWater),x.visible=!1,x.castShadow=!1,x.receiveShadow=!1;const b={sunset:new Float32Array(p.length*3),moonlight:new Float32Array(p.length*3)};p.forEach((M,y)=>{x.setMatrixAt(y,a.fromArray(E5(M)));for(const w of["sunset","moonlight"])b[w].set(M[w],y*3);x.setColorAt(y,c.fromArray(M[n]))}),x.instanceMatrix.needsUpdate=!0,x.instanceColor.needsUpdate=!0,x.computeBoundingBox(),x.computeBoundingSphere(),g.union(x.boundingBox),e.add(x),m.meshes.push({mesh:x,palettes:b}),m.triangles+=p.length*r[h].index.count/3});const v=g.getBoundingSphere(new Tr);m.center=v.center.toArray(),m.radius=v.radius,i.push(m)}return{group:e,update(d,f){const m=A5(i,f,d.fov,d.position.toArray(),u);let g=m.chosen.size!==u.size;for(const v of i){const p=m.chosen.has(v.id);if(p!==u.has(v.id)){g=!0;for(const{mesh:h}of v.meshes)h.visible=p}}return u=m.chosen,l=m.used,g},setTheme(d){for(const f of i)for(const{mesh:m,palettes:g}of f.meshes)m.instanceColor.array.set(g[d]),m.instanceColor.needsUpdate=!0},stats:()=>({sprigs:t.length,tiles:i.length,activeTiles:u.size,extraTriangles:l,budget:Fh})}}const D5=256,P5=.75,h0=Math.PI*2,p0=(t,n=0,e=1)=>Math.max(n,Math.min(e,t));function z5(t=!1,n=D5){const e=new Float32Array(n*n).fill(.34),o=new Float32Array(n*n);let r=t?17301:85721;const s=()=>(r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296),i=n/P5,a=f=>(f%n+n)%n;function c(f,m,g,v,p,h,x){const b=Math.cos(g),M=Math.sin(g),y=v*i/2,w=p*i/2,S=Math.ceil(y+w+3),_=(s()-.5)*(x?.19:.09)*y;for(let L=Math.floor(m)-S;L<=Math.floor(m)+S;L++)for(let C=Math.floor(f)-S;C<=Math.floor(f)+S;C++){const E=C+.5-f,P=L+.5-m,A=(E*b+P*M)/y;if(Math.abs(A)>1.04)continue;const T=-E*M+P*b-_*(A+1)*(A+1)*.25,q=x?Math.pow(Math.max(0,1-A*A),.3)*(.88-.18*A):Math.pow(Math.max(0,1-A*A),.72)*(.96-.19*A),D=p0(.5+Math.min((1-Math.abs(A))*y,q*w-Math.abs(T)));if(D<=0)continue;const R=a(L)*n+a(C),z=Math.abs(T)/Math.max(.6,w*q),N=Math.exp(-Math.pow(T/(x?.43:.78),2))*(1-Math.abs(A)),k=T>0?.055:-.07,O=p0(h+k*(1-z)+N*.095+A*.045),K=o[R],G=D+K*(1-D);e[R]=(O*D+e[R]*K*(1-D))/Math.max(G,1e-6),o[R]=G}}if(t)for(let f=0;f<87;f++){const m=s()*n,g=s()*n,v=s()*h0;for(let p=0;p<8;p++){const h=v+p*2.399+(s()-.5)*.3,x=.12+.07*s(),b=.29+.62*s(),M=.023*i*s(),y=m+Math.cos(h)*M,w=g+Math.sin(h)*M;for(const S of[-1,1]){const _=h+S*(.09+.09*s());c(y+Math.cos(_)*x*i*.42,w+Math.sin(_)*x*i*.42,_,x,.0065+.003*s(),b,!0)}}}else for(let f=0;f<250;f++)c(s()*n,s()*n,s()*h0,.075+.065*s(),.034+.025*s(),.3+.63*s(),!1);const u=new Uint8Array(n*n*4);let l=0,d=0;for(let f=0;f<o.length;f++){const m=Math.round(e[f]*255);u.set([m,m,m,Math.round(o[f]*255)],f*4),l+=o[f],d+=e[f]*o[f]}return{size:n,bytes:u,coverage:l/o.length,mean:d/l}}const R5=.89,I5=.94,O5=`
uniform float uLandscapeNight;
varying vec4 vLandscapeAir;
varying vec3 vMistWorld;
vec4 viewAir(vec3 p){
  vec3 ray=p-cameraPosition;
  float d=length(ray);
  float a=max(0.,p.y+.15),b=abs(cameraPosition.y+.15);
  float delta=a-b,ga=exp(-a/26.),gb=exp(-b/26.);
  float mean=abs(delta)<.026 ? .5*(ga+gb) : (gb-ga)*26./delta;
  if(cameraPosition.y<-.15&&a>0.)mean=26.*(2.-ga-gb)/max(a+b,1e-5);
  float density=mix(.00135+.00155*mean,.0014+.00145*mean,uLandscapeNight);
  float tau=max(0.,d-48.)*smoothstep(0.,2.4,a)*density;
  float t=exp(-tau*mix(${R5},${I5},uLandscapeNight));
  vec3 light=mix(${pa},vec3(-.445,.199,-.873),uLandscapeNight);
  float mu=clamp(dot(ray,light)/max(d,.00001),0.,1.);
  float m3=mu*mu*mu;
  vec3 tint=mix(vec3(.075,.156,.204)+vec3(.31,.133,.044)*m3*m3*mu,
                 vec3(.020,.034,.052)+vec3(.010,.015,.022)*m3*m3,uLandscapeNight);
  return vec4(tint*(1.-t),t);
}
`;function Kc(t,n){const e=t.onBeforeCompile,o=t.customProgramCacheKey();return t.onBeforeCompile=function(r,...s){e.call(this,r,...s),r.uniforms.uLandscapeNight=n,Object.assign(r.uniforms,xr);const i="#include <project_vertex>",a="#include <opaque_fragment>";if(!r.vertexShader.includes(i)||!r.fragmentShader.includes(a))throw Error("Landscape air hook changed");r.vertexShader=O5+r.vertexShader.replace(i,`
      vec4 landscapeWorld=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        landscapeWorld=instanceMatrix*landscapeWorld;
      #endif
      vMistWorld=(modelMatrix*landscapeWorld).xyz;
      vLandscapeAir=viewAir(vMistWorld);
      ${i}`),r.fragmentShader=`uniform float uLandscapeNight; varying vec4 vLandscapeAir; varying vec3 vMistWorld;
`+Au+r.fragmentShader.replace(a,`
        outgoingLight=outgoingLight*vLandscapeAir.a*vec3(.57,.77,.86)+vLandscapeAir.rgb;
        vec3 mistRay=vMistWorld-cameraPosition;
        float mistDistance=length(mistRay);
        if(vMistWorld.y>-.15 && mistDistance>1e-5 && dot(vMistWorld.xz,vMistWorld.xz)>10404.)
          outgoingLight=valleyMist(outgoingLight,cameraPosition,mistRay/mistDistance,mistDistance,uLandscapeNight);
        // Warm light skims the far waterline. Keep decay in world space
        // for the reflected eye and require distance from the island.
        float nearBank=smoothstep(57.,135.,length(vMistWorld.xz));
        // Subdue tiny isolated silhouettes and cool the mass of the far
        // ridge. The same optical separation is present in the reflection.
        float layer=smoothstep(135.,420.,mistDistance);
        vec3 blueHaze=mix(vec3(.151,.266,.33),vec3(.034,.055,.088),uLandscapeNight);
        float sheet=exp(-abs(vMistWorld.y-10.)*.055);
        outgoingLight=mix(outgoingLight,blueHaze,layer*(.13+.21*sheet));
        float skirt=exp(-abs(vMistWorld.y-1.32)*.24);
        float sunsetLobe=pow(max(0.,dot(normalize(mistRay),${pa})),8.);
        vec3 veil=mix(vec3(.21,.291,.31)+sunsetLobe*vec3(.53,.25,.073),vec3(.045,.083,.124),uLandscapeNight);
        outgoingLight=mix(outgoingLight,veil,nearBank*(.048+.392*skirt));
        // Moisture collects in the valleys, leaving the upper ridges cool.
        float vapour=exp(-abs(vMistWorld.y-8.-3.*sin(.056*vMistWorld.z+.012*vMistWorld.x))*.078);
        float bankFade=smoothstep(59.,182.,mistDistance)*vapour;
        outgoingLight=mix(outgoingLight,mix(vec3(.39,.31,.235),vec3(.052,.115,.19),uLandscapeNight),.46*bankFade);
        outgoingLight*=mix(vec3(1.),vec3(.57,.693,.796),smoothstep(14.,45.,vMistWorld.y)*.88);
        ${a}`)},t.customProgramCacheKey=()=>o+"|single-air-v44",t}const N5=(t,n=0,e=1)=>Math.max(n,Math.min(e,t)),Qa=t=>(t=N5(t),t*t*(3-2*t));function G5(t){const n=t.position,e=n.length/3,o=Je,r=new Float32Array(e),s=new Float32Array(e),i=new Int32Array(e).fill(-1),a=Array.from({length:e},(m,g)=>g).sort((m,g)=>n[3*g+1]-n[3*m+1]);for(let m=0;m<e;m++){const g=Math.floor(m/o),v=m%o,p=n[3*m],h=n[3*m+1],x=n[3*m+2];r[m]=Math.max(1,Math.hypot(p,x)/150);let b=0;for(let M=-1;M<=1;M++)for(let y=-1;y<=1;y++){if(!M&&!y||g+M<0||g+M>=po)continue;const w=(g+M)*o+(v+y+o)%o,S=h-n[w*3+1],_=Math.hypot(p-n[w*3],x-n[w*3+2]),L=S/Math.max(.001,_);L>b&&(b=L,i[m]=w)}s[m]=b}for(const m of a){const g=i[m];g>=0&&(r[g]+=r[m])}const c=new Float32Array(e);for(let m=0;m<e;m++){const g=n[m*3],v=n[m*3+1],p=n[m*3+2],h=Math.hypot(g,p);c[m]=1.85*Qa((h-135)/42)*Qa((v-3)/6)*Qa((s[m]-.045)/.35)*Qa(Math.log1p(r[m])/5)*Qa((510-h)/25)}const u=n.slice();let l=0,d=0,f=0;for(let m=0;m<e;m++){if(c[m]===0)continue;const g=Math.floor(m/o),v=m%o;let p=0,h=0;for(let b=-1;b<=1;b++)for(let M=-1;M<=1;M++)!b&&!M||g+b<0||g+b>=po||(p+=c[(g+b)*o+(v+M+o)%o],h++);const x=c[m]*.8+Math.min(c[m],p/Math.max(1,h))*.2;u[3*m+1]-=x,x>1e-5&&(l++,d=Math.max(d,x),f+=x)}return{...t,position:u,relief:!0,reliefMetrics:{changed:l,maxIncision:d,meanIncision:f/Math.max(1,l)}}}function K5(t,n){return t.map(e=>{const o=lr(n,e.x,e.z);if(!o)throw Error("Forest root left terrain");return{...e,y:o.y,hit:o}})}const Qs=(t,n=0,e=1)=>Math.max(n,Math.min(e,t)),Uc=2*Math.PI,U5=512,k5=22;function F5(t=U5){const n=new Float32Array(t*t),e=new Float32Array(n.length).fill(.5);let o=561771;const r=()=>(o=Math.imul(o,1664525)+1013904223>>>0,o/4294967296),s=d=>(d%t+t)%t,i=t/k5;function a(d,f,m,g,v,p,h){const x=Math.ceil(Math.max(m,g)*1.37),b=Math.cos(v),M=Math.sin(v);for(let y=Math.floor(f)-x;y<=Math.floor(f)+x;y++)for(let w=Math.floor(d)-x;w<=Math.floor(d)+x;w++){const S=w+.5-d,_=y+.5-f,L=(S*b+_*M)/m,C=(-S*M+_*b)/g,E=Math.hypot(L,C);if(E>=1.35)continue;const P=Math.atan2(C,L),A=1+.13*Math.cos(P*3+v)+.08*Math.sin(P*5-v*2),T=E/A;if(T>=1)continue;const q=p*Math.pow(1-T*T,.63),D=s(y)*t+s(w);q>n[D]&&(n[D]=q,e[D]=h)}}for(let d=0;d<430;d++){const f=r()*t,m=r()*t,g=(.23+.48*r())*i,v=r()*Uc,p=.19+.62*r();a(f,m,g,g*(.68+.55*r()),v,.17+.32*r(),p)}for(let d=0;d<150;d++){const f=r()*t,m=r()*t,g=(.55+.85*r())*i,v=r()*Uc,p=.18+.66*r(),h=.55+.65*r();a(f,m,g*.75,g*.6,v,h,p);for(let x=0;x<4;x++){const b=v+x*Uc/4+(r()-.5)*.5,M=g*(.33+.21*r()),y=g*(.42+.25*r());a(f+M*Math.cos(b),m+M*Math.sin(b),y,y*(.67+.38*r()),b,h*(.65+.25*r()),Qs(p+(r()-.5)*.15))}}const c=new Float32Array(n.length),u=(d,f,m)=>d[s(m)*t+s(f)];for(let d=0;d<t;d++)for(let f=0;f<t;f++){let m=0;for(let g=-1;g<=1;g++)for(let v=-1;v<=1;v++)m+=u(n,f+v,d+g)*(v===0?2:1)*(g===0?2:1);c[d*t+f]=m/16}const l=new Uint8Array(t*t*4);for(let d=0;d<t;d++)for(let f=0;f<t;f++){const m=d*t+f,g=c[m],v=(u(c,f+1,d)-u(c,f-1,d))*i*.5,p=(u(c,f,d+1)-u(c,f,d-1))*i*.5,h=(u(c,f+5,d)+u(c,f-5,d)+u(c,f,d+5)+u(c,f,d-5))*.25,x=Qs(.8+.26*g-.58*Math.max(0,h-g),.32,1);l.set([Math.round(255*(.5+.5*Qs(v*.42,-1,1))),Math.round(255*(.5+.5*Qs(p*.42,-1,1))),Math.round(x*255),Math.round(e[m]*255)],m*4)}return{size:t,bytes:l}}const kc=2*Math.PI,H5=(t,n=0,e=1)=>Math.max(n,Math.min(e,t)),jr=t=>(t=H5(t),t*t*(3-2*t)),bn=(t,n,e=0)=>{let o=Math.imul(t+7919,374761393)^Math.imul(n-2647,668265263)^Math.imul(e+71,1274126177);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296},fs=(t,n,e)=>t+(n-t)*e;function m0(t,n){const e=Math.floor(t),o=Math.floor(n),r=jr(t-e),s=jr(n-o);return fs(fs(bn(e,o,4),bn(e+1,o,4),r),fs(bn(e,o+1,4),bn(e+1,o+1,4),r),s)}const Hh=[];for(const[t,n]of[[1.6,!1],[390/844,!0],[320/568,!0],[768/1024,!1]])for(const e of[$d("moonlight",n),Qd(n)]){const o=e3(hr,e.position,e.target,t,n),r=_u/Math.tan(39*Math.PI/360)/o[2];Hh.push({aspect:t,mobile:n,camera:e,moon:o,yr:r,xr:r/t,basis:th(e.position,e.target)})}function B5(t,n,e){for(const{aspect:o,mobile:r,camera:s,moon:i,yr:a,xr:c,basis:u}of Hh){const l=t-s.position[0],d=n-s.position[1],f=e-s.position[2],m=x=>l*x[0]+d*x[1]+f*x[2],g=m(u.forward);if(g<=0)continue;const v=1/(g*Math.tan(39*Math.PI/360)),p=m(u.right)*v/o+(r?0:.2),h=m(u.up)*v-(r?.09:0);if(Math.abs(p-i[0])<c+.025&&h>i[1]-a-.025)return!1}return!0}const W5=37e4;function j5(t,n=W5){const e=[],o=[],r=[],s=[],i=[],a=[],c=ha,u=hr,l=[],d=[[64,112,2.08,6],[112,235,3.2,6],[235,356,4.3,5],[356,505,5.3,5]];for(const[f,m,g,v]of d)for(let p=-Math.ceil(m/g);p<=Math.ceil(m/g);p++)for(let h=-Math.ceil(m/g);h<=Math.ceil(m/g);h++){const x=(p+.1+.8*bn(p,h,f))*g,b=(h+.1+.8*bn(p,h,f+1))*g,M=Math.hypot(x,b);if(M<f||M>=m)continue;const y=lr(t,x,b);if(!y||y.y<(f<112?.69:.25)||y.up<.48)continue;const w=Ds(x,b,y.y,y.up),S=.64*m0(x*.037+3,b*.037-11)+.36*m0(x*.105,b*.105+5),_=jr((w-.13)/.55)*(.4+.55*jr((S-.18)/.6));if(bn(p,h,f+2)>_*(f<112?.9*jr((S-.2)/.4):.89))continue;const L=bn(p,h,f+3),C=kc*bn(p,h,f+4),E=bn(p,h,f+7)>.64,P=jr((M-93)/42),A=(.58+(f<112?.75*S*L+.47*S:0)+(.45+.96*P)*L+1.05*P)*(f>=235?1.22:1),T=g*(.36+.23*bn(p,h,f+5)),q=T*(.68+.48*bn(p,h,f+6)),D=f<112?3:1,R=f<112?3:2;l.push({x,z:b,hit:y,r:M,seed:L,phase:C,pine:E,height:A,rx:T,rz:q,i:p,j:h,lo:f,sides:v,rings:R,n:D,patch:S,priority:bn(p,h,f+88),cost:D*2*R*v})}l.reduce((f,m)=>f+m.cost,0)>n&&l.sort((f,m)=>f.priority-m.priority);for(const f of l){if(o.length/3+f.cost>n)continue;const{x:m,z:g,r:v,seed:p,phase:h,pine:x,height:b,rx:M,rz:y,i:w,j:S,lo:_,sides:L,rings:C,n:E,patch:P}=f,A=[Gi(m,f.hit.y+b*.65,g,c,t),Gi(m,f.hit.y+b*.65,g,u,t)];for(let T=0;T<E;T++){const q=h+T*kc/3,D=E===1?0:.35+.1*bn(w+T,S,_+33),R=m+M*D*Math.cos(q),z=g+y*D*Math.sin(q),N=lr(t,R,z);if(!N||N.y<.48&&_<112)continue;const k=E===1?1:.63+.12*bn(w+T,S,_+34),O=b*(E===1?1:.79+.37*bn(w+T,S,_+35)),K=h+T*1.7,G=[[R,N.y-.25,z]],B=[[0,-1,0]],Y=[.55];let W=!0;for(let V=0;V<C&&W;V++)for(let ot=0;ot<L;ot++){const U=V/(C-1),st=K+kc*ot/L+V*.13,mt=1+.18*Math.cos(3*st+K)+.11*Math.sin(2*st-K)+.16*(bn(w+ot*31+T,S+V*11,_+12)-.5),ft=(C===3?[.74,1,.61][V]:[.94,.65][V])*mt,at=R+M*k*ft*Math.cos(st),xt=z+y*k*ft*Math.sin(st),it=lr(t,at,xt);if(!it||it.y<.1){W=!1;break}const St=it.y+O*((C===3?[.13,.48,.79][V]:[.24,.72][V])+.085*Math.sin(st*3+K));G.push([at,St,xt]),B.push([Math.cos(st)*.84,fs(-.23,.58,U),Math.sin(st)*.84]),Y.push(fs(.7,.99,U)+.18*(bn(w+ot+T,S+V,_+21)-.5))}if(!W||G.length!==1+C*L)continue;const j=R+M*k*.16*Math.cos(K+.8),J=z+y*k*.16*Math.sin(K+.8),$=lr(t,j,J);if(!$||(G.push([j,$.y+O,J]),B.push([.08*Math.cos(K),1,.08*Math.sin(K)]),Y.push(1.04),!G.every(V=>V[1]>-.1&&B5(...V))))continue;const F=e.length/3;for(let V=0;V<G.length;V++){const ot=G[V],U=B[V],st=Y[V],mt=.78+.28*p+.2*P;e.push(...ot),i.push(_<112?x?1:.86:(x?.58:.55)*(1-.34*jr((v-250)/235)));for(const[ft,at,xt,it]of[[c,r,!1,A[0]],[u,s,!0,A[1]]]){const Mt=(.45+.36*Math.max(0,U[0]*ft[0]+U[1]*ft[1]+U[2]*ft[2])*(.12+.88*it)+.16*Math.max(0,U[1]))*st*mt,Ft=xt?x?[.008,.016,.016]:[.011,.02,.015]:x?[.046,.083,.043]:[.075,.119,.053],X=.91+.26*P,I=1.13-.22*P;at.push(Ft[0]*Mt*X,Ft[1]*Mt,Ft[2]*Mt*I)}}for(let V=0;V<L;V++){const ot=(V+1)%L;o.push(F,F+1+V,F+1+ot);for(let ft=0;ft<C-1;ft++){const at=F+1+ft*L+V,xt=F+1+ft*L+ot,it=at+L,St=xt+L;o.push(at,it,xt,xt,it,St)}const U=F+1+L*C,st=F+1+(C-1)*L+V,mt=F+1+(C-1)*L+ot;o.push(U,mt,st)}a.push({x:R,y:N.y,z,height:O,rx:M*k,rz:y*k,start:F,end:e.length/3,sides:L,rings:C})}}return{position:Float32Array.from(e),index:Uint32Array.from(o),colors:{sunset:Float32Array.from(r),moonlight:Float32Array.from(s)},detail:Float32Array.from(i),sites:a}}function X5(t,n){const e=(r,s,i=Float32Array)=>{const a=new i(r.length+s.length);return a.set(r),a.set(s,r.length),a},o=t.position.length/3;return{...t,position:e(t.position,n.position),index:e(t.index,Uint32Array.from(n.index,r=>r+o),Uint32Array),detail:e(t.detail,n.detail),colors:{sunset:e(t.colors.sunset,n.colors.sunset),moonlight:e(t.colors.moonlight,n.colors.moonlight)},understorySites:n.sites.length,understoryTriangles:n.index.length/3}}const V5=(t,n=0,e=1)=>Math.max(n,Math.min(e,t)),ti=t=>(t=V5(t),t*t*(3-2*t)),ei=8,v0={sunset:ha,moonlight:hr};function Y5(t,n,e){const o=new Map;for(const c of e.sites){const u=Math.floor(c.x/ei),l=Math.floor(c.z/ei),d=`${u},${l}`;o.has(d)||o.set(d,[]),o.get(d).push(c)}let r=0,s=0,i=0;const a=n.position;for(let c=0;c<a.length;c+=3){const u=a[c],l=a[c+1],d=a[c+2],f=Math.hypot(u,d);if(l<=.15||f<64)continue;const m=Math.floor(u/ei),g=Math.floor(d/ei),v=.65+Math.min(2.1,f*.0045);let p=0;const h={sunset:0,moonlight:0};for(let b=-2;b<=2;b++)for(let M=-2;M<=2;M++)for(const y of o.get(`${m+b},${g+M}`)||[]){if(Math.abs(y.y-l)>y.height+v+3)continue;const w=u-y.x,S=d-y.z,_=Math.hypot(w/(y.rx+v),S/(y.rz+v)),L=ti((y.height+.55)/2.4);p=Math.max(p,.29*L*(1-ti(_)));for(const[C,E]of Object.entries(v0)){const P=y.y+y.height*.67-l;if(P<=0)continue;const A=P/Math.max(.16,E[1]),T=Math.hypot((w+A*E[0])/(y.rx+v*.8),(S+A*E[2])/(y.rz+v*.8));h[C]=Math.max(h[C],.25*L*(1-ti(T)))}}if(p<1e-6&&h.sunset<1e-6&&h.moonlight<1e-6)continue;const x=ti((l-.15)/1.5);for(const b of Object.keys(v0)){const M=1-x*(p+(1-p)*h[b]*(b==="sunset"?.73:.48));for(let y=0;y<3;y++)t.colors[b][c+y]*=M}r++,s=Math.max(s,p),i=Math.max(i,h.sunset,h.moonlight)}return{touched:r,maxContact:s,maxShadow:i}}function J5(t="sunset"){const n=xx(),e=G5(n),o=new ae,r=Px(gg,e);o.setAttribute("position",new rn(e.position,3)),o.setIndex(new rn(e.index,1)),o.computeVertexNormals();const s={sunset:Af(e,o.attributes.normal.array,"sunset"),moonlight:Af(e,o.attributes.normal.array,"moonlight")},i=j5(e),a=X5(yx(e,K5(ch(n),e),{withSprigs:!0}),i),c=wx(e,s,a),u=Y5(c,e,i),l=_x(e,o.attributes.normal.array,c),d=Lx(e,o.attributes.normal.array,c),f={value:t==="moonlight"?1:0},m=gx(),g=c.index.slice(0,m),v=Sx(c,m,L5,!0),p=c.index.slice(e.index.length,c.terrainIndexCount),h=[!1,!0].map(A=>{const T=z5(A),q=new qo(T.bytes,T.size,T.size,to,oo);return q.name=A?"松针·叶簇覆盖图":"阔叶·叶簇覆盖图",q.colorSpace=uo,q.wrapS=q.wrapT=ro,q.generateMipmaps=!0,q.minFilter=Hn,q.magFilter=qn,q.needsUpdate=!0,q}),x=F5(),b=new qo(x.bytes,x.size,x.size,to,oo);b.name="远山·地被与林冠微起伏",b.colorSpace=uo,b.wrapS=b.wrapT=ro,b.generateMipmaps=!0,b.minFilter=Hn,b.magFilter=qn,b.needsUpdate=!0;const M={texture:b,night:f,shade:x5(e,a.sites)},y=Kc(f0(new Cr({vertexColors:!0,fog:!1}),null,M),f),w=Kc(f0(new Cr({vertexColors:!0,fog:!1,alphaTest:.5}),h,M),f),S=new Ge;S.name="湖岸与远山·连续实体地形";const _=[];for(const[A,T,q]of[["湖岸·连续湿土与低丘",g,Oe.shared],["山体·封闭水下基底",p,Oe.belowWater],...v.map(({key:D,index:R})=>[`远山·空间块 ${D}`,R,Oe.aboveWater])]){const{ids:D,index:R}=Cx(T),z=K=>{const G=new Float32Array(D.length*3);return D.forEach((B,Y)=>G.set(K.subarray(B*3,B*3+3),Y*3)),G},N=new ae;N.setAttribute("position",new rn(z(c.position),3)),N.setIndex(new rn(R,1));let k={sunset:d0(z(c.colors.sunset)),moonlight:d0(z(c.colors.moonlight))};k.sunset.constructor!==k.moonlight.constructor&&(k={sunset:z(c.colors.sunset),moonlight:z(c.colors.moonlight)}),N.setAttribute("color",new rn(k[t].slice(),3,k[t]instanceof Uint16Array)),N.setAttribute("terrainDetail",new rn(S5(Float32Array.from(D,K=>l[K])),1,!0)),N.setAttribute("forestDetail",new rn(_5(Float32Array.from(D,K=>c.forestDetail[K])),1,!0)),N.setAttribute("groundCover",new rn(Uint8Array.from(D,K=>Math.round(d[K]*255)),1,!0)),N.computeBoundingBox(),N.computeBoundingSphere();const O=new me(N,D.some(K=>c.forestDetail[K]>.03)?w:y);O.name=A,O.layers.set(q),S.add(O),_.push({g:N,palettes:k})}const L=q5(a.sprigs,t),C=new Set;L.group.traverse(A=>{A.isMesh&&C.add(A.material)});for(const A of C)Kc(A,f);S.add(L.group);const E=g5(S,f);o.dispose(),S.userData.scenicLandscape=!0,S.userData.treeCount=a.sites.length,S.userData.spatialBatches=v.length,S.userData.understorySites=a.understorySites,S.userData.understoryTriangles=a.understoryTriangles;let P=t;return{mesh:S,twigs:L.group,update(A,T,q=0){const D=L.update(A,T);return r.update(q),D},dispose(){E(),r.dispose(),M.shade.dispose(),b.dispose(),h.forEach(A=>A.dispose())},stats:()=>({...L.stats(),understory:S.userData.understorySites,understoryTriangles:S.userData.understoryTriangles,canopyContact:u,relief:e.reliefMetrics,weather:"terrain-constrained advected moisture"}),setTheme(A){if(A!==P){P=A,f.value=A==="moonlight"?1:0,L.setTheme(A);for(const{g:T,palettes:q}of _)T.attributes.color.array.set(q[A]),T.attributes.color.needsUpdate=!0}}}}function Z5(){const t=Zd*_u,n=[0,0,0],e=[],o=[],r=64,s=16,i=(l,d,f)=>Xt.smoothstep(f,l,d),a=(l,d)=>{const f=Math.hypot(l,d),m=1-i(.28,.52,Math.hypot(l+.32,(d-.2)*1.4)),g=1-i(.2,.38,Math.hypot((l-.24)*1.1,d-.35)),v=1-i(.14,.31,Math.hypot((l-.14)*.8,(d+.27)*1.3)),p=.035*Math.sin(l*47+d*19)*Math.cos(d*37-l*21)+.025*Math.sin(l*17-d*11),h=Xt.clamp((.88-.22*Math.max(m,g,v)+p)*(.83+.17*Math.sqrt(Math.max(0,1-f*f))),0,1);o.push(h*.94,h*.97,h)};a(0,0);for(let l=1;l<=s;l++)for(let d=0;d<r;d++){const f=d/r*Math.PI*2,m=Math.cos(f)*l/s,g=Math.sin(f)*l/s;n.push(m*t,g*t,0),a(m,g);const v=1+(l-1)*r+d,p=1+(l-1)*r+(d+1)%r;l===1?e.push(0,v,p):e.push(v-r,v,p,v-r,p,p-r)}const c=new ae;c.setAttribute("position",new It(n,3)),c.setAttribute("color",new It(o,3)),c.setIndex(e),c.computeVertexNormals();const u=new me(c,new Cr({vertexColors:!0,fog:!1}));return u.name="明月·静态天象近似",u.position.set(...t3),u.lookAt(0,0,0),u}function R6(t=0,n=!1,e){const o=new Do(240,240,192,192);o.rotateX(-Math.PI/2);const{position:r,normal:s,uv:i}=o.attributes,a=new pt;for(let l=0;l<r.count;l++){const d=Ii(r.getX(l)/120),f=Ii(r.getZ(l)/120,8),m=xu(d,f,t);r.setXYZ(l,d,m.height,f),a.set(-m.dx,1,-m.dz).normalize(),s.setXYZ(l,a.x,a.y,a.z),i.setXY(l,d*.16+t*.008,f*.16+t*.003)}const c=new xo({name:"清波·静态水面近似",transparent:!0,depthWrite:!1,opacity:n?.5:.34,color:n?"#254744":"#54827b",roughness:.18,metalness:0,ior:kr.ior,normalMap:e??null,normalScale:new Yt(.115,.115)}),u=new me(o,c);return u.name="清波·导出快照",u.userData.approximation="Static PBR surface; realtime reflection, refraction and depth absorption require the website renderer.",u}function Bh({x:t,y:n,z:e,yaw:o,size:r},s){const i=Math.max(0,Math.min(1,(1.05-s)/.63)),a=.754+.174*i,c=Math.sqrt(1-a*a),u=Math.max(1.43,(.29-n)/a,r*(2.35+1.96*i)),l=o+1.22-.6*i,d=u*a,f=u*c,m=t+.022*Math.cos(o),g=e+.022*Math.sin(o);return{position:[m+f*Math.cos(l),n+d,g+f*Math.sin(l)],target:[m,n,g]}}function $5(t,n,e){const o=Math.atan2(Math.sin(n-t),Math.cos(n-t));return t+o*(1-Math.exp(-e*2.38))}const Q5=[[[.21,-.01,.102,.139,.09],[.472,.07,.123,.155,.155],[.566,-.035,.09,.12,-.08],[.792,.011,.116,.16,-.212],[.866,.014,.059,.074,-.07]],[[.244,.035,.133,.17,.23],[.48,-.034,.119,.178,-.09],[.739,.055,.103,.165,.19],[.827,-.024,.086,.148,-.19]],[[.18,-.015,.075,.17,.02],[.378,.073,.145,.147,.046],[.61,-.015,.119,.195,-.1],[.813,-.012,.115,.11,-.06]],[],[[.857,0,.075,.122,0]],[],[],[[.235,.085,.099,.112,.034],[.425,-.087,.125,.136,.16],[.59,-.011,.129,.102,-.15],[.714,.103,.095,.118,.28],[.805,-.048,.098,.151,-.1]],[[.212,-.075,.093,.114,.18],[.284,.045,.138,.14,.18],[.453,.006,.11,.123,-.31],[.551,-.103,.079,.071,.09],[.712,-.034,.096,.114,.33],[.817,.055,.123,.119,.01]],[[.135,.015,.071,.179,-.018],[.337,-.045,.093,.128,.1],[.539,.013,.1,.14,-.26],[.794,-.016,.123,.159,.1]],[[.184,-.026,.137,.135,.19],[.433,.02,.143,.146,-.27],[.543,.045,.074,.082,.07],[.767,-.019,.134,.147,.195]],[],[],[[.148,.046,.068,.123,.21],[.35,-.077,.145,.13,-.2],[.596,.07,.148,.137,.13],[.78,-.026,.113,.161,-.28]],[[.185,-.036,.083,.159,.1],[.49,.012,.163,.172,.2],[.701,-.065,.08,.117,-.095],[.811,.017,.114,.131,-.17]],[[.221,-.035,.134,.23,.13],[.433,-.021,.133,.153,.15],[.598,.084,.105,.135,-.195],[.778,-.031,.131,.17,-.183]]],t6={1:[[.144,-.032,.057,.059,-.03],[.383,-.076,.072,.096,-.176],[.56,.045,.061,.104,.1],[.683,-.097,.048,.083,.156]],2:[[.161,.084,.083,.19,-.195],[.318,-.106,.11,.174,-.13],[.477,.111,.096,.19,.19],[.616,-.12,.102,.158,.12],[.744,.087,.098,.135,.065],[.84,-.044,.039,.14,-.46]],6:[[.144,-.011,.091,.214,.155],[.363,-.13,.109,.205,.08],[.472,.119,.083,.157,-.46],[.684,-.08,.102,.197,-.395],[.84,.126,.095,.197,.155]],8:[[.202,.081,.061,.09,.05],[.349,-.121,.057,.115,-.12],[.425,.07,.062,.095,-.16],[.614,-.03,.06,.082,.13]],10:[[.14,-.065,.085,.169,.083],[.33,.041,.145,.16,-.166],[.518,-.1,.134,.191,.259],[.696,.076,.108,.219,.16],[.835,-.079,.067,.168,-.128]],12:[[.21,-.024,.123,.19,-.16],[.416,.106,.107,.192,.17],[.541,-.148,.15,.142,-.02],[.72,-.02,.12,.142,-.37],[.83,.159,.083,.117,.08]],15:[[.287,-.069,.059,.086,.12],[.235,.073,.053,.069,-.1],[.535,.02,.078,.082,-.16],[.628,-.091,.068,.093,.133]]},e6=["红白","大正三色","昭和三色","黄金","丹顶","浅黄","白写","红白","大正三色","红白","昭和三色","白金","黄写","红白","红白","大正三色"],_a=[43,7,13,67,1,31,19,49],n6=[0,2,1,3,4,5,6,11];function Wh(t){const n=_a.indexOf(t);return n<0?(t*7+3)%16:n6[n]}const g0=t=>e6[Wh(t)],Or=(t,n,e)=>t+(n-t)*e;function x0(t,n,e){let o=0;for(let r=0;r<t.length;r++){const s=t[r],i=(n-s[0]-s[4]*(e-s[1]))/s[2],a=(e-s[1])/s[3];o=Math.max(o,Math.min(1,(1.055-i*i-a*a)*8.9))}return o}const M0=256;let ni;function o6(){if(ni)return ni;const t=new Uint8Array(1024*1024*4),n=new Float32Array(256*256);let e=7343;for(let u=0;u<n.length;u++)e=Math.imul(1664525,e)+1013904223>>>0,n[u]=e/4294967296-.5;function o(u,l){const d=Math.floor(u),f=Math.floor(l),m=(f&255)<<8,g=(f+1&255)<<8,v=d&255,p=d+1&255;return Or(Or(n[m+v],n[m+p],u-d),Or(n[g+v],n[g+p],u-d),l-f)}const r=[255,245,227],s=[255,63,21],i=[22,23,32],a=[255,177,35],c=[100,137,159];for(let u=0;u<16;u++){const l=u===3||u===12,d=l?a:r,f=r6(u),m=u*6.241;for(let g=0;g<M0;g++)for(let v=0;v<M0;v++){const p=(v-3.5)/248,h=(g-3.5)/248-.5,x=Math.abs(h),b=p*17+m,M=h*14+m,y=o(b,M),w=o(b*6,M*6),S=y*.043+o(b*3,M*3)*.02+w*.018,_=o(M,b)*.049+o(M*4,b*4)*.02+o(M*9,b*8)*.012,L=p+(u===4?.175:1)*S,C=h+(u===4?.175:1)*_;let E=x0(Q5[u],L,C),P=x0(f,L,C);const A=Math.min(1,Math.max(0,(.96-p)*21),Math.max(0,(.41-x)*9));let T=0;u===5&&(T=Math.max(0,Math.min(1,(.79-L)*26,(.247-Math.abs(C))*18)),E=Math.max(0,Math.min(1,(Math.abs(C)-.218)*32,(.389-Math.abs(C))*29,(L-.09)*15)));const q=1-.11*x+.044*y+.021*w+.019*o(b*.32,M*.4),D=(((u>>2)*256+g)*1024+(u&3)*256+v)*4;for(let R=0;R<3;R++){let z=Or(d[R],r[R],1-A);z=Or(z,s[R],E*A),z=Or(z,c[R],T),z=Or(z,i[R],P*A),t[D+R]=Math.max(0,Math.min(255,Math.round(z*q)))}t[D+3]=255}}return ni=t,ni}function r6(t){return t6[t]??[]}function a6(){const t=new qo(o6(),1024,1024,to);return t.name="锦鳞·十六幅绯墨纹",t.colorSpace=Sn,t.generateMipmaps=!0,t.minFilter=Hn,t.magFilter=qn,t.anisotropy=4,t.needsUpdate=!0,t}function s6(){return new Worker(new URL(""+new URL("fish-worker-B5vUSyJv.js",import.meta.url).href,import.meta.url),{type:"module"})}const jh=.132,Nr=[[-.48,.037,.023,-.002],[-.405,.046,.032,-.004],[-.31,.077,.054,-.003],[-.19,.119,.085,.001],[-.05,.153,.111,.005],[.09,.169,.126,.008],[.159,.163,.125,.003],[.204,.151,.122,-.004],[.233,.141,.114,-.008],[.28,.126,.106,-.012],[.355,.098,.093,-.016],[.417,.073,.071,-.021],[.451,.046,.056,-.026],[.47,.028,.036,-.032]],Gr=2*Math.PI,_s=(t,n,e)=>Math.max(n,Math.min(e,t)),er=(t,n,e)=>t+(n-t)*e,Fc=(t,n)=>t.map((e,o)=>e-n[o]),Ln=(t,n)=>t.map((e,o)=>e+n[o]),nr=(t,n)=>t.map(e=>e*n),ts=(t,n)=>[t[1]*n[2]-t[2]*n[1],t[2]*n[0]-t[0]*n[2],t[0]*n[1]-t[1]*n[0]],Ma=t=>nr(t,1/(Math.hypot(...t)||1));function Si(t,n){let e=0;for(;e<Nr.length-2&&t>Nr[e+1][0];)e++;const o=Nr[e],r=Nr[e+1],s=Nr[Math.max(0,e-1)],i=Nr[Math.min(Nr.length-1,e+2)],a=_s((t-o[0])/(r[0]-o[0]),0,1),c=r[0]-o[0],u=(r[n]-s[n])/(r[0]-s[0]),l=(i[n]-o[n])/(i[0]-o[0]);return(2*a*a*a-3*a*a+1)*o[n]+(a*a*a-2*a*a+a)*c*u+(-2*a*a*a+3*a*a)*r[n]+(a*a*a-a*a)*c*l}function Io(t,n,e=0){const o=Si(t,3),r=Math.cos(n),s=_s((r+.18)/.36,0,1),i=Si(t,1)*(.86+.14*s*s*(3-2*s))-e,a=Si(t,2)-e;return[t,o+r*i,Math.sin(n)*a]}function gr(t,n){const e=_s(n,0,1)*(t.length-1),o=Math.min(t.length-2,Math.floor(e)),r=e-o,s=t[o],i=t[o+1],a=t[Math.max(0,o-1)],c=t[Math.min(t.length-1,o+2)];return s.map((u,l)=>.5*(2*u+(-a[l]+i[l])*r+(2*a[l]-5*u+4*i[l]-c[l])*r*r+(-a[l]+3*u-3*i[l]+c[l])*r*r*r))}function i6(t="high"){const n=t==="high",e=n?44:22,o=n?28:16,r=[],s=[],i=[],a=[],c=[],u=[],l=[];function d(_,L,C){const E=r.length/3;return r.push(..._),s.push(...L),i.push(C),E}for(let _=0;_<=e;_++){const L=_/e,C=-.48+L*.95;for(let E=0;E<=o;E++)d(Io(C,E%o/o*Gr),[L,E/o],0);u.push([_*(o+1),_*(o+1)+o])}for(let _=0;_<e;_++)for(let L=0;L<o;L++){const C=_*(o+1)+L,E=C+1,P=C+o+1,A=P+1;a.push(C,E,P,E,A,P)}const f=d([-.48,Si(-.48,3),0],[0,.5],0);for(let _=0;_<o;_++)a.push(f,_+1,_);const m=r.length/3;for(let _=0;_<=o;_++){const L=_/o*Gr;d([.47,-.032+.016*Math.cos(L),.02*Math.sin(L)],[1,_/o],0)}for(let _=0;_<o;_++){const L=e*(o+1)+_,C=L+1,E=m+_;a.push(L,C,E,C,E+1,E)}u.push([m,m+o]);const g=r.length/3;for(let _=0;_<2;_++)for(let L=0;L<=o;L++){const C=L/o*Gr,E=_?.55:1;d([_?.453:.4705,-.032+.016*E*Math.cos(C),.02*E*Math.sin(C)],[L/o,_],10)}for(let _=0;_<o;_++){const L=g+_,C=L+1,E=L+o+1;a.push(L,C,E,C,E+1,E)}const v=d([.451,-.032,0],[.5,1],10);for(let _=0;_<o;_++)a.push(v,g+o+1+_,g+o+2+_);const p=r.length/3,h=n?24:14,x=n?6:4;for(let _=0;_<h;_++)for(let L=0;L<x;L++){const C=_/h*Gr,E=L/x*Gr;d([.4708+.0032*Math.sin(E),-.032+(.0173+.0028*Math.cos(E))*Math.cos(C),(.021+.0031*Math.cos(E))*Math.sin(C)],[_/h,L/x],11)}for(let _=0;_<h;_++)for(let L=0;L<x;L++){const C=p+_*x+L,E=p+(_+1)%h*x+L,P=p+_*x+(L+1)%x,A=p+(_+1)%h*x+(L+1)%x;a.push(C,E,P,E,A,P)}function b(_,L,C,E){const P=Ma(L),A=Ma(ts([0,1,0],P)),T=ts(P,A),q=E===13?8:n?18:10,D=E===13?4:n?10:4,R=r.length/3,z=d(Ln(_,nr(P,C[2])),[.5,0],E);for(let k=1;k<D;k++){const O=k/D*Math.PI;for(let K=0;K<q;K++){const G=K/q*Gr;d(Ln(_,Ln(nr(P,C[2]*Math.cos(O)),Ln(nr(A,C[0]*Math.sin(O)*Math.cos(G)),nr(T,C[1]*Math.sin(O)*Math.sin(G))))),[K/q,k/D],E)}}const N=d(Ln(_,nr(P,-C[2])),[.5,1],E);for(let k=0;k<q;k++){const O=(k+1)%q;a.push(z,R+1+k,R+1+O);for(let K=0;K<D-2;K++){const G=R+1+K*q+k,B=R+1+K*q+O,Y=G+q,W=B+q;a.push(G,Y,B,B,Y,W)}a.push(N,R+1+(D-2)*q+O,R+1+(D-2)*q+k)}}function M(_,L,C){const E=n?7:4,P=n?5:4,A=r.length/3;for(let T=0;T<=E;T++){const q=T/E,D=gr(_,q),R=Ma(Fc(gr(_,Math.min(1,q+.002)),gr(_,Math.max(0,q-.002)))),z=Ma(ts(R,Math.abs(R[1])>.9?[1,0,0]:[0,1,0])),N=ts(R,z),k=L*er(1,.17,q);for(let O=0;O<P;O++){const K=O/P*Gr;d(Ln(D,Ln(nr(z,k*Math.cos(K)),nr(N,k*Math.sin(K)))),[O/P,q],C)}}for(let T=0;T<E;T++)for(let q=0;q<P;q++){const D=A+T*P+q,R=A+T*P+(q+1)%P,z=D+P,N=R+P;a.push(D,R,z,R,N,z)}for(let T=1;T<P-1;T++){a.push(A,A+T+1,A+T);const q=A+E*P;a.push(q,q+T,q+T+1)}}for(const _ of[-1,1]){const L=_*.989,C=.355,E=Io(C,L),P=Ma([.269,Math.cos(L)*.87,Math.sin(L)]);if(b(Ln(E,nr(P,-.0042)),P,[.0204,.02,.0143],8),n){const q=Io(.414,_*.563);b(Ln(q,[-9e-4,-.001,0]),[.52,.76,_*.42],[.01,.0067,.0054],13);const D=Io(.4,_*.572);b(Ln(D,[-.001,-.001,0]),[.51,.76,_*.4],[.005,.005,.004],13)}const A=Io(.443,_*1.56,.003),T=Io(.452,_*2.04,.004);M([A,Ln(A,[.008,-.014,_*.016]),Ln(A,[-.019,-.023,_*.035]),Ln(A,[-.035,-.024,_*.043])],.0033,12),M([T,Ln(T,[-.006,-.012,_*.027]),Ln(T,[-.042,-.025,_*.066]),Ln(T,[-.073,-.023,_*.071])],.004,12)}function y(_,L,C,E,P){const A=r.length/3;for(let T=0;T<=E;T++){const q=T/E,D=_(q),R=L(q);for(let z=0;z<=P;z++){const N=z/P,k=D.map((B,Y)=>er(B,R[Y],N)),O=Math.sin(Math.PI*N)*Math.sin(Math.PI*q);C>=2&&C<=5?k[1]+=.01*O:k[2]+=.0035*O;const K=.0048*O*Math.cos(q*E*Math.PI);C>=2&&C<=5?k[1]+=K:k[2]+=K;const G=d(k,[q,N],C);z||l.push({id:G,kind:C,x:D[0],point:D})}}for(let T=0;T<E;T++)for(let q=0;q<P;q++){const D=A+T*(P+1)+q,R=D+1,z=D+P+1,N=z+1;c.push(D,R,z,R,N,z)}}y(_=>Io(er(.205,-.342,_),0,.005),_=>gr([[.201,.151,0],[.113,.253,.002],[.072,.243,.003],[.006,.211,.004],[-.101,.181,.003],[-.209,.152,.001],[-.301,.126,-.003],[-.386,.086,-.004]],_),6,n?22:12,n?4:2),y(_=>[-.479,er(.024,-.026,_),0],_=>gr([[-.502,.045,0],[-.595,.116,.003],[-.712,.181,.008],[-.741,.166,.008],[-.704,.099,.006],[-.649,.03,.001],[-.643,.002,0],[-.671,-.054,-.004],[-.731,-.142,-.008],[-.713,-.168,-.008],[-.64,-.141,-.005],[-.579,-.103,0],[-.501,-.045,0]],_),1,n?26:14,n?4:2);for(const _ of[-1,1])y(L=>Io(er(.25,.168,L),_*er(1.88,2.11,L),.005),L=>gr([[.251,-.052,_*.124],[.177,-.067,_*.199],[.099,-.075,_*.242],[.049,-.076,_*.236],[.024,-.084,_*.194],[.049,-.09,_*.143],[.103,-.083,_*.105]],L),_<0?2:3,n?14:7,n?3:2),y(L=>Io(er(-.055,-.154,L),_*er(2.27,2.65,L),.005),L=>gr([[-.068,-.104,_*.075],[-.167,-.142,_*.137],[-.233,-.151,_*.124],[-.211,-.115,_*.057]],L),_<0?4:5,n?8:5,n?3:2);y(_=>Io(er(-.202,-.355,_),Math.PI,.004),_=>gr([[-.201,-.104,0],[-.266,-.184,0],[-.354,-.145,0],[-.385,-.058,0]],_),7,n?9:5,n?3:2);const w=Uint16Array.from([...a,...c]),S=new Float64Array(r.length);for(let _=0;_<w.length;_+=3){const L=w[_]*3,C=w[_+1]*3,E=w[_+2]*3,P=ts(Fc(r.slice(C,C+3),r.slice(L,L+3)),Fc(r.slice(E,E+3),r.slice(L,L+3)));for(const A of[L,C,E])for(let T=0;T<3;T++)S[A+T]+=P[T]}for(const[_,L]of u){const C=Ln(Array.from(S.subarray(_*3,_*3+3)),Array.from(S.subarray(L*3,L*3+3)));S.set(C,_*3),S.set(C,L*3)}for(let _=0;_<r.length;_+=3)S.set(Ma(Array.from(S.subarray(_,_+3))),_),r[_]+=jh;return{position:Float32Array.from(r),normal:Float32Array.from(S),uv:Float32Array.from(s),part:Float32Array.from(i),index:w,solidCount:a.length,bases:l,rows:e,sides:o}}function I6(t,n,e,o,r,s,i,a,c=1){const u=_s((.43-(t-jh))/1.19,0,1),l=.054+_s(s/.48,0,1)*.091,d=r-u*5.8,f=u*u;let m=Math.sin(d)*(.935*f+.021)*l+i*f*.055;if(o>=2&&o<=5){const g=o%2===0?-1:1,v=Math.max(0,Math.abs(e)-.064)*c,p=r+g*.62-.93*c;n+=(Math.sin(p)*.247-.048)*v,m+=g*(Math.cos(p)*.145+g*i*.103)*v}return o===1&&(m+=Math.cos(d+.5)*n*.23*c,n+=Math.sin(d+.6)*Math.abs(n)*.063*c),a[0]=t,a[1]=n,a[2]=e+m,a}function c6(t="high"){const n=i6(t),e=new ae;for(const[o,r,s]of[["position",n.position,3],["normal",n.normal,3],["uv",n.uv,2],["fishPart",n.part,1]])e.setAttribute(o,new rn(r,s));return e.setIndex(new rn(n.index,1)),e.addGroup(0,n.solidCount,0),e.addGroup(n.solidCount,n.index.length-n.solidCount,1),e.computeBoundingBox(),e.computeBoundingSphere(),e.name=`锦鲤·${t==="high"?"近景细作":"远景轮廓"}`,e.userData={detail:t,triangles:n.index.length/3,anatomy:["continuous carp profile","embedded long dorsal base","paired pectoral and pelvic fins","forked caudal fin","recessed mouth","four barbels","paired eyes","scaleless operculum"]},e}const l6=`
vec3 fishDeformFrame(vec3 p,vec3 n,out vec3 resultNormal){
  float raw=(.43-(p.x-.132))/1.19,t=clamp(raw,0.,1.);
  float dt=(raw>0.&&raw<1.)?-1./1.19:0.;
  float a=fishMotion.x-t*5.8,sa=sin(a),ca=cos(a),t2=t*t;
  float amp=.054+clamp(fishMotion.y/.48,0.,1.)*.091,turn=fishMotion.z;
  float envelope=t2*.935+.021;
  float lateral=sa*envelope*amp+turn*t2*.055;
  float zx=dt*(amp*(1.87*t*sa-5.8*envelope*ca)+turn*.11*t);
  float yx=0.,yy=1.,yz=0.,zz=1.,zy=0.;
  if(fishPart>=2.&&fishPart<=5.){
    float side=mod(fishPart,2.)<.5?-1.:1.;
    float dz=abs(p.z)>.064?sign(p.z)*uv.y:0.;
    float spread=max(0.,abs(p.z)-.064)*uv.y;
    float f=fishMotion.x+side*.62-.93*uv.y;
    float fy=sin(f)*.247-.048,fz=side*(cos(f)*.145+side*turn*.103);
    p.y+=fy*spread;lateral+=fz*spread;yz=fy*dz;zz+=fz*dz;
  }
  if(fishPart==1.){
    float q=.063*uv.y,sb=sin(a+.6),cb=cos(a+.6),ay=abs(p.y);
    zy=cos(a+.5)*.23*uv.y;
    zx+=5.8*dt*sin(a+.5)*p.y*.23*uv.y;
    lateral+=zy*p.y;
    yx=-5.8*dt*cb*ay*q;yy+=sb*sign(p.y)*q;p.y+=sb*ay*q;
  }
  resultNormal=normalize(vec3((yy*zz-yz*zy)*n.x+(yz*zx-zz*yx)*n.y+(yx*zy-zx*yy)*n.z,
    zz*n.y-zy*n.z,yy*n.z-yz*n.y));
  p.z+=lateral;return p;
}
`;function O6(t,n,e,o,r,s,i){const a=(.43-(t[0]-.132))/1.19,c=Math.max(0,Math.min(1,a)),u=a>0&&a<1?-1/1.19:0,l=o-c*5.8,d=.054+Math.max(0,Math.min(1,r/.48))*.091;let f=u*(d*(1.87*c*Math.sin(l)-5.8*(c*c*.935+.021)*Math.cos(l))+s*.11*c),m=0,g=1,v=0,p=1,h=0;if(e>=2&&e<=5){const b=e%2===0?-1:1,M=Math.abs(t[2])>.064?Math.sign(t[2])*i:0,y=o+b*.62-.93*i;v=(Math.sin(y)*.247-.048)*M,p+=b*(Math.cos(y)*.145+b*s*.103)*M}if(e===1){const b=.063*i;m=-5.8*u*Math.cos(l+.6)*Math.abs(t[1])*b,g+=Math.sin(l+.6)*Math.sign(t[1])*b,h=Math.cos(l+.5)*.23*i,f+=5.8*u*Math.sin(l+.5)*t[1]*.23*i}const x=[(g*p-v*h)*n[0]+(v*f-p*m)*n[1]+(m*h-f*g)*n[2],p*n[1]-h*n[2],g*n[2]-v*n[1]];return x.map(b=>b/Math.hypot(...x))}const u6=`
attribute float fishPart;
attribute vec4 fishMotion;
attribute vec4 fishAppearance;
varying vec3 vFishLocal;
varying vec3 vFishWorld;
varying vec3 vFishWorldNormal;
varying vec2 vFishUv;
varying float vFishPart;
varying vec4 vFishAppearance;
`,f6=`
uniform float uFishTime;
uniform float uFishNight;
varying vec3 vFishLocal;
varying vec3 vFishWorld;
varying vec3 vFishWorldNormal;
varying vec2 vFishUv;
varying float vFishPart;
varying vec4 vFishAppearance;
float fishHash(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float fishNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(fishHash(i),fishHash(i+vec2(1.,0.)),f.x),mix(fishHash(i+vec2(0.,1.)),fishHash(i+vec2(1.,1.)),f.x),f.y);}
uniform sampler2D uBrocade;
// Elongated cycloid scales overlap tailwards. The phase of every second
// row is offset half a pitch. No scale texture extends over the head.
vec2 fishShell(vec2 uv) {
  vec2 cell=uv*vec2(44.,24.);
  vec2 q=vec2(fract(cell.x+.5*mod(floor(cell.y),2.))-.5,fract(cell.y)-.5);
  return vec2(q.x+.34-1.52*q.y*q.y,q.y);
}
float fishScaleRidge(vec2 uv){
  vec2 shell=fishShell(uv);
  float shoulder=1.-smoothstep(.42,.50,abs(shell.y));
  return (exp(-shell.x*shell.x*48.)*.8+.37*exp(-pow(abs(shell.x-.14)*3.2,2.)))*shoulder;
}
float fishScaleVisibility(vec2 uv){return 1.-smoothstep(.32,.89,max(fwidth(uv.x*44.),fwidth(uv.y*24.)));}
float coverLine(float flank){return .798-.087*pow(flank,3.6);}
float fishScaleMask(vec2 uv){
  float gill=coverLine(abs(sin(uv.y*6.2831853)));
  return smoothstep(.03,.095,uv.x)*(1.-smoothstep(gill-.046,gill-.006,uv.x));
}
float fishScales(vec2 uv){return fishScaleRidge(uv)*fishScaleVisibility(uv)*fishScaleMask(uv);}
float finRayCount(float part){return part<1.5?19.:part<3.5?15.:part<5.5?8.:part<6.5?20.:7.;}
float fishFinRays(vec2 uv,float part){
  float q=uv.x*finRayCount(part),foot=fwidth(q);
  float split=.208*smoothstep(.40,.93,uv.y);
  float bone=pow(.5+.5*cos((q+split)*6.2831853),9.);
  float fork=pow(.5+.5*cos((q-split)*6.2831853),12.);
  return max(bone,fork*.84)*(1.-smoothstep(.38,1.05,foot));
}
vec3 fishAlbedo() {
  float kind=floor(vFishAppearance.y+.5),seed=floor(vFishAppearance.x+.5);
  float u=vFishUv.x,t=vFishUv.y;
  vec2 tile=vec2(mod(kind,4.),floor(kind*.25));
  float arc=fract(t+.5);
  if(vFishAppearance.w>.5)arc=1.-arc;
  vec2 texel=(tile*256.+vec2(4.)+vec2(u,arc)*248.)/1024.;
  vec3 coat=texture2D(uBrocade,texel).rgb;
  vec3 ivory=vec3(1.,.93,.796),colour=coat;
  float flank=abs(sin(t*6.2831853));
  float mask=fishScaleMask(vFishUv);
  float res=fishScaleVisibility(vFishUv)*mask;
  vec2 shell=fishShell(vFishUv);
  float high=fishScaleRidge(vFishUv);
  float finRays=fishFinRays(vFishUv,vFishPart);
  float foot=fwidth(u);
  float gloss=clamp(dot(normalize(vFishWorldNormal),normalize(cameraPosition-vFishWorld)),0.,1.);
  float lighting=mix(1.,.46,uFishNight);
  float warm=(kind==3.||kind==12.)?1.:0.;
  if(vFishPart<.5) {
    float gillX=coverLine(flank);
    float gillW=max(.0034,foot*.64);
    float seam=exp(-pow(abs(u-gillX)/gillW,2.))*smoothstep(.445,.747,flank);
    float bevel=exp(-pow(abs(u-gillX-.012)/.010,2.))*smoothstep(.43,.716,flank);
    // Slate grey pockets, pearl tips and scattered metallic glints.
    vec2 block=vec2(floor(u*44.+.5*mod(floor(t*24.),2.)),floor(t*24.));
    float fleck=fishHash(block+vec2(seed,0.));
    float pocket=exp(-pow(abs(shell.x+.072)*9.,2.));
    float edge=exp(-pow(abs(shell.x-.026)*12.,2.));
    float asagi=(kind==5.)?1.:0.;
    float lateral=exp(-pow(abs(vFishLocal.y+.002)/.0034,2.))*smoothstep(.74,.98,flank)*mask;
    float cheek=exp(-pow(abs(u-.799)/.046,2.))*flank;
    colour*=1.-seam*.49+bevel*.158-lateral*.15;
    colour*=1.+res*((fleck-.5)*.165+high*.086-pocket*(.241+.22*asagi));
    // Model the round shoulder even in the broad skylight of the cove.
    float litSide=max(0.,dot(normalize(vFishWorldNormal),normalize(vec3(.08,.84,-.49))));
    float peach=exp(-pow(abs(u-.86)*5.2,2.));
    float top=abs(cos(t*6.283185));
    float shadow=.26+.74*smoothstep(-.061,.148,vFishLocal.y);
    colour*=mix(shadow,.48+.58*top,peach*.66)*(.67+.525*litSide);
    colour=mix(colour,vec3(.135,.17,.184),.086*(1.-litSide));
    colour*=1.-.105*exp(-pow(abs(u-.64)*12.,2.))*flank;
    float socket=length(vec2((u-.879)/.036,(flank-.835)/.158));
    colour*=1.-.48*exp(-1.8*socket*socket);
    colour+=vec3(.075,.045,.012)*exp(-pow(abs(socket-.891)*4.3,2.));
    colour*=.957+.085*fishNoise(vec2(u*85.,flank*32.));

    colour+=vec3(.14,.051,.032)*cheek;
    colour+=mix(vec3(.23,.252,.30),vec3(.389,.282,.108),warm)*res*
      (edge*.25+high*pow(fleck,7.)*1.15)*(.38+.62*gloss);
    colour*=.70+.30*smoothstep(.018,.54,gloss);
    colour+=vec3(.044,.072,.079)*pow(1.-gloss,2.);
    float back=1.-smoothstep(.0,.027,min(t,1.-t));
    colour*=1.-back*.105*smoothstep(.12,.29,u)*(1.-smoothstep(.60,.72,u));
    // Rounded muzzle, subtle pink skin at the lip.
    colour=mix(colour,vec3(1.,.523,.341),smoothstep(.959,1.,u)*.51);
    colour*=.89+.23*vFishAppearance.z;
  } else if(vFishPart<7.5) {
    float ray=finRays;
    float finEdge=1.-smoothstep(.0,.042,min(u,1.-u));
    float end=smoothstep(.89,.995,t);
    float fold=.5+.5*cos(6.2831853*u*finRayCount(vFishPart));
    colour=mix(vec3(.85,.735,.545),ivory,smoothstep(.075,.6,t));
    colour*=mix(.72,1.,smoothstep(.035,.55,t))*(.83+.13*fold);
    colour=mix(colour,vec3(1.,.638,.121),warm*(.92-.68*t));
    if(kind==5.)colour=mix(colour,vec3(1.,.143,.033),1.-smoothstep(.13,.8,t));
    if((kind==2.||kind==6.||kind==10.||kind==12.)&&vFishPart>1.5&&vFishPart<3.5){
      colour*=.038+.962*smoothstep(.38,.47,t+.138*sin(7.82*u)+.088*sin(17.*u));
    }
    colour+=vec3(.32,.286,.229)*(ray+.44*finEdge+.31*end);
    colour*=.85+.15*cos(9.*u+3.8*t);
    colour*=.985;
  } else if(vFishPart<8.5){
    float ray=.5+.5*sin(u*6.2831853*29.+.52*sin(u*6.2831853*9.));
    vec3 iris=mix(vec3(.42,.19,.052),vec3(.96,.76,.33),.16+.72*ray);
    iris*=1.-.94*smoothstep(.31,.365,t);
    colour=mix(vec3(.003,.006,.009),iris,smoothstep(.201,.226,t));
    colour+=vec3(1.2,1.26,1.25)*pow(max(0.,dot(normalize(vFishWorldNormal),normalize(vec3(.24,.938,.251)))),48.);
  } else if(vFishPart<10.5)colour=vec3(.13,.022,.021);
  else if(vFishPart<11.5)colour=vec3(.99,.535,.364);
  else if(vFishPart>12.5)colour=mix(vec3(.102,.052,.023),vec3(.91,.636,.31),smoothstep(.16,.34,t));
  else colour=mix(vec3(.64,.407,.252),ivory,.32+t*.5);
  return colour*vec3(1.01,.972,.93);
}
`;function d6(){const t={uBrocade:{value:a6()},uFishTime:{value:0},uFishNight:{value:0}},n=new xo({name:"锦鲤·水下鳞皮",color:16777215,metalness:0,roughness:.4,clearcoat:.08,clearcoatRoughness:.38,ior:1.1,side:aa}),e=new xo({name:"锦鲤·透光鳍膜",color:16777215,metalness:0,roughness:.58,clearcoat:0,ior:1.1,side:ye,transparent:!0,depthWrite:!0});for(const o of[n,e])o.forceSinglePass=!0,o.onBeforeCompile=r=>{Object.assign(r.uniforms,t),r.vertexShader=u6+l6+r.vertexShader,r.vertexShader=r.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      vec3 fishPosition=fishDeformFrame(position,normal,objectNormal);`),r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`vec3 transformed=fishPosition;
      vFishLocal=position;vFishUv=uv;vFishPart=fishPart;vFishAppearance=fishAppearance;
      vFishWorld=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
      mat3 fishBasis=mat3(modelMatrix*instanceMatrix);
      vFishWorldNormal=normalize(fishBasis*(objectNormal/vec3(dot(fishBasis[0],fishBasis[0]),dot(fishBasis[1],fishBasis[1]),dot(fishBasis[2],fishBasis[2]))));`),r.fragmentShader=f6+r.fragmentShader,r.fragmentShader=r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb*=fishAlbedo();
      float finRay=fishFinRays(vFishUv,vFishPart);
      if(vFishPart>.5 && vFishPart<7.5) {
        diffuseColor.a*=min(.96,mix(.872,.254,pow(vFishUv.y,1.19))+finRay*.31);
      }`),r.fragmentShader=r.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      float scaleHeight=fishScaleRidge(vFishUv)*.00068*fishScaleMask(vFishUv);
      float scaleDx=dFdx(scaleHeight),scaleDy=dFdy(scaleHeight),scaleFade=fishScaleVisibility(vFishUv);
      vec3 surfaceX=dFdx(-vViewPosition),surfaceY=dFdy(-vViewPosition);
      if(vFishPart<.5) {
        vec3 basisX=cross(surfaceY,normal),basisY=cross(normal,surfaceX);
        float determinant=dot(surfaceX,basisX);
        if(abs(determinant)>1e-12)normal=normalize(abs(determinant)*normal-sign(determinant)*(scaleDx*basisX+scaleDy*basisY)*scaleFade);
      }`),r.fragmentShader=r.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor=vFishPart>=8.&&vFishPart<10.?.132:(vFishPart>.5&&vFishPart<7.5?.51:.29);
      float scaleRoughness=fishScales(vFishUv)*(-.074);
      if(vFishPart<.5)roughnessFactor+=scaleRoughness;`),r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`// Downward light absorption; the lake separately attenuates the outgoing view ray.
      float koiDepth=max(0.,-.15-vFishWorld.y);
      float viewHaze=smoothstep(10.,36.,distance(cameraPosition,vFishWorld));
      vec3 wetN=normalize(inverseTransformDirection(normal,viewMatrix));
      vec3 incoming=normalize(cameraPosition-vFishWorld);
      #if NUM_DIR_LIGHTS > 0
        vec3 sunWorld=inverseTransformDirection(directionalLights[0].direction,viewMatrix);
        vec3 key=-refract(-sunWorld,vec3(0.,1.,0.),1./1.333);
        vec3 halfRay=normalize(key+incoming);
        float pearl=pow(max(0.,dot(wetN,halfRay)),52.);
        float facing=max(0.,dot(wetN,key));
        float silver=vFishPart<.5?.84:(vFishPart<7.5?.33:vFishPart<8.5?1.4:.32);
        vec3 diffuseSky=mix(vec3(.079,.108,.112),vec3(.022,.054,.086),uFishNight);
        float rim=pow(1.-clamp(dot(incoming,wetN),0.,1.),3.);
        outgoingLight+=diffuseColor.rgb*diffuseSky*(.22+.78*max(0.,wetN.y));
        outgoingLight+=silver*(pearl*vec3(.165,.174,.151)*facing+rim*diffuseSky*.38)*mix(1.,.47,uFishNight);
      #endif
      outgoingLight*=exp(-vec3(.143,.067,.039)*koiDepth)*(1.-.55*viewHaze);
      #include <opaque_fragment>`)},o.customProgramCacheKey=()=>o===e?"pavilion-koi-v56-fins":"pavilion-koi-v56-skin";return{material:n,finMaterial:e,uniforms:t}}const Qn=1/60,Xr=12,h6=1-Math.exp(-Qn*3.8),p6=1-Math.exp(-Qn*1.7),m6=1-Math.exp(-Qn*3),Kr=Math.PI*2,yo=(t,n,e)=>Math.max(n,Math.min(e,t)),b0=t=>Math.atan2(Math.sin(t),Math.cos(t));function v6(t){let n=t>>>0;return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}class g6{constructor({count:n=120,seed:e=90217}={}){this.count=n,this.time=0,this.accumulator=0,this.steps=0,this.random=v6(e),this.habitat=new Float64Array(4);for(const o of["x","y","z","vx","vy","vz","yaw","pitch","turn","phase","size","width","height","radius","cruise","goalX","goalZ","goalTime","px","py","pz","pvx","pvy","pvz"])this[o]=new Float64Array(n);this.gridSize=24,this.cellSize=2,this.head=new Int32Array(this.gridSize*this.gridSize),this.next=new Int32Array(n),this.diagnostics={maxCorrection:0,maxNeighbours:0,droppedTime:0,steps:0};for(let o=0;o<n;o++){this.size[o]=.49+this.random()*.24,this.width[o]=.88+this.random()*.22,this.height[o]=.91+this.random()*.17,this.radius[o]=this.size[o]*.68+.025,this.cruise[o]=.25+this.random()*.22,this.phase[o]=(this.random()*Kr+o*2.399963+.845)%Kr;let r=!1;for(let s=0;s<5e3;s++){const i=Js[o%Js.length],a=this.random()*Kr,c=Math.sqrt(this.random())*(s<300?3.3:9),u=i[0]+Math.cos(a)*c,l=i[1]+Math.sin(a)*c;if(xa(u,l,this.habitat),this.habitat[0]<this.radius[o]+.25)continue;const d=We-this.radius[o]-.065,f=this.habitat[3]+this.radius[o]+.1;if(f>d)continue;const m=yo(-.72-this.random()*.7,f,d);let g=!0;for(let v=0;v<o;v++)if(Math.hypot(u-this.x[v],m-this.y[v],l-this.z[v])<this.radius[o]+this.radius[v]+.16){g=!1;break}if(g){this.x[o]=u,this.y[o]=m,this.z[o]=l,r=!0;break}}if(!r)throw new Error(`Fish ${o}: no safe starting volume`);this.yaw[o]=this.random()*Kr,this.vx[o]=Math.cos(this.yaw[o])*this.cruise[o],this.vz[o]=Math.sin(this.yaw[o])*this.cruise[o],this.chooseGoal(o)}}chooseGoal(n){for(let e=0;e<40;e++){const o=Js[Math.floor(this.random()*Js.length)],r=this.random()*Kr,s=Math.sqrt(this.random())*2.8,i=o[0]+Math.cos(r)*s,a=o[1]+Math.sin(r)*s;if(xa(i,a,this.habitat),this.habitat[0]>this.radius[n]+.5){this.goalX[n]=i,this.goalZ[n]=a;break}}this.goalTime[n]=this.time+12+this.random()*20}rebuildGrid(){this.head.fill(-1);for(let n=0;n<this.count;n++){const e=yo(Math.floor((this.x[n]+24)/this.cellSize),0,this.gridSize-1),o=yo(Math.floor((this.z[n]+24)/this.cellSize),0,this.gridSize-1),r=o*this.gridSize+e;this.next[n]=this.head[r],this.head[r]=n}}advance(n){const e=yo(n,0,4*Qn);this.diagnostics.droppedTime+=Math.max(0,n-e),this.accumulator+=e;let o=0;for(;this.accumulator+1e-10>=Qn&&o++<4;)this.step(),this.accumulator-=Qn;return this.time}step(){const n=Qn,e=this.count;this.px.set(this.x),this.py.set(this.y),this.pz.set(this.z),this.pvx.set(this.vx),this.pvy.set(this.vy),this.pvz.set(this.vz),this.rebuildGrid();for(let o=0;o<e;o++){const r=this.x[o],s=this.z[o],i=this.y[o],a=this.radius[o];(this.time>this.goalTime[o]||Math.hypot(r-this.goalX[o],s-this.goalZ[o])<1)&&this.chooseGoal(o);const c=Math.hypot(this.goalX[o]-r,this.goalZ[o]-s)||1;let u=(this.goalX[o]-r)/c*.5,l=(this.goalZ[o]-s)/c*.5,d=0,f=0,m=0,g=0,v=0;const p=Math.floor((r+24)/2),h=Math.floor((s+24)/2);for(let N=Math.max(0,h-2);N<=Math.min(this.gridSize-1,h+2);N++)for(let k=Math.max(0,p-2);k<=Math.min(this.gridSize-1,p+2);k++)for(let O=this.head[N*this.gridSize+k];O!==-1;O=this.next[O]){if(o===O)continue;const K=r-this.px[O],G=i-this.py[O],B=s-this.pz[O];if(K*K+G*G+B*B>12.25)continue;const Y=Math.hypot(K,G,B);v++,d+=this.pvx[O],f+=this.pvz[O],m+=this.px[O]-r,g+=this.pz[O]-s;const W=a+this.radius[O],j=Math.max(0,(W+.8-Y)/.8);u+=K/(Y||1)*j*2.5,l+=B/(Y||1)*j*2.5;const J=this.pvx[o]-this.pvx[O],$=this.pvy[o]-this.pvy[O],F=this.pvz[o]-this.pvz[O],V=J*J+$*$+F*F,ot=yo(-(K*J+G*$+B*F)/(V+1e-8),0,1.8),U=K+J*ot,st=G+$*ot,mt=B+F*ot;if(ot>0&&U*U+st*st+mt*mt<(W+.32)**2){const ft=Math.hypot(U,st,mt);let at=U,xt=mt,it=Math.hypot(at,xt);it<.08&&(at=-B,xt=K,it=Math.hypot(at,xt)||1);const St=(W+.32-ft)/(W+.32)*(1.7/(.5+ot));u+=at/it*St,l+=xt/it*St}}this.diagnostics.maxNeighbours=Math.max(this.diagnostics.maxNeighbours,v),v&&(u+=d/v*.36+m/v*.045,l+=f/v*.36+g/v*.045),u+=Math.sin(this.time*.23+o*2.39996)*.18,l+=Math.cos(this.time*.19+o*1.731)*.18,xa(r+this.vx[o]*1.25,s+this.vz[o]*1.25,this.habitat);const x=yo((a+1.4-this.habitat[0])/1.4,0,2.5);u+=this.habitat[1]*x*3.4,l+=this.habitat[2]*x*3.4;const b=Math.atan2(l,u),M=b0(b-this.yaw[o]),y=yo(M*1.8,-1.05,1.05);this.turn[o]+=(y-this.turn[o])*h6,this.yaw[o]=b0(this.yaw[o]+this.turn[o]*n);const w=.8+.24*Math.sin(this.time*.46+o*.81)+.12*Math.sin(this.time*.17+o*2.4),S=this.cruise[o]*yo(w,.5,1.15)*(1-.25*Math.min(1,Math.abs(M))),_=Math.cos(this.yaw[o]),L=Math.sin(this.yaw[o]);let C=(_*S-this.vx[o])*1.7,E=(L*S-this.vz[o])*1.7;const P=Math.hypot(C,E),A=.4;P>A&&(C*=A/P,E*=A/P),this.vx[o]+=C*n,this.vz[o]+=E*n,xa(r,s,this.habitat);const T=We-a-.065,q=this.habitat[3]+a+.1,D=yo(-.93+Math.sin(this.time*.16+o*1.37)*.27,Math.min(q,T),T),R=yo((D-i)*.5,-.115,.115);this.vy[o]+=(R-this.vy[o])*p6,this.x[o]+=this.vx[o]*n,this.y[o]+=this.vy[o]*n,this.z[o]+=this.vz[o]*n;const z=Math.hypot(this.vx[o],this.vz[o]);this.pitch[o]+=(Math.atan2(this.vy[o],Math.max(.08,z))-this.pitch[o])*m6,this.phase[o]=(this.phase[o]+Kr*(.37+z/(this.size[o]*1.24)*1.43)*(.845+.148*Math.sin(this.time*1.84+o)+.135*Math.abs(this.turn[o]))*n)%Kr}for(let o=0;o<8;o++){this.rebuildGrid();let r=0;for(let s=0;s<e;s++){const i=Math.floor((this.x[s]+24)/2),a=Math.floor((this.z[s]+24)/2);for(let c=Math.max(0,a-1);c<=Math.min(this.gridSize-1,a+1);c++)for(let u=Math.max(0,i-1);u<=Math.min(this.gridSize-1,i+1);u++)for(let l=this.head[c*this.gridSize+u];l!==-1;l=this.next[l]){if(l<=s)continue;let d=this.x[s]-this.x[l],f=this.y[s]-this.y[l],m=this.z[s]-this.z[l];const g=this.radius[s]+this.radius[l]+.018;if(d*d+f*f+m*m>=g*g)continue;let v=Math.hypot(d,f,m);const p=(g-v)*.501;r=Math.max(r,p),v<1e-9&&(d=s%2?1:-1,f=0,m=.5,v=Math.hypot(d,m));const h=d/v,x=f/v,b=m/v;this.x[s]+=h*p,this.y[s]+=x*p,this.z[s]+=b*p,this.x[l]-=h*p,this.y[l]-=x*p,this.z[l]-=b*p;const M=(this.vx[s]-this.vx[l])*h+(this.vy[s]-this.vy[l])*x+(this.vz[s]-this.vz[l])*b;if(M<0){const y=-M*.5;this.vx[s]+=h*y,this.vy[s]+=x*y,this.vz[s]+=b*y,this.vx[l]-=h*y,this.vy[l]-=x*y,this.vz[l]-=b*y}}}for(let s=0;s<e;s++){for(let u=0;u<3;u++){xa(this.x[s],this.z[s],this.habitat);const l=this.radius[s]+.045,d=l-this.habitat[0];if(d>0){this.x[s]+=this.habitat[1]*(d+.002),this.z[s]+=this.habitat[2]*(d+.002);const f=this.vx[s]*this.habitat[1]+this.vz[s]*this.habitat[2];f<0&&(this.vx[s]-=this.habitat[1]*f,this.vz[s]-=this.habitat[2]*f),r=Math.max(r,d)}}const i=We-this.radius[s]-.05,a=this.habitat[3]+this.radius[s]+.07,c=yo(this.y[s],Math.min(a,i),i);c!==this.y[s]&&(this.y[s]=c,this.vy[s]*=.2)}if(this.diagnostics.maxCorrection=Math.max(this.diagnostics.maxCorrection,r),r<1e-6)break}this.time+=n,this.steps++,this.diagnostics.steps=this.steps}writeSnapshot(n){const e=new Float32Array(n??new ArrayBuffer(this.count*Xr*4));for(let o=0;o<this.count;o++){const r=o*Xr;e[r]=this.x[o],e[r+1]=this.y[o],e[r+2]=this.z[o],e[r+3]=this.yaw[o],e[r+4]=this.pitch[o],e[r+5]=this.phase[o],e[r+6]=Math.hypot(this.vx[o],this.vz[o]),e[r+7]=this.turn[o],e[r+8]=this.size[o],e[r+9]=this.width[o],e[r+10]=this.height[o],e[r+11]=o}return e}audit(){let n=1/0,e=1/0,o=1/0,r=1/0,s=0;for(let i=0;i<this.count;i++){for(let a=0;a<i;a++)n=Math.min(n,Math.hypot(this.x[i]-this.x[a],this.y[i]-this.y[a],this.z[i]-this.z[a])-this.radius[i]-this.radius[a]);xa(this.x[i],this.z[i],this.habitat),e=Math.min(e,this.habitat[0]-this.radius[i]),o=Math.min(o,We-this.y[i]-this.radius[i]),r=Math.min(r,this.y[i]-this.radius[i]-this.habitat[3]),s=Math.max(s,Math.hypot(this.vx[i],this.vy[i],this.vz[i]))}return{count:this.count,time:this.time,minimumGap:n,minimumShore:e,minimumSurface:o,minimumBottom:r,maxSpeed:s,...this.diagnostics}}}const oi=Xt.clamp,ri=(t,n,e)=>t+Math.atan2(Math.sin(n-t),Math.cos(n-t))*e;function x6({mobile:t=!1,workerEnabled:n=!0,onReady:e=null,count:o=t?96:120}={}){const r=new Ge;r.name="锦鳞·自由游动鱼群",r.userData={dynamic:!0,fishCount:o,physics:"fixed-step predictive steering with conservative non-penetration constraints"};const{material:s,finMaterial:i,uniforms:a}=d6(),c=["high","low"].map(O=>{const K=c6(O);K.setAttribute("fishMotion",new ca(new Float32Array(o*4),4).setUsage(jo)),K.setAttribute("fishAppearance",new ca(new Float32Array(o*4),4).setUsage(jo));const G=new ao(K,[s,i],o);return G.name=`锦鲤·${O==="high"?"近景":"远景"}批次`,G.instanceMatrix.setUsage(jo),G.count=0,G.castShadow=!1,G.receiveShadow=!0,G.boundingSphere=new Tr(new pt(0,-1,0),25),r.add(G),G}),u=new Uint8Array(o);u.fill(1);const l=new Float32Array(o*Ss);let d=0,f=null,m=null,g=!1,v=0,p=0,h=null,x=null,b=null,M=!1,y=null,w=0,S=0,_=0;function L(O){if(M)return;if(g=!1,w=O.stepMs,S=Math.max(S,w),_=O.steps,x&&O.time<=x.time){b=O.buffer;return}const K=h&&h!==x?h.values.buffer:null;x?p-O.time>.1&&(p=O.time+Qn):(p=O.time,v=0),h=x,x={time:O.time,values:new Float32Array(O.buffer)},K&&(b=K),h||(h=x,e?.())}function C(){if(!M){if(f?.terminate(),f=null,g=!1,m=new g6({count:o}),x){for(let O=0;O<o;O++){const K=O*Xr,G=x.values;m.x[O]=G[K],m.y[O]=G[K+1],m.z[O]=G[K+2],m.yaw[O]=G[K+3],m.pitch[O]=G[K+4],m.phase[O]=G[K+5],m.turn[O]=G[K+7],m.vx[O]=Math.cos(G[K+3])*G[K+6],m.vz[O]=Math.sin(G[K+3])*G[K+6]}m.time=x.time}else L({time:0,buffer:m.writeSnapshot().buffer,stepMs:0,steps:0});v=0}}function E(O,K=[]){g=!0,y=O.type==="init"?null:performance.now();try{f.postMessage(O,K)}catch{C()}}if(C(),n&&typeof Worker<"u")try{const O=s6();f=O,m=null,f.onmessage=K=>{f===O&&L(K.data)},f.onerror=f.onmessageerror=()=>{f===O&&C()},E({type:"init",options:{count:o}})}catch{C()}function P(O,K,{deferRender:G=!1}={}){if(!M){if(f&&g){const B=performance.now();y??=B,B-y>2e3&&C()}if(p+=O,v=Math.min(v+O,4*Qn),f&&!g&&v>=Qn){const B={type:"step",delta:v,buffer:b},Y=b?[b]:[];b=null,v=0,E(B,Y)}else if(m&&v>=Qn){const B=performance.now();m.advance(v),v=0;const Y=m.writeSnapshot(b);b=null,L({time:m.time,buffer:Y.buffer,stepMs:performance.now()-B,steps:m.steps})}G||k(K)}}function A(O){if(!f||!g||y===null)return O();const K=performance.now();try{return O()}finally{y+=Math.max(0,performance.now()-K)}}function T(O){if(!x||O>=o||O<0)return null;const K=h.values,G=x.values,B=O*Xr,Y=x.time-h.time,W=Y>1e-8?oi((p-Qn-h.time)/Y,0,1):1,j=J=>Xt.lerp(K[B+J],G[B+J],W);return{x:j(0),y:j(1),z:j(2),yaw:ri(K[B+3],G[B+3],W),size:j(8)}}function q(){if(!x)return null;const O=h.values,K=x.values,G=x.time-h.time,B=G>1e-8?oi((p-Qn-h.time)/G,0,1):1,Y=new Float32Array(o*Xr);for(let W=0;W<Y.length;W++){const j=W%Xr;Y[W]=j===3||j===5?ri(O[W],K[W],B):Xt.lerp(O[W],K[W],B)}return Y}const D=new fa,R=new Ee,z=new Tr;let N=0;function k(O,{cull:K=!1}={}){if(M||!x)return l;const G=h.values,B=x.values,Y=x.time-h.time,W=Y>1e-8?oi((p-Qn-h.time)/Y,0,1):1;N=0,K&&D.setFromProjectionMatrix(R.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse)),c.forEach(j=>{j.count=0});for(let j=0;j<o;j++){const J=j*Xr,$=Xt.lerp(G[J],B[J],W),F=Xt.lerp(G[J+1],B[J+1],W),V=Xt.lerp(G[J+2],B[J+2],W),ot=ri(G[J+3],B[J+3],W),U=Xt.lerp(G[J+4],B[J+4],W),st=ri(G[J+5],B[J+5],W),mt=Xt.lerp(G[J+6],B[J+6],W),ft=Xt.lerp(G[J+7],B[J+7],W),at=O.position.x-$,xt=O.position.y-F,it=O.position.z-V,St=at*at+xt*xt+it*it;u[j]===1&&St<110.25?u[j]=0:u[j]===0&&St>156.25&&(u[j]=1);const Mt=B[J+8],Ft=B[J+9],X=B[J+10],I=Math.cos(ot),Q=Math.sin(ot),lt=Math.cos(U),vt=Math.sin(U),ct=j*Ss;if(l[ct]=$,l[ct+1]=F,l[ct+2]=V,l[ct+3]=ot,l[ct+4]=mt,l[ct+5]=Mt,K&&(z.center.set($,F,V),z.radius=Mt*.83+.14,!D.intersectsSphere(z))){N++;continue}const Ut=c[u[j]],At=Ut.count++,zt=Ut.instanceMatrix.array,Dt=At*16,Tt=oi(-ft*.075,-.085,.085),Ot=Math.cos(Tt),se=Math.sin(Tt),Jt=-I*vt,Nt=lt,ce=-Q*vt,tt=-Q,Et=I;zt[Dt]=I*lt*Mt,zt[Dt+1]=vt*Mt,zt[Dt+2]=Q*lt*Mt,zt[Dt+3]=0,zt[Dt+4]=(Jt*Ot+tt*se)*Mt*X,zt[Dt+5]=Nt*Ot*Mt*X,zt[Dt+6]=(ce*Ot+Et*se)*Mt*X,zt[Dt+7]=0,zt[Dt+8]=(tt*Ot-Jt*se)*Mt*Ft,zt[Dt+9]=-Nt*se*Mt*Ft,zt[Dt+10]=(Et*Ot-ce*se)*Mt*Ft,zt[Dt+11]=0,zt[Dt+12]=$,zt[Dt+13]=F,zt[Dt+14]=V,zt[Dt+15]=1;const Pt=Ut.geometry.attributes.fishMotion.array,kt=Ut.geometry.attributes.fishAppearance.array,wt=At*4;Pt[wt]=st,Pt[wt+1]=mt,Pt[wt+2]=ft,Pt[wt+3]=0,kt[wt]=j*17.731+9.2,kt[wt+1]=Wh(j),kt[wt+2]=j*37%101/101,kt[wt+3]=Math.floor(j/16)%2}for(const j of c){if(j.count)for(const J of[j.instanceMatrix,j.geometry.attributes.fishMotion,j.geometry.attributes.fishAppearance])J.clearUpdateRanges(),J.addUpdateRange(0,j.count*J.itemSize),J.needsUpdate=!0;j.visible=j.count>0}return a.uFishTime.value=p,d++,l}return{root:r,update:P,renderPose:k,follow:T,snapshot:q,duringRender:A,waiting:()=>g,ready:()=>!!x,setTheme(O){a.uFishNight.value=O?1:0},stats:()=>({count:o,culled:N,ready:!!x,worker:!!f,fixedHz:60,near:c[0].count,far:c[1].count,drawCalls:c.filter(O=>O.count>0).length*2,triangles:c.reduce((O,K)=>O+K.count*K.geometry.userData.triangles,0),stepMs:w,maxStepMs:S,steps:_,poseUploads:d,snapshotLag:x?Math.max(0,p-x.time):0,renderPass:"refraction-only"}),dispose(){M=!0,f?.terminate(),c.forEach(O=>O.geometry.dispose()),s.dispose(),i.dispose(),a.uBrocade.value.dispose(),r.removeFromParent()}}}function y0(t,n=!1){if(t?.attributes?.position?.count!==30||t.index?.count!==54)return t;const e=new ae,o=[];for(const[r,s]of Object.entries(t.attributes))e.setAttribute(r,s);for(let r=0;r<30;r+=5)n&&r!==5&&r!==20?o.push(...t.index.array.subarray(r/5*9,r/5*9+9)):o.push(r,r+1,r+4);return e.setIndex(o),e.boundingBox=t.boundingBox,e.boundingSphere=t.boundingSphere,e}function M6(t){const n=new ae,e=[];for(const[r,s]of Object.entries(t.attributes))n.setAttribute(r,s);let o=0;for(let r=0;r<21;r++){const s=r<6?5:3,i=o+Math.ceil(s/2)*3,a=o+s*3;e.push(o,o+2,i,o+2,i+2,i,i,i+2,a),o=a+1}if(o!==t.attributes.position.count)throw Error("Unexpected grass topology");return n.setIndex(e),n.computeBoundingSphere(),n.computeBoundingBox(),n}function b6(...t){const n=[],e=new Map,o=new Map;for(const r of t)r.traverse(s=>{if(!s.isInstancedMesh||!s.name.startsWith("草坪·"))return;const i=s.count,a=Array.from({length:i},(d,f)=>f);let c=2166136261;for(const d of s.name)c=Math.imul(c^d.charCodeAt(0),16777619);for(let d=i-1;d>0;d--){c=Math.imul(c,1664525)+1013904223>>>0;const f=c%(d+1);[a[d],a[f]]=[a[f],a[d]]}for(const d of[s.instanceMatrix,s.instanceColor])if(d){const f=d.array.slice(),m=d.itemSize;for(let g=0;g<i;g++)d.array.set(f.subarray(a[g]*m,a[g]*m+m),g*m);d.needsUpdate=!0}const u=s.boundingSphere.center.clone().applyMatrix4(s.matrixWorld),l=s.userData?.variant??c%7;n.push({variant:l,mesh:s,count:i,center:u,fraction:1,full:s.geometry,intermediate:y0(s.geometry,!0),chord:y0(s.geometry),simple:s.geometry})});return{mirrorEntries:n,update(r,s,i=0){const a=i/(2*Math.tan(r.fov*Math.PI/360)),c=a*s.reflection;let u=!1;for(const l of n){const d=r.position.distanceTo(l.center);l.fraction=i5(d,s,l.fraction);const f=Math.ceil(l.count*l.fraction);f!==l.mesh.count&&(l.mesh.count=f,u=!0);const m=a/Math.max(.1,d-l.mesh.boundingSphere.radius),g=l.mesh.geometry,v=l.mesh.boundingBox?.distanceToPoint(r.position)??d-l.mesh.boundingSphere.radius,p=g===e.get(l.variant),h=g===o.get(l.variant),x=s.nearBlades??4.6,b=l.mesh.userData?.meadowDetail&&i&&v<x*(x>6?.49:.3)+(p?.34:0),M=l.mesh.userData?.meadowDetail&&i&&v<x*1.48+(h?.77:0);if(M&&!e.has(l.variant)){const _=Mh(!0,l.variant);e.set(l.variant,_),o.set(l.variant,M6(_))}const y=b?e.get(l.variant):M?o.get(l.variant):i?.046*m<(g===l.chord?1.28:1.06)?l.chord:.029*m<(g!==l.full?1.35:1.11)?l.intermediate:l.full:l.full;g!==y&&(l.mesh.geometry=y,u=!0);const S=.046*c/Math.max(.1,d-l.mesh.boundingSphere.radius)<(l.simple===l.chord?2.55:2.1)?l.chord:l.full;l.simple!==S&&(l.simple=S,u=!0)}return u},fullDetail(r){const s=n.map(i=>[i.mesh.count,i.mesh.geometry]);try{for(const i of n)i.mesh.count=i.count,i.mesh.geometry=i.full;return r()}finally{n.forEach((i,a)=>{[i.mesh.count,i.mesh.geometry]=s[a]})}},dispose(){for(const r of e.values())r.dispose();e.clear();for(const r of o.values())r.dispose();o.clear()},stats(){return{ribbonPatches:n.filter(r=>r.mesh.geometry===o.get(r.variant)).length,detailedPatches:n.filter(r=>r.mesh.geometry===e.get(r.variant)).length,total:n.reduce((r,s)=>r+s.count,0),visibleInstances:n.reduce((r,s)=>r+s.mesh.count,0),patches:n.length}}}}const y6=Object.freeze({architecture:{position:[8.5,10.1,11],target:[0,5.25,0]},inside:{position:[2.3,3.35,8.1],target:[.32,2.74,.1]},blossom:{position:[-10.8,4.62,6.3],target:[-2.85,4.01,-1.05]},garden:{position:[12.7,8.77,35.8],target:[.52,3.34,16.5]},gallery:{position:[-7.72,2.09,9.25],target:[-17.35,1.43,1.32]},moonGate:{position:[11.721,3.7332,25.976],target:[4.7,1.68,16.3]},tea:{position:[.25,2.55,.44],target:[-.48,1.54,-.68]},fish:{position:[9.6,3.85,9.7],target:[6.55,-.31,5.42]}});function w6(t,n="sunset",e=16/9,o=!1){if(!Ll(t))return null;if(t==="pineCove")return{position:[-8.62,1.76,-6.91],target:[-13.53,1.19,-10.78]};if(t==="slate")return{position:[6.69,.76,21.55],target:[5.4,.08,17.31]};if(t==="lintel")return{position:[6.2,1.68,19.7],target:[4.57,1.43,16.59]};if(t==="moonPath")return{position:[6.24,.96,24.15],target:e<.9?[5.16,.64,18.8]:[3.79,.61,18.8]};if(t==="fern")return{position:[4.45,.72,25.21],target:[.91,.4,21.06]};if(t==="pineGrove")return{position:[-20.52,1.68,11.34],target:[-23.84,1.14,8.83]};if(t==="meadow")return{position:[5.64,.68,12.12],target:[2.5,.1,12.81]};if(t==="waterline")return{position:[9.15,1.46,10.91],target:[4.4,.71,3.3]};if(t==="clouds")return e<.9?{position:[29.8,4.2,20.2],target:[.83,1.85,0]}:{position:[17.3,3.68,15.9],target:[0,2.22,-1.7]};if(t==="koi")return Bh({x:6.04,y:-.74,z:6.3,yaw:-.9,size:.69},e);if(t==="bell")return o||e<.9?{position:[3.71,4.67,5.34],target:[2.22,4.3,4.14]}:{position:[3.39,4.58,5.08],target:[2.13,4.3,3.99]};if(t==="rockery"){if(n==="moonlight"){const c=Math.max(1,Math.min(1.68,.729/e)),u=4.85+6.66*c,l=2.43-1.06*c,d=1.506+.084*c;return{position:[u,l,d],target:[4.89,l-.42*c,1.35]}}const i=Math.max(1,Math.min(1.74,.68/e)),a=[4.9,1.37,1.13];return{target:a,position:a.map((c,u)=>c+[8.04,1.3,6.27][u]*i)}}if(t==="boat")return Fy(e,o);if(t==="overview")return e<.9?n==="moonlight"?{position:[18.3,9.6,25.5],target:[1.6,6.91,0]}:{position:[31.8,5.4,18.8],target:[.52,2.94,-.32]}:$d(n,!1);if(t==="starlight"&&e<.9)return{position:[19.1,10.02,26.31],target:[1.47,7.35,.15]};if(t==="starlight")return Qd(o);if(t==="fish"&&e<1.24){const i=[5.79,-.36,6.02],a=Math.max(.73,Math.min(1.65,.462/e));return{target:i,position:i.map((c,u)=>c+[4.92,8.5,10.29][u]*a)}}if(t==="tea"&&(o||e<1.14)){const i=[-.6,1.54,-.668],a=Math.min(2.42,Math.max(1.58,.935/e));return{target:i,position:i.map((c,u)=>c+[.73,1.01,1.12][u]*a)}}const{position:r,target:s}=y6[t];return{target:[...s],position:o?t==="fish"?[10.7,6.8,12]:r.map((i,a)=>s[a]+(i-s[a])*1.65):[...r]}}function S6(t,n){const e={koi:1.04,bell:1.065,tea:1.05,fish:2.2,boat:8.3}[t]??3;if(t==="koi")return{minDistance:e,maxDistance:24,minPolarAngle:.1,maxPolarAngle:1.26};const o=We+.38-n[1];return{minDistance:e,maxDistance:70,minPolarAngle:.22,maxPolarAngle:Math.min(Math.PI/2-.05,Math.acos(Math.max(0,Math.min(.96,o/e))))}}function _6(t,n,e,o,r){const s=o||n/e<.9;if(["pineCove","moonPath","fern","pineGrove","slate","lintel"].includes(t))return[n,e,0,0,n,e];if(t==="meadow")return[n,e,0,e*.027,n,e];if(t==="waterline")return[n,e,0,-e*.059,n,e];if(t==="clouds")return[n,e,0,-e*(s?.19:.264),n,e];if(t==="koi")return[n,e,0,e*.029,n,e];if(t==="rockery"){const i=Math.max(1,Math.min(1.68,.729*e/n)),a=r==="moonlight"?(1.42-(2.43-1.48*i))/(4.72*i):.01;return[n,e,0,-e*a,n,e]}if(t==="fish"||t==="boat"||t==="gallery")return null;if((t==="overview"||t==="starlight")&&r==="moonlight"&&n/e<.9){const i=Math.max(0,Math.min(1,(.46-n/e)*12));return[n,e,(t==="overview"?.009:.019)*n+i*n*.083,-e*(t==="overview"?.054:.043),n,e]}if(t==="overview"){const i=n/e;return r==="moonlight"?[n,e,-Math.min(.192,.242/i)*n,-.046*e,n,e]:i<.9?[n,e,0,-e*.105,n,e]:[n,e,-.049*n,-.123*e,n,e]}return s?[n,e,0,-e*.045,n,e]:[n,e,-n*.1,0,n,e]}const L6=`
varying vec2 coord;
void main(){ coord=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }
`,C6=`
uniform sampler2D sceneColor;
uniform vec2 texel;
varying vec2 coord;
vec3 lightAt(vec2 uv){
  vec3 radiance=texture2D(sceneColor,uv).rgb;
  float y=dot(radiance,vec3(.2126,.7152,.0722));
  return min(radiance,vec3(5.))*smoothstep(.59,2.4,y);
}
void main(){
  vec2 o=texel*1.13;
  vec3 v=lightAt(coord+o)+lightAt(coord-o)+lightAt(coord+vec2(o.x,-o.y))+lightAt(coord+vec2(-o.x,o.y));
  gl_FragColor=vec4(v*.25,1.);
}
`,T6=`
uniform sampler2D sceneColor;
uniform sampler2D sceneDepth;
uniform sampler2D highlights;
uniform vec2 texel;
uniform vec2 range;
uniform float focal;
uniform float night;
uniform float contact;
uniform sampler2D sunDepth;
uniform mat4 toWorld,invP,lightTransform;
uniform vec3 beam,eye;
uniform float focus,aperture;
#include <packing>
varying vec2 coord;
float depthAt(vec2 uv){
  float d=texture2D(sceneDepth,uv).r;
  return range.x*range.y/(range.y-d*(range.y-range.x));
}
float horizon(float dz,float dr,float reach){
  float lift=dz*inversesqrt(dz*dz+dr*dr);
  return lift*(1.-smoothstep(reach*.24,reach,abs(dz)));
}
// Pair opposite horizon angles. On a smooth sloping face the two terms
// cancel. Reject large depth breaks and fade under-resolved footprints.
float axisAO(vec2 axis,float z,float stride,float reach){
  vec2 uv=coord+axis*stride*texel;
  vec2 other=coord-axis*stride*texel;
  float u=z-depthAt(uv),v=z-depthAt(other);
  float dr=stride*z/focal;
  return max(0.,horizon(u,dr,reach)+horizon(v,dr,reach)-.065);
}
float enclosure(float z){
  float reach=clamp(.032+.0078*z,.035,.24);
  float s=clamp(reach*focal/z*.155,1.05,9.);
  float v=axisAO(vec2(1,0),z,s,reach)+axisAO(vec2(0,1),z,s,reach);
  v+=axisAO(vec2(.707,.707),z,s*1.31,reach)+axisAO(vec2(-.707,.707),z,s*1.31,reach);
  v+=.72*(axisAO(vec2(.9239,.3827),z,2.4*s,reach)+axisAO(vec2(-.3827,.9239),z,2.4*s,reach));
  float fade=(1.-smoothstep(35.,68.,z))*smoothstep(0.,.018,min(min(coord.x,coord.y),min(1.-coord.x,1.-coord.y)));
  return min(.52,v*.121)*fade;
}
vec3 halo(){
  vec2 d=texel*clamp(1./texel.y*.006,3.75,11.);
  vec3 v=texture2D(highlights,coord).rgb*4.;
  v+=(texture2D(highlights,coord+d).rgb+texture2D(highlights,coord-d).rgb);
  v+=(texture2D(highlights,coord+vec2(-d.x,d.y)).rgb+texture2D(highlights,coord+vec2(d.x,-d.y)).rgb);
  v+=2.*(texture2D(highlights,coord+vec2(0.,d.y)).rgb+texture2D(highlights,coord-vec2(0.,d.y)).rgb);
  v+=2.*(texture2D(highlights,coord+vec2(d.x,0.)).rgb+texture2D(highlights,coord-vec2(d.x,0.)).rgb);
  return v/16.;
}
// Sample the lens in reciprocal depth. Exclude objects in front of the
// focal slice from the defocus kernel behind them, including the roofline.
vec3 lens(vec3 c,float z){
  float coc=abs(focus-z)/max(z,.1);
  float radius=min(10.,coc*aperture);
  if(radius<.5)return c;
  vec3 sum=c;float weight=1.;
  vec2 p=vec2(.87,.49);
  for(int i=0;i<LENS_TAPS;i++){
    vec2 uv=coord+texel*p*radius*sqrt((float(i)+.5)/float(LENS_TAPS));
    float sampleZ=depthAt(uv);
    float w=(z>focus)?smoothstep(-.18,.15,(sampleZ-focus)/focus):1.;
    vec3 tap=texture2D(sceneColor,uv).rgb;
    w*=1.+.38*min(3.,max(tap.r,tap.b));
    sum+=tap*w;weight+=w;
    p=mat2(-.73737,.67549,-.67549,-.73737)*p;
  }
  return mix(c,sum/weight,smoothstep(.42,1.45,radius));
}
float visibility(vec3 uvz){
  if(any(lessThan(uvz,vec3(0.)))||any(greaterThan(uvz,vec3(1.))))return 1.;
  return step(uvz.z-.00025,unpackRGBAToDepth(texture2D(sunDepth,uvz.xy)));
}
vec3 airLight(vec3 c,vec3 ray,float distanceToSurface){
  float len=min(58.,distanceToSurface);
  if(len<.68)return c;
  float mu=clamp(dot(ray,beam),0.,1.);
  vec3 start=(lightTransform*vec4(eye,1.)).xyz;
  vec3 delta=(lightTransform*vec4(ray*len,0.)).xyz;
  float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005838))));
  float mist=0.,lit=0.;
  const int steps=AIR_TAPS;
  for(int i=0;i<steps;i++){
    float t=(float(i)+jitter)/float(steps);
    float h=eye.y+len*t*ray.y;
    float density=exp(-.38*abs(h-.28))+.14;
    float scatter=density*(.17+.83*smoothstep(7.,38.,len*t));
    mist+=scatter;
    lit+=scatter*visibility(start+t*delta);
  }
  float T=exp(-mist*len*.014/float(steps));
  float sunlight=lit/max(.0001,mist);
  vec3 air=mix(vec3(.046,.080,.122),vec3(.015,.05,.084),night);
  vec3 glow=mix(vec3(1.44,.58,.175),vec3(.085,.163,.245),night);
  float phase=.05+.14*pow(mu,6.)+.78*pow(mu,24.);
  return c*T+(1.-T)*(air+glow*phase*sunlight);
}
void main(){
  vec3 c=max(vec3(0.),texture2D(sceneColor,coord).rgb);
  float z=depthAt(coord);
  c=lens(c,z);
  if(contact>0. && z<68.) c*=1.-contact*enclosure(z);
  vec3 viewRay=(invP*vec4(coord*2.-1.,1.,1.)).xyz;
  vec3 ray=normalize(mat3(toWorld)*viewRay);
  c=airLight(c,ray,z*length(viewRay)/abs(viewRay.z));
  c+=halo()*mix(.092,.112,night);
  // Wide, low-energy lens scatter. The radius changes with the raster,
  // with occluded lights contributing no radiance to the gather pass.
  float lod=clamp(log2(.013/texel.y),1.,6.);
  vec3 diffuseGlow=textureLod(highlights,coord,lod).rgb*.66+textureLod(highlights,coord,lod+1.).rgb*.34;
  c+=diffuseGlow*mix(.12,.195,night)*vec3(1.09,.81,.6);
  vec2 q=coord*2.-1.;
  c*=1.-.235*smoothstep(.35,1.90,dot(q,q));
  float l=dot(c,vec3(.2126,.7152,.0722));
  vec3 grade=mix(vec3(.81,.99,1.10),vec3(1.065,.966,.85),smoothstep(.014,.20,l));
  c*=mix(grade,vec3(.93,1.06,1.11),night);
  c+=vec3(.0013,.0026,.0038);
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <dithering_fragment>
}
`;function w0(t,n,e){const o=new qs,r=new ae;r.setAttribute("position",new It([-1,-1,0,3,-1,0,-1,3,0],3));const s=new wn({vertexShader:L6,fragmentShader:t,uniforms:n,depthTest:!1,depthWrite:!1,toneMapped:e,dithering:e,blending:dr}),i=new me(r,s);return i.frustumCulled=!1,o.add(i),{scene:o,dispose(){r.dispose(),s.dispose()}}}function E6(t,n,e,o,r){const s=t.domElement,i=Jo;if(!t.extensions.has("EXT_color_buffer_float"))return{draw:M=>M(),setTheme(){},prepare:M=>M(),dispose(){},stats:()=>({hdr:!1})};const a=t.getContext(),c=a.getInternalformatParameter(a.RENDERBUFFER,a.RGBA16F,a.SAMPLES)??[],u=c.includes(4)?4:c.includes(2)?2:0;let l=Math.min(2,u);const d=new Ao(1,1,{type:i,samples:l,depthTexture:new Cs(1,1,Lr)}),f=new Ao(1,1,{type:i,depthBuffer:!1,generateMipmaps:!0,minFilter:Hn}),m={sceneColor:{value:d.texture},sceneDepth:{value:d.depthTexture},highlights:{value:f.texture},texel:{value:new Yt},range:{value:new Yt(n.near,n.far)},toWorld:{value:n.matrixWorld},invP:{value:n.projectionMatrixInverse},lightTransform:{value:o.shadow.matrix},sunDepth:{value:null},beam:{value:new pt},eye:{value:n.position},focus:{value:20},aperture:{value:1},night:{value:0},focal:{value:1},contact:{value:1}},g=w0(C6,{sceneColor:m.sceneColor,texel:m.texel},!1),v=w0(`#include <common>
#include <dithering_pars_fragment>
`+T6,m,!0),p=v.scene.children[0].material;p.defines={LENS_TAPS:e?8:14,AIR_TAPS:e?8:14};const h=new Zl(-1,1,1,-1,0,1);let x=!0;function b(){const M=s.width,y=s.height;d.width===M&&d.height===y||(d.setSize(M,y),f.setSize(Math.max(1,M>>2),Math.max(1,y>>2)),m.texel.value.set(1/M,1/y),m.focal.value=y/(2*Math.tan(n.fov*Math.PI/360)))}return{async prepare(M){const y=t.getRenderTarget();try{b(),t.setRenderTarget(d),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE&&(x=!1,t.setRenderTarget(y)),await M()}finally{t.setRenderTarget(y)}},setTheme(M){m.night.value=+(M==="moonlight")},setQuality(M){const y=M==="high"?u:Math.min(2,u);l!==y&&(d.dispose(),d.samples=l=y)},draw(M,y){if(!x)return M();b();const w=t.getRenderTarget();try{t.setRenderTarget(d),M(),m.beam.value.copy(o.position).normalize(),m.sunDepth.value=o.shadow.map?.texture??null;const S=n.position.distanceTo(r.target);m.focus.value=S;const _=y==="tea"||y==="bell";m.aperture.value=_?Math.min(3.1,s.height*.0021):0,t.setRenderTarget(f),t.render(g.scene,h),t.setRenderTarget(w),t.render(v.scene,h)}finally{t.getRenderTarget()!==w&&t.setRenderTarget(w)}},dispose(){d.dispose(),f.dispose(),g.dispose(),v.dispose()},stats:()=>({hdr:x,samples:l,aperture:m.aperture.value,width:d.width,height:d.height})}}const or=t=>document.querySelector(t),ba=or("#experience"),pn=matchMedia("(max-width: 760px)"),Oo=matchMedia("(prefers-reduced-motion: reduce)").matches;async function A6(t){const{toast:n}=t;let e=!1,o=null;const r=new qs;r.background=new Vt("#cbd9d2");const s=gs("sunset");r.fog=new du(s.fog,s.fogNear,s.fogFar);const i=new Vd({antialias:!1,alpha:!1,powerPreference:"high-performance"});let a="auto";try{const yt=localStorage.getItem("pavilion-quality-v15");(yt==="auto"||Object.hasOwn(Zs,yt))&&(a=yt)}catch{}const c=Mg(),u=s5(a==="auto"?pn.matches?"low":"balanced":a);let l=u.level,d=Zs[l],f=0,m=0,g=0;function v(){const yt=innerWidth,re=innerHeight,fe=kh(yt,re,devicePixelRatio,d)*c.scale;return yt===f&&re===m&&fe===g?!1:(i.setDrawingBufferSize(yt,re,fe),f=yt,m=re,g=fe,!0)}v(),i.shadowMap.enabled=!0,i.shadowMap.type=$i,i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0,i.toneMapping=lu,i.toneMappingExposure=1.04,i.outputColorSpace=Sn,i.info.autoReset=!1,or("#scene").appendChild(i.domElement),i.domElement.setAttribute("aria-label","长衣亭三维模型"),i.domElement.setAttribute("tabindex","0"),i.domElement.addEventListener("webglcontextlost",yt=>{yt.preventDefault(),e=!0,o?.stop(),t.showRenderError()}),i.domElement.addEventListener("webglcontextrestored",()=>location.reload());const p=new fr(39,innerWidth/innerHeight,.1,800),h=or("#tea-note"),x=new pt;function b(){if(y!=="tea"||w||!E){h.hidden=!0;return}x.set(mn.x,mn.y+.003,mn.z).project(p);const yt=(1+x.x)*innerWidth*.5,re=(1-x.y)*innerHeight*.5,fe=Math.min(innerWidth*.32,innerHeight*.29);if(re<78||re>innerHeight-72||yt<32||yt>innerWidth-32){h.hidden=!0;return}const _e=yt.toFixed(1)+"px";!h.hidden&&h.style.left===_e&&h.dataset.vp===innerWidth+"x"+innerHeight||(h.dataset.vp=innerWidth+"x"+innerHeight,h.style.left=_e,h.style.top=re.toFixed(1)+"px",h.style.width=fe+"px",h.style.height=Math.max(44,fe*.43)+"px",h.hidden=!1)}uf(p);const M=new X3(p,i.domElement);M.enableDamping=!0,M.dampingFactor=.055,M.minDistance=3,M.maxDistance=70,M.minPolarAngle=.22,M.maxPolarAngle=Math.PI/2-.05,M.enablePan=!1,M.rotateSpeed=.55,M.zoomSpeed=.7,M.autoRotateSpeed=.35;let y="overview",w=null,S="sunset",_=null,L=0,C=0,E=!0,P=!0,A=0;M.addEventListener("change",()=>{P=!0});let T=pn.matches,q=0,D=null,R=null;function z(yt,re=0){const fe=yt==="koi"&&R?.follow(_a[q]);if(fe){D=D===null?fe.yaw:$5(D,fe.yaw,re);const Ve=Bh({...fe,yaw:D},innerWidth/innerHeight);return{position:new pt(...Ve.position),target:new pt(...Ve.target)}}const _e=w6(yt,S,innerWidth/innerHeight,pn.matches);return{position:new pt(..._e.position),target:new pt(..._e.target)}}function N(){const yt=innerWidth,re=innerHeight,fe=_6(y,yt,re,pn.matches,S);p.aspect=yt/re,fe?p.setViewOffset(...fe):p.clearViewOffset(),p.updateProjectionMatrix()}function k(yt){M.autoRotate=yt;const re=or("#orbit-toggle");re.setAttribute("aria-pressed",String(yt)),re.dataset.tip=yt?"暂停环绕":"自动环绕",re.setAttribute("aria-label",re.dataset.tip),yt&&(E=!1,ba.dataset.free="true")}function O(){const yt=p.position.clone(),re=M.target.clone(),fe=M.enableDamping,_e=M.autoRotate;M.enableDamping=!1,M.autoRotate=!1,M.update(0),p.position.copy(yt),M.target.copy(re),p.lookAt(re),M.enableDamping=fe,M.autoRotate=_e}function K(yt,re=!0){if(!Ll(yt))return;P=!0,k(!1),O(),E=!0,ba.dataset.free="false",y=yt,t.setViewState(yt),D=null,yt==="koi"&&(or("#koi-name").textContent=g0(_a[q]));const fe=z(yt);Object.assign(M,S6(yt,fe.target.toArray())),N(),re&&!Oo?w={start:performance.now(),flight:Gu(p.position.toArray(),M.target.toArray(),fe.position.toArray(),fe.target.toArray())}:(w=null,p.position.copy(fe.position),M.target.copy(fe.target),p.lookAt(M.target))}const G=location.hash.slice(1);K(Ll(G)?G:"overview",!1);const B=new Rd;r.add(B);const Y=new Sl;Y.name="主光",Y.castShadow=!0,Y.shadow.mapSize.set(d.shadow,d.shadow),Object.assign(Y.shadow.camera,{left:-14,right:14,top:16,bottom:-12,near:1,far:55}),Y.shadow.normalBias=.008,Y.shadow.bias=-35e-6,Y.shadow.radius=1.8,uf(Y.shadow.camera),r.add(Y);const W=new Sl;W.name="补光",r.add(W),Lf(S,{sun:Y,fill:W,hemisphere:B,scene:r,renderer:i});const j=Ox(i,r,{mobile:pn.matches}),[J,$]=await Promise.all([Kh(()=>new kd().loadAsync("./textures/plaque-atlas.png"),()=>{}),Yy("./")]);J&&(J.flipY=!1,J.colorSpace=Sn,J.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()));const F=Du(),V=Xy({plaqueMap:J,surfaceImages:$,pondGrid:F});r.add(V.root,V.boatRoot,V.outerRoot);const ot=zg(V.root),U=z3(V);C3(V.root);const st=f3(V),mt=_3(i,V.root,j,pn.matches),ft=V.lightPositions.map(yt=>{const re=cx(yt,V.islandLight);return r.add(re),re}),at=Qg(r,V),xt=G3(V.lightPositions);r.add(xt.mesh);const it=N3(Y,V.boatRoot.children[0],V.lightPositions),St=E6(i,p,pn.matches,Y,M),Mt=await f5({renderer:i,mobile:pn.matches,reducedMotion:Oo,sun:Y}),Ft=d5({detail:!0,surfaces:V.pondSurfaces,refractionOnly:!0,grid:F}),X=V.terrain,I=J5(S);r.add(Mt.water,Ft,X,I.mesh);const Q=x6({mobile:pn.matches,onReady(){P=!0,Mt.invalidate()}});r.add(Q.root),R=Q,y==="koi"&&K("koi",!1),or("#koi-next").addEventListener("click",()=>{q=(q+1)%_a.length,K("koi",!1)}),or("#koi-return").addEventListener("click",()=>K("koi",!1)),Mt.setSubmergedObjects([Q.root]),Mt.setFishSurfaceSource(yt=>Q.renderPose(yt,{cull:!0})),V.root.traverse(yt=>{yt.isMesh&&yt.material.name==="浅滩·砂泥与砾石"&&yt.layers.set(Oe.pondFloor)});const lt=xg([V.root,V.outerRoot,X]),vt=_g(X,V.outerRoot),ct=wg([V.root,V.boatRoot,V.outerRoot,Ft,X]);Mt.setRefractionDetail(m3(ct.records)),gf(Mt.water),gf(Ft);const Ut=y3(V.root),At=W3(V.root),zt=b6(V.root,V.outerRoot),Dt=ey(V.root),Tt=h3(r,[I.mesh,V.root,V.boatRoot,V.outerRoot,X,Ft]),Ot=()=>{try{St.draw(()=>bg(i,r,p),E&&!w?y:null)}finally{Tt.restore()}},se=U3([...vt.mirrorEntries,...At.mirrorEntries,...Dt.mirrorEntries,...Ut.mirrorEntries],zt.mirrorEntries,I.twigs);Mt.setMirrorDetail(se);let Jt=-1/0,Nt=0,ce=0,tt=0,Et=0,Pt=0,kt=!1;const wt=new URLSearchParams(location.search).get("debug")==="1"?document.createElement("pre"):null;wt&&(wt.id="perf-debug",wt.setAttribute("aria-label","渲染诊断"),ba.appendChild(wt));function bt(yt){c.reset(),P=!0,l=yt,d=Zs[yt],v(),tt=0,_f(Y,d.shadow,i.capabilities.maxTextureSize),i.shadowMap.needsUpdate=!0,Jt=-1/0,St.setQuality?.(l),Mt.setQuality(d),yt==="high"&&_&&j.setTheme(S,!0),or("#quality-select").title=`当前画质：${d.label}；可手动选择`}or("#quality-select").value=a;function ee(yt){if(yt!=="auto"&&!Object.hasOwn(Zs,yt)||a===yt)return;c.reset(),a=yt;try{localStorage.setItem("pavilion-quality-v15",a)}catch{}const re=a==="auto"?pn.matches?"low":"balanced":a;u.reset(re),bt(re),n(`画质：${a==="auto"?"自动 · ":""}${d.label}`)}bt(l);const Z=Z5();Z.visible=!1,r.add(Z);const nt=[];for(let yt=0;yt<1150;yt++){const re=yt*2.399963,fe=.1+yt*83%997/997*1.45,_e=650;nt.push(Math.cos(re)*Math.cos(fe)*_e,Math.sin(fe)*_e,Math.sin(re)*Math.cos(fe)*_e)}const ht=new ae;ht.setAttribute("position",new It(nt,3));const Gt=new pu(ht,new Kd({color:"#e1eada",size:.75,sizeAttenuation:!0,transparent:!0,opacity:.65,fog:!1,depthWrite:!1}));Gt.visible=!1,r.add(Gt);function Lt(yt,re=!0,fe=!0){if(!Ip(yt))return;const _e=S!==yt;S=yt;const Ve=yt==="moonlight";if(t.setTheme(yt,re),_===yt)return;P=!0;const H=j.setTheme(yt,l==="high");I.setTheme(yt),_e&&fe&&E&&["overview","rockery"].includes(y)?K(y):_e&&y==="overview"&&N(),Z.visible=Gt.visible=Ve&&!H,Lf(yt,{sun:Y,fill:W,hemisphere:B,lamps:ft,silkLamp:V.silkLamp,lanternMaterial:V.lanternMaterial,scene:r,renderer:i,extraShadowPoints:ky(gs(yt).keyPosition)}),V.outerRoot.getObjectByName("疏影廊·纱灯").material.emissiveIntensity=Ve?3.45:1.72,st.setTheme(yt),mt.setTheme(yt),St.setTheme(yt),xt.setTheme(yt),i.shadowMap.needsUpdate=!0,Jt=-1/0,_f(Y,d.shadow,i.capabilities.maxTextureSize),Mt.setTheme(Ve),Q.setTheme(Ve),tt=0,Et=0,u.reset(l),_=yt}Lt(ba.dataset.theme,!1,!1);function oe(){k(!M.autoRotate)}M.addEventListener("start",()=>{w=null,E=!1,ba.dataset.free="true",k(!1)});function $t(yt){w=null,E=!1,ba.dataset.free="true",k(!1),O();const re=p.position.clone().sub(M.target);re.setLength(Xt.clamp(re.length()*yt,M.minDistance,M.maxDistance)),p.position.copy(M.target).add(re),M.update(0),p.position.y=Math.max(We+.22,p.position.y),p.lookAt(M.target)}i.domElement.addEventListener("keydown",yt=>{(yt.key==="+"||yt.key==="=")&&($t(.9),yt.preventDefault()),yt.key==="-"&&($t(1.1),yt.preventDefault()),yt.key.toLowerCase()==="r"&&(t.requestView("overview"),yt.preventDefault())});function le(yt,re){const fe=URL.createObjectURL(yt),_e=document.createElement("a");_e.href=fe,_e.download=re,_e.click(),setTimeout(()=>URL.revokeObjectURL(fe),15e3)}async function Se(){const{keepsakeCanvas:yt,keepsakeRatio:re}=await Ku(async()=>{const{keepsakeCanvas:rt,keepsakeRatio:dt}=await import("./keepsake-Be_dvroS.js");return{keepsakeCanvas:rt,keepsakeRatio:dt}},[],import.meta.url);if(e)throw new Error("Renderer is unavailable");ue();const fe=S,_e=re(f,m,g);let Ve;try{_e>g&&(i.setDrawingBufferSize(f,m,_e),Mt.resize(f,m,pn.matches,_e)),Mt.invalidate(),i.shadowMap.needsUpdate=!0,i.info.reset(),Ot(),Ve=yt(i.domElement,t.verse(),fe==="moonlight",E&&!w?y:"",E&&!w&&y==="koi"?g0(_a[q]):"")}finally{_e>g&&(i.setDrawingBufferSize(f,m,g),Mt.resize(f,m,pn.matches,g)),P=!0,tt=0,we.getDelta()}const H=await new Promise(rt=>Ve.toBlob(rt,"image/png"));if(!H)throw new Error("PNG encoding failed");le(H,`长衣亭-予张依婷-${fe==="sunset"?"夕照":"月夜"}.png`),n("此景与诗，已一同留存")}async function ge(yt){n(yt==="compatible"?"正在导出兼容场景，文件较大，请稍候":"正在收好此刻的亭与庭园");const{captureScene:re,exportScene:fe}=await Ku(async()=>{const{captureScene:ut,exportScene:et}=await import("./export-scene-B12SDA6Y.js");return{captureScene:ut,exportScene:et}},__vite__mapDeps([0,1,2]),import.meta.url);if(e)throw new Error("Renderer is unavailable");const _e=S,Ve=Z.clone(),H=Gt.clone();Ve.visible=H.visible=_e==="moonlight";const rt=vt.fullDetail(()=>zt.fullDetail(()=>re(V.root,{time:Oo?0:L,waterTime:Mt.stats().time,theme:_e,camera:p,fishState:Q.snapshot(),objects:[X,I.mesh,Ft,Y,W,...ft,Ve,H],modelObjects:[V.boatRoot,V.outerRoot],normalMap:Mt.water.material.uniforms.normalMap0.value,exposure:i.toneMappingExposure}))),dt=await fe(rt,{profile:yt,yieldControl:()=>new Promise(ut=>setTimeout(ut,0))});le(new Blob([dt],{type:"model/gltf-binary"}),`长衣亭-${_e==="sunset"?"夕照":"月夜"}-${yt==="compatible"?"兼容场景":"轻量场景"}.glb`),n("此刻场景已保存；水面为静态近似")}addEventListener("resize",()=>{kt=!0});function ue(){if(!kt)return;P=!0,kt=!1,T!==pn.matches&&(c.reset(),a==="auto"&&bt(pn.matches?"low":"balanced")),v(),N(),Mt.resize(innerWidth,innerHeight,pn.matches,g);const yt=T!==pn.matches;T=pn.matches,E&&(["boat","tea","overview","fish","rockery","garden","gallery","bell","koi","clouds","waterline","meadow","pineCove","moonPath","fern","pineGrove"].includes(y)||yt)&&K(y,!!w),tt=0,Et=0,u.reset(l)}r.updateMatrixWorld(!0);const Zt=performance.now();typeof i.compileAsync=="function"&&(await St.prepare(()=>i.compileAsync(r,p)),await Mt.prepare(i,r));const ie=performance.now()-Zt,we=new Dd;i.shadowMap.needsUpdate=!0;function xe(){if(e||document.hidden)return;ue();const yt=we.getDelta(),re=Math.min(yt,.05),fe=performance.now();if(Oo&&C>=3&&!P&&!w&&!M.autoRotate&&(M.update(re),!P)){(!Q.ready()||Q.waiting())&&Q.update(0,p,{deferRender:!0}),tt=0,A++;return}if(tt&&C>10&&(ce=fe-tt,Et=Et?Et*.92+ce*.08:ce,a==="auto")){const et=u.sample(ce);et&&(!pn.matches||c.scale===1)?bt(et):et&&u.reset(l)}if(a==="auto"&&pn.matches&&l==="low"&&C>14&&c.sample(ce,M.autoRotate||!!w||P)&&(v(),Mt.resize(innerWidth,innerHeight,!0,g)),tt=fe,L+=re,Q.update(Oo?0:re,p,{deferRender:!0}),y==="koi"&&E){const et=z("koi",re);if(w){const Ct=w.flight;w.flight=Gu(Ct.from,Ct.fromTarget,et.position.toArray(),et.target.toArray())}else M.target.copy(et.target),p.position.copy(et.position),p.lookAt(M.target)}if(w){const et=Math.min((fe-w.start)/1800,1),Ct=Op(w.flight,et,We+.22);p.position.fromArray(Ct.position),M.target.fromArray(Ct.target),p.lookAt(M.target),et===1&&(w=null)}else M.update(re);p.position.y=Math.max(We+.22,p.position.y),p.lookAt(M.target),p.updateMatrixWorld(),b(),P=!1,Oo||(V.update(L),xt.sync(),ft.forEach((et,Ct)=>et.position.copy(V.lightPositions[Ct]))),Mt.inspectKoi(y==="fish"||y==="koi"),at.update(Oo?0:L,S==="moonlight",p,i.domElement.height),j.update(Oo?0:L),Mt.update(L);const _e=vt.update(p,l),Ve=zt.update(p,d,i.domElement.height),H=I.update(p,i.domElement.height,Oo?0:L),rt=Dt.update(p,i.domElement.height,l==="high"),dt=Ut.update(p,i.domElement.height,l==="high"),ut=At.update(p,i.domElement.height,l==="high");if((_e||Ve||H||rt||dt||ut)&&Mt.invalidate(),(ut||rt||dt)&&(i.shadowMap.needsUpdate=!0),!Oo&&L-Jt>=1/d.shadowHz&&(L-Jt>=.85||it.visible())&&(i.shadowMap.needsUpdate=!0),i.shadowMap.needsUpdate&&(it.snapshot(),Jt=L,Nt++),i.info.reset(),Q.duringRender(Ot),C++,wt&&fe-Pt>500){Pt=fe;const et=Mt.stats(),Ct=zt.stats();wt.textContent=`${d.label} · ${Et?(1e3/Et).toFixed(1):"–"} fps / ${Et.toFixed(1)} ms
整帧 ${i.info.render.calls} calls · ${i.info.render.triangles.toLocaleString()} tris
DPR ${i.getPixelRatio().toFixed(2)} · 阴影 ${Y.shadow.mapSize.x}×${Y.shadow.mapSize.y}
倒影 ${et.reflectionSize.join("×")} · 折射 ${et.refractionSize.join("×")}
累计反射 ${et.reflectionPasses} / 折射 ${et.refractionPasses} / 阴影调度 ${Nt}
草丛 ${Ct.visibleInstances.toLocaleString()} / ${Ct.total.toLocaleString()} · 水面阴影 ${et.directShadow?"ON":"OFF"}
鱼群 GPU 姿态更新 ${Q.stats().poseUploads} · 尾流 ${et.fishWake.sources} 源 / ${et.fishWake.ms.toFixed(2)} ms
水底 ${Ft.userData.pondBed.stones} 块石体 · 仅折射通道`}C===1&&t.markReady()}window.__pavilion={stats:()=>({frames:C,theme:S,view:y,transitioning:!!w,camera:p.position.toArray(),triangles:i.info.render.triangles,calls:i.info.render.calls,renderScope:"complete-frame-including-water-and-shadows",geometries:i.info.memory.geometries,geometryMetrics:V.root.userData.geometryMetrics,waterPhase:Mt.stats().time,water:Mt.stats(),detailCounts:V.root.userData.detailCounts,pondBed:Ft.userData.pondBed,modelBounds:new Xo().setFromObject(V.root).getSize(new pt).toArray()}),model:V.root,finishStats:St.stats,boat:V.boatRoot,boatStats:()=>V.boatStats,fishStats:()=>({...Q.stats(),following:y==="koi"&&E?_a[q]:null}),performanceStats:()=>({...ct.stats(),twigTrianglesSaved:Ut.saved(),idleSkips:A,shaderWarmupMs:ie,sceneMatrixUpdatesPerFrame:1,qualityMode:a,quality:l,contactLight:U,refinedMaterials:ot,frameMs:ce,smoothedFrameMs:u.frameMs,pixelRatio:i.getPixelRatio(),shadowSize:[Y.shadow.mapSize.x,Y.shadow.mapSize.y],shadowPasses:Nt,waterPassesPerFrame:Mt.stats().lastPasses,water:Mt.stats(),grass:zt.stats(),garden:vt.stats(),lightPrograms:lt,mobileScale:c.scale,plants:Dt.stats(),roofs:At.stats(),forest:I.stats(),culling:Tt.stats(),interior:mt.stats(),atmosphere:j.stats()}),version:"56"},t.connectScene({setTheme:Lt,setView:K,toggleOrbit:oe,zoom:$t,setQuality:ee,saveImage:Se,saveModel:ge}),o=c5(yt=>requestAnimationFrame(yt),yt=>cancelAnimationFrame(yt),xe);function Ke(){e||document.hidden||(we.getDelta(),tt=0,Et=0,u.reset(l),P=!0,Mt.invalidate(),i.shadowMap.needsUpdate=!0,o.start())}document.addEventListener("visibilitychange",()=>{document.hidden?o.stop():Ke()}),addEventListener("pagehide",yt=>{e=!0,o.stop(),yt.persisted||(vt.dispose(),zt.dispose(),at.dispose(),Q.dispose(),Mt.dispose(),I.dispose(),Tt.dispose(),mt.dispose(),j.dispose(),St.dispose(),i.dispose())}),addEventListener("pageshow",yt=>{yt.persisted&&(e=!1,Ke())}),Ke()}const N6=Object.freeze(Object.defineProperty({__proto__:null,start:A6},Symbol.toStringTag,{value:"Module"}));export{Xr as F,ha as S,O6 as a,g6 as b,Wh as c,I6 as d,a6 as e,i6 as f,R6 as g,P6 as h,D6 as i,M6 as j,_a as k,gs as l,Rc as m,Mh as n,Yf as o,z6 as p,N6 as q};
