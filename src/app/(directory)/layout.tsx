import { Suspense } from "react";
import type { Metadata } from "next";

import { CompareTray } from "@/components/compare/compare-tray";
import { SiteChrome } from "@/components/directory/SiteChrome";
import { PointerSpotlight } from "@/components/motion/pointer-spotlight";
import { ProductScope } from "@/components/product/product-scope";
import { products } from "@/config/products";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: {
    default: `${products.directory.name} | ${siteConfig.name}`,
    template: `%s | ${siteConfig.name}`,
  },
};

/**
 * AI Tools Directory: the site's one shared header and footer (SiteChrome) and the
 * compare tray. The pages keep their live data and behaviour; their colours come from
 * the shared site palette (data-product="directory" in globals.css).
 */
export default function DirectoryLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <ProductScope product="directory" />
      <SiteChrome>{children}</SiteChrome>
      <PointerSpotlight />
      {/* Reads the URL (to hide itself on /compare), so it streams in. */}
      <Suspense fallback={null}>
        <CompareTray />
      </Suspense>
    </>
  );
}
