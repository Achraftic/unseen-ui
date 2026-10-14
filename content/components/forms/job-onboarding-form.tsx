/**
 * @title "Job Search Onboarding Form"
 * @description "Multi-step job search onboarding with Zod validation, animated transitions, progress tracking, and selectable pill buttons."
 */
"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const JOB_TYPES = [
  "Full-time",
  "Contract",
  "Part-time",
  "Remote",
  "Freelance",
  "Internship",
] as const;

const EXPERIENCE_LEVELS = [
  "Entry (0-2 yrs)",
  "Mid-level (3-5 yrs)",
  "Senior (5-8 yrs)",
  "Lead (8+ yrs)",
] as const;

const formSchema = z.object({
  roleTitle: z.string().trim().min(2, { error: "Role title must be at least 2 characters" }),
  jobTypes: z.array(z.string()).min(1, { error: "Select at least one job type" }),
  location: z.string().trim().min(2, { error: "Location is required" }),
  experienceLevel: z.string().min(1, { error: "Select your experience level" }),
  skills: z.string().trim().min(2, { error: "List at least one primary skill" }),
  expectedSalary: z.string().trim().min(2, { error: "Expected salary is required" }),
  fullName: z.string().trim().min(2, { error: "Full name must be at least 2 characters" }),
  email: z
    .string()
    .trim()
    .pipe(z.email({ error: "Enter a valid email address" })),
  portfolioUrl: z.string().trim().min(3, { error: "Portfolio or profile URL is required" }),
});

type FormValues = z.infer<typeof formSchema>;

const STEP_FIELDS: Record<number, (keyof FormValues)[]> = {
  1: ["roleTitle", "jobTypes", "location"],
  2: ["experienceLevel", "skills", "expectedSalary"],
  3: ["fullName", "email", "portfolioUrl"],
};

const STEP_LABELS = ["Role & Type", "Experience", "Contact"];

const STEP_SUBTITLES = [
  "Define your target position and work preferences",
  "Highlight your background and expected compensation",
  "Add your contact details to complete the setup",
];

const TRANSITION_EASE = [0.23, 1, 0.32, 1] as const;

export default function JobOnboardingForm() {
  const [step, setStep] = React.useState(1);
  const [direction, setDirection] = React.useState(1);
  const [submittedData, setSubmittedData] = React.useState<FormValues | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    mode: "onTouched",
    defaultValues: {
      roleTitle: "",
      jobTypes: ["Full-time"],
      location: "",
      experienceLevel: "Mid-level (3-5 yrs)",
      skills: "",
      expectedSalary: "",
      fullName: "",
      email: "",
      portfolioUrl: "",
    },
  });

  const handleNext = async () => {
    const fields = STEP_FIELDS[step];
    const isValid = await form.trigger(fields);
    if (isValid) {
      setDirection(1);
      setStep((prev) => Math.min(prev + 1, 3));
    }
  };

  const handleBack = () => {
    setDirection(-1);
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const onSubmit = (data: FormValues) => {
    setSubmittedData(data);
  };

  const handleReset = () => {
    form.reset();
    setSubmittedData(null);
    setDirection(-1);
    setStep(1);
  };

  return (
    <div className="mx-auto w-full max-w-xl rounded-2xl bg-card text-card-foreground p-4 shadow-none sm:rounded-3xl sm:p-8 md:p-12">
      {submittedData ? (
        <motion.div
          initial={{ opacity: 0, y: 10, filter: "blur(2px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.3, ease: TRANSITION_EASE }}
          className="space-y-6 sm:space-y-8">
          <div className="space-y-1.5">
            <h3 className="font-medium text-foreground text-xl sm:text-2xl">Onboarding Complete</h3>
            <p className="text-muted-foreground text-xs sm:text-sm">
              Your job search preferences are saved.
            </p>
          </div>

          <div className="space-y-3 rounded-2xl bg-muted/30 p-4 text-xs sm:space-y-3.5 sm:p-6 sm:text-sm">
            <div className="flex flex-col gap-0.5 py-1 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
              <span className="shrink-0 text-muted-foreground">Target Role</span>
              <span className="break-all text-left font-medium text-foreground sm:text-right">
                {submittedData.roleTitle}
              </span>
            </div>
            <div className="flex flex-col gap-0.5 py-1 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
              <span className="shrink-0 text-muted-foreground">Job Types</span>
              <span className="text-left font-medium text-foreground sm:text-right">
                {submittedData.jobTypes.join(", ")}
              </span>
            </div>
            <div className="flex flex-col gap-0.5 py-1 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
              <span className="shrink-0 text-muted-foreground">Location</span>
              <span className="text-left font-medium text-foreground sm:text-right">
                {submittedData.location}
              </span>
            </div>
            <div className="flex flex-col gap-0.5 py-1 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
              <span className="shrink-0 text-muted-foreground">Experience</span>
              <span className="text-left font-medium text-foreground sm:text-right">
                {submittedData.experienceLevel}
              </span>
            </div>
            <div className="flex flex-col gap-0.5 py-1 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
              <span className="shrink-0 text-muted-foreground">Key Skills</span>
              <span className="text-left font-medium text-foreground sm:text-right">
                {submittedData.skills}
              </span>
            </div>
            <div className="flex flex-col gap-0.5 py-1 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
              <span className="shrink-0 text-muted-foreground">Expected Salary</span>
              <span className="text-left font-medium text-foreground sm:text-right">
                {submittedData.expectedSalary}
              </span>
            </div>
            <div className="flex flex-col gap-0.5 py-1 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
              <span className="shrink-0 text-muted-foreground">Candidate</span>
              <span className="break-all text-left font-medium text-foreground sm:text-right">
                {submittedData.fullName}
              </span>
            </div>
            <div className="flex flex-col gap-0.5 py-1 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
              <span className="shrink-0 text-muted-foreground">Email</span>
              <span className="break-all text-left font-medium text-foreground sm:text-right">
                {submittedData.email}
              </span>
            </div>
          </div>

          <Button
            type="button"
            variant="secondary"
            onClick={handleReset}
            className="h-11 w-full rounded-xl font-medium text-sm shadow-none transition-transform active:scale-[0.97]">
            Reset Form
          </Button>
        </motion.div>
      ) : (
        <div className="space-y-6 sm:space-y-8">
          {/* Header & Progress Tracker */}
          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-center justify-between text-muted-foreground text-xs">
              <span className="font-medium text-muted-foreground/80 uppercase tracking-wider">
                Step {step} of 3
              </span>
              <span className="font-medium">{Math.round((step / 3) * 100)}%</span>
            </div>

            <div className="h-1 w-full overflow-hidden rounded-full bg-muted/60">
              <motion.div
                className="h-full bg-primary"
                initial={false}
                animate={{ width: `${(step / 3) * 100}%` }}
                transition={{ duration: 0.35, ease: TRANSITION_EASE }}
              />
            </div>

            <div className="pt-1 sm:pt-2">
              <h3 className="font-medium text-foreground text-xl tracking-tight sm:text-2xl">
                {STEP_LABELS[step - 1]}
              </h3>
              <p className="mt-1 text-muted-foreground text-xs sm:text-sm">
                {STEP_SUBTITLES[step - 1]}
              </p>
            </div>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 sm:space-y-8">
              <AnimatePresence mode="wait" initial={false}>
                {step === 1 ? (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, y: direction * 8, filter: "blur(2px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -direction * 8, filter: "blur(2px)" }}
                    transition={{ duration: 0.24, ease: TRANSITION_EASE }}
                    className="space-y-4 sm:space-y-6">
                    <FormField
                      control={form.control}
                      name="roleTitle"
                      render={({ field }) => (
                        <FormItem className="space-y-1.5 sm:space-y-2.5">
                          <FormLabel className="font-medium text-foreground text-xs sm:text-sm">
                            Target Role
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="e.g. Senior Frontend Engineer"
                              className="h-11 rounded-xl bg-muted/20 px-3.5 text-base shadow-none transition-colors focus-visible:bg-transparent sm:px-4 sm:text-sm"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="jobTypes"
                      render={({ field }) => (
                        <FormItem className="space-y-1.5 sm:space-y-2.5">
                          <FormLabel className="font-medium text-foreground text-xs sm:text-sm">
                            Job Type
                          </FormLabel>
                          <FormControl>
                            <div className="flex flex-wrap gap-2 pt-0.5 sm:gap-2.5">
                              {JOB_TYPES.map((type) => {
                                const isSelected = field.value?.includes(type);
                                return (
                                  <Button
                                    key={type}
                                    type="button"
                                    size="sm"
                                    variant={isSelected ? "default" : "secondary"}
                                    className="h-8.5 rounded-full px-3.5 font-medium text-xs shadow-none transition-all active:scale-[0.97] sm:h-9 sm:px-4"
                                    onClick={() => {
                                      const current = field.value || [];
                                      const next = isSelected
                                        ? current.filter((t: string) => t !== type)
                                        : [...current, type];
                                      field.onChange(next);
                                    }}>
                                    {type}
                                  </Button>
                                );
                              })}
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="location"
                      render={({ field }) => (
                        <FormItem className="space-y-1.5 sm:space-y-2.5">
                          <FormLabel className="font-medium text-foreground text-xs sm:text-sm">
                            Preferred Location
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="e.g. San Francisco, CA or Remote"
                              className="h-11 rounded-xl bg-muted/20 px-3.5 text-base shadow-none transition-colors focus-visible:bg-transparent sm:px-4 sm:text-sm"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </motion.div>
                ) : null}

                {step === 2 ? (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, y: direction * 8, filter: "blur(2px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -direction * 8, filter: "blur(2px)" }}
                    transition={{ duration: 0.24, ease: TRANSITION_EASE }}
                    className="space-y-4 sm:space-y-6">
                    <FormField
                      control={form.control}
                      name="experienceLevel"
                      render={({ field }) => (
                        <FormItem className="space-y-1.5 sm:space-y-2.5">
                          <FormLabel className="font-medium text-foreground text-xs sm:text-sm">
                            Experience Level
                          </FormLabel>
                          <FormControl>
                            <div className="flex flex-wrap gap-2 pt-0.5 sm:gap-2.5">
                              {EXPERIENCE_LEVELS.map((level) => {
                                const isSelected = field.value === level;
                                return (
                                  <Button
                                    key={level}
                                    type="button"
                                    size="sm"
                                    variant={isSelected ? "default" : "secondary"}
                                    className="h-8.5 rounded-full px-3.5 font-medium text-xs shadow-none transition-all active:scale-[0.97] sm:h-9 sm:px-4"
                                    onClick={() => field.onChange(level)}>
                                    {level}
                                  </Button>
                                );
                              })}
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="skills"
                      render={({ field }) => (
                        <FormItem className="space-y-1.5 sm:space-y-2.5">
                          <FormLabel className="font-medium text-foreground text-xs sm:text-sm">
                            Primary Skills
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="e.g. React, TypeScript, Next.js"
                              className="h-11 rounded-xl bg-muted/20 px-3.5 text-base shadow-none transition-colors focus-visible:bg-transparent sm:px-4 sm:text-sm"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="expectedSalary"
                      render={({ field }) => (
                        <FormItem className="space-y-1.5 sm:space-y-2.5">
                          <FormLabel className="font-medium text-foreground text-xs sm:text-sm">
                            Target Compensation
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="e.g. $140k - $170k / year"
                              className="h-11 rounded-xl bg-muted/20 px-3.5 text-base shadow-none transition-colors focus-visible:bg-transparent sm:px-4 sm:text-sm"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </motion.div>
                ) : null}

                {step === 3 ? (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, y: direction * 8, filter: "blur(2px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -direction * 8, filter: "blur(2px)" }}
                    transition={{ duration: 0.24, ease: TRANSITION_EASE }}
                    className="space-y-4 sm:space-y-6">
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem className="space-y-1.5 sm:space-y-2.5">
                          <FormLabel className="font-medium text-foreground text-xs sm:text-sm">
                            Full Name
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Alex Morgan"
                              className="h-11 rounded-xl bg-muted/20 px-3.5 text-base shadow-none transition-colors focus-visible:bg-transparent sm:px-4 sm:text-sm"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem className="space-y-1.5 sm:space-y-2.5">
                          <FormLabel className="font-medium text-foreground text-xs sm:text-sm">
                            Work Email
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="alex@example.com"
                              className="h-11 rounded-xl bg-muted/20 px-3.5 text-base shadow-none transition-colors focus-visible:bg-transparent sm:px-4 sm:text-sm"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="portfolioUrl"
                      render={({ field }) => (
                        <FormItem className="space-y-1.5 sm:space-y-2.5">
                          <FormLabel className="font-medium text-foreground text-xs sm:text-sm">
                            Portfolio or Profile Link
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="https://linkedin.com/in/alex"
                              className="h-11 rounded-xl bg-muted/20 px-3.5 text-base shadow-none transition-colors focus-visible:bg-transparent sm:px-4 sm:text-sm"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </motion.div>
                ) : null}
              </AnimatePresence>

              {/* Navigation Action Buttons */}
              <div className="flex items-center justify-between gap-2.5 pt-2 sm:gap-3 sm:pt-4">
                {step > 1 ? (
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={handleBack}
                    className="h-11 px-3.5 font-medium text-muted-foreground text-sm shadow-none transition-all hover:text-foreground active:scale-[0.97] sm:px-5">
                    Back
                  </Button>
                ) : (
                  <div />
                )}

                {step < 3 ? (
                  <Button
                    type="button"
                    onClick={handleNext}
                    className="h-11 flex-1 justify-center rounded-xl px-5 font-medium text-sm shadow-none transition-transform active:scale-[0.97] sm:flex-initial sm:px-7">
                    Continue
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    className="h-11 flex-1 justify-center rounded-xl px-4 font-medium text-sm shadow-none transition-transform active:scale-[0.97] sm:flex-initial sm:px-7">
                    Complete Onboarding
                  </Button>
                )}
              </div>
            </form>
          </Form>
        </div>
      )}
    </div>
  );
}
