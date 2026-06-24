import Link from "next/link";

type ButtonVariant = "primary" | "gold" | "outline" | "ghost";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-cinnabar hover:bg-cinnabar-light text-white shadow-lg shadow-cinnabar/25 hover:shadow-cinnabar/40",
  gold: "bg-gold-dark hover:bg-gold text-ink font-medium",
  outline:
    "border border-gold/40 text-cream hover:border-gold hover:text-gold",
  ghost: "text-cream/60 hover:text-cream",
};

export function Button({
  children,
  variant = "primary",
  href,
  onClick,
  className = "",
  type = "button",
  disabled = false,
}: {
  children: React.ReactNode;
  variant?: ButtonVariant;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed";

  if (href) {
    return (
      <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
