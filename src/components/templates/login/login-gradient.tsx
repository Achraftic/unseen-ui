import Logo from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const LoginGradient = () => {
  return (
    <div className="relative z-0 w-full max-w-sm overflow-hidden rounded bg-stone-50 px-6 py-14 pt-14 dark:bg-stone-950">
      <Logo className="mx-auto size-12" />
      <div className="mt-10 mb-8 space-y-2 text-center">
        <h1 className="font-medium text-3xl text-foreground">Welcome back!</h1>
        <p className="text-foreground/30 text-sm">
          First time here?{" "}
          <a href="#" className="text-foreground hover:underline">
            Sign up for free
          </a>
        </p>
      </div>

      <div className="w-full space-y-4">
        <Input type="email" placeholder="Your email" className="w-full py-5" />
        <Input type="password" placeholder="Enter your password" className="w-full py-5" />
        <div className="flex h-6 items-center gap-2">
          <Checkbox id="newsletter-login-05" name="newsletter-login-05" className="size-4" />
          <div>
            <Label htmlFor="newsletter-login-05" className="text-foreground/40 text-sm">
              Remember me
            </Label>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Button
            className={cn(
              "relative inset-shadow-sm inset-shadow-stone-50/80 overflow-hidden bg-linear-to-tl from-0% from-amber-500 via-70% via-primary to-amber-300 font-medium outline-1 ring-2 ring-primary hover:from-amber-400 hover:to-amber-300",
            )}>
            Sign in
            <span className="absolute bottom-0 h-2 w-full rotate-8 bg-stone-50 blur"></span>
          </Button>
        </div>
      </div>

      <div className="absolute top-1/2 -bottom-80 left-1/2 -z-1 w-full -translate-x-1/2 -translate-y-1/2">
        <div className="absolute bottom-0 left-1/2 h-24 w-10/12 -translate-x-1/2 rounded-[128/64] bg-primary mix-blend-multiply blur-3xl"></div>
        <div className="absolute bottom-10 left-1/2 h-10 w-80 -translate-x-1/2 rotate-90 rounded-[128/64] bg-primary mix-blend-multiply blur-3xl"></div>
      </div>
    </div>
  );
};

export default LoginGradient;
