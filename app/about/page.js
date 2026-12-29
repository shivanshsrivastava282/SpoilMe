import Link from "next/link";

export const metadata = {
  title: "About - SpoilMe",
  description: "Learn more about SpoilMe, a crowdfunding platform for creators.",
};

const About = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 py-10 sm:py-12 text-white">
      {/* Hero */}
      <section className="mx-auto max-w-3xl text-center">
        <span className="inline-block rounded-full border border-cyan-500/40 bg-slate-950/80 px-4 py-1 text-sm text-cyan-400">
          About SpoilMe
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          Helping creators get funded by the people who love their work
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-300">
          SpoilMe is a simple crowdfunding platform built for developers, artists,
          writers, and makers. Share your personal creator page and receive direct
          support from your fans in seconds.
        </p>
      </section>

      {/* How it works */}
      <section className="mt-12 sm:mt-16">
        <h2 className="mb-8 text-center text-2xl sm:text-3xl font-bold">How It Works</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="flex flex-col items-center rounded-xl border border-slate-800 bg-slate-950/85 p-6 text-center">
            <img
              src="/worker-ezgif.com-effects.gif"
              alt="Creators building"
              width={72}
              height={72}
              className="mb-4 rounded-full bg-slate-800 p-2"
            />
            <h3 className="text-xl font-semibold">1. Create your page</h3>
            <p className="mt-2 text-sm text-slate-400">
              Sign in with GitHub, customize your profile, banner, and username,
              and connect your Razorpay credentials.
            </p>
          </div>

          <div className="flex flex-col items-center rounded-xl border border-slate-800 bg-slate-950/85 p-6 text-center">
            <img
              src="/teamwork-ezgif.com-effects.gif"
              alt="Community support"
              width={72}
              height={72}
              className="mb-4 rounded-full bg-slate-800 p-2"
            />
            <h3 className="text-xl font-semibold">2. Share with fans</h3>
            <p className="mt-2 text-sm text-slate-400">
              Drop your unique SpoilMe link in your bio, videos, or repos so your
              supporters can find you easily.
            </p>
          </div>

          <div className="flex flex-col items-center rounded-xl border border-slate-800 bg-slate-950/85 p-6 text-center">
            <img
              src="/dollar-ezgif.com-effects.gif"
              alt="Direct funding"
              width={72}
              height={72}
              className="mb-4 rounded-full bg-slate-800 p-2"
            />
            <h3 className="text-xl font-semibold">3. Get supported</h3>
            <p className="mt-2 text-sm text-slate-400">
              Fans leave a message and fund your projects securely through
              Razorpay, appearing right on your supporters wall.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="mt-16 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-slate-950/85 p-8">
          <h2 className="text-2xl font-bold">For Creators</h2>
          <ul className="mt-4 space-y-3 text-slate-300">
            <li>• Your own personalized page at <span className="text-cyan-400">/@username</span></li>
            <li>• Custom profile picture and banner</li>
            <li>• Direct Razorpay payments with your own keys</li>
            <li>• Live leaderboard of your top supporters and messages</li>
          </ul>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950/85 p-8">
          <h2 className="text-2xl font-bold">For Supporters</h2>
          <ul className="mt-4 space-y-3 text-slate-300">
            <li>• Fast, secure checkout powered by Razorpay</li>
            <li>• Pick a preset amount or enter any custom value</li>
            <li>• Attach a personal note to encourage your favourite creator</li>
            <li>• No complicated setup needed to show appreciation</li>
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto mt-14 sm:mt-16 max-w-2xl rounded-2xl border border-cyan-500/30 bg-slate-950/90 p-6 sm:p-8 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold">Ready to launch your page?</h2>
        <p className="mt-3 text-slate-300">
          Join SpoilMe and give your audience an easy way to back what you build.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/login"
            className="rounded-xl bg-linear-to-br from-cyan-500 to-blue-500 px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Get Started
          </Link>
          <Link
            href="/"
            className="rounded-xl border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-800"
          >
            Back to Home
          </Link>
        </div>
       
      </section>
    </div>
  );
};

export default About;