import React, {createContext, useContext} from 'react';
import type {MaterialColors} from './colors';
import {createCoherentAccentRoles, NETFLIX_RED} from './seeds';

export type M3HostTheme = {
  colorScheme: 'dark' | 'light';
  seedColor?: string;
};

// Netflix-style fallback: red accent on near-black surfaces.
export const fallbackPalette: MaterialColors = {
  ...createCoherentAccentRoles(NETFLIX_RED, 'dark'),
  scrim: '#000000',
  inverseSurface: '#F1DEDA',
  inverseOnSurface: '#382E2C',
  error: '#FFB4AB',
  onError: '#690005',
  errorContainer: '#93000A',
  onErrorContainer: '#FFDAD6',
};

export const M3PaletteContext = createContext<MaterialColors>(fallbackPalette);
export const M3HostThemeContext = createContext<M3HostTheme>({
  colorScheme: 'dark',
});

export const useM3Colors = (): MaterialColors => useContext(M3PaletteContext);
export const useM3HostTheme = (): M3HostTheme => useContext(M3HostThemeContext);
