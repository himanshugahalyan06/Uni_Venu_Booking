import { useEffect } from "react";

interface SEOProps {
    title: string;
    description?: string;
    image?: string;
}

export function SEO({ title, description, image = "/og-image.png" }: SEOProps) {
    useEffect(() => {
        const fullTitle = `${title} | Campus Grid`;
        document.title = fullTitle;

        const updateMeta = (name: string, content: string, attr: string = "name") => {
            let meta = document.querySelector(`meta[${attr}="${name}"]`);
            if (!meta) {
                meta = document.createElement("meta");
                meta.setAttribute(attr, name);
                document.head.appendChild(meta);
            }
            meta.setAttribute("content", content);
        };

        if (description) {
            updateMeta("description", description);
            updateMeta("og:description", description, "property");
            updateMeta("twitter:description", description);
        }

        updateMeta("og:title", fullTitle, "property");
        updateMeta("og:image", image, "property");
        updateMeta("og:type", "website", "property");
        updateMeta("twitter:card", "summary_large_image");
        updateMeta("twitter:title", fullTitle);
        updateMeta("twitter:image", image);
    }, [title, description, image]);

    return null;
}
