import { Metadata } from "next"

export const metadata: Metadata = {
  title: "English | Wordle, Sentence & Vocabulary",
  description: "A little English practice goes a long way. Choose a word game, sentence practice, or vocabulary.",
}

const applications = [
  {
    name: "Wordle",
    category: "WORD GAME",
    href: "https://wordle.nirage.co.uk",
    description: "Guess the word, follow the clues, and make every turn count.",
    preview: (
      <div aria-hidden="true" className="flex gap-2">
        {["W", "O", "R", "D", "S"].map((letter, index) => (
          <span
            key={letter}
            className={`grid size-10 place-items-center rounded-md font-serif text-lg font-bold text-white ${
              index === 1 ? "bg-[#d8ae6d]" : index === 3 ? "bg-[#aeb8ac]" : "bg-[#789a7d]"
            }`}
          >
            {letter}
          </span>
        ))}
      </div>
    ),
  },
  {
    name: "Sentence",
    category: "SENTENCE PRACTICE",
    href: "https://sentence.nirage.co.uk",
    description: "Explore how words come together, one sentence at a time.",
    preview: (
      <div aria-hidden="true" className="flex h-10 items-center gap-2 font-serif text-lg text-[#536e59]">
        <span className="rounded bg-[#e9eee2] px-2 py-1">Words</span>
        <span className="text-[#96a79a]">+</span>
        <span className="rounded bg-[#e9eee2] px-2 py-1">meaning</span>
      </div>
    ),
  },
  {
    name: "Vocabulary",
    category: "WORD EXPLORER",
    href: "https://vocabulary.nirage.co.uk",
    description: "Discover useful words and make them part of your everyday English.",
    preview: (
      <div aria-hidden="true" className="flex h-10 flex-col justify-center">
        <span className="font-serif text-xl font-bold tracking-wide text-[#3d6249]">CURIOUS</span>
        <span className="text-xs font-semibold tracking-widest text-[#78947c]">A WORD TO EXPLORE</span>
      </div>
    ),
  },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f6ef] px-5 py-12 text-[#263d32] sm:px-8 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <header className="mb-12 text-center sm:mb-16">
          <p className="mb-5 text-xs font-extrabold tracking-[0.2em] text-[#798c7b]">NIRAGE / ENGLISH</p>
          <h1 className="mx-auto max-w-3xl font-serif text-5xl leading-[1.08] tracking-tighter sm:text-6xl/none md:text-7xl/none">
            A little practice
            <br />
            <span className="italic text-[#74917a]">goes a long way.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-[#798a7c] sm:text-lg">
            Pick a path and enjoy a few minutes of English.
          </p>
        </header>

        <section aria-label="Choose an English app" className="grid gap-5 md:grid-cols-3">
          {applications.map((application) => (
            <a
              key={application.name}
              href={application.href}
              className="group flex min-h-64 flex-col rounded-2xl border border-[#e6eae1] bg-[#ffffffcc] p-6 shadow-[0_12px_35px_#344d3209] transition duration-200 hover:-translate-y-1 hover:border-[#cbd8ca] hover:shadow-[0_18px_40px_#344d3214] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#74917a] sm:p-7"
            >
              <div className="flex min-h-16 items-center">{application.preview}</div>
              <p className="mt-7 text-[11px] font-extrabold tracking-[0.16em] text-[#8b9b8b]">{application.category}</p>
              <div className="mt-2 flex items-center justify-between gap-3">
                <h2 className="font-serif text-3xl tracking-tight">{application.name}</h2>
                <svg
                  aria-hidden="true"
                  className="size-5 shrink-0 text-[#78947c] transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.7}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-5-5 5 5-5 5" />
                </svg>
              </div>
              <p className="mt-2 leading-6 text-[#798a7c]">{application.description}</p>
              <p className="mt-auto pt-5 text-sm font-medium text-[#78947c]">
                {application.href.replace("https://", "")}
              </p>
            </a>
          ))}
        </section>

        <footer className="mt-14 text-center text-sm text-[#96a198]">
          A small collection for curious English learners.
        </footer>
      </div>
    </main>
  )
}
