"use client";
import Image from "next/image";

const Bar = () => {
    return (
        <div className="absolute bottom-25 left-1/2 -translate-x-1/2 z-20 flex flex-row max-w-300">
            <div className="frame round-left">
                <div className="w-16 h-16 flex items-center justify-center">
                    <Image
                        src="/images/service-icon-1.png"
                        width={64}
                        height={64}
                        alt="Free delivery"
                    />
                </div>
                <div className="flex flex-col leading-tight">
                    <h3 className="text-xl font-bold text-gray-900">
                        Free delivery
                    </h3>
                    <span className="text-xl font-semibold Tcolor">
                        services
                    </span>
                </div>
            </div>

            <div className="article1">
                <div className="w-16 h-16 flex items-center justify-center">
                    <Image
                        src="/images/service-icon-2.png"
                        width={64}
                        height={64}
                        alt="customer support"
                    />
                </div>
                <div className="flex flex-col leading-tight">
                    <h3 className="text-xl font-bold text-amber-50">
                        Profesional
                    </h3>
                    <span className="text-xl font-semibold Tcolor">
                        customer support
                    </span>
                </div>
            </div>

            <div className="frame round-right">
                <div className="w-16 h-16 flex items-center justify-center">
                    <Image
                        src="/images/service-icon-3.png"
                        width={60}
                        height={60}
                        alt="payments"
                    />
                </div>
                <div className="flex flex-col leading-tight">
                    <h3 className="text-xl font-bold text-gray-900">
                        Online store
                    </h3>
                    <span className="text-xl font-semibold Tcolor">
                        and payments
                    </span>
                </div>
            </div>
        </div>
    );
};

export default Bar;
