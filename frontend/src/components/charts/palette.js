// Category colours come from the theme tokens (--chart-1 … --chart-7), so they follow light/dark mode.
export const CHART_COLORS = [1, 2, 3, 4, 5, 6, 7].map((index) => `var(--chart-${index})`);
export const colorAt = (index) => CHART_COLORS[index % CHART_COLORS.length];
