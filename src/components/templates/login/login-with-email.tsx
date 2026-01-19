import Image from "next/image";
import type { JSX, SVGProps } from "react";
import Logo from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const image_url =
  "https://images.unsplash.com/photo-1765873360461-bcb05dd82e7b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDEyNnxibzhqUUtUYUUwWXx8ZW58MHx8fHx8";

const GoogleIcon = (props: JSX.IntrinsicAttributes & SVGProps<SVGSVGElement>) => (
  <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
    <path d="M3.06364 7.50914C4.70909 4.24092 8.09084 2 12 2C14.6954 2 16.959 2.99095 18.6909 4.60455L15.8227 7.47274C14.7864 6.48185 13.4681 5.97727 12 5.97727C9.39542 5.97727 7.19084 7.73637 6.40455 10.1C6.2045 10.7 6.09086 11.3409 6.09086 12C6.09086 12.6591 6.2045 13.3 6.40455 13.9C7.19084 16.2636 9.39542 18.0227 12 18.0227C13.3454 18.0227 14.4909 17.6682 15.3864 17.0682C16.4454 16.3591 17.15 15.3 17.3818 14.05H12V10.1818H21.4181C21.5364 10.8363 21.6 11.5182 21.6 12.2273C21.6 15.2727 20.5091 17.8363 18.6181 19.5773C16.9636 21.1046 14.7 22 12 22C8.09084 22 4.70909 19.7591 3.06364 16.4909C2.38638 15.1409 2 13.6136 2 12C2 10.3864 2.38638 8.85911 3.06364 7.50914Z" />
  </svg>
);
const LoginWithEmail = () => {
  return (
    <div className="flex w-full items-center justify-center">
      <div className="flex h-[70vh] w-full max-w-[800px] flex-wrap *:flex-1">
        <div className="z-0 flex flex-col justify-center overflow-hidden bg-stone-50 px-6 dark:bg-stone-950">
          <Logo className="size-12" />
          <div className="mt-6 mb-8 space-y-2">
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

            <div className="flex flex-col gap-4">
              <Button
                className={cn(
                  "relative inset-shadow-sm inset-shadow-stone-50/80 overflow-hidden bg-linear-to-tl from-0% from-amber-500 via-70% via-primary to-amber-300 font-medium outline-1 ring-2 ring-primary hover:from-amber-400 hover:to-amber-300",
                )}>
                Sign in
                <span className="absolute bottom-0 h-2 w-full rotate-8 bg-stone-50 blur"></span>
              </Button>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background text-muted-foreground">or with</span>
              </div>
              <Button
                size="lg"
                variant="outline"
                className="inline-flex w-full items-center justify-center space-x-2"
                asChild>
                <a href="#">
                  <GoogleIcon className="size-5" aria-hidden={true} />
                  <span className="font-medium text-sm">Sign in with Google</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
        <div className="relative overflow-hidden bg-amber-700">
          <Image
            src={image_url}
            alt="Login Image"
            width={500}
            height={800}
            className="block size-full object-cover"
            style={{ position: "relative", margin: 0, padding: 0 }}
          />
          <div className="absolute bottom-0 h-max p-3 text-stone-300 backdrop-blur-xs">
            <p className="text-lg italic">
              "The journey of a thousand miles begins with a single step.Believe you can and you're
              halfway there."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginWithEmail;
