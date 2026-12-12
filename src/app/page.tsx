import Image from "next/image";
import SandwichFigure from "@/components/SandwichFigure";
import SmallBites from "@/components/SmallBites";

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
              preload
            />
          </div>
          <h1>
            Mike
            <br />
            Wickett
          </h1>
          <p className="lede">
            I&rsquo;m a hands-on, technical product person at{" "}
            <a href="https://clerk.com">Clerk</a>. I also build software for the
            other two people in this sandwich.
          </p>
        </div>

        <div>
          <SandwichFigure />
          <p className="why">
            M and I are the bread. G is the cheese. And a grilled cheese should
            always be cut into triangles.
          </p>
        </div>
      </header>

      <main>
        <div className="sides">
          <section className="side">
            <h2>
              <svg viewBox="0 0 52 52" aria-hidden="true">
                <polygon points="26,5 49,47 3,47" fill="var(--cheese)" />
              </svg>
              At home
            </h2>
            <div>
              <p>
                Most of my side projects are for small audiences. I made a
                mixtape app for G&rsquo;s Yoto Player, some tools for{" "}
                <a href="https://www.withmimi.ca">M&rsquo;s art</a> and a
                Jeopardy game for my father-in-law&rsquo;s 70th birthday.
              </p>
              <p>
                I built <a href="https://blitzer.fun">Blitzer</a> to keep score
                when we play Dutch Blitz, a card game we take far too seriously.
              </p>
            </div>
          </section>

          <section className="side">
            <h2>
              <svg viewBox="0 0 52 52" aria-hidden="true">
                <polygon points="4,48 4,6 48,48" fill="currentColor" />
              </svg>
              At work
            </h2>
            <div>
              <p>
                I&rsquo;m on the small team building{" "}
                <a href="https://clerk.com/protect">Clerk Protect</a>. Abuse and
                fraud are a massive challenge and we&rsquo;re creating tools and
                systems to help our customers stop them <em>and</em> fight back.
              </p>
              <p>
                I use coding agents every day. I&rsquo;m also trying to make the
                things I build easier for them to use.
              </p>
              <p>
                Previously I was a Director of Engineering at HashiCorp, and before
                that I worked in agency land.
              </p>
            </div>
          </section>

          <section className="side">
            <h2>
              <svg viewBox="0 0 52 52" aria-hidden="true">
                <polygon points="3,46 49,46 14,22" fill="var(--bread)" />
              </svg>
              Offline
            </h2>
            <div>
              <p>
                I&rsquo;m happiest outdoors, ideally helping someone else enjoy
                it too. I climb rocks, camp, read and cook.
              </p>
              <p>
                I play bass and trumpet, with more enthusiasm than practice.
              </p>
            </div>
          </section>
        </div>

        <SmallBites />
      </main>

      <footer className="foot">
        <ul>
          <li>
            <a href="mailto:mike@wickett.ca">mike@wickett.ca</a>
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
        <p>Curiosity sponge in London, Ontario</p>
        <p className="disclaimer">
          Not affiliated with{" "}
          <a href="https://vercel.com">the other triangle company</a>. They do
          host this site, though.
        </p>
      </footer>
    </div>
  );
}
