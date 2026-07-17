import type { CSSProperties, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type BadgeTone = 'neutral' | 'brand' | 'accent' | 'success' | 'warning' | 'danger';
export type ProgressTone = 'accent' | 'secondary' | 'primary';
export type ChartType = 'area' | 'line' | 'bar' | 'donut';

export interface ButtonProps {
  children?: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** A rendered `<DsIcon />` element, not an icon name — the component slots it in directly. */
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  disabled?: boolean;
  fullWidth?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  style?: CSSProperties;
}

export interface CardProps {
  children?: ReactNode;
  hoverable?: boolean;
  padding?: number;
  style?: CSSProperties;
}

export interface BadgeProps {
  children?: ReactNode;
  tone?: BadgeTone;
  style?: CSSProperties;
}

export interface IconProps {
  name: string;
  size?: number;
  strokeWidth?: number;
  color?: string;
  style?: CSSProperties;
}

export interface StatCardProps {
  value: string | number;
  label: string;
  icon?: ReactNode;
  /** Signed percent; sign alone drives the up/down glyph and success/danger color. */
  trend?: number;
  style?: CSSProperties;
}

export interface SubjectCardProps {
  icon?: ReactNode;
  name: string;
  description?: string;
  tutorCount?: number;
  onBook?: () => void;
  style?: CSSProperties;
}

export interface TutorCardProps {
  name: string;
  photo?: string;
  subjects?: string[];
  rating?: number;
  reviews?: number;
  experience?: number;
  languages?: string[];
  rate?: number;
  verified?: boolean;
  style?: CSSProperties;
}

export interface PricingCardProps {
  name: string;
  price: number;
  period?: string;
  description?: string;
  features?: string[];
  highlighted?: boolean;
  ctaLabel?: string;
  style?: CSSProperties;
}

export interface TestimonialProps {
  quote: string;
  name: string;
  role?: string;
  photo?: string;
  style?: CSSProperties;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface NavbarProps {
  logo?: ReactNode;
  links?: NavLink[];
  cta?: ReactNode;
  transparent?: boolean;
}

export interface FooterProps {
  logo?: string;
  tagline?: string;
}

export interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  style?: CSSProperties;
}

export interface ChartProps {
  type?: ChartType;
  data?: Array<Record<string, string | number>>;
  series?: string[];
  height?: number | string;
  colors?: string[];
  ariaLabel?: string;
}

export interface AvatarProps {
  src?: string;
  name?: string;
  size?: number;
  status?: 'online' | 'offline' | 'away';
  style?: CSSProperties;
}

export interface TabItem {
  value: string;
  label: string;
}

export interface TabsProps {
  tabs: TabItem[];
  defaultValue?: string;
  onChange?: (value: string) => void;
  style?: CSSProperties;
}

export interface ProgressBarProps {
  value?: number;
  label?: string;
  showValue?: boolean;
  tone?: ProgressTone;
  height?: number;
  style?: CSSProperties;
}

export interface AccordionItem {
  question: string;
  answer: string;
}

export interface AccordionProps {
  items: AccordionItem[];
  style?: CSSProperties;
}
