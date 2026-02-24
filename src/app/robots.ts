import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
        },
        sitemap: "https://fitness-platform-pi.vercel.app/sitemap.xml", // Would be actual production URL
    };
}
