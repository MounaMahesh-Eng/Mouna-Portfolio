import type { Metadata } from "next";
import { AssistantWidget } from "@/components/assistant/assistant-widget";
import "./globals.css";
import "./brochure.css";
import "./lab-research-redesign.css";
import "./contact-redesign.css";

export const metadata: Metadata = {
  title: "MOUNA.AI — Mouna Mahesh",
  description: "Aspiring Software Developer and AI/ML Enthusiast.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-scroll-behavior="smooth"><body>{children}<AssistantWidget /></body></html>;
}
