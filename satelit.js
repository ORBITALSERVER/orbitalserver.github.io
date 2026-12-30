/* satelit tambahan: nama, planet, radius, jarak, detik/putaran, warna, miring */
{const bahan=c=>new THREE.MeshLambertMaterial({color:c,emissive:c,emissiveIntensity:.25});
const label=nama=>{const c=document.createElement('canvas');c.width=256;c.height=64;const t=c.getContext('2d');
t.font='30px sans-serif';t.textAlign='center';t.fillStyle='#ffe7b0';t.fillText(nama,128,42);
const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),sizeAttenuation:false,transparent:true,depthTest:false}));
s.center.set(.5,.2);s.scale.set(.18,.045,1);return s};
const sat=[['ISS','Bumi',.5,11,8,'#e8eef5',.9],['Hubble','Bumi',.4,13,11,'#c9d4e0',.5],
['Phobos','Mars',.8,10,6,'#9a8878',.05],['Deimos','Mars',.6,13.5,14,'#b3a595',.1],
['Enceladus','Saturnus',1.6,47,14,'#f4f8ff',.47],['Rhea','Saturnus',2,59,30,'#c8c4bc',.47],
['Titania','Uranus',2,24,20,'#c4bdb8',1.6],['Triton','Neptunus',2.4,22,-18,'#d8c3bd',.4]
].map(([nama,planet,r,d,T,warna,m],i)=>{const g=new THREE.Group();
if(planet==='Bumi'){g.add(new THREE.Mesh(new THREE.BoxGeometry(r,r,r*2),bahan(warna)));
const panel=new THREE.Mesh(new THREE.BoxGeometry(r*5,r*.1,r),bahan('#3b6ee0'));g.add(panel)}
else{const b=new THREE.Mesh(ball,bahan(warna));b.scale.setScalar(r);g.add(b)}
const l=label(nama);g.add(l);scene.add(g);
return{g,l,p:B.find(b=>b.n===planet),d,T,m,a:i}});
let lalu=0;
const gerak=now=>{requestAnimationFrame(gerak);
const dt=Math.min((now-lalu)/1000,.05);lalu=now;
for(const s of sat){if(play)s.a+=dt*Math.PI*2/s.T;
s.g.position.set(Math.cos(s.a)*s.d,0,-Math.sin(s.a)*s.d).applyAxisAngle(new V(1,0,0),s.m).add(s.p.g.position);
s.g.rotation.y=s.a;s.l.visible=o.label&&cam.position.distanceTo(s.p.g.position)<300}};
requestAnimationFrame(gerak)}
