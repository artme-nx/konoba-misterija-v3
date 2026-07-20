export function SiteFooter() {
  return (
    <footer className="flex flex-col gap-3 border-t border-border bg-background px-4 py-8 text-center sm:px-8 sm:text-left md:px-12">
      <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
        <span className="text-label text-muted-foreground">© 2026 Konoba Misterija — Zadar</span>
        <span className="text-label text-muted-foreground">Ul. Špire Brusine 8, Stari grad</span>
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        Fotografija Trga pet bunara: Bernard Gagnon,{" "}
        <a
          href="https://commons.wikimedia.org/wiki/File:Trg_pet_bunara_(Zadar)_01.jpg"
          target="_blank"
          rel="nofollow noopener noreferrer"
          className="underline transition-colors duration-(--duration-micro) hover:text-amber"
        >
          Wikimedia Commons
        </a>
        , CC BY-SA 4.0.
      </p>
    </footer>
  );
}
