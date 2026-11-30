'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, Loader2, Mail, MapPin, Phone } from 'lucide-react';
import TitreAnime from '@/components/titre-anime';
import { services } from '@/components/services-data';

const formSchema = z.object({
  name: z.string()
    .min(2, { message: "Le nom doit contenir au moins 2 caractères" })
    .max(50, { message: "Le nom ne doit pas dépasser 50 caractères" })
    .regex(/^[a-zA-ZÀ-ÿ\s'-]+$/, { 
      message: "Le nom ne doit contenir que des lettres, espaces, tirets ou apostrophes" 
    }),
    
  email: z.string()
    .email({ message: "Format d'email invalide" })
    .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, {
      message: "Format d'email invalide" 
    }),
    
  message: z.string()
    .min(10, { message: "Le message doit contenir au moins 10 caractères" })
    .max(2000, { message: "Le message ne doit pas dépasser 2000 caractères" })
    .refine(msg => !/(https?:\/\/|www\.)/i.test(msg), {
      message: "Les liens ne sont pas autorisés dans le message"
    }),
});

type FormValues = z.infer<typeof formSchema>;

const CALENDLY = 'https://calendly.com/elonemacc/appel-gratuit';

const TYPES_DE_PROJET = services.map((s) => s.titre);

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [types, setTypes] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const basculerType = (type: string) =>
    setTypes((actuels) => (actuels.includes(type) ? actuels.filter((t) => t !== type) : [...actuels, type]));

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      // L'API ne connaît que nom, email et message : les types de projet cochés
      // sont ajoutés en tête du message pour arriver dans le même mail.
      const message = types.length ? `Type de projet : ${types.join(', ')}.\n\n${data.message}` : data.message;

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...data, message }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Échec de l\'envoi du message');
      }

      // Déclenché sur la réponse du serveur, pas sur le clic : seul un envoi réussi compte comme lead.
      // GTM lit cet événement de la dataLayer (déclencheur « Événement personnalisé »).
      const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
      (w.dataLayer ??= []).push({ event: 'generate_lead', form_name: 'contact' });

      setSubmitStatus('success');
      reset();
      setTypes([]);
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Une erreur s\'est produite');
    } finally {
      setIsSubmitting(false);
    }
  };

  const info = [
    { label: 'Email', valeur: 'contact@elonemaccioni.fr', href: 'mailto:contact@elonemaccioni.fr', Icone: Mail },
    { label: 'Téléphone', valeur: '+33 6 95 15 80 73', href: 'tel:+33695158073', Icone: Phone },
    { label: 'Localisation', valeur: 'Paris, France · missions à distance', Icone: MapPin },
  ];

  return (
    <main className="em-page pg-contact">
      <section style={{ position: 'relative', padding: '90px 0 100px' }}>
        <div className="gridbg" />
        <div className="wrap" style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))', gap: 64, alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            <span className="eyebrow mono fadein">Contact</span>
            <TitreAnime texte="Parlons de votre projet." accent={['projet.']} delai={100} pas={90} />
            <p className="fadein" style={{ animationDelay: '500ms', margin: 0, maxWidth: 480, fontSize: 19, lineHeight: 1.6, color: 'var(--e-muted)' }}>
              Un site, une app, un référencement à améliorer ? Écrivez-moi, je réponds avec un devis gratuit sous 24h.
            </p>
            <p className="fadein" style={{ animationDelay: '600ms', margin: 0, maxWidth: 480, fontSize: 15, lineHeight: 1.65, color: 'var(--e-muted)' }}>
              J&apos;interviens sur Paris et en Île-de-France ou à distance pour toute la France. Pour un devis précis, indiquez dans votre message le type de projet (site vitrine, refonte, application...), vos échéances et si vous en avez un, l&apos;adresse du site actuel.
            </p>
            <div className="fadein" style={{ animationDelay: '700ms', display: 'flex', flexDirection: 'column', gap: 12, marginTop: 8 }}>
              {info.map(({ label, valeur, href, Icone }) => {
                const contenu = (
                  <>
                    <span className="ic" aria-hidden="true">
                      <Icone size={20} />
                    </span>
                    <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <span className="mono" style={{ fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--e-muted)' }}>{label}</span>
                      <span style={{ fontWeight: 600, fontSize: 17, overflowWrap: 'anywhere' }}>{valeur}</span>
                    </span>
                  </>
                );
                return href ? (
                  <a key={label} className="info" href={href}>{contenu}</a>
                ) : (
                  <div key={label} className="info">{contenu}</div>
                );
              })}
            </div>
          </div>

          <div className="formcard fadein" style={{ animationDelay: '400ms' }}>
            {submitStatus === 'success' ? (
              <div className="sent" role="status">
                <span className="sent-ring">
                  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="var(--e-primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
                <h2 className="hd" style={{ margin: 0, fontSize: 34, letterSpacing: '-0.02em' }}>Message envoyé</h2>
                <p style={{ margin: 0, maxWidth: 360, color: 'var(--e-muted)', lineHeight: 1.6 }}>
                  Merci ! Je reviens vers vous sous 24h avec une première réponse.
                </p>
                <button type="button" className="btn" style={{ background: 'var(--e-surface)', color: 'var(--e-fg)' }} onClick={() => setSubmitStatus('idle')}>
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                <h2 className="hd" style={{ margin: 0, fontSize: 30, letterSpacing: '-0.02em' }}>Votre projet en quelques mots</h2>

                {submitStatus === 'error' && (
                  <div className="form-alert" role="alert">
                    <strong>Erreur lors de l&apos;envoi du message.</strong> {errorMessage || 'Veuillez réessayer ultérieurement.'}
                  </div>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <span className="lbl" id="type-lbl">Type de projet</span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }} role="group" aria-labelledby="type-lbl">
                    {TYPES_DE_PROJET.map((t) => (
                      <button key={t} type="button" className={`chip${types.includes(t) ? ' sel' : ''}`} aria-pressed={types.includes(t)} onClick={() => basculerType(t)}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: 16 }}>
                  <div className="field">
                    <label htmlFor="name">Nom et prénom</label>
                    <input id="name" type="text" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-err' : undefined} {...register('name')} disabled={isSubmitting} />
                    {errors.name && <p id="name-err" className="field-err">{errors.name.message}</p>}
                  </div>
                  <div className="field">
                    <label htmlFor="email">Email</label>
                    <input id="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-err' : undefined} {...register('email')} disabled={isSubmitting} />
                    {errors.email && <p id="email-err" className="field-err">{errors.email.message}</p>}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" placeholder="Parlez-moi de votre projet…" aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-err' : undefined} {...register('message')} disabled={isSubmitting} />
                  {errors.message && <p id="message-err" className="field-err">{errors.message.message}</p>}
                </div>

                <button type="submit" className="btn btn-acc" style={{ minHeight: 56, fontSize: 16 }} disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      Envoyer <ArrowRight size={18} aria-hidden="true" />
                    </>
                  )}
                </button>
                <p style={{ margin: 0, fontSize: 13, color: 'var(--e-muted)', textAlign: 'center' }}>Réponse et devis gratuit sous 24h.</p>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 120 }}>
        <div className="callband">
          <span className="pulse-ring" aria-hidden="true" />
          <span className="pulse-ring b" aria-hidden="true" />
          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 600 }}>
            <h2 className="hd" style={{ margin: 0, fontSize: 'clamp(30px, 3.6vw, 46px)', lineHeight: 1.05, letterSpacing: '-0.03em' }}>Un appel rapide ?</h2>
            <p style={{ margin: 0, fontSize: 18, color: '#B5B3CC' }}>15 minutes gratuites pour cadrer votre projet.</p>
          </div>
          <a className="btn btn-white" href={CALENDLY} target="_blank" rel="noopener noreferrer" style={{ position: 'relative' }}>
            Réserver un appel <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  );
}
