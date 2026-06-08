import { Slot } from "@radix-ui/react-slot";
import clsx from "clsx";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  asChild?: boolean;
};

const variants = {
  primary: "bg-[linear-gradient(135deg,#FF2E63_0%,#C10D46_100%)] text-white shadow-lg shadow-[#FF2E63]/25 hover:brightness-110",
  secondary: "bg-white text-[#1A0033] border border-[#ece7f5] hover:bg-[#f7f2ff]",
  ghost: "text-white hover:text-white/80",
};

const Button = ({ variant = "primary", asChild, className, children, ...props }: ButtonProps) => {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#FF2E63]/40",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </Comp>
  );
};

export { Button };
