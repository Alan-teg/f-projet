import heroImage from "../assets/images/hero.png";

export default function App() {
  return (
    <div className="min-h-screen bg-[#F2F0F1] flex items-center">
      <div className="w-full max-w-[1440px] mx-auto">
        <div className="relative grid items-start grid-cols-1 lg:grid-cols-2">
          {/* Left Column - Text Content */}
          <div className="flex flex-col justify-center px-8 py-16 lg:px-16 lg:py-24">
            {/* Main Title */}
            <h1 className="font-extrabold text-[64px] lg:text-[64px] leading-[1.1] tracking-tight text-black mb-6">
              FIND CLOTHES<br />
              THAT MATCHES<br />
              YOUR STYLE
            </h1>
            
            {/* Description */}
            <p className="text-[16px] text-black/60 mb-8 max-w-[545px] leading-relaxed">
              Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.
            </p>
            
            {/* Button */}
            <div className="mb-12">
              <button className="bg-black text-white px-14 py-4 rounded-full text-[16px] hover:bg-black/90 transition-colors">
                Shop Now
              </button>
            </div>
            
            {/* Statistics */}
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <div>
                <div className="text-[40px] text-black mb-1">200+</div>
                <p className="text-[14px] text-black/60">International Brands</p>
              </div>
              <div className="w-px h-12 bg-black/10"></div>
              <div>
                <div className="text-[40px] text-black mb-1">2,000+</div>
                <p className="text-[14px] text-black/60">High-Quality Products</p>
              </div>
              <div className="w-px h-12 bg-black/10"></div>
              <div>
                <div className="text-[40px] text-black mb-1">30,000+</div>
                <p className="text-[14px] text-black/60">Happy Customers</p>
              </div>
            </div>
          </div>
          
          {/* Right Column - Image with decorative elements */}
          <div className="relative h-[600px] lg:h-[663px]">
            {/* Main Image */}
            <div className="absolute top-0 right-0 flex items-start justify-end w-full h-full">
              <img 
                src={heroImage} 
                alt="heroImage" 
                className="object-cover object-top w-full h-full"
              />
            </div>
            
            
          </div>
        </div>
      </div>
    </div>
  );
}
