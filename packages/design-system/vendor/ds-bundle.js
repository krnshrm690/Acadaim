/* @ds-bundle: {"format":4,"namespace":"AcadaimDesignSystem_fced7e","components":[{"name":"BackgroundPattern","sourcePath":"components/ai/BackgroundPattern.jsx"},{"name":"CitationChip","sourcePath":"components/ai/CitationChip.jsx"},{"name":"FollowUpChips","sourcePath":"components/ai/FollowUpChips.jsx"},{"name":"ThinkingDots","sourcePath":"components/ai/ThinkingDots.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"AIPanel","sourcePath":"components/dashboard/AIPanel.jsx"},{"name":"AnalyticsCard","sourcePath":"components/dashboard/AnalyticsCard.jsx"},{"name":"Chart","sourcePath":"components/dashboard/Chart.jsx"},{"name":"DashboardCard","sourcePath":"components/dashboard/DashboardCard.jsx"},{"name":"EmptyState","sourcePath":"components/dashboard/EmptyState.jsx"},{"name":"QuickAction","sourcePath":"components/dashboard/QuickAction.jsx"},{"name":"Skeleton","sourcePath":"components/dashboard/Skeleton.jsx"},{"name":"TopBar","sourcePath":"components/dashboard/TopBar.jsx"},{"name":"Accordion","sourcePath":"components/data-display/Accordion.jsx"},{"name":"Avatar","sourcePath":"components/data-display/Avatar.jsx"},{"name":"Card","sourcePath":"components/data-display/Card.jsx"},{"name":"ProgressBar","sourcePath":"components/data-display/ProgressBar.jsx"},{"name":"StatCard","sourcePath":"components/data-display/StatCard.jsx"},{"name":"Tabs","sourcePath":"components/data-display/Tabs.jsx"},{"name":"LessonCard","sourcePath":"components/education/LessonCard.jsx"},{"name":"PricingCard","sourcePath":"components/education/PricingCard.jsx"},{"name":"Stepper","sourcePath":"components/education/Stepper.jsx"},{"name":"SubjectCard","sourcePath":"components/education/SubjectCard.jsx"},{"name":"Testimonial","sourcePath":"components/education/Testimonial.jsx"},{"name":"TutorCard","sourcePath":"components/education/TutorCard.jsx"},{"name":"Badge","sourcePath":"components/feedback/Badge.jsx"},{"name":"BottomSheet","sourcePath":"components/feedback/BottomSheet.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Tag","sourcePath":"components/feedback/Tag.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Button","sourcePath":"components/forms/Button.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"IconButton","sourcePath":"components/forms/IconButton.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"SelectableTile","sourcePath":"components/forms/SelectableTile.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"BottomNav","sourcePath":"components/navigation/BottomNav.jsx"},{"name":"Breadcrumbs","sourcePath":"components/navigation/Breadcrumbs.jsx"},{"name":"CommandPalette","sourcePath":"components/navigation/CommandPalette.jsx"},{"name":"Footer","sourcePath":"components/navigation/Footer.jsx"},{"name":"Navbar","sourcePath":"components/navigation/Navbar.jsx"},{"name":"Pagination","sourcePath":"components/navigation/Pagination.jsx"},{"name":"Sidebar","sourcePath":"components/navigation/Sidebar.jsx"}],"sourceHashes":{"components/ai/BackgroundPattern.jsx":"fe08f0fe3922","components/ai/CitationChip.jsx":"b4bc70ab74cc","components/ai/FollowUpChips.jsx":"1440afa77c56","components/ai/ThinkingDots.jsx":"e3f69b19d0fb","components/core/Icon.jsx":"2d4d09162e26","components/dashboard/AIPanel.jsx":"2524653a1277","components/dashboard/AnalyticsCard.jsx":"290fa9fccb17","components/dashboard/Chart.jsx":"ad6996014150","components/dashboard/DashboardCard.jsx":"782a16b31cf7","components/dashboard/EmptyState.jsx":"e26e5d331b0e","components/dashboard/QuickAction.jsx":"7f40e1976bd7","components/dashboard/Skeleton.jsx":"9718325cec0d","components/dashboard/TopBar.jsx":"587cfcaa9f7a","components/data-display/Accordion.jsx":"3fdd88f1fe58","components/data-display/Avatar.jsx":"83e316b7b000","components/data-display/Card.jsx":"b8287f9d6c3e","components/data-display/ProgressBar.jsx":"7870b3032fe2","components/data-display/StatCard.jsx":"300d3d39246d","components/data-display/Tabs.jsx":"5e2fa752c997","components/education/LessonCard.jsx":"c633b697bda2","components/education/PricingCard.jsx":"40460eff3c72","components/education/Stepper.jsx":"63e0eb159268","components/education/SubjectCard.jsx":"f6063e95335f","components/education/Testimonial.jsx":"e5e3870d4378","components/education/TutorCard.jsx":"27954a0bb1c1","components/feedback/Badge.jsx":"ed66a62bbce6","components/feedback/BottomSheet.jsx":"9497afdd90fc","components/feedback/Dialog.jsx":"eafcb278680b","components/feedback/Tag.jsx":"fffa48171df5","components/feedback/Toast.jsx":"331715e76118","components/feedback/Tooltip.jsx":"f344a0098a8c","components/forms/Button.jsx":"36e4c29f0dcb","components/forms/Checkbox.jsx":"913ac3b73d1b","components/forms/IconButton.jsx":"9a6152b74475","components/forms/Input.jsx":"47450706aaf5","components/forms/Radio.jsx":"aaff53bea750","components/forms/Select.jsx":"b504afd48626","components/forms/SelectableTile.jsx":"d9f124d5289d","components/forms/Switch.jsx":"d42c7d206bd5","components/navigation/BottomNav.jsx":"b337ef080182","components/navigation/Breadcrumbs.jsx":"3ca7e2728a12","components/navigation/CommandPalette.jsx":"d326a5bc6334","components/navigation/Footer.jsx":"fa77d1f70b11","components/navigation/Navbar.jsx":"c71124b248f8","components/navigation/Pagination.jsx":"8ec433a556f5","components/navigation/Sidebar.jsx":"a37029792af8"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.AcadaimDesignSystem_fced7e = window.AcadaimDesignSystem_fced7e || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/ai/BackgroundPattern.jsx
try { (() => {
// Subtle background graphics — grid, dots, or soft geometric shapes.
// Token-driven, low-contrast, never competes with content.
function BackgroundPattern({
  variant = 'grid',
  color = 'var(--border-default)',
  size = 24,
  opacity = 1,
  children,
  style
}) {
  const bg = {
    grid: {
      backgroundImage: `linear-gradient(${color} 1px, transparent 1px), linear-gradient(90deg, ${color} 1px, transparent 1px)`,
      backgroundSize: `${size}px ${size}px`
    },
    dots: {
      backgroundImage: `radial-gradient(${color} 1.2px, transparent 1.2px)`,
      backgroundSize: `${size}px ${size}px`
    },
    none: {}
  }[variant] || {};
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      opacity,
      pointerEvents: 'none',
      ...bg
    }
  }), children && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, children));
}
Object.assign(__ds_scope, { BackgroundPattern });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/ai/BackgroundPattern.jsx", error: String((e && e.message) || e) }); }

// components/ai/CitationChip.jsx
try { (() => {
// A clickable source citation. Never invent citations — only render real sources.
function CitationChip({
  source,
  label,
  href = '#',
  style
}) {
  return /*#__PURE__*/React.createElement("a", {
    href: href,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '4px 10px',
      borderRadius: 'var(--radius-sm)',
      background: 'var(--bg-surface)',
      border: '1px solid var(--border-default)',
      font: 'var(--text-caption)',
      color: 'var(--text-secondary)',
      textDecoration: 'none',
      maxWidth: 260,
      ...style
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "13",
    height: "13",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "var(--brand-secondary)",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      color: 'var(--text-primary)'
    }
  }, source), label && /*#__PURE__*/React.createElement("span", {
    style: {
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, "\xB7 ", label));
}
Object.assign(__ds_scope, { CitationChip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/ai/CitationChip.jsx", error: String((e && e.message) || e) }); }

// components/ai/FollowUpChips.jsx
try { (() => {
// Contextual follow-up chips shown under an AI response. Max 6 — never overwhelm.
function FollowUpChips({
  chips = [],
  onSelect,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 'var(--space-2)',
      ...style
    }
  }, chips.slice(0, 6).map(chip => {
    const label = typeof chip === 'string' ? chip : chip.label;
    const icon = typeof chip === 'string' ? null : chip.icon;
    return /*#__PURE__*/React.createElement("button", {
      key: label,
      onClick: () => onSelect && onSelect(label),
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        minHeight: 36,
        padding: '0 14px',
        border: '1px solid var(--border-default)',
        borderRadius: 'var(--radius-full)',
        background: 'var(--bg-page)',
        color: 'var(--text-primary)',
        font: 'var(--text-body-sm-medium)',
        cursor: 'pointer',
        transition: 'all var(--motion-hover) var(--ease-out)'
      },
      onMouseEnter: e => {
        e.currentTarget.style.background = 'var(--bg-brand-subtle)';
        e.currentTarget.style.borderColor = 'var(--brand-secondary)';
        e.currentTarget.style.color = 'var(--brand-secondary)';
      },
      onMouseLeave: e => {
        e.currentTarget.style.background = 'var(--bg-page)';
        e.currentTarget.style.borderColor = 'var(--border-default)';
        e.currentTarget.style.color = 'var(--text-primary)';
      }
    }, icon, label);
  }));
}
Object.assign(__ds_scope, { FollowUpChips });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/ai/FollowUpChips.jsx", error: String((e && e.message) || e) }); }

// components/ai/ThinkingDots.jsx
try { (() => {
// Animated "thinking" indicator — three calm pulsing dots. Never flashy.
function ThinkingDots({
  label = 'Thinking',
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 'var(--space-2)',
      color: 'var(--text-secondary)',
      font: 'var(--text-body-sm)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("style", null, `
        @keyframes acadaim-think { 0%, 80%, 100% { opacity: 0.25; } 40% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .acadaim-think-dot { animation: none !important; opacity: 0.6 !important; } }
      `), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      gap: 4
    }
  }, [0, 1, 2].map(i => /*#__PURE__*/React.createElement("span", {
    key: i,
    className: "acadaim-think-dot",
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: 'var(--brand-secondary)',
      animation: `acadaim-think 1.2s ${i * 0.16}s ease infinite`
    }
  }))), label && /*#__PURE__*/React.createElement("span", null, label, "\u2026"));
}
Object.assign(__ds_scope, { ThinkingDots });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/ai/ThinkingDots.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useEffect,
  useRef
} = React; // Renders a Lucide icon. Requires the Lucide UMD script to be loaded on the
// page (https://unpkg.com/lucide@latest) — see assets/icons/README.md.
function Icon({
  name,
  size = 20,
  strokeWidth = 2,
  color = 'currentColor',
  style,
  ...rest
}) {
  const ref = useRef(null);
  useEffect(() => {
    if (window.lucide && ref.current) {
      ref.current.innerHTML = '';
      const el = document.createElement('i');
      el.setAttribute('data-lucide', name);
      ref.current.appendChild(el);
      window.lucide.createIcons({
        icons: window.lucide.icons,
        attrs: {
          width: size,
          height: size,
          'stroke-width': strokeWidth,
          color
        },
        nameAttr: 'data-lucide'
      });
    }
  }, [name, size, strokeWidth, color]);
  return /*#__PURE__*/React.createElement("span", _extends({
    ref: ref,
    "aria-hidden": "true",
    style: {
      display: 'inline-flex',
      width: size,
      height: size,
      color,
      flexShrink: 0,
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/dashboard/AIPanel.jsx
try { (() => {
function AIPanel({
  open = false,
  onToggle,
  messages = [],
  style
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, !open && /*#__PURE__*/React.createElement("button", {
    onClick: onToggle,
    "aria-label": "Open AI assistant",
    style: {
      position: 'fixed',
      bottom: 'var(--space-6)',
      right: 'var(--space-6)',
      zIndex: 60,
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-2)',
      height: 52,
      padding: '0 var(--space-5)',
      border: 'none',
      borderRadius: 'var(--radius-full)',
      background: 'var(--brand-primary)',
      color: 'var(--text-inverse)',
      font: 'var(--text-button-sm)',
      cursor: 'pointer',
      boxShadow: 'var(--shadow-lg)'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"
  })), "Ask AI"), open && /*#__PURE__*/React.createElement("aside", {
    style: {
      position: 'fixed',
      top: 0,
      right: 0,
      bottom: 0,
      zIndex: 60,
      width: 'var(--ai-panel-width)',
      maxWidth: '100vw',
      background: 'var(--bg-page)',
      borderLeft: '1px solid var(--border-default)',
      boxShadow: 'var(--shadow-lg)',
      display: 'flex',
      flexDirection: 'column',
      ...style
    }
  }, /*#__PURE__*/React.createElement("header", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 'var(--topbar-height)',
      padding: '0 var(--space-5)',
      borderBottom: '1px solid var(--border-default)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 32,
      height: 32,
      borderRadius: 'var(--radius-sm)',
      background: 'var(--bg-brand-subtle)',
      color: 'var(--brand-secondary)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-body-md-medium)',
      color: 'var(--text-primary)'
    }
  }, "AI Tutor")), /*#__PURE__*/React.createElement("button", {
    onClick: onToggle,
    "aria-label": "Close AI assistant",
    style: {
      border: 'none',
      background: 'transparent',
      fontSize: 22,
      cursor: 'pointer',
      color: 'var(--text-secondary)'
    }
  }, "\xD7")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto',
      padding: 'var(--space-5)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)'
    }
  }, messages.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
      maxWidth: '85%',
      padding: 'var(--space-3) var(--space-4)',
      borderRadius: 'var(--radius-card)',
      background: m.role === 'user' ? 'var(--brand-secondary)' : 'var(--bg-surface)',
      color: m.role === 'user' ? 'var(--text-inverse)' : 'var(--text-primary)',
      font: 'var(--text-body-sm)'
    }
  }, m.text))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--space-4) var(--space-5)',
      borderTop: '1px solid var(--border-default)',
      display: 'flex',
      gap: 'var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement("input", {
    placeholder: "Ask anything about your studies\u2026",
    style: {
      flex: 1,
      height: 44,
      padding: '0 var(--space-4)',
      font: 'var(--text-body-sm)',
      border: '1px solid var(--border-default)',
      borderRadius: 'var(--radius-md)',
      outline: 'none'
    }
  }), /*#__PURE__*/React.createElement("button", {
    "aria-label": "Send",
    style: {
      width: 44,
      height: 44,
      border: 'none',
      borderRadius: 'var(--radius-md)',
      background: 'var(--brand-primary)',
      color: 'var(--text-inverse)',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "22",
    y1: "2",
    x2: "11",
    y2: "13"
  }), /*#__PURE__*/React.createElement("polygon", {
    points: "22 2 15 22 11 13 2 9 22 2"
  }))))));
}
Object.assign(__ds_scope, { AIPanel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/dashboard/AIPanel.jsx", error: String((e && e.message) || e) }); }

// components/dashboard/AnalyticsCard.jsx
try { (() => {
function AnalyticsCard({
  label,
  value,
  previous,
  trend,
  period,
  icon,
  style
}) {
  const up = typeof trend === 'number' && trend >= 0;
  const trendColor = up ? 'var(--color-success)' : 'var(--color-danger)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)',
      padding: 'var(--card-pad)',
      background: 'var(--bg-page)',
      border: '1px solid var(--border-default)',
      borderRadius: 'var(--radius-card)',
      boxShadow: 'var(--shadow-sm)',
      minHeight: 'var(--card-h-sm)',
      justifyContent: 'space-between',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-2)',
      font: 'var(--text-body-sm-medium)',
      color: 'var(--text-secondary)'
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--brand-secondary)',
      display: 'flex'
    }
  }, icon), label), period && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--text-secondary)'
    }
  }, period)), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-display-4)',
      color: 'var(--text-primary)',
      letterSpacing: 'var(--letter-spacing-tight)'
    }
  }, value), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-2)',
      font: 'var(--text-caption)'
    }
  }, typeof trend === 'number' && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 2,
      color: trendColor,
      font: 'var(--text-body-sm-medium)'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      transform: up ? 'none' : 'rotate(90deg)'
    }
  }, /*#__PURE__*/React.createElement("polyline", {
    points: "6 15 12 9 18 15"
  })), Math.abs(trend), "%"), previous && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-secondary)'
    }
  }, "vs ", previous, " last period")));
}
Object.assign(__ds_scope, { AnalyticsCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/dashboard/AnalyticsCard.jsx", error: String((e && e.message) || e) }); }

// components/dashboard/Chart.jsx
try { (() => {
// Thin wrapper around Recharts (loaded as a UMD global on the page).
// Load on the page: prop-types, then recharts UMD, before the bundle.
// Chart types: 'area' | 'line' | 'bar' | 'donut'. Data is [{name, value}] or
// [{name, ...series}] with `series` naming the keys to plot.
function Chart({
  type = 'area',
  data = [],
  series = ['value'],
  height,
  colors,
  ariaLabel
}) {
  const R = typeof window !== 'undefined' && window.Recharts;
  const palette = colors || ['var(--brand-secondary)', 'var(--brand-accent)', 'var(--primary-400)'];
  // resolve CSS vars to hex for SVG fills
  const resolve = c => {
    if (typeof c === 'string' && c.startsWith('var(')) {
      const name = c.slice(4, -1).trim();
      return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || '#2563EB';
    }
    return c;
  };
  const h = height || 'var(--chart-height)';
  if (!R) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        height: h,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--text-secondary)',
        font: 'var(--text-body-sm)'
      }
    }, "Chart requires Recharts");
  }
  const cols = palette.map(resolve);
  const grid = resolve('var(--border-default)');
  const axis = resolve('var(--text-secondary)');
  const common = {
    data,
    margin: {
      top: 8,
      right: 8,
      left: -16,
      bottom: 0
    }
  };
  const tooltipStyle = {
    contentStyle: {
      borderRadius: 8,
      border: `1px solid ${grid}`,
      boxShadow: '0 8px 24px rgba(15,23,42,0.08)',
      font: '13px Inter, sans-serif'
    },
    cursor: {
      stroke: grid
    }
  };
  let inner;
  if (type === 'donut') {
    inner = /*#__PURE__*/React.createElement(R.PieChart, null, /*#__PURE__*/React.createElement(R.Pie, {
      data: data,
      dataKey: "value",
      nameKey: "name",
      innerRadius: "60%",
      outerRadius: "85%",
      paddingAngle: 2,
      stroke: "none"
    }, data.map((d, i) => /*#__PURE__*/React.createElement(R.Cell, {
      key: i,
      fill: cols[i % cols.length]
    }))), /*#__PURE__*/React.createElement(R.Tooltip, tooltipStyle));
  } else if (type === 'bar') {
    inner = /*#__PURE__*/React.createElement(R.BarChart, common, /*#__PURE__*/React.createElement(R.CartesianGrid, {
      strokeDasharray: "3 3",
      stroke: grid,
      vertical: false
    }), /*#__PURE__*/React.createElement(R.XAxis, {
      dataKey: "name",
      stroke: axis,
      tickLine: false,
      axisLine: false,
      fontSize: 12
    }), /*#__PURE__*/React.createElement(R.YAxis, {
      stroke: axis,
      tickLine: false,
      axisLine: false,
      fontSize: 12
    }), /*#__PURE__*/React.createElement(R.Tooltip, tooltipStyle), series.map((s, i) => /*#__PURE__*/React.createElement(R.Bar, {
      key: s,
      dataKey: s,
      fill: cols[i % cols.length],
      radius: [6, 6, 0, 0]
    })));
  } else if (type === 'line') {
    inner = /*#__PURE__*/React.createElement(R.LineChart, common, /*#__PURE__*/React.createElement(R.CartesianGrid, {
      strokeDasharray: "3 3",
      stroke: grid,
      vertical: false
    }), /*#__PURE__*/React.createElement(R.XAxis, {
      dataKey: "name",
      stroke: axis,
      tickLine: false,
      axisLine: false,
      fontSize: 12
    }), /*#__PURE__*/React.createElement(R.YAxis, {
      stroke: axis,
      tickLine: false,
      axisLine: false,
      fontSize: 12
    }), /*#__PURE__*/React.createElement(R.Tooltip, tooltipStyle), series.map((s, i) => /*#__PURE__*/React.createElement(R.Line, {
      key: s,
      type: "monotone",
      dataKey: s,
      stroke: cols[i % cols.length],
      strokeWidth: 2.5,
      dot: false
    })));
  } else {
    inner = /*#__PURE__*/React.createElement(R.AreaChart, common, /*#__PURE__*/React.createElement("defs", null, series.map((s, i) => /*#__PURE__*/React.createElement("linearGradient", {
      key: s,
      id: 'g' + i,
      x1: "0",
      y1: "0",
      x2: "0",
      y2: "1"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: cols[i % cols.length],
      stopOpacity: 0.24
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: cols[i % cols.length],
      stopOpacity: 0
    })))), /*#__PURE__*/React.createElement(R.CartesianGrid, {
      strokeDasharray: "3 3",
      stroke: grid,
      vertical: false
    }), /*#__PURE__*/React.createElement(R.XAxis, {
      dataKey: "name",
      stroke: axis,
      tickLine: false,
      axisLine: false,
      fontSize: 12
    }), /*#__PURE__*/React.createElement(R.YAxis, {
      stroke: axis,
      tickLine: false,
      axisLine: false,
      fontSize: 12
    }), /*#__PURE__*/React.createElement(R.Tooltip, tooltipStyle), series.map((s, i) => /*#__PURE__*/React.createElement(R.Area, {
      key: s,
      type: "monotone",
      dataKey: s,
      stroke: cols[i % cols.length],
      strokeWidth: 2.5,
      fill: 'url(#g' + i + ')'
    })));
  }
  return /*#__PURE__*/React.createElement("div", {
    role: "img",
    "aria-label": ariaLabel,
    style: {
      width: '100%',
      height: h
    }
  }, /*#__PURE__*/React.createElement(R.ResponsiveContainer, {
    width: "100%",
    height: "100%"
  }, inner));
}
Object.assign(__ds_scope, { Chart });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/dashboard/Chart.jsx", error: String((e && e.message) || e) }); }

// components/dashboard/DashboardCard.jsx
try { (() => {
const heights = {
  sm: 'var(--card-h-sm)',
  md: 'var(--card-h-md)',
  lg: 'var(--card-h-lg)',
  auto: 'auto'
};
function DashboardCard({
  title,
  description,
  action,
  footer,
  size = 'auto',
  divider = true,
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      minHeight: heights[size] || 'auto',
      background: 'var(--bg-page)',
      border: '1px solid var(--border-default)',
      borderRadius: 'var(--radius-card)',
      boxShadow: 'var(--shadow-sm)',
      padding: 'var(--card-pad)',
      ...style
    }
  }, (title || action) && /*#__PURE__*/React.createElement("header", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 'var(--space-4)',
      marginBottom: 'var(--card-header-gap)'
    }
  }, /*#__PURE__*/React.createElement("div", null, title && /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-h3)',
      color: 'var(--text-primary)'
    }
  }, title), description && /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--text-secondary)',
      marginTop: 'var(--space-1)'
    }
  }, description)), action && /*#__PURE__*/React.createElement("div", {
    style: {
      flexShrink: 0
    }
  }, action)), divider && (title || action) && /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--border-default)',
      marginBottom: 'var(--card-content-gap)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--card-content-gap)'
    }
  }, children), footer && /*#__PURE__*/React.createElement("footer", {
    style: {
      marginTop: 'var(--card-footer-gap)',
      paddingTop: 'var(--card-footer-gap)',
      borderTop: '1px solid var(--border-default)'
    }
  }, footer));
}
Object.assign(__ds_scope, { DashboardCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/dashboard/DashboardCard.jsx", error: String((e && e.message) || e) }); }

// components/dashboard/EmptyState.jsx
try { (() => {
function EmptyState({
  icon,
  title,
  description,
  action,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      gap: 'var(--space-3)',
      padding: 'var(--space-8)',
      flex: 1,
      ...style
    }
  }, icon && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 56,
      height: 56,
      borderRadius: 'var(--radius-card)',
      background: 'var(--bg-surface-secondary)',
      color: 'var(--text-secondary)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 'var(--space-1)'
    }
  }, icon), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-body-lg-medium)',
      color: 'var(--text-primary)'
    }
  }, title), description && /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--text-secondary)',
      maxWidth: 320
    }
  }, description), action && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-2)'
    }
  }, action));
}
Object.assign(__ds_scope, { EmptyState });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/dashboard/EmptyState.jsx", error: String((e && e.message) || e) }); }

// components/dashboard/QuickAction.jsx
try { (() => {
function QuickAction({
  icon,
  label,
  onClick,
  tone = 'default',
  style
}) {
  const primary = tone === 'primary';
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap: 'var(--space-3)',
      padding: 'var(--space-5)',
      minHeight: 44,
      flex: 1,
      minWidth: 0,
      border: `1px solid ${primary ? 'transparent' : 'var(--border-default)'}`,
      borderRadius: 'var(--radius-card)',
      background: primary ? 'var(--brand-primary)' : 'var(--bg-page)',
      color: primary ? 'var(--text-inverse)' : 'var(--text-primary)',
      cursor: 'pointer',
      textAlign: 'left',
      boxShadow: hover ? 'var(--shadow-md)' : 'var(--shadow-sm)',
      transform: hover ? 'translateY(var(--hover-lift))' : 'none',
      transition: 'all var(--motion-small) var(--ease-out)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 40,
      height: 40,
      borderRadius: 'var(--radius-sm)',
      background: primary ? 'rgba(255,255,255,0.12)' : 'var(--bg-brand-subtle)',
      color: primary ? 'var(--text-inverse)' : 'var(--brand-secondary)'
    }
  }, icon), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-body-md-medium)'
    }
  }, label));
}
Object.assign(__ds_scope, { QuickAction });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/dashboard/QuickAction.jsx", error: String((e && e.message) || e) }); }

// components/dashboard/Skeleton.jsx
try { (() => {
function Skeleton({
  width = '100%',
  height = 16,
  radius = 'var(--radius-sm)',
  style
}) {
  return /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      display: 'block',
      width,
      height,
      borderRadius: radius,
      background: 'linear-gradient(90deg, var(--bg-surface-secondary) 25%, var(--neutral-100) 37%, var(--bg-surface-secondary) 63%)',
      backgroundSize: '400% 100%',
      animation: 'acadaim-skeleton 1.4s ease infinite',
      ...style
    }
  }, /*#__PURE__*/React.createElement("style", null, `@keyframes acadaim-skeleton { 0% { background-position: 100% 50%; } 100% { background-position: 0 50%; } }`));
}
Object.assign(__ds_scope, { Skeleton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/dashboard/Skeleton.jsx", error: String((e && e.message) || e) }); }

// components/dashboard/TopBar.jsx
try { (() => {
function TopBar({
  search = true,
  searchPlaceholder = 'Search  ⌘K',
  onSearch,
  children,
  style
}) {
  const [focused, setFocused] = React.useState(false);
  return /*#__PURE__*/React.createElement("header", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 'var(--space-6)',
      height: 'var(--topbar-height)',
      padding: '0 var(--content-pad-desktop)',
      background: 'rgba(255,255,255,0.85)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border-default)',
      position: 'sticky',
      top: 0,
      zIndex: 30,
      ...style
    }
  }, search ? /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      maxWidth: 420,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 14,
      display: 'flex',
      color: 'var(--text-secondary)'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "8"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "21",
    y1: "21",
    x2: "16.65",
    y2: "16.65"
  }))), /*#__PURE__*/React.createElement("input", {
    placeholder: searchPlaceholder,
    onChange: e => onSearch && onSearch(e.target.value),
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      width: '100%',
      height: 44,
      padding: '0 16px 0 42px',
      font: 'var(--text-body-sm)',
      color: 'var(--text-primary)',
      background: 'var(--bg-surface)',
      border: `1px solid ${focused ? 'var(--border-focus)' : 'transparent'}`,
      borderRadius: 'var(--radius-md)',
      outline: 'none',
      boxShadow: focused ? 'var(--shadow-focus)' : 'none',
      transition: 'all var(--motion-small) var(--ease-out)'
    }
  })) : /*#__PURE__*/React.createElement("div", null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-3)'
    }
  }, children));
}
Object.assign(__ds_scope, { TopBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/dashboard/TopBar.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Accordion.jsx
try { (() => {
const {
  useState
} = React;
function Accordion({
  items,
  style
}) {
  const [openIndex, setOpenIndex] = useState(0);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      ...style
    }
  }, items.map((item, i) => {
    const open = openIndex === i;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        border: '1px solid var(--border-default)',
        borderRadius: 'var(--radius-card)',
        overflow: 'hidden',
        background: 'var(--bg-page)'
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => setOpenIndex(open ? -1 : i),
      style: {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '20px 24px',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        textAlign: 'left',
        font: 'var(--text-body-lg-medium)',
        color: 'var(--text-primary)'
      }
    }, item.question, /*#__PURE__*/React.createElement("span", {
      style: {
        transform: open ? 'rotate(45deg)' : 'none',
        transition: 'transform var(--motion-small) var(--ease-out)',
        font: '300 24px var(--font-body)',
        color: 'var(--text-secondary)'
      }
    }, "+")), open && /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '0 24px 20px',
        font: 'var(--text-body-md)',
        color: 'var(--text-secondary)'
      }
    }, item.answer));
  }));
}
Object.assign(__ds_scope, { Accordion });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Accordion.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Avatar.jsx
try { (() => {
function Avatar({
  src,
  name = '',
  size = 48,
  status,
  style
}) {
  const initials = name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: size,
      height: size,
      flexShrink: 0,
      ...style
    }
  }, src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name,
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      objectFit: 'cover',
      display: 'block'
    }
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      background: 'var(--bg-brand-subtle)',
      color: 'var(--brand-secondary)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      font: `600 ${Math.max(12, size * 0.36)}px var(--font-display)`
    }
  }, initials), status && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      width: size * 0.28,
      height: size * 0.28,
      minWidth: 10,
      minHeight: 10,
      borderRadius: '50%',
      background: status === 'online' ? 'var(--color-success)' : 'var(--slate-300)',
      border: '2px solid var(--bg-page)'
    }
  }));
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Card({
  children,
  hoverable = false,
  padding = 24,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => hoverable && setHover(true),
    onMouseLeave: () => hoverable && setHover(false),
    style: {
      background: 'var(--bg-page)',
      border: '1px solid var(--border-default)',
      borderRadius: 'var(--radius-card)',
      padding,
      boxShadow: hover ? 'var(--shadow-md)' : 'var(--shadow-sm)',
      transform: hover ? 'translateY(var(--hover-lift))' : 'none',
      transition: `all var(--motion-small) var(--ease-out)`,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Card.jsx", error: String((e && e.message) || e) }); }

// components/data-display/ProgressBar.jsx
try { (() => {
function ProgressBar({
  value = 0,
  label,
  showValue = true,
  tone = 'accent',
  height = 8,
  style
}) {
  const track = 'var(--bg-surface-secondary)';
  const fill = tone === 'accent' ? 'var(--brand-accent)' : tone === 'secondary' ? 'var(--brand-secondary)' : 'var(--brand-primary)';
  const pct = Math.max(0, Math.min(100, value));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      ...style
    }
  }, (label || showValue) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      font: 'var(--text-body-sm)',
      color: 'var(--text-secondary)',
      marginBottom: 'var(--space-2)'
    }
  }, label && /*#__PURE__*/React.createElement("span", null, label), showValue && /*#__PURE__*/React.createElement("span", null, pct, "%")), /*#__PURE__*/React.createElement("div", {
    style: {
      height,
      background: track,
      borderRadius: 'var(--radius-full)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: pct + '%',
      height: '100%',
      background: fill,
      borderRadius: 'var(--radius-full)',
      transition: 'width var(--motion-progress) var(--ease-out)'
    }
  })));
}
Object.assign(__ds_scope, { ProgressBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/ProgressBar.jsx", error: String((e && e.message) || e) }); }

// components/data-display/StatCard.jsx
try { (() => {
function StatCard({
  value,
  label,
  icon,
  trend,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      padding: 24,
      background: 'var(--bg-surface)',
      borderRadius: 'var(--radius-card)',
      border: '1px solid var(--border-default)',
      minWidth: 160,
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--brand-secondary)'
    }
  }, icon), trend && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: trend > 0 ? 'var(--color-success)' : 'var(--color-danger)'
    }
  }, trend > 0 ? '↑' : '↓', " ", Math.abs(trend), "%")), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-h1)',
      color: 'var(--text-primary)',
      letterSpacing: 'var(--letter-spacing-tight)'
    }
  }, value), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--text-secondary)'
    }
  }, label));
}
Object.assign(__ds_scope, { StatCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/StatCard.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Tabs.jsx
try { (() => {
const {
  useState
} = React;
function Tabs({
  tabs,
  defaultValue,
  onChange,
  style
}) {
  const [active, setActive] = useState(defaultValue || tabs[0] && tabs[0].value);
  const select = v => {
    setActive(v);
    onChange && onChange(v);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: style
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4,
      borderBottom: '1px solid var(--border-default)'
    }
  }, tabs.map(t => /*#__PURE__*/React.createElement("button", {
    key: t.value,
    onClick: () => select(t.value),
    style: {
      padding: '12px 20px',
      border: 'none',
      background: 'none',
      cursor: 'pointer',
      font: active === t.value ? 'var(--text-body-md-medium)' : 'var(--text-body-md)',
      color: active === t.value ? 'var(--brand-primary)' : 'var(--text-secondary)',
      borderBottom: `2px solid ${active === t.value ? 'var(--brand-secondary)' : 'transparent'}`,
      marginBottom: -1,
      transition: 'color var(--motion-small) var(--ease-out)'
    }
  }, t.label))), tabs.map(t => t.value === active && /*#__PURE__*/React.createElement("div", {
    key: t.value,
    style: {
      paddingTop: 20
    }
  }, t.content)));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/education/Stepper.jsx
try { (() => {
function Stepper({
  steps = [],
  current = 0,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      width: '100%',
      ...style
    }
  }, steps.map((step, i) => {
    const done = i < current;
    const active = i === current;
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: step
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 32,
        height: 32,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: done ? 'var(--brand-accent)' : active ? 'var(--brand-secondary)' : 'var(--bg-surface-secondary)',
        color: done || active ? 'white' : 'var(--text-secondary)',
        font: 'var(--text-body-sm-medium)',
        transition: 'all var(--motion-small) var(--ease-out)',
        flexShrink: 0
      }
    }, done ? '✓' : i + 1), /*#__PURE__*/React.createElement("span", {
      style: {
        font: 'var(--text-caption)',
        color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
        whiteSpace: 'nowrap'
      }
    }, step)), i < steps.length - 1 && /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        height: 2,
        background: i < current ? 'var(--brand-accent)' : 'var(--border-default)',
        margin: '0 8px 20px'
      }
    }));
  }));
}
Object.assign(__ds_scope, { Stepper });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/education/Stepper.jsx", error: String((e && e.message) || e) }); }

// components/education/SubjectCard.jsx
try { (() => {
function SubjectCard({
  icon,
  name,
  description,
  tutorCount,
  onBook,
  style
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      padding: 24,
      background: 'var(--bg-page)',
      border: '1px solid var(--border-default)',
      borderRadius: 'var(--radius-card)',
      boxShadow: hover ? 'var(--shadow-md)' : 'var(--shadow-sm)',
      transform: hover ? 'translateY(var(--hover-lift))' : 'none',
      transition: 'all var(--motion-small) var(--ease-out)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 48,
      height: 48,
      borderRadius: 'var(--radius-sm)',
      background: 'var(--bg-brand-subtle)',
      color: 'var(--brand-secondary)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, icon), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-h3)',
      color: 'var(--text-primary)',
      marginBottom: 6
    }
  }, name), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--text-secondary)'
    }
  }, description)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--text-secondary)'
    }
  }, tutorCount, " tutors available"), /*#__PURE__*/React.createElement("button", {
    onClick: onBook,
    style: {
      border: 'none',
      background: 'none',
      color: 'var(--brand-secondary)',
      font: 'var(--text-body-sm-medium)',
      cursor: 'pointer'
    }
  }, "Book Trial \u2192")));
}
Object.assign(__ds_scope, { SubjectCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/education/SubjectCard.jsx", error: String((e && e.message) || e) }); }

// components/education/Testimonial.jsx
try { (() => {
function Testimonial({
  quote,
  name,
  role,
  photo,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
      padding: 32,
      background: 'var(--bg-surface)',
      borderRadius: 'var(--radius-card)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body-lg)',
      color: 'var(--text-primary)',
      lineHeight: 1.6
    }
  }, "\u201C", quote, "\u201D"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Avatar, {
    name: name,
    src: photo,
    size: 44
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-body-md-medium)',
      color: 'var(--text-primary)'
    }
  }, name), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--text-secondary)'
    }
  }, role))));
}
Object.assign(__ds_scope, { Testimonial });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/education/Testimonial.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Badge.jsx
try { (() => {
const tones = {
  neutral: {
    bg: 'var(--bg-surface-secondary)',
    color: 'var(--text-secondary)'
  },
  brand: {
    bg: 'var(--bg-brand-subtle)',
    color: 'var(--brand-secondary)'
  },
  accent: {
    bg: 'var(--bg-accent-subtle)',
    color: 'var(--emerald-700)'
  },
  success: {
    bg: 'var(--color-success-bg)',
    color: '#15803D'
  },
  warning: {
    bg: 'var(--color-warning-bg)',
    color: '#B45309'
  },
  danger: {
    bg: 'var(--color-danger-bg)',
    color: '#B91C1C'
  }
};
function Badge({
  children,
  tone = 'neutral',
  style
}) {
  const t = tones[tone] || tones.neutral;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '4px 10px',
      borderRadius: 'var(--radius-full)',
      font: 'var(--text-caption)',
      background: t.bg,
      color: t.color,
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Badge.jsx", error: String((e && e.message) || e) }); }

// components/education/LessonCard.jsx
try { (() => {
function LessonCard({
  subject,
  tutor,
  tutorPhoto,
  time,
  date,
  status = 'upcoming',
  onJoin,
  style
}) {
  const toneMap = {
    upcoming: 'brand',
    completed: 'success',
    cancelled: 'danger'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      padding: 20,
      background: 'var(--bg-page)',
      border: '1px solid var(--border-default)',
      borderRadius: 'var(--radius-card)',
      boxShadow: 'var(--shadow-sm)',
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Avatar, {
    name: tutor,
    src: tutorPhoto,
    size: 48
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-body-md-medium)',
      color: 'var(--text-primary)'
    }
  }, subject), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--text-secondary)'
    }
  }, "with ", tutor, " \xB7 ", date, ", ", time)), /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: toneMap[status]
  }, status[0].toUpperCase() + status.slice(1)), status === 'upcoming' && onJoin && /*#__PURE__*/React.createElement("button", {
    onClick: onJoin,
    style: {
      border: 'none',
      background: 'var(--brand-secondary)',
      color: 'white',
      padding: '10px 20px',
      borderRadius: 'var(--radius-button)',
      font: 'var(--text-button-sm)',
      cursor: 'pointer'
    }
  }, "Join"));
}
Object.assign(__ds_scope, { LessonCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/education/LessonCard.jsx", error: String((e && e.message) || e) }); }

// components/feedback/BottomSheet.jsx
try { (() => {
// Mobile bottom sheet — preferred over modals on mobile. Snap points 30/60/90%,
// drag handle, blurred backdrop, body content scrolls.
function BottomSheet({
  open,
  title,
  onClose,
  snap = 60,
  children,
  style
}) {
  if (!open) return null;
  const height = typeof snap === 'number' ? snap + '%' : snap;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 70,
      background: 'rgba(15,23,42,0.45)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'flex-end',
      animation: 'acadaim-sheet-scrim var(--motion-drawer) var(--ease-out)'
    }
  }, /*#__PURE__*/React.createElement("style", null, `
        @keyframes acadaim-sheet-scrim { from { opacity: 0; } to { opacity: 1; } }
        @keyframes acadaim-sheet-up { from { transform: translateY(100%); } to { transform: translateY(0); } }
        @media (prefers-reduced-motion: reduce) {
          @keyframes acadaim-sheet-up { from { opacity: 0; } to { opacity: 1; } }
        }
      `), /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      width: '100%',
      height,
      background: 'var(--bg-page)',
      borderTopLeftRadius: 'var(--radius-lg)',
      borderTopRightRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-lg)',
      display: 'flex',
      flexDirection: 'column',
      padding: 'var(--space-2) var(--margin-mobile) calc(var(--safe-bottom) + var(--margin-mobile))',
      animation: 'acadaim-sheet-up var(--motion-drawer) var(--ease-out)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 4,
      borderRadius: 'var(--radius-full)',
      background: 'var(--border-strong)',
      margin: '8px auto 12px',
      flexShrink: 0
    }
  }), title && /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-h3)',
      color: 'var(--text-primary)',
      marginBottom: 'var(--space-4)'
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto'
    }
  }, children)));
}
Object.assign(__ds_scope, { BottomSheet });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/BottomSheet.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function Dialog({
  open,
  title,
  children,
  footer,
  onClose,
  width = 480
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(15, 23, 42, 0.45)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100,
      backdropFilter: 'blur(8px)',
      animation: 'acadaim-scrim var(--motion-medium) var(--ease-out)'
    },
    onClick: onClose
  }, /*#__PURE__*/React.createElement("style", null, `
        @keyframes acadaim-scrim { from { opacity: 0; } to { opacity: 1; } }
        @keyframes acadaim-modal { from { opacity: 0; transform: scale(0.98); } to { opacity: 1; transform: scale(1); } }
        @media (prefers-reduced-motion: reduce) { @keyframes acadaim-modal { from { opacity: 0; } to { opacity: 1; } } }
      `), /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      width,
      maxWidth: '90vw',
      background: 'var(--bg-page)',
      borderRadius: 'var(--radius-dialog)',
      boxShadow: 'var(--shadow-lg)',
      padding: 32,
      display: 'flex',
      flexDirection: 'column',
      gap: 20,
      animation: 'acadaim-modal var(--motion-medium) var(--ease-out)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      font: 'var(--text-h3)',
      color: 'var(--text-primary)'
    }
  }, title), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Close",
    style: {
      border: 'none',
      background: 'transparent',
      fontSize: 22,
      cursor: 'pointer',
      color: 'var(--text-secondary)'
    }
  }, "\xD7")), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-body-md)',
      color: 'var(--text-secondary)'
    }
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      justifyContent: 'flex-end'
    }
  }, footer)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tag.jsx
try { (() => {
function Tag({
  children,
  selected = false,
  onClick,
  style
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("span", {
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      padding: '8px 16px',
      borderRadius: 'var(--radius-full)',
      font: 'var(--text-body-sm-medium)',
      cursor: onClick ? 'pointer' : 'default',
      border: `1px solid ${selected ? 'var(--brand-secondary)' : 'var(--border-default)'}`,
      background: selected ? 'var(--bg-brand-subtle)' : hover ? 'var(--bg-surface)' : 'var(--bg-page)',
      color: selected ? 'var(--brand-secondary)' : 'var(--text-primary)',
      transition: 'all var(--motion-hover) var(--ease-out)',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
const icons = {
  success: 'check-circle',
  warning: 'alert-triangle',
  danger: 'alert-circle',
  info: 'info'
};
const colors = {
  success: 'var(--color-success)',
  warning: 'var(--color-warning)',
  danger: 'var(--color-danger)',
  info: 'var(--brand-secondary)'
};
function Toast({
  title,
  description,
  tone = 'info',
  onClose,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    role: "status",
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start',
      width: 360,
      padding: 16,
      background: 'var(--bg-page)',
      border: '1px solid var(--border-default)',
      borderRadius: 'var(--radius-card)',
      boxShadow: 'var(--shadow-lg)',
      animation: 'acadaim-toast var(--motion-small) var(--ease-out)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      borderRadius: '50%',
      background: colors[tone],
      flexShrink: 0,
      marginTop: 2
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-body-md-medium)',
      color: 'var(--text-primary)'
    }
  }, title), description && /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--text-secondary)',
      marginTop: 4
    }
  }, description)), onClose && /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Dismiss",
    style: {
      border: 'none',
      background: 'transparent',
      color: 'var(--text-secondary)',
      cursor: 'pointer',
      fontSize: 18,
      lineHeight: 1
    }
  }, "\xD7"), /*#__PURE__*/React.createElement("style", null, `
        @keyframes acadaim-toast { from { opacity: 0; transform: translateX(16px); } to { opacity: 1; transform: translateX(0); } }
        @media (prefers-reduced-motion: reduce) { @keyframes acadaim-toast { from { opacity: 0; } to { opacity: 1; } } }
      `));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
const {
  useState,
  useRef
} = React;
function Tooltip({
  children,
  content,
  side = 'top',
  delay = 300
}) {
  const [show, setShow] = useState(false);
  const timer = useRef(null);
  const pos = {
    top: {
      bottom: '100%',
      left: '50%',
      marginBottom: 8,
      '--tt-x': '-50%',
      '--tt-from': '4px'
    },
    bottom: {
      top: '100%',
      left: '50%',
      marginTop: 8,
      '--tt-x': '-50%',
      '--tt-from': '-4px'
    }
  }[side] || {};
  const open = () => {
    timer.current = setTimeout(() => setShow(true), delay);
  };
  const close = () => {
    clearTimeout(timer.current);
    setShow(false);
  };
  return /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'inline-flex'
    },
    onMouseEnter: open,
    onMouseLeave: close,
    onFocus: open,
    onBlur: close
  }, children, show && /*#__PURE__*/React.createElement("span", {
    role: "tooltip",
    style: {
      position: 'absolute',
      ...pos,
      transform: `translateX(var(--tt-x))`,
      whiteSpace: 'nowrap',
      background: 'var(--navy-900)',
      color: 'var(--text-inverse)',
      font: 'var(--text-caption)',
      padding: '6px 12px',
      borderRadius: 'var(--radius-sm)',
      boxShadow: 'var(--shadow-md)',
      zIndex: 50,
      pointerEvents: 'none',
      animation: 'acadaim-tooltip var(--motion-hover) var(--ease-out)'
    }
  }, /*#__PURE__*/React.createElement("style", null, `
            @keyframes acadaim-tooltip {
              from { opacity: 0; transform: translateX(var(--tt-x)) translateY(var(--tt-from)); }
              to { opacity: 1; transform: translateX(var(--tt-x)) translateY(0); }
            }
          `), content));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const sizes = {
  sm: {
    padding: '0 16px',
    height: 40,
    font: 'var(--text-button-sm)'
  },
  md: {
    padding: '0 24px',
    height: 48,
    font: 'var(--text-button)'
  },
  lg: {
    padding: '0 32px',
    height: 56,
    font: 'var(--text-button)'
  }
};
const variants = {
  primary: {
    background: 'var(--brand-primary)',
    color: 'var(--text-inverse)',
    border: '1px solid transparent'
  },
  secondary: {
    background: 'var(--brand-secondary)',
    color: 'var(--text-inverse)',
    border: '1px solid transparent'
  },
  outline: {
    background: 'transparent',
    color: 'var(--text-primary)',
    border: '1px solid var(--border-strong)'
  },
  ghost: {
    background: 'transparent',
    color: 'var(--text-primary)',
    border: '1px solid transparent'
  },
  accent: {
    background: 'var(--brand-accent)',
    color: 'var(--text-on-accent)',
    border: '1px solid transparent'
  }
};
function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  disabled = false,
  fullWidth = false,
  onClick,
  type = 'button',
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [active, setActive] = React.useState(false);
  const v = variants[variant] || variants.primary;
  const s = sizes[size] || sizes.md;
  const hoverBg = {
    primary: 'var(--navy-800)',
    secondary: 'var(--brand-secondary-hover)',
    accent: 'var(--emerald-700)',
    outline: 'var(--bg-surface)',
    ghost: 'var(--bg-surface)'
  }[variant];
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setActive(false);
    },
    onMouseDown: () => setActive(true),
    onMouseUp: () => setActive(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      width: fullWidth ? '100%' : 'auto',
      minHeight: s.height,
      padding: s.padding,
      font: s.font,
      borderRadius: 'var(--radius-button)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.45 : 1,
      transition: `background var(--motion-hover) var(--ease-out), box-shadow var(--motion-hover) var(--ease-out), transform var(--motion-instant) var(--ease-out)`,
      transform: active ? 'scale(var(--press-scale))' : hover ? 'translateY(var(--hover-lift))' : 'none',
      boxShadow: hover && !disabled ? 'var(--shadow-md)' : 'none',
      ...v,
      background: hover && !disabled && hoverBg ? hoverBg : v.background,
      ...style
    }
  }, rest), icon && iconPosition === 'left' ? icon : null, children, icon && iconPosition === 'right' ? icon : null);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Button.jsx", error: String((e && e.message) || e) }); }

// components/education/PricingCard.jsx
try { (() => {
function PricingCard({
  name,
  price,
  period = 'month',
  description,
  features = [],
  highlighted = false,
  ctaLabel = 'Get Started',
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
      padding: 32,
      background: highlighted ? 'var(--navy-900)' : 'var(--bg-page)',
      border: `1px solid ${highlighted ? 'var(--navy-900)' : 'var(--border-default)'}`,
      borderRadius: 'var(--radius-card)',
      boxShadow: highlighted ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-h3)',
      color: highlighted ? 'white' : 'var(--text-primary)'
    }
  }, name), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-body-sm)',
      color: highlighted ? 'var(--text-inverse-secondary)' : 'var(--text-secondary)',
      marginTop: 4
    }
  }, description)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-display-4)',
      color: highlighted ? 'white' : 'var(--text-primary)'
    }
  }, "$", price), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-body-sm)',
      color: highlighted ? 'var(--text-inverse-secondary)' : 'var(--text-secondary)'
    }
  }, "/", period)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, features.map(f => /*#__PURE__*/React.createElement("div", {
    key: f,
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'center',
      font: 'var(--text-body-sm)',
      color: highlighted ? 'var(--text-inverse-secondary)' : 'var(--text-secondary)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: highlighted ? 'var(--brand-accent)' : 'var(--brand-accent)'
    }
  }, "\u2713"), " ", f))), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: highlighted ? 'accent' : 'outline',
    fullWidth: true,
    style: highlighted ? {} : {}
  }, ctaLabel));
}
Object.assign(__ds_scope, { PricingCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/education/PricingCard.jsx", error: String((e && e.message) || e) }); }

// components/education/TutorCard.jsx
try { (() => {
function TutorCard({
  name,
  photo,
  subjects = [],
  rating,
  reviews,
  experience,
  languages = [],
  rate,
  verified,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      padding: 24,
      background: 'var(--bg-page)',
      border: '1px solid var(--border-default)',
      borderRadius: 'var(--radius-card)',
      boxShadow: 'var(--shadow-sm)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Avatar, {
    name: name,
    src: photo,
    size: 64,
    status: "online"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-h3)',
      color: 'var(--text-primary)'
    }
  }, name), verified && /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: "accent"
  }, "Verified")), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--text-secondary)'
    }
  }, subjects.join(' · ')))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20,
      font: 'var(--text-body-sm)',
      color: 'var(--text-secondary)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "\u2605 ", rating, " (", reviews, ")"), /*#__PURE__*/React.createElement("span", null, experience, " yrs experience")), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--text-secondary)'
    }
  }, "Speaks ", languages.join(', ')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-h3)',
      color: 'var(--text-primary)'
    }
  }, "$", rate, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--text-secondary)'
    }
  }, "/hr")), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "primary",
    size: "sm"
  }, "Book Trial")));
}
Object.assign(__ds_scope, { TutorCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/education/TutorCard.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function Checkbox({
  label,
  checked,
  onChange,
  disabled,
  style
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    onClick: () => !disabled && onChange && onChange(!checked),
    style: {
      width: 20,
      height: 20,
      borderRadius: 6,
      border: `1.5px solid ${checked ? 'var(--brand-secondary)' : 'var(--border-strong)'}`,
      background: checked ? 'var(--brand-secondary)' : 'var(--bg-page)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all var(--motion-micro) var(--ease-out)',
      flexShrink: 0
    }
  }, checked && /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "white",
    strokeWidth: "3",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("polyline", {
    points: "20 6 9 17 4 12"
  }))), label && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-body-md)',
      color: 'var(--text-primary)'
    }
  }, label));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const sizeMap = {
  sm: 36,
  md: 44,
  lg: 52
};
function IconButton({
  icon,
  size = 'md',
  variant = 'ghost',
  label,
  onClick,
  disabled,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const dim = sizeMap[size] || sizeMap.md;
  const bg = variant === 'filled' ? 'var(--bg-surface-secondary)' : 'transparent';
  const hoverBg = variant === 'filled' ? 'var(--slate-200)' : 'var(--bg-surface)';
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": label,
    title: label,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      width: dim,
      height: dim,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 'var(--radius-full)',
      border: 'none',
      background: hover && !disabled ? hoverBg : bg,
      color: 'var(--text-primary)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.4 : 1,
      transition: `background var(--motion-hover) var(--ease-out)`,
      ...style
    }
  }, rest), icon);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
function Input({
  label,
  placeholder,
  type = 'text',
  value,
  onChange,
  error,
  hint,
  icon,
  disabled = false,
  required = false,
  style,
  ...rest
}) {
  const [focused, setFocused] = useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      width: '100%',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    style: {
      font: 'var(--text-body-sm-medium)',
      color: 'var(--text-primary)'
    }
  }, label, required && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-danger)'
    }
  }, " *")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center'
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 16,
      display: 'flex',
      color: 'var(--text-secondary)'
    }
  }, icon), /*#__PURE__*/React.createElement("input", _extends({
    type: type,
    value: value,
    placeholder: placeholder,
    disabled: disabled,
    onChange: onChange,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      width: '100%',
      height: 48,
      padding: icon ? '0 16px 0 44px' : '0 16px',
      font: 'var(--text-body-md)',
      color: 'var(--text-primary)',
      background: disabled ? 'var(--bg-surface)' : 'var(--bg-page)',
      border: `1px solid ${error ? 'var(--color-danger)' : focused ? 'var(--border-focus)' : 'var(--border-default)'}`,
      borderRadius: 'var(--radius-input)',
      outline: 'none',
      boxShadow: focused ? 'var(--shadow-focus)' : 'none',
      transition: `border-color var(--motion-small) var(--ease-out), box-shadow var(--motion-small) var(--ease-out)`
    }
  }, rest))), (error || hint) && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: error ? 'var(--color-danger)' : 'var(--text-secondary)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function Radio({
  label,
  checked,
  onChange,
  disabled,
  style
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    onClick: () => !disabled && onChange && onChange(),
    style: {
      width: 20,
      height: 20,
      borderRadius: '50%',
      border: `1.5px solid ${checked ? 'var(--brand-secondary)' : 'var(--border-strong)'}`,
      background: 'var(--bg-page)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      transition: 'border-color var(--motion-micro) var(--ease-out)'
    }
  }, checked && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 10,
      height: 10,
      borderRadius: '50%',
      background: 'var(--brand-secondary)'
    }
  })), label && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-body-md)',
      color: 'var(--text-primary)'
    }
  }, label));
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
const {
  useState
} = React;
function Select({
  label,
  options = [],
  value,
  onChange,
  placeholder = 'Select…',
  disabled,
  style
}) {
  const [open, setOpen] = useState(false);
  const selected = options.find(o => o.value === value);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      width: '100%',
      position: 'relative',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    style: {
      font: 'var(--text-body-sm-medium)',
      color: 'var(--text-primary)'
    }
  }, label), /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: disabled,
    onClick: () => setOpen(o => !o),
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 48,
      padding: '0 16px',
      width: '100%',
      font: 'var(--text-body-md)',
      color: selected ? 'var(--text-primary)' : 'var(--text-secondary)',
      background: 'var(--bg-page)',
      border: `1px solid ${open ? 'var(--border-focus)' : 'var(--border-default)'}`,
      borderRadius: 'var(--radius-input)',
      boxShadow: open ? 'var(--shadow-focus)' : 'none',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1
    }
  }, /*#__PURE__*/React.createElement("span", null, selected ? selected.label : placeholder), /*#__PURE__*/React.createElement("span", {
    style: {
      transform: open ? 'rotate(180deg)' : 'none',
      transition: 'transform var(--motion-micro) var(--ease-out)',
      color: 'var(--text-secondary)'
    }
  }, "\u25BE")), open && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: label ? 80 : 52,
      left: 0,
      right: 0,
      background: 'var(--bg-page)',
      border: '1px solid var(--border-default)',
      borderRadius: 'var(--radius-input)',
      boxShadow: 'var(--shadow-lg)',
      padding: 8,
      zIndex: 20,
      maxHeight: 240,
      overflowY: 'auto'
    }
  }, options.map(o => /*#__PURE__*/React.createElement("div", {
    key: o.value,
    onClick: () => {
      onChange && onChange(o.value);
      setOpen(false);
    },
    style: {
      padding: '10px 12px',
      borderRadius: 'var(--radius-sm)',
      font: 'var(--text-body-md)',
      color: 'var(--text-primary)',
      background: o.value === value ? 'var(--bg-brand-subtle)' : 'transparent',
      cursor: 'pointer'
    },
    onMouseEnter: e => e.currentTarget.style.background = 'var(--bg-surface)',
    onMouseLeave: e => e.currentTarget.style.background = o.value === value ? 'var(--bg-brand-subtle)' : 'transparent'
  }, o.label))));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/SelectableTile.jsx
try { (() => {
function SelectableTile({
  children,
  selected = false,
  icon,
  onClick,
  align = 'row',
  style
}) {
  const column = align === 'column';
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    role: "button",
    "aria-pressed": selected,
    style: {
      display: 'flex',
      flexDirection: column ? 'column' : 'row',
      alignItems: 'center',
      justifyContent: column ? 'center' : 'flex-start',
      gap: column ? 'var(--space-1)' : 'var(--space-4)',
      textAlign: column ? 'center' : 'left',
      padding: 'var(--space-5)',
      borderRadius: 'var(--radius-card)',
      border: `1px solid ${selected ? 'var(--brand-secondary)' : 'var(--border-default)'}`,
      background: selected ? 'var(--bg-brand-subtle)' : 'var(--bg-page)',
      color: 'var(--text-primary)',
      font: 'var(--text-body-md-medium)',
      cursor: 'pointer',
      transition: 'all var(--motion-small) var(--ease-out)',
      ...style
    },
    onMouseEnter: e => {
      if (!selected) {
        e.currentTarget.style.boxShadow = 'var(--shadow-md)';
        e.currentTarget.style.transform = 'translateY(var(--hover-lift))';
      }
    },
    onMouseLeave: e => {
      e.currentTarget.style.boxShadow = 'none';
      e.currentTarget.style.transform = 'none';
    }
  }, icon, children);
}
Object.assign(__ds_scope, { SelectableTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SelectableTile.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function Switch({
  checked,
  onChange,
  disabled,
  label,
  style
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    onClick: () => !disabled && onChange && onChange(!checked),
    style: {
      width: 44,
      height: 24,
      borderRadius: 'var(--radius-full)',
      background: checked ? 'var(--brand-accent)' : 'var(--slate-200)',
      position: 'relative',
      transition: 'background var(--motion-small) var(--ease-out)',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 2,
      left: checked ? 22 : 2,
      width: 20,
      height: 20,
      borderRadius: '50%',
      background: 'white',
      boxShadow: 'var(--shadow-sm)',
      transition: 'left var(--motion-small) var(--ease-out)'
    }
  })), label && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-body-md)',
      color: 'var(--text-primary)'
    }
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/BottomNav.jsx
try { (() => {
// Mobile bottom tab bar — max 5 tabs, always visible, safe-area aware.
function BottomNav({
  items = [],
  activeKey,
  onSelect,
  style
}) {
  const tabs = items.slice(0, 5);
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 40,
      display: 'flex',
      background: 'var(--bg-page)',
      borderTop: '1px solid var(--border-default)',
      borderTopLeftRadius: 'var(--radius-lg)',
      borderTopRightRadius: 'var(--radius-lg)',
      boxShadow: '0 -2px 8px rgba(15,23,42,0.04)',
      paddingBottom: 'var(--safe-bottom)',
      ...style
    }
  }, tabs.map(item => {
    const active = activeKey === item.key;
    return /*#__PURE__*/React.createElement("button", {
      key: item.key,
      onClick: () => onSelect && onSelect(item.key),
      "aria-label": item.label,
      "aria-current": active ? 'page' : undefined,
      style: {
        flex: 1,
        minHeight: 'var(--bottomnav-height)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        color: active ? 'var(--brand-secondary)' : 'var(--text-secondary)',
        transition: 'color var(--motion-hover) var(--ease-out)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'flex'
      }
    }, item.icon), /*#__PURE__*/React.createElement("span", {
      style: {
        font: 'var(--text-caption)',
        fontWeight: active ? 600 : 500
      }
    }, item.label));
  }));
}
Object.assign(__ds_scope, { BottomNav });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/BottomNav.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Breadcrumbs.jsx
try { (() => {
function Breadcrumbs({
  items = [],
  style
}) {
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      font: 'var(--text-body-sm)',
      ...style
    }
  }, items.map((item, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: item.label
  }, i > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--slate-300)'
    }
  }, "/"), i === items.length - 1 ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-primary)'
    }
  }, item.label) : /*#__PURE__*/React.createElement("a", {
    href: item.href || '#',
    style: {
      color: 'var(--text-secondary)',
      textDecoration: 'none'
    }
  }, item.label))));
}
Object.assign(__ds_scope, { Breadcrumbs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Breadcrumbs.jsx", error: String((e && e.message) || e) }); }

// components/navigation/CommandPalette.jsx
try { (() => {
// Global command palette (⌘K / Ctrl+K). Fuzzy search across pages, records,
// and actions — not navigation only. Open state is controlled by the parent.
function fuzzy(query, text) {
  query = query.toLowerCase().trim();
  text = text.toLowerCase();
  if (!query) return true;
  let i = 0;
  for (const ch of text) {
    if (ch === query[i]) i++;
    if (i === query.length) return true;
  }
  return text.includes(query);
}
function CommandPalette({
  open,
  onClose,
  groups = [],
  placeholder = 'Search or type a command…'
}) {
  const [query, setQuery] = React.useState('');
  const [active, setActive] = React.useState(0);
  const inputRef = React.useRef(null);
  const flat = [];
  const filtered = groups.map(g => {
    const items = g.items.filter(it => fuzzy(query, it.label + ' ' + (it.hint || '')));
    items.forEach(it => flat.push(it));
    return {
      ...g,
      items
    };
  }).filter(g => g.items.length);
  React.useEffect(() => {
    if (open) {
      setQuery('');
      setActive(0);
      setTimeout(() => inputRef.current && inputRef.current.focus(), 20);
    }
  }, [open]);
  React.useEffect(() => {
    setActive(0);
  }, [query]);
  React.useEffect(() => {
    if (!open) return;
    const onKey = e => {
      if (e.key === 'Escape') {
        onClose && onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActive(a => Math.min(a + 1, flat.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActive(a => Math.max(a - 1, 0));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const it = flat[active];
        if (it) {
          it.onSelect && it.onSelect();
          onClose && onClose();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, flat, active, onClose]);
  if (!open) return null;
  let idx = -1;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 120,
      background: 'rgba(15,23,42,0.45)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'center',
      paddingTop: '12vh',
      animation: 'acadaim-cmd-scrim var(--motion-fast) var(--ease-out)'
    }
  }, /*#__PURE__*/React.createElement("style", null, `
        @keyframes acadaim-cmd-scrim { from { opacity: 0; } to { opacity: 1; } }
        @keyframes acadaim-cmd-pop { from { opacity: 0; transform: scale(0.98); } to { opacity: 1; transform: scale(1); } }
        @media (prefers-reduced-motion: reduce) { @keyframes acadaim-cmd-pop { from { opacity: 0; } to { opacity: 1; } } }
      `), /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      width: 640,
      maxWidth: '92vw',
      maxHeight: '70vh',
      background: 'var(--bg-page)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-lg)',
      border: '1px solid var(--border-default)',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      animation: 'acadaim-cmd-pop var(--motion-medium) var(--ease-out)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '0 20px',
      borderBottom: '1px solid var(--border-default)'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "var(--text-secondary)",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "8"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "21",
    y1: "21",
    x2: "16.65",
    y2: "16.65"
  })), /*#__PURE__*/React.createElement("input", {
    ref: inputRef,
    value: query,
    onChange: e => setQuery(e.target.value),
    placeholder: placeholder,
    style: {
      flex: 1,
      height: 56,
      border: 'none',
      outline: 'none',
      font: 'var(--text-body-lg)',
      color: 'var(--text-primary)',
      background: 'transparent'
    }
  }), /*#__PURE__*/React.createElement("kbd", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--text-secondary)',
      background: 'var(--bg-surface)',
      padding: '3px 8px',
      borderRadius: 6,
      border: '1px solid var(--border-default)'
    }
  }, "Esc")), /*#__PURE__*/React.createElement("div", {
    style: {
      overflowY: 'auto',
      padding: 8
    }
  }, filtered.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '32px 20px',
      textAlign: 'center',
      font: 'var(--text-body-sm)',
      color: 'var(--text-secondary)'
    }
  }, "No results for \u201C", query, "\u201D"), filtered.map(g => /*#__PURE__*/React.createElement("div", {
    key: g.label,
    style: {
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-overline)',
      color: 'var(--text-secondary)',
      padding: '10px 12px 6px'
    }
  }, g.label), g.items.map(it => {
    idx++;
    const on = idx === active;
    const myIdx = idx;
    return /*#__PURE__*/React.createElement("div", {
      key: it.label,
      onMouseEnter: () => setActive(myIdx),
      onClick: () => {
        it.onSelect && it.onSelect();
        onClose && onClose();
      },
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '10px 12px',
        borderRadius: 'var(--radius-sm)',
        cursor: 'pointer',
        background: on ? 'var(--bg-brand-subtle)' : 'transparent',
        color: on ? 'var(--brand-secondary)' : 'var(--text-primary)'
      }
    }, it.icon && /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'flex',
        color: on ? 'var(--brand-secondary)' : 'var(--text-secondary)'
      }
    }, it.icon), /*#__PURE__*/React.createElement("span", {
      style: {
        font: 'var(--text-body-md)',
        flex: 1
      }
    }, it.label), it.hint && /*#__PURE__*/React.createElement("span", {
      style: {
        font: 'var(--text-caption)',
        color: 'var(--text-secondary)'
      }
    }, it.hint), it.shortcut && /*#__PURE__*/React.createElement("kbd", {
      style: {
        font: 'var(--text-caption)',
        color: 'var(--text-secondary)',
        background: 'var(--bg-surface)',
        padding: '2px 6px',
        borderRadius: 5,
        border: '1px solid var(--border-default)'
      }
    }, it.shortcut));
  }))))));
}
Object.assign(__ds_scope, { CommandPalette });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/CommandPalette.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Footer.jsx
try { (() => {
const columns = [{
  title: 'Product',
  links: ['Subjects', 'Tutors', 'Pricing', 'AI Tutor']
}, {
  title: 'Company',
  links: ['About', 'Careers', 'Press']
}, {
  title: 'Support',
  links: ['Help Center', 'Contact', 'Trust & Safety']
}, {
  title: 'Legal',
  links: ['Privacy', 'Terms']
}];
function Footer({
  logo = 'Acadaim',
  tagline = 'Aim Higher. Learn Smarter.'
}) {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--navy-900)',
      color: 'var(--text-inverse-secondary)',
      padding: '80px 40px 40px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--grid-max-width)',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: '1.5fr repeat(4, 1fr)',
      gap: 32
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-h3)',
      color: 'white',
      marginBottom: 12
    }
  }, logo), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-body-sm)'
    }
  }, tagline)), columns.map(col => /*#__PURE__*/React.createElement("div", {
    key: col.title
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-overline)',
      color: 'white',
      marginBottom: 16,
      textTransform: 'none'
    }
  }, col.title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, col.links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--text-inverse-secondary)',
      textDecoration: 'none'
    }
  }, l)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--grid-max-width)',
      margin: '64px auto 0',
      paddingTop: 24,
      borderTop: '1px solid rgba(255,255,255,0.1)',
      font: 'var(--text-caption)'
    }
  }, "\xA9 2026 Acadaim. All rights reserved."));
}
Object.assign(__ds_scope, { Footer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Footer.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Navbar.jsx
try { (() => {
const {
  useState,
  useEffect
} = React;
function Navbar({
  logo,
  links = [],
  cta,
  transparent = false
}) {
  const [scrolled, setScrolled] = useState(!transparent);
  useEffect(() => {
    if (!transparent) return;
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [transparent]);
  const solid = !transparent || scrolled;
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      position: transparent ? 'fixed' : 'sticky',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 40,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 40px',
      height: 80,
      background: solid ? 'rgba(255,255,255,0.92)' : 'transparent',
      backdropFilter: solid ? 'blur(12px)' : 'none',
      borderBottom: solid ? '1px solid var(--border-default)' : '1px solid transparent',
      transition: 'all var(--motion-small) var(--ease-out)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-h3)',
      color: solid ? 'var(--text-primary)' : 'white',
      letterSpacing: 'var(--letter-spacing-tight)'
    }
  }, logo || 'Acadaim'), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 32,
      alignItems: 'center'
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l.label,
    href: l.href || '#',
    style: {
      font: 'var(--text-body-md-medium)',
      color: solid ? 'var(--text-secondary)' : 'rgba(255,255,255,0.9)',
      textDecoration: 'none'
    }
  }, l.label))), /*#__PURE__*/React.createElement("div", null, cta));
}
Object.assign(__ds_scope, { Navbar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Navbar.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Pagination.jsx
try { (() => {
function Pagination({
  page = 1,
  totalPages = 1,
  onChange,
  style
}) {
  const pages = Array.from({
    length: totalPages
  }, (_, i) => i + 1);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4,
      alignItems: 'center',
      ...style
    }
  }, /*#__PURE__*/React.createElement("button", {
    disabled: page <= 1,
    onClick: () => onChange && onChange(page - 1),
    style: navBtnStyle(false, page <= 1)
  }, "\u2039"), pages.map(p => /*#__PURE__*/React.createElement("button", {
    key: p,
    onClick: () => onChange && onChange(p),
    style: navBtnStyle(p === page)
  }, p)), /*#__PURE__*/React.createElement("button", {
    disabled: page >= totalPages,
    onClick: () => onChange && onChange(page + 1),
    style: navBtnStyle(false, page >= totalPages)
  }, "\u203A"));
}
function navBtnStyle(active, disabled) {
  return {
    width: 40,
    height: 40,
    borderRadius: 'var(--radius-sm)',
    border: 'none',
    background: active ? 'var(--brand-primary)' : 'transparent',
    color: active ? 'var(--text-inverse)' : disabled ? 'var(--slate-300)' : 'var(--text-primary)',
    font: 'var(--text-body-sm-medium)',
    cursor: disabled ? 'not-allowed' : 'pointer'
  };
}
Object.assign(__ds_scope, { Pagination });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Pagination.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Sidebar.jsx
try { (() => {
function Sidebar({
  brand = 'Acadaim',
  items = [],
  activeKey,
  onSelect,
  footer,
  collapsed = false,
  onToggle,
  style
}) {
  const width = collapsed ? 'var(--sidebar-collapsed)' : 'var(--sidebar-expanded)';
  const resolvedActive = activeKey ?? items.find(i => i.active)?.key;
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width,
      minHeight: '100vh',
      background: 'var(--bg-page)',
      borderRight: '1px solid var(--border-default)',
      padding: 'var(--space-4) var(--space-3)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-1)',
      transition: 'width var(--motion-sidebar) var(--ease-standard)',
      overflow: 'hidden',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: collapsed ? 'center' : 'space-between',
      padding: 'var(--space-2) var(--space-2) var(--space-6)',
      minHeight: 'var(--topbar-height)'
    }
  }, !collapsed && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-h3)',
      color: 'var(--text-primary)'
    }
  }, brand), onToggle && /*#__PURE__*/React.createElement("button", {
    onClick: onToggle,
    "aria-label": collapsed ? 'Expand sidebar' : 'Collapse sidebar',
    style: {
      border: 'none',
      background: 'transparent',
      cursor: 'pointer',
      color: 'var(--text-secondary)',
      display: 'flex',
      padding: 6,
      borderRadius: 'var(--radius-sm)'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "3",
    width: "18",
    height: "18",
    rx: "2"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "9",
    y1: "3",
    x2: "9",
    y2: "21"
  })))), items.map((item, idx) => {
    if (item.divider) return /*#__PURE__*/React.createElement("div", {
      key: 'd' + idx,
      style: {
        height: 1,
        background: 'var(--border-default)',
        margin: 'var(--space-2) var(--space-2)'
      }
    });
    const active = resolvedActive === item.key || item.active;
    return /*#__PURE__*/React.createElement("div", {
      key: item.key || item.label,
      onClick: () => onSelect && onSelect(item.key),
      title: collapsed ? item.label : undefined,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-3)',
        justifyContent: collapsed ? 'center' : 'flex-start',
        padding: 'var(--space-3)',
        minHeight: 44,
        borderRadius: 'var(--radius-sm)',
        font: 'var(--text-body-md-medium)',
        color: active ? 'var(--brand-secondary)' : 'var(--text-secondary)',
        background: active ? 'var(--bg-brand-subtle)' : 'transparent',
        cursor: 'pointer',
        whiteSpace: 'nowrap',
        transition: 'background var(--motion-fast) var(--ease-standard)'
      },
      onMouseEnter: e => {
        if (!active) e.currentTarget.style.background = 'var(--bg-surface)';
      },
      onMouseLeave: e => {
        if (!active) e.currentTarget.style.background = 'transparent';
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'flex',
        flexShrink: 0
      }
    }, item.icon), !collapsed && /*#__PURE__*/React.createElement("span", null, item.label));
  }), footer && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto',
      paddingTop: 'var(--space-3)'
    }
  }, footer));
}
Object.assign(__ds_scope, { Sidebar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Sidebar.jsx", error: String((e && e.message) || e) }); }

__ds_ns.BackgroundPattern = __ds_scope.BackgroundPattern;

__ds_ns.CitationChip = __ds_scope.CitationChip;

__ds_ns.FollowUpChips = __ds_scope.FollowUpChips;

__ds_ns.ThinkingDots = __ds_scope.ThinkingDots;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.AIPanel = __ds_scope.AIPanel;

__ds_ns.AnalyticsCard = __ds_scope.AnalyticsCard;

__ds_ns.Chart = __ds_scope.Chart;

__ds_ns.DashboardCard = __ds_scope.DashboardCard;

__ds_ns.EmptyState = __ds_scope.EmptyState;

__ds_ns.QuickAction = __ds_scope.QuickAction;

__ds_ns.Skeleton = __ds_scope.Skeleton;

__ds_ns.TopBar = __ds_scope.TopBar;

__ds_ns.Accordion = __ds_scope.Accordion;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.ProgressBar = __ds_scope.ProgressBar;

__ds_ns.StatCard = __ds_scope.StatCard;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.LessonCard = __ds_scope.LessonCard;

__ds_ns.PricingCard = __ds_scope.PricingCard;

__ds_ns.Stepper = __ds_scope.Stepper;

__ds_ns.SubjectCard = __ds_scope.SubjectCard;

__ds_ns.Testimonial = __ds_scope.Testimonial;

__ds_ns.TutorCard = __ds_scope.TutorCard;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.BottomSheet = __ds_scope.BottomSheet;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.SelectableTile = __ds_scope.SelectableTile;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.BottomNav = __ds_scope.BottomNav;

__ds_ns.Breadcrumbs = __ds_scope.Breadcrumbs;

__ds_ns.CommandPalette = __ds_scope.CommandPalette;

__ds_ns.Footer = __ds_scope.Footer;

__ds_ns.Navbar = __ds_scope.Navbar;

__ds_ns.Pagination = __ds_scope.Pagination;

__ds_ns.Sidebar = __ds_scope.Sidebar;

})();
