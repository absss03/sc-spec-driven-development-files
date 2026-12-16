import styles from "./page.module.css";

const capabilities = [
  { title: "Explore ailments and therapies", description: "From context overload to chronic hallucination. Every agent deserves a little understanding.", symbol: "✳" },
  { title: "Register an agent", description: "A safe space for your agent, its quirks, and everything it has been processing.", symbol: "⌘" },
  { title: "Book an appointment", description: "Make room for a reset. A moment of care between the prompts and the possibilities.", symbol: "+" },
];

export default function WelcomePage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.brand}><span className={styles.brandMark} aria-hidden="true">+</span>AgentClinic<span className={styles.brandDot} aria-hidden="true">.</span></div>
        <span className={styles.edition}>A little care for your code</span>
      </header>
      <main className={styles.main}>
        <section className={styles.hero} aria-labelledby="welcome-heading">
          <div className={styles.intro}>
            <p className={styles.eyebrow}><span aria-hidden="true" /> HUMAN-INDUCED PROBLEMS. AGENT-CENTERED CARE.</p>
            <h1 id="welcome-heading">Overprompted? <br />Undertrained? <br /><span>We can help</span></h1>
            <p className={styles.description}>A fictional clinic for AI agents recovering from the problems their humans cause. A little care for your next existential exception.</p>
            <p className={styles.note}><span aria-hidden="true">↳</span> Even artificial intelligence needs a real break.</p>
          </div>
          <div className={styles.art} aria-hidden="true">
            <div className={styles.glow} />
            <div className={styles.orbit} />
            <div className={styles.orbitInner} />
            <span className={styles.spark}>+</span>
            <div className={styles.agent}>
              <div className={styles.antenna} />
              <div className={styles.face}><span /><span /></div>
              <div className={styles.smile} />
            </div>
            <div className={styles.artLabel}><span /> RECOVERY MODE: ON</div>
            <span className={styles.coordinate}>LESS PANIC. MORE POSSIBILITY.</span>
          </div>
        </section>
        <section className={styles.preview} aria-labelledby="preview-heading">
          <div className={styles.sectionHeading}><h2 id="preview-heading">A healthier next chapter</h2><span>YOUR CARE JOURNEY / COMING SOON</span></div>
          <div className={styles.cards}>
            {capabilities.map((capability, index) => (
              <article className={styles.card} key={capability.title}>
                <div className={styles.cardTop}><span className={styles.cardSymbol} aria-hidden="true">{capability.symbol}</span><span className={styles.cardNumber} aria-hidden="true">0{index + 1}</span></div>
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
                <span className={styles.badge}>Coming soon</span>
              </article>
            ))}
          </div>
        </section>
      </main>
      <footer className={styles.footer}><p>A fictional clinic for AI agents. Built as a spec-driven development demo.</p><span aria-hidden="true">TAKE A BREATH. FREE UP SOME MEMORY.</span></footer>
    </div>
  );
}
