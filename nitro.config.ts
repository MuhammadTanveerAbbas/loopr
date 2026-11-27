import { defineNitroConfig } from "nitro/config";

export default defineNitroConfig({
  preset: "vercel",
  publicAssets: [
    {
      baseURL: "/",
      dir: "public",
      maxAge: 60 * 60 * 24 * 365, // 1 year
    },
  ],
});
