import ImageCard from "@/components/ImageCard";

const ProductCard = () => {
    const Data = [
        {
            title: "An Xi Mao Xie",
            description:
                "Duis et aliquam orci. Vivamus augue quam,sollicitudin quis bibendum quis",
            url: "/images/04.jpg",
            price:"$3.00"
        },
        {
            title: "Phoenix Dan Cong",
            description:
                "Duis et aliquam orci. Vivamus augue quam,sollicitudin quis bibendum quis",
            url: "/images/03.jpg",
            price:"$3.99"
        },
        {
            title: "Dong Ding",
            description:
                "Duis et aliquam orci. Vivamus augue quam,sollicitudin quis bibendum quis",
            url: "/images/02.jpg",
            price:"$1.99"
        },
    ];

    return (
        <section className="text-center bg-green-50 px-60 py-20 text-black flex flex-col gap-4">
            <h1 className="text-9xl font-bold absolute left-1/2 -translate-x-1/2 opacity-4">Products</h1>
            <h1 className="text-2xl font-semibold Tcolor">
                Online store
            </h1>
            <h1 className="text-5xl font-bold mt-4">Popular products</h1>
            <p>
                Integer quis tempor orci. Suspendisse potenti. Interdum et
                malesuada fames ac ante ipsum primis in faucibus.
            </p>
            <div className="flex justify-around mt-10">
                {Data.map((detail) => (
                    <ImageCard key={detail.title} {...detail}/>
                ))}
            </div>
        </section>
    );
};

export default ProductCard ;