import { useState } from "react";
import { CircleCheck, TriangleAlert } from "lucide-react";
import { useDemo } from "@/store/demo-store";
import { CATEGORIES, PRODUCTS, type CategoryId, type Product } from "@/data/menu";
import { StaffPage } from "@/components/StaffPage";
import { Card } from "@/components/ui/Card";
import { Tabs, type TabItem } from "@/components/ui/Tabs";
import { ProductRow } from "./ProductRow";

type Filter = "tout" | CategoryId;

const TABS: TabItem<Filter>[] = [
  { id: "tout", label: "Toute la carte", count: PRODUCTS.length },
  ...CATEGORIES.map((c) => ({ id: c.id, label: c.label, emoji: c.emoji, count: PRODUCTS.filter((p) => p.cat === c.id).length })),
];

export default function MenuAdminScreen() {
  const availability = useDemo((s) => s.availability);
  const setProductAvailability = useDemo((s) => s.setProductAvailability);
  const pushToast = useDemo((s) => s.pushToast);
  const [filter, setFilter] = useState<Filter>("tout");
  // produits modifiés pendant la visite : ils restent dans le bloc du haut pour voir le résultat
  const [touched, setTouched] = useState<string[]>([]);

  const ruptures = PRODUCTS.filter((p) => !availability[p.id]);
  const watched = PRODUCTS.filter((p) => !availability[p.id] || touched.includes(p.id));
  const categories = CATEGORIES.filter((c) => filter === "tout" || c.id === filter);

  const toggle = (product: Product, available: boolean) => {
    setTouched((ids) => (ids.includes(product.id) ? ids : [...ids, product.id]));
    setProductAvailability(product.id, available);
    pushToast(
      available
        ? { tone: "success", title: `${product.name} de nouveau en vente`, body: "Les clients de l'app sont prévenus." }
        : { tone: "warning", title: `${product.name} en rupture`, body: "Bloqué à la commande. Les commandes déjà validées sont conservées." },
    );
  };

  const row = (product: Product) => (
    <ProductRow
      key={product.id}
      product={product}
      available={!!availability[product.id]}
      note={touched.includes(product.id) ? "Remis en vente à l'instant" : undefined}
      onToggle={(available) => toggle(product, available)}
      onPrice={() => pushToast({ tone: "info", title: "Simulé dans la démo", body: `Le prix de ${product.name} se modifie depuis la caisse.` })}
    />
  );

  return (
    <StaffPage
      title="Carte & ruptures"
      subtitle={`${PRODUCTS.length - ruptures.length} produits en vente · ${ruptures.length} en rupture · prix en lecture seule`}
    >
      <section aria-label="Ruptures">
        <Card className="overflow-hidden p-0">
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            {ruptures.length ? <TriangleAlert className="size-5 text-danger" /> : <CircleCheck className="size-5 text-success" />}
            <h2 className="text-base font-bold">
              {ruptures.length ? `${ruptures.length} produit${ruptures.length > 1 ? "s" : ""} en rupture` : "Aucune rupture : toute la carte est en vente"}
            </h2>
          </div>
          {watched.length > 0 ? (
            <ul className="divide-y divide-line">{watched.map(row)}</ul>
          ) : (
            <p className="px-4 py-3 text-sm text-ink-2">Un ingrédient manque ? Coupe le produit ci-dessous, il se bloque aussitôt dans l'app.</p>
          )}
        </Card>
      </section>

      <Tabs items={TABS} value={filter} onChange={setFilter} />

      <div className="space-y-4">
        {categories.map((category) => (
          <section key={category.id} aria-label={category.label} className="space-y-2">
            <h2 className="text-base font-bold">
              <span aria-hidden="true">{category.emoji}</span> {category.label}
            </h2>
            <Card className="overflow-hidden p-0">
              <ul className="divide-y divide-line">{PRODUCTS.filter((p) => p.cat === category.id).map(row)}</ul>
            </Card>
          </section>
        ))}
      </div>
    </StaffPage>
  );
}
