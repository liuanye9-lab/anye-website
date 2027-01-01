import React from 'react';

interface Props {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Quiet unified tonal surface container.
 * Uses pure M3 tonal surface elevation and hairline borders with zero flashy flashlight hover glare.
 */
export const SpotlightCard: React.FC<Props> = ({ children, className = '', style }) => {
  return (
    <div className={className} style={style}>
      {children}
    </div>
  );
};
