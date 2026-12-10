"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@astryxdesign/core/Button";
import { TextArea } from "@astryxdesign/core/TextArea";
import { TextInput } from "@astryxdesign/core/TextInput";

export function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", subject: "", message: "" });
  const field = (name) => ({
    value: values[name],
    onChange: (value) => setValues((current) => ({ ...current, [name]: value })),
    htmlName: name,
    isRequired: true,
    size: "lg",
    width: "100%",
  });

  // TODO: submissions are not sent anywhere yet.
  const handleSubmit = (e) => e.preventDefault();

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 border border-ink bg-white p-8 shadow-block">
      <div className="grid gap-5 md:grid-cols-2">
        <TextInput label="Name" placeholder="Your name" autoComplete="name" {...field("name")} />
        <TextInput label="Email" type="email" placeholder="you@company.com" autoComplete="email" {...field("email")} />
      </div>
      <TextInput label="Subject" placeholder="What's this about?" {...field("subject")} />
      <TextArea label="Message" placeholder="Tell us about your project..." rows={5} {...field("message")} />
      <div>
        <Button label="Send message" type="submit" variant="primary" size="lg" endContent={<Send className="size-4" />} />
      </div>
    </form>
  );
}
