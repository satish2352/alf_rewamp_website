"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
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
      <div className="rounded-2xl border-2 border-alf-red/20 bg-alf-red/[0.03] p-8 text-center md:p-10">
        <h3 className="text-alf-red">Thank you</h3>
        <p className="mt-2 text-muted-foreground">
          Your message has been received. We will be in touch shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="name" label="Name *">
          <Input id="name" type="text" required />
        </Field>
        <Field id="designation" label="Designation">
          <Input id="designation" type="text" />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="company" label="Company Name *">
          <Input id="company" type="text" required />
        </Field>
        <Field id="email" label="Email Address *">
          <Input id="email" type="email" required />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="phone" label="Phone Number *">
          <Input id="phone" type="tel" required />
        </Field>
        <Field id="subject" label="Subject *">
          <Input id="subject" type="text" required />
        </Field>
      </div>
      <Field id="interest" label="Requirement / Product Interested In">
        <Select>
          <SelectTrigger id="interest">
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
        <Textarea id="message" required />
      </Field>
      <label className="flex items-center gap-2.5 text-sm text-muted-foreground">
        <input type="checkbox" required className="h-4 w-4 accent-alf-red" />
        I agree to the Privacy Policy
      </label>
      <Button type="submit" size="lg" className="mt-2 self-start">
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
      <Label htmlFor={id} className="mb-2 block">
        {label}
      </Label>
      {children}
    </div>
  );
}
