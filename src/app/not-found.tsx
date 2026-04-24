import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center pt-20">
      <div className="container-custom text-center">
        <h1 className="text-[120px] lg:text-[200px] leading-none text-primary/10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 font-black">404</h1>
        <span className="sub-title">Page Not Found</span>
        <h2 className="text-5xl lg:text-6xl mb-8">Oops! Something <br /> Went <span className="text-primary text-gradient">Wrong</span></h2>
        <p className="text-lg text-text max-w-lg mx-auto mb-12">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <Link href="/" className="btn btn-primary">
          Back To Home
        </Link>
      </div>
    </main>
  );
}
