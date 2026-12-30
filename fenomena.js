/* fenomena (ukuran & jarak tidak sesuai skala) */
{const add=THREE.AdditiveBlending;
const gambar=fn=>{const c=document.createElement('canvas');c.width=c.height=256;fn(c.getContext('2d'));return new THREE.CanvasTexture(c)};
const kabut=(g,x,y,r,w)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,w);q.addColorStop(1,'#0000');g.fillStyle=q;g.fillRect(0,0,256,256)};
const sprite=(fn,s,pos,campur=add)=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:gambar(fn),blending:campur,depthWrite:false,transparent:true}));m.scale.setScalar(s);m.position.set(...pos);scene.add(m);return m};
const nebula=sprite(g=>['#ff5fa255','#5f8bff55','#b56bff55'].forEach((w,i)=>{for(let j=0;j<14;j++)kabut(g,70+Math.random()*116,70+Math.random()*116,20+Math.random()*45,w)}),1800,[-8000,2000,-5000]);
const hitam=sprite(g=>{g.strokeStyle='#ffae42';g.shadowColor='#ff7a00';g.shadowBlur=20;g.lineWidth=12;g.beginPath();g.arc(128,128,52,0,TAU);g.stroke();g.fillStyle='#000';g.shadowBlur=0;g.fill();g.lineWidth=6;g.beginPath();g.ellipse(128,132,115,18,0,0,Math.PI);g.stroke()},1100,[8500,-1500,-4000],THREE.NormalBlending);
const nova=sprite(g=>{kabut(g,128,128,128,'#ff9d5caa');kabut(g,128,128,50,'#fff')},900,[3000,3500,8500]);
const pulsar=sprite(g=>kabut(g,128,128,110,'#bfe8ff'),350,[-5000,-2500,7500]);
const sinar=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new V(0,-900,0),new V(0,900,0)]),new THREE.LineBasicMaterial({color:'#8fe0ff',blending:add,transparent:true}));
sinar.position.copy(pulsar.position);scene.add(sinar);
const bumi=B.find(b=>b.n==='Bumi'),surya=B[0];
for(const y of[.93,-.93]){const a=new THREE.Mesh(new THREE.TorusGeometry(.4,.03,8,48),new THREE.MeshBasicMaterial({color:'#4dff9a',blending:add,transparent:true,opacity:.7,depthWrite:false}));a.rotation.x=Math.PI/2;a.position.y=y;bumi.mesh.add(a)}
const N=300,arah=[],pos=new Float32Array(N*3),geo=new THREE.BufferGeometry();
for(let i=0;i<N;i++)arah.push([new V(1+Math.random()*.4,Math.random()*.5,Math.random()*.4).normalize(),Math.random()]);
geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
const badai=new THREE.Points(geo,new THREE.PointsMaterial({color:'#ff9a3c',size:3,sizeAttenuation:false,blending:add,transparent:true,depthWrite:false}));
badai.frustumCulled=false;scene.add(badai);
const daftar=[
['Badai Matahari',surya,110,'Ledakan energi dan partikel dari permukaan Matahari. Bisa mengganggu satelit, radio, dan listrik di Bumi.'],
['Aurora',bumi,28,'Cahaya di dekat kutub saat partikel dari Matahari menabrak gas di atmosfer Bumi.'],
['Nebula Orion',nebula,0,'Awan gas dan debu tempat bintang baru lahir, sekitar 1.300 tahun cahaya.'],
['Lubang Hitam Sgr A*',hitam,0,'Di pusat Bima Sakti, massanya sekitar 4 juta Matahari, sekitar 26.000 tahun cahaya.'],
['Supernova 1987A',nova,0,'Ledakan bintang besar di Awan Magellan Besar, sekitar 168.000 tahun cahaya.'],
['Pulsar Kepiting',pulsar,0,'Sisa supernova tahun 1054 yang berputar sekitar 30 kali per detik, sekitar 6.500 tahun cahaya.']];
const asli=info;info=()=>{$('#tabs').hidden=false;asli()};
const menuF=document.createElement('nav');menuF.className='box';menuF.hidden=true;
menuF.style.cssText='left:8px;right:8px;bottom:calc(140px + env(safe-area-inset-bottom));z-index:3;padding:6px;display:flex;flex-wrap:wrap;gap:4px';
menuF.style.display='none';document.body.append(menuF);
const buka=v=>{menuF.hidden=!v;menuF.style.display=v?'flex':'none'};
daftar.forEach(([nama,o3,jarak,teks])=>{const e=document.createElement('button');e.textContent=nama;e.onclick=()=>{
buka(false);follow=o3.g?o3:{g:o3,r:100};sel=null;want=(jarak||2000)/Math.min(1,W/H);
$('#info').hidden=false;$('#tabs').hidden=true;$('#nm').textContent=nama;$('#body').textContent=teks;dirty=true};menuF.append(e)});
const tb=document.createElement('button');tb.textContent='Fenomena';tb.onclick=()=>buka(menuF.hidden);$('#bar').append(tb);
let lalu=0;
const gerak=now=>{requestAnimationFrame(gerak);
const dt=Math.min((now-lalu)/1000,.05);lalu=now;if(!play)return;
arah.forEach((p,i)=>{p[1]=(p[1]+dt*.35)%1;const r=36+p[1]*55;pos.set([p[0].x*r,p[0].y*r,p[0].z*r],i*3)});geo.attributes.position.needsUpdate=true;
badai.material.opacity=.5+.5*Math.sin(now/900);
nova.scale.setScalar(900*(1+.25*Math.sin(now/500)));
sinar.rotation.z=.5;sinar.rotation.y+=dt*5};
requestAnimationFrame(gerak);dirty=true}
