import React from 'react';
import { AvatarShape } from '../types';

export interface AvatarShapeOption {
  id: AvatarShape;
  name: string;
  description: string;
  badge: string;
}

export const AVATAR_SHAPES: AvatarShapeOption[] = [
  {
    id: 'circle',
    name: 'Circle',
    description: 'Smooth classic round contour',
    badge: 'Classic',
  },
  {
    id: 'squircle',
    name: 'Squircle',
    description: 'Modern rounded curvature',
    badge: 'Popular',
  },
  {
    id: 'hexagon',
    name: 'Hexagon',
    description: 'Futuristic geometric tech polygon',
    badge: 'Tech',
  },
  {
    id: 'octagon',
    name: 'Octagon',
    description: 'Architectural chiseled 8-sided cut',
    badge: 'Chiseled',
  },
  {
    id: 'diamond',
    name: 'Diamond',
    description: 'Dynamic rhombic silhouette',
    badge: 'Distinctive',
  },
  {
    id: 'square',
    name: 'Soft Square',
    description: 'Clean frame with subtle rounded edges',
    badge: 'Minimal',
  },
];

/**
 * Returns CSS styles (borderRadius / clipPath) for an avatar container
 */
export function getAvatarShapeStyle(shape: AvatarShape = 'squircle'): React.CSSProperties {
  switch (shape) {
    case 'circle':
      return {
        borderRadius: '9999px',
        overflow: 'hidden',
      };
    case 'squircle':
      return {
        borderRadius: '24%',
        overflow: 'hidden',
      };
    case 'hexagon':
      return {
        clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
        WebkitClipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
      };
    case 'octagon':
      return {
        clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
        WebkitClipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
      };
    case 'diamond':
      return {
        clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
        WebkitClipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
      };
    case 'square':
      return {
        borderRadius: '12px',
        overflow: 'hidden',
      };
    default:
      return {
        borderRadius: '24%',
        overflow: 'hidden',
      };
  }
}
