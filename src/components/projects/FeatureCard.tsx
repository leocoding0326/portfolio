import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card"
import { CardImages } from "./CardImages";
import Link from "next/link";

export function FeatureCard() {
  return (
    <Card className="overflow-hidden pt-0 shadow-md">
      <CardImages />
      <CardHeader className="flex flex-col items-start sm:grid">
        <CardTitle className="text-xl tracking-tight">
          Vornix Activate
        </CardTitle>
        <CardDescription className="max-w-2xl">
          Turning on new fiber service used to take a technician visit. Now
          customers scan a code and do it themselves from their phone. I
          designed, built and deployed it, and it has run on real orders.
        </CardDescription>
        <CardAction className="order-first sm:order-0">
          <Badge variant="outline" className="gap-2 font-mono text-primary">
            <span className="size-2 rounded-full bg-primary" />
            live in beta
          </Badge>
        </CardAction>
      </CardHeader>
      <CardFooter className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-sm text-muted-foreground">
          Next.js • TypeScript • Redux • Prisma
        </p>
        <div className="flex gap-3">
          <Button render={<Link href="/work/activate" />} nativeButton={false}>
            Case study
          </Button>
          <Button
            variant="outline"
            nativeButton={false}
            render={
              <a
                href="https://self-installation-portal.vercel.app/?t=tg_P67-R"
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            Live demo
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}