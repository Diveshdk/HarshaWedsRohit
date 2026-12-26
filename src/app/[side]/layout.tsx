import type { ReactNode } from "react";
import AskAssistant from "@/components/AskAssistant";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { guestSides } from "@/content/wedding";
import { getSide, type SideProps } from "@/lib/side";

/** Everything inside the palace lives under /bride or /groom, so a reload,
    a bookmark or a shared link always opens the same room on the same side. */
export const dynamicParams = false;
export const generateStaticParams = () => guestSides.map((side) => ({ side }));

export default async function SideLayout({ params, children }: SideProps & { children: ReactNode }) {
  const side = await getSide(params);
  return (
    <>
      <Nav side={side} />
      <main id="main">{children}</main>
      <Footer side={side} />
      {/* shown only once the AI key is set (read at build time) */}
      {process.env.GEMINI_API_KEY && <AskAssistant side={side} />}
    </>
  );
}
