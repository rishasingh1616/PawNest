import PawIcon from "./PawIcon";

const Footer = () => (
  <footer className="mt-24 border-t border-forest/10 bg-forest text-cream/70">
    <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2 text-cream">
        <PawIcon className="h-5 w-5 text-biscuit" />
        <span className="font-display text-lg">PawNest</span>
      </div>
      <p className="text-sm">Grooming, treats and care — booked in a few taps, delivered with a wagging tail.</p>
    </div>
  </footer>
);

export default Footer;
