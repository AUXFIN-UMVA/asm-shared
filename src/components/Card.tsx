import type React from 'react';

export interface CardProps {
  header?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}

export function Card({
  header,
  footer,
  children,
  className = '',
  style,
  onClick,
}: CardProps) {
  return (
    <div
      className={`bg-white rounded-xl shadow-elevation-2 overflow-hidden ${className}`}
      style={style}
      onClick={onClick}
    >
      {header && (
        <div className="px-4 py-3 md:px-6 border-b border-silver">{header}</div>
      )}
      <div className="p-4 md:p-6">{children}</div>
      {footer && (
        <div className="px-4 py-3 md:px-6 border-t border-silver">{footer}</div>
      )}
    </div>
  );
}
