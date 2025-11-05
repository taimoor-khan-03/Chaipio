"use client"
import Image from "next/image";
import Link from "next/link";
import Bar from "@/components/Bar";
import Navbar from "@/components/Navbar";

const HeroSection = () => {
    return (
        <div className="image-stack-container">
            <Image
                src="/images/image1.png"
                alt="background"
                fill={true}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="stacked-image z-1"
                priority
            ></Image>
            <Image
                src="/images/image2.png"
                alt="background"
                fill={true}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="stacked-image z-3"
                priority
            ></Image>

            <Navbar />

            <div className="logo flex flex-col items-center">
                <Image
                    src="/images/logo_01.png"
                    alt="background"
                    fill={true}
                    className="stacked-image z-5"
                    priority
                ></Image>
            </div>
            <div className="text flex flex-col items-center gap-4">
                <h2 className="text-6xl font-bold text-shadow-amber-100 z-20 text-center">
                    Quality tea production
                </h2>
                <h2 className="text-6xl font-bold Tcolor z-20 text-center">
                    from India
                </h2>
                <p className="text-2xl text-shadow-amber-100 z-20 text-center">
                    Integer quis tempor orci. Suspendisse potenti. Interdum et
                    malesuada fames ac ante ipsum primis in faucibus.
                </p>

                <Link href='/about' className="z-20 mt-2 px-6 py-3 Bgcolor text-white rounded-3xl font-bold">Read more</Link>
            </div>
            <Bar />
        </div>
    );
};

export default HeroSection;
