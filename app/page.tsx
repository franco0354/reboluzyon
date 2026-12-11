import Image from "next/image";
import { AosInit } from "@/components/aos-init";
import { PageTransition } from "@/components/page-transition";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { SmoothScroll } from "@/components/smooth-scroll";

const features = [
  {
    title: "Third-Person Combat",
    description:
      "Take control of a soldier with a full third-person camera rig, character controller movement, and a weapon HUD tracking your firepower in real time.",
    tag: "PlayerController + ThirdPersonCamera",
  },
  {
    title: "Zombie Wave Survival",
    description:
      "Endless rounds of the undead. A pooled zombie spawner and round manager keep the pressure escalating across 20 spawn points around the city.",
    tag: "ZombieSpawner + RoundManager",
  },
  {
    title: "Battle Royale Mode",
    description:
      "You're not the only survivor out there. Rival survivors drop into the map hunting the same loot — and you. Last one standing wins.",
    tag: "RivalSurvivorSpawner + BattleRoyaleHUD",
  },
  {
    title: "Loot & Scavenge",
    description:
      "Every house is a gamble. Dynamic loot spawners scatter weapons, ammo, and supplies through buildings — grab what you can before the horde does.",
    tag: "HouseLootSpawner",
  },
  {
    title: "Surprise Encounters",
    description:
      "Sixty-seven ambush zones mean nowhere is truly safe. Turn the wrong corner and the city reminds you who's in charge.",
    tag: "SurpriseZombieManager",
  },
  {
    title: "Tactical Minimap",
    description:
      "A dedicated minimap camera renders a live overhead view, so you can track threats, plan routes, and never get cornered.",
    tag: "MinimapCamera + Canvas UI",
  },
];

const world = [
  { name: "Philippine City", detail: "A handcrafted urban environment — houses, roads, and props inspired by real Philippine streets." },
  { name: "Coastal Terrain", detail: "Expansive terrain meets ocean water boundaries, with trees and rocks shaping every sightline." },
  { name: "Living Streets", detail: "Road props and ticket machines line the streets, making the city feel lived-in — before it died." },
];

const modes = [
  {
    title: "Wave Survival",
    image: "/mode-survival.jpg",
    description:
      "Hold the line against escalating rounds of the undead. Every wave hits harder, faster, and meaner — how long can you last?",
    tag: "ZombieSpawner + RoundManager",
  },
  {
    title: "Battle Royale",
    image: "/mode-battleroyale.jpg",
    description:
      "You're not alone in the dead city. Rival survivors drop in hunting the same loot — and you. Last one standing walks away.",
    tag: "RivalSurvivorSpawner + BattleRoyaleHUD",
  },
];

const survivors = [
  {
    name: "Soldier",
    role: "Assault",
    image: "/portrait-soldier.png",
    description:
      "The standard-issue survivor. A gas-masked rifleman built for sustained frontline combat — the first face the horde learns to fear.",
  },
  {
    name: "Recon",
    role: "Scout",
    image: "/portrait-recon.png",
    description:
      "Hooded, goggled, and gone before you hear him. Recon spots ambushes before they spring and loots fast.",
  },
  {
    name: "Cyber",
    role: "Heavy",
    image: "/portrait-cyber.png",
    description:
      "Experimental powered armor salvaged from the lab that started it all. Slower, louder, and nearly impossible to put down.",
  },
];

const mutants = [
  {
    name: "Mutant Brute",
    tier: "Heavy Boss",
    hp: "480 HP",
    dmg: "32 DMG",
    image: "/enemies/mutant-brute.png",
    description:
      "Bloated, relentless, and built like a wrecking ball. Shrugs off small-arms fire and closes the gap with ground-shaking stomps.",
  },
  {
    name: "Mutant Tank",
    tier: "Toxic Boss",
    hp: "500 HP",
    dmg: "34 DMG",
    image: "/enemies/mutant-tank.png",
    description:
      "Rotting bile and reinforced hide. Takes a full mag to slow down — aim for the head or bring a sniper.",
  },
  {
    name: "Mutant Crusher",
    tier: "Crimson Boss",
    hp: "520 HP",
    dmg: "35 DMG",
    image: "/enemies/mutant-crusher.png",
    description:
      "Veins glowing with unstable outbreak energy. Longer reach and brutal overhead smashes that punish anyone caught cornered.",
  },
  {
    name: "Apex Mutant",
    tier: "Apex Boss",
    hp: "560 HP",
    dmg: "38 DMG",
    image: "/enemies/mutant-apex.png",
    description:
      "The worst thing to crawl out of the lab. Pale, towering, and jaw-split — highest health, hardest hit, biggest bounty.",
  },
];

const stats = [
  { value: "Unity 6", label: "Game Engine" },
  { value: "20", label: "Zombie Spawn Points" },
  { value: "67", label: "Surprise Ambush Zones" },
  { value: "2", label: "Game Modes" },
];

const tech = [
  "Unity 6",
  "Universal Render Pipeline",
  "NavMesh AI Pathfinding",
  "Input System",
  "Animator + Mixamo Rigs",
  "Object Pooling",
];

const systemRequirements = [
  {
    platform: "PC / Desktop",
    tiers: [
      {
        name: "Minimum",
        note: "1080p · Low settings",
        specs: [
          { label: "OS", value: "Windows 10 64-bit (21H2+)" },
          { label: "CPU", value: "Intel Core i5-8400 / Ryzen 5 2600" },
          { label: "RAM", value: "8 GB" },
          { label: "GPU", value: "GTX 1060 6GB / RX 580" },
          { label: "DirectX", value: "Version 12" },
          { label: "Storage", value: "5 GB free space" },
        ],
      },
      {
        name: "Recommended",
        note: "1080p · High settings",
        specs: [
          { label: "OS", value: "Windows 11 64-bit" },
          { label: "CPU", value: "Intel Core i5-11400 / Ryzen 5 5600" },
          { label: "RAM", value: "16 GB" },
          { label: "GPU", value: "RTX 2060 / RX 6600" },
          { label: "DirectX", value: "Version 12" },
          { label: "Storage", value: "5 GB SSD" },
        ],
      },
    ],
  },
  {
    platform: "Laptop",
    tiers: [
      {
        name: "Minimum",
        note: "1080p · Low settings",
        specs: [
          { label: "OS", value: "Windows 10 64-bit (21H2+)" },
          { label: "CPU", value: "Intel Core i5-10300H / Ryzen 5 4600H" },
          { label: "RAM", value: "8 GB (dual-channel)" },
          { label: "GPU", value: "GTX 1650 Laptop / RX 5500M" },
          { label: "DirectX", value: "Version 12" },
          { label: "Storage", value: "5 GB free space" },
        ],
      },
      {
        name: "Recommended",
        note: "1080p · High settings",
        specs: [
          { label: "OS", value: "Windows 11 64-bit" },
          { label: "CPU", value: "Intel Core i5-12500H / Ryzen 5 6600H" },
          { label: "RAM", value: "16 GB (dual-channel)" },
          { label: "GPU", value: "RTX 3050 Laptop / RTX 4050 Laptop" },
          { label: "DirectX", value: "Version 12" },
          { label: "Storage", value: "5 GB SSD" },
        ],
      },
    ],
  },
];

const inDevelopment = [
  {
    title: "Friendly Fire",
    badge: "In Development",
    description:
      "Squad battles get real. Optional friendly damage means stray bullets hit allies — toggle it on when your squad wants hardcore rules, or keep it off for casual runs.",
  },
  {
    title: "Betrayal System",
    badge: "In Development",
    description:
      "Trust is temporary. Even after forming an alliance and disabling friendly fire, any player can cancel the pact and turn on their squad mid-fight. In the apocalypse, nothing is forever.",
  },
];

const onTheHorizon = [
  {
    title: "Pasikilica Elite Bosses",
    description:
      "Mutated former officials turned mini-bosses, hoarding stolen loot inside government buildings. Kill them to take back what was ours.",
  },
  {
    title: "Faction Standing",
    description:
      "Rebels vs. Gov't Remnants. Liberating districts shifts control of the map and unlocks safe routes, vendors, and reinforcements.",
  },
  {
    title: "Jeepney War-Rig",
    description:
      "Commandeer an armored jeepney to move your whole squad across the city — slow, loud, and unstoppable.",
  },
  {
    title: "Safehouse Building",
    description:
      "Fortify a bahay between waves: craft barricades, set traps, and hold the line when the horde finds you.",
  },
  {
    title: "Habagat Season",
    description:
      "Dynamic storms and blackout nights. When the lights die, the horde hunts harder — and so do rival survivors.",
  },
  {
    title: "Radio Propaganda Towers",
    description:
      "Capture broadcast towers to reveal map intel, jam enemy comms, or rally NPC survivors to the reboluzyon.",
  },
];

export default function Home() {
  return (
    <>
      <AosInit />
      <SmoothScroll />
      <SiteNav />

      <PageTransition>
      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="grid-bg relative overflow-hidden pt-16">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgb(251_146_60/0.08),transparent_60%)]" />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <Image
              src="/reboluzyon-logo.png"
              alt=""
              width={720}
              height={720}
              aria-hidden
              className="opacity-[0.05] saturate-50"
            />
          </div>
          <div
            className="relative mx-auto flex max-w-6xl flex-col items-center px-4 py-24 text-center sm:px-6 sm:py-32 lg:py-40"
            data-aos="fade-up"
          >
            <p className="mb-4 rounded-full border border-ember/40 bg-ember/10 px-4 py-1.5 font-mono text-xs tracking-widest text-ember uppercase">
              ReboluZyon · 2036 · A Unity 6 Survival Experience
            </p>
            <h1 className="max-w-4xl text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              The city fell.
              <br />
              <span className="text-ember text-glow">You didn&apos;t.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg">
              REBOLUZYON drops you into a dead Philippine city crawling with the
              undead. Fight through escalating waves, scavenge what the fallen
              left behind, and outgun rival survivors to be the last one standing.
            </p>
            <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href="/api/download?file=exe"
                className="btn rounded-md bg-ember px-8 py-3.5 text-sm font-semibold text-black [--btn-corner:rgb(0_0_0/0.55)] hover:bg-ember-dim"
              >
                Download for Windows
              </a>
              <a
                href="#features"
                className="btn rounded-md border border-border px-8 py-3.5 text-sm font-semibold text-foreground hover:border-ember hover:text-ember"
              >
                Explore the Game
              </a>
            </div>
            <p className="mt-3 font-mono text-xs text-muted">
              Free · Windows · v0.1.3 — instant download, no redirect
            </p>
            <a
              href="#story"
              aria-label="Scroll down"
              className="mt-14 flex flex-col items-center gap-1 text-ember/70 transition-colors hover:text-ember"
            >
              <span className="font-mono text-[10px] tracking-widest uppercase">
                Scroll
              </span>
              <svg
                className="h-6 w-6 animate-bounce"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </a>
          </div>

          {/* Stats bar */}
          <div className="relative border-t border-border/60 bg-surface/60">
            <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-border/60 lg:grid-cols-4">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className="px-4 py-6 text-center sm:py-8"
                  data-aos="fade-up"
                  data-aos-delay={i * 100}
                >
                  <div className="font-mono text-2xl font-bold text-ember sm:text-3xl">
                    {s.value}
                  </div>
                  <div className="mt-1 text-xs text-muted sm:text-sm">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Story */}
        <section id="story" className="border-b border-border/60">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
            <div className="grid items-start gap-10 lg:grid-cols-5 lg:gap-16">
              <div className="lg:col-span-2" data-aos="fade-right">
                <p className="font-mono text-xs tracking-widest text-blood uppercase">
                  {"// Classified Dossier"}
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                  Taong 2036.
                  <br />
                  Bumagsak ang bayan.
                </h2>
                <p className="mt-4 leading-7 text-muted">
                  Corruption funded the experiment. The experiment ended the
                  world. This is how it happened.
                </p>
                <div className="mt-8 flex flex-col gap-6">
                  <div>
                    <div className="overflow-hidden rounded-xl border border-border">
                      <Image
                        src="/story-deadbody.jpg"
                        alt="A dead soldier slumped against a wall in a ruined Philippine street"
                        width={1376}
                        height={768}
                        className="w-full object-cover"
                      />
                    </div>
                    <p className="mt-2 font-mono text-xs text-muted">
                      Recovered photo — downtown sector, day 3 of the collapse
                    </p>
                  </div>
                  <div>
                    <div className="overflow-hidden rounded-xl border border-border">
                      <Image
                        src="/story-deadbody-2.jpg"
                        alt="A dead soldier near a burning jeepney in an abandoned Philippine city"
                        width={1376}
                        height={768}
                        className="w-full object-cover"
                      />
                    </div>
                    <p className="mt-2 font-mono text-xs text-muted">
                      Recovered photo — evacuation route, day 1
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-3">
                <div
                  className="relative rounded-xl border border-border bg-surface p-6 sm:p-8"
                  data-aos="fade-left"
                >
                  <div className="absolute right-4 top-4 rotate-6 rounded border-2 border-blood/70 px-3 py-1 font-mono text-xs font-bold tracking-widest text-blood/70 uppercase">
                    Classified
                  </div>
                  <p className="font-mono text-xs tracking-widest text-ember">
                    CASE FILE: REBOLUZYON
                  </p>
                  <div className="mt-5 space-y-4 text-sm leading-7 text-muted sm:text-base sm:leading-8">
                    <p>
                      Taong 2036. Matagal nang nahaharap ang Pilipinas sa
                      matinding krisis — korapsyon, nakawan sa kaban ng bayan,
                      pekeng proyekto, vote buying, political dynasty, at mga
                      pangakong hindi kailanman natupad. Habang ang mga nasa
                      kapangyarihan ay nagpapayaman, ang ordinaryong mamamayan
                      ay patuloy na naghihirap.
                    </p>
                    <p>
                      Isang araw, nagsimula ang malawakang protesta sa buong
                      bansa. Libo-libong Pilipino ang nagtipon sa mga lansangan
                      upang isigaw ang kanilang galit:
                    </p>
                    <blockquote className="border-l-4 border-blood pl-4 font-mono text-lg font-bold tracking-wide text-foreground sm:text-xl">
                      &ldquo;NO TO PASIKILICA!&rdquo;
                    </blockquote>
                    <p>
                      Ngunit sa likod ng kaguluhan, may isang lihim na
                      eksperimento na pinondohan gamit ang ninakaw na pera ng
                      bayan — isang proyektong diumano&apos;y ginawa upang
                      kontrolin ang isip at kilos ng mga tao. Nagkaroon ng
                      aksidente sa isang lihim na pasilidad. Kumalat ang isang
                      misteryosong virus.
                    </p>
                    <p>
                      Ang unang mga nahawa ay mga opisyal ng gobyerno, pulis,
                      negosyante, at mga taong nasa matataas na posisyon. Pero
                      hindi doon natapos ang lahat. Kumalat ang virus sa mga
                      komunidad — mga mamamayan, sundalo, pulis, at maging ang
                      mga taong lumalaban sa sistema.
                    </p>
                    <p>
                      Sa loob lamang ng ilang araw, bumagsak ang pamahalaan. Ang
                      dating mga pinuno ay naging mga halimaw. Ang dating mga
                      tagasunod ay naging mga alipin ng kaguluhan. Wala nang
                      batas. Wala nang hustisya.
                    </p>
                    <p className="pt-2 font-mono text-lg font-bold tracking-wide text-ember text-glow sm:text-xl">
                      DITO NAGSISIMULA ANG REBOLUZYON.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Game Modes */}
        <section id="modes" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="max-w-2xl" data-aos="fade-up">
            <p className="font-mono text-xs tracking-widest text-ember uppercase">
              {"// Game Modes"}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Two ways to die trying
            </h2>
            <p className="mt-4 text-muted">
              Pick your poison — hold out against the endless horde, or outlast
              every other survivor left in the city.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:gap-6">
            {modes.map((m, i) => (
              <article
                key={m.title}
                data-aos={i === 0 ? "fade-right" : "fade-left"}
              >
                <div className="card-zoom relative overflow-hidden rounded-xl border border-border">
                  <Image
                    src={m.image}
                    alt={`${m.title} key art`}
                    width={1376}
                    height={768}
                    className="zoom-img aspect-[16/9] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="text-xl font-semibold sm:text-2xl">{m.title}</h3>
                    <p className="mt-2 max-w-md text-sm leading-6 text-muted">
                      {m.description}
                    </p>
                    <p className="mt-3 font-mono text-xs text-ember/80">{m.tag}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="max-w-2xl" data-aos="fade-up">
            <p className="font-mono text-xs tracking-widest text-ember uppercase">{"// Features"}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Built to keep you on the edge
            </h2>
            <p className="mt-4 text-muted">
              Every system is designed around one question: what happens when
              everything goes wrong at once?
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {features.map((f, i) => (
              <article
                key={f.title}
                data-aos="fade-up"
                data-aos-delay={i * 100}
              >
                <div className="card card-plain h-full rounded-xl border border-border bg-surface p-6">
                  <div className="card-bar mb-4 h-1 w-10 rounded bg-ember/70" />
                  <h3 className="text-lg font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{f.description}</p>
                  <p className="mt-4 font-mono text-xs text-ember/70">{f.tag}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Survivors */}
        <section id="survivors" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="max-w-2xl" data-aos="fade-up">
            <p className="font-mono text-xs tracking-widest text-ember uppercase">
              {"// Survivors"}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Choose your survivor
            </h2>
            <p className="mt-4 text-muted">
              Three classes. Three ways to fight. Pick the one that keeps you
              breathing longest.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {survivors.map((s, i) => (
              <article
                key={s.name}
                data-aos="fade-up"
                data-aos-delay={i * 100}
              >
                <div className="card card-zoom h-full overflow-hidden rounded-xl border border-border bg-surface">
                  <div className="overflow-hidden">
                    <Image
                      src={s.image}
                      alt={`${s.name} portrait`}
                      width={512}
                      height={512}
                      className="zoom-img aspect-square w-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <p className="font-mono text-xs tracking-widest text-ember uppercase">
                      {s.role}
                    </p>
                    <h3 className="mt-1.5 text-lg font-semibold">{s.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {s.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Mutants */}
        <section id="mutants" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-28">
          <div className="max-w-2xl" data-aos="fade-up">
            <p className="font-mono text-xs tracking-widest text-blood uppercase">
              {"// Mutants"}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Meet the mutant bosses
            </h2>
            <p className="mt-4 text-muted">
              Regular infected are just the warmup. Starting Round 2, four
              towering mutant strains stalk the open streets — each with a
              massive health pool, heavy smash attacks, and a huge cash bounty.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {mutants.map((m, i) => (
              <article
                key={m.name}
                data-aos="fade-up"
                data-aos-delay={i * 80}
              >
                <div className="card card-zoom h-full overflow-hidden rounded-xl border border-blood/30 bg-surface">
                  <div className="relative overflow-hidden">
                    <Image
                      src={m.image}
                      alt={`${m.name} render`}
                      width={512}
                      height={512}
                      className="zoom-img aspect-square w-full object-cover"
                    />
                    <div className="absolute bottom-2.5 left-2.5 flex gap-1.5">
                      <span className="rounded border border-blood/50 bg-black/75 px-2 py-0.5 font-mono text-[11px] font-bold text-blood backdrop-blur-sm">
                        {m.hp}
                      </span>
                      <span className="rounded border border-ember/40 bg-black/75 px-2 py-0.5 font-mono text-[11px] font-bold text-ember backdrop-blur-sm">
                        {m.dmg}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="font-mono text-xs tracking-widest text-blood uppercase">
                      {m.tier}
                    </p>
                    <h3 className="mt-1.5 text-lg font-semibold">{m.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {m.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* The World */}
        <section id="world" className="border-y border-border/60 bg-surface/40">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
            <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
              <div data-aos="fade-right">
                <p className="font-mono text-xs tracking-widest text-ember uppercase">{"// The World"}</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                  A Philippine city, after the fall
                </h2>
                <p className="mt-4 text-muted leading-7">
                  The outbreak started downtown and never stopped spreading.
                  What&apos;s left is a hauntingly familiar sprawl of houses,
                  empty streets, and a coastline nobody swims in anymore.
                </p>
                <div className="mt-8 overflow-hidden rounded-xl border border-border">
                  <Image
                    src="/map-philippine-city.png"
                    alt="Philippine City in-game map"
                    width={800}
                    height={374}
                    className="w-full object-cover"
                  />
                </div>
                <p className="mt-2 font-mono text-xs text-muted">
                  In-game: PhilippineCityScene
                </p>
              </div>
              <div className="flex flex-col gap-4">
                {world.map((w, i) => (
                  <div
                    key={w.name}
                    className="rounded-xl border border-border bg-surface p-5"
                    data-aos="fade-left"
                    data-aos-delay={i * 100}
                  >
                    <h3 className="font-semibold text-ember">{w.name}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-muted">{w.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Tech */}
        <section id="tech" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="max-w-2xl" data-aos="fade-up">
            <p className="font-mono text-xs tracking-widest text-ember uppercase">{"// Under the Hood"}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Powered by modern Unity
            </h2>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            {tech.map((t, i) => (
              <span
                key={t}
                className="rounded-full border border-border bg-surface px-4 py-2 font-mono text-xs text-muted sm:text-sm"
                data-aos="fade-up"
                data-aos-delay={i * 60}
              >
                {t}
              </span>
            ))}
          </div>
        </section>

        {/* Roadmap */}
        <section id="roadmap" className="border-t border-border/60 bg-surface/40">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
            <div className="max-w-2xl" data-aos="fade-up">
              <p className="font-mono text-xs tracking-widest text-ember uppercase">
                {"// Roadmap"}
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                What&apos;s coming to the reboluzyon
              </h2>
              <p className="mt-4 text-muted">
                The fight isn&apos;t over — and neither is development. Here&apos;s
                what&apos;s next.
              </p>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:gap-6">
              {inDevelopment.map((f, i) => (
                <article
                  key={f.title}
                  data-aos="zoom-in"
                  data-aos-delay={i * 150}
                >
                  <div className="card relative h-full rounded-xl border border-ember/40 bg-surface p-6 sm:p-8">
                  <span className="absolute right-4 top-4 rounded-full border border-ember/50 bg-ember/10 px-3 py-1 font-mono text-xs text-ember">
                    {f.badge}
                  </span>
                  <h3 className="pr-28 text-xl font-semibold sm:text-2xl">
                    {f.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted sm:text-base sm:leading-7">
                    {f.description}
                  </p>
                  </div>
                </article>
              ))}
            </div>

            <p className="mt-14 font-mono text-xs tracking-widest text-muted uppercase">
              {"// On the Horizon"}
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {onTheHorizon.map((f, i) => (
                <article
                  key={f.title}
                  data-aos="fade-up"
                  data-aos-delay={i * 80}
                >
                  <div className="card h-full rounded-xl border border-border bg-surface p-5">
                    <h3 className="font-semibold">{f.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {f.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Download */}
        <section id="download" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-2xl text-center" data-aos="fade-up">
            <p className="font-mono text-xs tracking-widest text-ember uppercase">
              {"// Download"}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Get REBOLUZYON for Windows
            </h2>
            <p className="mt-4 text-muted">
              Free to play · Version 0.1.3. Pick your installer — the download
              starts instantly, no itch.io redirect needed.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-2 lg:gap-6">
            <div data-aos="fade-right">
              <a
                href="/api/download?file=exe"
                className="card block rounded-xl border border-ember/40 bg-surface p-6"
              >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-ember px-3 py-1 font-mono text-xs font-bold text-black">
                  RECOMMENDED
                </span>
                <span className="font-mono text-xs text-muted">634 MB</span>
              </div>
              <h3 className="card-title mt-4 text-lg font-semibold">
                ReboluZyonSetup.exe
              </h3>
              <p className="mt-1.5 text-sm leading-6 text-muted">
                One-click installer — sets up the game and shortcuts for you.
              </p>
              <p className="mt-4 font-mono text-xs text-ember">
                ↓ Download installer
              </p>
              </a>
            </div>

            <div data-aos="fade-left">
              <a
                href="/api/download?file=zip"
                className="card block rounded-xl border border-border bg-surface p-6"
              >
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted">
                  PORTABLE
                </span>
                <span className="font-mono text-xs text-muted">746 MB</span>
              </div>
              <h3 className="card-title mt-4 text-lg font-semibold">
                zombiegame-windows.zip
              </h3>
              <p className="mt-1.5 text-sm leading-6 text-muted">
                Portable build — extract anywhere and run, no install required.
              </p>
              <p className="mt-4 font-mono text-xs text-ember">
                ↓ Download zip
              </p>
              </a>
            </div>
          </div>

          <div className="mx-auto mt-12 max-w-4xl" data-aos="fade-up">
            <p className="text-center font-mono text-xs tracking-widest text-ember uppercase">
              {"// System Requirements"}
            </p>
            <div className="mt-5 grid gap-4 md:grid-cols-2 lg:gap-6">
              {systemRequirements.map((platform) => (
                <div
                  key={platform.platform}
                  className="rounded-xl border border-border bg-surface p-6"
                >
                  <h3 className="font-mono text-sm font-bold tracking-widest uppercase">
                    {platform.platform}
                  </h3>
                  {platform.tiers.map((tier, ti) => (
                    <div
                      key={tier.name}
                      className={ti > 0 ? "mt-6 border-t border-border/60 pt-5" : "mt-4"}
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-widest uppercase ${
                            tier.name === "Recommended"
                              ? "bg-ember/15 text-ember border border-ember/40"
                              : "border border-border text-muted"
                          }`}
                        >
                          {tier.name}
                        </span>
                        <span className="font-mono text-[10px] text-muted">
                          {tier.note}
                        </span>
                      </div>
                      <dl className="mt-3">
                        {tier.specs.map((r) => (
                          <div
                            key={r.label}
                            className="flex items-baseline justify-between gap-4 border-b border-border/60 py-2"
                          >
                            <dt className="font-mono text-[10px] tracking-widest text-muted uppercase">
                              {r.label}
                            </dt>
                            <dd className="text-right text-sm font-semibold">
                              {r.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <p className="mt-4 text-center text-xs text-muted">
              Integrated graphics (Intel Iris Xe / Radeon Vega) can run the game
              on Low — the zombie AI is object-pooled and throttled, so the GPU
              is usually the bottleneck. Plug in your laptop for full GPU
              clocks.
            </p>
          </div>

          <p className="mt-8 text-center text-xs text-muted">
            Serving files directly from{" "}
            <a
              href="https://franco0354.itch.io/reboluzyon"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ember underline-offset-4 hover:underline"
            >
              itch.io
            </a>
            {" "}— follow the dev, rate the game, leave feedback.
          </p>
        </section>

        {/* CTA */}
        <section className="grid-bg relative overflow-hidden border-t border-border/60">
          <div
            className="relative mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 sm:py-28"
            data-aos="zoom-in"
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to <span className="text-blood">survive</span>?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">
              The horde doesn&apos;t wait. Grab your gear, check your corners,
              and see how many rounds you can last.
            </p>
            <a
              href="#download"
              className="btn mt-8 inline-block rounded-md bg-ember px-8 py-3.5 text-sm font-semibold text-black [--btn-corner:rgb(0_0_0/0.55)] hover:bg-ember-dim"
            >
              Download REBOLUZYON
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
      </PageTransition>
    </>
  );
}
