"use client";

import Link from "next/link";
import { LinkProvider } from "@astryxdesign/core/Link";
import { Theme } from "@astryxdesign/core/theme";
import { nexttabTheme } from "@/theme/nexttab";

export function Providers({ children }) {
  return (
    <Theme theme={nexttabTheme} mode="light">
      <LinkProvider component={Link}>{children}</LinkProvider>
    </Theme>
  );
}
