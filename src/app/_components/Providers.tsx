import { ThemeProvider } from "@wrksz/themes/next";
import { Provider as JotaiProvider } from "jotai";
import { NuqsAdapter } from "nuqs/adapters/next/app";

import { SettingsStoreProvider } from "@/zustand/providers/settings";

export default function Providers({ children }: React.PropsWithChildren) {
  return (
    <ThemeProvider
      attribute="data-theme"
      storage="hybrid"
      defaultTheme="system"
    >
      <SettingsStoreProvider>
        <NuqsAdapter>
          <JotaiProvider>{children}</JotaiProvider>
        </NuqsAdapter>
      </SettingsStoreProvider>
    </ThemeProvider>
  );
}
