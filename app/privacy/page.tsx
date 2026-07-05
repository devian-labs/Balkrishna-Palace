import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${site.name}.`,
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-cream mb-8">
          Privacy Policy
        </h1>
        <div className="space-y-6 font-garamond text-lg text-cream/60 leading-relaxed">
          <p>
            The Balkrishna Palace (&ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy. This
            policy explains what information we collect when you book a stay or
            contact us, and how we use it.
          </p>
          <Section title="Information We Collect">
            When you make a booking we collect your name, email address, phone
            number, stay dates and any special requests. Payment is processed
            securely by Razorpay; we do not store your card or banking details on
            our servers.
          </Section>
          <Section title="How We Use It">
            We use your details solely to process and confirm your reservation,
            communicate about your stay, and meet legal and accounting
            requirements. Your booking is created in our property-management
            system (eZee) to service your stay.
          </Section>
          <Section title="Sharing">
            We share information only with service providers needed to deliver
            your booking — our payment gateway (Razorpay), reservation system
            (eZee) and email provider. We never sell your personal data.
          </Section>
          <Section title="Your Rights">
            You may request access to, correction of, or deletion of your personal
            data by contacting us at {site.email} or {site.phoneDisplay}.
          </Section>
          <Section title="Contact">
            {site.name}, {site.address.street}, {site.address.locality},{" "}
            {site.address.region} {site.address.postalCode}. Email: {site.email}.
          </Section>
        </div>
      </main>
      <Footer />
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-serif text-xl text-cream mb-2">{title}</h2>
      <p>{children}</p>
    </div>
  );
}
