import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Download } from "lucide-react";
export default function QR({ url, name }) {
  const [src, setSrc] = useState("");
  useEffect(() => { if (url) QRCode.toDataURL(url, { width: 600, margin: 2, color: { dark: "#554247", light: "#FFF9F2" } }).then(setSrc).catch(() => setSrc("")); }, [url]);
  if (!url) return <p className="ph">Add mapsUrl in weddingConfig.js</p>;
  return (<div className="flex flex-col items-center gap-2">
    {src ? <img src={src} alt={`QR code for ${name} location`} width="168" height="168" className="bg-ivory p-2 rounded-lg border border-gold shadow-sm" /> : <div className="w-[168px] h-[168px]" />}
    <span className="text-xs tracking-widest text-mute">SCAN TO FIND LOCATION</span>
    {src && <a className="btn alt" download={`${name.replace(/\W+/g, "-")}-location-qr.png`} href={src}><Download size={16} />Download QR</a>}
  </div>);
}
