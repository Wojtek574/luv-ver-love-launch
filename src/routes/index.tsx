import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Heart, MessageCircle, Sparkles, MousePointer2, ChevronDown, Check, ExternalLink } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog";
import { startInvitationTimer, DESTINATION } from "@/lib/invitation";

const PHOTO = "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1100&q=85&fit=crop";
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Luv-ver — Nowa znajomość zaczyna się od Ciebie" },
    { name: "description", content: "Daj szansę nowej znajomości. Odkryj portal randkowy i zrób pierwszy krok — bez presji, w swoim tempie." },
    { property: "og:title", content: "Luv-ver — Daj szansę nowej znajomości" },
    { property: "og:description", content: "Czasem wystarczy jedno cześć. Zrób pierwszy krok i przejdź do portalu." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { property: "og:image", content: PHOTO }, { name: "twitter:image", content: PHOTO },
  ] }), component: Landing,
});
function Cta({ children = "Chcę kogoś poznać", className = "" }: { children?: React.ReactNode; className?: string }) {
  return <a className={`cta ${className}`} href={DESTINATION} rel="nofollow sponsored">{children}<ArrowRight size={19} /></a>;
}
function Landing() {
  const [invitation, setInvitation] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); return startInvitationTimer(() => setInvitation(true)); }, []);
  return <div className="landing" data-ready={ready}>
    <header className="site-header wrap">
      <a href="#" className="brand" aria-label="Luv-ver — początek strony"><Heart fill="currentColor" size={26} strokeWidth={0} />luv-ver<span className="brand-dot">.</span></a>
      <nav aria-label="Nawigacja"><a href="#jak-to-dziala">Jak to działa</a><a href="#dlaczego">Dlaczego warto</a></nav>
      <a href={DESTINATION} rel="nofollow sponsored" className="header-cta">Odkryj portal <ArrowRight size={16} /></a>
    </header>
    <main>
      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="tiny-heart"><Heart size={13} fill="currentColor" /></span> NOWE ZNAJOMOŚCI. NOWE MOŻLIWOŚCI.</div>
          <h1>Czasem wystarczy<br />jedno <span className="serif-word">„cześć”.<svg viewBox="0 0 330 24" aria-hidden="true"><path d="M5 16 Q165 -3 322 12" /></svg></span></h1>
          <p className="hero-description">Ktoś, z kim rozmowa po prostu płynie.<br />Ktoś, kto chce poznać właśnie Ciebie.<br /><strong>Daj szansę nowej znajomości.</strong></p>
          <Cta />
          <p className="cta-note">Twój pierwszy krok do czegoś nowego <Heart size={12} /></p>
          <div className="hero-assurances"><span><Check size={15} /> Bez presji</span><span><Check size={15} /> W swoim tempie</span><span><Check size={15} /> Dla osób 18+</span></div>
        </div>
        <div className="hero-visual">
          <div className="photo-frame"><img src={PHOTO} alt="Portret kobiety — zdjęcie ilustracyjne" fetchPriority="high" /><div className="photo-shade" /><span className="photo-label">Nowa historia może zacząć się tutaj.</span><span className="photo-credit">Zdjęcie ilustracyjne · Unsplash</span></div>
          <div className="floating-heart"><Heart size={29} fill="currentColor" strokeWidth={1.5} /></div>
          <div className="message-card"><span className="message-icon"><MessageCircle size={23} /></span><div><span className="message-kicker">KAŻDA ZNAJOMOŚĆ MA POCZĄTEK</span><p>Może zaczniesz od „hej”? <span>♡</span></p></div></div>
          <div className="visual-scribble">mały krok, wielkie możliwości <svg viewBox="0 0 60 45" aria-hidden="true"><path d="M4 3 Q50 5 40 37 M30 28 L40 39 L50 28" /></svg></div>
        </div>
      </section>
      <div className="intro-strip"><span><Heart size={18} /> Mniej przewijania. Więcej poznawania.</span><span className="strip-separator" /><span>Bo najlepsze historie zaczynają się od rozmowy.</span></div>
      <section id="jak-to-dziala" className="steps-section wrap">
        <div className="section-heading"><span className="eyebrow">TO PROSTSZE, NIŻ MYŚLISZ</span><h2>Od ciekawości do <em>pierwszej rozmowy.</em></h2><p>Nie potrzebujesz idealnego tekstu. Wystarczy chęć poznania kogoś nowego.</p></div>
        <div className="steps-grid">{[
          { number: "01", icon: MousePointer2, title: "Zrób pierwszy krok", description: "Kliknij przycisk i przejdź do portalu. Wszystko zaczyna się od Twojej ciekawości." },
          { number: "02", icon: Sparkles, title: "Odkryj nowe możliwości", description: "Sprawdź, co czeka na Ciebie na portalu, i znajdź swój sposób na poznawanie." },
          { number: "03", icon: MessageCircle, title: "Daj szansę rozmowie", description: "Bądź sobą. Pierwsze „cześć” może być początkiem czegoś, co miło Cię zaskoczy." },
        ].map(({ number, icon: Icon, title, description }) => <article className="step" key={number}><div className="step-top"><span className="step-icon"><Icon size={23} /></span><span className="step-number">{number}</span></div><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>
      <section id="dlaczego" className="why-section wrap"><div><span className="eyebrow">TWOJE TEMPO. TWOJA HISTORIA.</span><h2>Nie szukaj idealnego momentu.<br /><em>Stwórz swój.</em></h2></div><div className="why-copy"><p>Nowe znajomości nie muszą zaczynać się od wielkich gestów. Czasem wystarczy odrobina ciekawości i otwartości na drugą osobę.</p><Cta>Sprawdzam możliwości</Cta></div></section>
      <section className="faq-section wrap"><div className="section-heading"><span className="eyebrow">DOBRZE WIEDZIEĆ</span><h2>Jeszcze się <em>zastanawiasz?</em></h2></div>{[
        ["Co się stanie po kliknięciu przycisku?", "Przejdziesz do zewnętrznego portalu. Tam możesz zapoznać się z dostępnymi możliwościami, regulaminem oraz zasadami korzystania."],
        ["Czy ta strona jest portalem randkowym?", "Nie. To strona promocyjna, która kieruje do zewnętrznego serwisu. Nie zakładasz tutaj konta i nie prowadzisz rozmów."],
        ["Czy korzystanie z portalu jest płatne?", "Warunki korzystania i ewentualne opłaty określa zewnętrzny portal. Sprawdź je przed rejestracją lub zakupem."],
      ].map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={19} /></summary><p>{answer}</p></details>)}</section>
      <section className="closing wrap"><span className="closing-heart"><Heart fill="currentColor" size={28} /></span><h2>Twoja następna historia?<br /><em>Może zaczyna się właśnie teraz.</em></h2><Cta>Zrób pierwszy krok</Cta><p>Bez pośpiechu. Bez oczekiwań. Po prostu Ty.</p></section>
    </main>
    <footer className="wrap"><a href="#" className="brand"><Heart fill="currentColor" size={21} strokeWidth={0} />luv-ver.</a><p>© {new Date().getFullYear()} Luv-ver · Strona promocyjna · 18+</p><span>Przyciski prowadzą do zewnętrznego serwisu <ExternalLink size={12} /></span></footer>
    <div className="mobile-bottom"><Cta>Zrób pierwszy krok</Cta></div>
    <Dialog open={invitation} onOpenChange={setInvitation}><DialogContent className="invitation-modal"><span className="modal-heart"><Heart size={31} fill="currentColor" /></span><span className="eyebrow">A MOŻE WŁAŚNIE TERAZ?</span><DialogTitle>Jedno „cześć” może<br />zmienić Twój dzień.</DialogTitle><DialogDescription>Nie musisz wiedzieć, dokąd zaprowadzi Cię nowa znajomość. Wystarczy zrobić pierwszy krok.</DialogDescription><Cta>Chcę sprawdzić portal</Cta><DialogClose className="later-button">Może później</DialogClose><p className="modal-note">Przejdziesz do zewnętrznego serwisu · 18+</p></DialogContent></Dialog>
  </div>;
}
