import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { iconPaths } from "./paths.js";
export { iconPaths, iconNames, isIconName } from "./paths.js";
/** Inline SVG stroke icon (24x24, currentColor). Server- and client-safe, decorative by default. */
export function Icon({ name, size = 20, className, strokeWidth = 1.8, title }) {
    return (_jsxs("svg", { className: className ? `af-ico ${className}` : "af-ico", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: strokeWidth, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": title ? undefined : true, role: title ? "img" : undefined, focusable: "false", children: [title ? _jsx("title", { children: title }) : null, _jsx("path", { d: iconPaths[name] })] }));
}
export default Icon;
