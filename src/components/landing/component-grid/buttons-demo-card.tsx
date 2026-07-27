import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function ButtonsDemoCard() {
  return (
    <Card className="group relative overflow-hidden bg-card/50 p-6 backdrop-blur-xl transition hover:shadow-lg">
      <div className="mb-4">
        <h3 className="font-medium text-lg">Buttons</h3>
        <p className="text-muted-foreground text-sm">Various styles for different contexts</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button>Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="glass">Glass</Button>
        <Button variant="fancy">Fancy</Button>
      </div>
    </Card>
  );
}
