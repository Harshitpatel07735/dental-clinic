"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";

export default function Breadcrumbs() {
    const pathname = usePathname();
    if (pathname === "/") return null;

    const segments = pathname.split("/").filter(Boolean);

    const crumbs = segments.map((seg, i) => {
        const href = "/" + segments.slice(0, i + 1).join("/");
        const label = seg
            .replace(/-/g, " ")
            .replace(/\b\w/g, (c) => c.toUpperCase());
        return { href, label };
    });

    return (
        <nav aria-label="Breadcrumb" className="py-4">
            <ol className="flex items-center gap-1 text-sm flex-wrap">
                <li>
                    <Link
                        href="/"
                        className="flex items-center gap-1 text-gray-400 hover:text-primary transition-colors"
                    >
                        <Home size={14} />
                        <span>Home</span>
                    </Link>
                </li>
                {crumbs.map((crumb, i) => (
                    <li key={crumb.href} className="flex items-center gap-1">
                        <ChevronRight size={14} className="text-gray-300" />
                        {i === crumbs.length - 1 ? (
                            <span className="text-primary font-medium">{crumb.label}</span>
                        ) : (
                            <Link
                                href={crumb.href}
                                className="text-gray-400 hover:text-primary transition-colors"
                            >
                                {crumb.label}
                            </Link>
                        )}
                    </li>
                ))}
            </ol>
        </nav>
    );
}
