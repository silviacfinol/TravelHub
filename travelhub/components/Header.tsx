'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLink = {
    label: string;
    href: string;
}

const navLinks: NavLink[] = [
    {label: "Home", href: "/"},
    {label: "Destinations", href: "/destinations"},
    {label: "About", href: "/about"}
];

export default function Header() {
    const pathname = usePathname();
    return (
        <header className="header">
            <h1>TravelHub</h1>
            <nav>
                {navLinks.map((link) => (
                    <Link 
                        key={link.href} 
                        href={link.href} 
                        className={pathname === link.href ? "active" : ""}
                        aria-current={pathname === link.href ? "page" : undefined}
                    >
                        {link.label}
                    </Link>
                ))}
            </nav>
        </header>
    )

}