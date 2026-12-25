import Link from "next/link";

type ButtonProps = {
  href: string;
  variant?: "primary" | "secondary" | "accent";
  className?: string;
  children: React.ReactNode;
};

const variantStyles = {
  primary: "bg-accent text-[#141708] hover:brightness-90",
  secondary: "border border-line text-ink hover:border-ink",
  accent: "bg-accent text-[#141708] hover:brightness-90",
};

export function Button({ href, variant = "primary", className = "", children }: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex h-11 items-center justify-center rounded-md px-6 text-[15px] font-medium transition-colors duration-200 ${variantStyles[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
