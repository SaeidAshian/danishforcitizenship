import { useEffect, useLayoutEffect, useMemo, useState, type FormEvent } from 'react'
import type { ChoiceQuestion, PracticeDay, ReadingQuestion } from './types'
// Firebase is loaded lazily (only for account/sync) so the study pages stay
// light on Cloudflare's free plan and on slow connections.
const firebaseConfigured = Boolean(import.meta.env.VITE_FIREBASE_API_KEY && import.meta.env.VITE_FIREBASE_PROJECT_ID && import.meta.env.VITE_FIREBASE_APP_ID)
const loadFirebase = () => import('./firebase')
import { checkShortAnswer, shuffleOptions, wordCount } from './utils'
import { examModules, getExamModule } from './modules'
import { selectPracticeDay } from './daily'
import { postSupport } from './support'
import { fvu4Vocabulary } from './data/vocabulary'

const routes = ['home','practice','reading','technique','spelling','writing','vocabulary','progress','settings','support'] as const
type Route = typeof routes[number]

const routeNames: Record<Route,string> = {
  home:'Start', practice:'Daglig øvelse', reading:'Læseforståelse', technique:'Læseteknik',
  spelling:'Stavning', writing:'Skriftlig fremstilling', vocabulary:'Ordforråd', progress:'Mine fremskridt', settings:'Indstillinger', support:'Kontakt support'
}

const reducedMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

// 3D tilt: rotate a card toward the pointer; CSS springs it back on leave.
function tiltHandlers(maxDeg = 6) {
  return {
    onMouseMove: (e: React.MouseEvent<HTMLElement>) => {
      if (reducedMotion()) return
      const el = e.currentTarget
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      el.style.setProperty('--ry', `${(x * maxDeg).toFixed(2)}deg`)
      el.style.setProperty('--rx', `${(-y * maxDeg).toFixed(2)}deg`)
    },
    onMouseLeave: (e: React.MouseEvent<HTMLElement>) => {
      e.currentTarget.style.setProperty('--rx', '0deg')
      e.currentTarget.style.setProperty('--ry', '0deg')
    },
  }
}

function readProgress() {
  try { return JSON.parse(localStorage.getItem('dansk-progress') || '{}') } catch { return {} }
}

function saveProgress(next: Record<string, unknown>) {
  localStorage.setItem('dansk-progress', JSON.stringify(next))
}

function clearAccountData() {
  const keys = Object.keys(localStorage)
  keys.forEach(key => {
    if (key === 'dansk-progress' || key === 'dansk-review' || key === 'dansk-session' || key === 'dansk-current-day' || key === 'dansk-account-data-updated-at' || key.startsWith('dansk-answers-') || key.startsWith('writing-draft-') || key.startsWith('writing-plan-') || key.startsWith('dansk-timer-')) localStorage.removeItem(key)
  })
}

function formatProgressKey(key: string) {
  const match = key.match(/^(.+)-day-(\d+)-(reading|technique|spelling)$/)
  if (!match) return key
  const moduleName = match[1] === 'fvu-trin-4' ? 'FVU trin 4' : match[1]
  const categoryName = { reading:'Læseforståelse', technique:'Læseteknik', spelling:'Stavning' }[match[3]]
  return `${moduleName} · Dag ${match[2]} · ${categoryName}`
}

type ReviewCard = { id:string; due:number; interval:number }

function scheduleReview(id:string, correct:boolean) {
  const raw = localStorage.getItem('dansk-review')
  let cards: ReviewCard[] = []
  try { cards = JSON.parse(raw || '[]') } catch { cards=[] }
  const old = cards.find(c=>c.id===id)
  const intervals=[1,3,7,14]
  const interval = correct
    ? (old ? intervals[Math.min(intervals.indexOf(old.interval)+1, intervals.length-1)] : 1)
    : 1
  const next = {id,due:Date.now()+interval*86400000,interval}
  localStorage.setItem('dansk-review', JSON.stringify([...cards.filter(c=>c.id!==id),next]))
  localStorage.setItem('dansk-account-data-updated-at',String(Date.now()))
}

function markActivity() {
  try {
    const today = new Date().toISOString().slice(0,10)
    const days: string[] = JSON.parse(localStorage.getItem('dansk-activity') || '[]')
    if (!days.includes(today)) localStorage.setItem('dansk-activity', JSON.stringify([...days, today].slice(-120)))
  } catch { /* activity tracking is best-effort */ }
}

function currentStreak(): number {
  try {
    const days = new Set<string>(JSON.parse(localStorage.getItem('dansk-activity') || '[]'))
    let streak = 0
    const cursor = new Date()
    if (!days.has(cursor.toISOString().slice(0,10))) cursor.setDate(cursor.getDate()-1)
    while (days.has(cursor.toISOString().slice(0,10))) { streak++; cursor.setDate(cursor.getDate()-1) }
    return streak
  } catch { return 0 }
}

function Quiz({ questions, onScore, title, scheduleKey }: { questions: ChoiceQuestion[] | ReadingQuestion[]; onScore?: (score:number,total:number)=>void; title:string; scheduleKey:string }) {
  const storageKey = `dansk-answers-${scheduleKey}`
  const saved = useMemo(() => {
    try { return JSON.parse(localStorage.getItem(storageKey) || '{}') as { answers?:Record<number,number|string>; submitted?:Record<number,boolean> } } catch { return {} }
  }, [storageKey])
  const [answers,setAnswers] = useState<Record<number,number|string>>(saved.answers || {})
  const [focusMode,setFocusMode] = useState(false)
  const [currentQ,setCurrentQ] = useState(0)
  const [submitted,setSubmitted] = useState<Record<number,boolean>>(saved.submitted || {})
  const shuffled = useMemo(() => questions.map(question => {
    if ((question as ReadingQuestion).kind === 'short') return null
    return shuffleOptions(question.options, question.answer)
  }), [questions])
  const submit = (i:number) => {
    if (submitted[i]) return
    setSubmitted(s => ({...s,[i]:true}))
    const q=questions[i]
    const a=answers[i]
    let correct=false
    if ((q as ReadingQuestion).kind==='short') {
      const accepted=(q as ReadingQuestion).accepted || []
      correct=typeof a==='string' && checkShortAnswer(a, accepted)
    } else correct=a===q.answer
    scheduleReview(`${scheduleKey}-${i}`,correct); markActivity()
  }
  const isCorrect = (q: ChoiceQuestion | ReadingQuestion,i:number) => {
    const a = answers[i]
    if ((q as ReadingQuestion).kind === 'short') {
      const accepted = (q as ReadingQuestion).accepted || []
      return typeof a === 'string' && checkShortAnswer(a, accepted)
    }
    return a === q.answer
  }
  useEffect(() => {
    if (Object.keys(submitted).length === questions.length) onScore?.(questions.filter((q,i) => isCorrect(q,i)).length, questions.length)
  }, [submitted])
  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify({ answers, submitted }))
    localStorage.setItem('dansk-account-data-updated-at',String(Date.now()))
  }, [answers, submitted, storageKey])
  const doneCount = Object.keys(submitted).length
  return <section className="space-y-5">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-2xl font-bold">{title}</h2>
      <button onClick={()=>setFocusMode(f=>!f)} className="spring-btn rounded-full border border-brand px-4 py-2 text-sm font-semibold text-brand dark:text-indigo-300">{focusMode ? 'Vis alle spørgsmål' : 'Ét spørgsmål ad gangen'}</button>
    </div>
    <div aria-label={`${doneCount} af ${questions.length} besvaret`}>
      <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"><div className="morph-bar h-full rounded-full bg-gradient-to-r from-blue2 to-violet2" style={{width:`${questions.length ? doneCount/questions.length*100 : 0}%`}} /></div>
      <p className="mt-1 text-sm text-slate-500">{doneCount}/{questions.length} besvaret</p>
    </div>
    {questions.map((q,i) => {
      if (focusMode && i !== currentQ) return null
      const rq = q as ReadingQuestion
      return       <article key={i} style={{'--i':Math.min(i,8)} as React.CSSProperties} className="stagger-item rounded-2xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
        <p className="mb-4 font-semibold">{i+1}. {q.prompt}</p>
        {rq.kind === 'short' ? <div className="flex gap-3">
          <label className="sr-only" htmlFor={`short-${i}`}>Dit svar</label>
          <input id={`short-${i}`} className="min-w-0 flex-1 rounded-xl border border-slate-300 px-4 py-3 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100" value={typeof answers[i] === 'string' ? answers[i] as string : ''} onChange={e=>setAnswers(a=>({...a,[i]:e.target.value}))} />
          <button className="spring-btn rounded-xl bg-brand px-4 py-3 font-semibold text-white" onClick={()=>submit(i)} disabled={!answers[i]}>Tjek</button>
        </div> : <div className="grid gap-2">
          {shuffled[i]?.options.map((option,j) => {
            const originalIndex = shuffled[i]?.originalIndices[j] ?? j
            return <button key={`${option}-${j}`} disabled={submitted[i]} onClick={()=>{if(submitted[i])return;setAnswers(a=>({...a,[i]:originalIndex})); setSubmitted(s=>({...s,[i]:true})); scheduleReview(`${scheduleKey}-${i}`,originalIndex===q.answer); markActivity()}} className={`morph-option rounded-xl border px-4 py-3 text-left dark:text-slate-100 disabled:cursor-default ${submitted[i] && originalIndex === q.answer ? 'border-green-600 bg-green-50 dark:bg-green-950' : submitted[i] && answers[i] === originalIndex ? 'border-red-500 bg-red-50 dark:bg-red-950' : 'border-slate-300 hover:border-brand dark:border-slate-600'}`}>{option}</button>
          })}
        </div>}
        {submitted[i] && <div className={`feedback-pop mt-4 rounded-xl p-4 ${isCorrect(q,i) ? 'bg-green-50 text-green-900 dark:bg-green-950 dark:text-green-100' : 'bg-amber-50 text-amber-950 dark:bg-amber-950 dark:text-amber-100'}`} role="status">
          <strong>{isCorrect(q,i) ? 'Rigtigt.' : 'Ikke helt.'}</strong> {q.explanation}
        </div>}
      </article>
    })}
    {focusMode && <div className="flex items-center justify-between gap-3">
      <button disabled={currentQ===0} onClick={()=>setCurrentQ(c=>Math.max(0,c-1))} className="spring-btn rounded-xl border border-slate-300 px-4 py-2 font-semibold disabled:opacity-40 dark:border-slate-600">← Forrige</button>
      <span className="text-sm font-semibold">Spørgsmål {currentQ+1} af {questions.length}</span>
      <button disabled={currentQ>=questions.length-1} onClick={()=>setCurrentQ(c=>Math.min(questions.length-1,c+1))} className="spring-btn rounded-xl bg-brand px-4 py-2 font-semibold text-white disabled:opacity-40">Næste →</button>
    </div>}
  </section>
}

function Writing({ day, moduleId }: {day:PracticeDay; moduleId:string}) {
  const key = `writing-draft-${moduleId}-${day.day}`
  const [text,setText] = useState(localStorage.getItem(key) || '')
  const [copyStatus,setCopyStatus] = useState('')
  const planKey = `writing-plan-${moduleId}-${day.day}`
  const [plan,setPlan] = useState(() => {
    try { return JSON.parse(localStorage.getItem(planKey) || '{}') as { recipient?:string; purpose?:string; points?:string; structure?:string } } catch { return {} }
  })
  const count = wordCount(text)
  useEffect(()=>{localStorage.setItem(key,text);localStorage.setItem('dansk-account-data-updated-at',String(Date.now()))},[text,key])
  useEffect(()=>{localStorage.setItem(planKey,JSON.stringify(plan));localStorage.setItem('dansk-account-data-updated-at',String(Date.now()))},[plan,planKey])
  const copyPrompt = async () => {
    const prompt = `You are helping a Danish citizenship exam student. Give feedback in simple English.\n\nWriting task:\n${day.writingPrompt}\n\nStudent text:\n${text || '[No draft written yet]'}\n\nPlease:\n1. Correct Danish spelling.\n2. Correct Danish grammar.\n3. Correct word order.\n4. Count the words.\n5. Explain important mistakes in simple English.\n6. Suggest three improvements.\n7. State whether the text is close to the 120-150 word target.\n\nDo not claim that an automated check can fully judge essay quality.`
    await navigator.clipboard.writeText(prompt)
    setCopyStatus('Prompten er kopieret.')
  }
  return <section className="space-y-5">
    <h2 className="text-2xl font-bold">Skriftlig fremstilling – dag {day.day}</h2>
    <div className="rounded-2xl bg-sky p-5 text-ink dark:bg-slate-800 dark:text-slate-100"><strong>Opgave:</strong><p className="mt-2">{day.writingPrompt}</p></div>
    <details open className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
      <summary className="cursor-pointer font-bold">Skriveforberedelse – planlægningsnoter</summary>
      <div className="mt-4 space-y-3 text-slate-700 dark:text-slate-200">
        <p><strong>Modtager:</strong> {day.prep.recipient}</p>
        <p><strong>Formål:</strong> {day.prep.purpose}</p>
        <p><strong>Hovedpunkter:</strong> {day.prep.points.join(', ')}</p>
        <p><strong>Struktur:</strong> {day.prep.structure.join(' → ')}</p>
        <p><strong>Eksempel:</strong> {day.prep.example}</p>
        <p className="rounded-xl bg-sky p-4 text-ink dark:bg-slate-800 dark:text-slate-100"><strong>Planlægningsnoter:</strong> {day.prep.planningNotes}</p>
      </div>
    </details>
    <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
      <h3 className="font-bold">Lav din egen plan i tre trin</h3>
      <div className="mt-4 grid gap-4">
        <label>1. Modtager og formål<textarea value={plan.recipient || ''} onChange={e=>setPlan(p=>({...p,recipient:e.target.value}))} rows={2} placeholder="Hvem skriver du til, og hvad vil du opnå?" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-950" /></label>
        <label>2. Hovedpunkter<textarea value={plan.purpose || ''} onChange={e=>setPlan(p=>({...p,purpose:e.target.value}))} rows={3} placeholder="Hvad skal læseren vide?" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-950" /></label>
        <label>3. Struktur og nøgleord<textarea value={plan.points || ''} onChange={e=>setPlan(p=>({...p,points:e.target.value}))} rows={3} placeholder="Hilsen, problem, detaljer, ønsket handling, afslutning" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-950" /></label>
      </div>
      <p className="mt-4 text-sm text-slate-600 dark:text-slate-300"><strong>Eksempel fra opgaven:</strong> {day.prep.planningNotes}</p>
    </div>
    <div>
      <label htmlFor="writing" className="mb-2 block font-semibold">Dit svar</label>
      <textarea id="writing" value={text} onChange={e=>setText(e.target.value)} rows={12} className="w-full rounded-2xl border border-slate-300 bg-white p-4 text-slate-950 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100" />
      {(plan.recipient || plan.purpose || plan.points) && <div className="mt-3 rounded-xl bg-sky p-4 text-ink dark:bg-slate-800 dark:text-slate-100"><strong>Dine planlægningsnoter:</strong><p className="mt-2 whitespace-pre-wrap">{[plan.recipient,plan.purpose,plan.points].filter(Boolean).join('\n')}</p></div>}
      <p className={`mt-2 font-semibold ${count >=120 && count<=150 ? 'text-green-700 dark:text-green-300' : 'text-amber-800 dark:text-amber-300'}`}>{count} ord · mål 120-150 ord</p>
    </div>
    <div className="flex flex-wrap gap-3">
      <button onClick={copyPrompt} className="spring-btn rounded-xl bg-brand px-5 py-3 font-semibold text-white">Kopiér AI-rettelsesprompt</button>
      <span aria-live="polite" className="self-center text-sm">{copyStatus}</span>
    </div>
    <details className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
      <summary className="cursor-pointer font-bold">Modelsvar</summary>
      <p className="mt-3 whitespace-pre-wrap text-slate-700 dark:text-slate-200">{day.modelAnswer}</p>
    </details>
    <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
      <h3 className="font-bold">Skrivecheckliste</h3>
      <ul className="mt-3 list-disc space-y-1 pl-5">{day.criteria.map(x=><li key={x}>{x}</li>)}</ul>
      <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">Et JavaScript-program kan ikke pålideligt bedømme alle sider af en åben dansk tekst.</p>
    </div>
  </section>
}

function App() {
  const [route,setRoute] = useState<Route>(() => {
    const hash = location.hash.slice(1) as Route
    return routes.includes(hash) ? hash : 'home'
  })
  const [day,setDay] = useState(() => Number(localStorage.getItem('dansk-current-day')) || 1)
  const [selectedModuleId,setSelectedModuleId] = useState('fvu-trin-4')
  const [online,setOnline] = useState(navigator.onLine)
  const [dark,setDark] = useState(localStorage.getItem('dansk-dark') === 'true')
  const [timerSeconds,setTimerSeconds] = useState(0)
  const [timerRunning,setTimerRunning] = useState(false)
  const currentModule = getExamModule(selectedModuleId)
  const currentDays = currentModule.days
  const current = selectPracticeDay(currentDays, day)
  useEffect(()=> {
    const handler=()=>{const h=location.hash.slice(1) as Route; if(routes.includes(h)) setRoute(h)}
    addEventListener('hashchange',handler); return ()=>removeEventListener('hashchange',handler)
  },[])
  useEffect(()=>{
    const update=()=>setOnline(navigator.onLine)
    addEventListener('online',update); addEventListener('offline',update)
    return ()=>{removeEventListener('online',update);removeEventListener('offline',update)}
  },[])
  useEffect(()=>{
    if(online && firebaseConfigured) loadFirebase().then(m=>m.syncProgress(readProgress())).catch(()=>undefined)
  },[online])
  useLayoutEffect(() => {
    localStorage.setItem('dansk-current-day',String(day))
    setTimerSeconds(Number(localStorage.getItem(`dansk-timer-${selectedModuleId}-${day}`)) || 0)
    localStorage.setItem('dansk-account-data-updated-at',String(Date.now()))
  }, [day, selectedModuleId])
  useEffect(() => {
    if (!timerRunning) return
    const id = setInterval(() => setTimerSeconds(v => v + 1), 1000)
    return () => clearInterval(id)
  }, [timerRunning])
  useEffect(() => {
    localStorage.setItem(`dansk-timer-${selectedModuleId}-${day}`,String(timerSeconds))
    localStorage.setItem('dansk-account-data-updated-at',String(Date.now()))
  }, [timerSeconds, day, selectedModuleId])
  useEffect(()=> {
    document.documentElement.classList.toggle('dark',dark)
    localStorage.setItem('dansk-dark',String(dark))
  },[dark])
  const navigate=(r:Route)=>{location.hash=r; setRoute(r); window.scrollTo({top:0})}
  const score = (category:string, value:number,total:number,dayNumber:number) => {
    const p=readProgress(); p[`${currentModule.id}-day-${dayNumber}-${category}`]={score:value,total,updatedAt:Date.now()}; p.updatedAt=Date.now(); saveProgress(p)
  }
  const navRoutes: Route[] = ['home','practice','reading','technique','spelling','writing','vocabulary','progress','settings','support']

  const content = useMemo(()=>{
    if(currentModule.status==='coming-soon') return <ComingSoon moduleName={currentModule.name}/>
    if(!current) return <ComingSoon moduleName={currentModule.name}/>
    if(route==='home') return <Home navigate={navigate} day={day} setDay={setDay} days={currentDays} moduleId={currentModule.id} moduleName={currentModule.name}/>
    if(route==='practice') return <Practice day={current} navigate={navigate} seconds={timerSeconds} running={timerRunning} setRunning={setTimerRunning} reset={()=>{setTimerRunning(false);setTimerSeconds(0)}}/>
    if(route==='reading') return <Reading day={current} onScore={(v,t)=>score('reading',v,t,current.day)}/>
    if(route==='technique') return <Quiz title={`Læseteknik – dag ${day}`} scheduleKey={`day-${day}-technique`} questions={current.technique} onScore={(v,t)=>score('technique',v,t,current.day)} />
    if(route==='spelling') return <Quiz title={`Stavning – dag ${day}`} scheduleKey={`day-${day}-spelling`} questions={current.spelling} onScore={(v,t)=>score('spelling',v,t,current.day)} />
    if(route==='writing') return <Writing day={current} moduleId={currentModule.id}/>
    if(route==='vocabulary') return <Vocabulary day={current} module={currentModule}/>
    if(route==='progress') return <Progress/>
    if(route==='support') return <Support/>
    return <Settings dark={dark} setDark={setDark}/>
  },[route,current,currentModule,currentDays,day,dark,timerSeconds,timerRunning])

  return <div key={`${route}-${day}`} className="min-h-screen bg-paper dark:bg-slate-950 dark:text-slate-100">
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-paper/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <button onClick={()=>navigate('home')} className="flex items-center gap-3 text-left"><span className="logo-mark grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-blue2 to-violet2 text-lg font-bold text-white shadow-soft">D</span><span><strong className="block">Dansk4Pas</strong><small className="text-slate-500">{currentModule.name} · uafhængig forberedelse</small></span></button>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <label htmlFor="exam-selector" className="sr-only">Vælg eksamen</label>
          <select id="exam-selector" value={selectedModuleId} onChange={e=>{setSelectedModuleId(e.target.value);setDay(1)}} className="rounded-full border border-slate-300 bg-white px-3 py-1 text-sm font-semibold dark:border-slate-600 dark:bg-slate-900">
            {examModules.map(module=><option key={module.id} value={module.id}>{module.name} · {module.status==='active'?'aktiv':'kommer senere'}</option>)}
          </select>
          <span aria-live="polite" className={`rounded-full px-3 py-1 text-sm font-semibold ${online?'bg-emerald-100 text-emerald-900':'bg-amber-100 text-amber-950'}`}>{online?'Online':'Offline'}</span>
        </div>
      </div>
    </header>
    <div className="mx-auto grid max-w-7xl md:grid-cols-[220px_1fr]">
      <nav aria-label="Hovedmenu" className="min-w-0 border-b border-slate-200 p-3 md:min-h-[calc(100vh-65px)] md:border-b-0 md:border-r dark:border-slate-800">
        <div className="flex gap-2 overflow-x-auto md:flex-col">{navRoutes.map((r,ri)=><button key={r} style={{'--i':ri} as React.CSSProperties} onClick={()=>navigate(r)} className={`stagger-item spring-btn whitespace-nowrap rounded-xl px-3 py-2 text-left ${route===r?'bg-brand text-white':'hover:bg-slate-200 dark:hover:bg-slate-800'}`}>{routeNames[r]}</button>)}</div>
      </nav>
      <main key={`${route}-${day}`} className="page-morph min-w-0 p-5 md:p-9">{content}</main>
    </div>
  </div>
}

function Home({navigate,day,setDay,days,moduleId,moduleName}:{navigate:(r:Route)=>void;day:number;setDay:(n:number)=>void;days:PracticeDay[];moduleId:string;moduleName:string}) {
  const progress=readProgress()
  const streak=currentStreak()
  const status=(n:number)=>{
    const categories=['reading','technique','spelling']
    const complete=categories.filter(c=>progress[`${moduleId}-day-${n}-${c}`]).length
    const writingDraft=localStorage.getItem(`writing-draft-${moduleId}-${n}`)?.trim()
    const completed=complete+(writingDraft && wordCount(writingDraft)>=120?1:0)
    return {complete:completed,percent:Math.round(completed/(categories.length+1)*100)}
  }
  const continueDay = days.find(d=>status(d.day).complete<4)?.day ?? days[days.length-1]?.day ?? 1
  const hasProgress = days.some(d=>status(d.day).complete>0)
  return <div className="space-y-7">
    <section className="hero-gradient rounded-3xl text-white shadow-soft">
      <div className="grid gap-6 p-7 md:grid-cols-[1fr_auto] md:p-10">
        <div>
          <div className="mb-4 flex flex-wrap gap-2"><span className="chip">Gratis</span><span className="chip">FVU trin 4</span><span className="chip">15 min om dagen</span>{streak>0 && <span className="chip">{streak} {streak===1?'dag':'dage'} i træk</span>}</div>
          <h1 className="font-display text-4xl font-bold leading-tight md:text-6xl">Bestå FVU trin 4.<br/>Ét skridt ad gangen.</h1>
          <p className="mt-4 max-w-xl text-lg text-indigo-50">Læseforståelse, læseteknik, stavning og skriftlig fremstilling — alle fire dele af prøven, med ordkort, modelsvar og fremskridt der gemmes automatisk.</p>
          <p className="mt-3 max-w-xl text-indigo-100">Dansk4Pas er lavet af en, der selv skal til prøven igen — til alle os, der øver os frem mod dansk statsborgerskab.</p>
        </div>
        <div className="flex flex-col justify-end gap-3">
          <button onClick={()=>{setDay(continueDay);navigate('practice')}} className="spring-btn rounded-2xl bg-coral px-6 py-4 font-bold text-ink shadow-soft">{hasProgress ? `Fortsæt dag ${continueDay}` : 'Start dag 1'}</button>
          <button onClick={()=>navigate('vocabulary')} className="spring-btn rounded-2xl border border-white/50 px-6 py-3 font-semibold text-white">Øv ordkort</button>
        </div>
      </div>
    </section>
    <section className="grid gap-3 md:grid-cols-3">
      {[['1 · Øv hver dag','En dag ad gangen: læsning, teknik, stavning og skrivning på 45–60 minutter.'],['2 · Få svar med det samme','Hvert svar forklares, og fejl kommer tilbage som repetition efter 1, 3, 7 og 14 dage.'],['3 · Se dine fremskridt','Resultater, streak og ordkort gemmes på din enhed — ingen konto nødvendig.']].map(([t,d],i)=><article key={t} style={{'--i':i} as React.CSSProperties} className="stagger-item rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900"><strong className="text-gradient text-lg">{t}</strong><p className="mt-2 text-slate-600 dark:text-slate-300">{d}</p></article>)}
    </section>
    <section>
      <h2 className="mb-4 text-2xl font-bold">Øvedage</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {days.map((d,di)=>{const s=status(d.day);return <button key={d.day} {...tiltHandlers()} style={{'--i':di} as React.CSSProperties} onClick={()=>{setDay(d.day);navigate('practice')}} className={`stagger-item tilt rounded-2xl border p-4 text-left ${day===d.day?'border-brand bg-indigo-50 dark:bg-indigo-950':'border-slate-200 bg-white dark:bg-slate-900'}`}><span className="text-sm font-semibold text-brand">Dag {d.day}</span><strong className="mt-1 block">{d.title}</strong><small>{d.level} · 45–60 min</small><span className="mt-2 block text-sm">{s.complete===4?'Færdig':`${s.percent}% færdig`}</span><span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"><span className="morph-bar block h-full rounded-full bg-brand" style={{width:`${s.percent}%`}} /></span></button>})}
      </div>
    </section>
    <section className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
      <strong>Uafhængig forberedelsesservice.</strong> Dansk4Pas er ikke en officiel myndighedswebsite. Beståelse af øvelser giver ikke garanti for beståelse af en officiel prøve eller dansk statsborgerskab.
    </section>
  </div>
}

function Practice({day,navigate,seconds,running,setRunning,reset}:{day:PracticeDay;navigate:(r:Route)=>void;seconds:number;running:boolean;setRunning:(v:boolean)=>void;reset:()=>void}) {
  const cards:[Route,string,string][]=[['reading','Læseforståelse','Læs teksten og svar på fem spørgsmål'],['technique','Læseteknik','Vælg det rigtige ord i en sætning'],['spelling','Stavning','Øv stavemønstre og særlige ord'],['writing','Skriveforberedelse og fremstilling','Planlæg, skriv og sammenlign med modelsvar']]
  return <section className="space-y-6">
    <div><p className="font-semibold text-brand">Dag {day.day} · {day.level}</p><h1 className="text-3xl font-bold">{day.title}</h1><p className="mt-2 text-slate-600 dark:text-slate-300">Teksttype: {day.textType}</p></div>
    <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-sky p-4 text-ink dark:bg-slate-800 dark:text-slate-100"><strong>Valgfri timer:</strong><span aria-label={`Tid ${Math.floor(seconds/60)} minutter og ${seconds%60} sekunder`}>{Math.floor(seconds/60)}:{String(seconds%60).padStart(2,'0')}</span><span className="text-sm">Mål: 45–60 min</span><button onClick={()=>setRunning(!running)} className="rounded-xl bg-brand px-3 py-2 font-semibold text-white">{running?'Pause':'Start / fortsæt'}</button><button onClick={reset} className="rounded-xl border border-brand px-3 py-2 font-semibold text-brand dark:border-indigo-300 dark:text-indigo-300">Nulstil</button></div>
    <div className="grid gap-4 md:grid-cols-2">{cards.map(([r,title,desc],ci)=><button key={r} {...tiltHandlers(5)} style={{'--i':ci} as React.CSSProperties} onClick={()=>navigate(r)} className="stagger-item tilt rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-soft hover:border-brand dark:bg-slate-900"><strong className="text-xl">{title}</strong><p className="mt-2 text-slate-600 dark:text-slate-300">{desc}</p><span className="mt-4 inline-block font-semibold text-brand">Åbn →</span></button>)}</div>
  </section>
}

function Reading({day,onScore}:{day:PracticeDay;onScore:(score:number,total:number)=>void}) {
  return <div className="space-y-8">
    <section><h1 className="text-3xl font-bold">Læseforståelse – dag {day.day}</h1><p className="mt-2 text-slate-600">Teksttype: {day.textType}</p><article className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 text-lg leading-8 dark:bg-slate-900">{day.passage}</article></section>
    <Quiz title="Fem spørgsmål" scheduleKey={`day-${day.day}-reading`} questions={day.readingQuestions} onScore={onScore} />
  </div>
}

function Vocabulary({day,module}:{day:PracticeDay;module:{name:string}}) {
  const [search,setSearch]=useState('')
  const [difficulty,setDifficulty]=useState<'all'|'beginner'|'intermediate'|'advanced'>('all')
  const [flipMode,setFlipMode]=useState(true)
  const [cardIndex,setCardIndex]=useState(0)
  const [flipped,setFlipped]=useState(false)
  const filtered=day.vocabulary.filter(v=>{
    const matchesSearch=`${v.word} ${v.english} ${v.example}`.toLowerCase().includes(search.toLowerCase())
    return matchesSearch&&(difficulty==='all'||v.difficulty===difficulty)
  })
  const card=filtered[Math.min(cardIndex,Math.max(filtered.length-1,0))]
  const grade=(known:boolean)=>{
    if(!card) return
    scheduleReview(`vocab-${card.id}`,known); markActivity(); setFlipped(false)
    setCardIndex(i=>Math.min(i+1,filtered.length-1))
  }
  return <section><h1 className="text-3xl font-bold">Ordforråd – dag {day.day}</h1><p className="mt-2 text-slate-600 dark:text-slate-300">{module.name}-kort. Tryk på kortet for at vende det. Kendte ord gentages efter 1, 3, 7 og 14 dage.</p>
    <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto_auto]"><label className="font-semibold">Søg efter ord eller betydning<input value={search} onChange={e=>{setSearch(e.target.value);setCardIndex(0);setFlipped(false)}} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-3 dark:border-slate-600 dark:bg-slate-950" /></label><label className="font-semibold">Niveau<select value={difficulty} onChange={e=>{setDifficulty(e.target.value as typeof difficulty);setCardIndex(0);setFlipped(false)}} className="mt-1 block w-full rounded-xl border border-slate-300 px-3 py-3 dark:border-slate-600 dark:bg-slate-950"><option value="all">Alle niveauer</option><option value="beginner">Grundlæggende</option><option value="intermediate">Mellemliggende</option><option value="advanced">Avanceret</option></select></label>
    <div className="flex items-end"><button onClick={()=>setFlipMode(f=>!f)} className="spring-btn rounded-xl border border-brand px-4 py-3 font-semibold text-brand dark:text-indigo-300">{flipMode?'Vis som liste':'Vis som kort'}</button></div></div>
    <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{filtered.length} af {day.vocabulary.length} kort vises.</p>
    {flipMode && card ? <div className="mx-auto mt-6 max-w-xl">
      <div className="flip-scene"><button aria-label={flipped?'Vend kortet tilbage':'Vend kortet'} onClick={()=>setFlipped(f=>!f)} className="block w-full text-left">
        <div className={`flip-inner h-64 ${flipped?'flipped':''}`}>
          <div className="flip-face hero-gradient flex h-64 flex-col items-center justify-center rounded-3xl p-6 text-center text-white shadow-soft">
            <small className="chip">{card.difficulty}</small>
            <strong className="font-display mt-4 text-4xl">{card.article ? `${card.article} ${card.word}` : card.word}</strong>
            <span className="mt-4 text-indigo-100">Tryk for at se betydningen</span>
          </div>
          <div className="flip-face flip-back flex h-64 flex-col items-center justify-center rounded-3xl border border-indigo-200 bg-white p-6 text-center shadow-soft dark:border-slate-700 dark:bg-slate-900">
            <strong className="text-2xl">{card.english}</strong>
            <p className="mt-3 text-slate-600 dark:text-slate-300">{card.example}</p>
          </div>
        </div>
      </button></div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <button disabled={cardIndex===0} onClick={()=>{setCardIndex(i=>Math.max(0,i-1));setFlipped(false)}} className="spring-btn rounded-xl border border-slate-300 px-4 py-2 font-semibold disabled:opacity-40 dark:border-slate-600">← Forrige</button>
        <span className="text-sm font-semibold">Kort {Math.min(cardIndex+1,filtered.length)} af {filtered.length}</span>
        <button disabled={cardIndex>=filtered.length-1} onClick={()=>{setCardIndex(i=>Math.min(filtered.length-1,i+1));setFlipped(false)}} className="spring-btn rounded-xl border border-slate-300 px-4 py-2 font-semibold disabled:opacity-40 dark:border-slate-600">Næste →</button>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button onClick={()=>grade(false)} className="spring-btn rounded-2xl border border-amber-600 px-4 py-3 font-bold text-amber-800 dark:text-amber-300">Øv igen</button>
        <button onClick={()=>grade(true)} className="spring-btn rounded-2xl bg-gradient-to-r from-blue2 to-violet2 px-4 py-3 font-bold text-white">Jeg kan det</button>
      </div>
    </div> : <div className="mt-5 grid gap-3 sm:grid-cols-2">{filtered.map((v,vi)=><article key={v.id} {...tiltHandlers(5)} style={{'--i':Math.min(vi,8)} as React.CSSProperties} className="stagger-item tilt rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900"><strong>{v.article ? `${v.article} ${v.word}` : v.word}</strong><p className="mt-1 text-slate-700 dark:text-slate-200">{v.english}</p><p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{v.example}</p><small className="mt-2 block text-brand">{v.difficulty}</small><div className="mt-3 flex gap-2"><button onClick={()=>{scheduleReview(`vocab-${v.id}`,true);markActivity()}} className="spring-btn rounded-xl border border-brand px-3 py-2 text-sm font-semibold text-brand">Kendt</button><button onClick={()=>{scheduleReview(`vocab-${v.id}`,false);markActivity()}} className="spring-btn rounded-xl border border-amber-700 px-3 py-2 text-sm font-semibold text-amber-800">Øv igen</button></div></article>)}</div>}
  </section>
}

function ComingSoon({moduleName}:{moduleName:string}) {
  return <section className="rounded-3xl border border-slate-200 bg-white p-8 dark:border-slate-700 dark:bg-slate-900"><p className="font-semibold text-brand">{moduleName}</p><h1 className="mt-2 text-3xl font-bold">Kommer senere</h1><p className="mt-4 max-w-2xl text-slate-600 dark:text-slate-300">Dette eksamensmodul er endnu ikke klar. Vælg FVU trin 4 for at øve nu. Modulet får senere egne spørgsmål, ordforråd og fremskridt.</p></section>
}

function Progress() {
  const p=readProgress()
  const entries=Object.entries(p).filter(([,v])=>typeof v==='object')
  let reviews:ReviewCard[]=[]
  try { reviews=JSON.parse(localStorage.getItem('dansk-review') || '[]') } catch { reviews=[] }
  const due=reviews.filter(c=>c.due<=Date.now())
  return <section><h1 className="text-3xl font-bold">Mine fremskridt</h1><p className="mt-2 text-slate-600 dark:text-slate-300">Dine resultater gemmes på denne enhed, når du bruger appen uden konto.</p>
    <div className="mt-5 rounded-2xl bg-sky p-5 text-ink dark:bg-slate-800 dark:text-slate-100"><strong>{due.length} kort skal gentages nu</strong>
      {due.length>0 && <ul className="mt-2 list-disc pl-5">{due.map(c=>{const card=c.id.startsWith('vocab-')?fvu4Vocabulary.find(v=>`vocab-${v.id}`===c.id):undefined;return <li key={c.id}>{card ? `${card.article ? `${card.article} ${card.word}` : card.word} – ${card.english}` : c.id}</li>})}</ul>}
      <p className="mt-2 text-sm">Forkerte svar gentages efter 1 dag. Rigtige svar gentages efter 1, 3, 7 og 14 dage.</p>
    </div>
    <div className="mt-6 grid gap-4 md:grid-cols-2">{entries.length ? entries.map(([key,value])=>{const v=value as {score:number,total:number};return <article key={key} className="rounded-2xl border border-slate-200 bg-white p-5 dark:bg-slate-900"><strong>{formatProgressKey(key)}</strong><p className="mt-2 text-2xl font-bold">{v.score}/{v.total}</p></article>}):<p>Du har endnu ingen gemte resultater.</p>}</div>
  </section>
}

function Settings({dark,setDark}:{dark:boolean;setDark:(v:boolean)=>void}) {
  const [user,setUser]=useState<{email?:string|null;uid:string}|null>(null)
  const [message,setMessage]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [register,setRegister]=useState(false)
  useEffect(()=>{ if(!firebaseConfigured) return; let unsub:(()=>void)|undefined; loadFirebase().then(m=>{unsub=m.observeUser(setUser)}).catch(()=>undefined); return ()=>unsub?.() },[])
  const accountAction=async()=>{
    try {
      const fb=await loadFirebase()
      if(user) { await fb.signOutUser(); clearAccountData(); setMessage('Du er nu logget ud. Lokale konto-data er slettet.') }
      else { await fb.signIn(); setMessage('Du er nu logget ind.') }
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Kontohandlingen mislykkedes.') }
  }
  const synchronize=async()=>{
    try { const fb=await loadFirebase(); await fb.syncProgress(readProgress()); setMessage('Synkronisering er kontrolleret.') }
    catch (error) { setMessage(error instanceof Error ? error.message : 'Synkronisering mislykkedes.') }
  }
  const emailAction=async()=>{
    try { const fb=await loadFirebase(); if(register) await fb.registerWithEmail(email,password); else await fb.signInWithEmail(email,password); setMessage(register?'Kontoen er oprettet.':'Du er nu logget ind.') }
    catch(error){setMessage(error instanceof Error?error.message:'Konto-handlingen med e-mail mislykkedes.')}
  }
  return <section className="space-y-5">
    <h1 className="text-3xl font-bold">Indstillinger</h1>
    <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:bg-slate-900">
      <h2 className="font-bold">Udseende</h2>
      <label className="mt-3 flex items-center gap-3"><input type="checkbox" checked={dark} onChange={e=>setDark(e.target.checked)} /> Mørk tilstand</label>
    </div>
    <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:bg-slate-900">
      <h2 className="font-bold">Konto og synkronisering</h2>
      <p className="mt-2 text-slate-600 dark:text-slate-300">Du kan bruge appen uden konto. Fremskridt bliver gemt på denne enhed, indtil du logger ind og synkroniserer.</p>
      {!firebaseConfigured && <p className="mt-3 rounded-xl bg-amber-50 p-3 text-amber-950 dark:bg-amber-950 dark:text-amber-100">Firebase er ikke konfigureret. Tilføj VITE_FIREBASE_* værdierne for at bruge konto og synkronisering.</p>}
      {firebaseConfigured && <div className="mt-4 flex flex-wrap gap-3">
        <button onClick={accountAction} className="rounded-xl bg-brand px-4 py-3 font-semibold text-white">{user?'Log ud':'Log ind med Google'}</button>
        {user && <button onClick={synchronize} className="rounded-xl border border-brand px-4 py-3 font-semibold text-brand dark:border-indigo-300 dark:text-indigo-300">Synkroniser fremskridt</button>}
      </div>}
      {firebaseConfigured && <div className="mt-4 grid gap-3 md:grid-cols-2">
        <label>E-mail<input type="email" value={email} onChange={e=>setEmail(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 dark:bg-slate-950" /></label>
        <label>Adgangskode<input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 dark:bg-slate-950" /></label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={register} onChange={e=>setRegister(e.target.checked)} />Opret ny konto</label>
        <button onClick={emailAction} disabled={!email||password.length<6} className="rounded-xl border border-brand px-4 py-3 font-semibold text-brand disabled:opacity-50">{register?'Opret konto':'Log ind'}</button>
      </div>}
      {user && <p className="mt-3 text-sm">Logget ind som {user.email || user.uid}</p>}
      <p className="mt-3 text-sm" aria-live="polite">{message}</p>
    </div>
  </section>
}

function Support() {
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [message,setMessage]=useState('')
  const [status,setStatus]=useState('')
  const [website,setWebsite]=useState('')
  const submit=async(e:FormEvent)=>{
    e.preventDefault()
    setStatus('')
    if(!name.trim()||!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)||message.trim().length<10){setStatus('Kontroller navn, e-mail og besked.');return}
    try { const result=await postSupport({name:name.trim(),email:email.trim(),message:message.trim(),website}); setStatus(result.mode==='development'?'Udviklingsmodus har modtaget beskeden. Konfigurer Worker for leverance.':'Din supporthenvendelse er modtaget.'); setName('');setEmail('');setMessage('');setWebsite('') }
    catch(error){setStatus(error instanceof Error?error.message:'Supporthenvendelsen mislykkedes.')}
  }
  return <section className="space-y-5">
    <h1 className="text-3xl font-bold">Kontakt support</h1>
    <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
      <p>Send en henvendelse til <strong>support@dansk4pas.dk</strong>. Den sikre Worker kontrollerer oplysningerne og begrænser for mange forsøg.</p>
      <form onSubmit={submit} className="mt-5 grid gap-4">
        <label>Navn<input required value={name} onChange={e=>setName(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-3 dark:border-slate-600 dark:bg-slate-950" /></label>
        <label>E-mail<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-3 dark:border-slate-600 dark:bg-slate-950" /></label>
        <label>Besked<textarea required minLength={10} maxLength={3000} rows={6} value={message} onChange={e=>setMessage(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-3 dark:border-slate-600 dark:bg-slate-950" /></label>
        <label className="hidden" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={website} onChange={e=>setWebsite(e.target.value)} /></label>
        <button className="rounded-xl bg-brand px-5 py-3 font-semibold text-white" type="submit">Send supporthenvendelse</button>
        <p aria-live="polite" role="status">{status}</p>
      </form>
    </div>
  </section>
}

export default App
