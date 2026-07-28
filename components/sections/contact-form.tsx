"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const interestOptions = [
  "Chassis Frames",
  "Hydroformed Components",
  "Hot Stamped Parts",
  "Suspension Assemblies",
  "Stampings",
  "Load Bodies",
  "Product Engineering (FSS)",
  "Other",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center rounded-[24px] border border-[#E31E24]/20 bg-[linear-gradient(180deg,rgba(227,30,36,0.06)_0%,transparent_100%)] p-10 text-center">
        <span
          aria-hidden
          className="grid h-16 w-16 place-items-center rounded-full bg-[linear-gradient(140deg,#E31E24_0%,#B11217_100%)] text-white shadow-[0_20px_36px_-16px_rgba(227,30,36,0.95)]"
        >
          <Check className="h-7 w-7" strokeWidth={2.5} />
        </span>
        <h3 className="mt-6 text-[24px] font-extrabold tracking-[-0.03em] text-[#111111]">
          Thank you
        </h3>
        <p className="mt-3 max-w-[400px] text-[15px] leading-[1.8] text-[#666666]">
          Your message has been received. Our team will be in touch shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
      <div className="grid gap-3.5 sm:grid-cols-2">
        <Field id="name" label="Name *">
          <Input
            className="h-[46px] rounded-xl"
            id="name"
            type="text"
            required
          />
        </Field>
        <Field id="designation" label="Designation">
          <Input className="h-[46px] rounded-xl" id="designation" type="text" />
        </Field>
      </div>
      <div className="grid gap-3.5 sm:grid-cols-2">
        <Field id="company" label="Company Name *">
          <Input
            className="h-[46px] rounded-xl"
            id="company"
            type="text"
            required
          />
        </Field>
        <Field id="email" label="Email Address *">
          <Input
            className="h-[46px] rounded-xl"
            id="email"
            type="email"
            required
          />
        </Field>
      </div>
      <div className="grid gap-3.5 sm:grid-cols-2">
        <Field id="phone" label="Phone Number *">
          <Input
            className="h-[46px] rounded-xl"
            id="phone"
            type="tel"
            required
          />
        </Field>
        <Field id="subject" label="Subject *">
          <Input
            className="h-[46px] rounded-xl"
            id="subject"
            type="text"
            required
          />
        </Field>
      </div>
      <Field id="interest" label="Requirement / Product Interested In">
        <Select>
          <SelectTrigger className="h-[46px] rounded-xl" id="interest">
            <SelectValue placeholder="Select a product" />
          </SelectTrigger>
          <SelectContent>
            {interestOptions.map((opt) => (
              <SelectItem key={opt} value={opt}>
                {opt}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <Field id="message" label="Your Message *">
        <Textarea className="min-h-[110px] rounded-xl" id="message" required />
      </Field>
      <label className="mt-1 flex items-center gap-3 text-[14px] text-[#666666]">
        <input
          type="checkbox"
          required
          className="h-[18px] w-[18px] rounded accent-[#E31E24]"
        />
        I agree to the Privacy Policy
      </label>

      <Button
        type="submit"
        size="lg"
        className="group/send mt-2 h-[50px] self-start rounded-full px-7 shadow-[0_22px_44px_-18px_rgba(227,30,36,0.95)]"
      >
        Send Message
        <ArrowRight className="btn-arrow h-4 w-4" />
      </Button>
    </form>
  );
}

function Field({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Label
        htmlFor={id}
        className="mb-2 block font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-[#666666]"
      >
        {label}
      </Label>
      {children}
    </div>
  );
}
