import { HolidayPage } from "../components/Holiday";
import HolidayBrand from "../components/HolidayBrand";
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
    <section className="holiday-editorial-intro"><h2>Nasze lokalne punkty sprzedaży choinek</h2><ul><li><a href="/choinki-nova-polana-bialystok">Choinki Nova Polana – Kopernika 58C</a>, codziennie 10:00–19:00.</li><li><a href="/choinki-galeria-biala-bialystok">Choinki przy Galerii Biała – Miłosza 2</a>.</li></ul></section>
    <section className="tree-feature">
      <div className="tree-feature-photo"><img src="/brands/choinki-biala-photo.webp" alt="Choinka świąteczna — oferta przy Galerii Biała" /><span>BIAŁYSTOK · GALERIA BIAŁA</span></div>
      <div className="tree-feature-body"><HolidayBrand slug="choinki-biala" name="Choinki Białystok" />
        <h2>Choinki przy Galerii Biała — wybierz na miejscu lub zamów z dowozem</h2>
        <p>Jodły kaukaskie, świerki cięte i drzewka w donicach. Punkt przy Atrium / Galerii Biała pozwala połączyć wybór choinki z zakupami w mieście; opcję dostawy sprawdzisz w sklepie.</p>
        <p><strong>Gdzie:</strong> ul. Czesława Miłosza 2, Białystok — przy Galerii Biała.</p>
        <p>Na stronie sprawdzisz dostępne wysokości, ceny, warunki dostawy i informacje o otwarciu punktu w sezonie.</p>
        <a className="button" href={href} target="_blank" rel="noopener noreferrer">Sprawdź choinki, ceny i dostawę ↗</a>
      </div>
    </section>
    <section className="tree-feature">
      <div className="tree-feature-photo"><img src="/brands/choinki-biala-photo.webp" alt="Przykładowa żywa choinka z oferty sklepu" loading="lazy" /><span>BIAŁYSTOK · NOVA POLANA · ZDJĘCIE POGLĄDOWE</span></div>
      <div className="tree-feature-body">
        <h2>Choinki z dowozem Nova Polana – ul. Kopernika 58C</h2>
        <p>Szukasz żywej choinki w Białymstoku? W nowym punkcie Nova Polana możesz obejrzeć i wybrać jodły kaukaskie oraz świerki, zarówno cięte, jak i w donicach. Możesz również zamówić drzewko z dostawą do domu.</p>
        <p><strong>Adres:</strong> ul. Mikołaja Kopernika 58C, Białystok.</p>
        <p><strong>Godziny otwarcia:</strong> codziennie 10:00–19:00 w sezonie.</p>
        <p><a className="text-link" href="/choinki-nova-polana-bialystok">Zobacz punkt Nova Polana, ofertę i mapę dojazdu →</a></p>
        <p><a className="text-link" href="https://www.google.com/maps?cid=5319966273865419064" target="_blank" rel="noopener noreferrer">Wizytówka Nova Polana w Google Maps ↗</a></p>
        <a className="button" href={href} target="_blank" rel="noopener noreferrer">Zobacz ceny i zamów choinkę z dowozem ↗</a>
      </div>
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
