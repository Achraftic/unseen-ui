import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export function InteractiveDemoCard() {
  return (
    <Card className="group relative overflow-hidden bg-card/50 p-6 backdrop-blur-xl transition hover:shadow-lg">
      <div className="mb-4">
        <h3 className="font-medium text-lg">Interactive</h3>
        <p className="text-muted-foreground text-sm">Interactive elements and states</p>
      </div>
      <div className="space-y-6">
        <div className="flex items-center space-x-2">
          <Checkbox id="terms" />
          <Label
            htmlFor="terms"
            className="font-medium text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
            Accept terms and conditions
          </Label>
        </div>

        <div className="rounded-lg border bg-background/50 p-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-base">Notifications</Label>
              <p className="text-muted-foreground text-xs">Receive daily updates</p>
            </div>
            <Checkbox checked />
          </div>
        </div>

        <div className="flex justify-center">
          <Button variant="link" className="text-primary">
            View more components &rarr;
          </Button>
        </div>
      </div>
    </Card>
  );
}
