import { useEffect, useRef } from 'react'

const links = [['Portfolio', 'https://adityaxshaw-portfolio.vercel.app'], ['GitHub', 'https://github.com/Adityashaw2865'], ['LinkedIn', 'https://www.linkedin.com/in/aditya-kumar-shaw-481735326'], ['LeetCode', 'https://leetcode.com/u/Aditya_shaw2006/'], ['Email', 'mailto:aks09adi@gmail.com']]

export function Effects() {
  const bar = useRef(), glow = useRef()
  useEffect(() => {
    const scroll = () => bar.current.style.transform = `scaleX(${scrollY / (document.documentElement.scrollHeight - innerHeight || 1)})`
    const move = e => glow.current.style.transform = `translate(${e.clientX - 250}px,${e.clientY - 250}px)`
    addEventListener('scroll', scroll); addEventListener('mousemove', move); scroll()
    return () => { removeEventListener('scroll', scroll); removeEventListener('mousemove', move) }
  }, [])
  return <>
    <div ref={bar} className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left scale-x-0 bg-lime" />
    <div ref={glow} aria-hidden className="pointer-events-none fixed left-0 top-0 z-40 hidden size-[500px] -translate-x-[600px] rounded-full bg-[radial-gradient(circle,#9bfd5514,transparent_65%)] md:block" />
  </>
}

export function Marquee() {
  const row = 'Add songs ✦ Vote ✦ Play together ✦ No login ✦ '.repeat(4)
  return <div aria-hidden className="overflow-hidden whitespace-nowrap bg-lime py-3 font-display text-xl font-semibold text-black">
    <div className="flex w-max animate-[marquee_30s_linear_infinite] motion-reduce:animate-none"><span className="pr-2">{row}</span><span className="pr-2">{row}</span></div>
  </div>
}

export function Footer() {
  return <footer className="border-t border-neutral-800 px-5 py-10">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 md:flex-row">
      <p className="font-display text-xl">Aditya Kumar Shaw<span className="text-lime">.</span></p>
      <nav className="flex flex-wrap justify-center gap-5 text-neutral-400">{links.map(([n, u]) => <a key={n} href={u} target="_blank" rel="noreferrer" className="hover:text-lime">{n}</a>)}</nav>
      <p className="text-sm text-neutral-500">© {new Date().getFullYear()} QueueWar</p>
    </div>
  </footer>
}
