import { Effects, Marquee, Footer } from './Extras'
import { points, steps, uses, diff, stats, faqs } from './data'

const Btn = ({ children, ghost, href = '#start' }) => <a href={href} className={`inline-block rounded-2xl border px-7 py-3 focus-visible:outline-2 ${ghost ? 'border-white' : 'border-lime bg-lime text-black'}`}>{children}</a>
const Section = ({ children, className = '', ...p }) => <section {...p} className={`px-5 py-20 md:px-16 ${className}`}>{children}</section>
const Head = ({ kicker, children, sub }) => <header className="mx-auto mb-12 max-w-5xl text-center">
  {kicker && <p className="mb-3 uppercase">{kicker}</p>}<h2>{children}</h2>{sub && <p className="mx-auto mt-5 max-w-3xl text-lg text-neutral-400">{sub}</p>}</header>
const Record = ({ src, color, flip }) => <div className={`relative hidden w-56 shrink-0 xl:block ${flip ? 'ml-20' : 'mr-20'}`}>
  <div className={`absolute inset-y-2 aspect-square rounded-full ${flip ? 'right-24' : 'left-24'}`} style={{ background: `radial-gradient(circle,#111 8%,transparent 9%),repeating-radial-gradient(${color} 0 6px,#0004 7px)` }} />
  <img src={src} alt="" className="relative rounded-lg" /></div>
const Records = ({ a, b, children }) => <div className="flex items-center justify-between">
  <Record src={a[0]} color={a[1]} /><div className="mx-auto max-w-3xl text-center">{children}</div><Record src={b[0]} color={b[1]} flip /></div>

export default function App() {
  return <><Effects /><main>
    <section className="relative flex min-h-screen flex-col items-center justify-center bg-cover bg-center px-5 text-center" style={{ backgroundImage: 'linear-gradient(#0006,#0006),url(/heroBannerGif.gif)' }}>
      <p className="absolute top-6 font-display text-3xl font-bold italic">QueueWar</p>
      <nav className="absolute right-5 top-8 hidden gap-4 md:flex"><Btn ghost href="?room">Join room</Btn><Btn href="?room">Host room</Btn></nav>
      <p className="mb-6 tracking-[.2em] text-lime">THE REPUBLIC OF SOUND</p>
      <h1 className="max-w-6xl text-[clamp(2.5rem,7vw,7rem)]">Put Your Music 🎸 Playback Under 🗽 <i>Democratic</i> Rule.</h1>
      <p className="my-8 text-xl text-neutral-300">Everyone adds. Everyone votes. The room decides what plays next.</p>
      <div className="flex flex-wrap justify-center gap-5"><Btn href="?room">Get Started</Btn><Btn ghost href="#why">Why we built this</Btn></div>
    </section>

    <Marquee />

    <Section id="why" className="border-b border-neutral-800 bg-[#111]">
      <Records a={['/yamla.jpg', '#6b2a6b']} b={['/housefull.jpg', '#c9c9c4']}>
        <p className="mb-4">PROBLEM WE FACE IN DAILY LIFE</p>
        <h2 className="!font-normal">In every gathering, one <em>person</em> connects their phone & <em>hijack the music</em>.</h2>
      </Records>
    </Section>

    <Section className="overflow-hidden bg-[#111]">
      <div className="relative">
        <img src="/left-hand.png" alt="" className="absolute -left-16 top-4 hidden w-72 lg:block" />
        <img src="/right-hand.png" alt="" className="absolute -right-16 top-6 hidden w-72 lg:block" />
        <Head kicker="I created a platform that solves that" sub="QueueWar brings democratic decision-making to music playback.">Music isn't controlled by one person anymore.<br />Now it's decided by <span className="hl">everyone.</span></Head>
      </div>
      <img src="/room.png" alt="Room screen with player and vote queue" className="mx-auto max-w-6xl w-full rounded-2xl border-4 border-black" />
    </Section>

    <Section>
      <Head>How does it <span className="hl">work?</span></Head>
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <img src="/howItWorksImg.jpeg" alt="" className="mx-auto max-w-md w-full rounded-2xl" />
        <ul className="list-disc space-y-4 pl-5 text-lg text-neutral-300 marker:text-lime">{points.map(p => <li key={p}>{p}</li>)}</ul>
      </div>
    </Section>

    <Section id="start" className="bg-white text-black">
      <div className="flex items-end justify-between gap-4">
        <img src="/gojoDance.gif" alt="" className="hidden w-44 md:block" />
        <Head kicker="Next step" sub="Set up your music session, bring everyone in, and let the room decide what plays next.">Get started in 4 steps</Head>
        <img src="/danceOne.gif" alt="" className="hidden w-60 md:block" />
      </div>
      <ol className="mx-auto max-w-6xl">{steps.map(([t, d, img], i) => <li key={t} className={`flex flex-col items-center gap-8 border-b border-neutral-300 py-8 md:flex-row ${i % 2 ? 'md:flex-row-reverse' : ''}`}>
        <img src={`/${img}`} alt={t} className="w-full rounded-2xl border-4 border-slate-700 md:w-2/5" />
        <div className={`flex flex-1 gap-6 ${i % 2 ? '' : 'flex-row-reverse text-right'}`}><b className="font-display text-7xl font-medium">0{i + 1}</b><div><h3 className="text-3xl">{t}</h3><p className="mt-2 text-neutral-600">{d}</p></div></div>
      </li>)}</ol>
    </Section>

    <Section>
      <Records a={['/lalbaug.jpg', '#d4b16a']} b={['/baar.jpg', '#93b4cc']}>
        <Head kicker="Use cases" sub="Guests search and upvote their favorite music, putting the playlist in everyone's hands.">If people are together.<br />Music should be decided <span className="hl">together.</span></Head>
      </Records>
      <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-8">{uses.map(([t, d, n]) => <article key={t} className="relative h-96 w-full overflow-hidden rounded-3xl sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.4rem)]">
        <img src={`/use-banner-${n}.jpeg`} alt="" className="size-full object-cover" />
        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black p-6"><h3 className="text-3xl">{t}</h3><p className="mt-2 text-neutral-300">{d}</p></div>
      </article>)}</div>
    </Section>

    <Section>
      <Head kicker="How it connects" sub="Guests join, add songs and vote. The host device plays the winner.">One speaker. <span className="hl">Everyone votes.</span></Head>
    </Section>

    <Section>
      <Head kicker="The difference" sub="Two things Jam doesn't do, and QueueWar does.">Why Not <span className="hl">Spotify Jam?</span></Head>
      <div className="mx-auto max-w-6xl space-y-10">{diff.map(([t, d, no, yes], i) => <div key={t} className="grid overflow-hidden rounded-3xl border border-neutral-800 md:grid-cols-[4fr_3fr_3fr]">
        <div className="p-8"><b className="text-6xl font-normal text-lime">0{i + 1}</b><h3 className="my-4 text-3xl">{t}</h3><p className="text-neutral-400">{d}</p></div>
        <div className="bg-neutral-900/50 p-8 text-neutral-400"><p className="mb-3 text-sm">SPOTIFY JAM</p>✕ {no}</div>
        <div className="bg-lime/5 p-8 font-semibold"><p className="mb-3 text-sm text-lime">QUEUEWAR</p>✓ {yes}</div>
      </div>)}</div>
    </Section>

    <Section className="border-b border-neutral-800">
      <Head kicker="No catch, no cost" sub="QueueWar doesn't cost a thing to use. Music plays through YouTube.">Everything's free.<br />No <span className="hl">Premium needed.</span></Head>
      <div className="mx-auto grid max-w-5xl gap-8 text-center md:grid-cols-3">{stats.map(([n, d]) => <div key={n} className="rounded-2xl border border-neutral-800 p-8"><p className="text-4xl text-lime">{n}</p><p className="mt-3 text-neutral-400">{d}</p></div>)}</div>
    </Section>

    <Section>
      <Head kicker="Got questions?">Frequently Asked <span className="hl">Questions.</span></Head>
      <div className="mx-auto grid max-w-6xl items-start gap-5 md:grid-cols-2">{faqs.map(([q, a]) => <details key={q} className="group rounded-2xl border border-neutral-800 p-5">
        <summary className="flex cursor-pointer list-none justify-between gap-4 text-lg">{q}<span className="text-lime group-open:rotate-45">+</span></summary><p className="mt-3 text-neutral-400">{a}</p></details>)}</div>
    </Section>

    <Section className="bg-cover bg-center text-center" style={{ backgroundImage: 'linear-gradient(#0005,#0005),url(/BannerGif.gif)' }}>
      <h2 className="mb-8">Grab a speaker.<br />Create a Room And <span className="hl">ENJOY.</span></h2><Btn href="?room">Create Room Now</Btn>
    </Section>
  </main><Footer /></>
}
