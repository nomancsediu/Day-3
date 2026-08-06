import { useState, type ReactNode } from 'react'
import { RoughBox } from './RoughBox'
import { RoughCircle } from './RoughCircle'
import { Icon, type IconKey } from './icons'

function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <p className={`slide-eyebrow ${dark ? 'is-dark' : ''}`}>{children}</p>
}

function Title({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <h1 className={`slide-title ${dark ? 'is-dark' : ''}`}>{children}</h1>
}

function PageNum({ n }: { n: string }) {
  return <span className="page-num">{n}</span>
}

function StepSlide({
  step,
  title,
  icon,
  points,
  page,
  color = '#5eead4',
}: {
  step: string
  title: string
  icon: IconKey
  points: { icon: IconKey; text: string }[]
  page: string
  color?: string
}) {
  const [active, setActive] = useState(0)

  return (
    <section className="slide">
      <div className="slide-inner">
        <div className="step-header">
          <span className="step-brand-icon">
            <Icon name={icon} size={56} />
          </span>
          <div>
            <Eyebrow>{step}</Eyebrow>
            <Title>{title}</Title>
          </div>
        </div>

        <div className="step-points">
          {points.map((p, i) => (
            <button
              key={p.text}
              type="button"
              className={`step-point-btn ${active === i ? 'is-active' : ''}`}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
            >
              <RoughBox
                fill={active === i ? '#0c1628' : '#111827'}
                stroke={active === i ? color : '#64748b'}
                strokeWidth={active === i ? 2.6 : 2}
                padding="1.1rem 1.25rem"
                className="step-point-box"
                seed={110 + i}
              >
                <span className="step-point-icon">
                  <Icon name={p.icon} size={26} />
                </span>
                <span className="step-point-text">{p.text}</span>
                <span className="step-point-num">{i + 1}</span>
              </RoughBox>
            </button>
          ))}
        </div>
        <PageNum n={page} />
      </div>
    </section>
  )
}

export function Slide01() {
  const topics = [
    'First Program',
    'Variables',
    'Data Types',
    'Strings',
    'Conditionals',
    'Loops',
    'Data Structures',
    'Functions',
  ]

  return (
    <section className="slide slide--dark slide--hero">
      <div className="hero-blobs" aria-hidden>
        <span className="blob blob-a" />
        <span className="blob blob-b" />
      </div>

      <div className="slide-inner slide-inner--hero-center">
        <RoughBox
          fill="#0c1628"
          stroke="#5eead4"
          strokeWidth={3}
          padding="2.8rem 3.2rem"
          className="hero-card"
          seed={1}
        >
          <div className="hero-top anim-item" style={{ ['--d' as string]: '0.05s' }}>
            <RoughBox
              fill="#134e4a"
              stroke="#5eead4"
              padding="0.45rem 1rem"
              className="hero-badge"
              seed={2}
            >
              <span className="hero-badge-text">AI PLAYLIST · VIDEO 02</span>
            </RoughBox>
          </div>

          <Title dark>
            <span className="anim-item" style={{ ['--d' as string]: '0.15s' }}>
              Python Basics
            </span>
            <br />
            <span className="title-accent anim-item" style={{ ['--d' as string]: '0.28s' }}>
              Complete
            </span>
          </Title>

          <div className="hero-sub anim-item" style={{ ['--d' as string]: '0.4s' }}>
            <RoughBox
              fill="#134e4a"
              stroke="#5eead4"
              padding="0.5rem 1.1rem"
              className="inline-chip"
              seed={3}
            >
              <span className="teal chip-with-icon">
                <Icon name="python" size={20} />
                First Program → Functions
              </span>
            </RoughBox>
          </div>

          <div className="hero-topics anim-item" style={{ ['--d' as string]: '0.55s' }}>
            {topics.map((t, i) => (
              <RoughBox
                key={t}
                fill={i === topics.length - 1 ? '#134e4a' : '#1e293b'}
                stroke={i === topics.length - 1 ? '#5eead4' : '#64748b'}
                padding="0.5rem 0.95rem"
                className="topic-chip"
                seed={10 + i}
              >
                <span className={i === topics.length - 1 ? 'topic-chip-text is-accent' : 'topic-chip-text'}>
                  {t}
                </span>
              </RoughBox>
            ))}
          </div>
        </RoughBox>
      </div>
    </section>
  )
}

export function SlideAgenda() {
  const items: { n: string; title: string; sub: string; icon: IconKey }[] = [
    { n: '01', title: 'First Program', sub: 'print & input', icon: 'terminal' },
    { n: '02', title: 'Variables', sub: 'store & operators', icon: 'settings' },
    { n: '03', title: 'Data Types', sub: 'int, float, bool…', icon: 'check' },
    { n: '04', title: 'Strings', sub: 'text manipulation', icon: 'file' },
    { n: '05', title: 'Conditionals', sub: 'if / elif / else', icon: 'target' },
    { n: '06', title: 'Loops', sub: 'for & while', icon: 'nav' },
    { n: '07', title: 'Data Structures', sub: 'list, tuple, set, dict', icon: 'folder' },
    { n: '08', title: 'Functions', sub: 'def, args, return', icon: 'rocket' },
  ]

  return (
    <section className="slide">
      <div className="slide-inner">
        <Eyebrow>TODAY&apos;S AGENDA</Eyebrow>
        <Title>আজকে যা যা শিখব</Title>
        <div className="checklist-grid">
          {items.map((item, i) => (
            <RoughBox
              key={item.title}
              fill="#111827"
              stroke="#94a3b8"
              padding="1.2rem 1.15rem"
              className="check-card"
              seed={40 + i}
            >
              <div className="tool-card-top">
                <span className="tool-icon">
                  <Icon name={item.icon} size={32} />
                </span>
                <RoughCircle size={34} fill="#0f172a" stroke="#334155" seed={50 + i}>
                  <span className="circle-num">{item.n}</span>
                </RoughCircle>
              </div>
              <p className="check-label">{item.title}</p>
              <p className="tool-tip">{item.sub}</p>
            </RoughBox>
          ))}
        </div>
        <PageNum n="02" />
      </div>
    </section>
  )
}

export function SlideFirstProgram() {
  return (
    <StepSlide
      step="TOPIC 01"
      title="First Program"
      icon="python"
      page="03"
      points={[
        { icon: 'terminal', text: 'print() দিয়ে Screen এ Output দেখাব' },
        { icon: 'user', text: 'input() দিয়ে User থেকে Data নেব' },
        { icon: 'check', text: 'Comments (#) দিয়ে Code Explain করব' },
        { icon: 'fire', text: 'প্রথম ছোট Program লিখে Run করে দেখব' },
      ]}
    />
  )
}

export function SlideVariables() {
  return (
    <StepSlide
      step="TOPIC 02"
      title="Variables & Operators"
      icon="settings"
      page="04"
      color="#60a5fa"
      points={[
        { icon: 'settings', text: 'Variable মানে — একটা Name দিয়ে Value Store করা' },
        { icon: 'check', text: 'Assignment: name = "Noman", age = 22' },
        { icon: 'fire', text: 'Operators: + − * / // % ** এবং Comparison (==, !=, <, >)' },
        { icon: 'target', text: 'Naming Rules: letter/_ দিয়ে শুরু, Space নেই, Keyword নয়' },
      ]}
    />
  )
}

export function SlideDataTypes() {
  const types: { name: string; example: string; tip: string; accent?: boolean }[] = [
    { name: 'int', example: '42', tip: 'Whole numbers' },
    { name: 'float', example: '3.14', tip: 'Decimals' },
    { name: 'str', example: '"AI"', tip: 'Text' },
    { name: 'bool', example: 'True / False', tip: 'Logic', accent: true },
    { name: 'None', example: 'None', tip: 'Empty value' },
    { name: 'type()', example: 'type(x)', tip: 'Check type' },
  ]

  return (
    <section className="slide">
      <div className="slide-inner">
        <Eyebrow>TOPIC 03</Eyebrow>
        <Title>Data Types</Title>
        <div className="card-row" style={{ flexWrap: 'wrap' }}>
          {types.map((t, i) => (
            <RoughBox
              key={t.name}
              fill={t.accent ? '#0c1628' : '#111827'}
              stroke={t.accent ? '#5eead4' : '#94a3b8'}
              strokeWidth={2.2}
              padding="1.6rem 1.4rem"
              className={`format-card ${t.accent ? 'is-accent' : ''}`}
              seed={70 + i}
            >
              <p className="format-value" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
                {t.name}
              </p>
              <p className="format-label">
                <code>{t.example}</code>
              </p>
              <p className="format-sub">{t.tip}</p>
            </RoughBox>
          ))}
        </div>
        <p className="body-text" style={{ marginTop: '1rem', textAlign: 'center', color: '#94a3b8' }}>
          Type Casting: <code>int()</code> · <code>float()</code> · <code>str()</code> · <code>bool()</code>
        </p>
        <PageNum n="05" />
      </div>
    </section>
  )
}

export function SlideStrings() {
  return (
    <StepSlide
      step="TOPIC 04"
      title="Strings"
      icon="file"
      page="06"
      color="#fbbf24"
      points={[
        { icon: 'file', text: 'Single / Double / Triple quotes দিয়ে String তৈরি' },
        { icon: 'nav', text: 'Indexing ও Slicing: s[0], s[-1], s[0:3]' },
        { icon: 'settings', text: 'Useful methods: upper, lower, strip, split, replace, join' },
        { icon: 'fire', text: 'f-string: f"Hello {name}" — সবচেয়ে clean formatting' },
      ]}
    />
  )
}

export function SlideConditionals() {
  return (
    <section className="slide">
      <div className="slide-inner">
        <div className="step-header">
          <span className="step-brand-icon">
            <Icon name="target" size={56} />
          </span>
          <div>
            <Eyebrow>TOPIC 05</Eyebrow>
            <Title>Conditionals</Title>
          </div>
        </div>
        <div className="two-col">
          <RoughBox fill="#111827" stroke="#5eead4" padding="2rem 2rem" seed={120}>
            <h2 className="box-heading teal box-heading-row">
              <Icon name="check" size={24} /> Structure
            </h2>
            <ul className="check-list is-light">
              <li>
                <Icon name="target" size={22} />
                <span>
                  <code>if</code> — condition true হলে চলবে
                </span>
              </li>
              <li>
                <Icon name="nav" size={22} />
                <span>
                  <code>elif</code> — আরও শর্ত চেক
                </span>
              </li>
              <li>
                <Icon name="cross" size={22} />
                <span>
                  <code>else</code> — কোনোটাই না মিললে
                </span>
              </li>
              <li>
                <Icon name="lock" size={22} />
                <span>
                  Nested <code>if</code> · <code>and</code> / <code>or</code> / <code>not</code>
                </span>
              </li>
            </ul>
          </RoughBox>
          <RoughBox fill="#0c1628" stroke="#94a3b8" padding="2rem 2rem" seed={121}>
            <h2 className="box-heading box-heading-row is-light">
              <Icon name="fire" size={24} /> Example
            </h2>
            <p className="body-text">
              Marks থেকে Grade বের করা — <code>if marks &gt;= 80</code> → A+,
              <code> elif</code> দিয়ে বাকি grades, নাহলে Fail.
            </p>
            <p className="body-text" style={{ marginTop: '1rem', color: '#5eead4' }}>
              Indentation ঠিক রাখা জরুরি — Python এ Indent = Block
            </p>
          </RoughBox>
        </div>
        <PageNum n="07" />
      </div>
    </section>
  )
}

export function SlideLoops() {
  return (
    <StepSlide
      step="TOPIC 06"
      title="Loops"
      icon="nav"
      page="08"
      color="#a78bfa"
      points={[
        { icon: 'nav', text: 'for loop — sequence / range() এর উপর iterate' },
        { icon: 'fire', text: 'while loop — condition true থাকা পর্যন্ত চলবে' },
        { icon: 'cross', text: 'break → loop থামাবে · continue → এই round skip' },
        { icon: 'check', text: 'Nested loops + enumerate() দিয়ে Index সহ Iterate' },
      ]}
    />
  )
}

export function SlideDataStructures() {
  const cards: { title: string; syntax: string; tip: string; icon: IconKey; accent?: boolean }[] = [
    { title: 'List', syntax: '[1, 2, 3]', tip: 'Ordered · Mutable', icon: 'folder', accent: true },
    { title: 'Tuple', syntax: '(1, 2, 3)', tip: 'Ordered · Immutable', icon: 'lock' },
    { title: 'Set', syntax: '{1, 2, 3}', tip: 'Unique · Unordered', icon: 'target' },
    { title: 'Dict', syntax: '{"a": 1}', tip: 'Key → Value map', icon: 'settings', accent: true },
  ]

  return (
    <section className="slide">
      <div className="slide-inner">
        <Eyebrow>TOPIC 07</Eyebrow>
        <Title>Data Structures</Title>
        <div className="card-row">
          {cards.map((c, i) => (
            <RoughBox
              key={c.title}
              fill={c.accent ? '#0c1628' : '#111827'}
              stroke={c.accent ? '#5eead4' : '#94a3b8'}
              strokeWidth={2.4}
              padding="2rem 1.5rem"
              className={`format-card ${c.accent ? 'is-accent' : ''}`}
              seed={80 + i}
            >
              <span className="format-icon">
                <Icon name={c.icon} size={36} />
              </span>
              <p className="format-value" style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2rem)' }}>
                {c.title}
              </p>
              <p className="format-label">
                <code>{c.syntax}</code>
              </p>
              <p className="format-sub">{c.tip}</p>
            </RoughBox>
          ))}
        </div>
        <PageNum n="09" />
      </div>
    </section>
  )
}

export function SlideListTuple() {
  return (
    <section className="slide">
      <div className="slide-inner">
        <Eyebrow>TOPIC 07 · DEEP DIVE</Eyebrow>
        <Title>List & Tuple</Title>
        <div className="two-col">
          <RoughBox fill="#0c1628" stroke="#5eead4" padding="2rem" seed={130}>
            <h2 className="box-heading teal box-heading-row">
              <Icon name="folder" size={24} /> List
            </h2>
            <ul className="check-list is-light">
              <li>
                <Icon name="check" size={22} />
                <span>
                  <code>append</code>, <code>insert</code>, <code>remove</code>, <code>pop</code>
                </span>
              </li>
              <li>
                <Icon name="nav" size={22} />
                <span>
                  <code>sort</code>, <code>reverse</code>, slicing
                </span>
              </li>
              <li>
                <Icon name="fire" size={22} />
                <span>Change করা যায় — Mutable</span>
              </li>
            </ul>
          </RoughBox>
          <RoughBox fill="#111827" stroke="#a78bfa" padding="2rem" seed={131}>
            <h2 className="box-heading box-heading-row is-light">
              <Icon name="lock" size={24} /> Tuple
            </h2>
            <ul className="check-list is-light">
              <li>
                <Icon name="lock" size={22} />
                <span>Change করা যায় না — Immutable</span>
              </li>
              <li>
                <Icon name="rocket" size={22} />
                <span>Faster · Fixed data এর জন্য ভালো</span>
              </li>
              <li>
                <Icon name="check" size={22} />
                <span>
                  Unpacking: <code>a, b = (1, 2)</code>
                </span>
              </li>
            </ul>
          </RoughBox>
        </div>
        <PageNum n="10" />
      </div>
    </section>
  )
}

export function SlideSetDict() {
  return (
    <section className="slide">
      <div className="slide-inner">
        <Eyebrow>TOPIC 07 · DEEP DIVE</Eyebrow>
        <Title>Set & Dictionary</Title>
        <div className="two-col">
          <RoughBox fill="#111827" stroke="#fb923c" padding="2rem" seed={140}>
            <h2 className="box-heading box-heading-row is-light">
              <Icon name="target" size={24} /> Set
            </h2>
            <ul className="check-list is-light">
              <li>
                <Icon name="check" size={22} />
                <span>Duplicate automatically remove হয়</span>
              </li>
              <li>
                <Icon name="fire" size={22} />
                <span>
                  <code>union</code>, <code>intersection</code>, <code>difference</code>
                </span>
              </li>
              <li>
                <Icon name="rocket" size={22} />
                <span>Membership check খুব দ্রুত</span>
              </li>
            </ul>
          </RoughBox>
          <RoughBox fill="#0c1628" stroke="#5eead4" padding="2rem" seed={141}>
            <h2 className="box-heading teal box-heading-row">
              <Icon name="settings" size={24} /> Dictionary
            </h2>
            <ul className="check-list is-light">
              <li>
                <Icon name="folder" size={22} />
                <span>
                  Key-Value: <code>student["name"]</code>
                </span>
              </li>
              <li>
                <Icon name="nav" size={22} />
                <span>
                  <code>keys()</code>, <code>values()</code>, <code>items()</code>
                </span>
              </li>
              <li>
                <Icon name="brain" size={22} />
                <span>AI / JSON data এর সাথে সবচেয়ে বেশি কাজে লাগে</span>
              </li>
            </ul>
          </RoughBox>
        </div>
        <PageNum n="11" />
      </div>
    </section>
  )
}

export function SlideFunctions() {
  return (
    <StepSlide
      step="TOPIC 08"
      title="Functions"
      icon="rocket"
      page="12"
      color="#2dd4bf"
      points={[
        { icon: 'rocket', text: 'def দিয়ে Function তৈরি — Code Reuse এর মূল হাতিয়ার' },
        { icon: 'settings', text: 'Parameters, Default args, return value' },
        { icon: 'folder', text: '*args ও **kwargs — flexible arguments' },
        { icon: 'target', text: 'Scope: Local vs Global — Variable কোথায় থাকে' },
      ]}
    />
  )
}

export function SlidePractice() {
  const cards: { value: string; icon: IconKey; label: string; sub: string; accent: boolean }[] = [
    {
      value: '01',
      icon: 'target',
      label: 'Grade Calculator',
      sub: 'Conditionals + input দিয়ে marks → grade',
      accent: false,
    },
    {
      value: '02',
      icon: 'folder',
      label: 'Word Counter',
      sub: 'String + dict দিয়ে word frequency',
      accent: true,
    },
    {
      value: '03',
      icon: 'rocket',
      label: 'Mini Functions Lab',
      sub: 'কয়েকটা ছোট function লিখে Practice',
      accent: false,
    },
  ]

  return (
    <section className="slide">
      <div className="slide-inner">
        <Eyebrow>LIVE CODING</Eyebrow>
        <Title>Practice Ideas</Title>
        <div className="card-row">
          {cards.map((c, i) => (
            <RoughBox
              key={c.label}
              fill={c.accent ? '#0c1628' : '#111827'}
              stroke={c.accent ? '#5eead4' : '#94a3b8'}
              strokeWidth={2.4}
              padding="2.2rem 1.8rem"
              className={`format-card ${c.accent ? 'is-accent' : ''}`}
              seed={160 + i}
            >
              <span className="format-icon">
                <Icon name={c.icon} size={36} />
              </span>
              <p className="format-value">{c.value}</p>
              <p className="format-label">{c.label}</p>
              <p className="format-sub">{c.sub}</p>
            </RoughBox>
          ))}
        </div>
        <PageNum n="13" />
      </div>
    </section>
  )
}

export function SlideNext() {
  return (
    <section className="slide">
      <div className="slide-inner">
        <Eyebrow>WHAT&apos;S NEXT</Eyebrow>
        <Title>পরের Video গুলো</Title>
        <div className="card-row">
          <RoughBox
            fill="#0c1628"
            stroke="#5eead4"
            strokeWidth={2.6}
            padding="2.2rem 1.8rem"
            className="format-card is-accent"
            seed={180}
          >
            <span className="format-icon">
              <Icon name="python" size={36} />
            </span>
            <p className="format-value">03</p>
            <p className="format-label">Python OOP</p>
            <p className="format-sub">Class, Object, Inheritance, Polymorphism</p>
          </RoughBox>
          <RoughBox
            fill="#111827"
            stroke="#94a3b8"
            strokeWidth={2.4}
            padding="2.2rem 1.8rem"
            className="format-card"
            seed={181}
          >
            <span className="format-icon">
              <Icon name="brain" size={36} />
            </span>
            <p className="format-value">04</p>
            <p className="format-label">Python Advanced</p>
            <p className="format-sub">File/JSON, Exceptions, Modules, Decorators</p>
          </RoughBox>
          <RoughBox
            fill="#111827"
            stroke="#94a3b8"
            strokeWidth={2.4}
            padding="2.2rem 1.8rem"
            className="format-card"
            seed={182}
          >
            <span className="format-icon">
              <Icon name="server" size={36} />
            </span>
            <p className="format-value">→</p>
            <p className="format-label">Then Backend</p>
            <p className="format-sub">Python A–Z শেষ → next phase</p>
          </RoughBox>
        </div>
        <PageNum n="14" />
      </div>
    </section>
  )
}

export function SlideThanks() {
  return (
    <section className="slide slide--dark slide--hero">
      <div className="hero-blobs" aria-hidden>
        <span className="blob blob-a" />
        <span className="blob blob-b" />
      </div>
      <div className="slide-inner slide-inner--thanks">
        <RoughBox
          fill="#0c1628"
          stroke="#5eead4"
          strokeWidth={3}
          padding="3.6rem 4rem"
          className="thanks-card"
          seed={200}
        >
          <Eyebrow dark>VIDEO 02 · DONE</Eyebrow>
          <h1 className="thanks-title">Thank You</h1>
          <RoughBox
            fill="#134e4a"
            stroke="#5eead4"
            padding="0.55rem 1.2rem"
            className="thanks-chip"
            seed={201}
          >
            <span className="thanks-chip-text">All About Semicolons</span>
          </RoughBox>
        </RoughBox>
      </div>
    </section>
  )
}

export const SLIDES = [
  Slide01,
  SlideAgenda,
  SlideFirstProgram,
  SlideVariables,
  SlideDataTypes,
  SlideStrings,
  SlideConditionals,
  SlideLoops,
  SlideDataStructures,
  SlideListTuple,
  SlideSetDict,
  SlideFunctions,
  SlidePractice,
  SlideNext,
  SlideThanks,
]
