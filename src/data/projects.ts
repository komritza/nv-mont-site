import pvcAluminiumFenceImage from "../assets/projects/pvc-i-aluminijumska-ograda.jpg";
import metalRailingImage from "../assets/projects/metalni-gelenderi.jpg";
import metalFenceImage from "../assets/projects/metalna-ograda.jpg";
import aluminiumGateImage from "../assets/projects/aluminijumska-kapija-1.jpg";
import aluminiumFenceImage from "../assets/projects/aluminijumska-ograda.jpg";

export interface Project {
  id: string;
  label: string;
  image: ImageMetadata;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "metalni-gelenderi",
    label: "Metalni gelenderi",
    image: metalRailingImage,
    featured: true,
  },
  {
    id: "aluminijumska-ograda",
    label: "Aluminijumska ograda",
    image: aluminiumFenceImage,
    featured: true,
  },
  {
    id: "pvc-i-aluminijumska-ograda",
    label: "PVC i aluminijumska ograda",
    image: pvcAluminiumFenceImage,
    featured: true,
  },

  {
    id: "metalna-ograda",
    label: "Metalna ograda",
    image: metalFenceImage,
    featured: true,
  },
  {
    id: "aluminijumska-kapija-1",
    label: "Aluminijumska kapija",
    image: aluminiumGateImage,
    featured: true,
  },
];
