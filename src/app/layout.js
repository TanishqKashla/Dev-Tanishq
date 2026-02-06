import localFont from "next/font/local";
import "./globals.css";
import { Analytics } from '@vercel/analytics/next';
import ClientLayout from "./ClientLayout";

const neueHaas = localFont({
  src: [
    {
      path: "../../public/font/neue-haas-grotesk/NeueHaasDisplayThin.ttf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../public/font/neue-haas-grotesk/NeueHaasDisplayThinItalic.ttf",
      weight: "100",
      style: "italic",
    },
    {
      path: "../../public/font/neue-haas-grotesk/NeueHaasDisplayXThin.ttf",
      weight: "200",
      style: "normal",
    },
    {
      path: "../../public/font/neue-haas-grotesk/NeueHaasDisplayXThinItalic.ttf",
      weight: "200",
      style: "italic",
    },
    {
      path: "../../public/font/neue-haas-grotesk/NeueHaasDisplayLight.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/font/neue-haas-grotesk/NeueHaasDisplayLightItalic.ttf",
      weight: "300",
      style: "italic",
    },
    {
      path: "../../public/font/neue-haas-grotesk/NeueHaasDisplayRoman.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/font/neue-haas-grotesk/NeueHaasDisplayRomanItalic.ttf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../../public/font/neue-haas-grotesk/NeueHaasDisplayMediu.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/font/neue-haas-grotesk/NeueHaasDisplayMediumItalic.ttf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../../public/font/neue-haas-grotesk/NeueHaasDisplayBold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/font/neue-haas-grotesk/NeueHaasDisplayBoldItalic.ttf",
      weight: "700",
      style: "italic",
    },
    {
      path: "../../public/font/neue-haas-grotesk/NeueHaasDisplayBlack.ttf",
      weight: "900",
      style: "normal",
    },
    {
      path: "../../public/font/neue-haas-grotesk/NeueHaasDisplayBlackItalic.ttf",
      weight: "900",
      style: "italic",
    },
  ],
  variable: "--font-neue-haas",
});

export const metadata = {
  title: "Dev Tanishq",
  description: "Full Stack Dev | UIUX Designer",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>

      </head>
      <body
        className={`${neueHaas.variable} antialiased font-sans`}
      >
        <ClientLayout>
          {children}
          <Analytics />
        </ClientLayout>
      </body>
    </html>
  );
}
