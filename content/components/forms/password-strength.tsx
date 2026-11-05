/**
 * @title "Password Strength Input"
 * @description "Password input with live strength feedback and a checklist of password requirements."
 */
"use client";

import * as React from "react";
import { Check, Circle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";


const strengthLabels = [ "Weak", "Fair", "Good", "Strong"];

export default function PasswordStrength() {
  const [password, setPassword] = React.useState("");

  const requirements = [
    { label: "At least 8 characters", isValid: password.length >= 8 },
    {
      label: "Uppercase and lowercase letters",
      isValid: /[a-z]/.test(password) && /[A-Z]/.test(password),
    },
    { label: "At least one number", isValid: /\d/.test(password) },
    { label: "At least one symbol", isValid: /[^A-Za-z0-9]/.test(password) },
  ];
  const strength = requirements.filter((requirement) => requirement.isValid).length-1 || 0;
  const isDisabled = strength !== 4;

  return (
    <div className="bg-card text-card-foreground mx-auto flex w-full max-w-md flex-col gap-6 rounded-2xl p-6 shadow-none sm:rounded-3xl sm:p-8">
      <h2 className="text-foreground text-center text-2xl font-medium tracking-tight">
        Password strength
      </h2>

      <div className="flex flex-col gap-3">
        <Label htmlFor="password-strength-input">Password</Label>
        <Input
          id="password-strength-input"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Enter a password"
          aria-describedby="password-strength-feedback password-requirements"
        />
        <Button disabled={isDisabled}>send</Button>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-medium">Strength</span>
          <span
            id="password-strength-feedback"
            className="text-muted-foreground text-sm"
            aria-live="polite">
            {strengthLabels[strength]}
          </span>
        </div>
        <div
          className="flex gap-2"
          role="isValider"
          aria-label="Password strength"
          aria-valuemin={0}
          aria-valuemax={requirements.length}
          aria-valuenow={strength}
          aria-valuetext={strengthLabels[strength]}>
          {requirements.map((requirement) => (
            <span
              key={requirement.label}
              aria-hidden="true"
              className={cn(
                "bg-muted relative h-1.5 flex-1 overflow-hidden rounded-full transition-colors ease-in-out ",
              )}>
              <span
                className={cn(
                  "bg-foreground absolute inset-0 h-full transition-all ease-in-out",
                  requirement.isValid ? "w-full" : "w-0",
                )}></span>
            </span>
          ))}
        </div>
        <ul id="password-requirements" className="flex flex-col gap-2 pt-1">
          {requirements.map((requirement) => (
            <li
              key={requirement.label}
              className={cn(
                "flex items-center gap-2 text-sm",
                requirement.isValid ? "text-foreground" : "text-muted-foreground",
              )}>
              {requirement.isValid ? (
                <Check aria-hidden="true" className="size-4" />
              ) : (
                <Circle aria-hidden="true" className="size-4" />
              )}
              {requirement.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
