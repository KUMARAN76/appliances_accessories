import type { ButtonHTMLAttributes, ComponentProps } from 'react';
import { Link } from 'react-router';

type Variant = 'primary' | 'secondary' | 'navy' | 'ghost' | 'danger' | 'whatsapp' | 'onDark';

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-sm px-4 py-2 text-center font-semibold transition-[background-color,border-color,color,transform] duration-150 active:translate-y-px disabled:opacity-55 disabled:active:translate-y-0';
const variants: Record<Variant, string> = {
  primary: 'bg-orange-500 text-white hover:bg-orange-600',
  navy: 'bg-navy-800 text-white hover:bg-navy-950',
  secondary: 'border border-navy-800 bg-white text-navy-800 hover:bg-navy-100',
  ghost: 'text-navy-800 hover:bg-navy-100',
  danger: 'border border-red-700 bg-white text-red-700 hover:bg-red-700 hover:text-white',
  whatsapp: 'bg-whatsapp text-white hover:bg-green-700',
  onDark: 'border border-white/50 text-white hover:bg-white hover:text-navy-950',
};

export const buttonClass = (variant: Variant = 'primary', extra = '') => `${base} ${variants[variant]} ${extra}`;

export function Button({ variant = 'primary', className = '', type = 'button', ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button type={type} className={buttonClass(variant, className)} {...p} />;
}
export function LinkButton({ variant = 'primary', className = '', ...p }: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={buttonClass(variant, className)} {...p} />;
}
