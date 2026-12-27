import { cva } from "class-variance-authority";

/** Apply to a link or a button, whichever the action really is. */
export const buttonStyles = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground hover:bg-foreground active:bg-foreground/90",
        outline:
          "border border-input bg-background/60 text-foreground hover:border-primary hover:text-primary active:bg-accent",
      },
      size: {
        default: "h-12 px-7 text-base",
        small: "h-11 px-5 text-sm",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);
