import type { Metadata } from "next";

import { HomeView } from "@/components/site/pages/HomeView";
import { directoryDescription } from "@/config/site";
import { getDirectoryData } from "@/lib/directory/data";

export const metadata: Metadata = {
  title: { absolute: "AI Tools Directory: find, compare and learn AI tools | AIKitFinder" },
  description: directoryDescription,
  alternates: { canonical: "/directory" },
};

/** The Directory's home page, in the site package's design, with the live records. */
export default async function DirectoryHomePage() {
  const data = await getDirectoryData();
  return <HomeView data={data} />;
}
