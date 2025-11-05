import Link from "next/link"
import { Search, ShoppingBag, User } from "lucide-react"

const Navbar = () => {
  const iconSize = 24;
  const iconColor = "#88B44E";
  const bolderStrokeWidth = 3;
  return (
    <div className="w-full absolute top-9 max-w-270 flex flex-row items-center justify-between z-20 left-1/2 -translate-x-1/2 px-10">
        <Link href="/home" className="text-xl font-semibold Tcolor">Home</Link>
        <Link href="/home" className="text-xl font-semibold text-white">About us </Link>
        <Link href="/home" className="text-xl font-semibold text-white">Products</Link>
        <Link href="/home" className="text-xl font-semibold text-white">Blog</Link>
        <Link href="/home" className="text-xl font-semibold text-white">Contacts</Link>
        <Link href="/home" className="text-xl font-semibold text-white">Pages</Link>

        <div className="flex flex-row gap-5">
          <Search size={iconSize} color={iconColor} strokeWidth={bolderStrokeWidth}/>
          <ShoppingBag size={iconSize} color={iconColor}strokeWidth={bolderStrokeWidth}/>
          <User size={iconSize} color={iconColor}strokeWidth={bolderStrokeWidth}/>
        </div>
    </div>
  )
}

export default Navbar