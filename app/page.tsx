import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <nav className="site-nav" aria-label="Primary navigation">
        <Link className="brand" href="/">
          <Image
            src="/lesk-studios.png"
            alt=""
            width={512}
            height={512}
            priority
            unoptimized
          />
          <span>LeskStudios</span>
        </Link>
        <div className="nav-links">
          <a className="nav-link" href="#about">
            About
          </a>
          <a className="nav-link" href="#games">
            Games
          </a>
          <Link className="nav-link" href="/privacy/daily-math-puzzle">
            Privacy
          </Link>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-glow" aria-hidden="true" />
        <p className="eyebrow">Independent mobile games</p>
        <h1>Playful ideas.<br />Thoughtful games.</h1>
        <p className="hero-copy">
          LeskStudios makes mobile games for kids and adults.
          Start with a quick puzzle and see how far you can go.
        </p>
      </section>

      <section className="about" id="about" aria-labelledby="about-title">
        <div className="section-heading">
          <p className="eyebrow">About us</p>
          <h2 id="about-title">Small studio, bright ideas</h2>
        </div>
        <div className="about-grid">
          <p>
            We&apos;re an independent studio making games that fit into a few
            minutes of your day.
          </p>
          <p>
            We start with simple rules and introduce new challenges as you
            play, so there&apos;s always another skill to practice.
          </p>
        </div>
      </section>

      <section className="games" id="games" aria-labelledby="games-title">
        <div className="section-heading">
          <p className="eyebrow">Our games</p>
          <h2 id="games-title">Made for curious minds</h2>
        </div>

        <article className="game-card">
          <div className="game-mark" aria-hidden="true">
            1+1
          </div>
          <div className="game-copy">
            <p className="card-kicker">Coming to mobile</p>
            <h3>Daily Math Puzzle</h3>
            <p>
              Start with simple sums, earn stars and unlock tougher stages.
              Try the daily quiz or replay a round to beat your best score.
            </p>
            <div className="footer-links flex-wrap">
              <Link className="text-link" href="/support/daily-math-puzzle">
                Game support
              </Link>
              <Link className="text-link" href="/privacy/daily-math-puzzle">
                Privacy Policy
              </Link>
            </div>
          </div>
        </article>
      </section>

      <footer>
        <span>© 2026 LeskStudios</span>
        <div className="footer-links">
          <Link href="/privacy/daily-math-puzzle">Privacy</Link>
          <a href="mailto:byalnzck@gmail.com">Contact</a>
        </div>
      </footer>
    </main>
  );
}
