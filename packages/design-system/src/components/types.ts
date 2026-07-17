import type { ChangeEventHandler, CSSProperties, ReactNode } from 'react';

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

// ---------------------------------------------------------------- forms

export interface CheckboxProps {
  label?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  style?: CSSProperties;
}

export type RadioProps = CheckboxProps;

export interface SwitchProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  style?: CSSProperties;
}

export interface IconButtonProps {
  icon: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'ghost' | 'filled';
  label: string;
  onClick?: () => void;
  disabled?: boolean;
  style?: CSSProperties;
}

export interface InputProps {
  label?: string;
  placeholder?: string;
  type?: string;
  value?: string;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  error?: string;
  hint?: string;
  icon?: ReactNode;
  disabled?: boolean;
  required?: boolean;
  style?: CSSProperties;
  /**
   * The rendered `<label>` has no `htmlFor` (the bundle doesn't generate an
   * id to pair it with), so it gives the `<input>` no accessible name on its
   * own — the component does forward unrecognized props straight onto the
   * `<input>` element, though, so pass this to supply one explicitly.
   */
  'aria-label'?: string;
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  label?: string;
  options?: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  style?: CSSProperties;
}

export interface SelectableTileProps {
  children?: ReactNode;
  selected?: boolean;
  icon?: ReactNode;
  onClick?: () => void;
  align?: 'row' | 'column';
  style?: CSSProperties;
}

// ---------------------------------------------------------------- feedback

export interface BottomSheetProps {
  open: boolean;
  title?: string;
  onClose?: () => void;
  /** Percent height (number) or a raw CSS size string. */
  snap?: number | string;
  children?: ReactNode;
  style?: CSSProperties;
}

export interface DialogProps {
  open: boolean;
  title?: string;
  children?: ReactNode;
  footer?: ReactNode;
  onClose?: () => void;
  width?: number;
}

export interface TagProps {
  children?: ReactNode;
  selected?: boolean;
  onClick?: () => void;
  style?: CSSProperties;
}

export type ToastTone = 'info' | 'success' | 'warning' | 'danger';

export interface ToastProps {
  title: string;
  description?: string;
  tone?: ToastTone;
  onClose?: () => void;
  style?: CSSProperties;
}

export interface TooltipProps {
  children?: ReactNode;
  content: ReactNode;
  side?: 'top' | 'bottom' | 'left' | 'right';
  delay?: number;
}

// ---------------------------------------------------------------- navigation

export interface NavItem {
  key: string;
  label: string;
  icon?: ReactNode;
  active?: boolean;
  divider?: boolean;
}

export interface BottomNavProps {
  items?: NavItem[];
  activeKey?: string;
  onSelect?: (key: string) => void;
  style?: CSSProperties;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbsProps {
  items?: BreadcrumbItem[];
  style?: CSSProperties;
}

export interface CommandPaletteItem {
  label: string;
  hint?: string;
  icon?: ReactNode;
  onSelect?: () => void;
}

export interface CommandPaletteGroup {
  label: string;
  items: CommandPaletteItem[];
}

export interface CommandPaletteProps {
  open: boolean;
  onClose?: () => void;
  groups?: CommandPaletteGroup[];
  placeholder?: string;
}

export interface PaginationProps {
  page?: number;
  totalPages?: number;
  onChange?: (page: number) => void;
  style?: CSSProperties;
}

export interface SidebarProps {
  brand?: string;
  items?: NavItem[];
  activeKey?: string;
  onSelect?: (key: string) => void;
  footer?: ReactNode;
  collapsed?: boolean;
  onToggle?: () => void;
  style?: CSSProperties;
}

// ---------------------------------------------------------------- dashboard

export interface AiMessage {
  role: 'user' | 'assistant';
  text: string;
}

export interface AIPanelProps {
  open?: boolean;
  onToggle?: () => void;
  messages?: AiMessage[];
  style?: CSSProperties;
}

export interface AnalyticsCardProps {
  label: string;
  value: string | number;
  previous?: string | number;
  trend?: number;
  period?: string;
  icon?: ReactNode;
  style?: CSSProperties;
}

export type DashboardCardSize = 'sm' | 'md' | 'lg' | 'auto';

export interface DashboardCardProps {
  title?: string;
  description?: string;
  action?: ReactNode;
  footer?: ReactNode;
  size?: DashboardCardSize;
  divider?: boolean;
  children?: ReactNode;
  style?: CSSProperties;
}

export interface QuickActionProps {
  icon?: ReactNode;
  label: string;
  onClick?: () => void;
  tone?: 'default' | 'primary';
  style?: CSSProperties;
}

export interface SkeletonProps {
  width?: number | string;
  height?: number | string;
  radius?: string;
  style?: CSSProperties;
}

export interface TopBarProps {
  search?: boolean;
  searchPlaceholder?: string;
  onSearch?: (query: string) => void;
  children?: ReactNode;
  style?: CSSProperties;
}

// ---------------------------------------------------------------- education

export interface LessonCardProps {
  subject: string;
  tutor: string;
  tutorPhoto?: string;
  time: string;
  date: string;
  status?: 'upcoming' | 'completed' | 'cancelled';
  onJoin?: () => void;
  style?: CSSProperties;
}

export interface StepperProps {
  steps?: string[];
  current?: number;
  style?: CSSProperties;
}

// ---------------------------------------------------------------- ai

export type BackgroundPatternVariant = 'grid' | 'dots' | 'none';

export interface BackgroundPatternProps {
  variant?: BackgroundPatternVariant;
  color?: string;
  size?: number;
  opacity?: number;
  children?: ReactNode;
  style?: CSSProperties;
}

export interface CitationChipProps {
  source?: string;
  label: string;
  href?: string;
  style?: CSSProperties;
}

export interface FollowUpChip {
  label: string;
  icon?: ReactNode;
}

export interface FollowUpChipsProps {
  /** Up to 6 render — plain strings or `{ label, icon }`. */
  chips?: Array<string | FollowUpChip>;
  onSelect?: (label: string) => void;
  style?: CSSProperties;
}

export interface ThinkingDotsProps {
  label?: string;
  style?: CSSProperties;
}
