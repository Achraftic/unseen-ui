/**
 * @title "Contact Inquiry Form"
 * @description "Full inquiry form with Zod validation, react-hook-form, name, email, subject, message textarea, and submission feedback."
 */
"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { CheckCircle2, ArrowUpRight } from "lucide-react";

const contactFormSchema = z.object({
  fullName: z.string().trim().min(2, { error: "Full name must be at least 2 characters" }),
  email: z
    .string()
    .trim()
    .pipe(z.email({ error: "Please enter a valid email address" })),
  subject: z.string().trim().min(3, { error: "Subject must be at least 3 characters" }),
  message: z.string().trim().min(10, { error: "Message must be at least 10 characters" }),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export default function ContactForm01() {
  const [isSent, setIsSent] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      subject: "",
      message: "",
    },
    mode: "onTouched",
  });

  const onSubmit = (_data: ContactFormValues) => {
    setLoading(true);

    // Simulated submission delay for presentation
    setTimeout(() => {
      setLoading(false);
      setIsSent(true);
    }, 600);
  };

  const handleReset = () => {
    form.reset();
    setIsSent(false);
  };

  return (
    <div className="mx-auto w-full max-w-xl rounded-2xl bg-card text-card-foreground p-4 shadow-none sm:rounded-3xl sm:p-8 md:p-12">
      <div className="mb-6 space-y-1.5 sm:mb-8 sm:space-y-2">
        <h3 className="font-medium text-foreground text-xl tracking-tight sm:text-2xl">
          Get in Touch
        </h3>
        <p className="text-muted-foreground text-xs sm:text-sm">
          Have questions or want to collaborate? Send us a message and we will respond within 24
          hours.
        </p>
      </div>

      {isSent ? (
        <div className="flex flex-col items-center justify-center rounded-2xl bg-muted/30 p-6 text-center sm:p-10">
          <CheckCircle2 className="size-9 text-foreground sm:size-10" />
          <h4 className="mt-3 font-medium text-base text-foreground sm:mt-4 sm:text-lg">
            Message Received
          </h4>
          <p className="mt-1 text-muted-foreground text-xs sm:text-sm">
            Thank you for reaching out. We will get back to you shortly.
          </p>
          <Button
            type="button"
            variant="secondary"
            onClick={handleReset}
            className="mt-5 h-11 w-full rounded-xl px-6 font-medium text-sm shadow-none transition-transform active:scale-[0.97] sm:mt-6 sm:w-auto">
            Send Another Message
          </Button>
        </div>
      ) : (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 sm:space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem className="space-y-1.5 sm:space-y-2">
                    <FormLabel className="font-medium text-foreground text-xs sm:text-sm">
                      Full Name
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="text"
                        placeholder="Alex Morgan"
                        className="h-11 rounded-xl bg-muted/20 px-3.5 text-base shadow-none transition-colors focus-visible:bg-transparent sm:px-4 sm:text-sm"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-xs" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="space-y-1.5 sm:space-y-2">
                    <FormLabel className="font-medium text-foreground text-xs sm:text-sm">
                      Email Address
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="alex@company.com"
                        className="h-11 rounded-xl bg-muted/20 px-3.5 text-base shadow-none transition-colors focus-visible:bg-transparent sm:px-4 sm:text-sm"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-xs" />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="subject"
              render={({ field }) => (
                <FormItem className="space-y-1.5 sm:space-y-2">
                  <FormLabel className="font-medium text-foreground text-xs sm:text-sm">
                    Subject
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      placeholder="How can we help you?"
                      className="h-11 rounded-xl bg-muted/20 px-3.5 text-base shadow-none transition-colors focus-visible:bg-transparent sm:px-4 sm:text-sm"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem className="space-y-1.5 sm:space-y-2">
                  <FormLabel className="font-medium text-foreground text-xs sm:text-sm">
                    Message
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      rows={4}
                      placeholder="Tell us about your project or questions..."
                      className="min-h-[100px] resize-none rounded-xl bg-muted/20 p-3.5 text-base shadow-none transition-colors focus-visible:bg-transparent sm:min-h-[110px] sm:p-4 sm:text-sm"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="group h-11 w-full gap-2 rounded-xl font-medium text-sm shadow-none transition-transform active:scale-[0.97]"
              disabled={loading}>
              <span>{loading ? "Sending..." : "Send Message"}</span>
              <ArrowUpRight className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Button>
          </form>
        </Form>
      )}
    </div>
  );
}
