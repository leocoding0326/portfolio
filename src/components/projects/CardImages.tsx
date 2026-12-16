import { cn } from "cn";
import Image from "next/image";

type ImageType = {
    path: string
    alt: string
}


const images: ImageType[] = [
    {path: '/screenshot-1.png', alt: "Vornix activate start screen showing an address"},
    {path: '/screenshot-2.png', alt: "Vornix activate profile screen with a signup form"},
    {path: '/screenshot-3.png', alt: "Vornix activate creating an account screen"},
]

export function CardImages() {
    return (
        <div className="flex gap-6 justify-center items-center">
            {images.map((img, index) => (
                <Image
                key={img.path}
                src={img.path}
                alt={img.alt}
                width={1320}
                height={2868}
                className={cn("aspect-393/852 w-52 rounded-3xl border object-cover object-top shadow-xl", index > 0 && 'hidden md:block')}
            />
            ))}
        </div>
    )
}