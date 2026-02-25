export type IconNode = [elementName: keyof React.ReactSVG, attrs: Record<string, string>];

export interface IconProps extends React.SVGAttributes<SVGElement> {
  color?: string;
  size?: string | number;
  strokeWidth?: string | number;
  className?: string;
}