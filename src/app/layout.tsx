import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/navigation";

const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-inter" });
const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-orbitron" });

export const metadata: Metadata = {
  title: "Avalon Simulation Lab",
  description: "Темная лаборатория идей: архитектура, заповеди, симуляции и исследования.",
  metadataBase: new URL("https://example.com"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className="dark">
      <body className={`${inter.variable} ${orbitron.variable} font-sans bg-neutral-950 text-gray-100`}>
        <div className="min-h-screen flex flex-col">
          <Navigation />
          <main className="flex-1 container-shell py-12 space-y-12">
            {children}
          </main>
          <footer className="border-t border-neutral-800 py-8 text-sm text-gray-400 container-shell">
            <p>Собрано в тени, освещено акцентами.</p>
          </footer>
        </div>
      </body>
    </html>
  );
}
