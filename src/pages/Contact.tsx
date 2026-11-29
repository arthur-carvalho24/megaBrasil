import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion, type Variants } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock,
  FileText,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  User,
} from 'lucide-react';
import { LiquidMetalCard } from '../components/ui/LiquidMetalCard';
import {
  CONTACT_CHANNELS,
  CONTACT_SUBJECTS,
  TRUST_PILLARS,
  type ContactSubject,
} from '../data/contactData';

const MIN_MESSAGE_LENGTH = 10;
const MAX_MESSAGE_LENGTH = 3000;

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  subject: ContactSubject | '';
  message: string;
  privacyConsent: boolean;
  website: string;
}

const INITIAL_VALUES: FormValues = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  subject: '',
  message: '',
  privacyConsent: false,
  website: '',
};

function formatPhoneInput(rawValue: string): string {
  const hasPlus = rawValue.trim().startsWith('+');
  const digits = rawValue.replace(/\D/g, '').slice(0, 15);

  if (!digits) {
    return hasPlus ? '+' : '';
  }

  if (!hasPlus || digits.startsWith('55')) {
    const localDigits = hasPlus && digits.startsWith('55') ? digits.slice(2) : digits;
    if (localDigits.length <= 11) {
      const prefix = hasPlus && digits.startsWith('55') ? '+55 ' : '';
      if (localDigits.length <= 2) return `${prefix}(${localDigits}`;
      if (localDigits.length <= 6) {
        return `${prefix}(${localDigits.slice(0, 2)}) ${localDigits.slice(2)}`;
      }
      if (localDigits.length <= 10) {
        return `${prefix}(${localDigits.slice(0, 2)}) ${localDigits.slice(2, 6)}-${localDigits.slice(6)}`;
      }
      return `${prefix}(${localDigits.slice(0, 2)}) ${localDigits.slice(2, 7)}-${localDigits.slice(7, 11)}`;
    }
  }

  return `+${digits}`;
}

export function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitErrorMessage, setSubmitErrorMessage] = useState<string>('');

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Contato | Mega Brasil Associados — Fale com Nossa Equipe';

    const setMetaTag = (attr: 'name' | 'property', key: string, content: string) => {
      let element = document.querySelector(`meta[${attr}="${key}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, key);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    const description =
      'Entre em contato com a Mega Brasil Associados para consultoria, implantação de sistemas, suporte técnico, parcerias ou esclarecimento de dúvidas.';

    setMetaTag('name', 'description', description);
    setMetaTag('property', 'og:title', 'Contato | Mega Brasil Associados');
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:type', 'website');
    setMetaTag('property', 'og:url', `${window.location.origin}/contato`);

    return () => {
      document.title = previousTitle;
    };
  }, []);

  const handleFieldChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : false;

    if (fieldError) setFieldError(null);
    if (submitState === 'error') setSubmitState('idle');

    setValues((prev) => {
      if (name === 'phone') {
        return { ...prev, phone: formatPhoneInput(value) };
      }
      if (name === 'message') {
        return { ...prev, message: value.slice(0, MAX_MESSAGE_LENGTH) };
      }
      if (name === 'privacyConsent') {
        return { ...prev, privacyConsent: checked };
      }
      return { ...prev, [name]: value };
    });
  };

  const validateBeforeSubmit = (): string | null => {
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      return 'Por favor, informe seu nome completo.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(values.email.trim())) {
      return 'Por favor, informe um endereço de e-mail válido.';
    }
    if (!values.subject) {
      return 'Selecione o assunto do contato.';
    }
    const trimmedMessage = values.message.trim();
    if (trimmedMessage.length < MIN_MESSAGE_LENGTH) {
      return `Escreva uma mensagem com pelo menos ${MIN_MESSAGE_LENGTH} caracteres.`;
    }
    if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
      return `A mensagem não pode ultrapassar ${MAX_MESSAGE_LENGTH} caracteres.`;
    }
    if (!values.privacyConsent) {
      return 'Marque a caixa de consentimento referente à Política de Privacidade para enviar.';
    }
    return null;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitState === 'submitting') return;

    const validationError = validateBeforeSubmit();
    if (validationError) {
      setFieldError(validationError);
      return;
    }

    setFieldError(null);
    setSubmitErrorMessage('');
    setSubmitState('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          company: values.company.trim(),
          subject: values.subject,
          message: values.message.trim(),
          privacyConsent: values.privacyConsent,
          website: values.website,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data?.ok) {
        setSubmitErrorMessage(
          typeof data?.error === 'string'
            ? data.error
            : 'Ocorreu um problema durante o envio. Verifique sua conexão e tente novamente.'
        );
        setSubmitState('error');
        return;
      }

      setSubmitState('success');
      setValues(INITIAL_VALUES);
    } catch {
      setSubmitErrorMessage(
        'Ocorreu um problema durante o envio. Verifique sua conexão e tente novamente.'
      );
      setSubmitState('error');
    }
  };

  const whatsappUrl = CONTACT_CHANNELS.whatsappDigits
    ? `https://wa.me/${CONTACT_CHANNELS.whatsappDigits.replace(/\D/g, '')}`
    : '';

  const hasLocationInfo = Boolean(
    CONTACT_CHANNELS.address ||
      CONTACT_CHANNELS.cityState ||
      CONTACT_CHANNELS.locationNote ||
      CONTACT_CHANNELS.businessHours
  );

  return (
    <article className="relative bg-transparent text-slate-50">
      {/* 1. HERO — VAMOS CONVERSAR? */}
      <section className="relative pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="max-w-3xl space-y-6"
          >
            <div className="inline-flex items-center gap-3">
              <span className="w-8 h-[1.5px] bg-gold-400" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
                Contato
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.09] text-white drop-shadow-[0_6px_26px_rgba(8,16,36,0.75)]">
              Estamos prontos para{' '}
              <span className="font-editorial italic font-normal text-gold-300">
                ouvir você.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-100 leading-relaxed drop-shadow-[0_2px_12px_rgba(8,16,36,0.7)]">
              Tem um projeto em mente, precisa de orientação ou deseja conhecer
              melhor nossas soluções? Entre em contato conosco. Será um prazer
              entender suas necessidades e conversar sobre como podemos ajudar.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. ÁREA PRINCIPAL — FORMULÁRIO FUNCIONAL + CANAIS OFICIAIS */}
      <section className="py-20 lg:py-28 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Formulário */}
            <div className="lg:col-span-7">
              <LiquidMetalCard borderRadius="1.5rem" className="p-7 sm:p-10">
                <div className="space-y-2 mb-8">
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">
                    Envie uma mensagem para nossa equipe.
                  </h2>
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                    Preencha os campos abaixo e conte um pouco sobre o que você
                    precisa. Nossa equipe receberá sua mensagem e poderá entrar
                    em contato para conversar melhor sobre sua solicitação.
                  </p>
                </div>

                {submitState === 'success' && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mb-8 p-6 rounded-2xl border border-emeraldTech-400/50 bg-emeraldTech-500/10 space-y-2"
                  >
                    <div className="flex items-center gap-2.5 text-emeraldTech-400 font-semibold text-base">
                      <CheckCircle2 className="w-5 h-5 shrink-0" />
                      <span>Mensagem enviada com sucesso!</span>
                    </div>
                    <p className="text-sm text-slate-100 leading-relaxed">
                      Obrigado pelo contato! Sua mensagem foi recebida e será
                      encaminhada para nossa equipe.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitState('idle')}
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-300 hover:text-white transition-colors cursor-pointer"
                    >
                      Enviar outra mensagem
                    </button>
                  </div>
                )}

                {submitState === 'error' && (
                  <div
                    role="alert"
                    aria-live="assertive"
                    className="mb-8 p-6 rounded-2xl border border-red-400/50 bg-red-500/10 space-y-2.5"
                  >
                    <div className="flex items-center gap-2.5 text-red-300 font-semibold text-base">
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      <span>Não foi possível enviar sua mensagem.</span>
                    </div>
                    <p className="text-sm text-slate-100 leading-relaxed">
                      Ocorreu um problema durante o envio. Verifique sua conexão
                      e tente novamente.
                    </p>
                    {submitErrorMessage && (
                      <p className="text-xs text-red-200">{submitErrorMessage}</p>
                    )}
                    <div className="pt-2 flex flex-wrap items-center gap-4 text-xs">
                      {CONTACT_CHANNELS.email && (
                        <a
                          href={`mailto:${CONTACT_CHANNELS.email}`}
                          className="inline-flex items-center gap-1.5 font-semibold text-gold-300 hover:text-white underline underline-offset-4"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>Enviar por e-mail ({CONTACT_CHANNELS.email})</span>
                        </a>
                      )}
                      {whatsappUrl && (
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-semibold text-gold-300 hover:text-white underline underline-offset-4"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>Falar pelo WhatsApp</span>
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {fieldError && (
                  <div
                    role="alert"
                    className="mb-6 p-4 rounded-xl border border-gold-400/50 bg-gold-400/10 flex items-center gap-2.5 text-xs sm:text-sm text-gold-300"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{fieldError}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.website}
                      onChange={handleFieldChange}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label
                        htmlFor="fullName"
                        className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-200"
                      >
                        <User className="w-3.5 h-3.5 text-gold-300" />
                        <span>Nome completo *</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Digite seu nome completo"
                        value={values.fullName}
                        onChange={handleFieldChange}
                        disabled={submitState === 'submitting'}
                        className="w-full px-4 py-3.5 rounded-xl bg-[#091326]/85 border border-white/15 focus:border-gold-400 focus:outline-none text-sm text-white placeholder:text-slate-400 transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="email"
                        className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-200"
                      >
                        <Mail className="w-3.5 h-3.5 text-gold-300" />
                        <span>E-mail profissional ou pessoal *</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="seuemail@exemplo.com"
                        value={values.email}
                        onChange={handleFieldChange}
                        disabled={submitState === 'submitting'}
                        className="w-full px-4 py-3.5 rounded-xl bg-[#091326]/85 border border-white/15 focus:border-gold-400 focus:outline-none text-sm text-white placeholder:text-slate-400 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label
                        htmlFor="phone"
                        className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-200"
                      >
                        <Phone className="w-3.5 h-3.5 text-blue-200" />
                        <span>Telefone / WhatsApp</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="(00) 00000-0000"
                        value={values.phone}
                        onChange={handleFieldChange}
                        disabled={submitState === 'submitting'}
                        className="w-full px-4 py-3.5 rounded-xl bg-[#091326]/85 border border-white/15 focus:border-gold-400 focus:outline-none text-sm text-white placeholder:text-slate-400 transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="company"
                        className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-200"
                      >
                        <Building2 className="w-3.5 h-3.5 text-blue-200" />
                        <span>Empresa</span>
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        placeholder="Nome da sua empresa"
                        value={values.company}
                        onChange={handleFieldChange}
                        disabled={submitState === 'submitting'}
                        className="w-full px-4 py-3.5 rounded-xl bg-[#091326]/85 border border-white/15 focus:border-gold-400 focus:outline-none text-sm text-white placeholder:text-slate-400 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="subject"
                      className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-200"
                    >
                      <FileText className="w-3.5 h-3.5 text-gold-300" />
                      <span>Assunto do contato *</span>
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      value={values.subject}
                      onChange={handleFieldChange}
                      disabled={submitState === 'submitting'}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#091326]/85 border border-white/15 focus:border-gold-400 focus:outline-none text-sm text-white transition-colors"
                    >
                      <option value="" className="bg-[#091326] text-slate-400">
                        Selecione o assunto
                      </option>
                      {CONTACT_SUBJECTS.map((subj) => (
                        <option key={subj} value={subj} className="bg-[#091326] text-white">
                          {subj}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="message"
                        className="text-xs font-semibold uppercase tracking-wider text-slate-200"
                      >
                        Mensagem *
                      </label>
                      <span className="text-xs text-slate-300">
                        {values.message.length} / {MAX_MESSAGE_LENGTH} caracteres
                      </span>
                    </div>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      required
                      minLength={MIN_MESSAGE_LENGTH}
                      maxLength={MAX_MESSAGE_LENGTH}
                      placeholder="Conte um pouco sobre sua necessidade, seu projeto ou sua dúvida..."
                      value={values.message}
                      onChange={handleFieldChange}
                      disabled={submitState === 'submitting'}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#091326]/85 border border-white/15 focus:border-gold-400 focus:outline-none text-sm text-white placeholder:text-slate-400 transition-colors resize-y"
                    />
                  </div>

                  <div className="pt-1">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="privacyConsent"
                        required
                        checked={values.privacyConsent}
                        onChange={handleFieldChange}
                        disabled={submitState === 'submitting'}
                        className="mt-1 w-4 h-4 rounded border-white/30 bg-[#091326] text-gold-400 focus:ring-gold-400 cursor-pointer"
                      />
                      <span className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                        Li e concordo com a{' '}
                        <Link
                          to={CONTACT_CHANNELS.privacyPolicyPath}
                          className="font-semibold text-gold-300 hover:text-white underline underline-offset-4"
                        >
                          Política de Privacidade
                        </Link>{' '}
                        e autorizo o tratamento dos dados enviados para que a
                        empresa possa responder à minha solicitação.
                      </span>
                    </label>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitState === 'submitting'}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 text-sm font-semibold text-white bg-gradient-to-r from-steel-600 to-steel-500 hover:from-steel-500 hover:to-steel-400 disabled:opacity-65 disabled:cursor-not-allowed border border-steel-300/50 rounded-full shadow-lg shadow-steel-600/35 transition-all cursor-pointer"
                    >
                      {submitState === 'submitting' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin text-gold-300" />
                          <span>Enviando mensagem...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 text-gold-300" />
                          <span>Enviar mensagem</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </LiquidMetalCard>
            </div>

            {/* Coluna Complementar */}
            <div className="lg:col-span-5 space-y-8">
              <LiquidMetalCard borderRadius="1.5rem" className="p-7 sm:p-8 space-y-6">
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                    Canais Oficiais
                  </span>
                  <h2 className="text-2xl font-bold text-white">
                    Outras formas de falar conosco.
                  </h2>
                </div>

                <div className="space-y-4">
                  {CONTACT_CHANNELS.email && (
                    <a
                      href={`mailto:${CONTACT_CHANNELS.email}`}
                      className="block p-4 rounded-2xl border border-white/10 hover:border-gold-400/50 bg-[#091326]/70 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <Mail className="w-4 h-4 text-gold-300 shrink-0" />
                          <div>
                            <span className="block text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                              E-mail
                            </span>
                            <span className="text-sm font-semibold text-white break-all">
                              {CONTACT_CHANNELS.email}
                            </span>
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-slate-300 shrink-0" />
                      </div>
                    </a>
                  )}

                  {CONTACT_CHANNELS.phoneDisplay && (
                    <a
                      href={CONTACT_CHANNELS.phoneHref}
                      className="block p-4 rounded-2xl border border-white/10 hover:border-gold-400/50 bg-[#091326]/70 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <Phone className="w-4 h-4 text-gold-300 shrink-0" />
                          <div>
                            <span className="block text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                              Telefone
                            </span>
                            <span className="text-sm font-semibold text-white">
                              {CONTACT_CHANNELS.phoneDisplay}
                            </span>
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-slate-300 shrink-0" />
                      </div>
                    </a>
                  )}

                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-4 rounded-2xl border border-white/10 hover:border-gold-400/50 bg-[#091326]/70 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <MessageCircle className="w-4 h-4 text-emeraldTech-400 shrink-0" />
                          <div>
                            <span className="block text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                              WhatsApp
                            </span>
                            <span className="text-sm font-semibold text-white">
                              Atendimento direto
                            </span>
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-slate-300 shrink-0" />
                      </div>
                    </a>
                  )}

                  {CONTACT_CHANNELS.address && (
                    <div className="p-4 rounded-2xl border border-white/10 bg-[#091326]/70 flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-gold-300 shrink-0 mt-0.5" />
                      <div>
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                          Localização
                        </span>
                        <p className="text-sm font-medium text-white">
                          {CONTACT_CHANNELS.address}
                        </p>
                        {CONTACT_CHANNELS.cityState && (
                          <p className="text-xs text-slate-300 mt-0.5">
                            {CONTACT_CHANNELS.cityState}
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </LiquidMetalCard>

              {whatsappUrl && (
                <LiquidMetalCard borderRadius="1.5rem" className="p-7 sm:p-8 space-y-4">
                  <div className="flex items-center gap-2.5 text-gold-300">
                    <MessageCircle className="w-5 h-5 shrink-0" />
                    <h2 className="text-xl font-bold text-white">
                      Prefere conversar pelo WhatsApp?
                    </h2>
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    Se preferir, você também pode entrar em contato diretamente
                    pelo nosso WhatsApp.
                  </p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-steel-600 to-steel-500 hover:from-steel-500 hover:to-steel-400 border border-steel-300/50 rounded-full shadow-lg transition-all"
                  >
                    <span>Conversar pelo WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4 text-gold-300" />
                  </a>
                </LiquidMetalCard>
              )}

              {hasLocationInfo && (
                <LiquidMetalCard borderRadius="1.5rem" className="p-7 sm:p-8 space-y-4">
                  <div className="flex items-center gap-2.5 text-gold-300">
                    <MapPin className="w-5 h-5 shrink-0" />
                    <h2 className="text-xl font-bold text-white">Onde estamos.</h2>
                  </div>
                  {CONTACT_CHANNELS.address && (
                    <p className="text-sm text-white font-medium">
                      {CONTACT_CHANNELS.address}
                    </p>
                  )}
                  {CONTACT_CHANNELS.cityState && (
                    <p className="text-xs sm:text-sm text-slate-200">
                      {CONTACT_CHANNELS.cityState}
                    </p>
                  )}
                  {CONTACT_CHANNELS.locationNote && (
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {CONTACT_CHANNELS.locationNote}
                    </p>
                  )}
                  {CONTACT_CHANNELS.businessHours && (
                    <div className="pt-3 border-t border-white/10 flex items-center gap-2 text-xs text-blue-200">
                      <Clock className="w-4 h-4 text-gold-300 shrink-0" />
                      <span>{CONTACT_CHANNELS.businessHours}</span>
                    </div>
                  )}
                </LiquidMetalCard>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 8. SEÇÃO DE CONFIANÇA */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
              <ShieldCheck className="w-4 h-4" />
              <span>Confiança e Transparência</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Seu contato é importante para nós.
            </h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Valorizamos cada conversa e tratamos as informações compartilhadas
              com responsabilidade. Os dados enviados por meio deste formulário
              serão utilizados para analisar e responder à sua solicitação,
              conforme nossa{' '}
              <Link
                to={CONTACT_CHANNELS.privacyPolicyPath}
                className="font-semibold text-gold-300 hover:text-white underline underline-offset-4"
              >
                Política de Privacidade
              </Link>
              .
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TRUST_PILLARS.map((pillar) => (
              <LiquidMetalCard
                key={pillar.title}
                wrapperClassName="h-full"
                className="p-6 space-y-2"
              >
                <h3 className="text-base font-bold text-white">{pillar.title}</h3>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {pillar.description}
                </p>
              </LiquidMetalCard>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}

export default Contact;