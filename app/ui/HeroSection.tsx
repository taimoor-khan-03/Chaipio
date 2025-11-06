"use client";
import Image from "next/image";
import Link from "next/link";
import Bar from "@/components/Bar";
import Navbar from "@/components/Navbar";

const HeroSection = () => {
    return (
        <section className="relative w-full sm-w-screen min-h-screen md:min-h-[120vh] 2xl:min-h-[85vh] overflow-visible">

            <div className="absolute inset-0 -z-10">
                <Image
                    src="/images/image1.png"
                    alt="background"
                    fill
                    className="object-cover brightness-[0.55]"
                    priority
                />

                <Image
                    src="/images/image2.png"
                    alt="overlay"
                    fill
                    className="object-cover opacity-70 mix-blend-overlay"
                    priority
                />
            </div>

            
            <Navbar />

            
            <div className="
                absolute top-[15%]
                md:top-24 lg:top-28 xl:top-32
                left-1/2 -translate-x-1/2 z-20
                w-24 sm:w-32 md:w-38 lg:w-43
            ">
                <Image
                    src="/images/logo_01.png"
                    alt="logo"
                    width={300}
                    height={300}
                    className="object-contain"
                />
            </div>

            {/* ✅ Hero Content */}
            <div className="
                absolute 
                top-[55%] md:top-[50%] lg:top-[52%] 2xl:top-[40%]
                left-1/2 -translate-x-1/2 -translate-y-1/2
                w-full max-w-[850px] 
                px-4 sm:px-6 
                text-center z-30
            ">
                <h2 className="
                    text-3xl sm:text-4xl md:text-5xl lg:text-6xl 
                    font-extrabold text-white drop-shadow leading-tight
                ">
                    Quality tea production
                </h2>

                <h2 className="
                    text-3xl sm:text-4xl md:text-5xl lg:text-6xl 
                    font-extrabold Tcolor drop-shadow leading-tight mt-1
                ">
                    from India
                </h2>

                <p className="
                    text-sm sm:text-base md:text-lg lg:text-xl 
                    text-gray-100 mt-4 leading-relaxed drop-shadow
                ">
                    Integer quis tempor orci. Suspendisse potenti. Interdum et malesuada
                    fames ac ante ipsum primis in faucibus.
                </p>

                <Link
                    href="/about"
                    className="
                        mt-5 inline-block
                        px-5 sm:px-6 md:px-8 
                        py-2 sm:py-3 
                        bg-[#88B44E] text-white 
                        rounded-full font-semibold
                        text-sm sm:text-base md:text-lg
                        hover:bg-[#76A246] transition shadow-lg
                    "
                >
                    Read more
                </Link>
            </div>

            {/* ✅ Bottom Bar – visible only on md+ */}
            <div
                className="
                    hidden md:flex 
                    absolute bottom-10
                    left-1/2 -translate-x-1/2
                    w-full max-w-[1100px] px-4 z-40
                "
            >
                <Bar />
            </div>

        </section>
    );
};

export default HeroSection;

