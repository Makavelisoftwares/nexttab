import next from "eslint-config-next/core-web-vitals";

const config = [
  ...next,
  { ignores: ["theme/nexttab.js"] },
  { rules: { "react/no-unescaped-entities": "off" } },
];

export default config;
