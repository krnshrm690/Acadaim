import type { ReactNode } from 'react';
import { createDsComponent } from '../create-ds-component';
import type {
  AccordionProps,
  AvatarProps,
  BadgeProps,
  ButtonProps,
  CardProps,
  ChartProps,
  EmptyStateProps,
  FooterProps,
  IconProps,
  NavbarProps,
  PricingCardProps,
  ProgressBarProps,
  StatCardProps,
  SubjectCardProps,
  TabsProps,
  TestimonialProps,
  TutorCardProps,
} from './types';

export * from './types';

/** Untyped bridge for the ~29 components without a curated prop interface yet — extend `types.ts` as each is consumed. */
export type DsComponentProps = { children?: ReactNode } & Record<string, unknown>;

// forms
export const DsButton = createDsComponent<ButtonProps>('Button');
export const DsCheckbox = createDsComponent<DsComponentProps>('Checkbox');
export const DsIconButton = createDsComponent<DsComponentProps>('IconButton');
export const DsInput = createDsComponent<DsComponentProps>('Input');
export const DsRadio = createDsComponent<DsComponentProps>('Radio');
export const DsSelect = createDsComponent<DsComponentProps>('Select');
export const DsSelectableTile = createDsComponent<DsComponentProps>('SelectableTile');
export const DsSwitch = createDsComponent<DsComponentProps>('Switch');

// feedback
export const DsBadge = createDsComponent<BadgeProps>('Badge');
export const DsBottomSheet = createDsComponent<DsComponentProps>('BottomSheet');
export const DsDialog = createDsComponent<DsComponentProps>('Dialog');
export const DsTag = createDsComponent<DsComponentProps>('Tag');
export const DsToast = createDsComponent<DsComponentProps>('Toast');
export const DsTooltip = createDsComponent<DsComponentProps>('Tooltip');

// data-display
export const DsAccordion = createDsComponent<AccordionProps>('Accordion');
export const DsAvatar = createDsComponent<AvatarProps>('Avatar');
export const DsCard = createDsComponent<CardProps>('Card');
export const DsProgressBar = createDsComponent<ProgressBarProps>('ProgressBar');
export const DsStatCard = createDsComponent<StatCardProps>('StatCard');
export const DsTabs = createDsComponent<TabsProps>('Tabs');

// navigation
export const DsBottomNav = createDsComponent<DsComponentProps>('BottomNav');
export const DsBreadcrumbs = createDsComponent<DsComponentProps>('Breadcrumbs');
export const DsCommandPalette = createDsComponent<DsComponentProps>('CommandPalette');
export const DsFooter = createDsComponent<FooterProps>('Footer');
export const DsNavbar = createDsComponent<NavbarProps>('Navbar');
export const DsPagination = createDsComponent<DsComponentProps>('Pagination');
export const DsSidebar = createDsComponent<DsComponentProps>('Sidebar');

// dashboard
export const DsAIPanel = createDsComponent<DsComponentProps>('AIPanel');
export const DsAnalyticsCard = createDsComponent<DsComponentProps>('AnalyticsCard');
export const DsChart = createDsComponent<ChartProps>('Chart');
export const DsDashboardCard = createDsComponent<DsComponentProps>('DashboardCard');
export const DsEmptyState = createDsComponent<EmptyStateProps>('EmptyState');
export const DsQuickAction = createDsComponent<DsComponentProps>('QuickAction');
export const DsSkeleton = createDsComponent<DsComponentProps>('Skeleton');
export const DsTopBar = createDsComponent<DsComponentProps>('TopBar');

// education
export const DsLessonCard = createDsComponent<DsComponentProps>('LessonCard');
export const DsPricingCard = createDsComponent<PricingCardProps>('PricingCard');
export const DsStepper = createDsComponent<DsComponentProps>('Stepper');
export const DsSubjectCard = createDsComponent<SubjectCardProps>('SubjectCard');
export const DsTestimonial = createDsComponent<TestimonialProps>('Testimonial');
export const DsTutorCard = createDsComponent<TutorCardProps>('TutorCard');

// ai
export const DsBackgroundPattern = createDsComponent<DsComponentProps>('BackgroundPattern');
export const DsCitationChip = createDsComponent<DsComponentProps>('CitationChip');
export const DsFollowUpChips = createDsComponent<DsComponentProps>('FollowUpChips');
export const DsThinkingDots = createDsComponent<DsComponentProps>('ThinkingDots');

// core
export const DsIcon = createDsComponent<IconProps>('Icon');
