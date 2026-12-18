export interface NavigationLink {
  label: string;
  href: string;
  children?: NavigationLink[];
}

export const navigationItems: NavigationLink[] = [
  {
    label: "Početna",
    href: "/",
  },
  {
    label: "Usluge",
    href: "/usluge",
    children: [
      {
        label: "PVC stolarija",
        href: "/usluge/pvc-stolarija",
      },
      {
        label: "Ograde, kapije i gelenderi",
        href: "/usluge/ograde-kapije-gelenderi",
      },
      {
        label: "Nadstrešnice",
        href: "/usluge/nadstresnice",
      },
      {
        label: "Čelične konstrukcije",
        href: "/usluge/celicne-konstrukcije",
      },
    ],
  },
  {
    label: "Galerija",
    href: "/galerija",
  },
  {
    label: "O nama",
    href: "/o-nama",
  },
  {
    label: "Kontakt",
    href: "/kontakt",
  },
];
