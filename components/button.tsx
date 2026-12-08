import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./button.module.scss";

type SharedProps = {
 children: ReactNode;
 className?: string;
 variant?: "primary";
};

type LinkProps = SharedProps &
 Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children" | "href"> & {
  href: string;
 };

type NativeButtonProps = SharedProps &
 Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
  href?: undefined;
 };

type ButtonProps = LinkProps | NativeButtonProps;

export default function Button(props: ButtonProps) {
 const { variant, className: customClassName, ...elementProps } = props;
 const className = [styles.button, variant && styles[variant], customClassName].filter(Boolean).join(" ");

 if (elementProps.href) {
  const { children, href, ...anchorProps } = elementProps;
  return <a {...anchorProps} className={className} href={href}>{children}</a>;
 }

 const { children, type = "button", ...buttonProps } = elementProps as Omit<NativeButtonProps, "className" | "variant">;
 return <button {...buttonProps} className={className} type={type}>{children}</button>;
}
