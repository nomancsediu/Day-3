import { useState, type ReactNode } from 'react'
import { RoughBox } from './RoughBox'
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

function MethodSlide({
  step,
  title,
  icon,
  create,
  methods,
  page,
  color = '#5eead4',
}: {
  step: string
  title: string
  icon: IconKey
  create: string[]
  methods: { name: string; tip: string }[]
  page: string
  color?: string
}) {
  const [active, setActive] = useState(0)

  return (
    <section className="slide">
      <div className="slide-inner slide-inner--methods">
        <div className="step-header">
          <span className="step-brand-icon">
            <Icon name={icon} size={52} />
          </span>
          <div>
            <Eyebrow>{step}</Eyebrow>
            <Title>{title}</Title>
          </div>
        </div>

        <div className="methods-layout">
          <RoughBox fill="#0c1628" stroke={color} strokeWidth={2.4} padding="1.4rem 1.5rem" className="create-panel" seed={90}>
            <h2 className="box-heading teal box-heading-row" style={{ marginBottom: '0.85rem' }}>
              <Icon name="check" size={22} /> Create / Core
            </h2>
            <ul className="create-list">
              {create.map((line) => (
                <li key={line}>
                  <code>{line}</code>
                </li>
              ))}
            </ul>
          </RoughBox>

          <div className="method-grid">
            {methods.map((m, i) => (
              <button
                key={m.name}
                type="button"
                className={`method-chip-btn ${active === i ? 'is-active' : ''}`}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
              >
                <RoughBox
                  fill={active === i ? '#0c1628' : '#111827'}
                  stroke={active === i ? color : '#64748b'}
                  strokeWidth={active === i ? 2.4 : 1.8}
                  padding="0.85rem 1rem"
                  className="method-chip"
                  seed={100 + i}
                >
                  <code className="method-name">{m.name}</code>
                  <span className="method-tip">{m.tip}</span>
                </RoughBox>
              </button>
            ))}
          </div>
        </div>
        <PageNum n={page} />
      </div>
    </section>
  )
}

export function Slide01() {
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
              Python Fundamentals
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
        </RoughBox>
      </div>
    </section>
  )
}

export function SlideFirstProgram() {
  return (
    <StepSlide
      step="01"
      title="First Program"
      icon="python"
      page="02"
      points={[
        { icon: 'terminal', text: 'Python Install Check — python --version' },
        { icon: 'check', text: 'print() Function দিয়ে Output দেখাব' },
        { icon: 'file', text: 'Python Script / Notebook Run করা' },
        { icon: 'fire', text: 'Hello, World! — প্রথম Program' },
      ]}
    />
  )
}

export function SlideComments() {
  return (
    <StepSlide
      step="02"
      title="Comments"
      icon="file"
      page="03"
      color="#94a3b8"
      points={[
        { icon: 'check', text: 'Single Line Comment — # দিয়ে' },
        { icon: 'file', text: "Multi Line — ''' ''' অথবা \"\"\" \"\"\"" },
        { icon: 'target', text: 'কেন Comment লাগে — Code বোঝা ও Document করা' },
        { icon: 'fire', text: 'Best Practice: Clear, short, useful comments' },
      ]}
    />
  )
}

export function SlideVariables() {
  return (
    <StepSlide
      step="03"
      title="Variables"
      icon="settings"
      page="04"
      color="#60a5fa"
      points={[
        { icon: 'settings', text: 'Variable Declaration — name = "Noman"' },
        { icon: 'target', text: 'Naming Rules — letter/_, no space, no keyword' },
        { icon: 'nav', text: 'Dynamic Typing — Type নিজে থেকে বদলায়' },
        { icon: 'check', text: 'Multiple Assignment — a, b = 1, 2' },
        { icon: 'lock', text: 'Constants Convention — PI = 3.1416 (UPPER_CASE)' },
      ]}
    />
  )
}

export function SlideDataTypes() {
  const types: { name: string; example: string; tip: string; accent?: boolean }[] = [
    { name: 'int', example: '42', tip: 'Integer' },
    { name: 'float', example: '3.14', tip: 'Float' },
    { name: 'bool', example: 'True / False', tip: 'Boolean', accent: true },
    { name: 'str', example: '"AI"', tip: 'String' },
    { name: 'None', example: 'None', tip: 'NoneType' },
    { name: 'type()', example: 'type(x)', tip: 'Type Checking', accent: true },
  ]

  return (
    <section className="slide">
      <div className="slide-inner">
        <Eyebrow>04</Eyebrow>
        <Title>Data Types</Title>
        <div className="card-row" style={{ flexWrap: 'wrap' }}>
          {types.map((t, i) => (
            <RoughBox
              key={t.name}
              fill={t.accent ? '#0c1628' : '#111827'}
              stroke={t.accent ? '#5eead4' : '#94a3b8'}
              strokeWidth={2.2}
              padding="1.5rem 1.3rem"
              className={`format-card ${t.accent ? 'is-accent' : ''}`}
              seed={70 + i}
            >
              <p className="format-value" style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.1rem)' }}>
                {t.name}
              </p>
              <p className="format-label">
                <code>{t.example}</code>
              </p>
              <p className="format-sub">{t.tip}</p>
            </RoughBox>
          ))}
        </div>
        <PageNum n="05" />
      </div>
    </section>
  )
}

export function SlideInputOutput() {
  return (
    <StepSlide
      step="05"
      title="Input & Output"
      icon="user"
      page="06"
      color="#fbbf24"
      points={[
        { icon: 'check', text: 'Output — print() দিয়ে Screen এ দেখানো' },
        { icon: 'user', text: 'Input — input() দিয়ে User থেকে Data নেওয়া' },
        { icon: 'file', text: 'input() সবসময় String return করে' },
        { icon: 'settings', text: 'Prompt: input("Name: ") · print(f"Hi {name}")' },
      ]}
    />
  )
}

export function SlideTypeCasting() {
  return (
    <StepSlide
      step="06"
      title="Type Casting"
      icon="nav"
      page="07"
      color="#fb923c"
      points={[
        { icon: 'nav', text: 'int() — String/Float থেকে Integer' },
        { icon: 'check', text: 'float() — Decimal Number এ convert' },
        { icon: 'file', text: 'str() — যেকোনো Value কে Text এ' },
        { icon: 'target', text: 'bool() — Truthy / Falsy Value' },
      ]}
    />
  )
}

export function SlideOperators() {
  const groups: { title: string; items: string; tip: string; accent?: boolean }[] = [
    { title: 'Arithmetic', items: '+ − * / // % **', tip: 'গণিতের কাজ', accent: true },
    { title: 'Comparison', items: '== != < > <= >=', tip: 'তুলনা' },
    { title: 'Logical', items: 'and · or · not', tip: 'শর্ত যোগ', accent: true },
    { title: 'Assignment', items: '= += -= *= /=', tip: 'Value সেট/আপডেট' },
    { title: 'Membership', items: 'in · not in', tip: 'আছে কিনা' },
    { title: 'Identity', items: 'is · is not', tip: 'একই object?' },
  ]

  return (
    <section className="slide">
      <div className="slide-inner">
        <Eyebrow>07</Eyebrow>
        <Title>Operators</Title>
        <div className="card-row" style={{ flexWrap: 'wrap' }}>
          {groups.map((g, i) => (
            <RoughBox
              key={g.title}
              fill={g.accent ? '#0c1628' : '#111827'}
              stroke={g.accent ? '#5eead4' : '#94a3b8'}
              strokeWidth={2.2}
              padding="1.5rem 1.3rem"
              className={`format-card ${g.accent ? 'is-accent' : ''}`}
              seed={80 + i}
            >
              <p className="format-value" style={{ fontSize: 'clamp(1.3rem, 2.4vw, 1.75rem)' }}>
                {g.title}
              </p>
              <p className="format-label">
                <code>{g.items}</code>
              </p>
              <p className="format-sub">{g.tip}</p>
            </RoughBox>
          ))}
        </div>
        <PageNum n="08" />
      </div>
    </section>
  )
}

export function SlideStrings() {
  return (
    <MethodSlide
      step="08"
      title="Strings"
      icon="file"
      page="09"
      color="#fbbf24"
      create={[
        's = "Hello AI"',
        's[0] / s[-1]   # indexing',
        's[0:5]         # slicing',
        'f"Hi {name}"   # f-string',
      ]}
      methods={[
        { name: 'upper()', tip: 'বড় হাতের অক্ষর' },
        { name: 'lower()', tip: 'ছোট হাতের অক্ষর' },
        { name: 'strip()', tip: 'space কেটে ফেলা' },
        { name: 'replace(a, b)', tip: 'replace করে' },
        { name: 'split()', tip: 'list এ ভাঙে' },
        { name: 'join()', tip: 'list join করে' },
        { name: 'find(x)', tip: 'position খুঁজে' },
        { name: 'count(x)', tip: 'কয়বার আছে' },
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
            <Eyebrow>09</Eyebrow>
            <Title>Conditional Statements</Title>
          </div>
        </div>
        <div className="two-col">
          <RoughBox fill="#111827" stroke="#5eead4" padding="1.8rem 1.8rem" seed={120}>
            <h2 className="box-heading teal box-heading-row">
              <Icon name="check" size={24} /> Structure
            </h2>
            <ul className="check-list is-light">
              <li>
                <Icon name="target" size={22} />
                <span>
                  <code>if</code> — condition true হলে
                </span>
              </li>
              <li>
                <Icon name="nav" size={22} />
                <span>
                  <code>elif</code> — আরও শর্ত
                </span>
              </li>
              <li>
                <Icon name="cross" size={22} />
                <span>
                  <code>else</code> — না মিললে
                </span>
              </li>
              <li>
                <Icon name="folder" size={22} />
                <span>Nested Conditions</span>
              </li>
            </ul>
          </RoughBox>
          <RoughBox fill="#0c1628" stroke="#94a3b8" padding="1.8rem 1.8rem" seed={121}>
            <h2 className="box-heading box-heading-row is-light">
              <Icon name="settings" size={24} /> Operators
            </h2>
            <ul className="check-list is-light">
              <li>
                <Icon name="fire" size={22} />
                <span>
                  Logical: <code>and</code> · <code>or</code> · <code>not</code>
                </span>
              </li>
              <li>
                <Icon name="check" size={22} />
                <span>
                  Comparison: <code>== != &lt; &gt; &lt;= &gt;=</code>
                </span>
              </li>
              <li>
                <Icon name="lock" size={22} />
                <span>Indentation = Block</span>
              </li>
            </ul>
          </RoughBox>
        </div>
        <PageNum n="10" />
      </div>
    </section>
  )
}

export function SlideLoops() {
  return (
    <StepSlide
      step="10"
      title="Loops"
      icon="nav"
      page="11"
      color="#a78bfa"
      points={[
        { icon: 'nav', text: 'for Loop — sequence এর উপর iterate' },
        { icon: 'fire', text: 'while Loop — condition true থাকা পর্যন্ত' },
        { icon: 'settings', text: 'range() — সংখ্যার সিরিজ তৈরি' },
        { icon: 'folder', text: 'Nested Loops — loop এর ভিতরে loop' },
        { icon: 'cross', text: 'break · continue · pass' },
      ]}
    />
  )
}

export function SlideList() {
  return (
    <MethodSlide
      step="11"
      title="Lists"
      icon="folder"
      page="12"
      color="#5eead4"
      create={['nums = [1, 2, 3]', 'nums[0]      # access', 'nums[1] = 99  # update', 'del nums[0]  # delete']}
      methods={[
        { name: 'append(x)', tip: 'শেষে add' },
        { name: 'extend(iter)', tip: 'অনেকগুলো add' },
        { name: 'insert(i, x)', tip: 'index এ insert' },
        { name: 'remove(x)', tip: 'value মুছে' },
        { name: 'pop(i)', tip: 'index থেকে বের' },
        { name: 'sort()', tip: 'ascending sort' },
        { name: 'reverse()', tip: 'উল্টো করা' },
        { name: 'clear()', tip: 'সব খালি' },
      ]}
    />
  )
}

export function SlideTuple() {
  return (
    <MethodSlide
      step="12"
      title="Tuples"
      icon="lock"
      page="13"
      color="#a78bfa"
      create={['point = (10, 20)', 'one = (5,)', 'a, b = point  # unpack', '# immutable — change হয় না']}
      methods={[
        { name: 'count(x)', tip: 'কয়বার আছে' },
        { name: 'index(x)', tip: 'position খুঁজে' },
        { name: 'Packing', tip: 't = 1, 2, 3' },
        { name: 'Unpacking', tip: 'a, b = t' },
        { name: 't[0]', tip: 'access item' },
        { name: 'len(t)', tip: 'length' },
      ]}
    />
  )
}

export function SlideSet() {
  return (
    <MethodSlide
      step="13"
      title="Sets"
      icon="target"
      page="14"
      color="#fb923c"
      create={['s = {1, 2, 3}', 's = set([1, 2, 2, 3])', 'empty = set()', '# unique values only']}
      methods={[
        { name: 'add(x)', tip: 'element add' },
        { name: 'update(iter)', tip: 'অনেকগুলো add' },
        { name: 'remove(x)', tip: 'মুছে · error হতে পারে' },
        { name: 'discard(x)', tip: 'মুছে · error নেই' },
        { name: 'pop()', tip: 'random remove' },
        { name: 'union()', tip: 'A ∪ B' },
        { name: 'intersection()', tip: 'A ∩ B' },
        { name: 'difference()', tip: 'A − B' },
      ]}
    />
  )
}

export function SlideDict() {
  return (
    <MethodSlide
      step="14"
      title="Dictionaries"
      icon="settings"
      page="15"
      color="#60a5fa"
      create={[
        'd = {"name": "Noman", "age": 22}',
        'd["name"]      # access',
        'd["age"] = 23  # update',
        'del d["age"]   # delete',
      ]}
      methods={[
        { name: 'get(k)', tip: 'safe access' },
        { name: 'keys()', tip: 'সব keys' },
        { name: 'values()', tip: 'সব values' },
        { name: 'items()', tip: 'key-value pairs' },
        { name: 'update()', tip: 'merge / update' },
        { name: 'pop(k)', tip: 'key মুছে value return' },
        { name: 'popitem()', tip: 'last pair বের' },
        { name: 'clear()', tip: 'সব খালি' },
      ]}
    />
  )
}

export function SlideFunctions() {
  return (
    <StepSlide
      step="15"
      title="Functions"
      icon="rocket"
      page="16"
      color="#2dd4bf"
      points={[
        { icon: 'fire', text: 'Why Functions? — Code reuse ও clean structure' },
        { icon: 'rocket', text: 'Defining — def greet(name): …' },
        { icon: 'check', text: 'Calling — greet("Noman")' },
        { icon: 'settings', text: 'Parameters · Arguments · Default · Keyword args' },
        { icon: 'target', text: 'return Statement · Local vs Global Scope' },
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
      sub: 'Conditionals দিয়ে marks → grade',
      accent: false,
    },
    {
      value: '02',
      icon: 'fire',
      label: 'Guess the Number',
      sub: 'Loops + random দিয়ে game',
      accent: true,
    },
    {
      value: '03',
      icon: 'folder',
      label: 'Student Marks',
      sub: 'List & Dictionary দিয়ে manage',
      accent: false,
    },
  ]

  return (
    <section className="slide">
      <div className="slide-inner">
        <Eyebrow>MINI PRACTICE</Eyebrow>
        <Title>Practice Problems</Title>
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
        <PageNum n="17" />
      </div>
    </section>
  )
}

export function SlideNext() {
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
          padding="3.2rem 3.6rem"
          className="hero-card"
          seed={180}
        >
          <Eyebrow dark>WHAT&apos;S NEXT</Eyebrow>
          <p className="format-value" style={{ fontSize: 'clamp(3rem, 8vw, 5.5rem)', margin: '0.4rem 0 0.2rem' }}>
            03
          </p>
          <Title dark>
            <span className="title-accent">Python OOP</span>
          </Title>
          <p className="body-text" style={{ marginTop: '1rem', color: '#94a3b8', fontSize: 'clamp(1.1rem, 2vw, 1.35rem)' }}>
            Class · Object · Inheritance · Polymorphism
          </p>
          <div className="hero-sub" style={{ marginTop: '1.4rem' }}>
            <RoughBox fill="#134e4a" stroke="#5eead4" padding="0.5rem 1.2rem" className="inline-chip" seed={181}>
              <span className="teal chip-with-icon">
                <Icon name="python" size={22} />
                পরের Video তে দেখা হবে
              </span>
            </RoughBox>
          </div>
        </RoughBox>
        <PageNum n="18" />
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
  SlideFirstProgram,
  SlideComments,
  SlideVariables,
  SlideDataTypes,
  SlideInputOutput,
  SlideTypeCasting,
  SlideOperators,
  SlideStrings,
  SlideConditionals,
  SlideLoops,
  SlideList,
  SlideTuple,
  SlideSet,
  SlideDict,
  SlideFunctions,
  SlidePractice,
  SlideNext,
  SlideThanks,
]
