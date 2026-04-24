import React from "react";

export function Button({ children, className = "", variant = "default", asChild = false, ...props }) {
  const base = "inline-flex items-center justify-center font-medium transition";
  const style =
    variant === "outline"
      ? "border border-slate-300 bg-white text-slate-900 hover:bg-slate-50"
      : "bg-green-700 text-white hover:bg-green-800";

  const classes = `${base} ${style} ${className}`;

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      className: `${classes} ${children.props.className || ""}`,
      ...props,
    });
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}