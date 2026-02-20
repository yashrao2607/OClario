import Link from "next/link";
import { Github, Twitter, Linkedin } from "lucide-react";

const productLinks = [
    { label: "Features", href: "/#product" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Architecture", href: "/architecture" },
    { label: "Stealth Mode", href: "/stealth" },
    { label: "Pricing", href: "/pricing" },
    { label: "Download", href: "/#download" },
];

const resourceLinks = [
    { label: "Documentation", href: "#" },
    { label: "GitHub", href: "#" },
    { label: "Changelog", href: "#" },
    { label: "Security Overview", href: "#" },
    { label: "Roadmap", href: "#" },
];

const legalLinks = [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Contact", href: "/contact" },
];

const socialLinks = [
    { icon: Twitter, label: "X", href: "#" },
    { icon: Linkedin, label: "LinkedIn", href: "#" },
    { icon: Github, label: "GitHub", href: "#" },
];

export default function Footer() {
    return (
        <footer
            className="relative border-t"
            style={{
                background: "#0B0C0F",
                borderTopColor: "rgba(255,255,255,0.06)",
                paddingTop: "96px",
                paddingBottom: "64px",
            }}
        >
            {/* Subtle radial glow behind brand */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: "radial-gradient(circle at 20% 30%, rgba(107,140,255,0.08), transparent 60%)" }}
            />

            <div className="container-oc mx-auto relative">
                {/* 4 column grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-1">
                        <div className="font-display font-semibold text-oc-text text-[22px] tracking-tight-sm mb-1">
                            OClario
                        </div>
                        <div className="text-[10px] uppercase tracking-widest text-oc-muted opacity-60 mb-4">AI Interview Cracker</div>
                        <p className="text-sm text-oc-muted leading-relaxed mb-3" style={{ maxWidth: "200px" }}>
                            Real-time cognitive augmentation for technical interviews.
                        </p>
                        <p className="text-xs text-oc-muted opacity-50">
                            Built for engineers who prepare to win.
                        </p>
                    </div>

                    {/* Product */}
                    <div>
                        <p className="mono-label mb-5">Product</p>
                        <ul className="space-y-2.5">
                            {productLinks.map((l) => (
                                <li key={l.label}>
                                    <Link href={l.href} className="text-sm text-oc-muted hover:text-oc-accent transition-colors duration-150">
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <p className="mono-label mb-5">Resources</p>
                        <ul className="space-y-2.5">
                            {resourceLinks.map((l) => (
                                <li key={l.label}>
                                    <Link href={l.href} className="text-sm text-oc-muted hover:text-oc-accent transition-colors duration-150">
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal + Social */}
                    <div>
                        <p className="mono-label mb-5">Legal</p>
                        <ul className="space-y-2.5 mb-8">
                            {legalLinks.map((l) => (
                                <li key={l.label}>
                                    <Link href={l.href} className="text-sm text-oc-muted hover:text-oc-accent transition-colors duration-150">
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <div className="flex items-center gap-4">
                            {socialLinks.map(({ icon: Icon, label, href }) => (
                                <a
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    className="text-oc-muted opacity-50 hover:opacity-100 hover:text-oc-accent hover:-translate-y-0.5 transition-all duration-150"
                                >
                                    <Icon size={16} />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div
                    className="flex flex-col sm:flex-row items-center justify-between pt-6 gap-3"
                    style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
                >
                    <p className="text-xs text-oc-muted opacity-50">
                        © 2026 OClario. All rights reserved.
                    </p>
                    <p className="text-xs font-mono text-oc-muted opacity-40">
                        v1.0.0 Beta
                    </p>
                </div>
            </div>
        </footer>
    );
}
