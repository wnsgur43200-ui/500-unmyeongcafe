'use client';
import { useState } from "react";

export default function HomePage() {
  const [clicked, setClicked] = useState(false);
  return (
    <div style={{background:"#0B1D3A", color:"white", minHeight:"100vh", padding:"24px", textAlign:"center"}}>
      <img src="/500-logo.png" style={{width:"200px"}} />
      <h1>500운명카페</h1>
      <button onClick={()=>setClicked(true)}>사주 해석하기</button>
      {clicked && (
        <button onClick={()=>alert("전체 사주 해석에는 인생운, 재물운, 직업운이 포함됩니다.")}>
          500원에 내 인생사주 확인하기
        </button>
      )}
    </div>
  );
}
