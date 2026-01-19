import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { Eye, Mail, Lock } from "lucide-react";

export default function ComponentGrid() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-semibold md:text-4xl">
            Beautifully crafted components
          </h2>
          <p className="mt-4 text-muted-foreground">
            A collection of premium components ready to drop into your project.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Buttons Card */}
          <Card className="group relative overflow-hidden bg-card/50 p-6 backdrop-blur-xl transition hover:shadow-lg">
            <div className="mb-4">
              <h3 className="text-lg font-medium">Buttons</h3>
              <p className="text-sm text-muted-foreground">
                Various styles for different contexts
              </p>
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

          {/* Inputs Card */}
          <Card className="group relative overflow-hidden bg-card/50 p-6 backdrop-blur-xl transition hover:shadow-lg">
            <div className="mb-4">
              <h3 className="text-lg font-medium">Inputs</h3>
              <p className="text-sm text-muted-foreground">
                Clean and accessible form controls
              </p>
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

          {/* Cards & Toggles */}
          <Card className="group relative overflow-hidden bg-card/50 p-6 backdrop-blur-xl transition hover:shadow-lg">
             <div className="mb-4">
              <h3 className="text-lg font-medium">Interactive</h3>
              <p className="text-sm text-muted-foreground">
                Interactive elements and states
              </p>
            </div>
            <div className="space-y-6">
              <div className="flex items-center space-x-2">
                <Checkbox id="terms" />
                <Label
                  htmlFor="terms"
                  className="font-medium text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Accept terms and conditions
                </Label>
              </div>
              
              <div className="rounded-lg border bg-background/50 p-4">
                 <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                        <Label className="text-base">Notifications</Label>
                        <p className="text-xs text-muted-foreground">Receive daily updates</p>
                    </div>
                    {/* Placeholder for Switch if it exists, otherwise Checkbox */}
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
        </div>
      </div>
    </section>
  );
}
