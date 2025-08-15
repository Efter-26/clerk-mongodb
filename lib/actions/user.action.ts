"use server";

import User from "@/lib/modals/user.modal";
import { connect } from "@/lib/db";

interface UserType {
  clerkId: string;
  email: string;
  username?: string;
  photo: string;
  firstName?: string;
  lastName?: string;
}

export async function createUser(user: UserType) {
  try {
    await connect();
    const newUser = await User.create(user);
    console.log("✅ New user created in MongoDB:", newUser);
    return JSON.parse(JSON.stringify(newUser));
  } catch (error) {
    console.log(error);
  }
}