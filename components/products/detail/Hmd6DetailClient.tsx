"use client";

import { useRouter } from "next/navigation";
import { useEffect, type ComponentProps } from "react";
import ProductDetailClient from "./ProductDetailClient";

// Old catalogue links selected only a gallery. Keep bookmarks working while
// rendering one static H1 and one product gallery per canonical detail URL.
export default function Hmd6DetailClient(props: ComponentProps<typeof ProductDetailClient>) {
  const router = useRouter();
  useEffect(() => {
    const url = new URL(window.location.href);
    const channels = url.searchParams.get("channels");
    if (channels !== "8" && channels !== "1") return;
    const model = channels === "8" ? "hmd6-8-channel" : "hmd6-single-channel";
    url.pathname = url.pathname.replace(/\/hmd6\/?$/, `/${model}/`);
    url.searchParams.delete("channels");
    router.replace(url.pathname + url.search + url.hash);
  }, [router]);
  return <ProductDetailClient {...props} />;
}
