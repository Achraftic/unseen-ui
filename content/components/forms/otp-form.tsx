/**
 * @title "OTP Verification Form"
 * @description "One-time passcode verification card with Zod schema validation, automatic focus progression, and submission state."
 * @new
 */

"use client";

import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import * as React from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";

const otpSchema = z
  .string()
  .length(4, { error: "Code must be exactly 4 digits" })
  .regex(/^\d{4}$/, { error: "Code must contain only numeric digits" });

export default function OtpForm() {
  const correctOtp = "2562";
  const [inputs, setInputs] = React.useState<string[]>(["", "", "", ""]);
  const [otpIsCorrect, setOtpIsCorrect] = React.useState<boolean | null>(null);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const inputRefs = React.useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "");
    const char = value.slice(-1);

    setInputs((prev) => {
      const next = [...prev];
      next[index] = char;
      return next;
    });

    setErrorMessage(null);
    setOtpIsCorrect(null);

    if (char) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      if (inputs[index].length === 0) {
        inputRefs.current[index - 1]?.focus();
      }
      setOtpIsCorrect(null);
      setErrorMessage(null);
    }
    if (e.key === "ArrowRight") {
      inputRefs.current[index + 1]?.focus();
    }
    if (e.key === "ArrowLeft") {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 4);
    if (!pasted) return;

    const chars = pasted.split("");
    setInputs((prev) => {
      const next = [...prev];
      for (let i = 0; i < 4; i++) {
        next[i] = chars[i] || "";
      }
      return next;
    });

    setErrorMessage(null);
    setOtpIsCorrect(null);

    const targetIndex = Math.min(chars.length, 3);
    inputRefs.current[targetIndex]?.focus();
  };

  const verifyOtp = React.useCallback(() => {
    const otp = inputs.join("");
    const validation = otpSchema.safeParse(otp);

    if (!validation.success) {
      setOtpIsCorrect(false);
      setErrorMessage(validation.error.issues[0]?.message ?? "Invalid code");
      return;
    }

    if (otp === correctOtp) {
      setOtpIsCorrect(true);
      setErrorMessage(null);
      inputRefs.current[inputs.length - 1]?.blur();
      alert(
        `Form Data (before sending to server):\n\n${JSON.stringify({ otpCode: otp }, null, 2)}`,
      );
    } else {
      setOtpIsCorrect(false);
      setErrorMessage("Invalid code. Try again or resend.");
    }
  }, [inputs]);

  React.useEffect(() => {
    if (inputs.every((input) => input.length === 1)) {
      verifyOtp();
    }
  }, [inputs, verifyOtp]);

  const handleResend = () => {
    setInputs(["", "", "", ""]);
    setOtpIsCorrect(null);
    setErrorMessage(null);
    inputRefs.current[0]?.focus();
  };

  return (
    <div className="bg-card text-card-foreground mx-auto w-full max-w-sm rounded-2xl p-8 text-center shadow-none sm:rounded-3xl md:p-10">
      <div className="mb-5 space-y-1.5 sm:mb-6">
        <h2 className="text-foreground text-xl font-medium tracking-tight sm:text-2xl">
          Enter Verification Code
        </h2>
        <p className="text-muted-foreground text-xs sm:text-sm">
          We sent a 4-digit code to your email
        </p>
      </div>

      <div className="space-y-5 sm:space-y-6">
        <div className="flex items-center justify-center gap-2 sm:gap-2.5">
          {inputs.map((input, index) => {
            return (
              <motion.input
                key={`otp-digit-${index}`}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                data-1p-ignore
                data-lpignore="true"
                spellCheck={false}
                maxLength={1}
                aria-label={`Digit ${index + 1} of 4`}
                onPaste={handlePaste}
                className={cn(
                  "bg-muted text-foreground size-10 rounded-xl text-center text-base font-medium shadow-none transition-all outline-none sm:size-12 sm:text-lg",
                  "focus:ring-ring/40 focus:bg-transparent focus:ring-2",
                  otpIsCorrect === true &&
                    "bg-emerald-500/15 text-emerald-600 focus:ring-emerald-500/40 dark:text-emerald-400",
                  otpIsCorrect === false &&
                    "bg-destructive/10 text-destructive focus:ring-destructive/40",
                )}
                value={input}
                onChange={(e) => handleChange(index, e)}
                onKeyDown={(e) => handleKeyDown(index, e)}
              />
            );
          })}
        </div>

        {errorMessage ? (
          <p role="alert" aria-live="assertive" className="text-destructive text-xs">
            {errorMessage}
          </p>
        ) : null}

        {otpIsCorrect === true ? (
          <p
            role="status"
            aria-live="polite"
            className="text-xs text-emerald-600 dark:text-emerald-400">
            Code verified successfully.
          </p>
        ) : null}

        <div className="text-muted-foreground flex items-center justify-center gap-1.5 pt-1 text-xs">
          <span>Didn&apos;t receive code?</span>
          <Button
            type="button"
            variant="link"
            size="sm"
            onClick={handleResend}
            className="text-foreground h-auto p-0 text-xs font-medium underline-offset-4 hover:underline">
            Resend
          </Button>
        </div>
        <p className="text-muted-foreground text-xs">
          the code is <span className="text-foreground">2562</span>
        </p>
      </div>
    </div>
  );
}
