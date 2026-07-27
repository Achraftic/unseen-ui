import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, Mail, Lock } from "lucide-react";

export function InputsDemoCard() {
  return (
    <Card className="group relative overflow-hidden bg-card/50 p-6 backdrop-blur-xl transition hover:shadow-lg">
      <div className="mb-4">
        <h3 className="font-medium text-lg">Inputs</h3>
        <p className="text-muted-foreground text-sm">Clean and accessible form controls</p>
      </div>
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <div className="relative">
            <Input id="email" placeholder="hello@example.com" className="pl-9" />
            <Mail className="absolute top-2.5 left-3 size-4 text-muted-foreground" />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Input id="password" type="password" placeholder="••••••••" className="pl-9" />
            <Lock className="absolute top-2.5 left-3 size-4 text-muted-foreground" />
            <Eye className="absolute top-2.5 right-3 size-4 cursor-pointer text-muted-foreground hover:text-foreground" />
          </div>
        </div>
      </div>
    </Card>
  );
}
