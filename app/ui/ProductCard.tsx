import ImageCard from "@/components/ImageCard";

const ProductCard = () => {
    const Data = [
        {
            title: "An Xi Mao Xie",
            description:
                "Duis et aliquam orci. Vivamus augue quam,sollicitudin quis bibendum quis",
            url: "/images/04.jpg",
            price: "$3.00",
        },
        {
            title: "Phoenix Dan Cong",
            description:
                "Duis et aliquam orci. Vivamus augue quam,sollicitudin quis bibendum quis",
            url: "/images/03.jpg",
            price: "$3.99",
        },
        {
            title: "Dong Ding",
            description:
                "Duis et aliquam orci. Vivamus augue quam,sollicitudin quis bibendum quis",
            url: "/images/02.jpg",
            price: "$1.99",
        },
    ];

    return (
        <section className="text-center bg-green-50 px-6 sm:px-10 md:px-16 lg:px-28 xl:px-30 py-20 text-black flex flex-col gap-4 relative overflow-hidden">
            <h1 className="z-0 absolute left-1/2 -translate-x-1/2 text-[15vw] sm:text-8xl md:text-9xl font-bold text-black/5 whitespace-nowrap">
                Products
            </h1>
            <h1 className="text-2xl font-semibold Tcolor relative z-10">
                Online store
            </h1>
            <h1 className="text-6xl font-bold mt-4 relative z-10">
                Popular products
            </h1>
            <p className="relative z-10">
                Integer quis tempor orci. Suspendisse potenti. Interdum et
                malesuada fames ac ante ipsum primis in faucibus.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 mt-10 place-items-center">
                {Data.map((detail) => (
                    <ImageCard key={detail.title} {...detail} />
                ))}
            </div>
        </section>
    );
};

export default ProductCard;
