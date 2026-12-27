import { useEffect, useRef, useState } from 'react'

const code = (new URLSearchParams(location.search).get('room') || '').toUpperCase()
const user = localStorage.user ||= Date.now().toString(36) + Math.random().toString(36).slice(2)
const btn = 'rounded-xl bg-lime px-5 py-3 font-semibold text-black cursor-pointer'
const card = 'rounded-2xl border border-neutral-800 p-5'
const field = 'min-w-0 flex-1 rounded-xl bg-neutral-900 px-4 py-3'

const time = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
function Progress({ player }) {
  const [[at, total], setT] = useState([0, 0])
  useEffect(() => {
    const i = setInterval(() => { const p = player.current; if (p?.getDuration) setT([p.getCurrentTime() || 0, p.getDuration() || 0]) }, 1000)
    return () => clearInterval(i)
  }, [])
  return <div className="my-3 flex items-center gap-3 text-sm text-neutral-400">{time(at)}<progress className="h-1 flex-1 accent-lime" value={at} max={total || 1} />{time(total)}</div>
}

export default function Room() {
  const hostKey = localStorage['host' + code]
  const [state, setState] = useState({ current: null, queue: [], paused: false })
  const [results, setResults] = useState([])
  const [msg, setMsg] = useState('')
  const [started, setStarted] = useState(false)
  const [ready, setReady] = useState(false)
  const player = useRef(), loaded = useRef(null), latest = useRef(state)
  latest.current = state

  async function api(path, body) {
    try {
      const r = await fetch('/api/' + path, body && { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      const d = await r.json()
      setMsg(d.error || '')
      return r.ok ? d : null
    } catch { setMsg('Could not reach the server'); return null }
  }
  const host = action => api(`rooms/${code}/host`, { key: hostKey, action, id: latest.current.current?.id })

  useEffect(() => {
    if (!code) return
    const es = new EventSource(`/api/rooms/${code}/events?user=${user}`)
    es.onmessage = e => { const d = JSON.parse(e.data); if (d.deleted) { es.close(); location.href = '/'; return } setState(d); setMsg('') }
    es.onerror = () => setMsg('Cannot connect. Check the room code.')
    return () => es.close()
  }, [])

  function start() {
    setStarted(true)
    window.onYouTubeIframeAPIReady = () => player.current = new window.YT.Player('player', { width: '100%', height: '100%', events: {
      onReady: () => setReady(true),
      onStateChange: e => { if (e.data === 0) host('next') },
      onError: () => host('next') } })
    const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; document.body.append(s)
  }
  useEffect(() => {
    if (!ready) return
    const p = player.current, id = state.current?.id ?? null
    if (id !== loaded.current) { loaded.current = id; id ? p.loadVideoById(id) : p.stopVideo() }
    if (id) state.paused ? p.pauseVideo() : p.playVideo()
    else if (state.queue.length) host('next')
  }, [state, ready])

  async function create(e) {
    e.preventDefault()
    const d = await api('rooms', { name: e.target.roomName.value, host: e.target.host.value })
    if (d) { localStorage['host' + d.code] = d.key; location.search = '?room=' + d.code }
  }
  const join = e => { e.preventDefault(); location.search = '?room=' + e.target.code.value.trim().toUpperCase() }
  const search = async e => { e.preventDefault(); setResults(await api('search?q=' + encodeURIComponent(e.target.q.value)) || []) }
  const add = async s => { if (await api(`rooms/${code}/songs`, { ...s, user })) setResults([]) }

  const art = id => `https://i.ytimg.com/vi/${id}/mqdefault.jpg`
  const invite = encodeURIComponent(`Join my jam on QueueWar: ${location.href}`)

  return <><div className="fixed inset-0 -z-10 scale-110 bg-cover bg-center opacity-30 blur-3xl" style={state.current && { backgroundImage: `url(${art(state.current.id)})` }} />
  <main className="mx-auto max-w-7xl px-5 py-8">
    <a href="/" className="font-display text-3xl font-bold italic">QueueWar</a>
    <p role="status" className="my-3 min-h-6 text-amber-300">{msg}</p>
    {!code ? <div className="grid gap-6 md:grid-cols-2">
      <form className={card} onSubmit={create}><h2 className="!text-4xl">Host a Room</h2><div className="my-4 flex flex-col gap-3"><input name="roomName" maxLength="40" placeholder="Room name" className={field} /><input name="host" maxLength="40" placeholder="Your name" className={field} /></div><button className={btn}>Create Room</button></form>
      <form className={card} onSubmit={join}><h2 className="!text-4xl">Join a Room</h2><p className="my-4 text-neutral-400">Enter the code from your host.</p>
        <div className="flex gap-3"><input name="code" required maxLength="6" placeholder="Room code" className={field} /><button className={btn}>Join</button></div></form>
    </div> : <div className="grid items-start gap-6 lg:grid-cols-[1fr_1.6fr_1.4fr]">
      <section className={card}>
        <h2 className="!text-3xl">{state.name}</h2>
        <p className="mb-4 text-neutral-400">Host: {state.host} · {state.members} online</p>
        <p className="text-neutral-400">Room code</p>
        <div className="flex items-center gap-4"><b className="text-4xl">{code}</b><button className="text-lime cursor-pointer" onClick={() => navigator.clipboard?.writeText(code)}>Copy</button></div>
        <a className={`${btn} mt-4 block text-center`} target="_blank" rel="noreferrer" href={`https://wa.me/?text=${invite}`}>Invite on WhatsApp</a>
        {hostKey && <button className="mt-4 cursor-pointer text-red-400" onClick={() => window.confirm('Delete this room?') && host('delete')}>Delete room</button>}
      </section>
      <section className={`${card} text-center`}>
        {state.current && !hostKey && <img src={art(state.current.id)} alt="" className="w-full rounded-xl" />}
        {hostKey && <>
          <div className="my-4 aspect-video bg-black"><div id="player" /></div>
          <Progress player={player} />
          <div className="flex flex-wrap justify-center gap-3">{!started && <button className={btn} onClick={start}>Start player</button>}
            <button className={btn} onClick={() => host('pause')}>{state.paused ? 'Play' : 'Pause'}</button><button className={btn} onClick={() => host('next')}>Skip</button></div></>}
        <h3 className="mt-5 text-2xl">{state.current ? 'Now playing: ' + state.current.title : 'Nothing playing yet'}</h3>
      </section>
      <section className={card}>
        <form onSubmit={search} className="flex gap-3"><input name="q" required placeholder="Song or YouTube link" className={field} /><button className={btn}>Search</button></form>
        {results.map(s => <div key={s.id} className="mt-3 flex justify-between gap-3">{s.title}<button className="text-lime cursor-pointer" onClick={() => add(s)}>Add</button></div>)}
        <h3 className="mt-6 text-2xl">Queue ({state.queue.length})</h3>
        {!state.queue.length && <p className="mt-2 text-neutral-400">Add the first song.</p>}
        {state.queue.map(s => <div key={s.id} className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-neutral-900 p-3"><img src={art(s.id)} alt="" className="w-16 rounded-md" /><span className="flex-1">{s.title}</span>
          <button aria-pressed={s.voted} className={`cursor-pointer ${s.voted ? 'text-red-500' : ''}`} onClick={() => api(`rooms/${code}/vote`, { id: s.id, user })}>▲ {s.votes}</button></div>)}
      </section>
    </div>}
  </main></>
}
