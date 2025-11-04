import * as z from "zod";

export const LoginSchema = z.object({
  email: z.string().email({
    message: "Invalid Email address", // custom message if invalid
  }),
  password: z.string().min(1, {
    message: "Password is required", // ensures not empty
  }),
  code: z.optional(z.string()), // optional 2FA code
});
