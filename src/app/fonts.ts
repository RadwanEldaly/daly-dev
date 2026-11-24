import { Readex_Pro } from "next/font/google";
import { GeistSans } from "geist/font/sans";

export const readexPro = Readex_Pro({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-readex",
  display: "swap",
});

export const geistSans = GeistSans;
