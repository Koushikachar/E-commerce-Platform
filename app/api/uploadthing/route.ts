import { createRouteHandler } from "uploadthing/next";
import { ourFileRouter } from "@/app/api/uploadthing/core";

// Export routes for Next App Router
export const { GET, POST } = createRouteHandler({
  router: ourFileRouter,
  config: {
    callbackUrl: process.env.NODE_ENV === "production" 
      ? `${process.env.DOMAIN_URL}/api/uploadthing`
      : undefined, // Let UploadThing handle callbacks automatically in development
  },
});
