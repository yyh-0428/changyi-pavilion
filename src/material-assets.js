import * as THREE from 'three';

export const SURFACE_ASSETS = {
  wood: 'wood-color-52.jpg', woodDetail: 'wood-detail-52.jpg',
  bark: 'bark-color-52.jpg', barkDetail: 'bark-detail-52.jpg',
  stone: 'facing-color-52.jpg', stoneDetail: 'facing-detail-52.jpg',
  crag: 'crag-color-52.jpg', cragDetail: 'crag-detail-52.jpg',
  tile: 'blue-clay.jpg',
};

export async function loadSurfaceImages(baseURL, loadImage = url => new THREE.ImageLoader().loadAsync(url)) {
  const entries = await Promise.all(Object.entries(SURFACE_ASSETS).map(async ([kind, filename]) => [kind,
    await optionalAsset(() => loadImage(`${baseURL}textures/${filename}`), () => undefined),
  ]));
  return Object.fromEntries(entries);
}

export async function optionalAsset(load, fallback, timeoutMs = 12000) {
  let timer;
  try {
    return await Promise.race([Promise.resolve().then(load), new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error('Asset load timed out')), timeoutMs);
    })]);
  } catch (error) {
    console.warn('Using local material fallback:', error.message);
    return fallback();
  } finally { clearTimeout(timer); }
}
