import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Daily Math Puzzle Support",
  description:
    "Get help with Daily Math Puzzle, ask about a coin purchase or report an inappropriate ad to LeskStudios.",
};

export default function DailyMathPuzzleSupport() {
  return (
    <main className="legal-shell">
      <nav className="site-nav legal-nav" aria-label="Game support navigation">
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
        <Link className="legal-back" href="/">Home</Link>
      </nav>

      <header className="legal-hero">
        <p className="eyebrow">Daily Math Puzzle</p>
        <h1>Game support</h1>
        <p className="legal-meta">
          <a className="text-link" href="#report-ad">Report an inappropriate ad</a>
        </p>
      </header>

      <article className="legal-content">
        <h2>Contact LeskStudios</h2>
        <p>
          Email{" "}
          <a href="mailto:byalnzck@gmail.com?subject=Daily%20Math%20Puzzle%20support">
            byalnzck@gmail.com
          </a>{" "}
          with a brief description of the problem, the screen where it happened
          and whether you use Android or iOS. If you are a child, ask a
          parent or guardian to contact us. Please leave out personal
          details about children, passwords, payment details and receipts.
        </p>

        <h2>Missing coins or progress</h2>
        <p>
          Your progress and coin balance are stored on the device where you
          play. Keep the game installed and avoid clearing its data while we
          look into the issue. If progress is missing, tell us which stage
          you last completed and what changed.
        </p>
        <p>
          If you bought coins, check your purchase history in Google Play or
          the App Store. If the payment went through, reopen the game with
          an internet connection and check your balance. If coins are still
          missing, avoid buying the pack again. Tell us the pack size and
          approximate purchase time.
        </p>

        <section className="contact-card" id="report-ad" aria-labelledby="report-title">
          <h2 id="report-title">Report an inappropriate ad</h2>
          <p>
            You can report an ad without opening it. Describe what you saw,
            approximately when it appeared and where it appeared in the game.
            A parent or guardian should send the report on behalf of a child.
          </p>
          <p>
            <a href="mailto:byalnzck@gmail.com?subject=Daily%20Math%20Puzzle%20ad%20report">
              Email an ad report to LeskStudios
            </a>
          </p>
          <p>
            Please leave out personal details about children, advertising
            identifiers, payment details, receipts and passwords.
          </p>
        </section>

        <h2>How ads are selected</h2>
        <p>
          Google may use information such as your approximate location, the
          game context and your privacy choices to select ads. The game
          requests child-directed ads for players under 16 and teen treatment
          for ages 16–17. Review your age group in Settings. Ad Privacy Options
          appears there when Google requires it.
        </p>
        <p>
          <Link href="/privacy/daily-math-puzzle">Read the Privacy Policy</Link>
        </p>
      </article>
    </main>
  );
}
