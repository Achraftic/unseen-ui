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
import { CheckCircle2, Send } from "lucide-react";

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
    <div className="mx-auto w-full max-w-xl rounded-3xl border border-border bg-card p-6 sm:p-8">
      <div className="mb-6 space-y-1.5">
        <h3 className="font-medium text-2xl tracking-tight text-foreground sm:text-3xl">
          Get in Touch
        </h3>
        <p className="text-xs text-muted-foreground sm:text-sm">
          Have questions or want to collaborate? Send us a message and we will respond within 24 hours.
        </p>
      </div>

      {isSent ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-8 text-center">
          <CheckCircle2 className="size-10 text-emerald-500" />
          <h4 className="mt-3 font-medium text-foreground text-lg">Message Received</h4>
          <p className="mt-1 text-xs text-muted-foreground">
            Thank you for reaching out. We will get back to you shortly.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsSent(false)}
            className="mt-6 rounded-xl"
          >
            Send Another Message
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="contact-name">Full Name</Label>
              <Input
                id="contact-name"
                type="text"
                placeholder="Alex Morgan"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="contact-email">Email Address</Label>
              <Input
                id="contact-email"
                type="email"
                placeholder="alex@company.com"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="contact-subject">Subject</Label>
            <Input
              id="contact-subject"
              type="text"
              placeholder="How can we help you?"
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="contact-message">Message</Label>
            <Textarea
              id="contact-message"
              rows={4}
              placeholder="Tell us about your project or questions..."
              required
            />
          </div>

          <Button
            type="submit"
            className="w-full gap-2 rounded-xl"
            disabled={loading}
          >
            <Send className="size-4" />
            <span>{loading ? "Sending..." : "Send Message"}</span>
          </Button>
        </form>
      )}
    </div>
  );
}
