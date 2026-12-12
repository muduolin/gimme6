import type { Metadata } from "next";
import { DeleteForm } from "./delete-form";

export const metadata: Metadata = { title: "Data Deletion" };

export default function DataDeletion() {
  return (
    <main>
      <header className="page-hero shell">
        <h1>Request data <em>deletion.</em></h1>
        <p>Request removal of your signup from the Gimme6 website mailing list.</p>
      </header>
      <div className="content-page shell">
        <article className="legal-card">
          <h2>Website mailing list</h2>
          <p>
            Submit the email address you used to sign up. Gimme6 needs to verify that
            you control the address before removing the mailing-list record.
          </p>
          <DeleteForm />
          <h2>Gimme6 mobile app</h2>
          <p>This form handles website mailing-list requests only.</p>
        </article>
      </div>
    </main>
  );
}
