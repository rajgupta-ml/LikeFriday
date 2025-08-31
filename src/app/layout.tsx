
import "./globals.css";
import {Toaster} from "@/components/ui/sonner"


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`font-sans antialiased`}
      >
        {children}
        <Toaster></Toaster>

      </body>
    </html>
  );
}
