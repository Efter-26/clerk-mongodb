import { currentUser } from "@clerk/nextjs/server";

export default async function WelcomePage() {
  const user = await currentUser();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome, {user?.firstName || "User"}! 🎉</h1>
      <p>You are successfully signed in.</p>
    </div>
  );
}
