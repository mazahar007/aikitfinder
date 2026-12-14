import { SiteChrome } from "@/components/directory/SiteChrome";
import { NotFoundView } from "@/components/directory/pages/NotFoundView";
import { ProductScope } from "@/components/product/product-scope";

export default function NotFound() {
  return (
    <>
      <ProductScope product="directory" />
      <SiteChrome>
        <NotFoundView />
      </SiteChrome>
    </>
  );
}
