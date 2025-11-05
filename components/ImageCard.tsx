import Image from "next/image";

interface ImageData {
    title: string;
    description: string;
    url: string;
    price: string;
}
const ImageCard = ({ title, description, url, price }: ImageData) => {
    return (
        <div className="flex flex-col items-center text-center max-w-xs">
            <div className="mx-3">
                <Image
                    src={url}
                    alt={title}
                    width={200}
                    height={100}
                    className="w-full"
                ></Image>
                <div className="bg-white bottom-0.1 w-full max-w-3xs px-4 py-3">
                    <h3 className="text-lg font-semibold text-black mb-2">
                        {title}
                    </h3>
                    <p className="text-sm text-gray-600">{description}</p>
                    <p className="text-sm Tcolor">{price}</p>
                </div>
            </div>
        </div>
    );
};

export default ImageCard;
