import { comment } from "postcss";
import * as z from "zod";

export const reviewSchema = z.object({
  productID: z.number(),
  rating: z
    .number()
    .min(1, { message: "please add at least one star" })
    .max(5, { message: "please add no more than 5 stars" }),
  comment: z
    .string()
    .min(10, { message: "please add at least 10 characters for this reviews" }),
});
