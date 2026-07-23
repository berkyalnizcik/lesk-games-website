import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <nav className="site-nav" aria-label="Primary navigation">
        <Link className="brand" href="/">
          <Image
            src="/lesk-games.jpg"
            alt=""
            width={512}
            height={512}
            priority
          />
          <span>Lesk Games</span>
        </Link>
        <a className="nav-link" href="mailto:byalnzck@gmail.com">
          Contact
        </a>
      </nav>

      <section className="hero">
        <div className="hero-glow" aria-hidden="true" />
        <p className="eyebrow">Independent mobile games</p>
        <h1>Playful ideas.<br />Thoughtful games.</h1>
        <p className="hero-copy">
          Lesk Games creates approachable mobile experiences designed to make
          every short play session feel rewarding.
        </p>
      </section>

      <section className="games" aria-labelledby="games-title">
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
        <span>© 2026 Lesk Games</span>
        <a href="mailto:byalnzck@gmail.com">byalnzck@gmail.com</a>
      </footer>
    </main>
  );
}
