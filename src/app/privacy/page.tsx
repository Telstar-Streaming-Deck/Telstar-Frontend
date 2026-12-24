import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaLock } from "react-icons/fa";
import { MdVerifiedUser, MdDesktopWindows } from "react-icons/md";
import BackButton from "@/components/BackButton";

export const metadata: Metadata = {
  title: "Telstar | Privacy Policy",
  description:
    "What Telstar collects, why we need it, and how you stay in control.",
};

const OPERATOR_NAME = "Telstar";
const CONTACT_EMAIL = "dev.sushant171@gmail.com";
const LOG_DAYS = "30-90";
const RESPONSE_DAYS = "15";
const MINIMUM_AGE = "8";
const LAST_UPDATED = "24 December 2026";

const highlights = [
  {
    Icon: FaLock,
    title: "Passwords are hashed",
    text: "We store a one-way Argon2 hash, never your actual password.",
  },
  {
    Icon: MdVerifiedUser,
    title: "Twitch access is encrypted",
    text: "Tokens for streaming features are encrypted at rest, and you can revoke them any time",
  },
  {
    Icon: MdDesktopWindows,
    title: "OBS secrets stay on your PC",
    text: "Your OBS WebSocket password and stream key never get stored on our servers.",
  },
];

const cookies = [
  [
    "refresh_token",
    "Keeps you signed in. HttpOnly, so page scripts can't read it.",
    "7 days",
  ],
  [
    "csrf_token",
    "Protects your session from cross-site request forgery.",
    "With your session",
  ],
  [
    "oauth_state",
    "Secures the “Continue with Twitch / Google” sign-in step.",
    "10 minutes",
  ],
  [
    "oauth_link_state",
    "Secures connecting a Twitch account from your settings.",
    "10 minutes",
  ],
];

function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc space-y-1 pl-5">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

const B = ({ children }: { children: ReactNode }) => (
  <strong className="font-semibold text-text-primary">{children}</strong>
);

const sections: { id: string; title: string; toc?: string; body: ReactNode }[] =
  [
    {
      id: "who-we-are",
      title: "Who we are",
      body: (
        <p>
          Telstar (“Telstar”, “we”, “us”) is a streaming deck that lets you
          control OBS and your streaming accounts from your phone or browser.
          Telstar is operated by {OPERATOR_NAME}, India. If you have questions
          about this policy, contact us at {CONTACT_EMAIL}.
        </p>
      ),
    },
    {
      id: "what-we-collect",
      title: "What we collect",
      body: (
        <>
          <p>
            <B>Account information :</B> When you sign up we collect your email
            address, an optional username, and a hashed version of your
            password. We also record whether your email is verified and when
            your account was created.
          </p>
          <div>
            <p>
              <B>Connected accounts :</B> If you sign in with or connect Twitch
              or Google, we receive your account ID, username and email address
              from that service.
            </p>
            <List
              items={[
                "When you turn on Twitch streaming features, we also store access and refresh tokens, encrypted, plus the permissions you approved (reading your stream key and managing your broadcast, such as title and stream markers).",
                "Signing in with Google or Twitch alone does not give us access to your channel.",
              ]}
            />
          </div>
          <p>
            <B>Deck and device data :</B> Your deck layouts, button settings and
            themes, and the names of devices you pair, such as your phone and
            the Telstar desktop app.
          </p>
          <p>
            <B>Technical data :</B> IP address, browser type and request logs,
            which our servers record to keep the service running and secure.
          </p>
        </>
      ),
    },
    {
      id: "what-we-dont-collect",
      title: "What we don't collect",
      toc: "What we don't collect",
      body: (
        <List
          items={[
            <>
              Your <B>OBS WebSocket</B> password stays in the Telstar desktop
              app on your computer.
            </>,
            <>
              Your <B>stream key</B> is fetched from Twitch and applied to OBS
              on your computer. It is not stored on our servers.
            </>,
            "We do not sell your personal information, and we do not show ads.",
          ]}
        />
      ),
    },
    {
      id: "how-we-use-it",
      title: "How we use your information",
      toc: "How we use it",
      body: (
        <List
          items={[
            "To create and secure your account, including sending verification codes and password reset emails.",
            "To let you sign in with Twitch or Google, and to link those accounts to your Telstar account.",
            "To run deck actions you trigger, such as switching scenes, creating stream markers or updating your stream title.",
            "To sync your deck between your phone, browser and desktop app.",
            "To prevent abuse, fix bugs and keep the service available.",
          ]}
        />
      ),
    },
    {
      id: "cookies",
      title: "Cookies",
      body: (
        <>
          <p>
            We only use cookies needed to keep you signed in and protect your
            account. We don&apos;t use advertising or tracking cookies.
          </p>
          <div className="overflow-x-auto rounded-xl bg-card-bg">
            <table className="w-full min-w-[520px] text-left text-xs">
              <thead className="bg-btn-bg-fill text-sm text-text-primary">
                <tr>
                  {["Cookie", "Purpose", "Expires"].map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {cookies.map(([name, purpose, expires]) => (
                  <tr key={name}>
                    <th
                      scope="row"
                      className="px-4 py-3 font-mono font-semibold text-text-primary"
                    >
                      {name}
                    </th>
                    <td className="px-4 py-3">{purpose}</td>
                    <td className="px-4 py-3">{expires}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ),
    },
    {
      id: "third-party-services",
      title: "Third-party services",
      body: (
        <div>
          <List
            items={[
              <>
                <B>Twitch</B> and <B>Google</B>, for sign-in and, if you connect
                them, streaming features. Their own privacy policies apply to
                data they hold.
              </>,
              <>
                <B>Resend</B>, to send verification and password reset emails.
              </>,
              <>
                <B>Google Cloud Platform</B>, which hosts our servers and
                database in India.
              </>,
            ]}
          />
          <p>We only share what each service needs to do its job.</p>
        </div>
      ),
    },
    {
      id: "how-long-we-keep-it",
      title: "How long we keep it",
      body: (
        <List
          items={[
            "Accounts that aren't verified within 1 hour of sign-up are deleted automatically.",
            "When you disconnect Twitch or remove its streaming access, we delete the stored tokens and revoke them with Twitch.",
            `Server logs are kept for up to ${LOG_DAYS} days.`,
          ]}
        />
      ),
    },
    {
      id: "your-choices",
      title: "Your choices",
      body: (
        <List
          items={[
            "Connected accounts: in Settings > Connections you can disconnect Twitch or Google, or remove Twitch streaming access while keeping it as a sign-in method.",
            "Your details: you can change your password and username (usernames can be changed once every 60 days).",
            `Access and deletion: email ${CONTACT_EMAIL} to get a copy of your data or delete your account. We&apos;ll respond within ${RESPONSE_DAYS} days.`,
          ]}
        />
      ),
    },
    {
      id: "security",
      title: "Security",
      body: (
        <p>
          All traffic to Telstar uses HTTPS. Passwords are hashed with Argon2,
          streaming tokens are encrypted, and sign-in sessions can be revoked
          from every device when you change your password. No system is
          perfectly secure, so please use a strong, unique password and turn on
          two-factor authentication on Twitch and Google.
        </p>
      ),
    },
    {
      id: "children",
      title: "Children",
      body: (
        <p>
          Telstar is not intended for children under {MINIMUM_AGE} years. If you
          believe a child has created an account, contact us and we&apos;ll
          delete it.
        </p>
      ),
    },
    {
      id: "changes",
      title: "Changes to this policy",
      toc: "Changes",
      body: (
        <p>
          If we make important changes, we&apos;ll update the date at the top of
          this page and let you know by email or in the app before they take
          effect.
        </p>
      ),
    },
    {
      id: "contact",
      title: "Contact Us",
      toc: "Contact us",
      body: (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-card-bg p-3 pl-4">
          <p>Questions or requests about your data ?</p>
          <a
            href={`mailto:${`dev.sushant171@gmail.com`}`}
            className="rounded-lg bg-btn-bg-fill px-8 py-2 text-xs font-medium text-text-primary hover:brightness-110"
          >
            Email Us
          </a>
        </div>
      ),
    },
  ];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-dvh bg-page-bg font-inter text-text-secondary">
      <div className="mx-auto max-w-7xl px-5 pt-6 sm:px-8">
        <header className="flex items-center justify-between">
          <Link href="/">
            <Image
              src="/assets/auth/logo.svg"
              alt="Telstar home"
              width={48}
              height={48}
            />
          </Link>
          <nav className="flex gap-2 text-sm font-medium text-text-primary">
            <Link
              href="/register"
              className="rounded-lg border border-border bg-oauth-btn-bg px-4 py-2"
            >
              Sign Up
            </Link>
            <Link href="/login" className="rounded-lg bg-btn-bg-fill px-5 py-2">
              Login
            </Link>
          </nav>
        </header>

        <div className="relative pb-10 pt-12 text-center">
          <div className="absolute left-0 top-3 sm:top-16">
            <BackButton href="/" />
          </div>
          <h1 className="bg-gradient-to-b from-accent to-btn-bg-fill bg-clip-text font-stick text-5xl text-transparent sm:text-7xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-accent">
            Last updated {LAST_UPDATED}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {highlights.map(({ Icon, title, text }) => (
            <div key={title} className="rounded-xl bg-card-bg p-5">
              <Icon size={24} className="text-accent" aria-hidden="true" />
              <h2 className="mb-2 mt-3 text-xl font-semibold text-text-primary">
                {title}
              </h2>
              <p className="text-[14px] text-accent">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_240px]">
          <aside className="lg:order-2">
            <nav aria-label="Table of contents" className="lg:sticky lg:top-6">
              <h2 className="mb-3 text-xl font-semibold text-text-primary">
                Table of contents
              </h2>
              <ol className="list-decimal space-y-2 pl-5 text-[14px]">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="underline underline-offset-2 hover:text-accent"
                    >
                      {s.toc ?? s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="space-y-14">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-6">
                <h2 className="mb-4 text-2xl font-semibold text-text-primary">
                  {i + 1}. {s.title}
                </h2>
                <div className="space-y-4 text-[14px]">{s.body}</div>
              </section>
            ))}
          </div>
        </div>

        <p className="mx-auto mt-20 max-w-4xl text-center text-base text-text-primary">
          This page explains what Telstar collects when you use telstar.live.
          <br />
          The Telstar desktop app and the Telstar deck on your phone, why we
          need it, and how you stay in control.
        </p>
      </div>

      <div className="relative mt-6 h-[100px] w-full sm:h-[150px] md:h-[190px] lg:h-[230px]">
        <Image
          src="/assets/auth/Streaming%20Desk%20Setup.svg"
          alt="bottom svg"
          fill
          sizes="100vw"
          className="object-contain object-bottom"
        />
      </div>
    </main>
  );
}
