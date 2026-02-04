"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import { resourceRoutes, resources } from "../data/resources";
import { useTheme } from "./useTheme";

type DashboardShellProps = {
    children: ReactNode;
};

export default function DashboardShell({ children }: DashboardShellProps) {
    const pathname = usePathname();
    const { theme, toggleTheme } = useTheme();

    return (
        <div className="app-shell dashboard-layout">
            <aside className="dashboard-sidebar">
                <div className="sidebar-header">
                    <p className="text-xs uppercase tracking-[0.3em] text-muted">Webelec SaaS</p>
                    <h2 className="text-lg font-semibold text-primary">Dashboard</h2>
                </div>
                <nav className="sidebar-nav">
                    <Link
                        href="/dashboard"
                        className={`nav-link ${pathname === "/dashboard" ? "active" : ""}`}
                    >
                        Vue d’ensemble
                    </Link>
                    {resources.map((resource) => {
                        const href = `/dashboard/${resourceRoutes[resource.key]}`;
                        const isActive = pathname === href;
                        return (
                            <Link
                                key={resource.key}
                                href={href}
                                className={`nav-link ${isActive ? "active" : ""}`}
                            >
                                {resource.title}
                            </Link>
                        );
                    })}
                </nav>
                <div className="sidebar-footer" />
            </aside>

            <div className="dashboard-content">
                <header className="dashboard-topbar">
                    <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-muted">Mode local</p>
                        <h1 className="text-2xl font-semibold text-primary">Pilotage Webelec</h1>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="rounded-full border border-soft bg-surface px-4 py-2 text-sm text-muted">
                            CRUD mémoire · Démo
                        </div>
                        <button
                            onClick={toggleTheme}
                            className="theme-toggle"
                            aria-label="Basculer le thème"
                        >
                            {theme === "light" ? "🌙" : "☀️"}
                        </button>
                    </div>
                </header>
                <main className="dashboard-main">{children}</main>
            </div>
        </div>
    );
}
