import { Theme } from '../context/ThemeContext';

export const LIGHT_COLORS = {
  primary: '#173B57',
  accent: '#3B82F6',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  textPrimary: '#0F172A',
  textSecondary: '#64748B',
  textMuted: '#94A3B8',
  border: '#E2E8F0',
  danger: '#EF4444',
  dangerForeground: '#FFFFFF',
  success: '#22C55E',
  inputBackground: '#FFFFFF',
  iconCircleBg: '#E8EDF3',
};

export const DARK_COLORS = {
  primary: '#385E92',
  accent: '#3B82F6',
  background: '#0F172A',
  surface: '#1E293B',
  textPrimary: '#F8FAFC',
  textSecondary: '#94A3B8',
  textMuted: '#737B8C',
  border: '#334155',
  danger: '#EF4444',
  dangerForeground: '#FFFFFF',
  success: '#22C55E',
  inputBackground: '#1E293B',
  iconCircleBg: '#334155',
};

export const getColors = (theme: Theme) => {
  return theme === 'dark' ? DARK_COLORS : LIGHT_COLORS;
};

// Legacy export for backward compatibility during migration
export const COLORS = LIGHT_COLORS;
