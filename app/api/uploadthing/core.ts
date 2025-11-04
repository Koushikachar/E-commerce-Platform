import { createUploadthing, type FileRouter } from "uploadthing/next";

const f = createUploadthing({
  errorFormatter: (err) => {
    console.error("UploadThing error:", err);
    return {
      message: err.message,
    };
  },
});

export const ourFileRouter = {
  imageUploader: f({
    image: { maxFileSize: "4MB", maxFileCount: 1 },
  })
    .onUploadError(async ({ error }) => {
      console.error("Avatar upload error:", error);
      throw error;
    })
    .onUploadComplete(async ({ file }) => {
      console.log("Uploaded avatar:", file);
      // Return a simple response to avoid decode issues
      return { success: true };
    }),

  variantUploader: f({
    image: { maxFileSize: "4MB", maxFileCount: 10 },
  })
    .onUploadError(async ({ error }) => {
      console.error("Variant upload error:", error);
      throw error;
    })
    .onUploadComplete(async ({ file }) => {
      console.log("Uploaded variant:", file);
      // Return a simple response to avoid decode issues
      return { success: true };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
