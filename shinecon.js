import * as T from './vendor/three.module.js';

// Phone viewer: two perspective views with a 64 mm virtual eye separation.
// This is not an optical calibration profile for an individual headset.
export class Shinecon {
  constructor(renderer, scene, camera, onAction) {
    Object.assign(this,{renderer,scene,camera,onAction,enabled:false,sensor:false,offset:0,rawYaw:0,target:null,dwell:0,cooldown:0});
    this.stereo=new T.StereoCamera();this.stereo.eyeSep=.064;
    this.ray=new T.Raycaster();this.menu=new T.Group();camera.add(this.menu);this.menu.visible=false;
    const actions=[['Clara','clara'],['Rafael','rafael'],['Marina','marina'],['André','andre'],['Conversar','talk'],['Centralizar','center'],['Sair','exit']];
    this.buttons=actions.map(([label,action],i)=>{
      const canvas=document.createElement('canvas');canvas.width=384;canvas.height=128;
      const ctx=canvas.getContext('2d');ctx.fillStyle='#18343b';ctx.fillRect(0,0,384,128);ctx.strokeStyle='#d7f4ae';ctx.lineWidth=5;ctx.strokeRect(2,2,380,124);ctx.font='32px sans-serif';ctx.textAlign='center';ctx.fillStyle='white';ctx.fillText(label,192,76);
      const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;
      const mesh=new T.Mesh(new T.PlaneGeometry(.42,.14),new T.MeshBasicMaterial({map:texture,depthTest:false,depthWrite:false}));
      mesh.position.set((i%3-1)*.46,-.38-Math.floor(i/3)*.18,-1.65);mesh.userData.action=action;mesh.renderOrder=100;this.menu.add(mesh);return mesh;
    });
    this.overlay=document.createElement('div');this.overlay.id='phone-vr';this.overlay.hidden=true;
    this.overlay.innerHTML='<div class="phone-eye"><span class="phone-note"></span><span class="phone-mira">○</span></div><div class="phone-eye"><span class="phone-note"></span><span class="phone-mira">○</span></div><button id="phone-exit">Sair do Shinecon</button><div class="phone-rotate">Gire o celular para a horizontal</div>';
    document.body.append(this.overlay);this.overlay.querySelector('button').onclick=()=>this.stop();
    this.orientation=e=>{
      if(!this.enabled||e.alpha===null||e.beta===null||e.gamma===null)return;
      const q=new T.Quaternion().setFromEuler(new T.Euler(T.MathUtils.degToRad(e.beta),T.MathUtils.degToRad(e.alpha),-T.MathUtils.degToRad(e.gamma),'YXZ'));
      q.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-Math.PI/2));
      q.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),-T.MathUtils.degToRad(screen.orientation?.angle??window.orientation??0)));
      const dir=new T.Vector3(0,0,-1).applyQuaternion(q);this.rawYaw=Math.atan2(-dir.x,-dir.z);
      if(!this.sensor){this.offset=-this.rawYaw;this.sensor=true;}
      q.premultiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),this.offset));this.camera.quaternion.copy(q);
    };
    addEventListener('deviceorientation',this.orientation);
    document.addEventListener('fullscreenchange',()=>{if(this.enabled&&this.fullscreen&&!document.fullscreenElement)this.stop();});
  }
  async start(){
    if(this.renderer.xr.isPresenting)return;
    // Request permission directly from the user's click, before other async work.
    try{if(typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission==='function'){
      const answer=await DeviceOrientationEvent.requestPermission();if(answer!=='granted'){this.onAction('status','Permita os sensores para usar o Shinecon.');return;}
    }}catch{this.onAction('status','Não foi possível acessar os sensores. Abra em HTTPS e tente novamente.');return;}
    this.enabled=true;this.sensor=false;this.target=null;this.dwell=0;this.menu.visible=true;this.overlay.hidden=false;document.body.classList.add('phone-mode');
    try{await document.documentElement.requestFullscreen();this.fullscreen=true;}catch{this.fullscreen=false;}
    try{await screen.orientation.lock('landscape');}catch{}
    this.note('Olhe para baixo: mire em um botão por 1,5 s.');
    clearTimeout(this.sensorTimer);this.sensorTimer=setTimeout(()=>{if(this.enabled&&!this.sensor)this.note('Sem dados dos sensores. Retire o celular e verifique as permissões.');},4500);
  }
  note(message){this.overlay.querySelectorAll('.phone-note').forEach(e=>e.textContent=message);}
  stop(){if(!this.enabled)return;this.enabled=false;this.menu.visible=false;this.overlay.hidden=true;document.body.classList.remove('phone-mode');clearTimeout(this.sensorTimer);this.renderer.setScissorTest(false);this.renderer.setViewport(0,0,innerWidth,innerHeight);this.camera.aspect=innerWidth/innerHeight;this.camera.updateProjectionMatrix();this.camera.rotation.set(0,0,0);screen.orientation?.unlock?.();if(this.fullscreen&&document.fullscreenElement)document.exitFullscreen().catch(()=>{});this.onAction('stopped');}
  render(dt){
    if(!this.enabled)return false;
    this.camera.aspect=innerWidth/2/innerHeight;this.camera.updateProjectionMatrix();this.scene.updateMatrixWorld(true);
    this.ray.setFromCamera(new T.Vector2(0,0),this.camera);const hit=this.ray.intersectObjects(this.buttons)[0]?.object;
    this.cooldown=Math.max(0,this.cooldown-dt);
    if(hit!==this.target){this.target=hit;this.dwell=0;}else if(hit&&this.cooldown===0)this.dwell+=dt;
    this.overlay.querySelectorAll('.phone-mira').forEach(e=>{e.textContent=hit?`${Math.min(100,Math.round(this.dwell/1.5*100))}%`:'○';});
    if(this.dwell>=1.5){this.dwell=0;this.cooldown=1.5;const action=hit.userData.action;if(action==='exit'){this.stop();return false;}if(action==='center'){this.offset=-this.rawYaw;this.note('Visão centralizada.');}else this.onAction(action);}
    this.stereo.update(this.camera);const w=innerWidth,h=innerHeight;this.renderer.setScissorTest(true);
    for(const [x,cam]of [[0,this.stereo.cameraL],[Math.floor(w/2),this.stereo.cameraR]]){const width=x===0?Math.floor(w/2):w-x;this.renderer.setViewport(x,0,width,h);this.renderer.setScissor(x,0,width,h);this.renderer.render(this.scene,cam);}
    this.renderer.setScissorTest(false);return true;
  }
}
