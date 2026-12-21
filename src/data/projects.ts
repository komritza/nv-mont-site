import pvcAluminiumFenceImage from "../assets/projects/pvc-i-aluminijumska-ograda.jpg";
import metalRailingImage from "../assets/projects/metalni-gelenderi.jpg";
import metalFenceImage from "../assets/projects/metalna-ograda.jpg";
import aluminiumGateImage from "../assets/projects/aluminijumska-kapija-1.jpg";
import aluminiumFenceImage from "../assets/projects/aluminijumska-ograda.jpg";
import pvcJoineryImage from "../assets/projects/pvc-stolarija.jpg";
import pvcJoineryAltImage from "../assets/projects/pvc-stolarija-1.jpg";
import aluminiumGateAltImage from "../assets/projects/aluminijumska-kapija.jpg";
import canopyImage from "../assets/projects/nadstresnica.jpg";
import steelStructureImage from "../assets/projects/celicna-konstrukcija.jpg";
import pvcShuttersImage from "../assets/projects/pvc-stolarija-roletne.jpg";
import pvcDoorImage from "../assets/projects/pvc-stolarija-vrata.jpg";
import pvcDoorAltImage from "../assets/projects/pvc-stolarija-vrata-1.jpg";
import pvcTerraceDoorImage from "../assets/projects/pvc-stolarija-vrata-2.jpg";
import pvcAnthraciteDoorImage from "../assets/projects/pvc-stolarija-vrata-3.jpg";
import aluminiumFenceAltImage from "../assets/projects/aluminijumska-ograda-2.jpg";
import aluminiumSlidingGateImage from "../assets/projects/aluminijumska-ograda-1.jpg";
import metalSlidingGateImage from "../assets/projects/metalna-ograda-1.jpg";
import aluminiumWoodGateImage from "../assets/projects/aluminijumska-kapija-3.jpg";
import aluminiumDoubleGateImage from "../assets/projects/aluminijumska-kapija-4.jpg";
import metalRailingModernImage from "../assets/projects/metalni-gelenderi-1.jpg";
import metalRailingWoodHandrailImage from "../assets/projects/metalni-gelenderi-2.jpg";
import steelStructureAltImage from "../assets/projects/celicna-konstrukcija-1.jpg";
import steelStructureParkingImage from "../assets/projects/celicna-konstrukcija-2.jpg";

export type ProjectCategory =
  | "pvc-stolarija"
  | "ograde"
  | "kapije"
  | "gelenderi"
  | "nadstresnice"
  | "celicne-konstrukcije";

export type GalleryCategorySlug = "sve" | ProjectCategory;

export interface GalleryCategory {
  slug: GalleryCategorySlug;
  label: string;
}

export const galleryCategories: GalleryCategory[] = [
  { slug: "sve", label: "Sve" },
  { slug: "pvc-stolarija", label: "PVC stolarija" },
  { slug: "ograde", label: "Ograde" },
  { slug: "kapije", label: "Kapije" },
  { slug: "gelenderi", label: "Gelenderi" },
  { slug: "nadstresnice", label: "Nadstrešnice" },
  { slug: "celicne-konstrukcije", label: "Čelične konstrukcije" },
];

export interface Project {
  id: string;
  label: string;
  alt?: string;
  category: ProjectCategory;
  image: ImageMetadata;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "metalni-gelenderi",
    label: "Metalni gelenderi",
    category: "gelenderi",
    image: metalRailingImage,
    featured: true,
  },
  {
    id: "aluminijumska-ograda",
    label: "Aluminijumska ograda",
    alt: "Tamnosiva aluminijumska ograda i kapija sa dekorativnim geometrijskim izrezima između kamenih stubova",
    category: "ograde",
    image: aluminiumFenceImage,
    featured: false,
  },
  {
    id: "pvc-i-aluminijumska-ograda",
    label: "PVC i aluminijumska ograda",
    category: "ograde",
    image: pvcAluminiumFenceImage,
    featured: false,
  },
  {
    id: "metalna-ograda",
    label: "Metalna ograda",
    category: "ograde",
    image: metalFenceImage,
    featured: true,
  },
  {
    id: "aluminijumska-kapija-1",
    label: "Aluminijumska kapija",
    alt: "Tamnosiva dvokrilna aluminijumska kapija sa horizontalnim letvicama između zidanih stubova",
    category: "kapije",
    image: aluminiumGateImage,
    featured: true,
  },
  {
    id: "pvc-stolarija",
    label: "PVC stolarija",
    alt: "Zastakljena terasa sa braon PVC stolarijom i spoljnim roletnama",
    category: "pvc-stolarija",
    image: pvcJoineryImage,
    featured: true,
  },
  {
    id: "pvc-stolarija-1",
    label: "PVC stolarija",
    alt: "Beli PVC prozori, balkonska vrata i roletne ugrađeni na kući u izgradnji",
    category: "pvc-stolarija",
    image: pvcJoineryAltImage,
    featured: false,
  },
  {
    id: "aluminijumska-kapija",
    label: "Aluminijumska kapija",
    alt: "Tamna klizna aluminijumska kapija sa horizontalnim letvicama na betonskom prilazu",
    category: "kapije",
    image: aluminiumGateAltImage,
    featured: false,
  },
  {
    id: "nadstresnica",
    label: "Nadstrešnica",
    alt: "Konzolna metalna nadstrešnica tamne konstrukcije postavljena na fasadu objekta",
    category: "nadstresnice",
    image: canopyImage,
    featured: false,
  },
  {
    id: "celicna-konstrukcija",
    label: "Čelična konstrukcija",
    alt: "Tamna čelična konstrukcija sa dvovodnim krovom iznad kamenog prilaza u dvorištu",
    category: "celicne-konstrukcije",
    image: steelStructureImage,
    featured: false,
  },
  {
    id: "pvc-stolarija-roletne",
    label: "PVC stolarija sa roletnama",
    category: "pvc-stolarija",
    image: pvcShuttersImage,
    featured: false,
  },
  {
    id: "pvc-stolarija-vrata",
    label: "PVC ulazna vrata",
    category: "pvc-stolarija",
    image: pvcDoorImage,
    featured: false,
  },
  {
    id: "pvc-stolarija-vrata-1",
    label: "PVC ulazna vrata sa staklenim detaljima",
    category: "pvc-stolarija",
    image: pvcDoorAltImage,
    featured: false,
  },
  {
    id: "pvc-stolarija-vrata-2",
    label: "Antracit PVC balkonska vrata i prozori",
    category: "pvc-stolarija",
    image: pvcTerraceDoorImage,
    featured: false,
  },
  {
    id: "pvc-stolarija-vrata-3",
    label: "Antracit PVC ulazna vrata",
    category: "pvc-stolarija",
    image: pvcAnthraciteDoorImage,
    featured: false,
  },
  {
    id: "aluminijumska-ograda-2",
    label: "Aluminijumska ograda",
    alt: "Tamna aluminijumska ograda sa horizontalnim letvicama između kamenih stubova",
    category: "ograde",
    image: aluminiumFenceAltImage,
    featured: true,
  },
  {
    id: "aluminijumska-klizna-kapija",
    label: "Aluminijumska klizna kapija",
    category: "kapije",
    image: aluminiumSlidingGateImage,
    featured: false,
  },
  {
    id: "metalna-klizna-kapija",
    label: "Metalna klizna kapija",
    category: "kapije",
    image: metalSlidingGateImage,
    featured: false,
  },
  {
    id: "aluminijumska-kapija-3",
    label: "Aluminijumska klizna kapija u dekoru drveta",
    category: "kapije",
    image: aluminiumWoodGateImage,
    featured: false,
  },
  {
    id: "aluminijumska-kapija-4",
    label: "Aluminijumska dvokrilna kapija",
    category: "kapije",
    image: aluminiumDoubleGateImage,
    featured: false,
  },
  {
    id: "metalni-gelenderi-1",
    label: "Moderni metalni gelenderi",
    category: "gelenderi",
    image: metalRailingModernImage,
    featured: false,
  },
  {
    id: "metalni-gelenderi-2",
    label: "Metalni gelenderi sa drvenim rukohvatom",
    category: "gelenderi",
    image: metalRailingWoodHandrailImage,
    featured: false,
  },
  {
    id: "celicna-konstrukcija-1",
    label: "Čelična konstrukcija",
    alt: "Čelična konstrukcija sa rešetkastim krovnim nosačima i limenim krovom na betonskoj ploči",
    category: "celicne-konstrukcije",
    image: steelStructureAltImage,
    featured: false,
  },
  {
    id: "celicna-konstrukcija-2",
    label: "Čelična konstrukcija za parking",
    category: "celicne-konstrukcije",
    image: steelStructureParkingImage,
    featured: false,
  },
];

export function getProjectsByCategories(
  categories: ProjectCategory[],
): Project[] {
  return projects.filter((project) => categories.includes(project.category));
}
