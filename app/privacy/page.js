import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Footer } from "@/components/Contact";
import { CONTACT } from "@/lib/site";

// The SmartPay privacy notice (added 2026-10-25, security audit item #25).
// Plain language, and it only describes what SmartPay really does: keep it
// in step with the product. Linked from the footer here and from the
// parent payment page in the app.
export const metadata = {
  title: "Privacy notice | SmartPay",
  description: "What information SmartPay holds, why, who processes it, how long it is kept, and your rights.",
};

const UPDATED = "25 October 2026";

const PROVIDERS = [
  ["Render", "runs the SmartPay server"],
  ["Aiven", "hosts the database where school records are stored"],
  ["Vercel and Netlify", "serve the SmartPay website and app pages"],
  ["Paystack", "processes online payments made through payment links"],
  ["mNotify and Arkesel", "deliver the SMS reminders"],
  ["Resend", "sends account emails, such as password resets"],
  ["Cloudinary", "stores school logos and staff profile photos"],
  ["Google (Gemini)", "writes the school's optional financial summary from school-wide totals only, never names or phone numbers"],
  ["GitHub", "keeps encrypted nightly backups"],
];

const RETENTION = [
  ["While a school uses SmartPay", "The school's records are kept so it can manage its fees."],
  ["When a school stops using SmartPay", "The school is given a copy of its data, and everything is deleted within 90 days."],
  ["Students who leave and parents marked inactive", "Kept in the school's records, because fee history still matters, until the school asks for removal or stops using SmartPay."],
  ["Backups", "Encrypted, and deleted automatically after 30 days."],
];

function Section({ title, children }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-xl font-semibold text-ink">{title}</h2>
      <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-slate">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4 sm:px-8">
          <Link href="/" aria-label="SmartPay home"><Logo size={28} /></Link>
          <Link href="/" className="text-sm font-medium text-slate hover:text-ink">Back to home</Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-8">
        <h1 className="font-display text-3xl font-semibold text-ink">Privacy notice</h1>
        <p className="mt-2 text-sm text-slate-quiet">Last updated {UPDATED}</p>

        <Section title="Who we are">
          <p>
            SmartPay helps schools in Ghana send fee reminders to parents and keep track of payments. It is run by Saad Salim. If
            you have a question about your information, contact us at{" "}
            <a href={`mailto:${CONTACT.email}`} className="font-medium text-blue underline">{CONTACT.email}</a> or on WhatsApp at{" "}
            <a href={`https://wa.me/${CONTACT.whatsapp}`} className="font-medium text-blue underline">{CONTACT.phoneDisplay}</a>.
          </p>
        </Section>

        <Section title="Your school is in charge of its records">
          <p>
            Each school decides what it records in SmartPay and uses it to manage its own fees. SmartPay holds and processes that
            information on the school&apos;s behalf. School accounts are designed to keep each school&apos;s records separate, with
            access limited to that school&apos;s own staff. If you have a question
            about your child&apos;s records, you can ask the school first, or contact us.
          </p>
        </Section>

        <Section title="What we hold">
          <ul className="list-disc space-y-2 pl-5">
            <li><strong className="text-ink">About students:</strong> name, admission number and class, plus gender and date of birth if the school adds them, and their fee invoices and balances.</li>
            <li><strong className="text-ink">About parents and guardians:</strong> name and phone number, plus email and address if the school adds them, and which children they are linked to.</li>
            <li><strong className="text-ink">About payments:</strong> amount, date, method and reference. For online payments, your card or Mobile Money details are handled by Paystack. SmartPay never sees or stores card numbers or PINs.</li>
            <li><strong className="text-ink">About reminders:</strong> the messages sent and whether they were delivered. Payment links are removed from the copies we keep.</li>
            <li><strong className="text-ink">About school staff:</strong> name, email address, and a photo if they add one. Passwords are stored in a form that can&apos;t be read back. We also keep a record of logins and changes made, for security.</li>
          </ul>
        </Section>

        <Section title="What we use it for">
          <p>
            To keep each school&apos;s fee records, send fee reminders by SMS, provide secure payment links, record payments, produce
            the school&apos;s reports, and keep the service secure. We do not sell anyone&apos;s information, use it for advertising,
            or send marketing messages to parents.
          </p>
        </Section>

        <Section title="Who processes it for us">
          <p>We use these service providers, and only for the purposes listed. Some of their servers are outside Ghana.</p>
          <ul className="list-disc space-y-1.5 pl-5">
            {PROVIDERS.map(([name, purpose]) => (
              <li key={name}><strong className="text-ink">{name}</strong>: {purpose}</li>
            ))}
          </ul>
        </Section>

        <Section title="How long we keep it">
          <div className="overflow-hidden rounded-xl border border-border">
            <table className="w-full text-left text-sm">
              <tbody className="divide-y divide-border">
                {RETENTION.map(([when, what]) => (
                  <tr key={when}>
                    <th scope="row" className="w-2/5 bg-card px-4 py-3 align-top font-medium text-ink">{when}</th>
                    <td className="px-4 py-3 align-top">{what}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section title="Keeping it safe">
          <p>
            Only a school&apos;s own staff accounts can see its records. Payment links expire and only show one family&apos;s fees.
            Backups are encrypted. We keep reviewing and improving how SmartPay protects information.
          </p>
        </Section>

        <Section title="Your rights">
          <p>
            Under Ghana&apos;s Data Protection Act, 2012 (Act 843), you can ask to see the information held about you, ask for it to
            be corrected, and ask for it to be deleted or for its use to stop where the law allows. Contact your school or us, and we
            will work with the school to respond. If you are not satisfied, you can complain to Ghana&apos;s Data Protection
            Commission.
          </p>
        </Section>

        <Section title="Changes to this notice">
          <p>If we change how we handle information, we will update this page and the date at the top.</p>
        </Section>
      </main>

      <Footer />
    </>
  );
}
