export function Logo({ className = '' }: { className?: string }) {
    return (
        <div className={`flex items-center gap-3 ${className}`}>
            {/* Placeholder white SVG logo block */}
            <svg
                width="40"
                height="40"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="flex-shrink-0"
            >
                <rect width="40" height="40" rx="8" fill="white" />
                <path
                    d="M12 20L18 26L28 14"
                    stroke="black"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
            <span className="text-xl font-semibold text-white tracking-tight">
                InvestorDeck
            </span>
        </div>
    );
}
