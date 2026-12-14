"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { PROFILE } from "@/lib/data";

const endpoint = "https://formspree.io/f/xwvdwdpk";

export function Contact() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name")).trim();
    const message = String(data.get("message")).trim();
    if (!name || !message) {
      const field = form.querySelector<HTMLInputElement | HTMLTextAreaElement>(
        name ? "textarea" : "input",
      )!;
      field.setCustomValidity(name ? "Enter a message." : "Enter your name.");
      field.reportValidity();
      return;
    }
    setStatus("sending");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        signal: controller.signal,
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email: data.get("email"),
          message,
          _subject: "Portfolio contact from " + name,
        }),
      });
      if (!response.ok) throw new Error("Contact form rejected");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      clearTimeout(timeout);
    }
  }
  return (
    <section id="contact" className="wrap split block-section">
      <div className="contact-info">
        <h2>
          Let’s talk<span>.</span>
        </h2>
        <p>Have a project in mind or a role to discuss?</p>
        <a href={"mailto:" + PROFILE.email}>
          <Mail />
          {PROFILE.email}
        </a>
        <a href={"tel:" + PROFILE.phone.replaceAll(" ", "")}>
          <Phone />
          {PROFILE.phone}
        </a>
        <div className="profiles">
          <a
            className="text-link"
            href={PROFILE.socials.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub <ArrowUpRight />
          </a>
          <a
            className="text-link"
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <ArrowUpRight />
          </a>
        </div>
      </div>
      <form
        action={endpoint}
        method="post"
        onSubmit={submit}
        onInput={(e) => {
          (e.target as HTMLInputElement).setCustomValidity("");
          setStatus("idle");
        }}
      >
        <fieldset disabled={status === "sending"}>
          <label>
            Name
            <input autoComplete="name" name="name" maxLength={100} required />
          </label>
          <label>
            Email
            <input
              type="email"
              autoComplete="email"
              name="email"
              maxLength={254}
              required
            />
          </label>
          <label className="col-span-full">
            Message
            <textarea name="message" maxLength={5000} rows={4} required />
          </label>
          <button className="pill primary col-span-full justify-self-start">
            {status === "sending" ? "Sending…" : "Send message"}{" "}
            <ArrowUpRight />
          </button>
        </fieldset>
        <p role="status">
          {status === "success" &&
            "Thanks for reaching out. Your message was sent."}
          {status === "error" && (
            <>
              I couldn’t confirm delivery. Please try again or{" "}
              <a className="underline" href={"mailto:" + PROFILE.email}>
                email me directly
              </a>
              .
            </>
          )}
        </p>
      </form>
    </section>
  );
}
