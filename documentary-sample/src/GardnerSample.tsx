import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {Canvas, useFrame} from '@react-three/fiber';
import * as THREE from 'three';

const clamp = {extrapolateLeft:'clamp' as const, extrapolateRight:'clamp' as const};

const City: React.FC<{frame:number}> = ({frame}) => {
  const buildings = Array.from({length:34}, (_,i) => ({
    x:(i-17)*1.42, h:1.2+((i*17)%9)*0.42, w:0.65+((i*7)%4)*0.12
  }));
  return <group visible={frame<190}>
    <mesh position={[0,-3.6,-13]}><planeGeometry args={[70,32]}/><meshBasicMaterial color="#080e19"/></mesh>
    {buildings.map((b,i)=><group key={i} position={[b.x,-2.2,-10-(i%3)*1.5]}>
      <mesh position={[0,b.h/2,0]}><boxGeometry args={[b.w,b.h,0.8]}/><meshStandardMaterial color={i%4===0?"#29364b":"#172235"} roughness={0.95}/></mesh>
      {Array.from({length:Math.floor(b.h*2)},(_,j)=><mesh key={j} position={[0.08-b.w/2,(j+0.5)*0.42,0.42]}><planeGeometry args={[0.09,0.12]}/><meshBasicMaterial color={((i+j)%5===0)?"#e2b878":"#344257"}/></mesh>)}
    </group>)}
    <mesh position={[0,-3.7,-2]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[90,70]}/><meshStandardMaterial color="#080b12" roughness={1}/></mesh>
  </group>;
};

const Museum: React.FC<{frame:number}> = ({frame}) => <group visible={frame>=150 && frame<390} position={[0,-1.6,-5]}>
  <mesh position={[0,1.2,0]}><boxGeometry args={[9,5.2,2.2]}/><meshStandardMaterial color="#b9a88b" roughness={0.8}/></mesh>
  <mesh position={[0,4.0,0]}><boxGeometry args={[9.5,0.35,2.5]}/><meshStandardMaterial color="#d1c2a6"/></mesh>
  <mesh position={[0,4.35,0]}><boxGeometry args={[8.7,0.18,2.35]}/><meshStandardMaterial color="#8c795d"/></mesh>
  {[-3.6,-2.4,-1.2,0,1.2,2.4,3.6].map((x,i)=><group key={i} position={[x,1.2,1.15]}>
    <mesh><cylinderGeometry args={[0.16,0.19,3.7,16]}/><meshStandardMaterial color="#e0d0b2" roughness={0.6}/></mesh>
    <mesh position={[0,1.9,0]}><boxGeometry args={[0.48,0.18,0.5]}/><meshStandardMaterial color="#d5c4a4"/></mesh>
    <mesh position={[0,-1.9,0]}><boxGeometry args={[0.5,0.2,0.55]}/><meshStandardMaterial color="#d5c4a4"/></mesh>
  </group>)}
  <mesh position={[0,0.9,1.18]}><boxGeometry args={[2.1,3.2,0.1]}/><meshStandardMaterial color="#171b23"/></mesh>
  <mesh position={[0,0.9,1.25]}><boxGeometry args={[1.82,2.9,0.08]}/><meshStandardMaterial color="#40382b"/></mesh>
  <mesh position={[0,0.9,1.31]}><boxGeometry args={[1.52,2.58,0.06]}/><meshStandardMaterial color="#090d15"/></mesh>
  <mesh position={[0,0.9,1.36]}><boxGeometry args={[1.24,2.3,0.03]}/><meshStandardMaterial color="#121b2a"/></mesh>
  <mesh position={[0,0.9,1.39]}><boxGeometry args={[0.95,1.95,0.025]}/><meshStandardMaterial color="#1d2938" emissive="#0a101b" emissiveIntensity={0.5}/></mesh>
  <pointLight position={[0,4,4]} intensity={2.5} color="#f4d6a0" distance={12}/>
</group>;

const Gallery: React.FC<{frame:number}> = ({frame}) => <group visible={frame>=350}>
  <mesh position={[0,0,-5]}><boxGeometry args={[18,10,0.6]}/><meshStandardMaterial color="#27302c" roughness={0.92}/></mesh>
  <mesh position={[0,-4.2,0]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[24,18]}/><meshStandardMaterial color="#312a22" roughness={0.85}/></mesh>
  {[-7.2,-4.8,-2.4,0,2.4,4.8,7.2].map((x,i)=><mesh key={i} position={[x,0.2,-4.62]}><boxGeometry args={[0.055,8.4,0.06]}/><meshStandardMaterial color="#bca57e"/></mesh>)}
  <group position={[0,0.35,-4.45]} scale={frame<590?1:1+0.015*Math.sin(frame/8)}>
    <mesh><boxGeometry args={[2.5,3.5,0.18]}/><meshStandardMaterial color="#9e8150" metalness={0.68} roughness={0.28}/></mesh>
    <mesh position={[0,0,0.11]}><boxGeometry args={[2.15,3.15,0.08]}/><meshStandardMaterial color="#c0a16a" metalness={0.7} roughness={0.25}/></mesh>
    <mesh position={[0,0,0.17]}><boxGeometry args={[1.82,2.82,0.035]}/><meshStandardMaterial color="#111916" roughness={0.9}/></mesh>
    <mesh position={[0,0,0.20]}><boxGeometry args={[1.55,2.5,0.02]}/><meshStandardMaterial color="#080d10" roughness={1}/></mesh>
    {[-1.13,1.13].map((x)=><mesh key={x} position={[x,0,0.23]}><boxGeometry args={[0.06,3.34,0.04]}/><meshStandardMaterial color="#d4b77e" metalness={0.72}/></mesh>)}
    {[-1.58,1.58].map((y)=><mesh key={y} position={[0,y,0.23]}><boxGeometry args={[2.42,0.06,0.04]}/><meshStandardMaterial color="#d4b77e" metalness={0.72}/></mesh>)}
  </group>
  <pointLight position={[0,4,1]} intensity={3.8} color="#f5d6a1" distance={15}/>
  <ambientLight intensity={0.5}/>
</group>;

const CameraRig: React.FC<{frame:number}> = ({frame}) => {
  useFrame(({camera}) => {
    const f=frame;
    if(f<150){
      camera.position.set(0,1.5+f*0.003,12-f*0.025);
      camera.lookAt(0,0,-8);
    } else if(f<350){
      const p=(f-150)/200;
      camera.position.set(0,1.8-p*0.4,8-p*8);
      camera.lookAt(0,0.8,-5);
    } else {
      const p=Math.min(1,(f-350)/260);
      camera.position.set(0.15,0.6,5.8-p*2.5);
      camera.lookAt(0,0.3,-4.4);
    }
    camera.updateProjectionMatrix();
  });
  return null;
};

const World: React.FC<{frame:number}> = ({frame}) => <ThreeCanvas width={1920} height={1080} camera={{position:[0,1,12],fov:45,near:0.1,far:100}}>
  <color attach="background" args={['#080b12']}/>
  <fog attach="fog" args={['#080b12',12,42]}/>
  <ambientLight intensity={0.55}/>
  <directionalLight position={[-5,8,5]} intensity={1.3} color="#b8c8e0"/>
  <City frame={frame}/>
  <Museum frame={frame}/>
  <Gallery frame={frame}/>
  <CameraRig frame={frame}/>
</ThreeCanvas>;

const captions = [
  {start:0,end:105,kicker:"BOSTON  ·  MARCH 18, 1990",line:"A quiet night. A museum full of masterpieces."},
  {start:106,end:255,kicker:"THE ISABELLA STEWART GARDNER MUSEUM",line:"Two men arrived claiming to be police officers."},
  {start:256,end:455,kicker:"THIRTEEN WORKS OF ART",line:"Before dawn, the collection had been stolen."},
  {start:456,end:625,kicker:"THE EMPTY FRAME",line:"The paintings were gone. The mystery remained."},
  {start:626,end:720,kicker:"AN UNSOLVED HEIST",line:"THE $500 MILLION GHOST"}
];

export const GardnerSample: React.FC = () => {
  const frame=useCurrentFrame();
  const {fps}=useVideoConfig();
  const active=captions.find(c=>frame>=c.start&&frame<c.end) ?? captions[captions.length-1];
  const fadeIn=interpolate(frame,[active.start,active.start+18],[0,1],clamp);
  const fadeOut=interpolate(frame,[active.end-16,active.end],[1,0],clamp);
  const opacity=Math.min(fadeIn,fadeOut);
  const title=frame>=626;
  const vignette=interpolate(frame,[0,720],[0.38,0.58]);
  return <AbsoluteFill style={{backgroundColor:'#080b12',fontFamily:'Georgia,serif',color:'#f2e9d8'}}>
    <World frame={frame}/>
    <AbsoluteFill style={{pointerEvents:'none',background:'linear-gradient(180deg,rgba(4,7,12,.18) 0%,transparent 38%,rgba(3,5,9,.82) 100%)'}}/>
    <AbsoluteFill style={{pointerEvents:'none',boxShadow:`inset 0 0 220px rgba(0,0,0,${vignette})`}}/>
    <AbsoluteFill style={{justifyContent:'flex-end',padding:'0 9% 9%',opacity,transform:`translateY(${(1-opacity)*18}px)`}}>
      <div style={{fontFamily:'Arial,sans-serif',fontSize:19,letterSpacing:7,color:'#c7a978',marginBottom:24,fontWeight:600}}>{active.kicker}</div>
      <div style={{fontSize:title?76:54,lineHeight:1.12,maxWidth:1450,letterSpacing:title?2:0,textShadow:'0 4px 30px #000'}}>{active.line}</div>
      {title&&<div style={{fontFamily:'Arial,sans-serif',fontSize:16,letterSpacing:6,color:'#c7a978',marginTop:28}}>A DOCUMENTARY RECONSTRUCTION</div>}
    </AbsoluteFill>
    <div style={{position:'absolute',top:48,left:80,fontFamily:'Arial,sans-serif',fontSize:13,letterSpacing:4,color:'rgba(232,220,199,.48)'}}>A FILM ABOUT THE GARDNER HEIST</div>
    <div style={{position:'absolute',right:80,bottom:48,fontFamily:'Arial,sans-serif',fontSize:12,letterSpacing:3,color:'rgba(232,220,199,.42)'}}>1990  /  BOSTON</div>
  </AbsoluteFill>;
};
