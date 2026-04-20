import type { ReactNode } from "react";

export const metadata = {
  title: "Cargo AI",
  description: "Managed trust platform for cargo discovery and operations."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
          background: "#f7f6f1",
          color: "#1d1d1d"
        }}
      >
        {children}
      </body>
    </html>
  );
}

