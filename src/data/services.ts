import type { ProjectCategory } from "./projects";

import pvcImage from "../assets/projects/pvc-stolarija.jpg";
import pvcWindowsImage from "../assets/projects/pvc-stolarija-1.jpg";
import pvcDoorsImage from "../assets/projects/pvc-stolarija-vrata-2.jpg";
import pvcShuttersImage from "../assets/projects/pvc-stolarija-roletne.jpg";

import gateImage from "../assets/projects/aluminijumska-kapija.jpg";
import aluminiumFenceImage from "../assets/projects/aluminijumska-ograda-2.jpg";
import metalFenceImage from "../assets/projects/metalna-ograda.jpg";
import aluminiumGateImage from "../assets/projects/aluminijumska-kapija-3.jpg";
import metalRailingImage from "../assets/projects/metalni-gelenderi-1.jpg";

import canopyImage from "../assets/projects/nadstresnica.jpg";

import steelImage from "../assets/projects/celicna-konstrukcija.jpg";
import steelStructureSmallImage from "../assets/projects/celicna-konstrukcija-1.jpg";
import steelStructureCustomImage from "../assets/projects/celicna-konstrukcija-2.jpg";

export interface ServiceCategoryItem {
  name: string;
  image: ImageMetadata | null;
}

export interface Service {
  id: string;
  slug: string;
  path: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  image: ImageMetadata;
  imageAlt: string;
  headline: string;
  description: string;
  projectCategories: ProjectCategory[];
  categories: ServiceCategoryItem[];
  intro: string;
}

export const services: Service[] = [
  {
    id: "pvc",
    slug: "pvc-stolarija",
    path: "/usluge/pvc-stolarija",
    title: "PVC stolarija",
    seoTitle: "PVC stolarija po meri | NV Mont",
    seoDescription:
      "Izrada i montaža PVC stolarije po meri — PVC prozori, ulazna i balkonska vrata, roletne i komarnici. NV Mont, Smederevska Palanka i cela Srbija.",
    image: pvcImage,
    imageAlt: "Zastakljena terasa sa braon PVC stolarijom i spoljnim roletnama",
    headline: "PVC stolarija po meri vašeg prostora.",
    description:
      "Prozori, vrata, roletne i komarnici izrađeni prema potrebama vašeg prostora.",
    projectCategories: ["pvc-stolarija"],
    categories: [
      { name: "PVC prozori", image: pvcWindowsImage },
      { name: "PVC vrata", image: pvcDoorsImage },
      { name: "Roletne", image: pvcShuttersImage },
      { name: "Komarnici", image: null },
    ],
    intro:
      "Pravi izbor stolarije čini vaš dom prijatnijim i funkcionalnijim. Zajedno biramo rešenje koje odgovara vašem prostoru, svakodnevnim potrebama i željama.",
  },
  {
    id: "ograde",
    slug: "ograde-kapije-gelenderi",
    path: "/usluge/ograde-kapije-gelenderi",
    title: "Ograde, kapije i gelenderi",
    seoTitle: "Aluminijumske i metalne ograde, kapije i gelenderi | NV Mont",
    seoDescription:
      "Aluminijumske i metalne ograde, klizne i dvokrilne kapije i gelenderi po meri. Kvalitetna izrada i montaža — NV Mont, Smederevska Palanka i cela Srbija.",
    image: gateImage,
    imageAlt:
      "Tamna klizna aluminijumska kapija sa horizontalnim letvicama na betonskom prilazu",
    headline: "Ograde i kapije koje spajaju sigurnost i estetiku.",
    description:
      "Aluminijumska i metalna rešenja koja spajaju funkcionalnost, sigurnost i estetiku.",
    projectCategories: ["ograde", "kapije", "gelenderi"],
    categories: [
      { name: "Aluminijumske ograde", image: aluminiumFenceImage },
      { name: "Metalne ograde", image: metalFenceImage },
      { name: "Aluminijumske kapije", image: aluminiumGateImage },
      { name: "Metalne kapije", image: null },
      { name: "Gelenderi", image: metalRailingImage },
    ],
    intro:
      "Pažljivo osmišljena ograda ili kapija zaokružuje izgled vašeg doma. Izrađujemo aluminijumska i metalna rešenja prilagođena prostoru i vašem načinu života.",
  },
  {
    id: "nadstresnice",
    slug: "nadstresnice",
    path: "/usluge/nadstresnice",
    title: "Nadstrešnice",
    seoTitle: "Izrada nadstrešnica po meri | NV Mont",
    seoDescription:
      "Izrada i montaža nadstrešnica po meri za terase, dvorišta i automobile. Funkcionalna i estetska rešenja — NV Mont, Smederevska Palanka i cela Srbija.",
    image: canopyImage,
    imageAlt:
      "Konzolna metalna nadstrešnica tamne konstrukcije postavljena na fasadu objekta",
    headline: "Funkcionalne nadstrešnice, izrađene po vašoj meri.",
    description:
      "Praktična i estetska rešenja za terase, dvorišta i parking prostore.",
    projectCategories: ["nadstresnice"],
    categories: [
      { name: "Nadstrešnice za automobile", image: null },
      { name: "Nadstrešnice za terase", image: canopyImage },
      { name: "Rešenja prema potrebama prostora", image: null },
    ],
    intro:
      "Pretvorite svoj spoljašnji prostor u mesto koje možete koristiti sa više udobnosti. Svaku nadstrešnicu osmišljavamo prema nameni, prostoru i vašim potrebama.",
  },
  {
    id: "konstrukcije",
    slug: "celicne-konstrukcije",
    path: "/usluge/celicne-konstrukcije",
    title: "Čelične konstrukcije",
    seoTitle: "Izrada čeličnih konstrukcija | NV Mont",
    seoDescription:
      "Izrada i montaža čeličnih konstrukcija manjih i srednjih gabarita po meri vašeg projekta. NV Mont, Smederevska Palanka i cela Srbija.",
    image: steelStructureSmallImage,
    imageAlt:
      "Čelična konstrukcija sa rešetkastim krovnim nosačima i limenim krovom na betonskoj ploči",
    headline: "Čelične konstrukcije prilagođene vašem projektu.",
    description: "Izrada i montaža čeličnih konstrukcija manjih gabarita.",
    projectCategories: ["celicne-konstrukcije"],
    categories: [
      { name: "Manje čelične konstrukcije", image: steelImage },
      { name: "Srednje čelične konstrukcije", image: steelStructureSmallImage },
      {
        name: "Čelične konstrukcije po meri vašeg prostora",
        image: steelStructureCustomImage,
      },
    ],
    intro:
      "Od početne ideje do završne montaže, pristupamo svakom projektu sa pažnjom. Izrađujemo čelične konstrukcije manjih gabarita u skladu sa dogovorenim zahtevima.",
  },
];
