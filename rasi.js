/* rasi bintang: RA (jam), Dek (derajat) */
{const D=Math.PI/180,E=23.44*D,grup=new THREE.Group();
const titik=([ra,d])=>{const a=ra*15*D,b=d*D,x=Math.cos(b)*Math.cos(a),y=Math.cos(b)*Math.sin(a),z=Math.sin(b);
return new V(x,z*Math.cos(E)-y*Math.sin(E),-(y*Math.cos(E)+z*Math.sin(E))).multiplyScalar(12000)};
const garis=new THREE.LineBasicMaterial({color:'#8fb8ff',transparent:true,opacity:.6,depthWrite:false});
const bintang=new THREE.PointsMaterial({color:'#fff',size:5,sizeAttenuation:false});
[['Orion','5.92,7.4 5.42,6.3 5.53,-.3 5.6,-1.2 5.68,-1.9 5.8,-9.7 5.24,-8.2','0-1 0-4 1-2 2-3 3-4 4-5 2-6 6-5'],
['Biduk (Ursa Major)','13.79,49.3 13.4,54.9 12.9,56 12.26,57 11.06,61.8 11.03,56.4 11.9,53.7','0-1 1-2 2-3 3-4 4-5 5-6 6-3'],
['Salib Selatan','12.52,-57.1 12.44,-63.1 12.8,-59.7 12.25,-58.7','0-1 2-3'],
['Scorpius','16.09,-19.8 16,-22.6 16.49,-26.4 16.6,-28.2 16.84,-34.3 16.86,-38 16.9,-42.4 17.2,-43.2 17.62,-43 17.79,-40.1 17.71,-39 17.56,-37.1','0-1 1-2 2-3 3-4 4-5 5-6 6-7 7-8 8-9 9-10 10-11']
].forEach(([nama,s,g])=>{const p=s.split(' ').map(x=>titik(x.split(',').map(Number)));
grup.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(g.split(' ').flatMap(x=>x.split('-').map(i=>p[i]))),garis),new THREE.Points(new THREE.BufferGeometry().setFromPoints(p),bintang));
const c=document.createElement('canvas');c.width=512;c.height=64;const t=c.getContext('2d');
t.font='32px sans-serif';t.textAlign='center';t.fillStyle='#bcd4ff';t.fillText(nama,256,42);
const l=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),sizeAttenuation:false,transparent:true,depthWrite:false}));
l.position.copy(p.reduce((a,v)=>a.add(v),new V()).divideScalar(p.length));l.center.set(.5,1.6);l.scale.set(.4,.05,1);grup.add(l)});
scene.add(grup);dirty=true;
const tb=document.createElement('button');tb.textContent='Rasi';tb.setAttribute('aria-pressed','true');
tb.onclick=()=>{grup.visible=!grup.visible;tb.setAttribute('aria-pressed',grup.visible);dirty=true};
document.querySelector('[data-o="ast"]').after(tb)}
