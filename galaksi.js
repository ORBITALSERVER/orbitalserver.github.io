/* latar Bima Sakti */
{const W=2048,H=1024,c=document.createElement('canvas');c.width=W;c.height=H;
const g=c.getContext('2d'),a=Math.random;
g.fillStyle='#050814';g.fillRect(0,0,W,H);
const n=()=>(a()+a()+a()-1.5);
const blot=(x,y,r,w)=>{for(const o of[-W,0,W]){const q=g.createRadialGradient(x+o,y,0,x+o,y,r);q.addColorStop(0,'rgba('+w+')');q.addColorStop(1,'rgba('+w.replace(/[^,]+$/,'0')+')');g.fillStyle=q;g.fillRect(x+o-r,y-r,r*2,r*2)}};
for(let i=0;i<500;i++)blot(a()*W,H/2+n()*90,20+a()*70,i%3?'120,140,210,.05':'170,130,200,.045');
for(let i=0;i<120;i++)blot(W*.8+n()*260,H/2+n()*70,20+a()*80,'255,214,160,.07');
for(let i=0;i<260;i++)blot(a()*W,H/2+n()*35,8+a()*28,'3,4,10,.35');
for(let i=0;i<9000;i++){g.fillStyle='rgba(220,230,255,'+(.15+a()*.6)+')';g.fillRect(a()*W,H/2+n()*(i%3?120:700),.8,.8)}
const s=new THREE.Mesh(ball,new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),color:'#777',side:THREE.BackSide,depthWrite:false}));
s.scale.setScalar(15000);s.rotation.x=-.45;s.renderOrder=-1;scene.add(s);dirty=true}
