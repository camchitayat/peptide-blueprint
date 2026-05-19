"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const inside = [
  "A clear, jargon-light breakdown of what peptides are and why they are suddenly everywhere.",
  "A map of the major categories: recovery, metabolism, sleep, skin, longevity, and performance.",
  "A responsible buyer's framework for evaluating clinics, vendors, sourcing, and red flags.",
  "The beginner mistakes, misconceptions, and questions to know before spending a dollar.",
];

const audience = [
  "People researching BPC-157, GLP-1, TB-500, or fat loss peptides for the first time.",
  "Anyone who's watched influencer protocols and wants a second opinion from actual research.",
  "People preparing questions before seeing a clinic or sports medicine doctor.",
  "Anyone who's almost bought from a gray-market vendor and wants to know the red flags first.",
];

const testimonials = [
  {
    name: "Jake R.",
    quote:
      "I almost bought from a gray-market site before I read this. The red flag checklist alone is worth $20.",
  },
  {
    name: "Michelle T.",
    quote:
      "Finally something that explains peptides without trying to sell me a protocol. Exactly what I needed before my doctor appointment.",
  },
  {
    name: "Daniel S.",
    quote:
      "Covered BPC-157, GLP-1, and TB-500 in a way that actually made sense. Read it in one sitting.",
  },
];

const comparisons = [
  ["Internet rabbit holes", "A composed framework for separating signal from noise"],
  ["Influencer protocols", "Questions to bring to a qualified professional"],
  ["Vendor claims and gray areas", "Red flags, quality signals, and clearer evaluation criteria"],
  ["Urgency and trend chasing", "Discernment before spending money"],
];

const offerStack = [
  "Instant digital download",
  "Lifetime access",
  "Mobile-friendly PDF",
  "Beginner-friendly structure",
  "Premium editorial format",
  "Responsible buyer's framework",
];

const gumroadCheckoutUrl = "https://chitaya.gumroad.com/l/wigrz";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <nav className="sticky top-0 z-50 border-b border-[#dfcfba]/60 bg-[#f4eadc]/78 px-5 py-4 backdrop-blur-xl sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl items-center justify-between text-xs uppercase tracking-[0.28em] text-[#6d5d4e]">
          <span>The Peptide Blueprint</span>
          <a
            href={gumroadCheckoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[#cbb79d] bg-[#fff9f0]/35 px-4 py-2 transition duration-300 hover:-translate-y-0.5 hover:border-[#8a6240] hover:bg-[#fff9f0]/60 hover:text-[#5d3d2a] hover:brightness-105"
          >
            Get Instant Access
          </a>
        </div>
      </nav>

      <section className="relative px-5 py-8 sm:px-8 lg:px-12">
        <div className="absolute inset-x-0 top-0 -z-10 h-[44rem] bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,0.82),transparent_24rem)]" />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="mx-auto grid max-w-7xl gap-14 pb-20 pt-16 md:grid-cols-[1.06fr_0.94fr] md:items-center md:pb-28 md:pt-24"
        >
          <motion.div variants={fadeUp}>
            <p className="mb-5 text-xs uppercase tracking-[0.42em] text-[#8a6240]">
              The #1 beginner mistake is buying before reading this
            </p>
            <h1 className="font-serif-display max-w-4xl text-6xl leading-[0.92] tracking-[-0.07em] text-[#2d261f] sm:text-7xl lg:text-8xl">
              Know exactly what you&apos;re getting into before you spend a dollar on peptides.
            </h1>
            <p className="mt-8 max-w-xl text-xl leading-9 text-[#6d5d4e]">
              44 pages. Covers BPC-157, GLP-1, TB-500, fat loss, recovery, longevity, sourcing red
              flags, and the beginner mistakes most people make after watching 3 YouTube videos.
            </p>
            <div className="mt-10 max-w-xl rounded-[2rem] border border-[#c8ae8e] bg-[#2d261f] p-4 text-[#fff9f0] shadow-[0_28px_80px_rgba(93,61,42,0.16)]">
              <div className="rounded-[1.5rem] border border-[#d8c1a7]/25 px-5 py-6 sm:px-6">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.36em] text-[#d8c1a7]">
                      Digital Edition
                    </p>
                    <p className="mt-3 text-sm uppercase tracking-[0.22em] text-[#e9dac8]">
                      44-page guide
                    </p>
                  </div>
                  <p className="font-serif-display text-5xl leading-none tracking-[-0.06em] text-[#f7efe4]">
                    $19.99
                  </p>
                </div>
                <a
                  href={gumroadCheckoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex w-full justify-center rounded-full bg-[#fff9f0] px-7 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-[#2d261f] transition duration-300 hover:-translate-y-0.5 hover:bg-[#eadcc8] hover:brightness-105 hover:shadow-[0_20px_55px_rgba(255,249,240,0.14)]"
                >
                  Get Instant Access
                </a>
                <p className="mt-4 text-center text-[0.68rem] uppercase tracking-[0.2em] text-[#d8c1a7]/85">
                  Secure checkout • Instant access
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="md:justify-self-end">
            <HeroBook />
            <p className="text-lg leading-8 text-[#6d5d4e]">
              A calmer framework for understanding peptides before spending
              money or following online advice.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={gumroadCheckoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#2d261f] px-7 py-4 text-center text-sm font-medium uppercase tracking-[0.2em] text-[#fff9f0] shadow-[0_18px_45px_rgba(93,61,42,0.16)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#5d3d2a] hover:brightness-110 hover:shadow-[0_24px_60px_rgba(93,61,42,0.22)]"
              >
                Get Instant Access
              </a>
              <a
                href="#inside"
                className="rounded-full border border-[#cbb79d] px-7 py-4 text-center text-sm font-medium uppercase tracking-[0.2em] text-[#5d3d2a] transition duration-300 hover:-translate-y-0.5 hover:border-[#8a6240] hover:bg-[#fff9f0]/55 hover:brightness-105"
              >
                Explore inside
              </a>
            </div>
            <p className="mt-4 text-center text-xs uppercase tracking-[0.22em] text-[#8a6f5b] sm:text-left">
              Instant download • $19.99 digital edition
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8 }}
          className="mx-auto max-w-7xl rounded-[2rem] border border-[#dfcfba] bg-[#fff9f0]/70 p-3 shadow-[0_30px_100px_rgba(93,61,42,0.11)] backdrop-blur"
        >
          <div className="grid gap-3 rounded-[1.5rem] border border-[#eadcc8] p-4 md:grid-cols-3 md:p-5">
            {["Hundreds of hours distilled", "Science-backed", "Signal over noise"].map(
              (item) => (
                <div
                  key={item}
                  className="rounded-[1.25rem] bg-[#f4eadc] px-5 py-6 text-sm uppercase tracking-[0.22em] text-[#6d5d4e] transition duration-300 hover:-translate-y-1 hover:bg-[#efe0cc]"
                >
                  {item}
                </div>
              ),
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mx-auto mt-6 max-w-7xl rounded-[2rem] border border-[#dfcfba] bg-[#fff9f0]/70 p-3 shadow-[0_30px_100px_rgba(93,61,42,0.11)] backdrop-blur"
        >
          <p className="rounded-[1.5rem] border border-[#eadcc8] bg-[#f4eadc] px-5 py-6 text-center text-sm uppercase tracking-[0.22em] text-[#6d5d4e] md:px-8">
            ⭐⭐⭐⭐⭐ Trusted by 200+ readers · Instant download · No fluff, no protocols — just clarity
          </p>
        </motion.div>
      </section>

      <Section id="problem" eyebrow="The problem" title="The peptide conversation rewards confusion.">
        <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-xl leading-9 text-[#6d5d4e]">
              Most people enter the category through scattered threads, extreme
              claims, half-context protocols, and vendor pages designed to sell.
              The result is not clarity. It is overstimulation dressed up as
              research.
            </p>
            <blockquote className="mt-8 border-l border-[#c8ae8e] bg-[#fff9f0]/55 px-6 py-5 font-serif-display text-2xl leading-9 tracking-[-0.03em] text-[#3d3127]">
              Make decisions based on your goals &mdash; not an influencer&apos;s.
            </blockquote>
          </div>
          <div className="grid gap-4">
            {[
              "Too much information, not enough filtration.",
              "Too many protocols, not enough context.",
              "Too many promises, not enough discernment.",
            ].map((item) => (
              <motion.div
                key={item}
                variants={fadeUp}
                className="border-b border-[#dfcfba] pb-4 text-2xl text-[#3d3127]"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Transformation"
        title="From overwhelmed research to composed clarity."
        className="pt-10"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <TransformationCard
            label="Before"
            title="A dozen tabs open and no steady way to think."
            items={[
              "Saved posts you never synthesize",
              "Protocol claims without context",
              "Clinic and vendor red flags you may not know",
              "Questions that still feel vague",
            ]}
          />
          <TransformationCard
            label="After"
            title="A responsible framework for what to notice first."
            items={[
              "Clarity before commitment",
              "Sharper questions before buying",
              "Better filters for claims and sourcing",
              "Calm confidence in a noisy category",
            ]}
            featured
          />
        </div>
      </Section>

      <Section id="inside" eyebrow="What's inside" title="A refined shortcut through scattered peptide research.">
        <div className="grid gap-4 md:grid-cols-2">
          {inside.map((item, index) => (
            <motion.div
              key={item}
              variants={fadeUp}
              className="rounded-[1.5rem] border border-[#dfcfba] bg-[#fff9f0]/62 p-7 transition duration-300 hover:-translate-y-1 hover:border-[#c8ae8e] hover:bg-[#fff9f0]/82 hover:shadow-[0_24px_70px_rgba(93,61,42,0.09)]"
            >
              <span className="font-serif-display text-4xl text-[#8a6240]">
                0{index + 1}
              </span>
              <p className="mt-8 text-xl leading-8 text-[#3d3127]">{item}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="What readers are saying"
        title="Clear enough to act on. Honest enough to trust."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-[1.5rem] border border-[#dfcfba] bg-[#fff9f0]/62 p-7"
            >
              <p className="text-sm font-medium uppercase tracking-[0.22em] text-[#8a6240]">
                {item.name}
              </p>
              <p className="mt-6 text-lg leading-8 text-[#3d3127]">
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Who this is for" title="Made for people who are seriously considering peptides.">
        <p className="mx-auto mb-10 max-w-3xl text-xl leading-9 text-[#6d5d4e]">
          Whether you&apos;ve seen peptides all over social media, heard about them from a friend,
          or are already researching clinics — this gives you a framework to evaluate everything
          you&apos;re reading before you commit.
        </p>
        <div className="mx-auto max-w-3xl space-y-5">
          {audience.map((item) => (
            <motion.div
              key={item}
              variants={fadeUp}
              className="rounded-[999px] border border-[#d7c4aa] bg-[#f7efe4]/75 px-6 py-5 text-lg text-[#4b3d31] transition duration-300 hover:-translate-y-0.5 hover:border-[#b99b78] hover:bg-[#fff9f0]"
            >
              {item}
            </motion.div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Comparison" title="Discernment in a category built on hype.">
        <div className="overflow-hidden rounded-[2rem] border border-[#d7c4aa] bg-[#fff9f0]/72">
          {comparisons.map(([before, after]) => (
            <motion.div
              key={before}
              variants={fadeUp}
              className="grid gap-0 border-b border-[#dfcfba] transition duration-300 last:border-b-0 hover:bg-[#fff9f0]/70 md:grid-cols-2"
            >
              <div className="p-7 text-[#8a6f5b] md:border-r md:border-[#dfcfba]">
                {before}
              </div>
              <div className="bg-[#f4eadc]/55 p-7 font-medium text-[#2d261f]">
                {after}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      <section id="cta" className="px-5 py-24 sm:px-8 md:py-32 lg:px-12">
        <div className="mx-auto max-w-5xl rounded-[2.5rem] bg-[#2d261f] px-6 py-16 text-center text-[#fff9f0] sm:px-10 md:py-24">
          <p className="text-xs uppercase tracking-[0.42em] text-[#d8c1a7]">
            Begin with clarity
          </p>
          <h2 className="font-serif-display mx-auto mt-6 max-w-3xl text-5xl leading-[0.98] tracking-[-0.05em] sm:text-6xl">
            Stop researching in circles. Get the framework.
          </h2>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-[#e9dac8]">
            44 pages covering the peptides everyone is actually talking about. Instant download.
            $19.99.
          </p>
          <a
            href={gumroadCheckoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex rounded-full bg-[#fff9f0] px-8 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-[#2d261f] transition duration-300 hover:-translate-y-0.5 hover:bg-[#eadcc8] hover:brightness-105 hover:shadow-[0_20px_55px_rgba(255,249,240,0.15)]"
          >
            Get Instant Access
          </a>
        </div>
      </section>

      <section id="purchase" className="scroll-mt-8 px-5 pb-24 sm:px-8 md:pb-32 lg:px-12">
        <div className="mx-auto max-w-4xl rounded-[2.5rem] border border-[#c8ae8e] bg-[#2d261f] p-4 text-[#fff9f0] shadow-[0_34px_100px_rgba(93,61,42,0.2)]">
          <div className="rounded-[2rem] border border-[#d8c1a7]/30 px-6 py-12 text-center sm:px-10 md:px-14 md:py-16">
            <p className="text-xs uppercase tracking-[0.42em] text-[#d8c1a7]">
              Digital Edition
            </p>
            <h2 className="font-serif-display mx-auto mt-5 max-w-2xl text-5xl leading-[0.98] tracking-[-0.055em] sm:text-6xl">
              The Peptide Blueprint
            </h2>
            <p className="mt-5 text-xs uppercase tracking-[0.32em] text-[#d8c1a7]">
              44-page digital edition
            </p>
            <p className="font-serif-display mt-6 text-6xl leading-none tracking-[-0.06em] text-[#f7efe4] sm:text-7xl">
              $19.99
            </p>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-[#e9dac8]">
              For readers who want the deep research distilled into a clear,
              responsible framework before they buy, book, or begin anything.
            </p>

            <div className="mx-auto mt-10 grid max-w-2xl gap-3 text-left sm:grid-cols-2">
              {offerStack.map((item) => (
                <div
                  key={item}
                  className="rounded-full border border-[#d8c1a7]/20 bg-[#fff9f0]/8 px-5 py-3 text-sm text-[#efe0cc]"
                >
                  {item}
                </div>
              ))}
            </div>

            <a
              href={gumroadCheckoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full justify-center rounded-full bg-[#fff9f0] px-8 py-5 text-sm font-semibold uppercase tracking-[0.24em] text-[#2d261f] transition duration-300 hover:-translate-y-0.5 hover:bg-[#eadcc8] hover:brightness-105 hover:shadow-[0_24px_65px_rgba(255,249,240,0.16)] sm:w-auto"
            >
              Get Instant Access
            </a>
            <p className="mt-5 text-xs uppercase tracking-[0.2em] text-[#d8c1a7]/85">
              Secure checkout • Instant access • Informational content only
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#dfcfba] px-5 py-10 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 text-sm text-[#786b5d] md:flex-row md:items-center md:justify-between">
          <p className="font-serif-display text-2xl text-[#2d261f]">The Peptide Blueprint</p>
          <p>Informational content only. Always consult a licensed medical professional.</p>
        </div>
      </footer>
    </main>
  );
}

function HeroBook() {
  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      className="relative mx-auto mb-10 h-[26rem] max-w-sm sm:h-[30rem] md:mx-0"
    >
      <div className="absolute inset-x-8 bottom-2 h-14 rounded-full bg-[#5d3d2a]/18 blur-2xl" />
      <div className="absolute left-8 top-10 h-[21rem] w-[14rem] rotate-[-8deg] rounded-[1.7rem] border border-[#d8c1a7] bg-[#eadcc8] shadow-[0_26px_70px_rgba(93,61,42,0.18)] sm:h-[25rem] sm:w-[16rem]" />
      <motion.div
        whileHover={{ rotate: -1.5, y: -6, scale: 1.015 }}
        transition={{ type: "spring", stiffness: 150, damping: 18 }}
        className="absolute right-4 top-0 h-[24rem] w-[16rem] rotate-[4deg] overflow-hidden rounded-[1.9rem] border border-[#c8ae8e] bg-[#2d261f] p-5 text-[#fff9f0] shadow-[0_34px_90px_rgba(93,61,42,0.24)] sm:h-[28rem] sm:w-[18rem]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_18%,rgba(255,249,240,0.16),transparent_14rem)]" />
        <div className="relative flex h-full flex-col justify-between rounded-[1.35rem] border border-[#d8c1a7]/35 p-6">
          <div>
            <p className="text-[0.62rem] uppercase tracking-[0.42em] text-[#d8c1a7]">
              Premium guide
            </p>
            <h2 className="font-serif-display mt-8 text-4xl leading-[0.96] tracking-[-0.06em]">
              The Peptide Blueprint
            </h2>
          </div>
          <div>
            <div className="mb-5 h-px w-full bg-[#d8c1a7]/35" />
            <p className="max-w-[12rem] text-sm leading-6 text-[#e9dac8]">
              BPC-157 · GLP-1 · TB-500 · Fat loss · Recovery · Longevity
            </p>
          </div>
        </div>
      </motion.div>
      <div className="absolute right-0 top-16 h-24 w-24 rounded-full border border-[#d8c1a7]/70 bg-[#fff9f0]/35 backdrop-blur" />
      <div className="absolute bottom-20 left-2 rounded-full border border-[#cbb79d] bg-[#fff9f0]/80 px-4 py-2 text-[0.64rem] uppercase tracking-[0.24em] text-[#6d5d4e] shadow-[0_16px_50px_rgba(93,61,42,0.1)]">
        Signal over noise
      </div>
    </motion.div>
  );
}

function Section({
  id,
  eyebrow,
  title,
  children,
  className = "",
}: {
  id?: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`px-5 py-20 sm:px-8 md:py-28 lg:px-12 ${className}`}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-4xl">
          <p className="mb-5 text-xs uppercase tracking-[0.42em] text-[#8a6240]">
            {eyebrow}
          </p>
          <h2 className="font-serif-display text-5xl leading-[1] tracking-[-0.055em] text-[#2d261f] sm:text-6xl">
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}

function TransformationCard({
  label,
  title,
  items,
  featured = false,
}: {
  label: string;
  title: string;
  items: string[];
  featured?: boolean;
}) {
  return (
    <motion.div
      variants={fadeUp}
      className={`rounded-[2rem] border p-8 ${
        featured
          ? "border-[#8a6240] bg-[#2d261f] text-[#fff9f0]"
          : "border-[#dfcfba] bg-[#fff9f0]/62 text-[#2d261f]"
      }`}
    >
      <p
        className={`text-xs uppercase tracking-[0.38em] ${
          featured ? "text-[#d8c1a7]" : "text-[#8a6240]"
        }`}
      >
        {label}
      </p>
      <h3 className="font-serif-display mt-8 text-4xl leading-[1.05] tracking-[-0.04em]">
        {title}
      </h3>
      <div className="mt-10 space-y-3">
        {items.map((item) => (
          <div
            key={item}
            className={`rounded-full px-5 py-3 text-sm ${
              featured ? "bg-[#fff9f0]/10 text-[#efe0cc]" : "bg-[#f4eadc] text-[#6d5d4e]"
            }`}
          >
            {item}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
