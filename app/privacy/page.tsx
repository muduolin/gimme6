import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How the Gimme6 website handles mailing-list information.",
};

export default function Privacy() {
  return (
    <main>
      <header className="page-hero shell">
        <h1>Privacy Policy</h1>
        <p>How we handle information when you visit the Gimme6 website.</p>
      </header>
      <div className="content-page shell">
        <article className="legal-card">
          <p className="updated">Last updated December 4, 2026</p>
          <h2>What this policy covers</h2>
          <p>
            This policy applies to the Gimme6 marketing website and its mailing list.
            Information you provide while using the Gimme6 mobile app is outside the
            scope of this website policy.
          </p>
          <h2>Information we collect</h2>
          <p>
            If you sign up for the mailing list, we store your email address, when
            you gave consent, and that you signed up through the website. Our hosting
            provider may process technical information such as your IP address,
            browser type, and request logs to operate and protect the site.
          </p>
          <h2>How we use and handle it</h2>
          <p>
            We use your email address to send the Gimme6 updates you signed up for.
            We use the consent record to track your signup. Providers that support
            the website and mailing list may process information to provide those services.
          </p>
          <h2>Unsubscribe or delete your signup</h2>
          <p>
            To request removal of your email address and consent record, use the
            {" "}<a href="/data-deletion">data deletion page</a>. We use the email
            address you submit there to process your request.
            If you receive a Gimme6 mailing-list email, you can also use its
            unsubscribe link.
          </p>
        </article>
      </div>
    </main>
  );
}
