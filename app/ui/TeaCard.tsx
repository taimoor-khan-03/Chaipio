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
        <section className="text-center bg-green-50 px-60 py-20 text-black flex flex-col gap-4">
            <h1 className="text-9xl font-bold absolute left-1/2 -translate-x-1/2 opacity-4">Assortment</h1>
            <h1 className="text-2xl font-semibold Tcolor">
                Our products
            </h1>
            <h1 className="text-5xl font-bold mt-4">Ceylon tea assortment</h1>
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

export default TeaCard;
