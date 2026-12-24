// With the eye above the wave crests, only downward rays hit the surface.
// At either edge solve worldRay.y = 0 for y in NDC. The reflected camera
// reverses x, but its projected water is below the same horizon. A scissor
// keeps the whole projection (including view offsets) unchanged.
export function waterRows(camera,height,shift=.042){
  const m=camera.matrixWorld.elements,p=camera.projectionMatrix.elements;
  if(!camera.isPerspectiveCamera || m[5]<.001 || p[0]<=0 || p[5]<=0)return height;
  const y=x=>p[5]*(m[9]-m[1]*(x+p[8])/p[0])/m[5]-p[9];
  const horizon=.5+.5*Math.max(y(-1),y(1));
  // Maximum displacement in texture space plus a filter footprint and one
  // extra row for the rasterized edge. A downward-looking camera uses all rows.
  return Math.min(height,Math.ceil(height*Math.max(0,horizon+shift))+4);
}
export function limitWaterTarget(target,camera,shift){
  const rows=waterRows(camera,target.height,shift);
  target.scissor.set(0,0,target.width,rows);
  target.scissorTest=rows<target.height;
  return rows/target.height;
}

// Nested rendering is synchronous. Only the reflection is band-limited by
// the waves. Share vertex buffers and avoid rebuilding any instance data.
export function mirrorDetail(entries,grass,twigs){
  return draw=>{
    const show=twigs?.visible;
    try{
      for(const e of entries){e.original=e.mesh.geometry;e.mesh.geometry=e.simple;}
      for(const e of grass){
        e.original=e.mesh.count;e.before=e.mesh.geometry;
        if(e.simple)e.mesh.geometry=e.simple;
        // Keep a denser silhouette where the bend is below the wave filter.
        e.mesh.count=Math.ceil(e.original*((e.simple&&e.simple!==e.before) ? .69 : .52));
      }
      if(twigs)twigs.visible=false;
      return draw();
    }finally{
      for(const e of entries)e.mesh.geometry=e.original;
      for(const e of grass){e.mesh.count=e.original;e.mesh.geometry=e.before;}
      if(twigs)twigs.visible=show;
    }
  };
}
