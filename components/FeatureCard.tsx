import React from "react";
import { Clock, CreditCard, Truck, LucideIcon } from "lucide-react";

interface FeatureData {
    icon: LucideIcon;
    title: string;
    description: string;
    bgColor: string;
}

interface FeatureCardProps extends FeatureData {
    iconColor: string;
    iconBgColor: string;
}
const FeatureCard = ({
    icon: Icon,
    title,
    bgColor,
    description,
    iconColor,
}: FeatureCardProps) => {
    return (
        <div className="flex flex-col items-center text-center max-w-xs">
            <div
                className="w-20 h-20 rounded-full flex justify-center items-center mb-4"
                style={{ backgroundColor: bgColor }}
            >
                <Icon size={24} color={iconColor} strokeWidth={2.5} />
            </div>

            <h3 className="text-lg font-semibold text-black mb-2">{title}</h3>
            <p className="text-sm text-gray-600">{description}</p>
        </div>
    );
};

export default FeatureCard;
