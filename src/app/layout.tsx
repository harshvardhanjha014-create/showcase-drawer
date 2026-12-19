import type { Metadata } from "next";
import { MotionConfig } from "framer-motion";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { InteractiveDots } from "@/components/ui/InteractiveDots";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Harshvardhan Jha — Product-Minded Developer",
  description: "Selected projects and experiments by Harshvardhan Jha, a product-minded developer in Bengaluru.",
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "432x432" },
      { url: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
    ],
    apple: "/icon.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${plusJakartaSans.variable} ${jetBrainsMono.variable}`}><MotionConfig reducedMotion="user"><InteractiveDots />{children}</MotionConfig></body></html>;
}
