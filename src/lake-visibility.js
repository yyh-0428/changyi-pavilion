// Asynchronous occlusion of the actual water draw after opaque architecture.
// Never wait on the GPU. Discard a previous verdict on any camera movement,
// projection, size or lighting change. Keep drawing the surface to probe it.
export function lakeVisibility(gl){
 const supported=Boolean(gl?.createQuery&&gl?.getQueryParameter);
 let pending=null,generation=0,misses=0,skipped=0,last=null;
 const target=gl?.ANY_SAMPLES_PASSED;
 function invalidate(){last=null;misses=0;generation++;}
 function hidden(key){
  if(!supported)return false;
  if(!last||last.some((x,i)=>Math.abs(x-key[i])>1e-8)){
   invalidate();last=key.slice();
  }
  if(pending&&gl.getQueryParameter(pending.query,gl.QUERY_RESULT_AVAILABLE)){
   if(pending.epoch===generation){
    misses=gl.getQueryParameter(pending.query,gl.QUERY_RESULT)?0:misses+1;
   }
   gl.deleteQuery(pending.query);pending=null;
  }
  if(misses<2)return false;
  skipped++;return true;
 }
 let started=false;
 return {hidden,invalidate,
  begin(){
   if(!supported||pending)return;
   const query=gl.createQuery();if(!query)return;
   gl.beginQuery(target,query);pending={query,epoch:generation};started=true;
  },
  end(){if(started){gl.endQuery(target);started=false;}},
  dispose(){if(pending)gl.deleteQuery(pending.query);pending=null;},
  stats:()=>({occluded:misses>=2,skipped})
 };
}
