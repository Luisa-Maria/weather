/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "on-surface-variant": "#3e4a40",
        "on-secondary-container": "#5f656c",
        "tertiary-fixed": "#d4e4fa",
        "surface-container-high": "#e7e8e9",
        "surface": "#f8f9fa",
        "on-tertiary-fixed-variant": "#39485a",
        "outline": "#6e7a70",
        "error-container": "#ffdad6",
        "on-surface": "#191c1d",
        "tertiary-container": "#ccdbf1",
        "surface-tint": "#006d3e",
        "secondary": "#595f66",
        "on-secondary": "#ffffff",
        "on-tertiary-fixed": "#0d1c2d",
        "on-primary-container": "#006d3e",
        "primary-fixed": "#8ff8b4",
        "primary-container": "#86efac",
        "inverse-primary": "#73db9a",
        "surface-container-highest": "#e1e3e4",
        "primary": "#006d3e",
        "on-secondary-fixed-variant": "#41474e",
        "secondary-fixed-dim": "#c1c7cf",
        "tertiary": "#516072",
        "surface-dim": "#d9dadb",
        "on-tertiary-container": "#516073",
        "on-secondary-fixed": "#161c22",
        "surface-container": "#edeeef",
        "on-primary-fixed-variant": "#00522d",
        "background": "#f8f9fa",
        "surface-container-lowest": "#ffffff",
        "inverse-surface": "#2e3132",
        "primary-fixed-dim": "#73db9a",
        "on-error-container": "#93000a",
        "on-primary-fixed": "#00210f",
        "surface-container-low": "#f3f4f5",
        "tertiary-fixed-dim": "#b9c8de",
        "surface-variant": "#e1e3e4",
        "on-error": "#ffffff",
        "on-background": "#191c1d",
        "surface-bright": "#f8f9fa",
        "secondary-fixed": "#dde3eb",
        "secondary-container": "#dde3eb",
        "on-tertiary": "#ffffff",
        "error": "#ba1a1a",
        "on-primary": "#ffffff",
        "outline-variant": "#bdcabe",
        "inverse-on-surface": "#f0f1f2"
      },
      borderRadius: {
        "DEFAULT": "1rem",
        "lg": "2rem",
        "xl": "3rem",
        "full": "9999px"
      },
      spacing: {
        "gutter": "24px",
        "section-gap": "40px",
        "container-padding-mobile": "24px",
        "container-padding-desktop": "64px",
        "unit": "8px"
      },
      fontFamily: {
        "sora": ["Sora", "sans-serif"]
      },
      fontSize: {
        "headline-md": ["32px", { lineHeight: "1.3", fontWeight: "600" }],
        "body-md": ["16px", { lineHeight: "1.6", fontWeight: "400" }],
        "headline-sm": ["24px", { lineHeight: "1.4", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "400" }],
        "display-lg-mobile": ["36px", { lineHeight: "1.2", fontWeight: "700" }],
        "label-md": ["14px", { lineHeight: "1.2", letterSpacing: "0.01em", fontWeight: "600" }],
        "label-sm": ["12px", { lineHeight: "1.2", fontWeight: "500" }],
        "display-lg": ["48px", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" }]
      }
    },
  },
  plugins: [],
}
