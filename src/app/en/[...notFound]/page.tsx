import type { Metadata } from "next";
import NotFoundEn from "@/app/en/not-found";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function EnCatchAllNotFound() {
  return <NotFoundEn />;
}
