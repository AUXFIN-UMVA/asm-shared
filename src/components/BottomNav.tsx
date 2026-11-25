/**
 * Bottom navigation bar with router-aware tabs.
 *
 * Shared by asm-officer and asm-portal. Each app supplies its tabs and any
 * layout classes (for example, fixed positioning or a mobile-only breakpoint).
 */

import type { CSSProperties, ReactNode } from 'react';
import { NavLink } from 'react-router-dom';

export interface BottomNavItem {
  to: string;
  label: string;
  icon: ReactNode;
}

export interface BottomNavProps {
  items: BottomNavItem[];
  className?: string;
  style?: CSSProperties;
}

function BottomNavLink({ to, label, icon }: BottomNavItem) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex flex-col items-center justify-center gap-1 px-4 py-2 text-xs font-normal
        focus:outline-none focus:ring-2 focus:ring-primary-sea1 rounded-md
        transition-colors duration-150
        ${isActive ? 'text-primary-d' : 'text-l-grey hover:text-d-grey'}`
      }
      aria-label={label}
    >
      <span aria-hidden="true">{icon}</span>
      <span>{label}</span>
    </NavLink>
  );
}

export function BottomNav({ items, className = '', style }: BottomNavProps) {
  return (
    <nav
      className={`bg-white border-t border-silver flex items-center justify-around h-16 shadow-elevation-1 ${className}`}
      aria-label="Main navigation"
      style={style}
    >
      {items.map((item) => (
        <BottomNavLink key={item.to} {...item} />
      ))}
    </nav>
  );
}
