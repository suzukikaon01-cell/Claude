// 服务器上没有网页。这里给对战逻辑一套空的页面接口：界面调用都落空，只留下计算。
const noop=()=>{};
function element(){
 const el={value:'normal',style:{setProperty:noop,removeProperty:noop},dataset:{},textContent:'',innerHTML:'',disabled:false,
  classList:{add:noop,remove:noop,toggle:noop,contains:()=>true},addEventListener:noop,removeEventListener:noop,setAttribute:noop,getAttribute:()=>null,removeAttribute:noop,
  setPointerCapture:noop,hasPointerCapture:()=>false,insertAdjacentHTML:noop,appendChild:noop,remove:noop,contains:()=>false,closest:()=>null,blur:noop,focus:noop,click:noop,
  getBoundingClientRect:()=>({width:1024,height:768,left:0,top:0,right:1024,bottom:768}),getContext:()=>canvas2d,querySelector:()=>element.shared,querySelectorAll:()=>[]};
 el.firstElementChild={style:el.style};el.parentElement=null;return el;
}
const gradient={addColorStop:noop},pixels=(w,h)=>({data:new Uint8ClampedArray(4*Math.max(1,(w|0)*(h|0)))}),canvas2d=new Proxy({createImageData:pixels,getImageData:(x,y,w,h)=>pixels(w,h),measureText:t=>({width:String(t).length*8})},{get:(o,k)=>k in o?o[k]:k.startsWith?.('create')?()=>gradient:noop,set:(o,k,v)=>(o[k]=v,true)});
element.shared=element();
export function createWindow({now=()=>0,runes=true}={}){
 const els=new Map,store={getItem:()=>null,setItem:noop,removeItem:noop};
 const document={documentElement:{dataset:{}},head:element(),body:element(),hidden:false,getElementById:id=>{let e=els.get(id);if(!e)els.set(id,e=element());return e},querySelector:()=>null,querySelectorAll:()=>[],addEventListener:noop,removeEventListener:noop,createElement:()=>element()};
 const window={document,location:{hostname:'server',search:'',reload:noop},sessionStorage:store,localStorage:store,performance:{now},requestAnimationFrame:noop,cancelAnimationFrame:noop,alert:noop,navigator:{maxTouchPoints:0,userAgent:'server'},matchMedia:()=>({matches:false,addEventListener:noop}),Image:undefined,AudioContext:undefined,devicePixelRatio:1,setTimeout:()=>0,clearTimeout:noop,setInterval:()=>0,clearInterval:noop,addEventListener:noop,removeEventListener:noop,console};
 window.window=window;return window;
}
