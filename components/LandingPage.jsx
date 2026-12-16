"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Layers,
  Menu,
  PanelsTopLeft,
  Pause,
  Play,
  Plus,
  RefreshCw,
  Volume2,
  VolumeX,
  Workflow,
  X,
} from "lucide-react";
import HeroShowcase from "./HeroShowcase";
import PresentationButton from "./PresentationButton";

const CONTACT_EMAIL = "morramidy.development@gmail.com";
const INSTAGRAM_URL = "https://www.instagram.com/morramidy_/";
const CONTACT_CTA = "Falar sobre meu projeto";

const navLinks = [
  ["Exemplos", "#exemplos"],
  ["Soluções", "#solucoes"],
  ["Processo", "#processo"],
  ["IA", "#ia"],
  ["FAQ", "#faq"],
];

const solutions = [
  [
    PanelsTopLeft,
    "Sistemas de gestão",
    "Substitua planilhas por um fluxo de trabalho com responsáveis, prazos e indicadores.",
  ],
  [
    Workflow,
    "Integrações e automações",
    "Conecte vendas, estoque e financeiro para atualizar os três a partir de um único pedido.",
  ],
  [
    Layers,
    "Produtos digitais e SaaS",
    "Teste sua ideia com clientes em uma primeira versão enxuta e evolua a partir do uso real.",
  ],
  [
    RefreshCw,
    "Modernização de sistemas",
    "Renove telas e funções por etapas, preservando as regras que já funcionam para sua equipe.",
  ],
];

const products = [
  {
    id: "gestao",
    label: "Operação",
    title: "Gestão comercial",
    description: "Veja em que etapa está cada negociação, quem cuida dela e qual é o próximo contato com o cliente.",
  },
  {
    id: "indicadores",
    label: "Dados",
    title: "Painel de indicadores",
    description: "Compare receita, pedidos e ticket médio por unidade para saber onde as vendas mudaram.",
  },
  {
    id: "automacoes",
    label: "Automação",
    title: "Aprovação de pedidos",
    description: (
      <>
        <strong>Pedido aprovado:</strong> o sistema atualiza o ERP.
        <br />
        <strong>Dados incompletos:</strong> a equipe recebe um aviso para revisar o pedido. Nada é gravado no ERP.
      </>
    ),
  },
  {
    id: "portal",
    label: "Produto",
    title: "Portal do cliente",
    description: "Dê ao cliente um espaço para consultar projetos, baixar documentos e acompanhar solicitações de suporte.",
  },
];

const processSteps = [
  ["Diagnóstico", "Mapeamos a rotina com sua equipe e definimos o problema que vale resolver primeiro."],
  ["Escopo e protótipo", "Você testa os fluxos antes do desenvolvimento. Juntos, definimos o que entra na primeira entrega."],
  ["Desenvolvimento", "Desenhamos a arquitetura, integramos os sistemas e validamos cada entrega com você."],
  ["Implantação e evolução", "Acompanhamos a entrada em produção e priorizamos melhorias com base no uso da equipe."],
];

const technologies = [
  ["Interfaces", "React"],
  ["Back-end", "Node.js e Python"],
  ["Integrações", "APIs REST"],
  ["Nuvem", "AWS"],
];

const faqs = [
  [
    "Preciso chegar com o escopo pronto?",
    "Não. Basta contar como sua equipe trabalha hoje e o que gostaria de mudar. Ajudamos a transformar essa conversa em prioridades e critérios de entrega.",
  ],
  [
    "Posso começar com um MVP?",
    "Sim. Escolhemos o fluxo principal do produto e criamos uma versão que seus primeiros usuários possam testar antes de ampliar o investimento.",
  ],
  [
    "É possível integrar o software ao meu sistema atual?",
    "Avaliamos as APIs, os dados e as permissões disponíveis. Com esse levantamento, indicamos o que pode ser integrado e quais adaptações serão necessárias.",
  ],
  [
    "Como são definidos o prazo e o orçamento?",
    "Levantamos os fluxos, as integrações e o nível de complexidade do projeto. A partir desse escopo, estimamos o prazo e o investimento por etapa.",
  ],
  [
    "Vocês dão suporte depois do lançamento?",
    "Sim. Podemos combinar um plano de manutenção, correções e novas funcionalidades de acordo com a rotina da sua operação.",
  ],
];

function Brand({ onClick }) {
  return <a className="brand" aria-label="Morramidy, início" href="#top" onClick={onClick} />;
}

function Header() {
  const [open, setOpen] = useState(false);
  const header = useRef(null);
  const toggle = useRef(null);

  function close() {
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;

    function closeOutside(event) {
      if (!header.current.contains(event.target)) close();
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        close();
        toggle.current.focus();
      }
    }

    const desktop = window.matchMedia("(min-width: 901px)");
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  return (
    <header className="site-header" ref={header}>
      <div className="header-shell">
        <Brand onClick={close} />
        <button
          type="button"
          ref={toggle}
          className="nav-toggle"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="site-nav" className="site-nav" aria-label="Navegação principal">
          {navLinks.map(([label, href]) => (
            <a key={href} href={href} onClick={close}>{label}</a>
          ))}
        </nav>
        <a className="header-cta" href="#diagnostico" onClick={close}>
          <span>{CONTACT_CTA}</span>
          <span className="header-cta-short">Contato</span>
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}

function HeroMotion() {
  const video = useRef(null);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(true);
  const [still, setStill] = useState(true);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setStill(preference.matches || Boolean(navigator.connection?.saveData));
      setMuted(true);
    };
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  if (still) {
    return <img className="hero-motion" src="/assets/motion/ondas.webp" alt="" />;
  }

  const label = paused ? "Retomar animação de fundo" : "Pausar animação de fundo";
  const soundLabel = muted ? "Ativar som de fundo" : "Silenciar som de fundo";

  function resume() {
    video.current.play().catch(() => setPaused(true));
  }

  return (
    <>
      <video
        ref={video}
        className="hero-motion"
        src="/assets/motion/ondas.mp4"
        poster="/assets/motion/ondas.webp"
        autoPlay
        muted={muted}
        playsInline
        loop
        aria-hidden="true"
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
        onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
        onError={() => setStill(true)}
      />
      <div className="motion-controls">
        <button
          className="motion-toggle"
          type="button"
          aria-label={soundLabel}
          title={soundLabel}
          onClick={() => {
            const clip = video.current;
            clip.muted = !clip.muted;
            if (!clip.muted && clip.paused) resume();
          }}
        >
          {muted ? <VolumeX size={16} aria-hidden /> : <Volume2 size={16} aria-hidden />}
        </button>
        <button
          className="motion-toggle"
          type="button"
          aria-label={label}
          title={label}
          onClick={() => video.current.paused ? resume() : video.current.pause()}
        >
          {paused ? <Play size={14} aria-hidden /> : <Pause size={14} aria-hidden />}
        </button>
      </div>
    </>
  );
}

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__copy">
        <h1 id="hero-title">Software sob medida <span>para sua operação.</span></h1>
        <p className="hero__lead">
          Criamos sistemas que conectam vendas, estoque e financeiro para sua equipe registrar cada pedido uma única vez.
        </p>
        <div className="hero__actions">
          <a className="project-cta" href="#diagnostico">
            {CONTACT_CTA} <ArrowRight size={19} aria-hidden="true" />
          </a>
          <PresentationButton />
        </div>
      </div>
      <div className="hero-stage">
        <HeroMotion />
        <div className="hero-product">
          <HeroShowcase />
        </div>
      </div>
    </section>
  );
}

function Solutions() {
  return (
    <section className="section-block" id="solucoes" aria-labelledby="solutions-title">
      <div className="section-shell section-split" id="problemas">
        <div className="section-heading">
          <p>Soluções</p>
          <h2 id="solutions-title">O que precisa mudar na sua operação?</h2>
        </div>
        <ul className="solution-list">
          {solutions.map(([Icon, title, description]) => (
            <li key={title}>
              <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ProductFilm({ id, title }) {
  const player = useRef(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);

  function start() {
    const video = player.current;
    video.controls = true;
    video.focus({ preventScroll: true });
    video.play().catch(() => {
      if (video.error) setFailed(true);
    });
    setStarted(true);
  }

  if (failed) {
    return (
      <a href={`/assets/products/${id}.webp`} className="example-fallback">
        <img src={`/assets/products/${id}.webp`} alt={title} />
        Ampliar imagem do produto <ArrowUpRight size={16} aria-hidden />
      </a>
    );
  }

  return (
    <div className="example-film">
      <video
        ref={player}
        src={`/assets/motion/${id}.mp4`}
        poster={`/assets/motion/${id}.webp`}
        controls={started}
        playsInline
        preload="none"
        aria-label={`Demonstração de ${title}`}
        aria-describedby={`description-${id}`}
        onError={() => setFailed(true)}
      />
      {!started && (
        <button type="button" aria-label={`Assistir · 8 s · ${title}`} onClick={start}>
          <span><Play size={15} fill="currentColor" aria-hidden /> <span>Assistir · 8 s</span></span>
        </button>
      )}
    </div>
  );
}

function Examples() {
  const [active, setActive] = useState(() => products.findIndex(({ id }) => id === "automacoes"));
  const tabs = useRef([]);

  function navigate(event, index) {
    const last = products.length - 1;
    let next;
    switch (event.key) {
      case "ArrowLeft": next = index === 0 ? last : index - 1; break;
      case "ArrowRight": next = index === last ? 0 : index + 1; break;
      case "Home": next = 0; break;
      case "End": next = last; break;
      default: return;
    }
    event.preventDefault();
    setActive(next);
    tabs.current[next].focus();
  }

  return (
    <section className="section-block examples" id="exemplos" aria-labelledby="examples-title">
      <div className="section-shell" id="provas">
        <div className="section-heading">
          <p>Exemplos</p>
          <h2 id="examples-title">Veja o software em ação.</h2>
        </div>
        <div className="example-tabs" role="tablist" aria-label="Exemplos de software">
          {products.map(({ id, label }, index) => (
            <button
              key={id}
              ref={(node) => { tabs.current[index] = node; }}
              type="button"
              id={`tab-${id}`}
              role="tab"
              aria-selected={active === index}
              aria-controls={`panel-${id}`}
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => navigate(event, index)}
            >
              {label}
            </button>
          ))}
        </div>
        {products.map(({ id, title, description }, index) => (
          <div
            key={id}
            className="example-panel"
            id={`panel-${id}`}
            role="tabpanel"
            aria-labelledby={`tab-${id}`}
            hidden={active !== index}
          >
            {active === index && <ProductFilm id={id} title={title} />}
            <div className="example-copy">
              <h3>{title}</h3>
              <p id={`description-${id}`}>{description}</p>
              <a href="#diagnostico">{CONTACT_CTA} <ArrowRight size={18} aria-hidden="true" /></a>
              <small>Demonstração com dados fictícios.</small>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Engineering() {
  return (
    <>
      <section className="section-block" id="processo" aria-labelledby="process-title">
        <div className="section-shell">
          <div className="section-heading">
            <p>Processo</p>
            <h2 id="process-title">Da primeira conversa à implantação.</h2>
          </div>
          <ol className="process-steps">
            {processSteps.map(([title, description], index) => (
              <li key={title}>
                <span aria-hidden="true">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section-block ai-section" id="ia" aria-labelledby="ai-title">
        <div className="section-shell">
          <img className="ai-icon" src="/assets/logo-icon-white.png" width="58" height="67" alt="" loading="lazy" />
          <h2 id="ai-title">IA como ferramenta. <span>Validação humana.</span></h2>
          <p>
            Usamos IA para explorar soluções, documentar decisões e preparar testes.
            Nossa equipe define a arquitetura, revisa o código e valida as regras de negócio antes de cada entrega.
          </p>
        </div>
      </section>
      <section className="section-shell technology-strip" id="tecnologias" aria-labelledby="tech-title">
        <h2 id="tech-title">Tecnologias</h2>
        <dl>
          {technologies.map(([area, technology]) => (
            <div key={area}>
              <dt>{area}</dt>
              <dd>{technology}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}

function FAQ() {
  return (
    <section className="section-block" id="faq" aria-labelledby="faq-title">
      <div className="section-shell section-split">
        <div className="section-heading">
          <p>FAQ</p>
          <h2 id="faq-title">Dúvidas frequentes</h2>
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <Plus size={21} aria-hidden="true" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function prepareEmail(event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = "Conversa sobre um projeto de software";
  const body = [
    `Nome: ${data.get("name").trim()}`,
    `E-mail: ${data.get("email").trim()}`,
    "",
    data.get("challenge").trim(),
  ].join("\r\n");
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function ContactEmail() {
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(""), 4000);
    return () => clearTimeout(timer);
  }, [status]);

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setStatus("Endereço copiado.");
    } catch {
      setStatus("Selecione o endereço para copiar manualmente.");
    }
  }

  return (
    <>
      <div className="contact-email">
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        <button type="button" title="Copiar e-mail" aria-label="Copiar e-mail" onClick={copyAddress}>
          {status === "Endereço copiado." ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
        </button>
      </div>
      <p className="copy-status" role="status">{status}</p>
    </>
  );
}

function Contact() {
  return (
    <section className="section-block diagnostic" id="diagnostico" aria-labelledby="diagnostic-title">
      <div className="section-shell section-split" id="contato">
        <div className="section-heading">
          <p>Contato</p>
          <h2 id="diagnostic-title">Vamos falar sobre seu projeto?</h2>
          <p>
            Você não precisa ter o escopo pronto. Na primeira conversa, vamos identificar onde o trabalho trava
            e quais sistemas precisam trocar dados.
          </p>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram @morramidy_</a>
          <ContactEmail />
        </div>
        <form
          className="diagnostic-form"
          action={`mailto:${CONTACT_EMAIL}`}
          method="post"
          encType="text/plain"
          aria-labelledby="diagnostic-title"
          aria-describedby="email-notice"
          onSubmit={prepareEmail}
        >
          <p className="form-wide" id="email-notice">
            Vamos abrir um rascunho. Revise e envie a mensagem pelo seu aplicativo de e-mail.
          </p>
          <label>
            Nome
            <input name="name" autoComplete="name" required pattern=".*\S.*" maxLength={90} />
          </label>
          <label>
            E-mail
            <input name="email" type="email" autoComplete="email" required maxLength={160} />
          </label>
          <label className="form-wide">
            Qual etapa dá mais trabalho hoje?
            <textarea
              name="challenge"
              rows={4}
              required
              maxLength={650}
              placeholder="Ex.: precisamos lançar cada pedido em dois sistemas."
              onChange={({ target }) => target.setCustomValidity(target.value.trim() ? "" : "Descreva seu desafio.")}
            />
          </label>
          <button className="project-cta form-wide" type="submit" aria-describedby="email-notice">
            Abrir rascunho <ArrowUpRight size={19} aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-grid">
        <div>
          <Brand />
          <p>Software sob medida, design e estratégia para negócios digitais.</p>
        </div>
        <nav aria-label="Rodapé">
          <h2>Links</h2>
          <a href="#diagnostico">{CONTACT_CTA}</a>
          <a href="#solucoes">Soluções</a>
          <a href="#exemplos">Exemplos</a>
          <a href="#processo">Processo</a>
          <a href="#tecnologias">Tecnologias</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div>
          <h2>Contato</h2>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram @morramidy_</a>
          <span>Av. Paulista, 1106 - São Paulo, SP</span>
        </div>
      </div>
      <div className="section-shell footer-bottom">© 2026 Morramidy. Todos os direitos reservados.</div>
    </footer>
  );
}

function keepOneSoundtrack(event) {
  const current = event.target;
  if (current.paused || current.muted || current.volume === 0) return;

  for (const clip of event.currentTarget.querySelectorAll("video")) {
    if (clip === current) continue;
    if (clip.classList.contains("hero-motion")) clip.muted = true;
    else if (!clip.paused) clip.pause();
  }
}

export default function LandingPage() {
  return (
    <>
      <a className="skip-link" href="#main">Ir para o conteúdo</a>
      <Header />
      <main id="main" onPlayCapture={keepOneSoundtrack} onVolumeChangeCapture={keepOneSoundtrack}>
        <Hero />
        <Examples />
        <Solutions />
        <Engineering />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
