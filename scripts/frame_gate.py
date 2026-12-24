"""Shared 50 ms simulation clock and synchronous WebGL timing probe."""
gate = """
localStorage.setItem('pavilion-quality-v15','balanced');
const actualNow=performance.now.bind(performance),raf=requestAnimationFrame.bind(window);
let tick=0, pending, permitted=3, gl, sample=new Uint8Array(4);
window.trials=[];
window.requestAnimationFrame=callback=>raf(ts=>{
 if(permitted<=0){pending=callback;return}
 permitted--;
 gl=gl||document.querySelector('#scene canvas')?.getContext('webgl2');
 if(!tick)tick=actualNow();
 tick+=50; const clock=performance.now;
 performance.now=()=>tick;
 const begin=actualNow();
 try {callback(ts)} finally {performance.now=clock}
 if(gl)gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,sample);
 const ms=actualNow()-begin;
 const stats=__pavilion.stats(),p=__pavilion.performanceStats();
 trials.push({camera:stats.camera,triangles:stats.triangles,calls:stats.calls,water:stats.water.lastPasses,
   shadows:p.shadowPasses,ms,reflectionFraction:stats.water.reflectionFraction,refractionFraction:stats.water.refractionFraction});
});
window.step=()=>{const cb=pending;pending=null;permitted=1;requestAnimationFrame(cb)};
window.rest=()=>!!pending;
"""
