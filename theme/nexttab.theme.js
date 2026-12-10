import { defineTheme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral";

// Brand colors come from public/images/nexttab-mark.svg and the horizontal logo.
const blue = "#1463FF";
const navy = "#0E1726";
const white = "#FFFFFF";

export const colorModes = ["light"];

export const nexttabTheme = defineTheme({
  name: "nexttab",
  extends: neutralTheme,
  tokens: {
    "--color-accent": blue,
    "--color-accent-muted": "#1463FF1F",
    "--color-on-accent": white,
    "--color-text-accent": "#0B4FD6",
    "--color-icon-accent": blue,
    "--color-text-primary": navy,
    "--color-text-secondary": "#4A5468",
    "--color-icon-primary": navy,
    "--color-background-body": "#F4F6FA",
    "--color-background-surface": white,
    "--color-border-emphasized": navy,
    "--font-family-body": "var(--font-plex-sans, system-ui), sans-serif",
    "--font-family-heading": "var(--font-plex-sans, system-ui), sans-serif",
    "--font-family-code": "var(--font-plex-mono, ui-monospace), monospace",
  },
  components: {
    button: {
      base: {
        borderRadius: "9999px",
        fontFamily: "var(--font-family-code)",
        textTransform: "uppercase",
        letterSpacing: "0.02em",
      },
      "size:lg": { height: "52px", paddingInline: "28px" },
      // Custom variants for buttons sitting on blue or navy bands.
      "variant:ink": { backgroundColor: navy, color: white },
      "variant:paper": { backgroundColor: white, color: navy },
      "variant:outline": {
        backgroundColor: "transparent",
        color: "inherit",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "currentColor",
      },
    },
    "text-input": { base: { borderRadius: "0px" } },
    "text-area": { base: { borderRadius: "0px" } },
  },
});
