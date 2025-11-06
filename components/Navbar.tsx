import Link from "next/link";
import { Search, ShoppingBag, User } from "lucide-react";

const Navbar = () => {
    const iconSize = 24;
    const iconColor = "#88B44E";
    const bolderStrokeWidth = 3;
    return (
        <div className="w-full absolute top-9 max-w-270 flex items-center justify-between z-20 left-1/2 -translate-x-1/2 px-4 md:px-10">
          
            <div className="hidden md:flex flex-row items-center gap-6">
                <Link href="/home" className="text-lg font-semibold Tcolor">
                    Home
                </Link>
                <Link href="/home" className="text-lg font-semibold text-white">
                    About us{" "}
                </Link>
                <Link href="/home" className="text-lg font-semibold text-white">
                    Products
                </Link>
                <Link href="/home" className="text-lg font-semibold text-white">
                    Blog
                </Link>
                <Link href="/home" className="text-lg font-semibold text-white">
                    Contacts
                </Link>
                <Link href="/home" className="text-lg font-semibold text-white">
                    Pages
                </Link>
            </div>

            <div className="flex flex-row gap-4 ml-auto">
                <Search
                    size={iconSize}
                    color={iconColor}
                    strokeWidth={bolderStrokeWidth}
                />
                <ShoppingBag
                    size={iconSize}
                    color={iconColor}
                    strokeWidth={bolderStrokeWidth}
                />
                <User
                    size={iconSize}
                    color={iconColor}
                    strokeWidth={bolderStrokeWidth}
                />
            </div>
        </div>
    );
};

export default Navbar;
