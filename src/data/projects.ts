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
    category: "ograde",
    image: aluminiumFenceImage,
    featured: true,
  },
  {
    id: "pvc-i-aluminijumska-ograda",
    label: "PVC i aluminijumska ograda",
    category: "ograde",
    image: pvcAluminiumFenceImage,
    featured: true,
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
    category: "kapije",
    image: aluminiumGateImage,
    featured: true,
  },
  {
    id: "pvc-stolarija",
    label: "PVC stolarija",
    category: "pvc-stolarija",
    image: pvcJoineryImage,
    featured: false,
  },
  {
    id: "pvc-stolarija-1",
    label: "PVC stolarija",
    category: "pvc-stolarija",
    image: pvcJoineryAltImage,
    featured: false,
  },
  {
    id: "aluminijumska-kapija",
    label: "Aluminijumska kapija",
    category: "kapije",
    image: aluminiumGateAltImage,
    featured: false,
  },
  {
    id: "nadstresnica",
    label: "Nadstrešnica",
    category: "nadstresnice",
    image: canopyImage,
    featured: false,
  },
  {
    id: "celicna-konstrukcija",
    label: "Čelična konstrukcija",
    category: "celicne-konstrukcije",
    image: steelStructureImage,
    featured: false,
  },
];
