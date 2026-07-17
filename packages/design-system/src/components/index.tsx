import type { ReactNode } from 'react';
import { createDsComponent } from '../create-ds-component';
import type {
  AccordionProps,
  AIPanelProps,
  AnalyticsCardProps,
  AvatarProps,
  BackgroundPatternProps,
  BadgeProps,
  BottomNavProps,
  BottomSheetProps,
  BreadcrumbsProps,
  ButtonProps,
  CardProps,
  ChartProps,
  CheckboxProps,
  CitationChipProps,
  CommandPaletteProps,
  DashboardCardProps,
  DialogProps,
  EmptyStateProps,
  FollowUpChipsProps,
  FooterProps,
  IconButtonProps,
  IconProps,
  InputProps,
  LessonCardProps,
  NavbarProps,
  PaginationProps,
  PricingCardProps,
  ProgressBarProps,
  QuickActionProps,
  RadioProps,
  SelectableTileProps,
  SelectProps,
  SidebarProps,
  SkeletonProps,
  StatCardProps,
  StepperProps,
  SubjectCardProps,
  SwitchProps,
  TabsProps,
  TagProps,
  TestimonialProps,
  ThinkingDotsProps,
  ToastProps,
  TooltipProps,
  TopBarProps,
  TutorCardProps,
} from './types';

export * from './types';

/** Escape hatch for a component consumed before its prop interface is added to `types.ts`. */
export type DsComponentProps = { children?: ReactNode } & Record<string, unknown>;

// forms
export const DsButton = createDsComponent<ButtonProps>('Button');
export const DsCheckbox = createDsComponent<CheckboxProps>('Checkbox');
export const DsIconButton = createDsComponent<IconButtonProps>('IconButton');
export const DsInput = createDsComponent<InputProps>('Input');
export const DsRadio = createDsComponent<RadioProps>('Radio');
export const DsSelect = createDsComponent<SelectProps>('Select');
export const DsSelectableTile = createDsComponent<SelectableTileProps>('SelectableTile');
export const DsSwitch = createDsComponent<SwitchProps>('Switch');

// feedback
export const DsBadge = createDsComponent<BadgeProps>('Badge');
export const DsBottomSheet = createDsComponent<BottomSheetProps>('BottomSheet');
export const DsDialog = createDsComponent<DialogProps>('Dialog');
export const DsTag = createDsComponent<TagProps>('Tag');
export const DsToast = createDsComponent<ToastProps>('Toast');
export const DsTooltip = createDsComponent<TooltipProps>('Tooltip');

// data-display
export const DsAccordion = createDsComponent<AccordionProps>('Accordion');
export const DsAvatar = createDsComponent<AvatarProps>('Avatar');
export const DsCard = createDsComponent<CardProps>('Card');
export const DsProgressBar = createDsComponent<ProgressBarProps>('ProgressBar');
export const DsStatCard = createDsComponent<StatCardProps>('StatCard');
export const DsTabs = createDsComponent<TabsProps>('Tabs');

// navigation
export const DsBottomNav = createDsComponent<BottomNavProps>('BottomNav');
export const DsBreadcrumbs = createDsComponent<BreadcrumbsProps>('Breadcrumbs');
export const DsCommandPalette = createDsComponent<CommandPaletteProps>('CommandPalette');
export const DsFooter = createDsComponent<FooterProps>('Footer');
export const DsNavbar = createDsComponent<NavbarProps>('Navbar');
export const DsPagination = createDsComponent<PaginationProps>('Pagination');
export const DsSidebar = createDsComponent<SidebarProps>('Sidebar');

// dashboard
export const DsAIPanel = createDsComponent<AIPanelProps>('AIPanel');
export const DsAnalyticsCard = createDsComponent<AnalyticsCardProps>('AnalyticsCard');
export const DsChart = createDsComponent<ChartProps>('Chart');
export const DsDashboardCard = createDsComponent<DashboardCardProps>('DashboardCard');
export const DsEmptyState = createDsComponent<EmptyStateProps>('EmptyState');
export const DsQuickAction = createDsComponent<QuickActionProps>('QuickAction');
export const DsSkeleton = createDsComponent<SkeletonProps>('Skeleton');
export const DsTopBar = createDsComponent<TopBarProps>('TopBar');

// education
export const DsLessonCard = createDsComponent<LessonCardProps>('LessonCard');
export const DsPricingCard = createDsComponent<PricingCardProps>('PricingCard');
export const DsStepper = createDsComponent<StepperProps>('Stepper');
export const DsSubjectCard = createDsComponent<SubjectCardProps>('SubjectCard');
export const DsTestimonial = createDsComponent<TestimonialProps>('Testimonial');
export const DsTutorCard = createDsComponent<TutorCardProps>('TutorCard');

// ai
export const DsBackgroundPattern = createDsComponent<BackgroundPatternProps>('BackgroundPattern');
export const DsCitationChip = createDsComponent<CitationChipProps>('CitationChip');
export const DsFollowUpChips = createDsComponent<FollowUpChipsProps>('FollowUpChips');
export const DsThinkingDots = createDsComponent<ThinkingDotsProps>('ThinkingDots');

// core
export const DsIcon = createDsComponent<IconProps>('Icon');
