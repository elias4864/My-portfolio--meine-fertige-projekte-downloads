"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Github, Gitlab, Linkedin, Gamepad2, ExternalLink } from "lucide-react";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";
import Logo from "@/components/common/Logo";

interface SocialLink {
    icon: React.ComponentType<{ size?: number }>;
    url: string;
    label: string;
}

interface NavItem {
    name: string;
    route: string;
    badge?: string;
}

type ArcadeGameKey = "sudoku" | "maze";

const ARCADE_GAMES: Record<
    ArcadeGameKey,
    {
        title: string;
        subtitle: string;
        embedSrc: string;
        aspectClass: string;
        controls: string;
    }
> = {
    sudoku: {
        title: "Sudoku",
        subtitle: "Pygame & Web-Port – Zahlen eintragen oder Solver nutzen",
        embedSrc: "https://arcadecode.arcadecode.workers.dev/games/sudoku/index.html",
        aspectClass: "aspect-[5/6] max-w-[540px]",
        controls: "Maus: Feld wählen · 1–9: Zahl · Enter: Lösen · R: Leeren · D: Reset",
    },
    maze: {
        title: "Maze Hunters",
        subtitle: "Pygame & Web-Port – Finde den Ausgang und entkomme dem Hunter",
        embedSrc: "https://arcadecode.arcadecode.workers.dev/games/maze/build/web/index.html",
        aspectClass: "aspect-[5/4] max-w-[820px]",
        controls: "P1: Pfeiltasten · P2: WASD · P: Hunter anzeigen",
    },
};

const Navbar: React.FC = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [arcadeModalOpen, setArcadeModalOpen] = useState(false);
    const [activeGame, setActiveGame] = useState<ArcadeGameKey>("sudoku");
    const [latestArcadeTag, setLatestArcadeTag] = useState<string>("v1.0.1");

    const pathname = usePathname();

    // Aktuellstes Release-Tag für das Navbar-Badge laden
    useEffect(() => {
        const token = process.env.NEXT_PUBLIC_GITHUB_TOKEN;
        const headers: HeadersInit = token ? { Authorization: `token ${token}` } : {};

        fetch("https://api.github.com/repos/elias4864/Simple-Sudoku-Pygame/releases/latest", {
            headers,
        })
            .then((res) => (res.ok ? res.json() : null))
            .then((data) => {
                if (data?.tag_name) {
                    setLatestArcadeTag(data.tag_name);
                }
            })
            .catch(() => {
                // Fallback "v1.0.1" bleibt aktiv
            });
    }, []);

    const navItems: NavItem[] = useMemo(
        () => [
            { name: "Home", route: "/" },
            { name: "About", route: "/about" },
            { name: "Projects", route: "/projects" },
            { name: "Pygame / Arcade", route: "/arcadecode", badge: latestArcadeTag },
            { name: "Contact", route: "/contact" },
        ],
        [latestArcadeTag]
    );

    const socialLinks: SocialLink[] = useMemo(
        () => [
            { icon: Github, url: "https://github.com/elias4864", label: "GitHub" },
            { icon: Gitlab, url: "https://gitlab.com/elias4864", label: "GitLab" },
            {
                icon: Linkedin,
                url: "https://www.linkedin.com/in/elias-jorin-ursin-kaiser-646638371/",
                label: "LinkedIn",
            },
        ],
        []
    );

    const isActive = useCallback(
        (route: string) => {
            if (route === "/") return pathname === "/";
            return pathname === route || pathname?.startsWith(`${route}/`);
        },
        [pathname]
    );

    // Body-Scroll sperren bei offenem Mobile-Drawer oder Arcade-Modal
    useEffect(() => {
        const locked = menuOpen || arcadeModalOpen;
        document.body.style.overflow = locked ? "hidden" : "auto";
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [menuOpen, arcadeModalOpen]);

    const reduceMotion = useMemo(() => {
        if (typeof window === "undefined") return false;
        return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }, []);

    const openArcadeModal = (game: ArcadeGameKey = "sudoku") => {
        setActiveGame(game);
        setMenuOpen(false);
        setArcadeModalOpen(true);
    };

    return (
        <>
            <header className="top-4 left-0 right-0 pt-2 z-50 py-0">
                <div className="w-full max-w-4xl mx-auto font-geist">
                    {/* Desktop Navbar */}
                    <motion.div
                        initial={reduceMotion ? false : { opacity: 0, y: -20 }}
                        animate={reduceMotion ? false : { opacity: 1, y: 0 }}
                        className="backdrop-blur-sm flex items-center justify-between border border-primary/30 bg-base-200 text-base-content px-4 py-3 rounded-lg shadow-lg transition-shadow duration-300"
                    >
                        <Logo />

                        {/* Desktop Navigation */}
                        <ul className="hidden md:flex items-center gap-x-4 text-xs sm:text-sm tracking-wide flex-1 justify-center flex-wrap">
                            {navItems.map((item) => (
                                <li key={item.route}>
                                    <Link
                                        href={item.route}
                                        className={`inline-flex items-center gap-1.5 cursor-pointer rounded-lg transition hover:text-primary ${
                                            isActive(item.route)
                                                ? "underline underline-offset-6 decoration-wavy decoration-2 decoration-primary"
                                                : ""
                                        }`}
                                    >
                                        <span>{item.name}</span>
                                        {item.badge && (
                                            <span className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-primary/15 text-primary border border-primary/30 no-underline">
                        {item.badge}
                      </span>
                                        )}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        {/* Quick Play + Social + ThemeToggle */}
                        <div className="hidden md:flex items-center gap-1 ml-0">
                            <button
                                type="button"
                                onClick={() => openArcadeModal("sudoku")}
                                title="ArcadeCode (Pygame) direkt testen"
                                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 mr-1 rounded-lg text-xs font-medium border border-primary/40 bg-primary/10 hover:bg-primary/20 text-primary transition cursor-pointer"
                            >
                                <Gamepad2 size={15} />
                                <span>Play</span>
                            </button>

                            {socialLinks.map((link) => {
                                const Icon = link.icon;
                                return (
                                    <motion.a
                                        key={link.label}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={link.label}
                                        className="p-2 rounded-lg hover:text-primary hover:rotate-12 transition"
                                    >
                                        <Icon size={18} />
                                    </motion.a>
                                );
                            })}

                            <div className="ml-2 pl-2 border-l border-primary/30">
                                <ThemeToggle />
                            </div>
                        </div>

                        {/* Mobile Icons */}
                        <div className="flex items-center gap-2 md:hidden">
                            <button
                                type="button"
                                onClick={() => openArcadeModal("sudoku")}
                                aria-label="ArcadeCode öffnen"
                                className="p-2 rounded-lg border border-primary/30 text-primary hover:bg-primary/10"
                            >
                                <Gamepad2 size={17} />
                            </button>
                            <ThemeToggle />
                            {!menuOpen && (
                                <motion.button
                                    onClick={() => setMenuOpen(true)}
                                    aria-label="Menü öffnen"
                                    whileHover={reduceMotion ? {} : { scale: 1.05 }}
                                    className="p-2 rounded-full hover:bg-base-200/30"
                                >
                                    <Menu size={18} />
                                </motion.button>
                            )}
                        </div>
                    </motion.div>

                    {/* MOBILE DRAWER */}
                    <AnimatePresence>
                        {menuOpen && (
                            <>
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="fixed inset-0 z-20 md:hidden bg-black/20 backdrop-blur-sm"
                                    onClick={() => setMenuOpen(false)}
                                />

                                <motion.div
                                    initial={{ x: "-100%" }}
                                    animate={{ x: 0 }}
                                    exit={{ x: "-100%" }}
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    className="fixed top-0 left-0 h-full w-full max-w-[75%] bg-base-200 text-base-content z-50 shadow-2xl flex flex-col justify-between px-6 py-4 rounded-r-lg border-r border-t border-b border-primary/30"
                                >
                                    <div className="flex items-center justify-between px-5 py-4 border-b border-primary/30">
                                        <Logo />
                                        <button
                                            onClick={() => setMenuOpen(false)}
                                            aria-label="Close menu"
                                            className="p-1 rounded-lg hover:scale-110 bg-base-200 text-red-500 shadow-md hover:bg-primary/20 transition-all duration-200"
                                        >
                                            <X size={18} />
                                        </button>
                                    </div>

                                    <ul className="flex-1 flex flex-col gap-2 mt-4">
                                        {navItems.map((item) => (
                                            <li key={item.route}>
                                                <Link
                                                    href={item.route}
                                                    onClick={() => setMenuOpen(false)}
                                                    className="flex items-center justify-between w-full px-4 py-3 rounded-lg text-base font-medium hover:bg-primary/10 hover:text-primary transition"
                                                >
                                                    <span>{item.name}</span>
                                                    {item.badge && (
                                                        <span className="px-2 py-0.5 text-xs font-mono rounded bg-primary/15 text-primary border border-primary/30">
                              {item.badge}
                            </span>
                                                    )}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="px-5 py-4 border-t border-primary/30 flex items-center gap-3 justify-center">
                                        {socialLinks.map((link) => {
                                            const Icon = link.icon;
                                            return (
                                                <a
                                                    key={link.label}
                                                    href={link.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    aria-label={link.label}
                                                    className="p-2 rounded-full hover:text-primary hover:bg-base-300/30 transition"
                                                >
                                                    <Icon size={18} />
                                                </a>
                                            );
                                        })}
                                    </div>
                                </motion.div>
                            </>
                        )}
                    </AnimatePresence>
                </div>
            </header>

            {/* ArcadeCode / Pygame Embed-Modal */}
            <AnimatePresence>
                {arcadeModalOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
                        onClick={() => setArcadeModalOpen(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.96, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.96, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-4xl rounded-xl border border-primary/40 bg-base-200 text-base-content shadow-2xl overflow-hidden"
                        >
                            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-primary/25">
                                <div>
                                    <h2 className="text-base font-bold">
                                        ArcadeCode (OneShot) – {ARCADE_GAMES[activeGame].title}
                                    </h2>
                                    <p className="text-xs opacity-75">{ARCADE_GAMES[activeGame].subtitle}</p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setActiveGame("sudoku")}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${
                                            activeGame === "sudoku"
                                                ? "border-primary bg-primary/20 text-primary"
                                                : "border-primary/20 hover:bg-primary/10"
                                        }`}
                                    >
                                        Sudoku
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setActiveGame("maze")}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${
                                            activeGame === "maze"
                                                ? "border-primary bg-primary/20 text-primary"
                                                : "border-primary/20 hover:bg-primary/10"
                                        }`}
                                    >
                                        Maze Hunters
                                    </button>
                                    <a
                                        href="https://github.com/elias4864/Simple-Sudoku-Pygame"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs border border-primary/25 hover:text-primary"
                                    >
                                        <span>Repo</span>
                                        <ExternalLink size={13} />
                                    </a>
                                    <button
                                        type="button"
                                        onClick={() => setArcadeModalOpen(false)}
                                        aria-label="Schliessen"
                                        className="p-1.5 rounded-lg hover:bg-primary/15 text-red-400 cursor-pointer"
                                    >
                                        <X size={18} />
                                    </button>
                                </div>
                            </div>

                            <div className="p-4 bg-black/50 flex flex-col items-center">
                                <iframe
                                    key={activeGame}
                                    src={ARCADE_GAMES[activeGame].embedSrc}
                                    title={ARCADE_GAMES[activeGame].title}
                                    className={`w-full ${ARCADE_GAMES[activeGame].aspectClass} rounded-lg border border-primary/30 bg-[#050505]`}
                                    allow="fullscreen"
                                    allowFullScreen
                                />
                                <p className="mt-3 text-xs opacity-75 text-center">
                                    {ARCADE_GAMES[activeGame].controls} ·{" "}
                                    <a
                                        href="https://github.com/elias4864/Simple-Sudoku-Pygame/archive/refs/heads/main.zip"
                                        className="underline text-primary"
                                    >
                                        Source ZIP (Pygame lokal)
                                    </a>
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;