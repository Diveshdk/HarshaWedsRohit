import Countdown from "@/components/home/Countdown";
import GoldenHero from "@/components/home/GoldenHero";
import InviteCard from "@/components/home/InviteCard";
import Moments from "@/components/home/Moments";
import PalaceDoors from "@/components/home/PalaceDoors";
import { preview } from "@/lib/meta";
import { getSide, type SideProps } from "@/lib/side";

export const metadata = preview("home");

export default async function PalacePage({ params }: SideProps) {
  const side = await getSide(params);
  return (
    <>
      <GoldenHero />
      <InviteCard side={side} />
      <Countdown side={side} />
      <Moments side={side} />
      <PalaceDoors side={side} />
    </>
  );
}
