// CRA's TypeScript resolver cannot follow this package's conditional type exports.
declare module '@hugeicons/core-free-icons' {
  import type { IconSvgElement } from '@hugeicons/react';

  export const Mail01Icon: IconSvgElement;
}
