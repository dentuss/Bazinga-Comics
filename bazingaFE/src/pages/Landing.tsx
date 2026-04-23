import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ChevronRight,
  Tv,
  Download,
  Smartphone,
  Users,
  BookOpen,
  Play,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Footer from "@/components/Footer";
import heroBanner1 from "@/assets/hero-banner-1.jpg";
import heroBanner2 from "@/assets/hero-banner-2.jpg";
import heroBanner3 from "@/assets/hero-banner-3.jpg";
import comic1 from "@/assets/comic-1.jpg";
import comic2 from "@/assets/comic-2.jpg";
import comic3 from "@/assets/comic-3.jpg";
import comic4 from "@/assets/comic-4.jpg";
import comic5 from "@/assets/comic-5.jpg";

const popularComics = [
  { rank: 1, image: comic1, title: "Dark Rising" },
  { rank: 2, image: comic2, title: "Hero's Journey" },
  { rank: 3, image: comic3, title: "Shadow Legion" },
  { rank: 4, image: comic4, title: "Cosmic War" },
  { rank: 5, image: comic5, title: "Last Stand" },
];

const reasonsToSubscribe = [
  {
    icon: Tv,
    title: "Read on any device",
    description:
      "Enjoy comics on your phone, tablet, laptop, and TV. Sync progress across everything.",
  },
  {
    icon: Download,
    title: "Download and read offline",
    description:
      "Save your favorite titles easily and always have something to read, even on the go.",
  },
  {
    icon: Smartphone,
    title: "Watch anywhere",
    description:
      "Stream Bazinga movies and series on smartphones, tablets, laptops, and TVs.",
  },
  {
    icon: Users,
    title: "Create profiles for kids",
    description:
      "Send kids on adventures with their favorite heroes in a safe space — included with your membership.",
  },
];

const Landing = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const handleGetStarted = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/auth?mode=signup${email ? `&email=${encodeURIComponent(email)}` : ""}`);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Hero Section */}
      <section className="relative">
        {/* Background collage */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 grid grid-cols-3 md:grid-cols-5 opacity-40">
            <img src={heroBanner1} alt="" className="h-full w-full object-cover" />
            <img src={heroBanner2} alt="" className="h-full w-full object-cover" />
            <img src={heroBanner3} alt="" className="h-full w-full object-cover hidden md:block" />
            <img src={heroBanner1} alt="" className="h-full w-full object-cover hidden md:block" />
            <img src={heroBanner2} alt="" className="h-full w-full object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/80 to-background" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.25),transparent_70%)]" />
        </div>

        {/* Top bar */}
        <div className="relative z-10">
          <div className="container mx-auto px-4 py-5 flex items-center justify-between">
            <Link
              to="/"
              className="text-2xl md:text-3xl font-black tracking-tighter text-primary"
            >
              BAZINGA
            </Link>
            <Link to="/auth">
              <Button variant="default" className="font-semibold">
                SIGN IN
              </Button>
            </Link>
          </div>
        </div>

        {/* Hero content */}
        <div className="relative z-10 container mx-auto px-4 py-20 md:py-32 text-center">
          <h1 className="text-4xl md:text-6xl font-black leading-tight text-foreground max-w-3xl mx-auto">
            COMICS, MOVIES, AND SERIES — ALL IN ONE UNIVERSE
          </h1>
          <p className="mt-6 text-lg md:text-xl text-foreground/90 font-semibold">
            Starting at $4.99/month. Cancel anytime.
          </p>
          <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-xl mx-auto">
            Ready to dive in? Enter your email to create or restart your membership.
          </p>
          <form
            onSubmit={handleGetStarted}
            className="mt-8 flex flex-col sm:flex-row gap-3 max-w-xl mx-auto"
          >
            <Input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-14 bg-background/80 border-border text-foreground placeholder:text-muted-foreground text-base"
            />
            <Button
              type="submit"
              size="lg"
              className="h-14 px-8 text-base font-bold gap-2"
            >
              GET STARTED
              <ChevronRight className="h-5 w-5" />
            </Button>
          </form>
        </div>

        {/* Bottom curve fade */}
        <div className="relative h-8 bg-gradient-to-b from-transparent to-background z-10" />
      </section>

      {/* Popular Now Section */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-black text-foreground mb-6">
          POPULAR NOW
        </h2>
        <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 snap-x">
          {popularComics.map((item) => (
            <div
              key={item.rank}
              className="relative flex-shrink-0 snap-start flex items-end"
            >
              <span
                className="text-[140px] md:text-[180px] font-black leading-none text-transparent select-none"
                style={{
                  WebkitTextStroke: "3px hsl(var(--primary))",
                }}
              >
                {item.rank}
              </span>
              <div className="relative -ml-8 md:-ml-10 h-48 md:h-60 w-32 md:w-40 overflow-hidden rounded-md border border-border shadow-lg shadow-primary/10">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* More Reasons to Subscribe */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-black text-foreground mb-6">
          MORE REASONS TO JOIN
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {reasonsToSubscribe.map((reason) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className="relative overflow-hidden rounded-lg border border-border bg-gradient-to-br from-card via-card to-primary/10 p-6 min-h-[220px] flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-lg font-black text-foreground mb-2">
                    {reason.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {reason.description}
                  </p>
                </div>
                <Icon className="h-10 w-10 text-primary self-end mt-6" />
              </div>
            );
          })}
        </div>
      </section>

      {/* Trending section */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-black text-foreground mb-6">
          WHAT'S ON BAZINGA
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="relative overflow-hidden rounded-lg border border-border aspect-video group cursor-pointer">
            <img src={heroBanner1} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            <div className="absolute inset-0 p-4 flex flex-col justify-end">
              <BookOpen className="h-8 w-8 text-primary mb-2" />
              <h3 className="text-lg font-black text-foreground">COMICS</h3>
              <p className="text-xs text-muted-foreground">
                Thousands of issues from every era
              </p>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-lg border border-border aspect-video group cursor-pointer">
            <img src={heroBanner2} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            <div className="absolute inset-0 p-4 flex flex-col justify-end">
              <Play className="h-8 w-8 text-primary mb-2 fill-current" />
              <h3 className="text-lg font-black text-foreground">MOVIES</h3>
              <p className="text-xs text-muted-foreground">
                Blockbusters from the Bazinga universe
              </p>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-lg border border-border aspect-video group cursor-pointer col-span-2 md:col-span-1">
            <img src={heroBanner3} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            <div className="absolute inset-0 p-4 flex flex-col justify-end">
              <Tv className="h-8 w-8 text-primary mb-2" />
              <h3 className="text-lg font-black text-foreground">SERIES</h3>
              <p className="text-xs text-muted-foreground">
                Binge-worthy shows, exclusively on Bazinga
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ-style CTA */}
      <section className="container mx-auto px-4 py-16 text-center border-t border-border mt-8">
        <h2 className="text-2xl md:text-3xl font-black text-foreground mb-4">
          READY TO BEGIN?
        </h2>
        <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
          Enter your email to create or restart your Bazinga membership.
        </p>
        <form
          onSubmit={handleGetStarted}
          className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto"
        >
          <Input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-14 bg-background/80 border-border text-foreground placeholder:text-muted-foreground text-base"
          />
          <Button
            type="submit"
            size="lg"
            className="h-14 px-8 text-base font-bold gap-2"
          >
            GET STARTED
            <ChevronRight className="h-5 w-5" />
          </Button>
        </form>
      </section>

      <Footer />
    </div>
  );
};

export default Landing;
