import Ambience from "./Ambience";
import Invitation from "./Invitation";
import Petals from "./Petals";
import Scene from "./Scene";

/** Inside the palace: the courtyard, with the invitation already waiting. */
export default function Arrival() {
  return (
    <section id="arrival" className="relative isolate flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-umber px-5 pb-4 pt-[calc(var(--nav-h)+0.75rem)]" aria-label="The invitation">
      <div className="absolute inset-x-0 top-0 -z-10 h-full min-h-[100lvh]">
        <Scene name="courtyard" priority />
        <div className="absolute inset-0 bg-umber/45" />
      </div>
      <Petals />
      <Invitation />
      <Ambience className="relative mt-2.5 bg-umber/70 px-3 py-1.5 md:absolute md:bottom-5 md:left-4 md:mt-0" />
    </section>
  );
}
