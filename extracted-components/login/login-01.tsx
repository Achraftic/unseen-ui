"use client";

import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";

export default function Login01() {
  return (
    <Card className="w-full max-w-sm border-zinc-200 bg-white shadow-md dark:border-zinc-800 dark:bg-zinc-900">
      <CardHeader>
        <CardTitle className="font-semibold text-2xl text-zinc-900 dark:text-zinc-100">
          Sign In
        </CardTitle>
        <CardDescription className="text-zinc-500 dark:text-zinc-400">
          Enter your credentials to access your account.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="name@example.com" required />
        </div>
        <div className="grid gap-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <a href="#" className="text-blue-600 text-xs hover:underline dark:text-blue-400">
              Forgot password?
            </a>
          </div>
          <Input id="password" type="password" required />
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-3">
        <Button className="w-full bg-blue-600 text-white shadow-md hover:bg-blue-700">
          Sign in
        </Button>
        <p className="text-center text-xs text-zinc-500 dark:text-zinc-400">
          Don't have an account?{" "}
          <a href="#" className="font-medium text-blue-600 hover:underline dark:text-blue-400">
            Sign up
          </a>
        </p>
      </CardFooter>
    </Card>
  );
}
