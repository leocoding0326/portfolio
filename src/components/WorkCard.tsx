import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { StatusBadge } from "./StatusBadge";
import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/lib/case-studies";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

type WorkCardProps = Pick<
  CaseStudy,
  "slug" | "title" | "tagline" | "status" | "images" | "tags"
>;

export function WorkCard({ slug, title, tagline, status, images, tags }: WorkCardProps) {
  const stack = tags.find((tag) => tag.label === "Stack");
  const isDesktop = images[0]?.desktop;

  return (
    <Link href={`/work/${slug}`} className="group block h-full rounded-xl">
      <Card className="mx-auto h-full w-full max-w-lg overflow-hidden pt-0">
        <div className="relative flex h-56 items-start justify-center gap-3 overflow-hidden border-b bg-muted pt-8">
          {images.length === 0 ? (
            <p className="self-center font-mono text-sm text-muted-foreground">
              screenshot coming soon
            </p>
          ) : isDesktop ? (
            <Image
              src={images[0].path}
              alt={images[0].alt}
              width={1600}
              height={1000}
              className="w-[85%] rounded-t-lg border object-cover object-top-left shadow-lg grayscale transition duration-300 group-hover:grayscale-0"
            />
          ) : (
            images.slice(0, 3).map((img, index) => (
              <Image
                key={img.path}
                src={img.path}
                alt={img.alt}
                width={1320}
                height={2868}
                className={cn(
                  "aspect-393/852 w-24 rounded-xl border object-cover object-top shadow-lg grayscale transition duration-300 group-hover:grayscale-0",
                  index === 1 && "-mt-4 w-28"
                )}
              />
            ))
          )}
          {images.length > 0 && (
            <div className="absolute inset-0 bg-black/20 transition-opacity duration-300 group-hover:opacity-0" />
          )}
        </div>

        <CardHeader className="gap-4">
          <CardAction>
            <StatusBadge status={status} variant="outline" />
          </CardAction>
          <CardTitle className="text-xl">{title}</CardTitle>
          <CardDescription>{tagline}</CardDescription>
        </CardHeader>

        <CardFooter className="mt-auto flex items-center justify-between">
          {stack && (
            <p className="font-mono text-sm text-muted-foreground">{stack.text}</p>
          )}
          <ArrowRight
            size={25}
            className="text-primary transition-transform group-hover:translate-x-2.5"
          />
        </CardFooter>
      </Card>
    </Link>
  );
}