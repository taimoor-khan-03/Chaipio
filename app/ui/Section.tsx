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
            <div className="w-full px-30 py-10">
                <div className="flex items-center justify-between mx-auto max-w-7xl">
                    <Image
                        src="/images/logo_04.png"
                        alt="logo"
                        width={130}
                        height={130}
                    ></Image>
                    <div className="flex items-center gap-4">
                        <h1 className="text-center font-bold">Follow us</h1>
                        <div className="Bgcolor w-15 h-15 rounded-full flex justify-center items-center">
                            <Instagram></Instagram>
                        </div>
                        <div className="Bgcolor w-15 h-15 rounded-full flex justify-center items-center">
                            <Facebook></Facebook>
                        </div>{" "}
                        <div className="Bgcolor w-15 h-15 rounded-full flex justify-center items-center">
                            <Linkedin></Linkedin>
                        </div>{" "}
                        <div className="Bgcolor w-15 h-15 rounded-full flex justify-center items-center">
                            <Twitter></Twitter>
                        </div>
                    </div>
                </div>
            </div>

            <div className="w-full py-16 px-20">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 text-white">
                    {/* About us */}
                    <div className="flex flex-col gap-4">
                        <h1 className="Tcolor text-3xl font-semibold">
                            About us
                        </h1>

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
                        <h1 className="Tcolor text-3xl font-semibold">
                            Explore
                        </h1>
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
                        <h1 className="Tcolor text-3xl font-semibold">
                            Recent News
                        </h1>

                        {/* News item 1 */}
                        <div className="flex gap-4">
                            <Image
                                src="/images/blog_01.jpg"
                                width={80}
                                height={80}
                                className="rounded-lg"
                                alt="news"
                            />
                            <div className="flex flex-col">
                                <span className="Tcolor text-sm">
                                    February 21, 2018
                                </span>
                                <p className="text-gray-300">
                                    3 ways how to test natural Indian tea
                                </p>
                            </div>
                        </div>

                        {/* News item 2 */}
                        <div className="flex gap-4">
                            <Image
                                src="/images/blog_02.jpg"
                                width={80}
                                height={80}
                                className="rounded-lg"
                                alt="news"
                            />
                            <div className="flex flex-col">
                                <span className="Tcolor text-sm">
                                    February 21, 2018
                                </span>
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
