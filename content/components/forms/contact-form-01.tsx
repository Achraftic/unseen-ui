/**
 * @title "Contact Inquiry Form"
 * @description "Full inquiry form with name, email, subject, message textarea, and submission feedback."
 */
"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, ArrowUpRight } from "lucide-react";

export default function ContactForm01() {
  const [isSent, setIsSent] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    // Simulated submission delay for presentation
    setTimeout(() => {
      setLoading(false);
      setIsSent(true);
    }, 600);
  };

  return (
    <div className="mx-auto w-full max-w-xl rounded-3xl bg-card p-8 shadow-none sm:p-12">
      <div className="mb-8 space-y-2">
        <h3 className="font-medium text-xl text-foreground tracking-tight sm:text-2xl">
          Get in Touch
        </h3>
        <p className="text-muted-foreground text-xs sm:text-sm">
          Have questions or want to collaborate? Send us a message and we will respond within 24
          hours.
        </p>
      </div>

      {isSent ? (
        <div className="flex flex-col items-center justify-center rounded-2xl bg-muted/30 p-8 text-center sm:p-10">
          <CheckCircle2 className="size-10 text-foreground" />
          <h4 className="mt-4 font-medium text-foreground text-lg">Message Received</h4>
          <p className="mt-1 text-muted-foreground text-xs sm:text-sm">
            Thank you for reaching out. We will get back to you shortly.
          </p>
          <Button
            type="button"
            variant="secondary"
            onClick={() => setIsSent(false)}
            className="mt-6 h-11 rounded-xl px-6 text-sm font-medium shadow-none transition-transform active:scale-[0.97]">
            Send Another Message
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2.5">
              <Label htmlFor="contact-name" className="text-sm font-medium text-foreground">
                Full Name
              </Label>
              <Input
                id="contact-name"
                type="text"
                placeholder="Alex Morgan"
                className="h-11 rounded-xl bg-muted/20 px-4 text-sm shadow-none transition-colors focus-visible:bg-transparent"
                required
              />
            </div>
            <div className="space-y-2.5">
              <Label htmlFor="contact-email" className="text-sm font-medium text-foreground">
                Email Address
              </Label>
              <Input
                id="contact-email"
                type="email"
                placeholder="alex@company.com"
                className="h-11 rounded-xl bg-muted/20 px-4 text-sm shadow-none transition-colors focus-visible:bg-transparent"
                required
              />
            </div>
          </div>

          <div className="space-y-2.5">
            <Label htmlFor="contact-subject" className="text-sm font-medium text-foreground">
              Subject
            </Label>
            <Input
              id="contact-subject"
              type="text"
              placeholder="How can we help you?"
              className="h-11 rounded-xl bg-muted/20 px-4 text-sm shadow-none transition-colors focus-visible:bg-transparent"
              required
            />
          </div>

          <div className="space-y-2.5">
            <Label htmlFor="contact-message" className="text-sm font-medium text-foreground">
              Message
            </Label>
            <Textarea
              id="contact-message"
              rows={4}
              placeholder="Tell us about your project or questions..."
              className="min-h-[110px] resize-none rounded-xl bg-muted/20 p-4 text-sm shadow-none transition-colors focus-visible:bg-transparent"
              required
            />
          </div>

          <Button
            type="submit"
            className="group h-11 w-full gap-2 rounded-xl text-sm font-medium shadow-none transition-transform active:scale-[0.97]"
            disabled={loading}>
            <span>{loading ? "Sending..." : "Send Message"}</span>
            <ArrowUpRight className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Button>
        </form>
      )}
    </div>
  );
}
