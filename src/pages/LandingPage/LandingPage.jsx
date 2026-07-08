import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLanguage } from '../../contexts/LanguageContext'

// ── Animation ──────────────────────────────────────────────────
const CSS_ID = 'landing-anim'
function injectStyles() {
  if (document.getElementById(CSS_ID)) return
  const s = document.createElement('style')
  s.id = CSS_ID
  s.textContent = `
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(24px); }
      to   { opacity: 1; transform: translateY(0);    }
    }
    .fade-in { opacity: 0; transform: translateY(24px); transition: none; }
    .fade-in.visible { animation: fadeInUp 0.55s ease both; }
    .fade-in.visible.d1 { animation-delay: .07s; }
    .fade-in.visible.d2 { animation-delay: .14s; }
    .fade-in.visible.d3 { animation-delay: .21s; }

    @media (max-width: 700px) {
      .features-grid   { grid-template-columns: 1fr !important; }
      .how-steps       { flex-direction: column !important; }
      .step-connector  { display: none !important; }
      .landing-cta-row { flex-direction: column !important; align-items: stretch !important; }
    }
  `
  document.head.appendChild(s)
}

function accentedHeadline(text) {
  const words = text.split(' ')
  if (words.length < 3) return <span className="accent">{text}</span>
  const body = words.slice(0, -2).join(' ')
  const accent = words.slice(-2).join(' ')
  return <>{body} <span className="accent">{accent}</span></>
}

// ── Component ───────────────────────────────────────────────────
export default function LandingPage() {
  const navigate = useNavigate()
  const { t, language } = useLanguage()

  useEffect(() => {
    injectStyles()
    const els = document.querySelectorAll('.fade-in')
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) }
      }),
      { threshold: 0.12 }
    )
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <main style={{ overflowX: 'hidden' }}>

      {/* ── HERO ──────────────────────────────────────────────── */}
      <section style={{
        position: 'relative',
        maxWidth: 920, margin: '0 auto',
        padding: 'var(--space-22) var(--space-8) 56px',
        textAlign: 'center',
      }}>
        {/* Decorative blobs */}
        <div className="blob blob-orange" style={{ width: 340, height: 340, top: -80, insetInlineEnd: -100, opacity: 0.18 }} />
        <div className="blob blob-pink-soft" style={{ width: 200, height: 200, bottom: 20, insetInlineStart: -70, opacity: 0.4 }} />

        {/* Badge */}
        <div className="fade-in" style={{
          position: 'relative', zIndex: 1,
          display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)',
          padding: '6px 14px', borderRadius: 'var(--radius-pill)',
          background: 'var(--brand-pink-soft)', color: 'var(--brand-pink-strong)',
          fontSize: 13, fontWeight: 600, marginBottom: 'var(--space-6)',
        }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--color-accent)' }} />
          {t('landing.badge')}
        </div>

        <h1 className="hero-title fade-in d1" style={{
          position: 'relative', zIndex: 1,
          margin: '0 0 var(--space-5)',
        }}>
          {accentedHeadline(t('landing.headline'))}
        </h1>

        <p className="fade-in d2" style={{
          position: 'relative', zIndex: 1,
          fontSize: 19,
          lineHeight: 'var(--leading-normal)',
          color: 'var(--color-text-soft)',
          maxWidth: 580, margin: '0 auto var(--space-8)',
        }}>
          {t('landing.subheading')}
        </p>

        <div className="landing-cta-row fade-in d3" style={{
          position: 'relative', zIndex: 1,
          display: 'flex', gap: 'var(--space-3)',
          justifyContent: 'center', flexWrap: 'wrap',
        }}>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/register')}
          >{t('landing.ctaPrimary')}</button>
          <button
            className="btn btn-secondary"
            onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
          >{t('landing.ctaSecondary')}</button>
        </div>
      </section>

      {/* ── APP PREVIEW ──────────────────────────────────────── */}
      <section className="fade-in" style={{
        maxWidth: 680, margin: '0 auto',
        padding: '0 var(--space-8) 80px',
      }}>
        <div className="card" style={{
          borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-pop)',
          padding: 22,
        }}>
          {/* Card header */}
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            marginBottom: 16, paddingBottom: 14,
            borderBottom: '1px solid var(--color-border)',
          }}>
            <span style={{ fontWeight: 700, fontSize: 'var(--text-body)' }}>{t('landing.previewTitle')}</span>
            <span style={{ fontSize: 12, color: 'var(--color-text-muted)', fontWeight: 500 }}>יוני 2026</span>
          </div>

          {/* Demo contacts */}
          {({
            he: [
              { initial: 'ד', bg: 'var(--avatar-1-bg)', color: 'var(--avatar-1-text)', name: 'דנה לוי',   sub: 'אחות · 19 ביוני',       badge: t('landing.previewToday'), days: null, highlight: true  },
              { initial: 'י', bg: 'var(--avatar-2-bg)', color: 'var(--avatar-2-text)', name: 'יוסי כהן',  sub: 'חבר מהצבא · 22 ביוני',  badge: null, days: 'בעוד 3 ימים', highlight: false },
              { initial: 'מ', bg: 'var(--avatar-3-bg)', color: 'var(--avatar-3-text)', name: 'מירב גולן', sub: 'קולגה · 28 ביוני',       badge: null, days: 'בעוד 9 ימים', highlight: false },
            ],
            en: [
              { initial: 'D', bg: 'var(--avatar-1-bg)', color: 'var(--avatar-1-text)', name: 'Dana Levy',   sub: 'Sister · June 19',     badge: t('landing.previewToday'), days: null,       highlight: true  },
              { initial: 'Y', bg: 'var(--avatar-2-bg)', color: 'var(--avatar-2-text)', name: 'Yossi Cohen', sub: 'Army friend · June 22', badge: null, days: 'in 3 days', highlight: false },
              { initial: 'M', bg: 'var(--avatar-3-bg)', color: 'var(--avatar-3-text)', name: 'Mirav Golan', sub: 'Colleague · June 28',   badge: null, days: 'in 9 days', highlight: false },
            ],
            ru: [
              { initial: 'Д', bg: 'var(--avatar-1-bg)', color: 'var(--avatar-1-text)', name: 'Дана Леви',   sub: 'Сестра · 19 июня',         badge: t('landing.previewToday'), days: null,          highlight: true  },
              { initial: 'Й', bg: 'var(--avatar-2-bg)', color: 'var(--avatar-2-text)', name: 'Йосси Коэн',  sub: 'Друг из армии · 22 июня',  badge: null, days: 'через 3 дня',  highlight: false },
              { initial: 'М', bg: 'var(--avatar-3-bg)', color: 'var(--avatar-3-text)', name: 'Мирав Голан', sub: 'Коллега · 28 июня',         badge: null, days: 'через 9 дней', highlight: false },
            ],
          }[language] ?? []).map(({ initial, bg, color, name, sub, badge, days, highlight }) => (
            <div key={name} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 14px', borderRadius: 'var(--radius-md)',
              border: highlight ? '1.5px solid var(--color-primary)' : '1px solid var(--color-border)',
              background: 'var(--color-surface)',
              marginBottom: 8,
              boxShadow: highlight ? 'var(--shadow-card-hover)' : 'none',
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: 'var(--radius-pill)',
                background: bg, color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 700, fontSize: 16, flexShrink: 0,
              }}>{initial}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontWeight: 700, fontSize: 'var(--text-body)' }}>{name}</span>
                  {badge && <span className="badge badge-orange">{badge}</span>}
                </div>
                <div style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 2 }}>{sub}</div>
              </div>
              {days && <span style={{ fontSize: 12, color: 'var(--color-text-muted)', fontWeight: 500, whiteSpace: 'nowrap' }}>{days}</span>}
              {highlight
                ? <button style={{
                    background: 'var(--color-primary)', color: 'var(--color-on-primary)',
                    border: 'none', borderRadius: 'var(--radius-pill)', cursor: 'pointer',
                    padding: '7px 14px', fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap', minHeight: 44,
                  }}>{t('landing.previewSend')}</button>
                : <button style={{
                    background: 'transparent', color: 'var(--color-text-soft)',
                    border: '1px solid var(--color-border)', borderRadius: 'var(--radius-pill)', cursor: 'pointer',
                    padding: '7px 14px', fontSize: 12, whiteSpace: 'nowrap', minHeight: 44,
                  }}>{t('landing.previewEdit')}</button>
              }
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────────── */}
      <section style={{
        background: 'var(--color-surface-alt)',
        borderTop: '1px solid var(--color-border)',
        borderBottom: '1px solid var(--color-border)',
        padding: 'var(--space-18) var(--space-8)',
      }}>
        <div style={{ maxWidth: 1040, margin: '0 auto' }}>
          <div className="fade-in" style={{ textAlign: 'center', marginBottom: 44 }}>
            <h2 style={{ margin: '0 0 var(--space-3)', color: 'var(--color-text)' }}>
              {t('landing.featuresTitle')}
            </h2>
            <p style={{ fontSize: 17, color: 'var(--color-text-soft)', margin: 0 }}>
              {t('landing.featuresSub')}
            </p>
          </div>

          <div className="features-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 18 }}>
            {[
              { emoji: '🎂', bg: 'var(--brand-pink-soft)',    title: t('landing.feature1Title'), body: t('landing.feature1Body'), delay: 'd1' },
              { emoji: '🤖', bg: 'var(--color-surface-alt)',  title: t('landing.feature2Title'), body: t('landing.feature2Body'), delay: 'd2' },
              { emoji: '💬', bg: 'var(--color-surface-alt)',  title: t('landing.feature3Title'), body: t('landing.feature3Body'), delay: 'd3' },
            ].map(({ emoji, bg, title, body, delay }) => (
              <div key={title} className={`card card-hover fade-in ${delay}`} style={{ padding: 'var(--space-6)' }}>
                <div style={{
                  width: 52, height: 52, borderRadius: 'var(--radius-md)',
                  background: bg,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 26, marginBottom: 18,
                }}>{emoji}</div>
                <h3 style={{ margin: '0 0 var(--space-2)', color: 'var(--color-text)' }}>{title}</h3>
                <p style={{ fontSize: 'var(--text-small)', lineHeight: 'var(--leading-normal)', color: 'var(--color-text-muted)', margin: 0 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────── */}
      <section id="how-it-works" style={{ padding: 'var(--space-18) var(--space-8)' }}>
        <div style={{ maxWidth: 860, margin: '0 auto' }}>
          <div className="fade-in" style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ margin: '0 0 var(--space-3)', color: 'var(--color-text)' }}>
              {t('landing.howTitle')}
            </h2>
            <p style={{ fontSize: 17, color: 'var(--color-text-soft)', margin: 0 }}>{t('landing.howSub')}</p>
          </div>

          <div className="how-steps" style={{ display: 'flex', alignItems: 'flex-start', gap: 0, position: 'relative' }}>
            {[
              { step: '1', emoji: '👤', title: t('landing.step1Title'), body: t('landing.step1Body') },
              { step: '2', emoji: '✨', title: t('landing.step2Title'), body: t('landing.step2Body') },
              { step: '3', emoji: '🚀', title: t('landing.step3Title'), body: t('landing.step3Body') },
            ].map(({ step, title, body, emoji }, i) => (
              <div key={step} style={{ display: 'flex', flex: 1, alignItems: 'flex-start' }}>
                <div className={`fade-in d${i + 1}`} style={{ flex: 1, textAlign: 'center', padding: '0 var(--space-5)' }}>
                  <div style={{
                    width: 64, height: 64, borderRadius: '50%',
                    background: 'var(--brand-pink-soft)',
                    border: '2px solid var(--color-primary)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 16px', fontSize: 26,
                  }}>{emoji}</div>
                  <div style={{
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    width: 24, height: 24, borderRadius: '50%',
                    background: 'var(--color-primary)', color: 'var(--color-on-primary)',
                    fontSize: 12, fontWeight: 700, marginBottom: 12,
                  }}>{step}</div>
                  <h3 style={{ margin: '0 0 var(--space-2)', color: 'var(--color-text)' }}>{title}</h3>
                  <p style={{ fontSize: 14, color: 'var(--color-text-muted)', lineHeight: 1.6, margin: 0 }}>{body}</p>
                </div>

                {i < 2 && (
                  <div className="step-connector" style={{
                    flexShrink: 0, width: 40, marginTop: 32,
                    borderTop: '2px dashed var(--color-border)',
                  }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BAND ─────────────────────────────────────────── */}
      <section style={{ padding: '0 var(--space-8) 80px' }}>
        <div className="fade-in" style={{
          maxWidth: 1040, margin: '0 auto',
          background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-hover) 100%)',
          borderRadius: 'var(--radius-lg)',
          padding: 'var(--space-14) 40px',
          textAlign: 'center',
          color: 'var(--color-on-primary)',
          boxShadow: 'var(--shadow-pop)',
        }}>
          <h2 style={{ margin: '0 0 12px' }}>{t('landing.ctaBandTitle')}</h2>
          <p style={{ fontSize: 17, opacity: 0.88, margin: '0 0 var(--space-7)' }}>
            {t('landing.ctaBandSub')}
          </p>
          <button
            onClick={() => navigate('/register')}
            style={{
              padding: '15px 34px',
              borderRadius: 'var(--radius-pill)',
              background: 'var(--color-on-primary)',
              color: 'var(--color-primary)',
              fontWeight: 700, fontSize: 16,
              border: 'none', cursor: 'pointer',
              boxShadow: 'var(--shadow-card-hover)',
              minHeight: 44,
            }}
          >{t('landing.ctaBandBtn')}</button>
        </div>
      </section>

    </main>
  )
}
