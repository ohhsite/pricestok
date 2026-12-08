import type { Metadata } from "next";
import TreeLocation from "../components/TreeLocation";
import { siteUrl } from "../lib/config";
const path = "/choinki-galeria-biala-bialystok";
const title = "Choinki przy Galerii Biała – Miłosza 2, Białystok";
const description = "Kup żywą choinkę pod Galerią Biała w Białymstoku, ul. Miłosza 2. Jodły kaukaskie, świerki cięte i w donicach oraz dostawa do domu.";
const maps = "https://www.google.com/maps/search/?api=1&query=Choinki%20przy%20Galerii%20Bia%C5%82a%20ul.%20Czes%C5%82awa%20Mi%C5%82osza%202%20Bia%C5%82ystok";
export const metadata: Metadata = { title, description, alternates: { canonical: path }, openGraph: { title, description, url: path, type: "website", locale: "pl_PL", siteName: "PriceStok" }, robots: { index: true, follow: true } };
export default function Page() {
 const url = siteUrl() + path;
 const schema = {"@context":"https://schema.org","@type":"WebPage",name:title,description,url,inLanguage:"pl",mainEntity:{"@type":"Store",name:"Choinki przy Galerii Biała",address:{"@type":"PostalAddress",streetAddress:"Czesława Miłosza 2",addressLocality:"Białystok",addressRegion:"podlaskie",addressCountry:"PL"},url:"https://choinki.bialystok.pl/",hasMap:maps},breadcrumb:{"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"PriceStok",item:siteUrl()},{"@type":"ListItem",position:2,name:"Choinki Białystok",item:siteUrl()+"/choinki-bialystok"},{"@type":"ListItem",position:3,name:title,item:url}]}};
 return <TreeLocation name={title} address="ul. Czesława Miłosza 2" hours="Sprawdź aktualne godziny w Google Maps" maps={maps} schema={schema} other="/choinki-nova-polana-bialystok" otherName="Choinki Nova Polana – Kopernika 58C" />;
}
