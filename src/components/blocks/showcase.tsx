import { Eye } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type ShowcaseProps = {
  className?: string;
};
const Showcase = ({ className }: ShowcaseProps) => {
  return (
    <div className={cn("rounded-2xl max-md:w-full", className)}>
      <Card className="w-full bg-card/40 p-5 backdrop-blur-2xl">
        <div className="flex gap-2">
          <Button variant="glass" size="lg">
            Button
          </Button>
          <Button variant="link" size="lg">
            Button
          </Button>
        </div>
        <div className="relative h-max">
          <Input
            className="border-primary/40 py-5"
            placeholder="password"
            type="password"
            name="password"
          />
          <Eye className="absolute top-3 right-2 cursor-pointer text-muted-foreground" size={15} />
        </div>

        <div className="relative flex rounded-3xl bg-accent p-2">
          <div className="relative space-y-3 rounded-3xl p-3">
            <Image
              alt="image"
              src={
                "https://res.cloudinary.com/dyzxnud9z/image/upload/w_300,ar_1:1,c_fill,g_auto/v1758271369/smoothui/manup.webp"
              }
              width={100}
              height={100}
              className="rounded-lg object-cover"
            />
            <h1 className="font-medium text-lg">Gallery Art</h1>
          </div>
          <div className="relative space-y-3 rounded-3xl p-3">
            <Image
              alt="image"
              src={
                "https://res.cloudinary.com/dyzxnud9z/image/upload/w_600,ar_1:1,c_fill,g_auto/v1758266959/smoothui/youngman.webp"
              }
              width={100}
              height={100}
              className="rounded-lg object-cover"
            />
            <h1 className="font-medium text-lg">Gallery Art</h1>
          </div>
          <div className="relative space-y-3 rounded-3xl p-3">
            <Image
              alt="image"
              src={
                "https://res.cloudinary.com/dyzxnud9z/image/upload/w_600,ar_1:1,c_fill,g_auto/v1758266441/smoothui/personchair.webp"
              }
              width={100}
              height={100}
              className="rounded-lg object-cover"
            />
            <h1 className="font-medium text-lg">Gallery Art</h1>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Showcase;
