import Image from "next/image";
import SandwichFigure from "@/components/SandwichFigure";

export default function Home() {
  return (
    <div className="wrap">
      <header className="hero">
        <div>
          <div className="portrait">
            <Image
              src="/img/mike-wickett.jpg"
              alt="Mike Wickett"
              width={240}
              height={240}
              priority
            />
          </div>
          <h1>
            Mike
            <br />
            Wickett
          </h1>
          <p className="lede">
            Curiosity sponge. I build things for developers by day and for my
            family the rest of the time.
          </p>
        </div>

        <div>
          <SandwichFigure />
          <p className="why">
            Why all the triangles? We&rsquo;re a family of three. Our hugs have
            M and me on the outside and G squeezed in the middle as the
            cheese. And a grilled cheese should always be cut into
            triangles.
          </p>
        </div>
      </header>

      <main className="sides">
        <section className="side">
          <svg viewBox="0 0 52 52" aria-hidden="true">
            <polygon
              points="4,48 4,6 48,48"
              fill="var(--ink)"
              stroke="var(--ink)"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          </svg>
          <h2>Side one: work</h2>
          <p>
            I do product at <a href="https://clerk.com">Clerk</a>. I&rsquo;m
            part of a very small team building Clerk Protect, which keeps fake
            sign-ups and bots out of other people&rsquo;s apps. Before that I
            worked on growth and developer onboarding.
          </p>
          <p>
            Lately a lot of my curiosity goes into agentic engineering: working
            with coding agents every day, and making products that work for
            them too.
          </p>
          <p>
            Before Clerk I spent six years at HashiCorp, starting as a web
            engineer and leaving as Director of Web Engineering.
          </p>
        </section>

        <section className="side">
          <svg viewBox="0 0 52 52" aria-hidden="true">
            <polygon
              points="26,5 49,47 3,47"
              fill="var(--cheese)"
              stroke="var(--ink)"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          </svg>
          <h2>Side two: tinkering</h2>
          <p>
            <a href="https://blitzer.fun">Blitzer</a> is my score tracker for
            Dutch Blitz, a card game we take far too seriously.
          </p>
          <p>
            Most of what else I build has an audience of two or three: a
            mixtape app for G, a Jeopardy game for a 70th birthday, and
            tools for <a href="https://www.withmimi.ca">M&rsquo;s art</a>.
          </p>
          <p>Writing: I keep meaning to. Watch this space.</p>
        </section>

        <section className="side">
          <svg viewBox="0 0 52 52" aria-hidden="true">
            <polygon
              points="3,46 49,46 14,22"
              fill="var(--bread)"
              stroke="var(--ink)"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          </svg>
          <h2>Side three: everything else</h2>
          <p>
            Climbing rocks, camping, reading and cooking. I play bass and
            trumpet, with more enthusiasm than practice.
          </p>
          <p>
            I&rsquo;m happiest outdoors, ideally helping someone else enjoy it
            too.
          </p>
        </section>
      </main>

      <footer className="foot">
        <ul>
          <li>
            <a href="mailto:mike@wickett.ca">Email</a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/michael-wickett/">LinkedIn</a>
          </li>
          <li>
            <a href="https://github.com/mwickett">GitHub</a>
          </li>
          <li>
            <a href="https://x.com/mwickett">X</a>
          </li>
        </ul>
        <p>London, Ontario</p>
        <p className="disclaimer">
          Not affiliated with{" "}
          <a href="https://vercel.com">the other triangle company</a>. They do
          host this site, though.
        </p>
      </footer>
    </div>
  );
}
