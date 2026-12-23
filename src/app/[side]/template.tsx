import RoomTransition from "@/components/RoomTransition";

export default function Template({ children }: { children: React.ReactNode }) {
  return <RoomTransition>{children}</RoomTransition>;
}
