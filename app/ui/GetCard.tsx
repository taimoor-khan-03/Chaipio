import Image from "next/image";
import Link from "next/link";

const GetCard = () => {
    return (
        <>
            <div className="w-full Bgcolor py-6 px-4">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                    {/* Left Text */}
                    <p className="text-white text-center md:text-left text-sm md:max-w-lg">
                        Integer quis tristique orci. Suspendisse potenti.
                        Interdum et malesuada fames ac ante ipsum primis in
                        faucibus.
                    </p>

                    {/* Centered Phone Number */}
                    <div className="flex items-center gap-3 text-white text-xl font-semibold mx-3">
                        <Image
                            src="/images/800.png"
                            alt="/"
                            width={50}
                            height={50}
                        />
                        <span>8-800-520-800</span>
                    </div>

                    {/* Button */}
                    <Link
                        href="/"
                        className="bg-black text-white px-6 py-2 rounded-full font-semibold shadow-md hover:bg-gray-800 transition"
                    >
                        Shop now
                    </Link>
                </div>
            </div>
            <section className=" bg-green-50 px-60 py-20 text-black flex flex-row justify-center relative">
                <div className="max-w-6xl mx-auto  flex flex-col gap-10">
                    <h1 className="text-3xl text-black font-bold ">
                        Tea sorts presentation
                        <br />
                        and products degustation
                    </h1>

                    <p className="text-xl italic max-w-2xs">
                        Integer quis tempor orci. Suspendisse potenti. Interdum
                        et malesuada fames ac ante ipsum primis in faucibus.
                    </p>
                    <Link href='/' className="Bgcolor rounded-4xl text-white max-w-35 text-center font-semibold px-4 py-3 mt-10">Get Now</Link>
                </div>
                <Image src='/images/wooden-cup.jpg' alt="cup" width={500} height={500} className="md: mx-auto">

                </Image>
            </section>
        </>
    );
};

export default GetCard;
