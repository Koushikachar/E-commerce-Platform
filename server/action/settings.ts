"use server";

import { SettingsSchema } from "@/app/types/settings-schema";
import { actionClient } from "@/lib/action";
import { auth } from "../auth";
import { db } from "..";
import { eq } from "drizzle-orm";
import { users } from "../schema";
import bcrypt from "bcrypt";
import { revalidatePath } from "next/cache";

export const settings = actionClient
  .schema(SettingsSchema)
  .action(async ({ parsedInput }) => {
    try {
      const values = parsedInput;

      const session = await auth();
      if (!session) {
        return { error: "User not found" };
      }

      const dbUser = await db.query.users.findFirst({
        where: eq(users.id, session.user.id),
      });

      if (!dbUser) {
        return { error: "User not found" };
      }

      // If OAuth user → don’t allow sensitive changes
      if (session.user.isOAuth) {
        values.email = undefined;
        values.password = undefined;
        values.newPassword = undefined;
        values.isTwoFactorEnabled = undefined;
      }

      // Handle password update only for non-OAuth users
      if (values.password && values.newPassword && dbUser.password) {
        const passwordMatch = await bcrypt.compare(
          values.password,
          dbUser.password
        );
        if (!passwordMatch) {
          return { error: "Password does not match" };
        }

        const samePassword = await bcrypt.compare(
          values.newPassword,
          dbUser.password
        );
        if (samePassword) {
          return { error: "New password is the same as the old password" };
        }

        const hashedPassword = await bcrypt.hash(values.newPassword, 10);
        values.password = hashedPassword;
        values.newPassword = undefined;
      } else {
        values.password = undefined; // don’t overwrite existing password
      }

      await db
        .update(users)
        .set({
          twoFactorEnabled: values.isTwoFactorEnabled, // ✅ match your schema
          name: values.name,
          email: values.email,
          password: values.password,
          image: values.image,
        })
        .where(eq(users.id, dbUser.id));

      revalidatePath("/dashboard/settings");

      return { success: "Settings updated" };
    } catch (err) {
      console.error(err);
    }
  });
