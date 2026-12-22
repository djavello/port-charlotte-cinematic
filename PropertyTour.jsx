import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, Sequence, Easing, interpolate, registerRoot, staticFile, useCurrentFrame} from 'remotion';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import '@fontsource/bodoni-moda/latin-500-italic.css';
import shots from './edit60.json';
const ease=Easing.bezier(.2,.66,.25,1);
const ramp=(f,a,b,easing=ease)=>interpolate(f,[a,b],[0,1],{easing,extrapolateLeft:'clamp',extrapolateRight:'clamp'});
// Scale and position refer to the unaltered source photo in the upper view.
const motion={
 44:[1.12,1.025, .36,.53,.55,.43],
 39:[1.01,1.11, .54,.48,.6,.59],
 6:[1.07,1.01, .32,.47,.48,.48],
 18:[1.04,1.05, .56,.31,.52,.52],
 11:[1.015,1.1, .26,.17,.47,.52]
};
function Pair({s}){
 const f=useCurrentFrame(),n=s.photo;
 const t=ramp(f,0,s.end-s.start-1,Easing.bezier(.31,.2,.62,.91));
 const [a,b,x0,x1,y0,y1]=s.move||motion[n],lerp=(a,b)=>a+(b-a)*t;
 const h=1170,ratio=s.ratio;
 const scale=lerp(a,b),x=lerp(x0,x1),y=lerp(y0,y1);
 const low=s.wide,pan=(low===44||low===11)?1-t:t;
 return <AbsoluteFill>
 <div style={{position:'absolute',width:1080,height:h,overflow:'hidden'}}>
 {[0,1,2].map(k=>{
 const delta=(t-.5)*k,hh=h*(scale+delta*.004),w=hh*ratio;
 const mask=k?'url("'+staticFile('tour'+n+'-'+(k-1)+'.png')+'")':'none';
 return <Img key={k} src={staticFile(n+'.webp')} style={{position:'absolute',width:w,height:'auto',left:0,top:0,transform:'translate3d('+((1080-w)*x+delta*(n===18?3:1.9))+'px,'+((h-hh)*y+delta*(n===44?3:1))+'px,0)',maskImage:mask,maskSize:'100% 100%',maskRepeat:'no-repeat'}}/>
 })}
 </div>
 <div style={{position:'absolute',top:h,width:1080,height:1920-h,overflow:'hidden',borderTop:'3px solid #fff'}}>
 <Img src={staticFile(low+'.webp')} style={{position:'absolute',width:1080,height:'auto',top:'50%',left:0,transformOrigin:'left center',transform:'translateY(-50%) translateY('+((pan-.5)*(low===44?66:12))+'px) scale('+(1.064+.075*pan)+')'}}/>
 </div>
 </AbsoluteFill>
}
const white={color:'white',WebkitTextStroke:'1.5px #114e8087',textShadow:'0 2px 0 #83b8dc, 0 4px 6px #06376048,0 9px 23px #05305b36'};
const serif={fontFamily:'Bodoni Moda',fontWeight:500,fontStyle:'italic'};
const blue={color:'#168dc5',WebkitTextStroke:'1.5px #eaf9ff',textShadow:'0 3px #0c5378,0 6px 11px #03283e42'};
function Text({children,delay=0,style,side=false}){
 const f=useCurrentFrame(),p=ramp(f,delay,delay+13);
 return <div style={{position:'absolute',fontSize:60,fontWeight:600,whiteSpace:'nowrap',letterSpacing:-2,lineHeight:1.14,...white,...style,opacity:ramp(f,delay,delay+6),clipPath:'inset(0 '+(side?100*(1-p):0)+'% '+(side?0:100*(1-p))+'% 0)',padding:'15px 24px 26px',transform:'translate('+((1-p)*(side?-38:0))+'px,'+((1-p)*(side?0:32)-f*.1)+'px)'}}>{children}</div>
}
function Number3D({bedroom=false,children,size,x,y}){
 const f=useCurrentFrame(),t=ramp(f,0,15),shine=ramp(f,5,45,Easing.linear);
 const colors=bedroom?'#bce9ff,#168dc5 28%,#0069ac 55%,#35acf0 76%,#00497c':'#ffffff,#bcdef8 25%,#ffffff 37%,#7fc2ef 58%,#ffffff 82%,#65bceb';
 const text={position:'absolute',left:0,top:0};
 return <div style={{position:'absolute',left:x??(bedroom?84:93),top:y??(bedroom?792:202),fontSize:size??(bedroom?269:246),lineHeight:1.1,fontWeight:700,letterSpacing:-12,opacity:ramp(f,0,7),transform:'translateY('+(34*(1-t)-f*.16)+'px) scale('+(t*.1+.9)+')',transformOrigin:'left top'}}>
 <div style={{...text,color:bedroom?'#003561':'#075585',textShadow:'4px 14px 19px #05386050'}}>{children}</div>
 {[12,9,6,3,0].map(k=><div key={k} style={{...text,transform:'translate('+(k*.55*t)+'px,'+(k*t)+'px)',color:k?(bedroom?'#004372':'#07578d'):'transparent',WebkitTextStroke:k?'3px '+(bedroom?'#003765':'#095889'):'2.5px '+(bedroom?'#d0efff':'#ffffff'),backgroundImage:k?'none':'linear-gradient(153deg,'+colors+')',backgroundSize:'135% 135%',backgroundPosition:(100*shine)+'% '+(75*shine)+'%',backgroundClip:'text',WebkitBackgroundClip:'text',paddingRight:24}}>{children}</div>)}
 </div>
}
function Type({id}){
 if(id===44)return <>
 <Text style={{left:68,top:216,fontSize:67}}>discover</Text>
 <Text delay={3} side style={{left:361,top:180,...serif,fontSize:103}}>stunning</Text>
 <Text delay={6} style={{left:52,top:294,fontSize:151,fontWeight:700,letterSpacing:-8,...blue}}>waterfront</Text>
 <Text delay={10} style={{left:635,top:420,fontSize:114,...serif}}>living</Text>
 </>;
 if(id===39)return <>
 <Text style={{left:60,top:236,...serif,fontSize:104}}>South</Text>
 <Text delay={3} side style={{left:53,top:347,fontSize:156,fontWeight:700,letterSpacing:-8}}>Gulf Cove</Text>
 <Text delay={7} style={{left:70,top:540,fontSize:42,letterSpacing:11}}>FLORIDA</Text>
 </>;
 if(id===6)return <Text delay={2} side style={{left:56,top:245,fontSize:76,...serif,letterSpacing:-1,WebkitTextStroke:'0.8px #fff',textShadow:'0 2px 1px #175989,0 4px 9px #07396088'}}>8124 Tecumseh Circle</Text>;
 if(id===18)return <>
 <Text style={{left:62,top:219,...serif,fontSize:120,color:'#087bb9',textShadow:'0 2px #ffffff,0 4px 6px #03467922',WebkitTextStroke:'1px #075888'}}>Italian</Text>
 <Text delay={4} side style={{left:257,top:335,fontSize:149,fontWeight:700,letterSpacing:-7}}>Design</Text></>;
 return <><Number3D bedroom>5</Number3D><Text delay={4} side style={{left:258,top:897,...serif,fontSize:118,color:'#045e99',WebkitTextStroke:'1px #045e99',textShadow:'0 2px #fff,0 5px 9px #063e702e'}}>bedrooms</Text></>
}
const ink={color:'#034f84',paintOrder:'stroke fill',WebkitTextStroke:'3px #fff',textShadow:'0 2px 0 #fff,0 5px 9px #063e702e'};
const phrase={
 tile:['Porcelain','flooring',735],design:['Italian','design',204],quartz:['Waterfall','quartz',198],
 suite:['Primary','suite',821],canal:['Canal','views',825],closets:['Dual walk-in','closets',218],spaBath:['Spa-inspired','bath',205],
 lanai:['Covered','lanai',211],summer:['Summer','kitchen',204],pool:['Heated','pool',722],spa:['Overflowing','spa',205],
 dock:['Private','dock',200],block:['Concrete block','construction',717],roof:['Metal','roof',196],impact:['Impact-resistant','windows & doors',752]
};
const values={
 bath:['4.5','bathrooms',215,205,418],area:['3,080','SQ FT OF LIVING SPACE',206,205,0],
 entry:['14','FT GRAND ENTRY',775,208,382],ceiling:['12','FT CEILINGS',193,218,361],
 island:['62','SQ FT ISLAND',208,217,382],walk:['60','FT CAPTAIN’S WALK',209,220,368],lift:['10,000','LB BOAT LIFT',205,194,0]
};
function Caption({s}){
 const f=useCurrentFrame(),key=s.title;
 if(!key)return <Type id={s.photo}/>;
 if(key==='end'||key==='address')return null;
 if(values[key]){
  const [num,label,y,size,left]=values[key],small=left!==0,script=key==='bath';
  const count=['area','lift'].includes(key)?Math.round(Number(num.replace(',',''))*ramp(f,0,14)).toLocaleString('en-US'):num;
  return <>
   <Number3D bedroom x={83} y={y} size={size}>{count}</Number3D>
   <Text delay={4} side style={{left:small?left:64,top:y+(script?64:small?110:215),...(script?serif:{}),fontSize:script?92:small?54:60,letterSpacing:script?-2:-1,...ink}}>{label}</Text>
   {key==='area'?<Text delay={24} side style={{left:62,top:817,fontSize:60,letterSpacing:0,...ink}}>5,060 SQ FT TOTAL</Text>:null}
  </>
 }
 const [a,b,y]=phrase[key];
 const bright=['lanai','summer','pool','spa','dock','roof'].includes(key);
 return <>
 <Text style={{left:61,top:y,...serif,fontSize:a.length>12?88:a.length>9?90:112,...(bright?{...white,paintOrder:'stroke fill',WebkitTextStroke:'3px #15457299'}:ink)}}>{a}</Text>
 <Text delay={4} side style={{left:b.length>10?61:123,top:y+(a.length>10?97:114),fontWeight:700,fontSize:b.length>13?93:b.length>10?117:136,letterSpacing:-4,...(bright?{...blue,color:'#066fa7',paintOrder:'stroke fill',WebkitTextStroke:'3px #fff'}:{...white,paintOrder:'stroke fill',WebkitTextStroke:'3px #24547cb8'})}}>{b}</Text>
 </>
}
function Portrait({size}){
 return <div style={{width:size,height:size,borderRadius:'50%',overflow:'hidden',boxShadow:'0 6px 18px #002d5d46',border:'4px solid white',position:'relative'}}>
 <Img src={staticFile('Becy-and-Nathalia-Mato.jpg')} style={{position:'absolute',width:'128%',height:'auto',top:'-0.5%',left:'-11.5%'}}/>
 </div>
}
const logo=staticFile('mato-realty-logo4.webp');
function Welcome(){
 const f=useCurrentFrame(),a=ramp(f,0,14),b=1-ramp(f,115,129);
 return <div style={{display:'flex',alignItems:'center',gap:24,position:'absolute',right:84,top:869,opacity:a*b,transform:'translateY('+(1-a)*28+'px)'}}>
 <Portrait size={206}/><Img src={logo} style={{width:330,filter:'drop-shadow(0 2px 1px #06385b) drop-shadow(0 4px 9px #013559aa)'}}/>
 </div>
}
function Contact(){
 const f=useCurrentFrame(),a=ramp(f,0,13),b=ramp(f,2,18);
 return <AbsoluteFill style={{opacity:a}}>
 <div style={{position:'absolute',top:0,width:1080,height:1173,background:'radial-gradient(ellipse at 20% 10%, #177fb9, #074e85 70%, #043963)',color:'white',textAlign:'center',overflow:'hidden'}}>
 <div style={{display:'flex',alignItems:'center',gap:54,justifyContent:'center',marginTop:226,transform:'translateY('+(1-b)*24+'px)'}}><Portrait size={312}/><Img src={logo} style={{width:460}}/></div>
 <div style={{...serif,fontSize:72,letterSpacing:-2,marginTop:44}}>8124 Tecumseh Circle</div>
 <div style={{fontWeight:500,fontSize:32,letterSpacing:6,marginTop:12}}>PORT CHARLOTTE, FLORIDA</div>
 <div style={{fontSize:48,marginTop:75,fontWeight:500,opacity:b}}>Call to schedule a private tour</div>
 <div style={{fontSize:109,letterSpacing:-3,marginTop:10,fontWeight:700,opacity:b}}>239-259-6286</div>
 </div></AbsoluteFill>
}
function Tour(){
 return <AbsoluteFill style={{fontFamily:'Inter',background:'#fff'}}>
 {shots.map(s=><Sequence key={s.start} from={s.start} durationInFrames={s.end-s.start} name={'Photo '+s.photo}><Pair s={s}/><Caption s={s}/></Sequence>)}
 <Sequence durationInFrames={129}><Welcome/></Sequence>
 <Sequence from={1647}><Contact/></Sequence>
 </AbsoluteFill>
}
registerRoot(()=> <Composition id="Tour" component={Tour} width={1080} height={1920} durationInFrames={1800} fps={30}/>)

