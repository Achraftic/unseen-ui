import { Button } from "@/components/ui/button";
import Image from "next/image";

const image = [
    "https://images.unsplash.com/photo-1488161628813-04466f872be2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
]

export interface CardRecord {
    id: string;
    title: string;
    subtitle?: string;
    description?: string;
    image?: string;
    price?: number; // cents
    currency?: string;
    rating?: number; // 0-5
    reviews?: number;
    tags?: string[];
    category?: string;
    isActive: boolean;
    createdAt: string; // ISO
    updatedAt: string; // ISO
    metadata?: Record<string, unknown>;
    extras?: Array<{ name: string; value: string | number | boolean }>;
}


// Single explicit "card one" record
export const cardOne: CardRecord = {
    id: 'card_001',
    title: 'Solar Explorer Backpack',
    subtitle: 'All-weather travel pack — 28L',
    description:
        'Rugged, water-resistant backpack with integrated solar panel pocket and laptop sleeve. Ideal for day hikes and remote work.',
    image: image[0],
    price: 12999, // in cents => 129.99
    currency: 'USD',
    rating: 4.7,
    reviews: 342,
    tags: ['outdoor', 'travel', 'solar', 'electronics'],
    category: 'Backpacks',
    isActive: true,
    createdAt: new Date('2025-11-01T10:00:00.000Z').toISOString(),
    updatedAt: new Date('2025-11-09T18:30:00.000Z').toISOString(),
    metadata: {
        weightKg: 1.35,
        warrantyYears: 2,
        dimensionsCm: { w: 32, h: 52, d: 22 },
    },
    extras: [
        { name: 'includesRainCover', value: true },
        { name: 'chargingOutputWatts', value: 5 },
    ],
};

const WithHoverCard = () => {
    return (
        <div className="not-prose relative w-80 mx-auto  h-max  bg-neutral-900  text-neutral-100 z-0 rounded overflow-hidden shadow-2xl  shadow-neutral-900  ">
            <Image src={cardOne.image as string} alt="Picture of the author" width={250} height={250}
                className=" absolute -z-1 size-full   object-cover mask-b-from-neutral-600  mask-b-from-40% brightness-95" />
            <span className=" absolute">
                {cardOne.price && (
                    <span className="absolute top-4 text-xs left-4 bg-neutral-900/40 backdrop-blur-2xl px-2 py-1 rounded">
                        {cardOne.price / 100}
                    </span>
                )
                }
            </span>
            <div className="p-4 h-96  w-full flex items-end">
                <div className="w-full flex flex-col gap-2">
                    <div className="flex   flex-col ">

                        <h1 className="text-lg  font-medium">
                            {cardOne.title}
                        </h1>

                        <h2 className="text-xs text-neutral-300">
                            {cardOne.subtitle}
                        </h2>
                    </div>

                    <div className="flex gap-1">
                        {cardOne.tags?.map((tag, i) => (
                            <span
                                className="text-xs border px-1 opacity-65"
                                key={i}
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    <div className="flex gap-1.5 w-full">
                        <Button
                            className="bg-transparent backdrop-blur-2xl hover:bg-neutral-700 shrink-0"
                            size="sm"
                        >
                            Buy
                        </Button>

                        <Button
                            variant="secondary"
                            className="flex-1"
                            size="sm"
                        >
                            Add to Cart
                        </Button>
                    </div>

                    <div className="flex items-center gap-6 border-t border-neutral-700 text-[11px] text-neutral-400">
                        {"weightKg" in (cardOne.metadata || {}) && (
                            <p>
                                Weight:{" "}
                                <span className="text-neutral-200">
                                    {cardOne.metadata?.weightKg as number}kg
                                </span>
                            </p>
                        )}

                        {"warrantyYears" in (cardOne.metadata || {}) && (
                            <p>
                                Warranty:{" "}
                                <span className="text-neutral-200">
                                    {cardOne?.metadata?.warrantyYears as number} years
                                </span>
                            </p>
                        )}
                    </div>

                </div>
            </div>

        </div>
    );
}
export default WithHoverCard;