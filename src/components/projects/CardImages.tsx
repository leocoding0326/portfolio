import { cn } from "@/lib/utils";
import Image from "next/image";

type ImageType = {
  path: string;
  alt: string;
};

const images: ImageType[] = [
  { path: "/screenshot-1.png", alt: "Vornix Activate start screen showing an address" },
  { path: "/screenshot-2.png", alt: "Vornix Activate profile screen with a sign-up form" },
  { path: "/screenshot-3.png", alt: "Vornix Activate pick your plan screen" },
  { path: "/screenshot-4.png", alt: "Vornix Activate creating an account screen" },
  { path: "/screenshot-5.png", alt: "Vornix Activate service is on screen" },
];

export function CardImages() {
  return (
    <div className="flex items-center justify-around gap-4 border-b bg-muted py-8">
      {images.map((img, index) => (
        <Image
          key={img.path}
          src={img.path}
          alt={img.alt}
          width={1320}
          height={2868}
          className={cn(
            "aspect-393/852 w-40 rounded-3xl border object-cover object-top shadow-xl",
            index > 0 && "hidden lg:block"
          )}
        />
      ))}
    </div>
  );
}