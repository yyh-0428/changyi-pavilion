// A close view over the shoulder of an actual swimming fish. Coordinates
// follow the same interpolated pose used to draw the instanced mesh.
export function koiFrame({x,y,z,yaw,size},aspect){
  const portrait=Math.max(0,Math.min(1,(1.05-aspect)/.63));
  const elevation=.754+.174*portrait;
  const horizontal=Math.sqrt(1-elevation*elevation);
  const distance=Math.max(1.43,(.29-y)/elevation,size*(2.35+1.96*portrait));
  const bearing=yaw+1.22-.60*portrait;
  const rise=distance*elevation;
  const r=distance*horizontal;
  const u=x+.022*Math.cos(yaw),v=z+.022*Math.sin(yaw);
  return {position:[u+r*Math.cos(bearing),y+rise,v+r*Math.sin(bearing)],target:[u,y,v]};
}
export function followYaw(last,next,dt){
  const d=Math.atan2(Math.sin(next-last),Math.cos(next-last));
  return last+d*(1-Math.exp(-dt*2.38));
}
