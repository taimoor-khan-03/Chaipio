import Image from "next/image";

export default function TeaFeature() {
    return (
        <section className="w-full sm-w-screen Bgcolor px-6 sm:px-10 md:px-16 lg:px-28 xl:px-40 py-20 relative overflow-hidden flex justify-center">
            <div className="max-w-6xl w-full sm-w-screen grid grid-cols-1 md:grid-cols-2 gap-10 items-center relative">
                {/* Left Text Section */}
                <div className="flex flex-col gap-4">
                    <h1 className="text-3xl md:text-4xl font-bold text-black">
                        Tea is one of the{" "}
                        <span className="py-1">most popular</span> drinks in the
                        world.
                    </h1>

                    <p className="text-white text-lg max-w-md">
                        Tea has a complex positive effect on the body. Daily use
                        of a cup of tea is good for your health.
                    </p>

                    {/* Icons Row */}
                    <div className="grid grid-cols-2 gap-6 mt-6">
                        <div className="flex items-center gap-3">
                            <Image
                                src="/images/brain.png"
                                alt="icon"
                                width={40}
                                height={40}
                            />
                            <span className="text-white text-lg">
                                Improves brain function
                            </span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Image
                                src="/images/life.png"
                                alt="icon"
                                width={40}
                                height={40}
                            />
                            <span className="text-white text-lg">
                                Protects body cells
                            </span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Image
                                src="/images/weight.png"
                                alt="icon"
                                width={40}
                                height={40}
                            />
                            <span className="text-white text-lg">
                                Promotes weight loss
                            </span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Image
                                src="/images/harmful.png"
                                alt="icon"
                                width={40}
                                height={40}
                            />
                            <span className="text-white text-lg">
                                Eliminates harmful substances
                            </span>
                        </div>
                    </div>
                </div>

                {/* Right Image Section */}
                <div className="absolute inset-0 z-0 hidden md:block">
                    <Image
                        src="/images/background.png"
                        alt="background"
                        fill
                        className="object-contain opacity-90"
                    />
                </div>
            </div>
        </section>
    );
}
