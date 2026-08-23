import LinkNotFound from "@/components/link-not-found";

/** Fallback for `notFound()` thrown during render (e.g. a link revoked mid-flight). */
export default function NotFound() {
  return <LinkNotFound />;
}
