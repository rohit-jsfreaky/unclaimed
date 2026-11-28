import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const sans = localFont({
  src: [
    { path: "../../fonts/Rubik-400.ttf", weight: "400" },
    { path: "../../fonts/Rubik-500.ttf", weight: "500" },
    { path: "../../fonts/Rubik-700.ttf", weight: "700" },
  ],
  variable: "--font-rubik",
});
const mono = localFont({ src: [{ path: "../../fonts/FiraCode-500.ttf", weight: "500" }], variable: "--font-firacode" });

export const metadata: Metadata = {
  title: "Unclaimed · The issues nobody has taken yet, for your sprint",
  description: "List the repos your contribution sprint will work on: get the issues labelled for newcomers that are still open, unassigned and without a pull request, as a handout for the tables, an email for attendees and a card. Built with Hyper Elements.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
