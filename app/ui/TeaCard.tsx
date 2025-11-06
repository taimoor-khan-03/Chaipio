import ImageCard from "@/components/ImageCard";

const TeaCard = () => {
    const Data = [
        {
            title: "Green Tea",
            description:
                "Nullam dictum molestie quam, nonfeugiat dui eleifend eget.",
            url: "/images/razdel_01.jpg",
        },
        {
            title: "Black Tea",
            description:
                "Nullam dictum molestie quam, nonfeugiat dui eleifend eget.",
            url: "/images/razdel_02.jpg",
        },
        {
            title: "Organic Tea",
            description:
                "Nullam dictum molestie quam, nonfeugiat dui eleifend eget.",
            url: "/images/razdel_03.jpg",
        },
    ];

    return (
        <section className="text-center bg-green-50 px-6 sm:px-10 md:px-16 lg:px-28 xl:px-30 py-20 text-black flex flex-col gap-4 relative overflow-hidden">
            <h1 className="z-0 absolute left-1/2 -translate-x-1/2 text-[15vw] sm:text-8xl md:text-9xl font-bold text-black/5 whitespace-nowrap">
                Assortment 
            </h1>

            <h1 className="text-2xl font-semibold Tcolor relative z-10">
                Our products
            </h1>
            <h1 className="text-5xl font-bold mt-4 relative z-10">
                Ceylon tea assortment
            </h1>
            <p className="relative z-10">
                Integer quis tempor orci. Suspendisse potenti. Interdum et
                malesuada fames ac ante ipsum primis in faucibus.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 mt-10 place-items-center relative z-10">
                {Data.map((detail) => (
                    <ImageCard key={detail.title} {...detail} />
                ))}
            </div>
        </section>
    );
};

export default TeaCard;
