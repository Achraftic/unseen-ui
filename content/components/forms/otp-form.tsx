/**
 * @title "Otp Form"
 * @description "otp code input fields with verification button."
 */

"use client";

import { cn } from "cn";
import { motion } from "motion/react";
import { type ChangeEvent, useEffect, useRef, useState } from "react";
export default function OtpForm() {
  const correctOtp = "2562";
  const [inputs, setInputs] = useState<string[]>(["", "", "", ""]);
  const [otpIsCorrect, setOtpIsCorrect] = useState<boolean | null>(null);
  const inputRefs = useRef<HTMLInputElement[]>([]);

  const handleChange = (index: number, e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const { selectionStart, selectionEnd } = e.target;
    setInputs((prev) => {
      const newInputs = [...prev];
      newInputs[index] = e.target.value;
      return newInputs;
    });
    if (value.length === 1) {
      inputRefs.current[index + 1]?.focus();
    }
    window.requestAnimationFrame(() => {
      if (inputRefs.current[index]) {
        inputRefs.current[index]!.setSelectionRange(selectionStart, selectionEnd);
      }
    });
  };
  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    console.log(e.key);
    if (e.key === "Backspace") {
      if (inputs[index].length === 0) {
        inputRefs.current[index - 1]?.focus();
      }
      setOtpIsCorrect(null);
    }
    if (e.key === "ArrowRight") {
      inputRefs.current[index + 1]?.focus();
    }
    if (e.key === "ArrowLeft") {
      inputRefs.current[index - 1]?.focus();
    }
  };
  const verifyOtp = () => {
    const otp = inputs.join("");
    if (otp === correctOtp) {
      setOtpIsCorrect(true);
      inputRefs.current[inputs.length - 1]?.blur();
      console.log("Otp is correct");
    } else {
      setOtpIsCorrect(false);
      console.log("Otp is incorrect");
    }
  };

  useEffect(() => {
    if (inputs.every((input) => input.length === 1)) {
      verifyOtp();
    }
  }, [inputs]);

  return (
    <div>
      <div className="flex items-center justify-center gap-2">
        {inputs.map((input, index) => {
          return (
            <motion.input
              key={index}
              ref={(el) => {
                if (el) {
                  inputRefs.current[index] = el;
                }
              }}
              type="text"
              maxLength={1}
              className={cn(
                "size-10 rounded-md border-2 border-input text-center focus:outline-1",
                otpIsCorrect && "border-green-500 outline-green-300",
                otpIsCorrect === false && "border-red-500 outline-red-300",
                otpIsCorrect == null && "border-input outline-input",
              )}
              value={input}
              onChange={(e) => handleChange(index, e)}
              onKeyDown={(e) => handleKeyDown(index, e)}
            />
          );
        })}
      </div>
    </div>
  );
}
