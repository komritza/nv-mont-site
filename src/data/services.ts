import pvcImage from "../assets/projects/pvc-stolarija.jpg";
import gateImage from "../assets/projects/aluminijumska-kapija.jpg";
import canopyImage from "../assets/projects/nadstresnica.jpg";
import steelImage from "../assets/projects/celicna-konstrukcija.jpg";

export const services = [
  {
    id: "pvc",
    path: "/usluge/pvc-stolarija",
    title: "PVC stolarija",
    image: pvcImage,
    headline: "PVC stolarija po meri vašeg prostora.",
    description:
      "Prozori, vrata, roletne i komarnici izrađeni prema potrebama vašeg prostora.",
    categories: ["PVC prozori", "PVC vrata", "Roletne", "Komarnici"],
    intro:
      "Pravi izbor stolarije čini vaš dom prijatnijim i funkcionalnijim. Zajedno biramo rešenje koje odgovara vašem prostoru, svakodnevnim potrebama i željama.",
  },
  {
    id: "ograde",
    path: "/usluge/ograde-kapije-gelenderi",
    title: "Ograde, kapije i gelenderi",
    image: gateImage,
    headline: "Ograde i kapije koje spajaju sigurnost i estetiku.",
    description:
      "Aluminijumska i metalna rešenja koja spajaju funkcionalnost, sigurnost i estetiku.",
    categories: [
      "Aluminijumske ograde",
      "Metalne ograde",
      "Aluminijumske kapije",
      "Metalne kapije",
      "Gelenderi",
    ],
    intro:
      "Pažljivo osmišljena ograda ili kapija zaokružuje izgled vašeg doma. Izrađujemo aluminijumska i metalna rešenja prilagođena prostoru i vašem načinu života.",
  },
  {
    id: "nadstresnice",
    path: "/usluge/nadstresnice",
    title: "Nadstrešnice",
    image: canopyImage,
    headline: "Funkcionalne nadstrešnice, izrađene po vašoj meri.",
    description:
      "Praktična i estetska rešenja za terase, dvorišta i parking prostore.",
    categories: [
      "Nadstrešnice za automobile",
      "Nadstrešnice za terase",
      "Rešenja prema potrebama prostora",
    ],
    intro:
      "Pretvorite svoj spoljašnji prostor u mesto koje možete koristiti sa više udobnosti. Svaku nadstrešnicu osmišljavamo prema nameni, prostoru i vašim potrebama.",
  },
  {
    id: "konstrukcije",
    path: "/usluge/celicne-konstrukcije",
    title: "Čelične konstrukcije",
    image: steelImage,
    headline: "Čelične konstrukcije prilagođene vašem projektu.",
    description: "Izrada i montaža čeličnih konstrukcija manjih gabarita.",
    categories: [
      "Manje čelične konstrukcije",
      "Izrada i montaža",
      "Rešenja prilagođena konkretnom projektu",
    ],
    intro:
      "Od početne ideje do završne montaže, pristupamo svakom projektu sa pažnjom. Izrađujemo čelične konstrukcije manjih gabarita u skladu sa dogovorenim zahtevima.",
  },
];
