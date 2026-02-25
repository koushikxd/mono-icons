import { forwardRef, createElement } from 'react';
import type { IconProps, IconNode } from './types';

export const createIcon = (
  iconName: string,
  iconNode: IconNode[],
  variant: 'normal' | 'mono' | 'animated' = 'normal'
) => {
  const Component = forwardRef<SVGSVGElement, IconProps>(
    ({ color = 'currentColor', size = 24, strokeWidth = 1.5, className = '', children, ...rest }, ref) => {
      const isMono = variant === 'mono';
      const strokeLinecap = isMono ? 'square' : 'round';
      const strokeLinejoin = isMono ? 'miter' : 'round';

      return createElement(
        'svg',
        {
          ref,
          xmlns: 'http://www.w3.org/2000/svg',
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: color,
          strokeWidth,
          strokeLinecap,
          strokeLinejoin,
          className: `mono-icon mono-icon-${iconName} mono-icon-${variant} ${className}`,
          ...rest,
        },
        [
          ...iconNode.map(([tag, attrs], i) => createElement(tag, { key: `${tag}-${i}`, ...attrs })),
          ...(Array.isArray(children) ? children : [children])
        ]
      );
    }
  );

  Component.displayName = `${iconName.charAt(0).toUpperCase() + iconName.slice(1)}${
    variant.charAt(0).toUpperCase() + variant.slice(1)
  }Icon`;

  return Component;
};