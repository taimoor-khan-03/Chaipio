import Footer from "@/components/Footer";
import Image from "next/image";
import {
    Instagram,
    Facebook,
    Twitter,
    Linkedin,
    Mail,
    Phone,
} from "lucide-react";

const Section = () => {
    return (
        <>
            {/* ✅ Top Follow Section */}
            <div className="w-full px-6 sm:px-10 md:px-16 lg:px-28 xl:px-40 py-16 sm-w-screen">
                <div className="flex flex-col md:flex-row items-center justify-between mx-auto max-w-7xl gap-6">

                    {/* Logo */}
                    <Image
                        src="/images/logo_04.png"
                        alt="logo"
                        width={130}
                        height={130}
                    />

                    {/* Social icons */}
                    <div className="flex items-center gap-4">
                        <h1 className="font-bold">Follow us</h1>

                        <div className="Bgcolor w-10 h-10 sm:w-12 sm:h-12 rounded-full flex justify-center items-center">
                            <Instagram />
                        </div>
                        <div className="Bgcolor w-10 h-10 sm:w-12 sm:h-12 rounded-full flex justify-center items-center">
                            <Facebook />
                        </div>
                        <div className="Bgcolor w-10 h-10 sm:w-12 sm:h-12 rounded-full flex justify-center items-center">
                            <Linkedin />
                        </div>
                        <div className="Bgcolor w-10 h-10 sm:w-12 sm:h-12 rounded-full flex justify-center items-center">
                            <Twitter />
                        </div>
                    </div>
                </div>
            </div>

            {/* ✅ Footer Grid Section */}
            <div className="w-full py-16 px-6 sm:px-10 md:px-16 lg:px-20 ">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 text-white">

                    {/* About */}
                    <div className="flex flex-col gap-4">
                        <h1 className="Tcolor text-3xl font-semibold">About us</h1>

                        <p className="text-gray-300 leading-relaxed">
                            Address: 21 Newstreet, <br />
                            Chaitan town, India, 109-74
                        </p>

                        <div className="flex flex-col gap-3 text-gray-300">
                            <div className="flex items-center gap-3">
                                <Phone className="Tcolor" />
                                <span>+700800-50-800</span>
                            </div>

                            <div className="flex items-center gap-3">
                                <Mail className="Tcolor" />
                                <span>manager@chaitan.md</span>
                            </div>
                        </div>
                    </div>

                    {/* Explore */}
                    <div className="flex flex-col gap-4">
                        <h1 className="Tcolor text-3xl font-semibold">Explore</h1>
                        <ul className="flex flex-col gap-2 text-gray-300">
                            <li>Home</li>
                            <li>About us</li>
                            <li>Gallery</li>
                            <li>Contacts</li>
                            <li>Blog</li>
                            <li>Products</li>
                            <li>Pages</li>
                        </ul>
                    </div>

                    {/* Recent News */}
                    <div className="flex flex-col gap-6">
                        <h1 className="Tcolor text-3xl font-semibold">Recent News</h1>

                        <div className="flex gap-4">
                            <Image
                                src="/images/blog_01.jpg"
                                width={80}
                                height={80}
                                className="rounded-lg"
                                alt="news"
                            />
                            <div className="flex flex-col">
                                <span className="Tcolor text-sm">February 21, 2018</span>
                                <p className="text-gray-300">
                                    3 ways how to test natural Indian tea
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <Image
                                src="/images/blog_02.jpg"
                                width={80}
                                height={80}
                                className="rounded-lg"
                                alt="news"
                            />
                            <div className="flex flex-col">
                                <span className="Tcolor text-sm">February 21, 2018</span>
                                <p className="text-gray-300">
                                    Results of international tea conference ‘18
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
};

export default Section;
