import * as React from "react";
import { cn } from "../../lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "rounded-xl bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/20",
        className
      )}
      {...props}
    />
  )
);

Button.displayName = "Button";