import items from "@/data/products.json";
import View from "./view";

// Every page of this route is known at build time, so the site can be exported as static files.
export function generateStaticParams() {
  return (items as { id: string | number }[]).map((item) => ({ id: String(item.id) }));
}

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return <View params={params} />;
}
