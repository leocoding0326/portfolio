import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { CardImages } from "./CardImages";
import Link from "next/link";

export function FeatureCard() {
  return (
    <Card className="overflow-hidden pt-0 max-w-4xl">
      <CardImages />
      <CardHeader>
        <CardTitle className="text-xl tracking-tight flex items-center gap-2">Vornix Activate
            <Badge variant="outline" className="font-mono text-primary">
            <span className="size-2 rounded-full bg-primary" />
            live in beta
          </Badge>
        </CardTitle>
        <CardDescription className="text-sm text-muted-foreground">
          Customers scan a code, sign up, pick a plan and turn on their own
          fiber.
        </CardDescription>
        <CardAction className="flex gap-2 my-auto">
          <Button>Case study</Button>
          <Button variant='outline' render={<Link href='https://self-installation-portal.vercel.app/?t=tg_P67-R'/>} nativeButton={false}>Live demo</Button>
        </CardAction>
      </CardHeader>
    </Card>
  );
}