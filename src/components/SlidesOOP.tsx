import type { ReactNode } from 'react'
import { RoughBox } from './RoughBox'
import { Icon } from './icons'

function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <p className={`slide-eyebrow ${dark ? 'is-dark' : ''}`}>{children}</p>
}

function Title({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <h1 className={`slide-title ${dark ? 'is-dark' : ''}`}>{children}</h1>
}

function PageNum({ n }: { n: string }) {
  return <span className="page-num">{n}</span>
}

function SubscribeCTA({
  prominent = false,
  delay = '0.45s',
}: {
  prominent?: boolean
  delay?: string
}) {
  return (
    <div
      className={`subscribe-cta ${prominent ? 'subscribe-cta--prominent' : ''}`}
      style={{ ['--sub-in' as string]: delay }}
    >
      <div className="subscribe-btn" role="img" aria-label="Subscribe on YouTube">
        <Icon name="subscribe" size={prominent ? 24 : 20} />
        <span>Subscribe</span>
      </div>
    </div>
  )
}

function WordLine({
  words,
  delay = 0,
  step = 0.16,
}: {
  words: { text: string; className?: string }[]
  delay?: number
  step?: number
}) {
  return (
    <span className="word-line">
      {words.map((word, i) => (
        <span
          key={`${word.text}-${i}`}
          className={`word-line__word ${word.className ?? ''}`}
          style={{ animationDelay: `${delay + i * step}s` }}
        >
          {word.text}
        </span>
      ))}
    </span>
  )
}

function BrandHighlight({ delay = 0.4 }: { delay?: number }) {
  const words = ['All', 'About', 'Semicolons']
  const markDelay = delay + words.length * 0.18 + 0.08

  return (
    <span className="brand-highlight" style={{ ['--hl-delay' as string]: `${markDelay}s` }}>
      {words.map((word, i) => (
        <span key={word} className="brand-word" style={{ animationDelay: `${delay + i * 0.18}s` }}>
          {word}
        </span>
      ))}
    </span>
  )
}

function HeadingSlide({
  step,
  title,
  page,
}: {
  step: string
  title: string
  page: string
}) {
  const seed = 500 + Number.parseInt(step, 10)

  return (
    <section className="slide">
      <div className="slide-inner slide-inner--topic">
        <RoughBox
          fill="#111827"
          stroke="#5eead4"
          strokeWidth={2.6}
          padding="1.75rem 2.4rem"
          className="topic-header"
          seed={seed}
        >
          <p className="topic-step">{step}</p>
          <h1 className="topic-title">{title}</h1>
        </RoughBox>
        <PageNum n={page} />
      </div>
    </section>
  )
}

export function SlideOOP01() {
  return (
    <section className="slide slide--hero-plain">
      <div className="slide-inner slide-inner--hero-center">
        <RoughBox
          fill="#0c1628"
          stroke="#5eead4"
          strokeWidth={3}
          padding="3.8rem 4.2rem"
          className="hero-card hero-card--oop"
          seed={301}
        >
          <div className="hero-top anim-item" style={{ ['--d' as string]: '0.05s' }}>
            <RoughBox
              fill="#134e4a"
              stroke="#5eead4"
              padding="0.45rem 1rem"
              className="hero-badge"
              seed={302}
            >
              <span className="hero-badge-text">AI PLAYLIST · VIDEO 03</span>
            </RoughBox>
          </div>

          <div className="hero-icon-ring anim-item" style={{ ['--d' as string]: '0.1s' }}>
            <RoughBox fill="#134e4a" stroke="#5eead4" padding="1rem" className="hero-icon-badge" seed={304}>
              <Icon name="python" size={60} />
            </RoughBox>
          </div>

          <Title dark>
            <WordLine
              delay={0.22}
              words={[
                { text: 'Complete' },
                { text: 'OOP', className: 'title-accent title-oop' },
                { text: 'in' },
              ]}
            />
            <br />
            <WordLine delay={0.7} words={[{ text: 'Python' }]} />
          </Title>

          <div className="hero-sub">
            <RoughBox
              fill="#134e4a"
              stroke="#5eead4"
              padding="0.55rem 1.2rem"
              className="inline-chip"
              seed={303}
            >
              <BrandHighlight delay={0.92} />
            </RoughBox>
          </div>

          <SubscribeCTA prominent delay="1.6s" />
        </RoughBox>
      </div>
    </section>
  )
}

export function SlideOOP02() {
  return (
    <section className="slide">
      <div className="slide-inner slide-inner--topic">
        <RoughBox
          fill="#111827"
          stroke="#5eead4"
          strokeWidth={2.4}
          padding="0.85rem 1.6rem"
          className="topic-header topic-header--compact"
          seed={501}
        >
          <p className="topic-step">01</p>
          <h1 className="topic-title">What is Object Oriented Programming</h1>
        </RoughBox>

        <div className="oop-viz-split">
          <div className="oop-viz oop-viz--split">
            <RoughBox
              fill="#111827"
              stroke="#fbbf24"
              strokeWidth={2.4}
              padding="1.15rem 1.2rem"
              className="oop-viz-class"
              seed={510}
            >
              <p className="oop-viz-kicker oop-viz-kicker--obj">FUNCTIONS</p>
              <h2 className="oop-panel-title oop-panel-title--proc">add()</h2>
              <p className="oop-viz-sub">Reuse</p>
            </RoughBox>

            <div className="oop-viz-body">
              <span className="oop-viz-stem oop-viz-stem--proc" aria-hidden />
              <span className="oop-viz-rail oop-viz-rail--2 oop-viz-bar--proc" aria-hidden />

              <div className="oop-viz-row">
                <div className="oop-viz-branch">
                  <span className="oop-viz-drop oop-viz-stem--proc" aria-hidden />
                  <RoughBox fill="#111827" stroke="#94a3b8" strokeWidth={2} padding="1rem 0.8rem" className="oop-viz-obj" seed={512}>
                    <p className="oop-viz-kicker oop-viz-kicker--obj">CALL</p>
                    <strong>add(10, 20)</strong>
                  </RoughBox>
                </div>
                <div className="oop-viz-branch">
                  <span className="oop-viz-drop oop-viz-stem--proc" aria-hidden />
                  <RoughBox fill="#111827" stroke="#94a3b8" strokeWidth={2} padding="1rem 0.8rem" className="oop-viz-obj" seed={513}>
                    <p className="oop-viz-kicker oop-viz-kicker--obj">CALL</p>
                    <strong>add(5, 7)</strong>
                  </RoughBox>
                </div>
              </div>
            </div>
          </div>

          <div className="oop-vs" aria-hidden>
            <svg viewBox="0 0 48 48" className="oop-vs-arrow" fill="none">
              <path
                d="M6 24h32M26 10l16 14-16 14"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="oop-viz oop-viz--split">
            <RoughBox
              fill="#0c1628"
              stroke="#5eead4"
              strokeWidth={2.4}
              padding="1.15rem 1.2rem"
              className="oop-viz-class"
              seed={511}
            >
              <p className="oop-viz-kicker">CLASS</p>
              <h2 className="oop-panel-title oop-panel-title--class">Student</h2>
              <p className="oop-viz-sub">Blueprint</p>
            </RoughBox>

            <div className="oop-viz-body">
              <span className="oop-viz-stem" aria-hidden />
              <span className="oop-viz-rail oop-viz-rail--3" aria-hidden />

              <div className="oop-viz-row">
                {['Nobita', 'Sizuka', 'Gian'].map((name, i) => (
                  <div className="oop-viz-branch" key={name}>
                    <span className="oop-viz-drop" aria-hidden />
                    <RoughBox
                      fill="#111827"
                      stroke="#94a3b8"
                      strokeWidth={2}
                      padding="1rem 0.7rem"
                      className="oop-viz-obj"
                      seed={514 + i}
                    >
                      <p className="oop-viz-kicker oop-viz-kicker--obj">OBJECT</p>
                      <strong>{name}</strong>
                    </RoughBox>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <p className="oop-note">
          <span>Class = Blueprint</span>
          <span className="oop-note-dot">·</span>
          <span>Object = Instance</span>
        </p>

        <PageNum n="02" />
      </div>
    </section>
  )
}

export function SlideOOP03() {
  return (
    <section className="slide">
      <div className="slide-inner slide-inner--topic">
        <RoughBox
          fill="#111827"
          stroke="#5eead4"
          strokeWidth={2.4}
          padding="0.85rem 1.6rem"
          className="topic-header topic-header--compact"
          seed={502}
        >
          <p className="topic-step">02</p>
          <h1 className="topic-title">Classes & Objects</h1>
        </RoughBox>

        <div className="oop-viz">
          <RoughBox
            fill="#0c1628"
            stroke="#5eead4"
            strokeWidth={2.6}
            padding="1.6rem 2rem"
            className="oop-viz-class"
            seed={520}
          >
            <p className="oop-viz-kicker">CLASS</p>
            <h2 className="oop-panel-title oop-panel-title--class">Student</h2>
            <p className="oop-viz-sub">Blueprint · Created once</p>
          </RoughBox>

          <div className="oop-viz-body">
            <span className="oop-viz-stem" aria-hidden />
            <span className="oop-viz-rail oop-viz-rail--3" aria-hidden />

            <div className="oop-viz-row">
              {[
                { name: 'Nobita', tag: 's1' },
                { name: 'Sizuka', tag: 's2' },
                { name: 'Gian', tag: 's3' },
              ].map((obj, i) => (
                <div className="oop-viz-branch" key={obj.name}>
                  <span className="oop-viz-drop" aria-hidden />
                  <RoughBox
                    fill="#111827"
                    stroke="#94a3b8"
                    strokeWidth={2.1}
                    padding="1.45rem 1.2rem"
                    className="oop-viz-obj"
                    seed={530 + i}
                  >
                    <p className="oop-viz-kicker oop-viz-kicker--obj">OBJECT</p>
                    <strong>{obj.name}</strong>
                    <span>{obj.tag} = Student()</span>
                  </RoughBox>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="oop-note">
          <span>Class = Blueprint</span>
          <span className="oop-note-dot">·</span>
          <span>Object = Instance</span>
        </p>

        <PageNum n="03" />
      </div>
    </section>
  )
}

export function SlideOOP04() {
  return (
    <section className="slide">
      <div className="slide-inner slide-inner--topic">
        <RoughBox
          fill="#111827"
          stroke="#5eead4"
          strokeWidth={2.4}
          padding="0.85rem 1.6rem"
          className="topic-header topic-header--compact"
          seed={503}
        >
          <p className="topic-step">03</p>
          <h1 className="topic-title">Attributes & Methods</h1>
        </RoughBox>

        <div className="oop-sheet-wrap">
          <RoughBox
            fill="#0c1628"
            stroke="#5eead4"
            strokeWidth={2.6}
            padding="1.6rem 2rem"
            className="oop-sheet"
            seed={540}
          >
            <div className="oop-sheet-head">
              <p className="oop-viz-kicker">OBJECT</p>
              <h2 className="oop-panel-title oop-panel-title--class">Nobita</h2>
              <p className="oop-viz-sub">Student</p>
            </div>

            <div className="oop-sheet-block">
              <p className="oop-sheet-label oop-panel-title--proc">Has</p>
              <div className="oop-sheet-fields">
                <div>
                  <span>Name</span>
                  <strong>Nobita</strong>
                </div>
                <div>
                  <span>Id</span>
                  <strong>101</strong>
                </div>
                <div>
                  <span>Course</span>
                  <strong>CSE</strong>
                </div>
                <div>
                  <span>Marks</span>
                  <strong>85</strong>
                </div>
              </div>
            </div>

            <div className="oop-sheet-block">
              <p className="oop-sheet-label oop-panel-title--class">Can do</p>
              <div className="oop-sheet-actions">
                <span>
                  <code>study()</code>
                </span>
                <span>
                  <code>greet()</code>
                </span>
                <span>
                  <code>get_marks()</code>
                </span>
              </div>
            </div>
          </RoughBox>
        </div>

        <p className="oop-note">
          <span>Attribute = Data</span>
          <span className="oop-note-dot">·</span>
          <span>Method = Behavior</span>
        </p>

        <PageNum n="04" />
      </div>
    </section>
  )
}

export function SlideOOP05() {
  const rows = [
    { arg: 'Nobita', key: 'name' },
    { arg: '101', key: 'id' },
    { arg: 'CSE', key: 'course' },
  ]

  return (
    <section className="slide">
      <div className="slide-inner slide-inner--topic">
        <RoughBox
          fill="#111827"
          stroke="#5eead4"
          strokeWidth={2.4}
          padding="0.85rem 1.6rem"
          className="topic-header topic-header--compact"
          seed={504}
        >
          <p className="topic-step">04</p>
          <h1 className="topic-title">Constructor init() Method</h1>
        </RoughBox>

        <div className="oop-init">
          <RoughBox
            fill="#111827"
            stroke="#fbbf24"
            strokeWidth={2.3}
            padding="0.95rem 1.3rem"
            className="oop-init-call"
            seed={550}
          >
            <p className="oop-viz-kicker oop-viz-kicker--obj">CREATE</p>
            <p className="oop-init-code">
              Student(<span>"Nobita"</span>, <span>101</span>, <span>"CSE"</span>)
            </p>
          </RoughBox>

          <svg className="oop-flow-arrow" viewBox="0 0 48 48" fill="none" aria-hidden>
            <path
              d="M24 6v32M10 26l14 16 14-16"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div className="oop-init-cols">
            <div className="oop-init-row oop-init-row--head">
              <span>Arguments</span>
              <span />
              <span>__init__</span>
              <span />
              <span>Object</span>
            </div>

            {rows.map((row) => (
              <div className="oop-init-row" key={row.key}>
                <span className="oop-init-chip">{row.arg}</span>
                <svg className="oop-init-mini-arrow" viewBox="0 0 48 48" fill="none" aria-hidden>
                  <path
                    d="M6 24h32M26 10l16 14-16 14"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="oop-init-chip oop-init-chip--teal">
                  <code>
                    self.{row.key} = {row.key}
                  </code>
                </span>
                <svg className="oop-init-mini-arrow" viewBox="0 0 48 48" fill="none" aria-hidden>
                  <path
                    d="M6 24h32M26 10l16 14-16 14"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="oop-init-chip">
                  {row.key} = {row.arg}
                </span>
              </div>
            ))}
          </div>

          <p className="oop-viz-sub oop-init-self">Self = This object</p>
        </div>

        <p className="oop-note">
          <span>__init__ runs when object is created</span>
        </p>

        <PageNum n="05" />
      </div>
    </section>
  )
}

export function SlideOOP06() {
  return (
    <section className="slide">
      <div className="slide-inner slide-inner--topic">
        <RoughBox
          fill="#111827"
          stroke="#5eead4"
          strokeWidth={2.4}
          padding="0.85rem 1.6rem"
          className="topic-header topic-header--compact"
          seed={505}
        >
          <p className="topic-step">05</p>
          <h1 className="topic-title">Types of Constructors</h1>
        </RoughBox>

        <div className="oop-viz-split oop-viz-split--cards">
          <RoughBox
            fill="#111827"
            stroke="#fbbf24"
            strokeWidth={2.3}
            padding="1.15rem 1.25rem"
            className="oop-ctor"
            seed={560}
          >
            <p className="oop-viz-kicker oop-viz-kicker--obj">DEFAULT</p>
            <h2 className="oop-panel-title oop-panel-title--proc">No extra data</h2>
            <p className="oop-init-code">Student()</p>
            <ul className="oop-simple-list">
              <li>
                <code>__init__(self)</code>
              </li>
              <li>Name = Unknown</li>
              <li>Id = 0</li>
            </ul>
          </RoughBox>

          <div className="oop-vs" aria-hidden>
            <svg viewBox="0 0 48 48" className="oop-vs-arrow" fill="none">
              <path
                d="M6 24h32M26 10l16 14-16 14"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <RoughBox
            fill="#0c1628"
            stroke="#5eead4"
            strokeWidth={2.4}
            padding="1.15rem 1.25rem"
            className="oop-ctor"
            seed={561}
          >
            <p className="oop-viz-kicker">PARAMETERIZED</p>
            <h2 className="oop-panel-title oop-panel-title--class">With data</h2>
            <p className="oop-init-code">
              Student(<span>"Nobita"</span>, <span>101</span>)
            </p>
            <ul className="oop-simple-list">
              <li>
                <code>__init__(self, name, id)</code>
              </li>
              <li>Name = Nobita</li>
              <li>Id = 101</li>
            </ul>
          </RoughBox>
        </div>

        <p className="oop-note">
          <span>Default = No args</span>
          <span className="oop-note-dot">·</span>
          <span>Parameterized = With args</span>
        </p>

        <PageNum n="06" />
      </div>
    </section>
  )
}

export function SlideOOP07() {
  return (
    <section className="slide">
      <div className="slide-inner slide-inner--topic">
        <RoughBox
          fill="#111827"
          stroke="#5eead4"
          strokeWidth={2.4}
          padding="0.85rem 1.6rem"
          className="topic-header topic-header--compact"
          seed={506}
        >
          <p className="topic-step">06</p>
          <h1 className="topic-title">Attributes — Class & Instance</h1>
        </RoughBox>

        <div className="oop-viz">
          <RoughBox
            fill="#0c1628"
            stroke="#5eead4"
            strokeWidth={2.6}
            padding="1.35rem 1.8rem"
            className="oop-viz-class"
            seed={570}
          >
            <p className="oop-viz-kicker">CLASS ATTRIBUTE</p>
            <h2 className="oop-panel-title oop-panel-title--class">University = DIU</h2>
            <p className="oop-viz-sub">Student · Shared by all</p>
          </RoughBox>

          <div className="oop-viz-body">
            <span className="oop-viz-stem" aria-hidden />
            <span className="oop-viz-rail oop-viz-rail--3" aria-hidden />

            <div className="oop-viz-row">
              {[
                { name: 'Nobita', id: '101' },
                { name: 'Sizuka', id: '102' },
                { name: 'Gian', id: '103' },
              ].map((obj, i) => (
                <div className="oop-viz-branch" key={obj.name}>
                  <span className="oop-viz-drop" aria-hidden />
                  <RoughBox
                    fill="#111827"
                    stroke="#94a3b8"
                    strokeWidth={2.1}
                    padding="1.2rem 1rem"
                    className="oop-viz-obj"
                    seed={571 + i}
                  >
                    <p className="oop-viz-kicker oop-viz-kicker--obj">INSTANCE</p>
                    <strong>{obj.name}</strong>
                    <span>Name = {obj.name}</span>
                    <span>Id = {obj.id}</span>
                  </RoughBox>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="oop-note">
          <span>Class = Shared</span>
          <span className="oop-note-dot">·</span>
          <span>Instance = Unique</span>
        </p>

        <PageNum n="07" />
      </div>
    </section>
  )
}

export function SlideOOP08() {
  return (
    <section className="slide">
      <div className="slide-inner slide-inner--topic">
        <RoughBox
          fill="#111827"
          stroke="#5eead4"
          strokeWidth={2.4}
          padding="0.85rem 1.6rem"
          className="topic-header topic-header--compact"
          seed={507}
        >
          <p className="topic-step">07</p>
          <h1 className="topic-title">Instance Methods</h1>
        </RoughBox>

        <div className="oop-viz">
          <RoughBox
            fill="#0c1628"
            stroke="#5eead4"
            strokeWidth={2.6}
            padding="1.35rem 1.8rem"
            className="oop-viz-class"
            seed={580}
          >
            <p className="oop-viz-kicker">INSTANCE METHOD</p>
            <h2 className="oop-panel-title oop-panel-title--class">study(self)</h2>
            <p className="oop-viz-sub">Uses This object</p>
          </RoughBox>

          <div className="oop-viz-body">
            <span className="oop-viz-stem" aria-hidden />
            <span className="oop-viz-rail oop-viz-rail--3" aria-hidden />

            <div className="oop-viz-row">
              {[
                { name: 'Nobita', call: 'nobita.study()' },
                { name: 'Sizuka', call: 'sizuka.study()' },
                { name: 'Gian', call: 'gian.study()' },
              ].map((obj, i) => (
                <div className="oop-viz-branch" key={obj.name}>
                  <span className="oop-viz-drop" aria-hidden />
                  <RoughBox
                    fill="#111827"
                    stroke="#94a3b8"
                    strokeWidth={2.1}
                    padding="1.2rem 1rem"
                    className="oop-viz-obj"
                    seed={581 + i}
                  >
                    <p className="oop-viz-kicker oop-viz-kicker--obj">OBJECT</p>
                    <strong>{obj.name}</strong>
                    <span>{obj.call}</span>
                  </RoughBox>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="oop-note">
          <span>Same method</span>
          <span className="oop-note-dot">·</span>
          <span>Different object</span>
        </p>

        <PageNum n="08" />
      </div>
    </section>
  )
}

export function SlideOOP09() {
  return (
    <section className="slide">
      <div className="slide-inner slide-inner--topic">
        <RoughBox
          fill="#111827"
          stroke="#5eead4"
          strokeWidth={2.4}
          padding="0.85rem 1.6rem"
          className="topic-header topic-header--compact"
          seed={508}
        >
          <p className="topic-step">08</p>
          <h1 className="topic-title">Class Methods</h1>
        </RoughBox>

        <div className="oop-flow">
          <RoughBox
            fill="#111827"
            stroke="#fbbf24"
            strokeWidth={2.3}
            padding="1.1rem 1.4rem"
            className="oop-flow-card"
            seed={590}
          >
            <p className="oop-viz-kicker oop-viz-kicker--obj">CALL ON CLASS</p>
            <p className="oop-init-code">
              Student.set_university(<span>"DIU"</span>)
            </p>
            <p className="oop-viz-sub">@classmethod</p>
          </RoughBox>

          <svg className="oop-flow-arrow" viewBox="0 0 48 48" fill="none" aria-hidden>
            <path
              d="M24 6v32M10 26l14 16 14-16"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <RoughBox
            fill="#0c1628"
            stroke="#5eead4"
            strokeWidth={2.6}
            padding="1.15rem 1.5rem"
            className="oop-flow-card"
            seed={591}
          >
            <p className="oop-viz-kicker">SHARED DATA</p>
            <h2 className="oop-panel-title oop-panel-title--class">University = DIU</h2>
            <p className="oop-viz-sub">One value for all objects</p>
          </RoughBox>

          <svg className="oop-flow-arrow" viewBox="0 0 48 48" fill="none" aria-hidden>
            <path
              d="M24 6v32M10 26l14 16 14-16"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div className="oop-viz-row oop-cm-row">
            {['Nobita', 'Sizuka', 'Gian'].map((name, i) => (
              <RoughBox
                key={name}
                fill="#111827"
                stroke="#94a3b8"
                strokeWidth={2.1}
                padding="1.05rem 0.9rem"
                className="oop-viz-obj"
                seed={592 + i}
              >
                <p className="oop-viz-kicker oop-viz-kicker--obj">SEES</p>
                <strong>{name}</strong>
                <span>University = DIU</span>
              </RoughBox>
            ))}
          </div>
        </div>

        <p className="oop-note">
          <span>Call on Class</span>
          <span className="oop-note-dot">·</span>
          <span>All objects update</span>
        </p>

        <PageNum n="09" />
      </div>
    </section>
  )
}

export function SlideOOP10() {
  return (
    <section className="slide">
      <div className="slide-inner slide-inner--topic">
        <RoughBox
          fill="#111827"
          stroke="#5eead4"
          strokeWidth={2.4}
          padding="0.85rem 1.6rem"
          className="topic-header topic-header--compact"
          seed={509}
        >
          <p className="topic-step">09</p>
          <h1 className="topic-title">Static Methods</h1>
        </RoughBox>

        <div className="oop-flow">
          <RoughBox
            fill="#111827"
            stroke="#fbbf24"
            strokeWidth={2.3}
            padding="1.1rem 1.4rem"
            className="oop-flow-card"
            seed={600}
          >
            <p className="oop-viz-kicker oop-viz-kicker--obj">CALL ON CLASS</p>
            <p className="oop-init-code">
              Student.is_pass(<span>85</span>)
            </p>
            <p className="oop-viz-sub">@staticmethod</p>
          </RoughBox>

          <svg className="oop-flow-arrow" viewBox="0 0 48 48" fill="none" aria-hidden>
            <path
              d="M24 6v32M10 26l14 16 14-16"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <RoughBox
            fill="#0c1628"
            stroke="#5eead4"
            strokeWidth={2.6}
            padding="1.15rem 1.5rem"
            className="oop-flow-card"
            seed={601}
          >
            <p className="oop-viz-kicker">HELPER</p>
            <h2 className="oop-panel-title oop-panel-title--class">Marks &gt;= 40</h2>
            <p className="oop-viz-sub">No object needed</p>
          </RoughBox>

          <svg className="oop-flow-arrow" viewBox="0 0 48 48" fill="none" aria-hidden>
            <path
              d="M24 6v32M10 26l14 16 14-16"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div className="oop-viz-row oop-cm-row">
            {[
              { marks: '85', result: 'Pass' },
              { marks: '30', result: 'Fail' },
            ].map((item, i) => (
              <RoughBox
                key={item.marks}
                fill="#111827"
                stroke="#94a3b8"
                strokeWidth={2.1}
                padding="1.05rem 0.9rem"
                className="oop-viz-obj"
                seed={602 + i}
              >
                <p className="oop-viz-kicker oop-viz-kicker--obj">RESULT</p>
                <strong>{item.result}</strong>
                <span>Marks = {item.marks}</span>
              </RoughBox>
            ))}
          </div>
        </div>

        <p className="oop-note">
          <span>No self</span>
          <span className="oop-note-dot">·</span>
          <span>No cls</span>
        </p>

        <PageNum n="10" />
      </div>
    </section>
  )
}

export function SlideOOP11() {
  return (
    <section className="slide">
      <div className="slide-inner slide-inner--topic">
        <RoughBox
          fill="#111827"
          stroke="#5eead4"
          strokeWidth={2.4}
          padding="0.85rem 1.6rem"
          className="topic-header topic-header--compact"
          seed={510}
        >
          <p className="topic-step">10</p>
          <h1 className="topic-title">Practice Problems</h1>
        </RoughBox>

        <ol className="oop-q-list">
          <li>
            <span>01</span>
            Create a BankAccount class with a constructor. Make an object and call deposit().
          </li>
          <li>
            <span>02</span>
            Add a class method set_bank() and set Bank = Dutch Bangla for all accounts.
          </li>
          <li>
            <span>03</span>
            Write a static method is_valid() that returns True if Amount &gt; 0.
          </li>
        </ol>

        <PageNum n="11" />
      </div>
    </section>
  )
}

export function SlideOOP12() {
  return (
    <section className="slide">
      <div className="slide-inner slide-inner--topic">
        <RoughBox
          fill="#111827"
          stroke="#5eead4"
          strokeWidth={2.4}
          padding="0.85rem 1.6rem"
          className="topic-header topic-header--compact"
          seed={511}
        >
          <p className="topic-step">11</p>
          <h1 className="topic-title">Encapsulation in OOP</h1>
        </RoughBox>

        <div className="oop-viz-split oop-viz-split--cards">
          <RoughBox
            fill="#111827"
            stroke="#fbbf24"
            strokeWidth={2.3}
            padding="1.15rem 1.25rem"
            className="oop-ctor"
            seed={620}
          >
            <p className="oop-viz-kicker oop-viz-kicker--obj">OPEN</p>
            <h2 className="oop-panel-title oop-panel-title--proc">Direct access</h2>
            <p className="oop-init-code">
              account.balance = <span>99999</span>
            </p>
            <ul className="oop-simple-list">
              <li>Balance = 5000</li>
              <li>No protection</li>
            </ul>
          </RoughBox>

          <div className="oop-vs" aria-hidden>
            <svg viewBox="0 0 48 48" className="oop-vs-arrow" fill="none">
              <path
                d="M6 24h32M26 10l16 14-16 14"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <RoughBox
            fill="#0c1628"
            stroke="#5eead4"
            strokeWidth={2.4}
            padding="1.15rem 1.25rem"
            className="oop-ctor"
            seed={621}
          >
            <p className="oop-viz-kicker">HIDDEN</p>
            <h2 className="oop-panel-title oop-panel-title--class">Through methods</h2>
            <p className="oop-init-code">
              <span>__balance</span>
            </p>
            <ul className="oop-simple-list">
              <li>
                <code>deposit()</code>
              </li>
              <li>
                <code>get_balance()</code>
              </li>
            </ul>
          </RoughBox>
        </div>

        <p className="oop-note">
          <span>Hide data</span>
          <span className="oop-note-dot">·</span>
          <span>Use methods</span>
        </p>

        <PageNum n="12" />
      </div>
    </section>
  )
}

export function SlideOOP13() {
  return (
    <section className="slide">
      <div className="slide-inner slide-inner--topic">
        <RoughBox
          fill="#111827"
          stroke="#5eead4"
          strokeWidth={2.4}
          padding="0.85rem 1.6rem"
          className="topic-header topic-header--compact"
          seed={512}
        >
          <p className="topic-step">12</p>
          <h1 className="topic-title">Inheritance in OOP</h1>
        </RoughBox>

        <div className="oop-viz">
          <RoughBox
            fill="#0c1628"
            stroke="#5eead4"
            strokeWidth={2.6}
            padding="1.35rem 1.8rem"
            className="oop-viz-class"
            seed={630}
          >
            <p className="oop-viz-kicker">PARENT</p>
            <h2 className="oop-panel-title oop-panel-title--class">Vehicle</h2>
            <p className="oop-viz-sub">Brand · start()</p>
          </RoughBox>

          <div className="oop-viz-body">
            <span className="oop-viz-stem" aria-hidden />
            <span className="oop-viz-rail oop-viz-rail--2" aria-hidden />

            <div className="oop-viz-row">
              {[
                { kind: 'CHILD', name: 'Car', extra: 'start() + drive()' },
                { kind: 'CHILD', name: 'Bike', extra: 'start() + ride()' },
              ].map((obj, i) => (
                <div className="oop-viz-branch" key={obj.name}>
                  <span className="oop-viz-drop" aria-hidden />
                  <RoughBox
                    fill="#111827"
                    stroke="#94a3b8"
                    strokeWidth={2.1}
                    padding="1.2rem 1rem"
                    className="oop-viz-obj"
                    seed={631 + i}
                  >
                    <p className="oop-viz-kicker oop-viz-kicker--obj">{obj.kind}</p>
                    <strong>{obj.name}</strong>
                    <span>{obj.extra}</span>
                  </RoughBox>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="oop-note">
          <span>Child gets Parent</span>
        </p>

        <PageNum n="13" />
      </div>
    </section>
  )
}

export function SlideOOP14() {
  return (
    <section className="slide">
      <div className="slide-inner slide-inner--topic">
        <RoughBox
          fill="#111827"
          stroke="#5eead4"
          strokeWidth={2.4}
          padding="0.85rem 1.6rem"
          className="topic-header topic-header--compact"
          seed={513}
        >
          <p className="topic-step">13</p>
          <h1 className="topic-title">Types of Inheritance</h1>
        </RoughBox>

        <div className="oop-types">
          <RoughBox
            fill="#111827"
            stroke="#94a3b8"
            strokeWidth={2.1}
            padding="0.95rem 1rem"
            className="oop-type-card"
            seed={640}
          >
            <p className="oop-viz-kicker oop-viz-kicker--obj">SINGLE</p>
            <div className="oop-mini oop-mini--col">
              <span className="oop-mini-node oop-mini-node--parent">Vehicle</span>
              <svg className="oop-mini-arrow" viewBox="0 0 48 48" fill="none" aria-hidden>
                <path
                  d="M24 6v32M10 26l14 16 14-16"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="oop-mini-node">Car</span>
            </div>
          </RoughBox>

          <RoughBox
            fill="#0c1628"
            stroke="#5eead4"
            strokeWidth={2.2}
            padding="0.95rem 1rem"
            className="oop-type-card"
            seed={641}
          >
            <p className="oop-viz-kicker">MULTIPLE</p>
            <div className="oop-mini oop-mini--fork-down">
              <div className="oop-mini-row">
                <span className="oop-mini-node oop-mini-node--parent">Father</span>
                <span className="oop-mini-node oop-mini-node--parent">Mother</span>
              </div>
              <svg className="oop-mini-arrow" viewBox="0 0 48 48" fill="none" aria-hidden>
                <path
                  d="M24 6v32M10 26l14 16 14-16"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="oop-mini-node">Child</span>
            </div>
          </RoughBox>

          <RoughBox
            fill="#0c1628"
            stroke="#5eead4"
            strokeWidth={2.2}
            padding="0.95rem 1rem"
            className="oop-type-card"
            seed={642}
          >
            <p className="oop-viz-kicker">MULTILEVEL</p>
            <div className="oop-mini oop-mini--row">
              <span className="oop-mini-node oop-mini-node--parent">Vehicle</span>
              <svg className="oop-mini-arrow oop-mini-arrow--side" viewBox="0 0 48 48" fill="none" aria-hidden>
                <path
                  d="M6 24h32M26 10l16 14-16 14"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="oop-mini-node">Car</span>
              <svg className="oop-mini-arrow oop-mini-arrow--side" viewBox="0 0 48 48" fill="none" aria-hidden>
                <path
                  d="M6 24h32M26 10l16 14-16 14"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="oop-mini-node">SportsCar</span>
            </div>
          </RoughBox>

          <RoughBox
            fill="#111827"
            stroke="#fbbf24"
            strokeWidth={2.2}
            padding="0.95rem 1rem"
            className="oop-type-card"
            seed={643}
          >
            <p className="oop-viz-kicker oop-viz-kicker--obj">HIERARCHICAL</p>
            <div className="oop-mini oop-mini--fork-up">
              <span className="oop-mini-node oop-mini-node--parent">Vehicle</span>
              <svg className="oop-mini-arrow" viewBox="0 0 48 48" fill="none" aria-hidden>
                <path
                  d="M24 6v32M10 26l14 16 14-16"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="oop-mini-row">
                <span className="oop-mini-node">Car</span>
                <span className="oop-mini-node">Bike</span>
              </div>
            </div>
          </RoughBox>
        </div>

        <p className="oop-note">
          <span>Different trees</span>
          <span className="oop-note-dot">·</span>
          <span>Same idea</span>
        </p>

        <PageNum n="14" />
      </div>
    </section>
  )
}

export function SlideOOP15() {
  return (
    <section className="slide">
      <div className="slide-inner slide-inner--topic">
        <RoughBox
          fill="#111827"
          stroke="#5eead4"
          strokeWidth={2.4}
          padding="0.85rem 1.6rem"
          className="topic-header topic-header--compact"
          seed={514}
        >
          <p className="topic-step">14</p>
          <h1 className="topic-title">Abstraction</h1>
        </RoughBox>

        <div className="oop-viz-split oop-viz-split--cards">
          <RoughBox
            fill="#111827"
            stroke="#fbbf24"
            strokeWidth={2.3}
            padding="1.15rem 1.25rem"
            className="oop-ctor"
            seed={650}
          >
            <p className="oop-viz-kicker oop-viz-kicker--obj">YOU CALL</p>
            <h2 className="oop-panel-title oop-panel-title--proc">Just start()</h2>
            <p className="oop-init-code">car.start()</p>
            <ul className="oop-simple-list">
              <li>Press the button</li>
              <li>Car moves</li>
            </ul>
          </RoughBox>

          <div className="oop-vs" aria-hidden>
            <svg viewBox="0 0 48 48" className="oop-vs-arrow" fill="none">
              <path
                d="M6 24h32M26 10l16 14-16 14"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <RoughBox
            fill="#0c1628"
            stroke="#5eead4"
            strokeWidth={2.4}
            padding="1.15rem 1.25rem"
            className="oop-ctor"
            seed={651}
          >
            <p className="oop-viz-kicker">HIDDEN</p>
            <h2 className="oop-panel-title oop-panel-title--class">The engine</h2>
            <p className="oop-init-code">
              <span>engine.run()</span>
            </p>
            <ul className="oop-simple-list">
              <li>Fuel</li>
              <li>Gears</li>
            </ul>
          </RoughBox>
        </div>

        <p className="oop-note">
          <span>Hide complexity</span>
          <span className="oop-note-dot">·</span>
          <span>Show essentials</span>
        </p>

        <PageNum n="15" />
      </div>
    </section>
  )
}

export function SlideOOP16() {
  return (
    <section className="slide">
      <div className="slide-inner slide-inner--topic">
        <RoughBox
          fill="#111827"
          stroke="#5eead4"
          strokeWidth={2.4}
          padding="0.85rem 1.6rem"
          className="topic-header topic-header--compact"
          seed={515}
        >
          <p className="topic-step">15</p>
          <h1 className="topic-title">Polymorphism (Function Overriding)</h1>
        </RoughBox>

        <div className="oop-viz">
          <RoughBox
            fill="#0c1628"
            stroke="#5eead4"
            strokeWidth={2.6}
            padding="1.35rem 1.8rem"
            className="oop-viz-class"
            seed={660}
          >
            <p className="oop-viz-kicker">SAME METHOD</p>
            <h2 className="oop-panel-title oop-panel-title--class">start()</h2>
            <p className="oop-viz-sub">Vehicle</p>
          </RoughBox>

          <div className="oop-viz-body">
            <span className="oop-viz-stem" aria-hidden />
            <span className="oop-viz-rail oop-viz-rail--2" aria-hidden />

            <div className="oop-viz-row">
              {[
                { name: 'Car', extra: 'Engine starts' },
                { name: 'Bike', extra: 'Kick starts' },
              ].map((obj, i) => (
                <div className="oop-viz-branch" key={obj.name}>
                  <span className="oop-viz-drop" aria-hidden />
                  <RoughBox
                    fill="#111827"
                    stroke="#94a3b8"
                    strokeWidth={2.1}
                    padding="1.2rem 1rem"
                    className="oop-viz-obj"
                    seed={661 + i}
                  >
                    <p className="oop-viz-kicker oop-viz-kicker--obj">OVERRIDE</p>
                    <strong>{obj.name}</strong>
                    <span>start() · {obj.extra}</span>
                  </RoughBox>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="oop-note">
          <span>Same name</span>
          <span className="oop-note-dot">·</span>
          <span>Different work</span>
        </p>

        <PageNum n="16" />
      </div>
    </section>
  )
}

export function SlideOOP17() {
  return (
    <section className="slide">
      <div className="slide-inner slide-inner--topic">
        <RoughBox
          fill="#111827"
          stroke="#5eead4"
          strokeWidth={2.4}
          padding="0.85rem 1.6rem"
          className="topic-header topic-header--compact"
          seed={516}
        >
          <p className="topic-step">16</p>
          <h1 className="topic-title">Polymorphism (Duck Typing)</h1>
        </RoughBox>

        <div className="oop-flow">
          <RoughBox
            fill="#0c1628"
            stroke="#5eead4"
            strokeWidth={2.6}
            padding="1.15rem 1.5rem"
            className="oop-flow-card"
            seed={670}
          >
            <p className="oop-viz-kicker">THE TEST</p>
            <h2 className="oop-panel-title oop-panel-title--class">Has fly()</h2>
            <p className="oop-viz-sub">No parent needed</p>
          </RoughBox>

          <svg className="oop-flow-arrow" viewBox="0 0 48 48" fill="none" aria-hidden>
            <path
              d="M24 6v32M10 26l14 16 14-16"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div className="oop-viz-row oop-cm-row">
            {[
              { name: 'Bird', extra: 'bird.fly()' },
              { name: 'Plane', extra: 'plane.fly()' },
              { name: 'Kite', extra: 'kite.fly()' },
            ].map((obj, i) => (
              <RoughBox
                key={obj.name}
                fill="#111827"
                stroke="#94a3b8"
                strokeWidth={2.1}
                padding="1.05rem 0.9rem"
                className="oop-viz-obj"
                seed={671 + i}
              >
                <p className="oop-viz-kicker oop-viz-kicker--obj">CAN FLY</p>
                <strong>{obj.name}</strong>
                <span>{obj.extra}</span>
              </RoughBox>
            ))}
          </div>
        </div>

        <p className="oop-note">
          <span>If it has fly()</span>
          <span className="oop-note-dot">·</span>
          <span>It can fly</span>
        </p>

        <PageNum n="17" />
      </div>
    </section>
  )
}

export function SlideOOPThanks() {
  return (
    <section className="slide slide--hero-plain">
      <div className="slide-inner slide-inner--thanks">
        <RoughBox
          fill="#0c1628"
          stroke="#5eead4"
          strokeWidth={3}
          padding="3.6rem 4rem"
          className="thanks-card"
          seed={400}
        >
          <Eyebrow dark>VIDEO 03 · DONE</Eyebrow>
          <h1 className="thanks-title">
            <WordLine
              delay={0.2}
              words={[{ text: 'Thank' }, { text: 'You' }]}
            />
          </h1>
          <RoughBox
            fill="#134e4a"
            stroke="#5eead4"
            padding="0.55rem 1.2rem"
            className="thanks-chip"
            seed={401}
          >
            <span className="thanks-chip-text">
              <BrandHighlight delay={0.55} />
            </span>
          </RoughBox>

          <SubscribeCTA prominent delay="1.25s" />
        </RoughBox>
      </div>
    </section>
  )
}

export const SLIDES_OOP = [
  SlideOOP01,
  SlideOOP02,
  SlideOOP03,
  SlideOOP04,
  SlideOOP05,
  SlideOOP06,
  SlideOOP07,
  SlideOOP08,
  SlideOOP09,
  SlideOOP10,
  SlideOOP11,
  SlideOOP12,
  SlideOOP13,
  SlideOOP14,
  SlideOOP15,
  SlideOOP16,
  SlideOOP17,
  SlideOOPThanks,
]
