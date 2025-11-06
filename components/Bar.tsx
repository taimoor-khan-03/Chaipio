"use client";
import Image from "next/image";

const Bar = () => {
  return (
    <div className="flex flex-col md:flex-row items-center gap-4 md:gap-0 w-full max-w-[1100px] px-4">
      
      <div className="frame md:rounded-full round-left flex items-center gap-3 p-4 md:p-6 w-full md:w-auto justify-center md:justify-start h-full">
        <Image src="/images/service-icon-1.png" width={64} height={64} alt="Free delivery" />
        <div className="flex flex-col leading-tight">
          <h3 className="text-lg font-bold text-gray-900">Free delivery</h3>
          <span className="text-lg font-semibold Tcolor">services</span>
        </div>
      </div>

      <div className="article1 flex items-center gap-3 p-4 md:p-6 w-full md:w-auto justify-center md:justify-start h-full">
        <Image src="/images/service-icon-2.png" width={64} height={64} alt="customer support" />
        <div className="flex flex-col leading-tight">
          <h3 className="text-lg font-bold text-amber-50">Profesional</h3>
          <span className="text-lg font-semibold Tcolor">customer support</span>
        </div>
      </div>

      <div className="frame md:rounded-full round-right flex items-center gap-3 p-4 md:p-6 w-full md:w-auto justify-center md:justify-start h-full">
        <Image src="/images/service-icon-3.png" width={64} height={64} alt="payments" />
        <div className="flex flex-col leading-tight">
          <h3 className="text-lg font-bold text-gray-900">Online store</h3>
          <span className="text-lg font-semibold Tcolor">and payments</span>
        </div>
      </div>

    </div>
  );
};

export default Bar;

