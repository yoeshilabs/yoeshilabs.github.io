const VS="varying vec3 vD; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vD = w.xyz - vec3(0.0, 0.0, -4.0); gl_Position = projectionMatrix * viewMatrix * w; }";const WALL="vec3 pAt(vec3 p) { vec3 o = cameraPosition - vec3(0.0, 0.0, -4.0), d = normalize(p - cameraPosition); float b = dot(o, d); return o + d * (-b + sqrt(max(b * b - dot(o, o) + 900.0, 0.0))); }\n";export function pieceDome(THREE,video,{aspect=16/9,calm=false,center=[0,.72,.69],height=1.34,fold=8}={}){const tex=new THREE.VideoTexture(video);tex.colorSpace=THREE.SRGBColorSpace;tex.minFilter=THREE.LinearFilter;tex.generateMipmaps=false;const c=new THREE.Vector3(...center).normalize(),right=new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0),c).normalize().negate(),up=new THREE.Vector3().crossVectors(c,right).normalize();const U={pV:{value:tex},pC:{value:c},pR:{value:right},pU:{value:up},pH:{value:Math.tan(height/2)},pA:{value:aspect},pTurn:{value:0},pN:{value:fold},pT:{value:0}};const m=new THREE.ShaderMaterial({uniforms:U,side:THREE.BackSide,toneMapped:false,fog:false,vertexShader:VS,fragmentShader:`
varying vec3 vD; uniform sampler2D pV; uniform vec3 pC, pR, pU; uniform float pH, pA, pTurn, pN, pT;
vec3 her(vec2 p) { return texture2D(pV, clamp(vec2(p.x, -p.y) * 0.5 + 0.5, 0.001, 0.999)).rgb; }   /* p: -1..1 across her frame */
void main() { vec3 d = normalize(vD); float z = dot(d, pC); vec2 q = vec2(dot(d, pR), dot(d, pU));
  /* where she stands: the plane that touches the dome above the stage; her frame there, upright, full height pH */
  vec2 p = z > 0.05 ? q / z / vec2(pH * pA, pH) : vec2(9.0); float inside = max(abs(p.x), abs(p.y));
  /* beyond her frame: her own sky and butterflies, carried on outward. The sides of her frame hold the sky (the figure stays in the middle third, never repeated):
     each point out on the dome takes the sky from the side of the frame it lies toward, and that sky streams away from her as it does in the piece, slower and wider
     the further out, mirrored at each fold so it never shows a seam */
  float th = acos(clamp(z, -1.0, 1.0)), ph = atan(q.y, abs(q.x)), r = th / atan(pH * 1.15), far = log(max(r, 1.0));
  float along = clamp(sin(ph) * 1.05, -0.97, 0.97), wR = smoothstep(-0.35, 0.35, cos(ph));   /* above and below her the two sides' skies meet: blended, no seam */
  float m = fract(far * 1.4 - pT * 0.35); m = m < 0.5 ? m * 2.0 : 2.0 - m * 2.0;   /* how far in from the frame's edge: 0 at the edge, 1 a third of the way in */
  vec2 g = vec2(0.98 - 0.34 * m, along * (0.92 - 0.10 * m) + 0.06 * sin(ph * 3.0 + pT * 0.8) * min(far, 1.0));
  vec3 L = her(vec2(-g.x, g.y)), Rt = her(g), own = mix(L, Rt, smoothstep(-0.3, 0.3, q.x / max(length(q), 1e-4)));   /* on the axis itself, both sides alike */
  /* right at her frame each side carries on its own edge, so nothing breaks there; a little out, both sides take the same picture, mirrored about the stage */
  vec3 col = mix(own, 0.5 * (L + Rt), smoothstep(0.0, 0.35, far)) * mix(1.0, 0.62, smoothstep(0.0, 2.2, far));
  /* her own frame comes forward, its edge eased over a few pixels' worth */
  float a = 1.0 - smoothstep(0.9, 1.0, inside); col = mix(col, her(p), a);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`});const w=m.clone();w.uniforms=U;w.side=THREE.DoubleSide;w.clippingPlanes=null;w.clipping=false;w.fragmentShader=WALL+m.fragmentShader.replace("vec3 d = normalize(vD);","vec3 d = normalize(pAt(vD + vec3(0.0, 0.0, -4.0)));");m.userData.wall=w;m.userData.update=t=>{U.pTurn.value=calm?0:t/600*6.2831853;U.pT.value=calm?0:t/40%1e3};m.userData.texture=tex;return m}export function pieceWall(THREE,m,back,scene){const face=back&&back.group&&back.group.getObjectByName("back screen face"),was=[];let on=false;return{on(){if(on||!face)return;on=true;was.push([face,face.material]);face.material=m.userData.wall;scene.traverse(o=>{if(o.isMesh&&Array.isArray(o.material)&&(o.name==="stage door leaf"||o.name==="stage door step")){was.push([o,o.material]);const l=o.material.slice();l[5]=m.userData.wall;o.material=l}});if(back.show)back.show(true)},off(){if(!on)return;on=false;for(const[o,mat]of was.splice(0))o.material=mat}}}
