"use client";

import {
  ThemeProvider as NextThemeProvider,
  ThemeProviderProps,
} from "next-themes";

interface Iprops extends ThemeProviderProps {
  children: React.ReactNode;
}

const ThemeProvider = ({ children, ...props }: Iprops) => {
  return <NextThemeProvider {...props}>{children}</NextThemeProvider>;
};
export default ThemeProvider;
