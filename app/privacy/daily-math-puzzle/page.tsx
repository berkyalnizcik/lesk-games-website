import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Daily Math Puzzle Privacy Policy",
  description:
    "Privacy Policy for Daily Math Puzzle, a mobile game by LeskStudios.",
};

export default function DailyMathPuzzlePrivacyPolicy() {
  return (
    <main className="legal-shell">
      <nav className="site-nav legal-nav" aria-label="Privacy policy navigation">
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
        <Link className="legal-back" href="/">
          <span aria-hidden="true">←</span> Home
        </Link>
      </nav>

      <header className="legal-hero">
        <p className="eyebrow">Daily Math Puzzle</p>
        <h1>Privacy Policy</h1>
        <p className="legal-meta">Last updated: October 31, 2026</p>
      </header>

      <article className="legal-content">
        <p>
          Daily Math Puzzle is developed by LeskStudios. This policy explains
          what information the game and its service providers may process, why
          it is used, and the choices available to you.
        </p>

        <h2>Information stored by the game</h2>
        <p>
          Daily Math Puzzle stores gameplay information locally on your device,
          including your optional username, settings, progress, achievements,
          records, coin balance, and total points. This information saves your
          progress and personalizes the game. LeskStudios does not currently
          operate an account system or game server that receives this
          information.
        </p>
        <p>
          The in-game <strong>Remove All Data</strong> action clears local
          profile, progress, achievement, record, and settings data. The coin
          balance is intentionally retained by that action. Uninstalling the app
          clears its local app data, subject to your device and store backup
          settings.
        </p>

        <h2>Advertising and consent</h2>
        <p>
          The game uses Google Mobile Ads and Google&apos;s User Messaging
          Platform (UMP). Depending on your location, device, consent choices,
          and advertising configuration, Google and its partners may process
          information such as device identifiers, IP address, approximate
          location derived from the IP address, ad interactions, and diagnostic
          information to provide, measure, secure, and personalize or limit ads.
        </p>
        <p>
          Where required, the game asks for consent before requesting ads. You
          can revisit applicable advertising privacy choices from{" "}
          <strong>Settings → Ad Privacy Options</strong>. This entry is shown
          only when Google reports that a privacy-options form is required for
          your device.
        </p>
        <p>
          For more information, see{" "}
          <a href="https://policies.google.com/privacy">
            Google&apos;s Privacy &amp; Terms
          </a>{" "}
          and{" "}
          <a href="https://policies.google.com/technologies/partner-sites">
            how Google uses information from apps that use its services
          </a>
          .
        </p>

        <h2>Purchases</h2>
        <p>
          In-app purchases are processed by Google Play or Apple&apos;s App
          Store. LeskStudios does not receive or store your full payment-card
          information. The store may provide the app with purchase status and
          transaction information needed to deliver and restore eligible
          purchases. The store&apos;s own privacy policy applies to its
          processing.
        </p>

        <h2>Children</h2>
        <p>
          The game does not ask for a child&apos;s age and does not
          intentionally collect personal information directly from children.
          Parents or guardians who believe a child has provided personal
          information can contact LeskStudios using the address below.
          Advertising settings and store declarations will be configured to
          match the audience selected for each published version.
        </p>

        <h2>Data retention and security</h2>
        <p>
          Local gameplay information remains on the device until it is cleared,
          overwritten, or the app is uninstalled, subject to platform backup
          behavior. Third-party providers retain information according to their
          own policies. We use the platform and service-provider safeguards
          available to the app, but no method of electronic storage or
          transmission is completely secure.
        </p>

        <h2>Your choices</h2>
        <p>You can:</p>
        <ul>
          <li>
            change advertising privacy choices when the in-game option is
            available;
          </li>
          <li>reset most local gameplay data from the game&apos;s settings;</li>
          <li>
            reset all local app data through your device settings or by
            uninstalling the app;
          </li>
          <li>
            limit advertising identifiers and permissions through Android or
            iOS settings; and
          </li>
          <li>contact LeskStudios with a privacy request or question.</li>
        </ul>

        <h2>Changes to this policy</h2>
        <p>
          This policy may be updated when the game, its service providers, or
          legal requirements change. The current version and its effective date
          will be published at this URL.
        </p>

        <section className="contact-card" aria-labelledby="contact-title">
          <h2 id="contact-title">Contact</h2>
          <p>LeskStudios</p>
          <p>
            Email: <a href="mailto:byalnzck@gmail.com">byalnzck@gmail.com</a>
          </p>
        </section>
      </article>
    </main>
  );
}
