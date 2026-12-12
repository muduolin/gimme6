import Link from "next/link";
import { MailingListForm } from "./mailing-list-form";

const moments = [
  { title: "Job interviews", copy: "For the minutes before you walk into the room or click Join.", color: "coral" },
  { title: "Speeches", copy: "For the moment backstage when you’re about to take the microphone.", color: "sage" },
  { title: "Presentations", copy: "For the pause between opening your slides and saying your first words.", color: "sky" },
];

export default function Home() {
  return (
    <main>
      <section className="hero shell">
        <div className="hero-copy reveal">
          <p className="eyebrow">Your interview starts in ten minutes</p>
          <h1>Take a moment before <em>your big moment.</em></h1>
          <p className="lede">
            Gimme6 is a mobile app that helps you manage stress and anxiety before
            job interviews, speeches, and other high-pressure events.
          </p>
          <div className="hero-actions">
            <a className="button" href="#early-access">Get Gimme6 updates</a>
            <a className="text-link" href="#how-it-works">Explore Gimme6</a>
          </div>
        </div>
        <div className="hero-art reveal" aria-hidden="true">
          <div className="sun-orbit"><span /></div>
          <div className="product-card moment-card">
            <p className="eyebrow">Before you begin</p>
            <p className="card-date">The moments before it matters</p>
            <div className="plan-row peach">Waiting for the interview to start</div>
            <div className="plan-row mint">About to speak in front of a room</div>
            <div className="plan-row lilac">Getting ready to present</div>
          </div>
        </div>
      </section>

      <section className="how shell" id="how-it-works">
        <div className="journal-head">
          <div><p className="eyebrow">When to open Gimme6</p><h2>The moments it’s made for</h2></div>
        </div>
        <div className="post-grid">
          {moments.map(({title, copy, color}) => (
            <article className={`post-card ${color}`} key={title}>
              <h3>{title}</h3>
              <div>{copy}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="manifesto">
        <div className="shell narrow">
          <h2>Make space before you step in.</h2>
          <p>The Gimme6 app is there for the minutes before a high-pressure event.</p>
          <p><Link className="text-link" href="/blog">Read the Gimme6 journal</Link></p>
        </div>
      </section>

      <section className="signup-band" id="early-access">
        <div className="shell signup-layout">
          <div>
            <h2>Stay in the loop.</h2>
            <p>Get product news and updates from Gimme6.</p>
          </div>
          <MailingListForm />
        </div>
      </section>
    </main>
  );
}
