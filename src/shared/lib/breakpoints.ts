export const breakpoints = {
  xs: 0,
  sm: 360,
  md: 768,
  xl: 1024,
  xxl: 1440,
} as const;

import { useMediaQuery } from 'react-responsive';

export const useIsMobile = () => useMediaQuery({ maxWidth: 767 });
export const useIsTablet = () => useMediaQuery({ minWidth: 768 });
export const useIsDesktop = () => useMediaQuery({ minWidth: 1024 });