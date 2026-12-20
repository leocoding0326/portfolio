import { cn } from "@/lib/utils";
import Image from "next/image";
import type {ImageType} from '@/lib/case-studies'


export function CardImages({images}: {images: ImageType[]}) {
  return (
    <div className="flex items-center justify-around gap-4 py-8">
      {images.map((img, index) => (
        <Image
          key={img.path}
          src={img.path}
          alt={img.alt}
          width={1320}
          height={2868}
          className={cn(
          "aspect-393/852 w-56 rounded-3xl border object-cover object-top shadow-xl sm:w-64 lg:w-44 xl:w-48",
          index > 0 && "hidden lg:block"
        )}
        />
      ))}
    </div>
  );
}