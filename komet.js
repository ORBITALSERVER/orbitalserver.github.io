/* komet dan meteor (jarak & periode tidak sesuai skala) */
{const glow={transparent:true,blending:THREE.AdditiveBlending,depthWrite:false};
const komet=[[300,.75,.3,0,900,0],[430,.82,-.45,2.4,1600,3]].map(([a,e,i,u,T,M])=>{
const n=160,geo=new THREE.BufferGeometry(),col=[],acak=[];
for(let k=0;k<n;k++){const t=k/n,c=1-t;col.push(.55*c,.8*c,c);acak.push([t,Math.random()-.5,Math.random()-.5,Math.random()-.5])}
geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));
geo.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
const ekor=new THREE.Points(geo,new THREE.PointsMaterial({size:3,sizeAttenuation:false,vertexColors:true,...glow}));
const inti=new THREE.Mesh(ball,new THREE.MeshBasicMaterial({color:'#dff4ff'}));
inti.scale.setScalar(3);ekor.frustumCulled=false;scene.add(ekor,inti);
return{a,e,i,u,T,M,acak,ekor,inti}});
const bumi=B.find(b=>b.n==='Bumi');
const meteor=[0,1,2,3].map(()=>{const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new V(),new V()]),new THREE.LineBasicMaterial({color:'#ffd9a0',...glow}));l.frustumCulled=false;scene.add(l);return{l,t:1+Math.random()*3,d:new V()}});
const X=new V(1,0,0),Y=new V(0,1,0),p=new V(),q=new V();let lalu=0;
const gerak=now=>{requestAnimationFrame(gerak);
const dt=Math.min((now-lalu)/1000,.05);lalu=now;
for(const k of komet){const M=k.M+TAU*day/k.T;let E=M;
for(let j=0;j<8;j++)E-=(E-k.e*Math.sin(E)-M)/(1-k.e*Math.cos(E));
p.set(k.a*(Math.cos(E)-k.e),0,k.a*Math.sqrt(1-k.e*k.e)*Math.sin(E)).applyAxisAngle(X,k.i).applyAxisAngle(Y,k.u);
k.inti.position.copy(p);
const r=p.length(),pj=Math.min(130,20+9000/r),pos=k.ekor.geometry.attributes.position;
k.acak.forEach(([t,x,y,z],j)=>{q.copy(p).multiplyScalar(1+t*pj/r);pos.setXYZ(j,q.x+x*t*18,q.y+y*t*18,q.z+z*t*18)});
pos.needsUpdate=true}
for(const m of meteor){if(play)m.t+=dt*1.4;
if(m.t>1){m.l.visible=false;if(m.t>1.2&&Math.random()<.02){m.t=0;m.d.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize()}continue}
if(m.t<0)continue;
const pos=m.l.geometry.attributes.position;
[Math.max(0,m.t-.25),m.t].forEach((t,j)=>{q.copy(m.d).multiplyScalar(34-24*t).add(bumi.g.position);q.x+=(1-t)*12;pos.setXYZ(j,q.x,q.y,q.z)});
pos.needsUpdate=true;m.l.visible=true}};
requestAnimationFrame(gerak)}
