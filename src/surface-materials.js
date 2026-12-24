import * as THREE from 'three';
import { sedimentTexel } from './pond-bed.js';

const TAU = Math.PI * 2;
const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
const mix = THREE.MathUtils.lerp;

// Periodic value noise: colour, physical height and roughness have distinct fields.
// This generator never consumes the garden's placement seed.
function hash(x, y, seed) {
  let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ seed;
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}
function noise(u, v, nx, ny, seed) {
  const x = u * nx, y = v * ny, ix = Math.floor(x), iy = Math.floor(y);
  const sx = x - ix, sy = y - iy, fx = sx * sx * (3 - 2 * sx), fy = sy * sy * (3 - 2 * sy);
  // Wrap each lattice coordinate once rather than once per hash. Most
  // samples are already inside the periodic texture domain.
  const a = ix >= 0 && ix < nx ? ix : (ix % nx + nx) % nx;
  const b = iy >= 0 && iy < ny ? iy : (iy % ny + ny) % ny;
  const c = a + 1 === nx ? 0 : a + 1, d = b + 1 === ny ? 0 : b + 1;
  return mix(mix(hash(a,b,seed),hash(c,b,seed),fx),mix(hash(a,d,seed),hash(c,d,seed),fx),fy);
}

function barkCells(u, v) {
  const nx = 14, ny = 11, x = u * nx, y = v * ny, ix = Math.floor(x), iy = Math.floor(y);
  let nearest = Infinity, second = Infinity, tone = .5;
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    const cx = ix + dx, cy = iy + dy, px = (cx % nx + nx) % nx, py = (cy % ny + ny) % ny;
    const a = hash(px, py, 8162), b = hash(px, py, 6321);
    const distance = Math.hypot(cx + .1 + a * .8 - x, cy + .1 + b * .8 - y);
    if (distance < nearest) { second = nearest; nearest = distance; tone = a; }
    else if (distance < second) second = distance;
  }
  return { gap: second - nearest, tone };
}

const FIELD_SEEDS = Object.freeze({ patina: 879, wood: 0, bark: 117, stone: 529, tile: 911, plaster: 380, endgrain: 771, linen: 0, paper: 0, gateBrick: 1207, gateLime: 1561, sediment: 2671 });
function smoothEndRadius(x,a,b){const t=clamp((x-a)/(b-a));return t*t*(3-2*t);}
function field(kind, u, v) {
  const seed = FIELD_SEEDS[kind];
  const broad = noise(u, v, 5, 5, 71 + seed), fine = noise(u, v, 96, 96, 109 + seed);
  if (kind === 'gateBrick') {
    const clay = noise(u, v, 38, 51, 717), sand = noise(u, v, 229, 237, 1003);
    const pores = Math.pow(1 - noise(u, v, 89, 101, 621), 7);
    const firing = noise(u, v, 9, 7, 914), drag = noise(u, v, 87, 13, 361);
    const salt = clamp((noise(u, v, 61, 59, 527) - .75) * 4);
    const color = .73 + broad * .07 + firing * .10 + clay * .065 - pores * .37 + salt * .15;
    return { color: [color * .975, color, color * 1.014], height: .5 + clay * .07 + sand * .045 + drag * .02 - pores * .40, roughness: .76 + clay * .15 + pores * .16 + salt * .08 };
  }
  if (kind === 'gateLime') {
    const trowel = noise(u, v, 13, 8, 511), sand = noise(u, v, 241, 239, 149);
    const pores = Math.pow(1 - noise(u, v, 121, 119, 131), 7);
    const color = .91 + broad * .025 + trowel * .035 + sand * .018 - pores * .17;
    return { color: [color, color * .997, color * .982], height: .5 + trowel * .025 + sand * .052 - pores * .24, roughness: .84 + trowel * .11 + pores * .05 };
  }
  if (kind === 'sediment') return sedimentTexel(u,v);
  if (kind === 'wood') {
    const du = Math.sin((u - .34) * Math.PI), dv = Math.sin((v - .58) * Math.PI);
    const knot = Math.exp(-(du * du * 54 + dv * dv * 21));
    const warp = noise(u, v, 8, 3, 512) * 4 + knot * 8;
    const grain = Math.pow(.5 + .5 * Math.sin(u * TAU * 41 + warp), 12);
    const pores = Math.pow(noise(u, v, 151, 16, 219), 4);
    const weather = noise(u, v, 14, 3, 92), fibres = noise(u, v, 230, 29, 201);
    const check = Math.pow(noise(u, v, 76, 4, 721), 18);
    const color = .72 + weather * .17 + broad * .055 - grain * .12 - pores * .20 - knot * .14 - check * .34;
    return { color: [color * 1.028, color, color * .955], height: .51 - grain * .10 - pores * .22 - check * .65 + fibres * .022, roughness: .61 + weather * .22 + pores * .16 + check * .18 };
  }
  if (kind === 'bark') {
    const cells = barkCells(u + noise(u, v, 19, 23, 413) * .035, v + noise(u, v, 27, 13, 829) * .027);
    const furrow = Math.exp(-cells.gap * 34) * (.48 + noise(u, v, 32, 41, 339) * .52);
    const plates = noise(u, v, 22, 43, 631), fissure = Math.pow(1 - plates, 6);
    const lenticel = Math.pow(noise(u, v, 18, 155, 172), 13);
    const lichen = clamp((noise(u, v, 27, 32, 901) - .69) * 5) * clamp((broad - .43) * 3);
    const color = .60 + plates * .13 + broad * .09 + cells.tone * .12 - furrow * .23 - fissure * .22 + lenticel * .32;
    return { color: [color * .98 + lichen * .09, color + lichen * .13, color * .947 + lichen * .10], height: .48 + plates * .10 + fine * .045 - furrow * .35 - fissure * .25 + lenticel * .12, roughness: .80 + plates * .16 + furrow * .1 };
  }
  if (kind === 'stone') {
    // Bedded grey limestone. Warp the bedding coordinate before evaluating
    // both calcite infill and hairline clefts. Isolated pores, not uniform grit.
    const grain=noise(u,v,241,239,552),deposit=noise(u,v,29,35,308);
    const shear=.093*(broad-.5)+.035*(deposit-.5)+.009*(fine-.5);
    const stratum=noise(u+shear,v+shear,6,24,1171);
    const trace=noise(u+shear,v+shear,7,9,681);
    const vein=Math.exp(-Math.abs(trace-.54)*69)*(.24+.76*stratum);
    const fissure=Math.exp(-Math.abs(trace-.495)*108)*clamp((.53-stratum)*3.4);
    const pit=Math.pow(1-fine,11)*(.18+.82*deposit);
    const quartz=clamp((grain-.84)*7);
    const color=.635+.122*broad+.105*stratum+.086*deposit+
      .073*grain+.137*vein-.176*fissure-.22*pit+.027*quartz;
    const oxidation=Math.max(0,broad-.61)*.11;
    return {
      color:[color+oxidation,color+.003*quartz,color*.985-oxidation],
      height:.46+.052*deposit+.043*fine+.032*grain-.22*pit+.013*vein-.105*fissure,
      roughness:.675+.13*deposit+.092*stratum+.14*pit-.051*vein-.028*quartz
    };
  }
  if(kind==='patina'){
    const rub=noise(u,v,9,51,119);
    const ox=clamp((.63-broad)*1.8)*(.26+.74*noise(u,v,21,19,18));
    const scuff=noise(u,v,97,22,812);
    const gold=.92+.045*rub+.045*scuff-.23*ox;
    return {color:[gold-.12*ox,gold+.055*ox,gold+.17*ox],height:.5,
      roughness:.60+.125*scuff+.25*ox+.055*(1-rub)};
  }
  if (kind === 'tile') {
    const ceramicGrain = noise(u, v, 167, 155, 723);
    const kiln = noise(u, v, 9, 8, 816), pit = Math.pow(1 - ceramicGrain, 7);
    const soot = noise(u, v, 3, 7, 816), mineral = noise(u, v, 196, 212, 627);
    const rolled = Math.sin((v * 38 + Math.sin(u * TAU) * .16) * TAU);
    const bloom = clamp((noise(u, v, 24, 19, 71) - .66) * 3) * kiln;
    const color = .64 + broad * .12 + kiln * .18 - soot * .10 - pit * .29 + bloom * .17;
    return { color: [color * .968 + kiln * .015, color, color * 1.013 - kiln * .026], height: .49 + ceramicGrain * .065 + mineral * .025 - pit * .30 + rolled * .016, roughness: .64 + kiln * .20 + pit * .22 + bloom * .12 };
  }
  if (kind === 'plaster') {
    const trowel = noise(u, v, 11, 6, 105), sand = noise(u, v, 206, 198, 402);
    const pores = Math.pow(1 - fine, 6), color = .83 + broad * .06 + trowel * .055 + sand * .025 - pores * .15;
    return { color: [color, color * .997, color * .975], height: .5 + trowel * .025 + sand * .045 - pores * .16, roughness: .82 + trowel * .14 };
  }
  if (kind === 'endgrain') {
    // The cut exposes growth rings, vessel pores and radial seasoning checks.
    // Annual increment is irregular; the same field drives diffuse, relief
    // and roughness. No painted illumination or fake glossy streaks.
    const x=u-.47,y=v-.54,angle=Math.atan2(y,x),r=Math.hypot(x,y);
    const warped=r*(1+.035*Math.sin(3*angle+.4)+.021*Math.cos(5*angle-1.1))+.010*Math.sin(17*r+2*angle)*Math.min(1,r*8);
    const phase=warped*170+1.25*Math.sin(warped*22)+.53*Math.sin(warped*47);
    const late=Math.pow(.5+.5*Math.sin(phase),5),transition=Math.pow(.5+.5*Math.sin(phase-.7),2);
    const pores=Math.pow(1-noise(u,v,137,151,771),8)*(.45+.55*transition);
    const rays=Math.pow(.5+.5*Math.cos(angle*37+Math.sin(r*15)),16)*smoothEndRadius(r,.04,.24);
    const checks=Math.pow(.5+.5*Math.cos(angle*7+.23*Math.sin(r*12)+.3),100)*smoothEndRadius(r,.16,.51)*(.5+.5*noise(u,v,12,12,726));
    const color=.79+broad*.075-late*.14-transition*.025-pores*.24+fine*.022+rays*.025-checks*.31;
    return {color:[color*1.025,color,color*.945],height:.51-late*.085-pores*.22-checks*.29+rays*.016+fine*.019,roughness:.69+late*.09+pores*.12+checks*.13};
  }
  if (kind === 'linen') {
    const warp = Math.sin(u * TAU * 32), weft = Math.sin(v * TAU * 32);
    const weave = warp * weft;
    const color = .965 + weave * .022 + fine * .009;
    return { color: [color, color, color * .994], height: .5 + weave * .055, roughness: 1 };
  }
  if (kind === 'paper') {
    const fibre = noise(u, v, 56, 9, 112), cross = noise(u, v, 13, 68, 731);
    // Rib shadows align with the eight existing physical ribs on the sphere UVs.
    const rib = Math.pow(.5 + .5 * Math.cos(u * TAU * 8), 28);
    const rim = Math.pow(Math.abs(Math.cos(v * Math.PI)), 6);
    const hoops=Math.pow(.5+.5*Math.cos(22*TAU*v+.21*Math.sin(8*u*TAU)),4);
    const stain=noise(u,v,37,48,270);
    const color=.802+fibre*.12+cross*.055+stain*.063-rib*.154-rim*.18-hoops*.124;
    return { color: [color, color * .993, color * .97], height: .5, roughness: 1 };
  }
  throw new Error(`Unknown surface: ${kind}`);
}

function textureFromPixels(name, size, pixels, color = false) {
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = size;
  const context = canvas.getContext('2d'), image = context.createImageData(size, size);
  image.data.set(pixels); context.putImageData(image, 0, 0);
  const texture = new THREE.CanvasTexture(canvas); texture.name = name;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = color ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function imageField(source, size) {
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d'); ctx.drawImage(source, 0, 0, size, size);
  const pixels = ctx.getImageData(0, 0, size, size).data;
  // Blend only a narrow border so repeated photographic grain cannot leave a
  // hard seam. Original source assets stay intact and export receives this map.
  const border = Math.max(8, Math.round(size * .025));
  for (let axis = 0; axis < 2; axis++) for (let edge = 0; edge < border; edge++) {
    const t = edge / border, weight = .5 * (1 - t * t * (3 - 2 * t));
    for (let k = 0; k < size; k++) {
      const a = (axis ? edge * size + k : k * size + edge) * 4;
      const b = (axis ? (size - 1 - edge) * size + k : k * size + size - 1 - edge) * 4;
      for (let c = 0; c < 3; c++) {
        const av = pixels[a + c], bv = pixels[b + c];
        pixels[a + c] = mix(av, bv, weight); pixels[b + c] = mix(bv, av, weight);
      }
    }
  }
  const means = [0, 0, 0], luminance = new Float32Array(size * size);
  for (let i = 0; i < luminance.length; i++) {
    for (let c = 0; c < 3; c++) means[c] += pixels[i * 4 + c];
    luminance[i] = (pixels[i * 4] * .2126 + pixels[i * 4 + 1] * .7152 + pixels[i * 4 + 2] * .0722) / 255;
  }
  for (let c = 0; c < 3; c++) means[c] = Math.max(1, means[c] / luminance.length);
  // Remove broad colour variation from the relief signal. A kiln cloud must
  // not become a lump. This is microrelief, not photogrammetric displacement.
  const horizontal = new Float32Array(luminance.length), low = new Float32Array(luminance.length), radius = 5, taps = 11;
  for (let y = 0; y < size; y++) {
    let sum = 0;
    for (let k = -radius; k <= radius; k++) sum += luminance[y * size + (k + size) % size];
    for (let x = 0; x < size; x++) {
      horizontal[y * size + x] = sum / taps;
      sum += luminance[y * size + (x + radius + 1) % size] - luminance[y * size + (x - radius + size) % size];
    }
  }
  for (let x = 0; x < size; x++) {
    let sum = 0;
    for (let k = -radius; k <= radius; k++) sum += horizontal[((k + size) % size) * size + x];
    for (let y = 0; y < size; y++) {
      low[y * size + x] = sum / taps;
      sum += horizontal[((y + radius + 1) % size) * size + x] - horizontal[((y - radius + size) % size) * size + x];
    }
  }
  return { pixels, means, luminance, low };
}

export function createSurface(kind, sourceImage) {
  const size = kind === 'patina' || kind === 'linen' || kind === 'paper' ? 128 : kind === 'plaster' || kind === 'endgrain' || kind === 'gateBrick' || kind === 'sediment' ? 256 : kind === 'gateLime' ? 384 : 512;
  const colors = new Uint8ClampedArray(size * size * 4), heights = new Float32Array(size * size);
  const roughness = new Uint8ClampedArray(size * size * 4);
  const source = sourceImage ? imageField(sourceImage, size) : null;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = y * size + x, data = field(kind, x / size, y / size);
    if (source) {
      // Keep the model's selected wood/clay/bark palette; image grain contributes
      // natural within-material colour variation without multiplying two tints.
      const grainWeight=kind==='stone'?.52:kind==='tile'?.53:kind==='wood'?.66:1;
      data.color = data.color.map((value,c) => value*(1-grainWeight)+source.pixels[i*4+c]/source.means[c]*.77*grainWeight);
      const relief = source.luminance[i] - source.low[i];
      const depth = kind === 'bark' ? .72 : kind === 'wood' ? .225 : kind === 'stone' ? .23 : .32;
      // Retain the physical microstructure of timber pores and fired clay.
      // The source is 512²; do not upscale or claim extra scanned resolution.
      data.height = .5 + relief * depth + (data.height - .5) * (kind === 'bark' ? .145 : .426);
      data.roughness = kind === 'bark'
        ? clamp(data.roughness * .48 + (.77 - relief * .22) * .52, .60, .98)
        : clamp(data.roughness * .77 + (.70 - relief * .47) * .23, .51, .98);
    }
    for (let c = 0; c < 3; c++) colors[i * 4 + c] = clamp(data.color[c]) * 255;
    colors[i * 4 + 3] = 255; heights[i] = data.height;
    // glTF roughness uses G; unused R/B stay white for lossless channel packing.
    roughness.set([255, Math.round(clamp(data.roughness) * 255), 255, 255], i * 4);
  }
  // The source tiles duplicate their endpoints. Match that convention
  // after blending the periodic field so a UV wrap has no colour jump.
  if(source){
    for(let row=0;row<size;row++){
      const start=row*size*4;
      colors.copyWithin(start+(size-1)*4,start,start+4);
    }
    colors.copyWithin((size-1)*size*4,0,size*4);
  }
  const map = textureFromPixels(`${kind}-albedo`, size, colors, true);
  if (source) map.userData.source = `authored-${kind}-v6`;
  if (kind === 'paper') return { map };
  if(kind==='patina'){
    const roughnessMap=textureFromPixels('patina-roughness',size,roughness);
    roughnessMap.userData.gltfMetallicRoughness=true;
    return {map,roughnessMap};
  }
  const normals = new Uint8ClampedArray(size * size * 4);
  const sample = (x, y) => heights[((y + size) % size) * size + (x + size) % size];
  const strength = kind === 'bark' ? 4.5 : kind === 'linen' ? .8 : kind === 'plaster' ? 2 : 3.2;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const nx = clamp((sample(x - 1, y) - sample(x + 1, y)) * strength, -.65, .65);
    const ny = clamp((sample(x, y + 1) - sample(x, y - 1)) * strength, -.65, .65);
    const length = Math.hypot(nx, ny, 1);
    normals.set([Math.round((nx / length * .5 + .5) * 255), Math.round((ny / length * .5 + .5) * 255), Math.round((.5 / length + .5) * 255), 255], (y * size + x) * 4);
  }
  const normalMap = textureFromPixels(`${kind}-normal`, size, normals);
  if (kind === 'linen') return { map, normalMap };
  const roughnessMap = textureFromPixels(`${kind}-roughness`, size, roughness);
  roughnessMap.userData.gltfMetallicRoughness = true;
  return { map, normalMap, roughnessMap };
}

function raster(source, width, height) {
  const canvas=document.createElement('canvas');
  canvas.width=width;canvas.height=height;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});
  ctx.imageSmoothingQuality='high';
  ctx.drawImage(source,0,0,width,height);
  return ctx;
}

function surfaceChannel(name,context,color=false){
  const texture=new THREE.CanvasTexture(context.canvas);
  texture.name=name;
  texture.colorSpace=color?THREE.SRGBColorSpace:THREE.NoColorSpace;
  texture.wrapS=texture.wrapT=THREE.RepeatWrapping;
  texture.anisotropy=8;
  return texture;
}

// Decode two offline sheets into standard glTF material slots. Re-normalise
// the signed slopes after resampling, not the sRGB base colour.
export function capturedFinish(name,source,detail) {
  const wood=name==='wood',size=name==='crag'?512:448;
  const w=wood?384:size,h=wood?512:size;
  const color=raster(source,source.width,source.height);
  // Close only the last few texels, keeping the original scan at the centre.
  const edge=color.getImageData(0,0,source.width,source.height);
  const ew=edge.width,eh=edge.height;
  for(let pass=0;pass<2;pass++)for(let j=0;j<4;j++){
    const alpha=(1-j/4)**2*.5;
    for(let t=0;t<(pass?ew:eh);t++){
      const left=(pass?j*ew+t:t*ew+j)*4;
      const right=(pass?(eh-1-j)*ew+t:t*ew+ew-1-j)*4;
      for(let c=0;c<3;c++){
        const a=edge.data[left+c],b=edge.data[right+c];
        edge.data[left+c]=mix(a,b,alpha);edge.data[right+c]=mix(b,a,alpha);
      }
    }
  }
  color.putImageData(edge,0,0);
  const map=surfaceChannel(name+'-albedo',color,true);
  const normals=raster(detail,w,h),pixels=normals.getImageData(0,0,w,h),data=pixels.data;
  const divisor=wood?690:155;
  for(let i=0;i<data.length;i+=4){
    const x=(data[i]-127.5)/divisor,y=(data[i+1]-127.5)/divisor;
    const k=127.5/Math.sqrt(x*x+y*y+1);
    data[i]=127.5+x*k;data[i+1]=127.5+y*k;data[i+2]=127.5+k;
  }
  normals.putImageData(pixels,0,0);
  const rough=raster(detail,256,256),spec=rough.getImageData(0,0,256,256);
  for(let i=0;i<spec.data.length;i+=4){
    const g=clamp(.58+spec.data[i+2]/590,.59,.99);
    spec.data[i]=255;spec.data[i+1]=255*g;spec.data[i+2]=255;
  }
  rough.putImageData(spec,0,0);
  const normalMap=surfaceChannel(name+'-normal',normals);
  const roughnessMap=surfaceChannel(name+'-roughness',rough);
  roughnessMap.userData.gltfMetallicRoughness=true;
  for(const tex of [map,normalMap,roughnessMap])tex.userData.source='polyhaven-'+name+'-52';
  return {map,normalMap,roughnessMap};
}

export function createArchitecturalSurfaces(surfaceImages = {}) {
  const surfaces = Object.fromEntries(['wood', 'bark', 'stone', 'tile', 'plaster', 'endgrain', 'linen', 'paper', 'patina'].map(kind => {
    const data=surfaceImages[kind+'Detail'],base=surfaceImages[kind];
    return [kind,base&&data?capturedFinish(kind,base,data):createSurface(kind,base)];
  }));
  if(surfaceImages.crag&&surfaceImages.cragDetail)
    surfaces.crag=capturedFinish('crag',surfaceImages.crag,surfaceImages.cragDetail);
  // Fired clay has much finer colour than gloss variation, especially across
  // the laps. Keep its full albedo and trade redundant gloss texels for rock.
  const tile=surfaces.tile;
  for(const [key,size] of [['normalMap',384],['roughnessMap',256]]){
    const tex=tile[key],ctx=raster(tex.image,size,size);
    if(key==='normalMap'){
      const img=ctx.getImageData(0,0,size,size),p=img.data;
      for(let i=0;i<p.length;i+=4){
        const a=p[i]-127.5,b=p[i+1]-127.5,c=p[i+2]-127.5;
        const k=127.5/Math.sqrt(a*a+b*b+c*c);
        p[i]=127.5+a*k;p[i+1]=127.5+b*k;p[i+2]=127.5+c*k;
      }
      ctx.putImageData(img,0,0);
    }
    tex.image=ctx.canvas;tex.needsUpdate=true;
  }
  for (const texture of Object.values(surfaces.linen)) texture.repeat.set(8, 24);
  return surfaces;
}

// Broken calcite bedding and the dark specks of weathered pits. The small
// repeatable colour field keeps the existing limestone normal and roughness.
export function gardenMineral(){
  const n=128,canvas=document.createElement('canvas');
  canvas.width=canvas.height=n;
  const ctx=canvas.getContext('2d'),image=ctx.createImageData(n,n);
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const x=(i+.5)/n,y=(j+.5)/n;
    const grit=noise(x,y,106,104,661),flake=noise(x,y,35,46,241);
    const age=noise(x,y,6,7,487),slope=noise(x,y,13,10,915);
    const u=x+.045*age+.007*flake,v=y+.09*slope+.014*flake+.003*grit;
    const strata=noise(u,v,8,45,646),crack=noise(u,v,5,6,561);
    const vein=Math.exp(-Math.abs(crack-.5)*113)*(.25+.75*strata);
    const seam=Math.exp(-Math.abs(crack-.534)*82)*smoothstepLime(slope);
    const pits=Math.pow(1-grit,6)*(.58+.42*age);
    const tint=.59+.14*age+.145*strata+.086*flake+.095*grit+.155*vein-.195*seam-.39*pits;
    const moss=clamp((age-.65)*3.4)*(1-.77*flake);
    image.data.set([255*clamp(tint-.049*moss),255*clamp(tint+.006*age),255*clamp(tint-.016-.095*moss),255],4*(j*n+i));
  }
  function smoothstepLime(x){return THREE.MathUtils.smoothstep(x,.16,.75);}
  ctx.putImageData(image,0,0);
  const map=new THREE.CanvasTexture(canvas);map.name='山石·方解石细脉';map.wrapS=map.wrapT=THREE.RepeatWrapping;
  map.anisotropy=4;map.colorSpace=THREE.SRGBColorSpace;return map;
}
