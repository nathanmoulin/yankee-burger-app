import { useNavigate, useSearchParams } from "react-router-dom";
import { CATEGORIES, PRODUCTS, type CategoryId, type Formula, type Product, type Tag } from "@/data/menu";
import { CATEGORY_PHOTOS } from "@/data/photos";
import { useDemo } from "@/store/demo-store";
import { ClientScreen } from "@/components/ClientScreen";
import { PhotoCrop } from "@/components/ProductCard";
import { Button } from "@/components/ui/Button";
import { Segmented } from "@/components/ui/Segmented";
import { CategoryTiles } from "./CategoryTiles";
import { Chip } from "./Chip";
import { FeaturedItem, MenuRow } from "./MenuItem";
import { TAGS } from "./tags";
import { CATEGORY_ICONS } from "./visuals";
import { quickAdd } from "./shared";

const FILTERS: Tag[] = ["hot", "veg", "best"];

export default function MenuScreen() {
  const navigate = useNavigate();
  const availability = useDemo((s) => s.availability);
  // catégorie, formule et filtres vivent dans l'URL : on les retrouve en revenant d'une fiche
  const [params, setParams] = useSearchParams();
  const category = CATEGORIES.find((c) => c.id === params.get("cat")) ?? CATEGORIES[0]!;
  const formula: Formula = params.get("formule") === "menu" ? "menu" : "seul";
  const active = FILTERS.filter((t) => params.get("filtres")?.split(",").includes(t));

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const toggle = (tag: Tag) => update("filtres", (active.includes(tag) ? active.filter((t) => t !== tag) : [...active, tag]).join(","));

  const matching = PRODUCTS.filter((p) => active.every((t) => p.tags.includes(t)));
  const products = matching.filter((p) => p.cat === category.id);
  const counts = Object.fromEntries(CATEGORIES.map((c) => [c.id, matching.filter((p) => p.cat === c.id).length])) as Record<CategoryId, number>;
  const hasFormula = products.some((p) => p.price == null);
  const banner = CATEGORY_PHOTOS[category.id];
  const EmptyIcon = CATEGORY_ICONS[category.id];
  // le best-seller disponible de la catégorie ouvre la liste, en grand
  const featured = products.find((p) => p.tags.includes("best") && availability[p.id]);
  const rows = products.filter((p) => p !== featured);

  const itemProps = (p: Product) => ({
    product: p,
    formula,
    onOpen: () => navigate(`/produit/${p.id}`),
    onAdd: p.price != null ? () => quickAdd(p) : undefined,
  });

  return (
    <ClientScreen bodyClassName="px-0 pb-6">
      <h1 className="sr-only">La carte</h1>
      <div className="sticky top-0 z-20 border-b border-line bg-bg pb-3">
        <CategoryTiles value={category.id} counts={counts} onChange={(id) => update("cat", id)} />
        <div className="mt-2 px-5">
          <Segmented<Formula>
            value={formula}
            onChange={(f) => update("formule", f === "menu" ? "menu" : "")}
            options={[
              { value: "seul", label: "Seul", hint: "le burger" },
              { value: "menu", label: "Menu", hint: "+ frites + boisson" },
            ]}
          />
        </div>
      </div>

      <div role="group" aria-label="Filtres" className="flex gap-2 border-b border-line px-5 py-3">
        {FILTERS.map((t) => {
          const { label, Icon } = TAGS[t];
          return (
            <Chip key={t} active={active.includes(t)} aria-pressed={active.includes(t)} onClick={() => toggle(t)}>
              <Icon className="size-4" aria-hidden="true" /> {label}
            </Chip>
          );
        })}
      </div>

      {banner && (
        <div className="relative">
          <PhotoCrop photo={banner} className="h-24 w-full" />
          <p aria-hidden="true" className="absolute bottom-3 left-5 rounded-full bg-navy px-4 py-1 text-sm font-bold text-cream">{category.label}</p>
        </div>
      )}

      <div className="px-5">
        <p className="pt-3 text-xs text-ink-2">
          {products.length} produit{products.length > 1 ? "s" : ""} · {category.label}
          {products.length > 0 && !hasFormula && " · prix fixes, sans formule"}
        </p>

        {products.length === 0 ? (
          <div className="flex flex-col items-start gap-3 py-8">
            <EmptyIcon className="size-16 text-navy" strokeWidth={1} aria-hidden="true" />
            <p className="font-display text-display-xs uppercase">Aucun produit</p>
            <p className="text-sm text-ink-2">Rien dans cette catégorie avec ces filtres. Les compteurs des tuiles montrent où chercher.</p>
            <Button variant="navy" onClick={() => update("filtres", "")}>Retirer les filtres</Button>
          </div>
        ) : (
          <ul className="divide-y divide-line">
            {featured && <FeaturedItem key={featured.id} {...itemProps(featured)} />}
            {rows.map((p) => <MenuRow key={p.id} {...itemProps(p)} available={availability[p.id] ?? false} />)}
          </ul>
        )}
      </div>
    </ClientScreen>
  );
}
