import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { DRINKS, productById, unitPrice, type Drink, type Formula, type Layer, type Product } from "@/data/menu";
import { useDemo } from "@/store/demo-store";
import { cn, fmtEuro } from "@/lib/utils";
import { ClientScreen } from "@/components/ClientScreen";
import { NotFound } from "@/components/NotFound";
import { Button } from "@/components/ui/Button";
import { Segmented } from "@/components/ui/Segmented";
import { Chip } from "./Chip";
import { ChipStrip } from "./ChipStrip";
import { PillBar } from "./PillBar";
import { ProductHero, SHORT_SCREEN } from "./ProductHero";
import { QtyStepper } from "./QtyStepper";
import { TagMark } from "./tags";
import { DEFAULT_DRINK, includesDrink, refusedByValidatedGroup, useGoBack } from "./shared";

/** Au-delà, le nom ne tient plus en grand à côté du prix à 390 px. */
const LONG_NAME = 12;

/**
 * Une rangée de la feuille, séparée de la précédente par un filet (G13).
 * `quiet` : les contrôles se nomment seuls, le titre n'est lu que par les lecteurs d'écran.
 */
function Row({ title, hint, quiet, children }: { title: string; hint?: ReactNode; quiet?: boolean; children: ReactNode }) {
  return (
    <section className="mt-2 flex flex-col gap-2 border-t border-line pt-2">
      <div className={cn("flex items-center justify-between gap-3", quiet && "sr-only")}>
        <h2 className="text-sm font-bold">{title}</h2>
        {hint && <span className="text-xs text-ink-2">{hint}</span>}
      </div>
      {children}
    </section>
  );
}

/** Une pastille par ingrédient : deux tranches du même nom se retirent ensemble. */
function removableGroups(layers: Layer[]) {
  const removable = layers.filter((l) => l.removable);
  return [...new Set(removable.map((l) => l.label))].map((label) => ({ label, ids: removable.filter((l) => l.label === label).map((l) => l.id) }));
}

/** `true` dès que la feuille a commencé à monter sur le héros. */
function useScrolled() {
  const sentinel = useRef<HTMLSpanElement>(null);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry!.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [sentinel, scrolled] as const;
}

function ProductSheet({ product }: { product: Product }) {
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const available = useDemo((s) => s.availability[product.id] ?? false);
  const frozen = useDemo((s) => s.group?.status === "validee");
  const addToCart = useDemo((s) => s.addToCart);
  const pushToast = useDemo((s) => s.pushToast);

  const [formula, setFormula] = useState<Formula>("seul");
  const [double, setDouble] = useState(false);
  const [removed, setRemoved] = useState<string[]>([]);
  const [drink, setDrink] = useState<Drink>(DEFAULT_DRINK);
  const [qty, setQty] = useState(1);
  const [sentinel, scrolled] = useScrolled();
  const goBack = useGoBack();
  const [short] = useState(() => window.matchMedia(SHORT_SCREEN).matches);

  const layers = product.layers;
  const hasFormula = product.price == null && product.solo != null && product.menu != null;
  const hasDouble = product.doubleSolo != null && product.doubleMenu != null;
  const wantsDrink = (hasFormula && formula === "menu") || includesDrink(product);
  const price = unitPrice(product, formula, double);
  const upsell = unitPrice(product, "menu", double) - unitPrice(product, "seul", double);
  const doubleExtra = unitPrice(product, formula, true) - unitPrice(product, formula, false);

  // le second steak de la version Double est toujours dans la pile, masqué en Simple : il glisse à sa place
  const extraId = (id: string) => `${id}-double`;
  const stackLayers = layers?.flatMap((l) => (hasDouble && l.kind === "patty" ? [{ ...l, id: extraId(l.id) }, l] : [l]));
  const hidden = hasDouble && !double ? (layers ?? []).filter((l) => l.kind === "patty").map((l) => extraId(l.id)) : [];

  const toggle = (ids: string[]) =>
    setRemoved((r) => {
      const rest = r.filter((x) => !ids.includes(x));
      return ids.every((id) => r.includes(id)) ? rest : [...rest, ...ids];
    });
  // toucher une tranche du burger agit comme sa puce : deux tranches du même nom partent ensemble
  const toggleLayer = (layerId: string) => {
    const group = removableGroups(layers ?? []).find((g) => g.ids.includes(layerId));
    if (group) toggle(group.ids);
  };

  const add = () => {
    if (refusedByValidatedGroup()) return;
    addToCart({
      productId: product.id,
      formula: hasFormula ? formula : "seul",
      double: hasDouble && double,
      removed: (layers ?? []).filter((l) => removed.includes(l.id)).map((l) => l.id),
      drink: wantsDrink ? drink : undefined,
      qty,
    });
    pushToast({ tone: "success", title: "Ajouté au panier", body: `${qty} × ${product.name}` });
    navigate("/panier");
  };

  const footer = frozen ? (
    <PillBar tone="navy" size="tight" onClick={() => navigate("/panier")}>Tournée validée · voir le panier</PillBar>
  ) : !available ? (
    <PillBar size="tight" disabled>Indisponible · en rupture</PillBar>
  ) : (
    <div className="flex items-center gap-2">
      <QtyStepper value={qty} onChange={setQty} label={product.name} />
      <PillBar size="tight" onClick={add}>Ajouter · {fmtEuro(price * qty)}</PillBar>
    </div>
  );

  return (
    <ClientScreen footer={footer} footerClassName="border-0 bg-bg pt-2" bodyClassName="p-0">
      <div className="relative">
        <span ref={sentinel} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-6 w-px" />

        {/* retour et étiquettes restent en place ; la bande devient navy quand la feuille passe dessous */}
        <div className="sticky top-0 z-30 h-0">
          <header className="relative flex h-16 items-center justify-between gap-3 px-4">
            <span aria-hidden="true" className={cn("absolute inset-0 bg-navy transition-opacity duration-(--duration-ui)", scrolled ? "opacity-100" : "opacity-0")} />
            <button type="button" onClick={goBack} aria-label="Retour" className="relative grid size-touch shrink-0 cursor-pointer place-items-center rounded-client-sm border border-navy-3 bg-navy text-cream transition-transform duration-(--duration-press) active:scale-97">
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <span className="relative flex flex-wrap justify-end gap-2">
              {product.tags.map((t) => (
                <span key={t} className={cn("flex h-8 items-center rounded-full px-3", t === "hot" ? "bg-primary-600 text-surface" : "bg-accent text-navy")}>
                  <TagMark tag={t} />
                </span>
              ))}
            </span>
          </header>
        </div>

        <ProductHero product={product} layers={stackLayers} removed={[...removed, ...hidden]} onToggleLayer={toggleLayer} tight={scrolled} short={short} bare={!hasFormula && !hasDouble && !wantsDrink} available={available} />

        {/* feuille à grand rayon qui monte sur le héros (G5) : recette, formule et boisson tiennent sans défiler */}
        <div className="relative z-10 -mt-9 rounded-t-client-lg bg-bg px-5 pb-6 pt-3">
          <div className="flex items-start justify-between gap-3">
            {/* un nom long passe en petit corps pour rester sur une ligne à côté du prix */}
            <h1 className={cn("min-w-0 font-display uppercase text-navy", product.name.length > LONG_NAME ? "py-1.5 text-title" : "text-display-xs")}>
              {product.name.split("/").map((part, i) => <Fragment key={part}>{i > 0 && <>/<wbr /></>}{part}</Fragment>)}
            </h1>
            <p className="shrink-0 text-right font-display text-display-xs tabular-nums text-primary" aria-live="polite">
              {product.from && <span className="mr-1 font-sans text-xs font-bold normal-case text-ink-2">dès</span>}
              <motion.span key={price} className="inline-block" initial={reduce ? false : { y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}>
                {fmtEuro(price)}
              </motion.span>
            </p>
          </div>
          {!layers && <p className="mt-2 text-sm text-ink-2">{product.desc}</p>}

          {!available && (
            <div role="status" className="mt-3 space-y-3 border-t border-line pt-3">
              <p className="text-base font-bold text-danger-ink">En rupture{product.unavailableReason ? ` · ${product.unavailableReason}` : ""}</p>
              <Button variant="navy" onClick={() => navigate("/carte")}>Choisir autre chose</Button>
            </div>
          )}

          {layers && (
            <section className="mt-2">
              <h2 className="sr-only">Ta recette : touche un ingrédient pour le retirer</h2>
              {/* à la ligne : tous les ingrédients se voient d'un coup, sans faire défiler la rangée */}
              <div className="flex flex-wrap gap-2">
                {removableGroups(layers).map(({ label, ids }) => {
                  const off = ids.every((id) => removed.includes(id));
                  return (
                    <Chip key={label} tone="danger" active={off} aria-pressed={off} className="px-2.5" onClick={() => toggle(ids)}>
                      {off ? `SANS ${label.toLowerCase()}` : label}
                    </Chip>
                  );
                })}
              </div>
            </section>
          )}

          {hasFormula && (
            <Row title="Formule" quiet>
              <Segmented<Formula>
                value={formula}
                onChange={setFormula}
                options={[
                  { value: "seul", label: "Seul", hint: fmtEuro(unitPrice(product, "seul", double)) },
                  { value: "menu", label: "Menu", hint: fmtEuro(unitPrice(product, "menu", double)) },
                ]}
              />
            </Row>
          )}

          {/* même emplacement : l'offre menu tant qu'on est « Seul », les boissons ensuite */}
          {hasFormula && formula === "seul" && (
            <div className="mt-2 border-t border-line pt-2">
              <button
                type="button"
                onClick={() => setFormula("menu")}
                className="flex min-h-touch w-full cursor-pointer items-center justify-between gap-3 rounded-full bg-accent px-5 py-2 text-left text-sm font-bold text-navy transition-transform duration-(--duration-press) active:scale-97"
              >
                +{fmtEuro(upsell)} frites maison + boisson
                <ChevronRight className="size-5 shrink-0" aria-hidden="true" />
              </button>
            </div>
          )}

          {wantsDrink && (
            <Row
              title="Ta boisson"
              quiet={hasFormula}
              hint={
                hasFormula ? (
                  <span className="flex items-center gap-1 font-bold text-success-ink">
                    <Check className="size-4 shrink-0" aria-hidden="true" />
                    Frites maison comprises · +{fmtEuro(upsell)}
                  </span>
                ) : (
                  "Comprise"
                )
              }
            >
              <ChipStrip role="radiogroup" aria-label="Boisson">
                {DRINKS.map((d) => (
                  <Chip key={d} role="radio" active={drink === d} aria-checked={drink === d} onClick={() => setDrink(d)}>
                    {d}
                  </Chip>
                ))}
              </ChipStrip>
            </Row>
          )}

          {hasDouble && (
            <Row title="Taille" quiet>
              <Segmented<"simple" | "double">
                value={double ? "double" : "simple"}
                onChange={(v) => setDouble(v === "double")}
                options={[
                  { value: "simple", label: "Simple", hint: "1 steak" },
                  { value: "double", label: "Double", hint: `2 steaks · +${fmtEuro(doubleExtra)}` },
                ]}
              />
            </Row>
          )}

          {/* sous les choix : la pile et les puces disent déjà ce qu'il y a dedans */}
          {layers && <p className="mt-3 border-t border-line pt-3 text-sm text-ink-2">{product.desc}</p>}

          {product.from && <p className="mt-3 border-t border-line pt-3 text-xs text-ink-2">Dans la démo, la plus petite portion est ajoutée au panier.</p>}
        </div>
      </div>
    </ClientScreen>
  );
}

export default function ComposerScreen() {
  const product = productById(useParams().id ?? "");

  if (!product) {
    return (
      <div className="h-full overflow-hidden [&>main]:h-full [&>main]:min-h-0">
        <NotFound />
      </div>
    );
  }

  return <ProductSheet key={product.id} product={product} />;
}
