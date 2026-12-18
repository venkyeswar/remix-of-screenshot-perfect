import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { submitContact } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact.schema";

import { GlowButton, Reveal, SectionHeading } from "./effects";
import { contactItems } from "./more-sections";

type Errors = Partial<Record<"name" | "email" | "subject" | "message", string>>;
const empty = { name: "", email: "", subject: "", message: "" };

export function Contact() {
  const send = useServerFn(submitContact);
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (res) => {
      if (res.ok) {
        setSent(true);
        setValues(empty);
        toast.success("Message sent. Thank you for reaching out!");
      } else {
        toast.error("Your message could not be sent. Please try again or email me directly.");
      }
    },
    onError: () => toast.error("Your message could not be sent. Please try again or email me directly."),
  });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(false);
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "name" || key === "email" || key === "subject" || key === "message") {
          next[key] ??= issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  };

  const field = (name: keyof typeof empty) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
    onChange: (e: { target: { value: string } }) => setValues((v) => ({ ...v, [name]: e.target.value })),
  });
  const err = (name: keyof typeof empty) =>
    errors[name] ? (
      <p id={`contact-${name}-error`} className="mt-1.5 text-sm text-destructive">
        {errors[name]}
      </p>
    ) : null;

  return (
    <section id="contact" className="relative overflow-hidden px-4 py-24 md:py-32">
      <div aria-hidden="true" className="blob -right-40 top-20 h-96 w-96 bg-neon-purple" />
      <div aria-hidden="true" className="blob -left-40 bottom-0 h-96 w-96 bg-neon-cyan" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something"
          accent="great"
          subtitle="Open to frontend roles, freelance work and interesting collaborations."
        />
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <ul className="grid gap-4">
            {contactItems.map(({ icon: Icon, label, value, href }, i) => (
              <li key={label}>
                <Reveal delay={i * 70}>
                  <div className="group glass glow-card grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl p-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-neon-cyan/10 text-neon-cyan transition-transform duration-500 group-hover:rotate-12">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
                      {href ? (
                        <a
                          href={href}
                          {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="link-underline block truncate pb-0.5 font-medium"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="truncate font-medium">{value}</p>
                      )}
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal delay={120}>
            <form onSubmit={onSubmit} noValidate className="glass rounded-3xl p-6 md:p-9" aria-label="Contact form">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-medium">
                    Name
                  </label>
                  <input {...field("name")} type="text" autoComplete="name" maxLength={100} className="field" placeholder="Your name" />
                  {err("name")}
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-medium">
                    Email
                  </label>
                  <input {...field("email")} type="email" autoComplete="email" maxLength={255} className="field" placeholder="you@company.com" />
                  {err("email")}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="contact-subject" className="mb-2 block text-sm font-medium">
                    Subject
                  </label>
                  <input {...field("subject")} type="text" maxLength={150} className="field" placeholder="What is this about?" />
                  {err("subject")}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="contact-message" className="mb-2 block text-sm font-medium">
                    Message
                  </label>
                  <textarea {...field("message")} rows={5} maxLength={2000} className="field resize-y" placeholder="Tell me about the role or project" />
                  {err("message")}
                </div>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <GlowButton type="submit" variant="primary" disabled={mutation.isPending}>
                  <Send className="h-4 w-4" aria-hidden="true" /> {mutation.isPending ? "Sending…" : "Send Message"}
                </GlowButton>
                <p role="status" className="text-sm text-neon-cyan">
                  {sent ? "Thanks! Your message has been received." : ""}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
