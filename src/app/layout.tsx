import { Poppins } from "next/font/google";
import "./globals.css";
import Image from "next/image";
import logo from '@/../public/logo.png';


const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} antialiased`}
      >
        <div className="w-full max-w-3xl mx-auto">
          <div className="border-b border-b-gray-100 py-5 flex items-center justify-center">
            <Image src={logo} alt="Logo Stalse" width={140} />
          </div>
          <div className="px-4 py-10 h-screen">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
