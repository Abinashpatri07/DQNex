export const THEME_PRESETS = [
  {
    id: "ocean",
    name: "Ocean Navy",
    swatch: "#3b6fb5",
    bgStart: "#061423",
    bgMid: "#03101e",
    bgEnd: "#102033",
    headerBg: "rgba(8, 18, 36, 0.72)",
  },
  {
    id: "indigo",
    name: "Royal Indigo",
    swatch: "#6366f1",
    bgStart: "#0b0924",
    bgMid: "#110d33",
    bgEnd: "#1e1650",
    headerBg: "rgba(15, 12, 46, 0.74)",
  },
  {
    id: "emerald",
    name: "Emerald Cyber",
    swatch: "#10b981",
    bgStart: "#041815",
    bgMid: "#05221d",
    bgEnd: "#0c362e",
    headerBg: "rgba(5, 28, 24, 0.74)",
  },
  {
    id: "crimson",
    name: "Crimson Velvet",
    swatch: "#e11d48",
    bgStart: "#190914",
    bgMid: "#220c1b",
    bgEnd: "#331229",
    headerBg: "rgba(30, 10, 24, 0.74)",
  },
  {
    id: "amber",
    name: "Obsidian Gold",
    swatch: "#d97706",
    bgStart: "#120e06",
    bgMid: "#191308",
    bgEnd: "#291f0d",
    headerBg: "rgba(22, 16, 8, 0.76)",
  },
  {
    id: "obsidian",
    name: "Midnight Slate",
    swatch: "#64748b",
    bgStart: "#07080d",
    bgMid: "#0e1017",
    bgEnd: "#1b1f2b",
    headerBg: "rgba(12, 14, 21, 0.76)",
  },
];

const STORAGE_KEY = "dqnex_theme";

const hexToRgb = (hex) => {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const num = parseInt(full, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
};

const mixWithBlack = ({ r, g, b }, factor) => {
  const toHex = (n) =>
    Math.max(0, Math.min(255, Math.round(n)))
      .toString(16)
      .padStart(2, "0");
  return `#${toHex(r * factor)}${toHex(g * factor)}${toHex(b * factor)}`;
};

const mixHex = (hexA, hexB, weightA) => {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const toHex = (n) =>
    Math.max(0, Math.min(255, Math.round(n)))
      .toString(16)
      .padStart(2, "0");
  return `#${toHex(a.r * weightA + b.r * (1 - weightA))}${toHex(
    a.g * weightA + b.g * (1 - weightA)
  )}${toHex(a.b * weightA + b.b * (1 - weightA))}`;
};

export const buildCustomTheme = (hex) => {
  const rgb = hexToRgb(hex);
  const bgStart = mixWithBlack(rgb, 0.14);
  const bgMid = mixWithBlack(rgb, 0.1);
  const bgEnd = mixWithBlack(rgb, 0.24);
  const hr = Math.round(rgb.r * 0.14);
  const hg = Math.round(rgb.g * 0.14);
  const hb = Math.round(rgb.b * 0.14);
  return {
    id: "custom",
    name: "Custom",
    swatch: hex,
    bgStart,
    bgMid,
    bgEnd,
    headerBg: `rgba(${hr}, ${hg}, ${hb}, 0.76)`,
  };
};

export const applyThemeVars = (theme) => {
  const root = document.documentElement;
  root.removeAttribute("data-theme");
  root.style.setProperty("--dq-bg-start", theme.bgStart);
  root.style.setProperty("--dq-bg-mid", theme.bgMid);
  root.style.setProperty("--dq-bg-end", theme.bgEnd);
  root.style.setProperty("--dq-header-bg", theme.headerBg);
  root.style.setProperty("--dq-accent", theme.swatch);
  root.style.setProperty("--dq-hero-glow", mixHex(theme.swatch, theme.bgEnd, 0.35));
  root.style.setProperty("--dq-hero-mid", theme.bgEnd);
  root.style.setProperty("--dq-hero-edge", theme.bgStart);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute("content", theme.bgStart);
  }
};

export const saveAndApplyTheme = (theme) => {
  applyThemeVars(theme);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(theme));
  } catch {
    // ignore storage errors
  }
};

export const getSavedTheme = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return THEME_PRESETS[0];
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      parsed.id !== "white" &&
      !parsed.isLight &&
      parsed.bgStart &&
      parsed.bgMid &&
      parsed.bgEnd
    ) {
      return parsed;
    }
  } catch {
    // ignore parse errors
  }
  return THEME_PRESETS[0];
};

export const initTheme = () => {
  const theme = getSavedTheme();
  applyThemeVars(theme);
  return theme;
};
