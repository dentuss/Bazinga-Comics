import { useState } from "react";
import { Play, Film, Tv, Clapperboard } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

type Category = "all" | "movies" | "series" | "originals";

const placeholderItems = [
  { id: 1, title: "Heroes of Bazinga: The Movie", type: "Movie", duration: "2h 15m", year: 2024 },
  { id: 2, title: "Bazinga Chronicles", type: "Series", duration: "Season 1", year: 2024 },
  { id: 3, title: "Shadow of the Villain", type: "Movie", duration: "1h 48m", year: 2023 },
  { id: 4, title: "Cosmic Warriors", type: "Series", duration: "Season 2", year: 2024 },
  { id: 5, title: "Origin: Dark Phoenix", type: "Original", duration: "1h 32m", year: 2025 },
  { id: 6, title: "The Last Guardian", type: "Movie", duration: "2h 03m", year: 2023 },
  { id: 7, title: "Legends of Tomorrow", type: "Series", duration: "Season 3", year: 2025 },
  { id: 8, title: "Bazinga: Beyond", type: "Original", duration: "1h 55m", year: 2025 },
  { id: 9, title: "Titans Rising", type: "Movie", duration: "2h 22m", year: 2024 },
  { id: 10, title: "The Unstoppable Force", type: "Series", duration: "Season 1", year: 2025 },
  { id: 11, title: "Eclipse of the Hero", type: "Movie", duration: "1h 59m", year: 2023 },
  { id: 12, title: "Bazinga Originals: Genesis", type: "Original", duration: "Mini-Series", year: 2025 },
];

const categories: { id: Category; label: string; icon: typeof Film }[] = [
  { id: "all", label: "ALL", icon: Clapperboard },
  { id: "movies", label: "MOVIES", icon: Film },
  { id: "series", label: "TV SERIES", icon: Tv },
  { id: "originals", label: "ORIGINALS", icon: Clapperboard },
];

const Watch = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filteredItems = placeholderItems.filter((item) => {
    if (activeCategory === "all") return true;
    if (activeCategory === "movies") return item.type === "Movie";
    if (activeCategory === "series") return item.type === "Series";
    if (activeCategory === "originals") return item.type === "Original";
    return true;
  });

  const featured = placeholderItems[0];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Featured Hero */}
        <section className="relative h-[420px] md:h-[520px] overflow-hidden border-b border-border">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40 z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.25),transparent_60%)]" />
          <div className="absolute inset-0 z-20 flex items-center">
            <div className="container mx-auto px-4">
              <div className="max-w-2xl space-y-6">
                <p className="text-xs font-semibold uppercase tracking-[0.4em] text-primary">
                  Bazinga Featured
                </p>
                <h1 className="text-4xl md:text-6xl font-black leading-tight text-foreground">
                  {featured.title.toUpperCase()}
                </h1>
                <p className="text-lg text-muted-foreground max-w-xl">
                  Stream the Bazinga universe. Movies, series, and exclusive originals — all in
                  one place.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button size="lg" className="gap-2">
                    <Play className="h-5 w-5 fill-current" />
                    PLAY
                  </Button>
                  <Button size="lg" variant="outline">
                    MORE INFO
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Category filter */}
        <section className="container mx-auto px-4 py-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold tracking-wide transition-colors ${
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground/80 hover:border-primary/60 hover:text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Content grid */}
        <section className="container mx-auto px-4 pb-16">
          <h2 className="text-2xl font-black mb-6 text-foreground">
            {activeCategory === "all"
              ? "POPULAR ON BAZINGA"
              : activeCategory === "movies"
                ? "MOVIES"
                : activeCategory === "series"
                  ? "TV SERIES"
                  : "BAZINGA ORIGINALS"}
            <span className="text-muted-foreground text-lg font-normal ml-2">
              ({filteredItems.length})
            </span>
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filteredItems.map((item) => (
              <div key={item.id} className="group cursor-pointer">
                <div className="relative aspect-[2/3] overflow-hidden rounded-md bg-card border border-border transition-transform duration-300 group-hover:-translate-y-1">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-card to-background" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center px-2">
                      <Clapperboard className="h-10 w-10 mx-auto text-primary/60 mb-2" />
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Coming Soon
                      </p>
                    </div>
                  </div>
                  <div className="absolute left-2 top-2 rounded bg-background/80 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-primary backdrop-blur">
                    {item.type}
                  </div>
                  <div className="absolute inset-0 bg-background/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button size="icon" className="rounded-full h-14 w-14">
                      <Play className="h-6 w-6 fill-current" />
                    </Button>
                  </div>
                </div>
                <div className="mt-3">
                  <h3 className="text-sm font-bold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    {item.year} · {item.duration}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Watch;
