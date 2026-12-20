import BlogIndex from "@/components/blog/BlogIndex";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Blog",
  description: "Stories from our community, life in London, and news from The Collective.",
});

export default function Blog() {
  return <BlogIndex />;
}
