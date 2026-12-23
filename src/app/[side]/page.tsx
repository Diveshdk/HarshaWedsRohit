import Arrival from "@/components/home/Arrival";
import PalaceDoors from "@/components/home/PalaceDoors";
import { getSide, type SideProps } from "@/lib/side";

export default async function PalacePage({ params }: SideProps) {
  const side = await getSide(params);
  return (
    <>
      <Arrival />
      <PalaceDoors side={side} />
    </>
  );
}
