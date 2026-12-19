import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CardImages } from "../CardImages";
import { StatusBadge } from "../StatusBadge";
import Link from "next/link";
import { caseStudies } from "@/lib/case-studies";

export function FeatureCard() {
  const featured = caseStudies.find((s) => s.featured);

  if (!featured) return null;

  const stack = featured.tags.find((tag) => tag.label === "Stack");

  return (
    <Card className="overflow-hidden pt-0 shadow-md">
      <div className="border-b bg-muted">
        <CardImages images={featured.images} />
      </div>
      <CardHeader className="flex flex-col items-start sm:grid">
        <CardTitle className="text-xl tracking-tight">
          {featured.title}
        </CardTitle>
        <CardDescription className="max-w-2xl">
          Turning on new fiber service used to take a technician visit. Now
          customers scan a code and do it themselves from their phone. I
          designed, built and deployed it, and it has run on real orders.
        </CardDescription>
        <CardAction className="order-first sm:order-0">
          <StatusBadge status={featured.status} variant="outline" />
        </CardAction>
      </CardHeader>
      <CardFooter className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
        {stack && (
          <p className="font-mono text-sm text-muted-foreground">
            {stack.text}
          </p>
        )}
        <div className="flex gap-3">
          <Button
            render={<Link href={`/work/${featured.slug}`} />}
            nativeButton={false}
          >
            Case study
          </Button>
          {featured.demoUrl && (
            <Button
              variant="outline"
              nativeButton={false}
              render={
                <a
                  href={featured.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              Live demo
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}