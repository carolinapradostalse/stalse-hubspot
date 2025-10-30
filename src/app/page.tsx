"use client";

import Image from "next/image";
import logoStalse from "@/../public/logo-white.png";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";

export default function Home() {

  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/home');
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);
  return (
    <div style={{
      backgroundImage: "url('/bg.webp')",
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      width: '100vw',
      height: '100vh'
    }} className="fixed top-0 left-0">
      <div className="flex items-center justify-center h-screen">
        <Link href="/home">
          <Image src={logoStalse} alt="Logo Stalse" />
        </Link>
      </div>
    </div>
  );
}
