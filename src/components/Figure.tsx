import { useId, type ReactElement } from 'react';
import type { FigureSpec, Rotation, Shape } from '../data/questions';

export interface FigureProps {
  readonly figure: FigureSpec;
  /** Accessible name. Omit inside purely decorative / already-described containers. */
  readonly label?: string;
  readonly className?: string;
}

function shapeElement(shape: Shape, fill: string): ReactElement {
  const common = {
    fill,
    stroke: 'currentColor',
    strokeWidth: 4.5,
    strokeLinejoin: 'round' as const,
    strokeLinecap: 'round' as const,
  };
  switch (shape) {
    case 'circle':
      return <circle cx="50" cy="40" r="27" {...common} />;
    case 'square':
      return <rect x="23" y="13" width="54" height="54" rx="5" {...common} />;
    case 'triangle':
      return <polygon points="50,9 80,70 20,70" {...common} />;
    case 'diamond':
      return <polygon points="50,10 80,40 50,70 20,40" {...common} />;
    case 'hexagon':
      return <polygon points="80,40 65,14 35,14 20,40 35,66 65,66" {...common} />;
    case 'arrow':
      return (
        <polygon
          points="50,8 77,33 62,33 62,68 38,68 38,33 23,33"
          {...common}
        />
      );
    case 'flag':
      return <polygon points="22,12 78,12 61,40 78,68 22,68" {...common} />;
  }
}

function rotationTransform(rotation: Rotation): string | undefined {
  return rotation === 0 ? undefined : `rotate(${rotation} 50 40)`;
}

export function Figure({ figure, label, className }: FigureProps): ReactElement {
  const rawId = useId();
  const patternId = `fig-stripe-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const paper = 'var(--figure-paper, #FCFAF5)';
  const fill =
    figure.fill === 'solid'
      ? 'currentColor'
      : figure.fill === 'stripe'
        ? `url(#${patternId})`
        : paper;

  const ariaProps = label
    ? { role: 'img' as const, 'aria-label': label }
    : { 'aria-hidden': true as const, focusable: 'false' as const };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      className={className ? `figure-svg ${className}` : 'figure-svg'}
      preserveAspectRatio="xMidYMid meet"
      {...ariaProps}
    >
      {figure.fill === 'stripe' && (
        <defs>
          <pattern
            id={patternId}
            width="9"
            height="9"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <rect width="9" height="9" fill={paper} />
            <rect width="3.8" height="9" fill="currentColor" />
          </pattern>
        </defs>
      )}
      <g transform={rotationTransform(figure.rotation)}>{shapeElement(figure.shape, fill)}</g>
      {Array.from({ length: figure.pips }, (_, index) => {
        const spacing = 11;
        const offset = (figure.pips - 1) / 2;
        const cx = 50 + (index - offset) * spacing;
        return <circle key={index} cx={cx} cy={88} r="3.4" fill="currentColor" />;
      })}
    </svg>
  );
}
