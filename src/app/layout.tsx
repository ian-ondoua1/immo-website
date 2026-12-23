import type { ReactNode } from "react";

// La vraie mise en page (balises <html> et <body>) est dans app/[locale]/layout.tsx.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
