import Link from "next/link";

type NavItem = {
  href: string;
  text: string;
};

export default function Navbar() {
  return (
    <nav className="fixed flex flex-row items-center justify-center w-full h-auto py-2 px-15 gap-8 bg-black z-50">
      {navItems.map(({ href, text }) => (
        <NavbarButton key={href} href={href} text={text}></NavbarButton>
      ))}
    </nav>
  );
}

function NavbarButton({ href, text }: NavItem) {
  return (
    <Link href={href}>
      <div className="px-4 py-2 border-b border-b-white ">
        <p className="text-xl text-white">{text}</p>
      </div>
    </Link>
  );
}

{
  /*Add new navbar items here*/
}
export const navItems: NavItem[] = [
  {
    href: "/dashboard",
    text: "Dashboard",
  },
  {
    href: "/map",
    text: "Map",
  },
  {
    href: "/pay-rent",
    text: "Pay Rent",
  },
  {
    href: "/about",
    text: "About",
  },
  {
    href: "/profile",
    text: "Profile",
  },

  {
    href: "/",
    text: "Logout",
  },
];
