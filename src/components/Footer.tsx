export function Footer() {
    return (
        <footer className="bg-black border-t border-white/10 py-8">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-white/40 text-sm">
                        2024 InvestorDeck. All rights reserved.
                    </p>

                    <nav className="flex items-center gap-6">
                        <a
                            href="#"
                            className="text-white/40 hover:text-white text-sm transition-colors"
                        >
                            Privacy
                        </a>
                        <a
                            href="#"
                            className="text-white/40 hover:text-white text-sm transition-colors"
                        >
                            Terms
                        </a>
                        <a
                            href="#"
                            className="text-white/40 hover:text-white text-sm transition-colors"
                        >
                            Contact
                        </a>
                    </nav>
                </div>
            </div>
        </footer>
    );
}
