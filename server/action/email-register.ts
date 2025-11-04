"use server";

import bcrypt from "bcrypt";
import { db } from "..";
import { eq } from "drizzle-orm";

import { users } from "../schema";
import { generateEmailVerificationToken } from "./token";
import { actionClient } from "@/lib/action";

import { sendVerificationEmail } from "./email";
import { RegisterSchema } from "@/app/types/register-schema";

export const EmailRegister = actionClient
  .schema(RegisterSchema)
  .action(async ({ parsedInput: { email, name, password } }) => {
    const hashedPassword = await bcrypt.hash(password, 10);

    const existingUser = await db.query.users.findFirst({
      where: eq(users.email, email),
    });
    if (existingUser) {
      if (!existingUser.emailVerified) {
        const verificationToken = await generateEmailVerificationToken(email);
        await sendVerificationEmail(
          verificationToken[0].email,
          verificationToken[0].token
        );

        return { success: "Email confirmation resent" };
      }

      return { error: "email already in use" };
    }

    await db.insert(users).values({
      email,
      name,
      password: hashedPassword,
    });
    const verificationToken = await generateEmailVerificationToken(email);

    await sendVerificationEmail(
      verificationToken[0].email,
      verificationToken[0].token
    );

    return { success: "Confirmation Email Sent!" };
  });
