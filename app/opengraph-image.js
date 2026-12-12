import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Muhammed Nabeel, Document Controller & PRO in Abu Dhabi";
export default function Image() {
  return new ImageResponse(
    (<div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",justifyContent:"space-between",background:"#eef1f4",padding:72,color:"#0e1726"}}>
      <div style={{fontSize:34,color:"#2b44ff",fontWeight:700}}>Abu Dhabi, UAE</div>
      <div style={{display:"flex",flexDirection:"column"}}>
        <div style={{fontSize:110,fontWeight:800,lineHeight:1}}>Muhammed Nabeel</div>
        <div style={{fontSize:50,marginTop:20}}>Document Controller & PRO</div>
      </div>
      <div style={{display:"flex",alignSelf:"flex-start",border:"6px solid #d92d3a",color:"#d92d3a",fontSize:44,fontWeight:800,padding:"6px 24px",transform:"rotate(-4deg)"}}>APPROVED</div>
    </div>), size);
}
