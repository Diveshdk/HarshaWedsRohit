import { notFound } from "next/navigation";
import { guestSides, type GuestSide } from "@/content/wedding";

export type SideProps = { params: Promise<{ side: string }> };

/** The side in the URL (/bride/… or /groom/…). */
export async function getSide(params: SideProps["params"]): Promise<GuestSide> {
  const { side } = await params;
  if (!guestSides.includes(side as GuestSide)) notFound();
  return side as GuestSide;
}
