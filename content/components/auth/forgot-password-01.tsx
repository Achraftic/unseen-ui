/**
 * @title "Minimalist Forgot Password"
 * @description "Clean and smooth password recovery card featuring state transitions, email validation, and countdown resend timer."
 */
"use client";

import * as React from "react";
import { Loader2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ForgotPassword01() {
  const [email, setEmail] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [error, setError] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }

    setError("");
    alert(`Form Data (before sending to server):\n\n${JSON.stringify({ email }, null, 2)}`);
  };

  const handleResetForm = () => {
    setEmail("");
    setError("");
  };

  return (
    <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl bg-card p-8 text-card-foreground shadow-none sm:rounded-3xl md:p-12">
      <div>
        {/* Titles */}
        <div className="space-y-1.5 sm:space-y-2">
          <h3 className="font-medium text-foreground text-xl tracking-tight sm:text-2xl">
            Forgot password?
          </h3>
          <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">
            No worries, enter your account email and we will send you secure instructions to reset
            your password.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4 sm:mt-8 sm:space-y-5">
          <div className="space-y-1.5 sm:space-y-2">
            <Label htmlFor="forgot-email" className="text-xs sm:text-sm">
              Email address
            </Label>
            <Input
              id="forgot-email"
              type="email"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
              className="h-11 bg-muted/40 px-3.5 text-base shadow-none focus-visible:ring-1 sm:px-4 sm:text-sm"
            />
            {error && <p className="text-destructive text-xs">{error}</p>}
          </div>

          <div className="space-y-3 pt-2">
            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
              className="h-11 w-full text-sm">
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  Reset
                  <ArrowRight className="ml-2 size-4" />
                </>
              )}
            </Button>

            <Button
              type="button"
              variant="link"
              size="xs"
              onClick={handleResetForm}
              className="w-full">
              Back to log in
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
