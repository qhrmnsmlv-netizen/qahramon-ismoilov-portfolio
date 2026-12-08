import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from 'lucide-react'
import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { GithubIcon, InstagramIcon } from '../components/BrandIcons'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { useLanguage } from '../context/LanguageContext'
import { site, type SocialIcon } from '../data/site'

type Fields = { name: string; email: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>
type SocialIconComponent = (props: { size?: number; strokeWidth?: number }) => ReactNode

const icons: Record<SocialIcon, SocialIconComponent> = {
  github: GithubIcon,
  telegram: Send,
  instagram: InstagramIcon,
  mail: Mail,
}

const emptyFields: Fields = { name: '', email: '', message: '' }

export function Contact() {
  const { language, t } = useLanguage()
  const [fields, setFields] = useState<Fields>(emptyFields)
  const [errors, setErrors] = useState<Errors>({})
  const [composed, setComposed] = useState<string | null>(null)
  const [copyState, setCopyState] = useState<'idle' | 'done' | 'error'>('idle')

  useEffect(() => {
    setComposed(null)
    setCopyState('idle')
    setErrors({})
  }, [language])

  function update(field: keyof Fields, value: string) {
    setFields((current) => ({ ...current, [field]: value }))
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next: Errors = {}

    if (fields.name.trim().length < 2) next.name = t.contact.errorName
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      next.email = t.contact.errorEmail
    }
    if (fields.message.trim().length < 10) next.message = t.contact.errorMessage

    setErrors(next)
    if (Object.keys(next).length === 0) {
      setComposed(
        `${t.contact.name}: ${fields.name.trim()}\n` +
          `${t.contact.email}: ${fields.email.trim()}\n\n` +
          `${fields.message.trim()}`,
      )
      setCopyState('idle')
    } else {
      setComposed(null)
    }
  }

  async function copyMessage() {
    if (!composed) return
    try {
      await navigator.clipboard.writeText(composed)
      setCopyState('done')
    } catch {
      setCopyState('error')
    }
  }

  const socials = [
    { label: t.contact.email, handle: site.email, href: site.emailHref, icon: 'mail' as const, external: false },
    ...site.socials,
  ]

  return (
    <section id="contact" className="section">
      <div className="shell">
        <SectionHeading
          index="08"
          kicker={t.contact.kicker}
          title={t.contact.title}
          description={t.contact.description}
        />

        <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="min-w-0">
            <div className="glass flex h-full flex-col rounded-[26px] p-7 md:p-9">
              <span className="eyebrow accent">{t.contact.direct}</span>
              <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight">
                {t.contact.titleLead} <span className="accent">{t.contact.titleAccent}</span>
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted">{t.contact.intro}</p>

              <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {socials.map((social) => {
                  const Icon = icons[social.icon]
                  return (
                    <a
                      key={social.href}
                      href={social.href}
                      target={social.external ? '_blank' : undefined}
                      rel={social.external ? 'noreferrer noopener' : undefined}
                      className="glass-soft flex min-w-0 items-center gap-3 rounded-2xl p-4 transition-colors hover:border-accent/40"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/5 text-white/70">
                        <Icon size={17} strokeWidth={1.6} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="eyebrow !text-[0.52rem]">{social.label}</span>
                        <span className="block truncate text-sm text-white/85">{social.handle}</span>
                      </span>
                      <ArrowUpRight size={15} className="shrink-0 text-white/35" />
                    </a>
                  )
                })}

                <div className="glass-soft flex min-w-0 items-center gap-3 rounded-2xl p-4 sm:col-span-2 lg:col-span-1">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/5 text-white/70">
                    <MapPin size={17} strokeWidth={1.6} />
                  </span>
                  <span className="min-w-0">
                    <span className="eyebrow !text-[0.52rem]">{t.contact.location}</span>
                    <span className="block truncate text-sm text-white/85">{t.identity.location}</span>
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="min-w-0" delay={0.08}>
            <form onSubmit={handleSubmit} noValidate className="glass h-full rounded-[26px] p-7 md:p-9">
              <div className="mb-8 flex items-center justify-between gap-3">
                <div>
                  <span className="eyebrow accent">{t.contact.form}</span>
                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">{t.contact.formTitle}</h3>
                </div>
                <span className="chip !text-[0.55rem]">{t.contact.validated}</span>
              </div>

              <div className="space-y-5">
                <div>
                  <label htmlFor="name" className="eyebrow mb-2 block !text-[0.55rem]">{t.contact.name}</label>
                  <input
                    id="name"
                    name="name"
                    className={`field ${errors.name ? 'field-error' : ''}`}
                    placeholder={t.contact.namePlaceholder}
                    value={fields.name}
                    onChange={(event) => update('name', event.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    autoComplete="name"
                  />
                  {errors.name && <p id="name-error" className="mt-2 text-xs text-[#ff9a9a]">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="eyebrow mb-2 block !text-[0.55rem]">{t.contact.email}</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className={`field ${errors.email ? 'field-error' : ''}`}
                    placeholder={t.contact.emailPlaceholder}
                    value={fields.email}
                    onChange={(event) => update('email', event.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    autoComplete="email"
                  />
                  {errors.email && <p id="email-error" className="mt-2 text-xs text-[#ff9a9a]">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="message" className="eyebrow mb-2 block !text-[0.55rem]">{t.contact.message}</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className={`field resize-y ${errors.message ? 'field-error' : ''}`}
                    placeholder={t.contact.messagePlaceholder}
                    value={fields.message}
                    onChange={(event) => update('message', event.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                  />
                  {errors.message && <p id="message-error" className="mt-2 text-xs text-[#ff9a9a]">{errors.message}</p>}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button type="submit" className="btn btn-primary">
                  {t.contact.prepare} <ArrowUpRight size={15} />
                </button>
                <p className="text-xs leading-relaxed text-white/40">{t.contact.noBackend}</p>
              </div>

              {composed && (
                <div className="mt-7 rounded-2xl border border-accent/30 bg-accent/[0.05] p-5" role="status">
                  <p className="eyebrow accent">{t.contact.ready}</p>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">{t.contact.readyText}</p>
                  <pre className="mt-4 max-h-40 overflow-auto whitespace-pre-wrap rounded-xl bg-black/30 p-4 text-xs leading-relaxed text-white/70">
                    {composed}
                  </pre>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button type="button" onClick={copyMessage} className="btn btn-ghost !py-2.5 !text-[0.65rem]">
                      {copyState === 'done' ? <Check size={14} /> : <Copy size={14} />}
                      {copyState === 'done' ? t.contact.copied : t.contact.copy}
                    </button>
                    <a
                      className="btn btn-primary !py-2.5 !text-[0.65rem]"
                      href={`${site.emailHref}?subject=${encodeURIComponent(t.contact.subject)}&body=${encodeURIComponent(composed)}`}
                    >
                      {t.contact.openEmail} <ArrowUpRight size={14} />
                    </a>
                    {copyState === 'error' && (
                      <span className="text-xs text-[#ff9a9a]">{t.contact.copyError}</span>
                    )}
                  </div>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
