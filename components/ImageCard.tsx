import Image from "next/image";

interface ImageData {
    title: string;
    description: string;
    url: string;
    price?: string;
}
const ImageCard = ({ title, description, url, price }: ImageData) => {
    return (
        <div className="flex flex-col items-center text-center max-w-[220px] sm:max-w-[260px] md:max-w-[300px]">
            <Image
                src={url}
                alt={title}
                width={500}
                height={500}
                className="w-full h-auto object-cover"
            ></Image>

            <div className="bg-white w-full px-4 py-3">
                <h3 className="text-lg sm:text-xl font-semibold text-black mb-2">
                    {title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 mt-1">{description}</p>
                <p className="text-sm sm:text-base Tcolor mt-1">{price}</p>
            </div>
        </div>
    );
};

export default ImageCard;
