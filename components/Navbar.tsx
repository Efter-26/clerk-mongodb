"use client";

import Link from "next/link";
import { UserButton, useUser } from "@clerk/nextjs";

export default function Navbar() {
  const { isSignedIn } = useUser();

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between", // space between logo/links
        alignItems: "center",
        padding: "10px 30px",
        backgroundColor: "#f8f9fa",
        borderBottom: "1px solid #ddd",
      }}
    >
      {/* Left side - Logo */}
      <div style={{ fontWeight: "bold", fontSize: "18px" }}>
        <Link href="/" style={{ textDecoration: "none", color: "#333" }}>
          MyApp
        </Link>
      </div>

      {/* Right side - Links */}
      <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
        {!isSignedIn ? (
          <>
            <Link
              href="/sign-in"
              style={{
                padding: "8px 15px",
                backgroundColor: "#007bff",
                color: "#fff",
                borderRadius: "5px",
                textDecoration: "none",
              }}
            >
              Sign In
            </Link>
            <Link
              href="/sign-up"
              style={{
                padding: "8px 15px",
                backgroundColor: "#28a745",
                color: "#fff",
                borderRadius: "5px",
                textDecoration: "none",
              }}
            >
              Sign Up
            </Link>
          </>
        ) : (
          <UserButton afterSignOutUrl="/" />
        )}
      </div>
    </nav>
  );
}
