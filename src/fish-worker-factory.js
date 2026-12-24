// Kept separate so the single-file build can supply a bundled Blob worker.
export function createFishWorker(){
  return new Worker(new URL('./fish-worker.js',import.meta.url),{type:'module'});
}
