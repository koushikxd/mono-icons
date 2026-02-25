import { createIcon } from './createIcon';
import type { IconNode } from './types';
import { motion } from 'framer-motion';
import React, { forwardRef, createElement } from 'react';
import type { IconProps } from './types';

// --- NORMAL ICONS ---
export const HomeNormal = createIcon('home', [
  ['path', { d: 'M4 10.4L12 3l8 7.4' }],
  ['path', { d: 'M6 14v5a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-5' }],
  ['path', { d: 'M9 21v-4a3 3 0 0 1 6 0v4' }]
], 'normal');

export const UserNormal = createIcon('user', [
  ['circle', { cx: '12', cy: '8', r: '5' }],
  ['path', { d: 'M20 21a8 8 0 0 0-16 0' }]
], 'normal');

export const SettingsNormal = createIcon('settings', [
  ['path', { d: 'M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z' }],
  ['circle', { cx: '12', cy: '12', r: '3' }]
], 'normal');

export const FolderNormal = createIcon('folder', [
  ['path', { d: 'M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z' }]
], 'normal');

export const TerminalNormal = createIcon('terminal', [
  ['polyline', { points: '4 17 10 11 4 5' }],
  ['line', { x1: '12', y1: '19', x2: '20', y2: '19' }]
], 'normal');

export const BellNormal = createIcon('bell', [
  ['path', { d: 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9' }],
  ['path', { d: 'M10.3 21a1.94 1.94 0 0 0 3.4 0' }]
], 'normal');

export const MessageNormal = createIcon('message', [
  ['path', { d: 'M7.9 20A9 9 0 1 0 4 16.1L2 22Z' }]
], 'normal');

export const SearchNormal = createIcon('search', [
  ['circle', { cx: '11', cy: '11', r: '8' }],
  ['path', { d: 'm21 21-4.3-4.3' }]
], 'normal');

export const CloudNormal = createIcon('cloud', [
  ['path', { d: 'M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z' }]
], 'normal');

export const LockNormal = createIcon('lock', [
  ['rect', { width: '18', height: '11', x: '3', y: '11', rx: '2', ry: '2' }],
  ['path', { d: 'M7 11V7a5 5 0 0 1 10 0v4' }]
], 'normal');


// --- MONO ICONS ---
export const HomeMono = createIcon('home', [
  ['polyline', { points: '2 12 12 2 22 12' }],
  ['polyline', { points: '4 12 4 22 20 22 20 12' }],
  ['polyline', { points: '10 22 10 14 14 14 14 22' }]
], 'mono');

export const UserMono = createIcon('user', [
  ['rect', { x: '7', y: '3', width: '10', height: '10' }],
  ['polyline', { points: '4 22 4 16 10 16 14 16 20 16 20 22' }]
], 'mono');

export const SettingsMono = createIcon('settings', [
  ['rect', { x: '9', y: '9', width: '6', height: '6' }],
  ['rect', { x: '10', y: '2', width: '4', height: '4' }],
  ['rect', { x: '10', y: '18', width: '4', height: '4' }],
  ['rect', { x: '2', y: '10', width: '4', height: '4' }],
  ['rect', { x: '18', y: '10', width: '4', height: '4' }],
  ['rect', { x: '5.5', y: '5.5', width: '2', height: '2', transform: 'rotate(45 6.5 6.5)' }],
  ['rect', { x: '16.5', y: '5.5', width: '2', height: '2', transform: 'rotate(45 17.5 6.5)' }],
  ['rect', { x: '5.5', y: '16.5', width: '2', height: '2', transform: 'rotate(45 6.5 17.5)' }],
  ['rect', { x: '16.5', y: '16.5', width: '2', height: '2', transform: 'rotate(45 17.5 17.5)' }]
], 'mono');

export const FolderMono = createIcon('folder', [
  ['polyline', { points: '22 19 22 9 11 9 9 6 2 6 2 19 22 19' }]
], 'mono');

export const TerminalMono = createIcon('terminal', [
  ['rect', { x: '2', y: '4', width: '20', height: '16' }],
  ['polyline', { points: '6 8 10 12 6 16' }],
  ['line', { x1: '12', y1: '16', x2: '18', y2: '16' }]
], 'mono');

export const BellMono = createIcon('bell', [
  ['path', { d: 'M16 10v-4h-8v4l-4 6h16z' }],
  ['rect', { x: '10', y: '16', width: '4', height: '4' }]
], 'mono');

export const MessageMono = createIcon('message', [
  ['path', { d: 'M2 4h20v12H8l-6 4V4z' }]
], 'mono');

export const SearchMono = createIcon('search', [
  ['rect', { x: '4', y: '4', width: '12', height: '12' }],
  ['line', { x1: '16', y1: '16', x2: '22', y2: '22' }]
], 'mono');

export const CloudMono = createIcon('cloud', [
  ['polyline', { points: '10 18 2 18 2 6 12 6 12 10 22 10 22 18 16 18' }]
], 'mono');

export const LockMono = createIcon('lock', [
  ['rect', { x: '3', y: '11', width: '18', height: '11' }],
  ['polyline', { points: '7 11 7 5 17 5 17 11' }]
], 'mono');


// --- ANIMATED ICONS (Using Framer Motion) ---
const createAnimatedIcon = (iconName: string, renderPaths: (props: any) => React.ReactNode) => {
  const Component = forwardRef<SVGSVGElement, IconProps>(
    ({ color = 'currentColor', size = 24, strokeWidth = 1.5, className = '', ...rest }, ref) => {
      return createElement(
        motion.svg,
        {
          ref,
          xmlns: 'http://www.w3.org/2000/svg',
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: color,
          strokeWidth,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          className: `mono-icon mono-icon-${iconName} mono-icon-animated ${className}`,
          whileHover: "hover",
          ...rest,
        } as any,
        renderPaths({})
      );
    }
  );
  Component.displayName = `${iconName.charAt(0).toUpperCase() + iconName.slice(1)}AnimatedIcon`;
  return Component;
};

export const HomeAnimated = createAnimatedIcon('home', () => React.createElement(React.Fragment, null,
  React.createElement(motion.path, { d: "M4 10.4L12 3l8 7.4", variants: { hover: { y: -2 } }, transition: { type: "spring", stiffness: 300 } }),
  React.createElement("path", { d: "M6 14v5a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-5" }),
  React.createElement("path", { d: "M9 21v-4a3 3 0 0 1 6 0v4" })
));

export const UserAnimated = createAnimatedIcon('user', () => React.createElement(React.Fragment, null,
  React.createElement(motion.circle, { cx: "12", cy: "8", r: "5", variants: { hover: { y: -2 } }, transition: { type: "spring", stiffness: 300 } }),
  React.createElement("path", { d: "M20 21a8 8 0 0 0-16 0" })
));

export const SettingsAnimated = createAnimatedIcon('settings', () => React.createElement(motion.g, { variants: { hover: { rotate: 90 } }, transition: { duration: 0.5, ease: "easeInOut" }, style: { originX: "12px", originY: "12px" } },
  React.createElement("path", { d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" }),
  React.createElement("circle", { cx: "12", cy: "12", r: "3" })
));

export const FolderAnimated = createAnimatedIcon('folder', () => React.createElement(motion.path, { d: "M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z", variants: { hover: { scale: 1.05 } }, transition: { type: "spring", stiffness: 300 } }));

export const TerminalAnimated = createAnimatedIcon('terminal', () => React.createElement(React.Fragment, null,
  React.createElement(motion.polyline, { points: "4 17 10 11 4 5", variants: { hover: { x: 2 } }, transition: { type: "spring", stiffness: 300 } }),
  React.createElement(motion.line, { x1: "12", y1: "19", x2: "20", y2: "19", variants: { hover: { opacity: [1, 0, 1] } }, transition: { duration: 0.8, repeat: Infinity } })
));

export const BellAnimated = createAnimatedIcon('bell', () => React.createElement(motion.g, { variants: { hover: { rotate: [0, 15, -15, 10, -10, 0] } }, transition: { duration: 0.5 }, style: { originX: "12px", originY: "4px" } },
  React.createElement("path", { d: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" }),
  React.createElement("path", { d: "M10.3 21a1.94 1.94 0 0 0 3.4 0" })
));

export const MessageAnimated = createAnimatedIcon('message', () => React.createElement(motion.path, { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", variants: { hover: { y: -2, scale: 1.05 } }, transition: { type: "spring", stiffness: 300 } }));

export const SearchAnimated = createAnimatedIcon('search', () => React.createElement(motion.g, { variants: { hover: { scale: 1.1 } }, transition: { type: "spring", stiffness: 300 }, style: { originX: "11px", originY: "11px" } },
  React.createElement("circle", { cx: "11", cy: "11", r: "8" }),
  React.createElement("path", { d: "m21 21-4.3-4.3" })
));

export const CloudAnimated = createAnimatedIcon('cloud', () => React.createElement(motion.path, { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z", variants: { hover: { y: -2 } }, transition: { type: "spring", stiffness: 300 } }));

export const LockAnimated = createAnimatedIcon('lock', () => React.createElement(React.Fragment, null,
  React.createElement("rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2" }),
  React.createElement(motion.path, { d: "M7 11V7a5 5 0 0 1 10 0v4", variants: { hover: { y: -2 } }, transition: { type: "spring", stiffness: 300 } })
));