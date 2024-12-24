import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import * as React from "react";

import { cn } from "~/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        xl: "h-12 rounded-md px-8",
        icon: "size-9",
      },
      variant: {
        primary:
          "rounded-full bg-blue-500 text-background shadow-sm hover:bg-blue-600",
        primaryDark: "rounded-md bg-blue-950 text-blue-500 shadow-sm",
        default:
          "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline:
          "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        outlineTransparent:
          "border border-blue-500 bg-transparent text-blue-500 shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        positive:
          "rounded-full bg-green-600 text-primary-foreground shadow-sm hover:bg-green-600/80",
        negative:
          "rounded-full bg-red-600 text-primary-foreground shadow-sm hover:bg-red-600/80",
        lightBlue:
          "rounded-full bg-blue-100 text-sm text-blue-500 !ring-blue-300 hover:bg-blue-200",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        transparent: "bg-transparent",
        link: "text-primary underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading, ...props }, ref) => {
    return (
      <button
        className={cn(
          buttonVariants({ variant, size, className }),
          loading && "pointer-events-none",
        )}
        ref={ref}
        {...props}
      >
        {loading && (
          <Loader2 className={"mr-2 size-3.5 animate-spin"} strokeWidth={2} />
        )}

        {props.children}
      </button>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
