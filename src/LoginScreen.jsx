import { useState } from 'react'

const BLUE = '#3D7BF0'
const LINK_BLUE = '#3D7BF0'

// Layout constants (CSS px, 402px-wide phone)
const HEADER_HEIGHT = 320
const BADGE_TOP = 70
const BADGE_W = 100
const BADGE_H = 116
const BADGE_CENTER_Y = BADGE_TOP + BADGE_H / 2 // 128

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: 20, height: 20, flexShrink: 0 }} aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  )
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: 20, height: 20, flexShrink: 0 }} aria-hidden="true">
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  )
}

// 52 × 70 map pin with a white "P" centred in its round head
function PinLogo() {
  return (
    <svg
      width="52"
      height="70"
      viewBox="0 0 52 70"
      style={{ width: '52px', height: '70px', flexShrink: 0, display: 'block' }}
      aria-hidden="true"
    >
      <path d="M26 70C26 70 0 44 0 26a26 26 0 0 1 52 0c0 18-26 44-26 44Z" fill={BLUE} />
      <text
        x="26"
        y="27"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="34"
        fontWeight="500"
        fill="#fff"
        fontFamily="Inter, sans-serif"
      >
        P
      </text>
    </svg>
  )
}

function Field({ id, label, type, value, onChange, icon, autoComplete }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <label htmlFor={id} style={{ fontSize: '16px', lineHeight: '20px', color: '#111' }}>
        {label}
      </label>
      <div
        className="focus-within:border-[#3D7BF0]"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          height: '52px',
          borderRadius: '26px',
          border: '1px solid #C9CFDA',
          paddingLeft: '18px',
          paddingRight: '16px',
          color: '#6B7280',
        }}
      >
        {icon}
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          required
          className="h-full min-w-0 flex-1 bg-transparent outline-none"
          style={{ fontSize: '16px', color: '#111' }}
        />
      </div>
    </div>
  )
}

const RINGS = [
  { size: 220, opacity: 0.18 },
  { size: 330, opacity: 0.14 },
  { size: 440, opacity: 0.1 },
]

const linkStyle = {
  alignSelf: 'center',
  fontSize: '14px',
  lineHeight: '18px',
  color: LINK_BLUE,
}

export default function LoginScreen() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    setMessage(`Најавата е испратена за ${email}`)
  }

  return (
    <main className="flex min-h-[874px] w-full max-w-[402px] flex-col bg-white font-[Inter,sans-serif]">
      {/* Header: 320px, gradient ends in white so it blends into the sheet */}
      <header
        className="relative flex shrink-0 flex-col items-center overflow-hidden"
        style={{
          height: `${HEADER_HEIGHT}px`,
          paddingTop: `${BADGE_TOP}px`,
          background:
            'linear-gradient(180deg, #2656D0 0%, #4C7FE3 45%, #A9C2F2 80%, #FFFFFF 100%)',
        }}
      >
        {/* Rings, centred on the logo */}
        {RINGS.map(({ size, opacity }) => (
          <span
            key={size}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              top: `${BADGE_CENTER_Y}px`,
              width: `${size}px`,
              height: `${size}px`,
              border: `1px solid rgba(255,255,255,${opacity})`,
            }}
          />
        ))}

        <div
          className="relative flex items-center justify-center"
          style={{
            width: `${BADGE_W}px`,
            height: `${BADGE_H}px`,
            flexShrink: 0,
            borderRadius: '26px',
            backgroundColor: '#FFFFFF',
            boxShadow: '0 16px 36px rgba(18,52,130,0.3)',
          }}
        >
          <PinLogo />
        </div>

        <h1
          className="relative text-white"
          style={{ marginTop: '16px', fontSize: '30px', lineHeight: '36px', fontWeight: 600 }}
        >
          Најава
        </h1>
      </header>

      {/* Sheet: starts at 320px and fills the rest of the screen */}
      <section
        className="relative z-10 flex flex-1 flex-col bg-white"
        style={{
          borderTopLeftRadius: '32px',
          borderTopRightRadius: '32px',
          padding: '30px 28px 16px',
          boxShadow: '0 -8px 30px rgba(20,50,130,0.06)',
          // keep the shadow above the sheet only, not along its bottom edge
          clipPath: 'inset(-60px -60px 0 -60px)',
        }}
      >
        <form onSubmit={handleSubmit} className="flex flex-col">
          <Field
            id="email"
            label="Е-маил"
            type="email"
            value={email}
            onChange={setEmail}
            icon={<MailIcon />}
            autoComplete="email"
          />
          <div style={{ marginTop: '18px' }}>
            <Field
              id="password"
              label="Лозинка"
              type="password"
              value={password}
              onChange={setPassword}
              icon={<LockIcon />}
              autoComplete="current-password"
            />
          </div>

          <a href="#" className="hover:underline" style={{ ...linkStyle, marginTop: '26px' }}>
            Заборавена лозинка?
          </a>

          <button
            type="submit"
            className="w-full text-white transition hover:brightness-90 active:scale-[0.99]"
            style={{
              marginTop: '18px',
              height: '54px',
              borderRadius: '27px',
              backgroundColor: '#C50E0E',
              fontSize: '20px',
              fontWeight: 500,
            }}
          >
            Најави се
          </button>

          <a href="#" className="hover:underline" style={{ ...linkStyle, marginTop: '14px' }}>
            Регистрација
          </a>

          {message && (
            <p
              role="status"
              className="rounded-xl bg-green-50 text-center text-green-800"
              style={{ marginTop: '16px', padding: '12px 16px', fontSize: '14px' }}
            >
              {message}
            </p>
          )}
        </form>
      </section>
    </main>
  )
}
