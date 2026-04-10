// This component is a reusable button that can be used throughout the dashboard.
const baseStyles =
  "inline-flex min-h-[40px] min-w-[88px] items-center justify-center rounded-[12px] px-5 text-[13px] font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  primary:
    "bg-[var(--theme-primary)] text-white shadow-[0_10px_24px_rgba(139,30,63,0.18)] hover:bg-[var(--theme-primary-strong)]",
  secondary:
    "border border-[var(--theme-border-strong)] bg-white text-[var(--theme-primary)] hover:bg-[var(--theme-primary-soft)]",
  dangerGhost: "bg-transparent text-[#d14343] hover:text-[#b52f2f]",
};

function Button({
  type = "button",
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  return (
    <button
      type={type}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
