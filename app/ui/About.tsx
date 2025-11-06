import FeatureCard from "@/components/FeatureCard";
import { Clock, CreditCard, Truck, Leaf, Badge } from "lucide-react";
import Link from "next/link";

const About = () => {
    const iconColor = "#FFFFFF";
    const green600 = "#88B44E";

    const featuresData = [
        {
            icon: Badge,
            title: "Highest quality",
            description: "integer quis tempor orciSuspendisse potenti.",
            bgColor: green600,
        },
        {
            icon: Clock,
            title: "Fast Delivery",
            description: "Get your order within 30 minutes, guaranteed.",
            bgColor: green600,
        },
        {
            icon: CreditCard,
            title: "Secure Payments",
            description: "We use top-tier encryption for all transactions.",
            bgColor: green600,
        },
        {
            icon: Truck,
            title: "Global Shipping",
            description: "Shipping available to over 50 countries worldwide.",
            bgColor: green600,
        },
        {
            icon: Leaf,
            title: "Wide assortment",
            description: "Integer quis tempor orciSuspendisse potenti",
            bgColor: green600,
        },
    ];

    return (
        <section className="section px-6 sm:px-10 md:px-16 lg:px-28 xl:px-30 py-20 text-black flex flex-col gap-4 sm-w-screen">
            <h1 className="text-2xl font-bold">About company</h1>
            <h1 className="text-5xl font-bold">
                Quality ceylon tea production
            </h1>
            <p>
                Integer quis tempor orci. Suspendisse potenti. Interdum et
                malesuada fames ac ante ipsum primis in faucibus. Quisque
                gravida tempor diam id finibus. Duis non mi augue.
            </p>
            <div className="flex flex-wrap md:flex-nowrap justify-center md:justify-between gap-6 mt-10">
                {featuresData.map((feature) => (
                    <FeatureCard
                        key={feature.title}
                        {...feature}
                        iconColor={iconColor}
                        iconBgColor={feature.bgColor}
                    />
                ))}
            </div>
            <div className="flex justify-around">
                <Link
                    href="/"
                    className="rounded-4xl px-8 py-4 bg-black text-white font-semibold max-w-38 mt-15"
                >
                    Read more
                </Link>
            </div>
        </section>
    );
};

export default About;
