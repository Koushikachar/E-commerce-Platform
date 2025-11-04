"use server";

import { actionClient } from "@/lib/action";
import * as z from "zod";
import { db } from "..";
import { eq } from "drizzle-orm";
import { productVariants } from "../schema";
import { revalidatePath } from "next/cache";
import algoliasearch from "algoliasearch";

// Ensure environment variables are defined

const client = algoliasearch(
  process.env.NEXT_PUBLIC_ALGOLIA_API_ID!,
  process.env.ALGOLIA_ADMIN!
);

// Use consistent index name
const algoliaIndex = client.initIndex("dev_PRODUCT");

export const deleteVariant = actionClient
  .schema(z.object({ id: z.number() }))
  .action(async ({ parsedInput: { id } }) => {
    try {
      const deletedVariant = await db
        .delete(productVariants)
        .where(eq(productVariants.id, id))
        .returning();
      revalidatePath("dashboard/products");
      algoliaIndex.deleteObject(deletedVariant[0].id.toString());
      return { success: `Deleted ${deletedVariant[0].productType}` };
    } catch (error) {
      return { error: "Failed to delete variant" };
    }
  });
