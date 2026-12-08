import { Link, useNavigate } from "react-router-dom";
import { ChevronRight, Phone } from "lucide-react";
import { CATEGORIES, PRODUCTS, productById, unitPrice } from "@/data/menu";
import { RESTAURANT } from "@/data/orders";
import { CATEGORY_PHOTOS } from "@/data/photos";
import { selectMe, useDemo } from "@/store/demo-store";
import { fmtEuro } from "@/lib/utils";
import { ClientScreen } from "@/components/ClientScreen";
import { PhotoCrop } from "@/components/ProductCard";
import { tierProgress } from "@/components/StarsCard";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Avatar } from "@/components/ui/Avatar";
import { BestPoster, OtherBest } from "./BestSellers";
import { PillBar } from "./PillBar";
import { StatusBanner } from "./StatusBanner";
import { refusedByValidatedGroup } from "./shared";
import { CATEGORY_ICONS, ProductArt } from "./visuals";

/** En-tête posé sur l'affiche : prénom et palier à gauche, téléphone du restaurant puis « Mon compte » à droite. */
function PosterHeader() {
  const me = useDemo(selectMe);
  const { tier } = tierProgress(me.ordersCount);
  const pushToast = useDemo((s) => s.pushToast);

  return (
    <header className="relative flex items-center gap-2 px-5 pt-1">
      <div className="min-w-0 flex-1">
        <h1 className="truncate text-base font-bold">Salut {me.firstName}</h1>
        {/* palier et solde restent au premier écran, même quand la pause et un retour en vente repoussent la suite */}
        <Link to="/stars" className="-my-3 flex h-touch w-fit items-center gap-1 text-xs font-bold text-accent">
          {tier.label} · {me.stars} ★ <ChevronRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
      <button
        type="button"
        onClick={() => pushToast({ tone: "info", title: "Simulé dans la démo", body: `Appel au ${RESTAURANT.phone}` })}
        aria-label={`Appeler le restaurant au ${RESTAURANT.phone}`}
        className="flex h-touch shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-navy-3 bg-navy px-4 text-xs font-bold transition-transform duration-(--duration-press) active:scale-97"
      >
        <Phone className="size-4 text-accent" aria-hidden="true" /> {RESTAURANT.phone}
      </button>
      <Link to="/compte" aria-label="Mon compte" className="shrink-0 rounded-full transition-transform duration-(--duration-press) focus-visible:outline-accent active:scale-97">
        <Avatar name={me.name} className="bg-cream text-navy" />
      </Link>
    </header>
  );
}

/** « Mon habituel » (F7) : la dernière commande en un geste, posée sur une pile de cartes (G7). */
function UsualCard() {
  const navigate = useNavigate();
  const usual = useDemo((s) => selectMe(s).usual);
  const available = useDemo((s) => (usual ? (s.availability[usual.productId] ?? false) : false));
  const reorderUsual = useDemo((s) => s.reorderUsual);
  const product = usual && productById(usual.productId);
  if (!usual || !product) return null;

  return (
    <section aria-label="Mon habituel" className="relative mx-5 mt-3 pt-3">
      <span aria-hidden="true" className="absolute inset-x-8 top-0 h-10 rounded-t-client-md bg-surface-2" />
      <span aria-hidden="true" className="absolute inset-x-4 top-1.5 h-10 rounded-t-client-md bg-cream-2" />
      <div className="relative rounded-client-md border border-line bg-surface p-3">
        <div className="flex items-center gap-3">
          <ProductArt product={product} size="thumb" off={!available} />
          <div className="min-w-0 flex-1">
            <h2 className="text-xs font-bold text-primary-600">Mon habituel</h2>
            <p className="text-sm font-bold leading-snug">{usual.label}</p>
            <p className="text-xs text-ink-2">
              {available ? fmtEuro(unitPrice(product, usual.formula)) : `En rupture · ${product.unavailableReason ?? "de retour bientôt"}`}
            </p>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <PillBar size="compact" className="flex-1" disabled={!available} onClick={() => !refusedByValidatedGroup() && reorderUsual()}>
            {available ? "Reprendre" : "Indisponible"}
          </PillBar>
          <Button variant="ghost" onClick={() => navigate(available ? `/produit/${product.id}` : "/carte")}>
            {available ? "Personnaliser" : "Voir la carte"}
          </Button>
        </div>
      </div>
    </section>
  );
}

/** Solde Yankee Stars en une ligne : le chiffre, le palier, la distance au suivant. */
function StarsLine() {
  const me = useDemo(selectMe);
  const { tier, ratio, label } = tierProgress(me.ordersCount);

  return (
    <Link to="/stars" className="mx-5 mt-2 flex items-center gap-4">
      <span className="shrink-0 font-display text-display-sm tabular-nums text-navy">
        {me.stars}<span className="text-display-xs"> ★</span>
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-bold">Yankee Stars · {tier.label}</span>
        <ProgressBar value={ratio} tone="accent" label={label} trackClassName="mt-1.5 bg-cream-2" />
        <span className="mt-1 block text-xs text-ink-2">{label}</span>
      </span>
      <ChevronRight className="size-5 shrink-0 text-ink-2" aria-hidden="true" />
    </Link>
  );
}

/** Catégories en bande coupée à droite (G8) : photo du restaurant quand il y en a une, sinon picto. */
function CategoryBand() {
  return (
    <ul className="flex snap-x gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none]">
      {CATEGORIES.map((c) => {
        const photo = CATEGORY_PHOTOS[c.id];
        const Icon = CATEGORY_ICONS[c.id];
        return (
          <li key={c.id} className="shrink-0 snap-start">
            <Link to={`/carte?cat=${c.id}`} className="flex h-36 w-28 flex-col overflow-hidden rounded-client-md border border-line bg-surface transition-transform duration-(--duration-press) active:scale-97">
              {photo ? (
                <PhotoCrop photo={photo} className="h-22 w-full" />
              ) : (
                <span className="grid h-22 place-items-center bg-cream-2 text-navy">
                  <Icon className="size-10" strokeWidth={1.25} aria-hidden="true" />
                </span>
              )}
              <span className="flex flex-1 items-center px-3 text-xs font-bold leading-tight">{c.label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default function HomeScreen() {
  const navigate = useNavigate();
  const availability = useDemo((s) => s.availability);
  const group = useDemo((s) => s.group);
  // produits en rupture au départ de la journée, remis en vente depuis
  const returned = PRODUCTS.filter((p) => !p.available && availability[p.id]);

  return (
    <ClientScreen bodyClassName="px-0 pb-8">
      <BestPoster header={<PosterHeader />} />
      <StatusBanner className="-mt-6" />

      {returned.map((p) => (
        <Link key={p.id} to={`/produit/${p.id}`} className="mx-5 mt-3 flex items-center gap-3 border-b border-line pb-3">
          <ProductArt product={p} size="thumb" />
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-bold">{p.name} est de retour</span>
            <span className="block text-xs text-success-ink">Disponible dès maintenant.</span>
          </span>
          <ChevronRight className="size-5 shrink-0 text-ink-2" aria-hidden="true" />
        </Link>
      ))}

      <UsualCard />
      <StarsLine />

      <section className="mx-5 mt-8">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold">Aussi très demandés</h2>
          <Link to="/carte" className="flex h-touch items-center text-sm font-bold text-primary-600">Toute la carte</Link>
        </div>
        <OtherBest />
      </section>

      <section className="mt-8">
        <h2 className="mb-3 px-5 text-lg font-bold">Catégories</h2>
        <CategoryBand />
      </section>

      <section className="mx-5 mt-8">
        <PillBar tone="navy" onClick={() => navigate("/tournee")}>
          {group ? `Voir ma Tournée · ${group.members.length} pers.` : "Lancer une Tournée"}
        </PillBar>
        <p className="mt-2 px-6 text-xs text-ink-2">Chacun choisit son burger, une seule commande, un seul créneau.</p>
      </section>
    </ClientScreen>
  );
}
