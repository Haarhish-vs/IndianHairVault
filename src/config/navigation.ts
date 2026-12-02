export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
  children?: { label: string; href: string }[];
}

export const navigationConfig: { main: NavItem[]; quickLinks: NavItem[] } = {
  main: [
    { label: "Home", href: "/" },
    {
      label: "Collections",
      href: "/collections",
      hasDropdown: true,
      children: [
        { label: "All Collections", href: "/collections" },
        { label: "Single Drawn Hair", href: "/#single-drawn" },
        { label: "Double Drawn Hair", href: "/#double-drawn" },
      ],
    },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "Collections", href: "/collections" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
};
