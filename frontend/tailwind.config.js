/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        "on-error-container": "#93000a",
        "on-surface-variant": "#444933",
        "on-secondary-container": "#55637d",
        "surface-container": "#eceef0",
        "inverse-on-surface": "#eff1f3",
        "inverse-surface": "#2d3133",
        "secondary-fixed-dim": "#b9c7e4",
        "primary-fixed": "#c3f400",
        "secondary-fixed": "#d6e3ff",
        "surface": "#f7f9fb",
        "on-tertiary-container": "#5b6a8c",
        "primary-fixed-dim": "#abd600",
        "background": "#f7f9fb",
        "primary-container": "#ccff00",
        "tertiary-container": "#e7ecff",
        "on-primary-container": "#5b7300",
        "primary": "#506600",
        "secondary": "#515f78",
        "on-surface": "#191c1e",
        "outline-variant": "#c4c9ac"
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      spacing: {
        "container-max": "1280px",
        "stack-md": "16px",
        "unit": "8px",
        "stack-sm": "8px",
        "margin-mobile": "16px",
        "margin-desktop": "40px",
        "gutter": "24px",
        "stack-lg": "32px"
      },
      fontFamily: {
        "body-lg": ["Lexend"],
        "label-bold": ["Lexend"],
        "headline-lg": ["Montserrat"],
        "body-md": ["Lexend"],
        "headline-md": ["Montserrat"],
        "display-lg": ["Montserrat"]
      },
      fontSize: {
        "body-lg": ["18px", { "lineHeight": "1.6", "fontWeight": "400" }],
        "label-bold": ["14px", { "lineHeight": "1", "letterSpacing": "0.05em", "fontWeight": "600" }],
        "headline-lg": ["32px", { "lineHeight": "1.2", "fontWeight": "700" }],
        "body-md": ["16px", { "lineHeight": "1.5", "fontWeight": "400" }],
        "headline-md": ["24px", { "lineHeight": "1.3", "fontWeight": "600" }],
        "display-lg": ["48px", { "lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "800" }]
      }
    },
  },
  plugins: [],
}