import type { Metadata } from "next";
import { Page } from "@/components/Page";
import { Placeholder } from "@/components/Placeholder";
import { CONTACT_EMAIL } from "@/lib/site";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to TensAI about what AI can do for your business.",
};

export default function ContactPage() {
  return (
    <Page>
      <section className="shell grid gap-14 pt-16 pb-[clamp(80px,10vw,128px)] md:grid-cols-2 md:pt-24">
        <div>
          <h1 className="title">Let&rsquo;s talk</h1>
          <p className="lead mt-4 max-w-[40ch]">
            Tell us what you would like AI to do for your business, or ask about one of
            our products.
          </p>
          {CONTACT_EMAIL ? (
            <a href={`mailto:${CONTACT_EMAIL}`} className="link-underlined mt-6 inline-block text-lg">
              {CONTACT_EMAIL}
            </a>
          ) : (
            <Placeholder className="mt-6">
              public contact email address
            </Placeholder>
          )}
        </div>
        <ContactForm />
      </section>
    </Page>
  );
}
