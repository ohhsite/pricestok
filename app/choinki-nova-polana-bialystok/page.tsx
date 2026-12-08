import type { Metadata } from "next";
import TreeLocation from "../components/TreeLocation";
import { siteUrl } from "../lib/config";
const path = "/choinki-nova-polana-bialystok";
const title = "Choinki Nova Polana Białystok – Kopernika 58C";
const description = "Żywe choinki na Kopernika 58C w Białymstoku. Jodły kaukaskie i świerki cięte oraz w donicach. Nova Polana, codziennie 10:00–19:00. Dowóz do domu.";
const maps = "https://www.google.com/maps/search/?api=1&query=Choinki%20z%20dowozem%20Nova%20Polana%20ul.%20Miko%C5%82aja%20Kopernika%2058C%20Bia%C5%82ystok";
export const metadata: Metadata = { title, description, alternates: { canonical: path }, openGraph: { title, description, url: path, type: "website", locale: "pl_PL", siteName: "PriceStok" }, robots: { index: true, follow: true } };
export default function Page() {
 const url = siteUrl() + path;
 const schema = {"@context":"https://schema.org","@type":"WebPage",name:title,description,url,inLanguage:"pl",mainEntity:{"@type":"Store",name:"Choinki z dowozem Nova Polana",address:{"@type":"PostalAddress",streetAddress:"Mikołaja Kopernika 58C",addressLocality:"Białystok",addressRegion:"podlaskie",addressCountry:"PL"},url:"https://choinki.bialystok.pl/",hasMap:maps},breadcrumb:{"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"PriceStok",item:siteUrl()},{"@type":"ListItem",position:2,name:"Choinki Białystok",item:siteUrl()+"/choinki-bialystok"},{"@type":"ListItem",position:3,name:title,item:url}]}};
 return <TreeLocation name={title} address="ul. Mikołaja Kopernika 58C" hours="Codziennie 10:00–19:00" maps={maps} schema={schema} other="/choinki-galeria-biala-bialystok" otherName="Choinki przy Galerii Biała" nova review="https://g.page/r/CTiJzsIjUdRJEBI/review"/>;
}
