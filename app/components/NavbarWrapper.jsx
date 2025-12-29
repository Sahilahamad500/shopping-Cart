"use client";

import { usePathname } from "next/navigation";
import Navebar from "./Navebar";

export default function NavebarWrapper() {
  const pathname = usePathname();

  if (pathname.startsWith("/login")) return null;

  return <Navebar />;
}
