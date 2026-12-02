import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "BeautyHut Africa",
  description: "Shop beauty, skincare, makeup, fragrance and personal care essentials.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script id="simplexi-messenger" strategy="afterInteractive">
          {`(function (w, d, s) {
            w.SimplexiMessenger = w.SimplexiMessenger || function () {
              (w.SimplexiMessenger.q = w.SimplexiMessenger.q || []).push(arguments);
            };
            w.SimplexiMessenger('boot', {
              host: 'https://api.simplexi.io',
              messenger: '5d3c07df-a923-457f-bd94-9d9c4b4ea7d3'
            });
            var js = d.createElement(s); js.async = 1;
            js.src = 'https://cdn.simplexi.io/simplexi-messenger.js';
            d.head.appendChild(js);
          })(window, document, 'script');`}
        </Script>
      </body>
    </html>
  );
}
