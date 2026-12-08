import * as T from './vendor/three.module.js';
import { GLTFLoader } from './vendor/GLTFLoader.js';

const loader = new GLTFLoader();
const cache = new Map();

export function loadAvatar(profile, renderer) {
  if (!cache.has(profile.id)) {
    const pending = loader.loadAsync(`assets/characters/${profile.id}.glb`).then(gltf => {
      gltf.scene.traverse(node => {
        if (!node.isMesh) return;
        node.castShadow = true;
        node.receiveShadow = true;
        for (const material of [].concat(node.material)) {
          material.envMapIntensity = .65;
          if (material.map) material.map.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
        }
      });
      return gltf.scene;
    }).catch(error => { cache.delete(profile.id); throw error; });
    cache.set(profile.id, pending);
  }
  return cache.get(profile.id).then(source => {
    const model = source.clone(true);
    const bounds = new T.Box3().setFromObject(model);
    const size = bounds.getSize(new T.Vector3());
    const center = bounds.getCenter(new T.Vector3());
    const scale = profile.height / size.y;
    model.scale.setScalar(scale);
    model.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale);
    return model;
  });
}

export function makeNameplate(profile) {
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#14282ee8'; ctx.fillRect(0,0,512,128);
  ctx.fillStyle = '#e8f8d1'; ctx.textAlign = 'center'; ctx.font = 'bold 38px sans-serif';
  ctx.fillText(profile.name,256,53);
  ctx.font = '25px sans-serif'; ctx.fillStyle = '#c8d9da';
  ctx.fillText(`${profile.age} anos · personagem de IA`,256,96);
  const map = new T.CanvasTexture(canvas); map.colorSpace = T.SRGBColorSpace;
  const sprite = new T.Sprite(new T.SpriteMaterial({map,depthWrite:false}));
  sprite.position.y = profile.height + .24; sprite.scale.set(1.04,.26,1);
  return sprite;
}

export function disposeNameplate(sprite) {
  sprite.material.map.dispose(); sprite.material.dispose();
}
