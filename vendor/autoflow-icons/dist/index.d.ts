import { type IconName } from "./paths.js";
export { iconPaths, iconNames, isIconName, type IconName } from "./paths.js";
export interface IconProps {
    name: IconName;
    size?: number;
    className?: string;
    strokeWidth?: number;
    title?: string;
}
/** Inline SVG stroke icon (24x24, currentColor). Server- and client-safe, decorative by default. */
export declare function Icon({ name, size, className, strokeWidth, title }: IconProps): import("react").JSX.Element;
export default Icon;
