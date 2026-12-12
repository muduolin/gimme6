import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms for visiting and using the Gimme6 marketing website.",
};

export default function Terms() {
  return (
    <main>
      <header className="page-hero shell">
        <h1>Terms of Use</h1>
        <p>Terms for visiting and using the Gimme6 website.</p>
      </header>
      <div className="content-page shell">
        <article className="legal-card">
          <p className="updated">Last updated December 4, 2026</p>
          <h2>Scope</h2>
          <p>
            These terms apply to the Gimme6 marketing website, including its articles
            and mailing-list form. The Gimme6 mobile app is outside the scope of these
            website terms.
          </p>
          <h2>Website content</h2>
          <p>
            Gimme6 is a mobile app designed to help people manage stress before
            high-pressure events such as interviews and speeches. The website provides
            general information about Gimme6 and its intended use. Website content
            should not be used as medical advice.
          </p>
          <h2>Using the website</h2>
          <p>
            Use the website lawfully. Do not disrupt its operation, attempt to access
            restricted systems, or submit someone else’s email address without permission.
            You may share links to the site. Commercial reuse of Gimme6’s branding or
            original content requires permission unless permitted by law.
          </p>
          <h2>Mailing list</h2>
          <p>
            Joining the mailing list is optional and does not create an app account.
            The <a href="/privacy">Privacy Policy</a> explains what we collect when
            you sign up and how to remove your record.
          </p>
          <h2>Changes to the website and these terms</h2>
          <p>
            We may update the website or these terms. The date at the top of this
            page shows when the terms were last updated.
          </p>
        </article>
      </div>
    </main>
  );
}
