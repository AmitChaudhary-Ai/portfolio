(function(){
var to='chaudharyamitca2.0@gmail.com';
document.getElementById('copy').addEventListener('click',function(){var b=this,done=function(){b.textContent='Email copied';};
function fb(){var x=document.createElement('textarea');x.value=to;document.body.appendChild(x);x.select();try{document.execCommand('copy');done();}catch(e){b.textContent=to;}x.remove();}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(to).then(done,fb);}else{fb();}});
if(!window.THREE)return;
var T=THREE,c=document.getElementById('bg'),r;
try{r=new T.WebGLRenderer({canvas:c,alpha:true,antialias:true});}catch(e){return;}
r.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
var s=new T.Scene(),cam=new T.PerspectiveCamera(50,1,.1,100);cam.position.z=9;
var g=new T.Group();
var ai=new T.Group(),mats=[],lines=[];
function part(w,h,d,x,y,rz){var geo=new T.BoxGeometry(w,h,d);var m=new T.Mesh(geo,new T.MeshBasicMaterial({transparent:true,opacity:.14,side:T.DoubleSide}));var l=new T.LineSegments(new T.EdgesGeometry(geo),new T.LineBasicMaterial({transparent:true,opacity:.9}));var o=new T.Group();o.add(m,l);o.position.set(x,y,0);o.rotation.z=rz||0;ai.add(o);mats.push(m.material);lines.push(l.material);}
part(.6,3.9,.8,-2.05,0,-.27);part(.6,3.9,.8,-.95,0,.27);part(1.3,.5,.8,-1.5,-.55,0);
part(.6,3.6,.8,1.7,0,0);part(1.7,.55,.8,1.7,1.55,0);part(1.7,.55,.8,1.7,-1.55,0);
var ring=new T.Mesh(new T.TorusGeometry(3.7,.025,8,120),new T.MeshBasicMaterial({transparent:true,opacity:.6}));ring.rotation.x=1.2;
var n=360,p=new Float32Array(n*3);for(var i=0;i<p.length;i++)p[i]=(Math.random()-.5)*30;
var pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(p,3));
var pts=new T.Points(pg,new T.PointsMaterial({size:.05,transparent:true,opacity:.7}));
g.add(ai,ring);s.add(g,pts);
function col(v){return new T.Color(getComputedStyle(document.documentElement).getPropertyValue(v).trim());}
function theme(){var a=col('--accent');mats.forEach(function(m){m.color=a;});lines.forEach(function(m){m.color=a;});ring.material.color=col('--sun');pts.material.color=a;}
theme();
var mq=matchMedia('(prefers-color-scheme: dark)');
if(mq.addEventListener)mq.addEventListener('change',function(){setTimeout(theme,0);});
function size(){var w=innerWidth,h=innerHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();
var wide=w>760;g.position.x=wide?3.8:0;g.scale.setScalar(wide?.85:.5);}
size();addEventListener('resize',size);
var mx=0,my=0;addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;});
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function frame(){
var t=performance.now()/1000;ai.rotation.y=Math.sin(t*.6)*.9;ai.rotation.x=Math.sin(t*.4)*.12;ring.rotation.z+=.005;pts.rotation.y+=.0004;
g.position.y=scrollY*.004;
cam.position.x+=(mx*1.6-cam.position.x)*.03;cam.position.y+=(-my*1.2-cam.position.y)*.03;cam.lookAt(0,0,0);
r.render(s,cam);
if(!still)requestAnimationFrame(frame);}
frame();
})();
