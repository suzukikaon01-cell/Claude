// Rigid skins for articulated avatars. Keep the animation objects intact. Their
// world matrices, visible flags and animated materials travel in six RGBA texels
// per part. Transparent meshes retain Three's normal depth sorting.
import * as T from 'three';

const stride = 24;
function eligible(o) {
  const m=o.material;
  return o.isMesh && !o.isSkinnedMesh && !o.isInstancedMesh && o.layers.mask===1 &&
    m?.isMeshStandardMaterial && !m.transparent && !m.map && !m.vertexColors &&
    m.side===T.FrontSide && !o.geometry.morphAttributes.position &&
    o.geometry.getAttribute('position') && !o.geometry.attributes.position.isInterleavedBufferAttribute;
}

// Inset the flat faces of a box, then join them with 12 bevels and 8 corner
// caps. Compute winding from the face centre so mirrored parts light equally.
const bevels=new Map();
function bevel(g){
  const p=g.parameters;
  if(!g.isBufferGeometry||g.type!=='BoxGeometry'||!p||g.attributes.position.version||
    g.attributes.position.count!==24||Math.min(p.width,p.height,p.depth)<1.9)return;
  const key=[p.width,p.height,p.depth].join('/');
  if(bevels.has(key))return bevels.get(key);
  const r=[p.width/2,p.height/2,p.depth/2],d=Math.min(2.9,Math.min(...r)*.46),verts=[];
  const pt=(a,mask)=>r.map((x,i)=>(x-(i===a?0:d))*(mask&(1<<i)?1:-1));
  function tri(x,y,z){
    const a=new T.Vector3(...x),b=new T.Vector3(...y),c=new T.Vector3(...z);
    if(b.sub(a).cross(c.sub(a)).dot(a)>0)verts.push(...x,...y,...z);else verts.push(...x,...z,...y);
  }
  function quad(a,b,c,d){tri(a,b,c);tri(c,d,a)}
  for(let i=0;i<3;i++){
    const j=(i+1)%3,k=(i+2)%3;
    for(const m of [0,1<<i])quad(pt(i,m),pt(i,m^1<<j),pt(i,m^1<<j^1<<k),pt(i,m^1<<k));
    for(let m=0;m<8;m++)if(!(m&1<<k))quad(pt(i,m),pt(j,m),pt(j,m^1<<k),pt(i,m^1<<k));
  }
  for(let m=0;m<8;m++)tri(pt(0,m),pt(1,m),pt(2,m));
  const attr=new T.Float32BufferAttribute(verts,3);bevels.set(key,attr);return attr;
}
export function packRig(root,sculpt=true){
  const parts=[],positions=[],slots=[],indices=[];
  root.traverse(o=>{
    if(!eligible(o))return;
    const g=o.geometry,profile=sculpt&&bevel(g),p=profile||g.attributes.position,idx=profile?null:g.index;
    const first=slots.length;
    for(let i=0;i<p.count;i++){positions.push(p.getX(i),p.getY(i),p.getZ(i));slots.push(parts.length)}
    if(idx){for(let i=0;i<idx.count;i++)indices.push(first+idx.getX(i))}
    else for(let i=0;i<p.count;i++)indices.push(first+i);
    parts.push(o);
  });
  if(parts.length<3)return;
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geo.setAttribute('jointId',new T.Float32BufferAttribute(slots,1));
  geo.setIndex(indices);
  const table=new Float32Array(parts.length*stride),tex=new T.DataTexture(table,6,parts.length,T.RGBAFormat,T.FloatType);
  tex.needsUpdate=true;
  const mat=new T.MeshStandardMaterial({flatShading:true});
  mat.onBeforeCompile=s=>{
    s.uniforms.partTable={value:tex};
    const vary='varying vec4 tintRough; varying vec4 lightMetal;\n';
    s.vertexShader=vary+'uniform highp sampler2D partTable; attribute float jointId;\n'+s.vertexShader.replace('#include <begin_vertex>',`
      int j=int(jointId);
      mat4 pose=mat4(texelFetch(partTable,ivec2(0,j),0),texelFetch(partTable,ivec2(1,j),0),
                     texelFetch(partTable,ivec2(2,j),0),texelFetch(partTable,ivec2(3,j),0));
      tintRough=texelFetch(partTable,ivec2(4,j),0);
      lightMetal=texelFetch(partTable,ivec2(5,j),0);
      vec3 transformed=(pose*vec4(position,1.)).xyz;
    `);
    s.fragmentShader=vary+s.fragmentShader
     .replace('#include <color_fragment>','diffuseColor.rgb = tintRough.rgb; totalEmissiveRadiance = lightMetal.rgb;')
     .replace('#include <roughnessmap_fragment>','float roughnessFactor=tintRough.a;')
     .replace('#include <metalnessmap_fragment>','float metalnessFactor=lightMetal.a;');
  };
  const draw=new T.Mesh(geo,mat);
  draw.frustumCulled=false;draw.matrixAutoUpdate=false;draw.matrixWorldAutoUpdate=false;
  // The palette uses absolute world coordinates. Leave the proxy at identity.
  for(const o of parts)o.layers.set(2);
  return {
    draw,parts:parts.length,owns:new Set(parts),
    update(){
      if(!root.visible||!root.parent){draw.visible=false;return}
      draw.visible=true;
      for(let i=0;i<parts.length;i++){
        const o=parts[i],m=o.material,k=i*stride;
        // A stealth swap must immediately hand rendering back to the transparent pass.
        o.layers.mask=m.transparent?1:4;
        let parent=o;
        while(parent&&parent!==root&&parent.visible)parent=parent.parent;
        if(parent!==root||m.transparent){table.fill(0,k,k+16);continue}
        table.set(o.matrixWorld.elements,k);
        table[k+16]=m.color.r;table[k+17]=m.color.g;table[k+18]=m.color.b;table[k+19]=m.roughness;
        const f=m.emissiveIntensity;
        table[k+20]=m.emissive.r*f;table[k+21]=m.emissive.g*f;table[k+22]=m.emissive.b*f;table[k+23]=m.metalness;
      }
      tex.needsUpdate=true;
    },
    dispose(){draw.removeFromParent();geo.dispose();tex.dispose();mat.dispose();for(const o of parts)o.layers.set(0)}
  };
}
