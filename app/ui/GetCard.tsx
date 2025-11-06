import Image from "next/image";
import Link from "next/link";

const GetCard = () => {
    return (
        <>
            
            <div className="w-full Bgcolor py-20 px-6 sm:px-10 md:px-16 lg:px-28 xl:px-40 sm-w-screen">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                    
                    <p className="text-white text-center md:text-left text-sm md:max-w-lg">
                        Integer quis tristique orci. Suspendisse potenti.
                        Interdum et malesuada fames ac ante ipsum primis in
                        faucibus.
                    </p>

                    <div className="flex items-center gap-3 text-white text-xl font-semibold">
                        <Image src="/images/800.png" alt="/" width={50} height={50} />
                        <span>8-800-520-800</span>
                    </div>

                    <Link
                        href="/"
                        className="bg-black text-white px-6 py-2 rounded-full font-semibold shadow-md hover:bg-gray-800 transition"
                    >
                        Shop now
                    </Link>
                </div>
            </div>

            
            <section className="bg-green-50 px-6 sm-w-screen sm:px-10 md:px-16 lg:px-28 xl:px-40 py-20 text-black flex flex-col md:flex-row items-center gap-10 relative justify-center">
                
                
                <div className="w-full md:w-1/2 flex flex-col gap-6 text-center md:text-left">
                    <h1 className="text-3xl md:text-4xl font-bold">
                        Tea sorts presentation
                        <br />
                        and products degustation
                    </h1>

                    <p className="text-lg italic max-w-md mx-auto md:mx-0">
                        Integer quis tempor orci. Suspendisse potenti. Interdum
                        et malesuada fames ac ante ipsum primis in faucibus.
                    </p>

                    <Link 
                        href='/' 
                        className="Bgcolor rounded-full text-white w-full md:w-40 text-center font-semibold px-4 py-3"
                    >
                        Get Now
                    </Link>
                </div>

                
                <Image 
                    src='/images/wooden-cup.jpg' 
                    alt="cup" 
                    width={500} 
                    height={500} 
                    className="w-full max-w-sm md:max-w-md lg:max-w-lg mx-auto md:mx-0 rounded-3xl"
                />
            </section>
        </>
    );
};

export default GetCard;
