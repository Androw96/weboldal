import AccommodationForm from "./components/AccommodationForm";
import Countdown from "./components/Countdown";
import EnvelopeReveal from "./components/EnvelopeReveal";

export default function Home() {
  return (
    <main className="site-shell">
      <section className="hero envelope-only" id="kezdolap">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-tint" aria-hidden="true" />
        <EnvelopeReveal />
      </section>

      <div className="content-backdrop content-backdrop-lakeside">
      <section className="intro-band" id="reszletek" aria-label="Save the date">
        <div className="section-inner intro-layout">
          <div>
            <p className="eyebrow">Save the date</p>
            <h1>Katalin &amp; Zsombor</h1>
            <p className="hero-date">2027. augusztus 14. · Esztergom</p>
          </div>

          <nav className="top-nav" aria-label="Oldalszakaszok">
            <a href="#helyszin">Helyszín</a>
            <a href="#program">Program</a>
            <a href="#szallas">Szállás</a>
          </nav>
        </div>
      </section>

      <section className="countdown-band" aria-label="Visszaszámláló">
        <div className="section-inner countdown-layout">
          <div>
            <p className="section-kicker">2027.08.14.</p>
            <h2>Mi már visszaszámolunk a Nagy napig!</h2>
          </div>
          <Countdown />
        </div>
      </section>

      <section className="section-inner location-section" id="helyszin">
        <div className="section-heading">
          <p className="section-kicker">Helyszín</p>
          <h2>Esztergom</h2>
          <p>
            Esztergomban találkozunk aznap! Izguljatok, mert már mi is azt tesszük!
            A pontos cím és érkezési részletek később itt jelennek
            meg.
          </p>
        </div>

        <div className="location-panel">
          <div>
            <span>2027. augusztus 14.</span>
            <strong>Esztergom</strong>
          </div>
          <p>Esküvői ceremónia, vacsora és lakodalom, dínom-dánom, buli, együtt Veletek!</p>
        </div>
      </section>

      </div>

      <div className="content-backdrop content-backdrop-rings">
      <section className="section-inner program-section" id="program">
        <div className="section-heading">
          <p className="section-kicker">Program</p>
          <h2>Az esküvő napja</h2>
        </div>

        <div className="program-summary">
          <div className="program-facts" aria-label="Dátum és helyszín">
            <div>
              <span>Dátum</span>
              <strong>2027. augusztus 14.</strong>
            </div>
            <div>
              <span>Helyszín</span>
              <strong>Esztergom</strong>
            </div>
          </div>
          <p>A részletek hamarosan itt fognak megjelenni!</p>
        </div>
      </section>

      <section className="section-inner accommodation-section" id="szallas">
        <div className="section-heading">
          <p className="section-kicker">Szállás</p>
          <h2>Szükségetek van esztergomi szállásra?</h2>
          <p>
            Kérjük, jelezzétek, hogy szükségetek van-e általunk szervezett szállásra Esztergomban. Igyekszünk a násznépet egy helyen elszállásolni, ahol letehetitek az autókat és onnantól a különböző programhelyszínekre, majd azoknak végezetével vissza a szállásra mi szervezünk nektek a transzfert. Ahhoz hogy időben megszervezhessük ezt, kérünk titeket, hogy legkésőbb október 15-ig jelezzétek vissza a szállásigényeteket.
          </p>
        </div>

        <AccommodationForm />
      </section>

      <footer className="footer">
        <p>Katalin &amp; Zsombor · 2027. augusztus 14. · Esztergom</p>
      </footer>
      </div>
    </main>
  );
}
