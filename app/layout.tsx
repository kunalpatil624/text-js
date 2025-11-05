import "./globals.css";
import Providers from "./providers";

export const metadata = {
  title: "Next Redux MUI App",
  description: "Testing Redux and Theme toggle in Next.js 14",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
