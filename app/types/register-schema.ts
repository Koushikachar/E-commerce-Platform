import z from "zod";

export const RegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8, {
    message: "password must be at least 8 characters long",
  }),
  name: z
    .string()
    .min(4, { message: "please add a name with at least 4 character" }),
});
