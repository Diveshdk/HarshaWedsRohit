import type { Metadata } from "next";
import { preview } from "@/lib/meta";
import PageHero from "@/components/PageHero";
import Gallery from "./Gallery";

export const metadata: Metadata = { title: "Gallery", ...preview("gallery") };

export default function GalleryPage() {
  return (
    <>
      <PageHero hindi="यादें" title="Memories" kicker="The gallery of the palace">
        Moments framed in sandstone — from the first chapter to the last pheras.
      </PageHero>
      <Gallery />
    </>
  );
}
