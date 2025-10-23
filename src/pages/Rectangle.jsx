import versace from "../assets/versace.svg";
import zara from "../assets/zara.svg";
import gucci from "../assets/gucci.svg";
import prada from "../assets/prada.svg";
import cv from "../assets/Cv.svg";
export default function App() {
  return (
    <div className="flex items-center justify-between w-full px-8 py-8 bg-black">
      <div className="text-white tracking-[0.2em]">
        <img src={versace} alt="PayPal" className="h-10" />
      </div>
      <div className="tracking-wider text-white">
        <img src={zara} alt="PayPal" className="h-10" />
      </div>
      <div className="text-white tracking-[0.15em]">
        <img src={gucci} alt="PayPal" className="h-10" />
      </div>
      <div className="tracking-wider text-white">
        <img src={prada} alt="PayPal" className="h-10" />
      </div>
      <div className="text-white">
        <img src={cv} alt="PayPal" className="h-10" />
      </div>
    </div>
  );
}
