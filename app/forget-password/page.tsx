"use client";

import React, { useState, FormEvent } from "react";
import { useSignIn } from "@clerk/nextjs";
import type { NextPage } from "next";

const ForgetPassword: NextPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [successfulCreation, setSuccessfulCreation] = useState(false);
  const [complete, setComplete] = useState(false);
  const [secondFactor, setSecondFactor] = useState(false);

  const { isLoaded, signIn, setActive } = useSignIn();

  if (!isLoaded) return null;

  const handleCreate = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await signIn?.create({
        strategy: "reset_password_email_code",
        identifier: email,
      });
      setSuccessfulCreation(true);
    } catch (err: unknown) {
      if (typeof err === "object" && err !== null && "errors" in err) {
        const clerkError = err as { errors?: { longMessage?: string }[] };
        console.error("Error:", clerkError.errors?.[0]?.longMessage || err);
      } else {
        console.error("Unexpected error:", err);
      }
    }
  };

  const handleReset = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const result = await signIn?.attemptFirstFactor({
        strategy: "reset_password_email_code",
        code,
        password,
      });

      if (!result) return;

      if (result.status === "needs_second_factor") {
        setSecondFactor(true);
      } else if (result.status === "complete") {
        await setActive({ session: result.createdSessionId });
        setComplete(true);
      } else {
        console.log(result);
      }
    } catch (err: unknown) {
      if (typeof err === "object" && err !== null && "errors" in err) {
        const clerkError = err as { errors?: { longMessage?: string }[] };
        console.error(
          "Error resetting password:",
          clerkError.errors?.[0]?.longMessage || err
        );
      } else {
        console.error("Error resetting password:", err);
      }
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-6 bg-black">
      <div className="bg-white p-8 rounded shadow-md w-96">
        <h1 className="text-2xl text-center font-semibold mb-6 text-black">
          {successfulCreation && !complete
            ? "Set New Password"
            : "Forgot Password"}
        </h1>

        <form onSubmit={!successfulCreation ? handleCreate : handleReset}>
          {!successfulCreation && !complete && (
            <>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-2 mb-4 focus:outline-none focus:border-blue-400 text-gray-700"
                placeholder="Email"
                required
              />
              <button
                type="submit"
                className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
              >
                Send Reset Code
              </button>
            </>
          )}

          {successfulCreation && !complete && (
            <>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-2 mb-4 focus:outline-none focus:border-blue-400"
                placeholder="New Password"
                required
              />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-2 mb-4 focus:outline-none focus:border-blue-400"
                placeholder="Reset Code"
                required
              />
              <button
                type="submit"
                className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600"
              >
                Reset Password
              </button>
            </>
          )}

          {complete && (
            <p className="text-green-600 text-center mt-4">
              ✅ You have successfully changed your password.
            </p>
          )}
          {secondFactor && (
            <p className="text-yellow-600 text-center mt-4">
              ⚠ 2FA is required. This UI does not handle that.
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default ForgetPassword;
