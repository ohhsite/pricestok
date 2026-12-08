import { HolidayPage } from "../components/Holiday";
import { MapPin, Clock, Navigation, ArrowUpRight, Truck } from "lucide-react";
import styles from "./locations.module.css";
import { holiday } from "../lib/holiday";
const guide = holiday.trees;
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Gdzie kupić choinkę w Białymstoku 2026? Punkty i dostawa",
  description: "Żywe choinki w Białymstoku: Nova Polana przy Kopernika 58C i Galeria Biała przy Miłosza 2. Jodły i świerki, zakup na miejscu oraz dowóz do domu.",
  alternates: { canonical: "/" + guide.slug },
};
export default function Trees() {
  const shopUrl = process.env.CHRISTMAS_TREES_URL;
  const href = shopUrl && /^https:\/\//.test(shopUrl) ? shopUrl : "https://choinki.bialystok.pl/";
  return <HolidayPage guide={guide}>
    <section className={styles.locations} aria-labelledby="points-heading">
      <figure className={styles.banner}><img src="/brands/choinki-biala-photo.webp" alt="Żywa choinka świąteczna – przykładowe drzewko z oferty" /><figcaption>Jodły kaukaskie i świerki · zdjęcie poglądowe</figcaption></figure>
      <div className={styles.heading}><span className="eyebrow">ZAKUPY NA MIEJSCU</span><h2 id="points-heading">Wybierz punkt najbliżej siebie</h2><p>Dwa punkty w Białymstoku. Przyjedź i wybierz swoją choinkę osobiście.</p></div>
      <div className={styles.grid}>
        {[{name:"Choinki z dowozem – Galeria Biała",street:"ul. Czesława Miłosza 2",hours:"Pn–pt 9:00–21:00 · sob–nd 10:00–20:00",path:"/choinki-galeria-biala-bialystok",map:"https://maps.app.goo.gl/rVneutLxb1q6E7b8A",description:"Wybierz choinkę przy Galerii Biała, przy okazji zakupów."},{name:"Choinki z dowozem – Nova Polana",street:"ul. Mikołaja Kopernika 58C",hours:"Codziennie 10:00–19:00",path:"/choinki-nova-polana-bialystok",map:"https://www.google.com/maps?cid=5319966273865419064",description:"Odwiedź nowy punkt Nova Polana i wybierz drzewko na miejscu."}].map(point=><article className={styles.card} key={point.path}>
          <div className={styles.pin}><MapPin size={24} aria-hidden="true"/></div><h3>{point.name}</h3><p className={styles.address}>{point.street}, Białystok</p><p className={styles.hours}><Clock size={17} aria-hidden="true"/>{point.hours}</p><p className={styles.desc}>{point.description}</p>
          <div className={styles.actions}><a className={styles.primary} href={point.map} target="_blank" rel="noopener noreferrer"><Navigation size={17} aria-hidden="true"/> Zobacz w Google Maps</a><a className={styles.secondary} href={point.path}>Informacje o punkcie <ArrowUpRight size={17} aria-hidden="true"/></a></div>
        </article>)}
      </div>
      <div className={styles.delivery}><Truck size={30} aria-hidden="true"/><div><h3>Wolisz choinkę z dowozem?</h3><p>Sprawdź gatunki, rozmiary i aktualne ceny online. Wybierz dostawę do domu.</p></div><a className={styles.primary} href={href}>Zobacz choinki i ceny <ArrowUpRight size={17} aria-hidden="true"/></a></div>
    </section>
    <section className="holiday-editorial-intro"><h2>Gdzie jeszcze szukać choinek w Białymstoku i okolicach?</h2>
      <p>Inne miejsca w mieście i okolicy. Przed wyjazdem sprawdź otwarcie punktu w sezonie 2026.</p>
      <div className="holiday-table-scroll"><table className="holiday-table"><thead><tr><th>Miejsce</th><th>Lokalizacja</th><th>Przed wizytą</th></tr></thead><tbody>
        <tr><td data-label="Miejsce">Nadleśnictwo Dojlidy</td><td data-label="Lokalizacja">Białystok, al. Tysiąclecia Państwa Polskiego 75</td><td data-label="Przed wizytą">Sprawdź terminy sprzedaży na 2026.</td></tr>
        <tr><td data-label="Miejsce">Nadleśnictwo Żednia</td><td data-label="Lokalizacja">Żednia 5; w poprzednim sezonie również Zabłudów, ul. Mickiewicza 25</td><td data-label="Przed wizytą">Sprawdź miejsca i terminy sprzedaży na 2026.</td></tr>
      </tbody></table></div>
      <p className="holiday-source-list">Informacje o punktach: <a href="https://dojlidy.bialystok.lasy.gov.pl/sprzedaz-choinek" rel="nofollow noopener noreferrer" target="_blank">Dojlidy</a> · <a href="https://zednia.bialystok.lasy.gov.pl/sprzedaz-drewna-choinek-i-sadzonek" rel="nofollow noopener noreferrer" target="_blank">Żednia</a>.</p>
    </section>
    <section className="holiday-editorial-intro"><h2>Choinka cięta czy w donicy?</h2><p>Cięte drzewko dobierz do wysokości pokoju, zostawiając miejsce na stojak i czubek. Jeśli planujesz późniejsze sadzenie, zapytaj, czy choinka rosła w pojemniku i ma zachowaną bryłę korzeniową. Sama doniczka nie oznacza, że drzewko przyjmie się w ogrodzie.</p><h2>Odbiór czy dostawa?</h2><p>Przy dostawie sprawdź obszar dowozu, opłatę, dostępne terminy i możliwość wniesienia. Przy odbiorze osobistym upewnij się, że wybrany rozmiar zmieści się w samochodzie i czy punkt zapewnia pakowanie.</p></section>
  </HolidayPage>;
}
