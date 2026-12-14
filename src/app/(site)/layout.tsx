import { SiteChrome } from "@/components/directory/SiteChrome";
import { ProductScope } from "@/components/product/product-scope";

/**
 * Company, account-entry and AutoFlow landing pages: the one shared site header and
 * footer and the shared theme (the same as the Directory's).
 */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <ProductScope product="directory" />
      <SiteChrome>{children}</SiteChrome>
    </>
  );
}
