"use client";

import { useState } from "react";
import { Button } from "@astryxdesign/core/Button";
import { TextInput } from "@astryxdesign/core/TextInput";
import { Section } from "./section";

export const NewsLetter = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <Section
      label="Sign up for news"
      title="Stay ahead of the curve."
      intro="Technology insights for founders, CTOs, and enterprise teams — industry trends, engineering best practices, and NextTab updates delivered weekly."
    >
      {submitted ? (
        <p role="status" className="font-mono text-sm uppercase">✓ You're subscribed. Thanks!</p>
      ) : (
        <form onSubmit={handleSubmit} className="flex max-w-xl flex-col gap-3 sm:flex-row sm:items-center">
          <TextInput
            type="email"
            label="Email"
            isLabelHidden
            isRequired
            size="lg"
            width="100%"
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={setEmail}
          />
          <div className="shrink-0">
            <Button label="Subscribe" type="submit" variant="primary" size="lg" width="100%" />
          </div>
        </form>
      )}
    </Section>
  );
};
