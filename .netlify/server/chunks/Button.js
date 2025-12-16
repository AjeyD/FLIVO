import { y as attr, w as attr_class, z as stringify } from "./index.js";
function Button($$renderer, $$props) {
  let {
    variant = "primary",
    size = "md",
    href,
    disabled = false,
    fullWidth = false,
    class: className = "",
    onclick,
    children
  } = $$props;
  const baseStyles = "group inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0d0d] relative overflow-hidden";
  const variantStyles = {
    primary: "bg-gradient-to-r from-[#7a9b3d] to-[#6a8734] hover:from-[#8fb04a] hover:to-[#7a9b3d] text-white focus-visible:ring-[#7a9b3d] shadow-lg shadow-[#7a9b3d]/20 hover:shadow-[#7a9b3d]/40 hover:scale-105",
    secondary: "bg-gradient-to-r from-[#c84d2a] to-[#a03d20] hover:from-[#d96040] hover:to-[#c84d2a] text-white focus-visible:ring-[#c84d2a] shadow-lg shadow-[#c84d2a]/20 hover:shadow-[#c84d2a]/40 hover:scale-105",
    outline: "border-2 border-[#7a9b3d] text-[#7a9b3d] hover:bg-[#7a9b3d]/10 hover:border-[#8fb04a] focus-visible:ring-[#7a9b3d] hover:scale-105",
    ghost: "text-[#b0b0b0] hover:text-[#7a9b3d] hover:bg-white/5 focus-visible:ring-[#7a9b3d]"
  };
  const sizeStyles = {
    sm: "px-5 py-2.5 text-sm",
    md: "px-7 py-3 text-base",
    lg: "px-9 py-4 text-lg"
  };
  const disabledStyles = "opacity-50 cursor-not-allowed hover:scale-100 hover:shadow-none from-[#4a4a4a] to-[#3a3a3a]";
  if (href && !disabled) {
    $$renderer.push("<!--[-->");
    $$renderer.push(`<a${attr("href", href)}${attr_class(`${stringify(baseStyles)} ${stringify(variantStyles[variant])} ${stringify(sizeStyles[size])} ${stringify(fullWidth ? "w-full" : "")} ${stringify(className)}`)}><span class="relative z-10 flex items-center gap-2">`);
    children($$renderer);
    $$renderer.push(`<!----></span></a>`);
  } else {
    $$renderer.push("<!--[!-->");
    $$renderer.push(`<button${attr("disabled", disabled, true)}${attr_class(`${stringify(baseStyles)} ${stringify(variantStyles[variant])} ${stringify(sizeStyles[size])} ${stringify(disabled ? disabledStyles : "")} ${stringify(fullWidth ? "w-full" : "")} ${stringify(className)}`)}><span class="relative z-10 flex items-center gap-2">`);
    children($$renderer);
    $$renderer.push(`<!----></span></button>`);
  }
  $$renderer.push(`<!--]-->`);
}
export {
  Button as B
};
