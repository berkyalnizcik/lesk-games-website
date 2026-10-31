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
          LeskStudios creates approachable mobile experiences designed to make
          every short play session feel rewarding.
        </p>
      </section>

      <section className="about" id="about" aria-labelledby="about-title">
        <div className="section-heading">
          <p className="eyebrow">About us</p>
          <h2 id="about-title">Small studio, bright ideas</h2>
        </div>
        <div className="about-grid">
          <p>
            LeskStudios is an independent game studio focused on polished mobile
            experiences that are simple to start and satisfying to master.
          </p>
          <p>
            We build with curiosity, clear design, and respect for the
            player&apos;s time—one thoughtful game at a time.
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
              Quick arithmetic challenges, daily quizzes, achievements, and
              progressive game modes for building a sharper math habit.
            </p>
            <Link className="text-link" href="/privacy/daily-math-puzzle">
              Privacy Policy <span aria-hidden="true">→</span>
            </Link>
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
