import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ShoppingBag, Plus, Truck, Leaf, Check } from "lucide-react";
import heroBouquet from "../assets/hero-bouquet.jpg";
import productTulips from "../assets/product-tulips.jpg";
import productRoses from "../assets/product-roses.jpg";
import productWildflowers from "../assets/product-wildflowers.jpg";
import productDried from "../assets/product-dried.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Floraison — Свежие букеты с доставкой" },
      {
        name: "description",
        content:
          "Авторские сезонные букеты в крафтовой бумаге. Доставка по городу за 2 часа.",
      },
    ],
  }),
});

type Category = "all" | "mono" | "compositions" | "dried" | "wedding";

type Product = {
  id: string;
  name: string;
  category: Category;
  categoryLabel: string;
  price: number;
  image: string;
};

const PRODUCTS: Product[] = [
  {
    id: "tulips",
    name: "Белые тюльпаны",
    category: "mono",
    categoryLabel: "Моно-коллекция",
    price: 2900,
    image: productTulips,
  },
  {
    id: "roses",
    name: "Пыльная роза",
    category: "compositions",
    categoryLabel: "Композиции",
    price: 5400,
    image: productRoses,
  },
  {
    id: "wildflowers",
    name: "Полевые цветы",
    category: "wedding",
    categoryLabel: "Букеты",
    price: 3900,
    image: productWildflowers,
  },
  {
    id: "dried",
    name: "Сухоцветы «Eternal»",
    category: "dried",
    categoryLabel: "Сухоцветы",
    price: 5900,
    image: productDried,
  },
];

const CATEGORIES: { id: Category; label: string }[] = [
  { id: "all", label: "Все букеты" },
  { id: "mono", label: "Моно" },
  { id: "compositions", label: "Композиции" },
  { id: "dried", label: "Сухоцветы" },
  { id: "wedding", label: "Свадебные" },
];

const formatPrice = (n: number) => `${n.toLocaleString("ru-RU")} ₽`;

function Index() {
  const [activeCat, setActiveCat] = useState<Category>("all");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const visible = useMemo(
    () =>
      activeCat === "all"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === activeCat),
    [activeCat],
  );

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);

  const addToCart = (id: string) =>
    setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="min-h-screen bg-kraft-base text-botanical-deep font-sans selection:bg-kraft-accent">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-kraft-base/80 backdrop-blur-md border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-serif text-2xl tracking-tight">Floraison</span>
          <div className="hidden md:flex items-center gap-8">
            <a href="#catalog" className="text-sm font-medium hover:text-stone-500 transition-colors">Магазин</a>
            <a href="#delivery" className="text-sm font-medium hover:text-stone-500 transition-colors">Доставка</a>
            <a href="#order" className="text-sm font-medium hover:text-stone-500 transition-colors">Заказ</a>
          </div>
          <a href="#order" className="relative p-2" aria-label="Корзина">
            <ShoppingBag className="size-5" strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 size-5 rounded-full bg-botanical-deep text-kraft-base text-[10px] font-medium flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-12 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col gap-12">
            <div className="max-w-[48ch]">
              <h1 className="font-serif text-5xl md:text-7xl leading-tight text-balance mb-6 italic">
                Свежие стебли, завёрнутые в утренний свет.
              </h1>
              <p className="text-lg text-neutral-600 text-pretty">
                Авторские сезонные композиции из нашей оранжереи — в крафтовой бумаге, к вашей двери.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-8">
                <img
                  src={heroBouquet}
                  alt="Сезонный букет в крафтовой бумаге на деревянном столе"
                  width={1280}
                  height={800}
                  className="w-full aspect-[16/10] object-cover outline-1 -outline-offset-1 outline-black/5 rounded-[min(1vw,12px)]"
                />
              </div>
              <div className="md:col-span-4 flex flex-col justify-end gap-6">
                <div className="p-8 bg-kraft-accent/30 rounded-[min(1vw,12px)] ring-1 ring-black/5">
                  <h3 className="font-serif text-2xl mb-2">Сегодняшний урожай</h3>
                  <p className="text-sm text-neutral-600 mb-6">
                    Композиция «Aurelia» — дикий ранункулюс и сухой эвкалипт.
                  </p>
                  <a
                    href="#order"
                    className="block w-full text-center bg-botanical-deep text-kraft-base text-sm font-medium py-3 rounded-md ring-1 ring-botanical-deep hover:bg-botanical-deep/90 transition-colors"
                  >
                    Заказать — 4 900 ₽
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog */}
      <section id="catalog" className="py-12 bg-neutral-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap gap-4 items-center justify-between mb-12">
            <h2 className="font-serif text-3xl">Коллекция</h2>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActiveCat(c.id)}
                  className={
                    "px-4 py-2 text-sm rounded-full transition-colors " +
                    (activeCat === c.id
                      ? "bg-kraft-base ring-1 ring-black/5"
                      : "text-neutral-500 hover:bg-neutral-200")
                  }
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {visible.map((p) => (
              <div key={p.id} className="group">
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  width={800}
                  height={1024}
                  className="w-full aspect-[4/5] object-cover outline-1 -outline-offset-1 outline-black/5 rounded-[min(1vw,12px)] mb-4"
                />
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-sm font-medium">{p.name}</h3>
                    <p className="text-xs text-neutral-500 uppercase tracking-wider">
                      {p.categoryLabel}
                    </p>
                  </div>
                  <span className="text-sm font-medium">{formatPrice(p.price)}</span>
                </div>
                <button
                  onClick={() => addToCart(p.id)}
                  className="mt-4 w-full flex items-center justify-center gap-2 py-2 bg-kraft-base ring-1 ring-black/5 text-sm font-medium rounded-md hover:bg-neutral-50 transition-colors"
                >
                  {cart[p.id] ? (
                    <>
                      <Check className="size-4 shrink-0" />В корзине · {cart[p.id]}
                    </>
                  ) : (
                    <>
                      <Plus className="size-4 shrink-0" />В корзину
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery & Order */}
      <section id="delivery" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <div>
              <h2 className="font-serif text-4xl leading-tight mb-8 text-balance">
                Бережная доставка по городу за 2 часа.
              </h2>
              <div className="space-y-12">
                <div className="flex gap-6">
                  <div className="size-10 bg-kraft-accent flex items-center justify-center rounded-full shrink-0">
                    <Truck className="size-4" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium mb-1">Эко-транспорт</h3>
                    <p className="text-sm text-neutral-600 max-w-[35ch]">
                      Курьеры на велосипедах и электромобилях — букеты доезжают свежими, без углеродного следа.
                    </p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="size-10 bg-kraft-accent flex items-center justify-center rounded-full shrink-0">
                    <Leaf className="size-4" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium mb-1">Фирменный крафт</h3>
                    <p className="text-sm text-neutral-600 max-w-[35ch]">
                      Каждый букет упакован в переработанную крафт-бумагу 300 г/м² с восковой печатью.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div id="order" className="bg-kraft-base ring-1 ring-black/5 p-8 md:p-10 rounded-2xl scroll-mt-24">
              <h2 className="font-serif text-2xl mb-2">Быстрый заказ</h2>
              <p className="text-sm text-neutral-500 mb-8">
                {cartCount > 0
                  ? `В корзине: ${cartCount} ${cartCount === 1 ? "букет" : "букета"}`
                  : "Оставьте контакты — мы перезвоним и оформим заказ."}
              </p>
              <form className="grid grid-cols-1 gap-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-semibold">Имя</label>
                    <input required maxLength={100} type="text" className="w-full bg-transparent border-b border-black/10 py-2 text-sm focus:outline-none focus:border-botanical-deep" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-semibold">Телефон</label>
                    <input required maxLength={30} type="tel" className="w-full bg-transparent border-b border-black/10 py-2 text-sm focus:outline-none focus:border-botanical-deep" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-semibold">Адрес доставки</label>
                  <input required maxLength={200} type="text" className="w-full bg-transparent border-b border-black/10 py-2 text-sm focus:outline-none focus:border-botanical-deep" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-semibold">Комментарий</label>
                  <textarea maxLength={500} rows={2} className="w-full bg-transparent border-b border-black/10 py-2 text-sm focus:outline-none focus:border-botanical-deep" />
                </div>
                <button
                  type="submit"
                  className="mt-4 w-full bg-botanical-deep text-kraft-base text-sm font-medium py-4 rounded-md ring-1 ring-botanical-deep hover:bg-botanical-deep/90 transition-colors"
                >
                  {submitted ? "Спасибо! Мы свяжемся с вами" : "Оформить заказ"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-black/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <span className="font-serif text-xl tracking-tight italic">Floraison Studio</span>
          <div className="flex gap-12">
            <div className="text-center md:text-left">
              <h3 className="text-[10px] uppercase tracking-widest font-semibold mb-4">Instagram</h3>
              <p className="text-sm text-neutral-500">@floraison_stems</p>
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-[10px] uppercase tracking-widest font-semibold mb-4">Адрес</h3>
              <p className="text-sm text-neutral-500">ул. Цветочная, 24</p>
            </div>
          </div>
          <p className="text-xs text-neutral-400">© 2026 Floraison</p>
        </div>
      </footer>
    </div>
  );
}
