import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AosInit } from "@/components/aos-init";
import { EquipmentCard } from "@/components/equipment-card";
import { PageTransition } from "@/components/page-transition";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { SmoothScroll } from "@/components/smooth-scroll";

export const metadata: Metadata = {
  title: "Docs — Field Manual | REBOLUZYON",
  description:
    "The complete REBOLUZYON field manual: controls, weapons, armor, consumables, cash economy, zombie rounds, and battle royale — everything you need to survive.",
};

const toc = [
  { href: "#controls", label: "Controls" },
  { href: "#vitals", label: "Health, Armor & Helmet" },
  { href: "#weapons", label: "Weapons" },
  { href: "#scopes", label: "Scopes" },
  { href: "#backpacks", label: "Backpacks" },
  { href: "#consumables", label: "Consumables" },
  { href: "#economy", label: "Cash & Supply Machine" },
  { href: "#rounds", label: "Zombie Rounds" },
  { href: "#mutants", label: "Mutants" },
  { href: "#battleroyale", label: "Battle Royale" },
];

const controlsMove = [
  { key: "W A S D", action: "Move" },
  { key: "SHIFT", action: "Sprint (cancels crouch & prone)" },
  { key: "C", action: "Toggle crouch" },
  { key: "Z", action: "Toggle prone — can't fire or aim while prone" },
  { key: "SPACE", action: "Jump — also stands you up from crouch / prone" },
];

const controlsCombat = [
  { key: "LMB", action: "Fire — hold for full-auto guns" },
  { key: "RMB", action: "Aim down sights (hold)" },
  { key: "R", action: "Reload — also cancels a drink / heal in progress" },
  { key: "1", action: "Unarmed" },
  { key: "2", action: "Gun — Slot 1" },
  { key: "3", action: "Gun — Slot 2" },
  { key: "T", action: "Cycle scope (2X / 4X / 6X / 8X) on rifles, SMGs & Sniper 2" },
  { key: "G / 6", action: "Equip grenade — hold LMB to aim, release to throw" },
];

const controlsWorld = [
  { key: "F", action: "Loot item, scope, bag, or gun (glowing pickups, ~3m range)" },
  { key: "B", action: "Open / close Backpack & Inventory (drag scopes, use or drop items)" },
  { key: "E", action: "Open / close Supply Machine shop" },
  { key: "ESC", action: "Close shop" },
  { key: "4", action: "Use First Aid (+45 HP, 2.2s)" },
  { key: "5", action: "Drink Energy Drink (+40 Boost, 1.5s)" },
];

const vitals = [
  {
    title: "Health",
    value: "100",
    img: "/equipment/firstaid.png",
    model: "/models/firstaid.glb",
    detail:
      "You start at full HP. Health only comes back through First Aid (+45) or an active Energy Drink boost. Hit zero and the run ends.",
  },
  {
    title: "Armor Vest",
    value: "100",
    img: "/equipment/armorvest.png",
    model: "/models/armorvest.glb",
    detail:
      "Absorbs 70% of body-shot damage before it touches your HP. Buy a vest from the Supply Machine for $250 or loot one from houses.",
  },
  {
    title: "Helmet",
    value: "100",
    detail:
      "Same 70% absorption, but for headshots. Zombies and rival survivors both hit harder up top — a $220 helmet is cheap insurance.",
    img: "/equipment/helmet.png",
    model: "/models/helmet.glb",
  },
  {
    title: "Boost",
    value: "100",
    img: "/equipment/energydrink.png",
    model: "/models/energydrink.glb",
    detail:
      "Filled by Energy Drinks. Burns at 2/sec, regenerates health the whole time it's active, and makes you 15% faster.",
  },
];

const weaponClasses = [
  {
    name: "ASSAULT RIFLE",
    caliber: "5.56 MM",
    mode: "FULL-AUTO",
    damage: "32",
    mag: "30",
    rpm: "600",
    reload: "1.8s",
    range: "110m",
    scope: "2X–8X",
    note: "The all-rounder. Accurate full-auto with long reach — the gun you want for most fights.",
    variants: ["assault1", "assault2", "assault3", "assault4"],
  },
  {
    name: "SMG",
    caliber: ".45 ACP",
    mode: "FULL-AUTO",
    damage: "24",
    mag: "32",
    rpm: "750",
    reload: "1.6s",
    range: "65m",
    scope: "2X–8X",
    note: "Fastest fire rate in the game. Hold LMB and melt anything inside a room.",
    variants: ["smg1", "smg2"],
  },
  {
    name: "SHOTGUN",
    caliber: "12 GA",
    mode: "6 PELLETS",
    damage: "18×6",
    mag: "8",
    rpm: "92",
    reload: "2.0s",
    range: "35m",
    scope: "None",
    note: "108 damage point-blank if every pellet lands. Brutal in doorways, useless at range.",
    variants: ["shotgun1", "shotgun2"],
  },
  {
    name: "SNIPER RIFLE",
    caliber: ".308 WIN",
    mode: "BOLT-ACTION",
    damage: "95",
    mag: "5",
    rpm: "67",
    reload: "2.3s",
    range: "180m",
    scope: "8X built-in / 2X–8X",
    note: "Highest damage per shot. Sniper Rifle 1 ships with a fixed 8X scope; Sniper Rifle 2 takes any scope you find.",
    variants: ["sniper1", "sniper2"],
  },
  {
    name: "PISTOL",
    caliber: "9 MM",
    mode: "SEMI-AUTO",
    damage: "28",
    mag: "15",
    rpm: "300",
    reload: "1.4s",
    range: "70m",
    scope: "None",
    note: "Quick-handling sidearm with the fastest reload. Better than fists — barely.",
    variants: ["pistol1", "pistol2", "pistol3", "pistol4"],
  },
];

const weaponLabel = (id: string) => {
  const m = id.match(/^(assault|smg|shotgun|sniper|pistol)(\d+)$/);
  if (!m) return id;
  const names: Record<string, string> = {
    assault: "Assault Rifle",
    smg: "SMG",
    shotgun: "Shotgun",
    sniper: "Sniper Rifle",
    pistol: "Pistol",
  };
  return `${names[m[1]]} ${m[2]}`;
};

const ammoTypes = [
  { name: "5.56 Rifle Ammo", guns: "Assault Rifles", pickup: "+32" },
  { name: ".45 SMG Ammo", guns: "SMGs", pickup: "+32" },
  { name: "12 GA Shells", guns: "Shotguns", pickup: "+10" },
  { name: ".308 Sniper Ammo", guns: "Sniper Rifles", pickup: "+16" },
  { name: "9MM Pistol Ammo", guns: "Pistols", pickup: "+32" },
];

const scopes = [
  {
    name: "2X RED DOT / HOLO",
    zoom: "2X",
    fov: "34°",
    sens: "0.60×",
    weight: "5",
    reticle: "Red Dot + Holo",
    img: "/equipment/scope_2x.png",
    model: "/models/scope_2x.glb",
    note: "Boxy holographic housing with a glowing red center dot and fine cross-ticks. Built for fast target acquisition in close-to-mid fights.",
  },
  {
    name: "4X PRISM SCOPE",
    zoom: "4X",
    fov: "20°",
    sens: "0.40×",
    weight: "5",
    reticle: "Mil-Dot + Red Dot",
    img: "/equipment/scope_4x.png",
    model: "/models/scope_4x.glb",
    note: "Mid-range circular tactical optic with rangefinder mil-dot ticks and an illuminated red center dot. Ideal on Assault Rifles.",
  },
  {
    name: "6X TACTICAL SCOPE",
    zoom: "6X",
    fov: "14°",
    sens: "0.30×",
    weight: "5",
    reticle: "Mil-Dot + Red Dot",
    img: "/equipment/scope_6x.png",
    model: "/models/scope_6x.glb",
    note: "High-magnification street optic. Tight zoom for landing headshots on Mutants and rival survivors down long avenues.",
  },
  {
    name: "8X SNIPER SCOPE",
    zoom: "8X",
    fov: "10°",
    sens: "0.22×",
    weight: "5",
    reticle: "Mil-Dot + Red Dot",
    img: "/equipment/scope_8x.png",
    model: "/models/scope_8x.glb",
    note: "Maximum zoom in the game. Comes built-in on Sniper Rifle 1, or loot and mount it on Assault Rifles, SMGs, and Sniper Rifle 2.",
  },
];

const backpacks = [
  {
    level: "LEVEL 1",
    name: "CANVAS BACKPACK",
    capacity: "100",
    multiplier: "2.5× pockets",
    img: "/equipment/bag_l1.png",
    model: "/models/bag_l1.glb",
    note: "Compact camo daypack. Doubles your starting pocket space right away so you can haul extra mags and meds.",
  },
  {
    level: "LEVEL 2",
    name: "TACTICAL PACK",
    capacity: "180",
    multiplier: "4.5× pockets",
    img: "/equipment/bag_l2.png",
    model: "/models/bag_l2.glb",
    note: "Reinforced nylon pack with dual front MOLLE pouches. Plenty of room for spare scopes, drinks, and multiple ammo calibers.",
  },
  {
    level: "LEVEL 3",
    name: "MILITARY RUCKSACK",
    capacity: "300",
    multiplier: "7.5× pockets",
    img: "/equipment/bag_l3.png",
    model: "/models/bag_l3.glb",
    note: "Top-tier heavy rucksack with side pouches and bedroll. Lets you hoard grenades, sniper rounds, and healing for late rounds.",
  },
];

const itemWeights = [
  { item: "Small Ammo (5.56 / 9MM / .45 ACP)", weight: "0.5 / round" },
  { item: "Heavy Ammo (12 GA / .308 WIN)", weight: "1.0 / round" },
  { item: "Energy Drink", weight: "4" },
  { item: "Stored Scope (2X / 4X / 6X / 8X)", weight: "5" },
  { item: "First Aid / Bandage", weight: "6" },
  { item: "M67 Frag Grenade", weight: "8" },
];

const consumables = [
  {
    name: "First Aid Box",
    key: "[4]",
    max: "5",
    effect: "+45 HP instantly after a 2.2s channel",
    price: "$180",
    img: "/equipment/firstaid.png",
    model: "/models/firstaid.glb",
    color: "text-emerald-400",
    detail:
      "Your panic button. Loot it from houses or buy it. Using it while a drink is channeling cancels the drink.",
  },
  {
    name: "Energy Drink",
    key: "[5]",
    max: "5",
    effect: "+40 Boost — health regen + 15% speed",
    price: "$100",
    img: "/equipment/energydrink.png",
    model: "/models/energydrink.glb",
    color: "text-ember",
    detail:
      "Every house guarantees one drink in its loot table. Boost caps at 100 and drains at 2/sec — regen is 3.5 HP/s, or 5.5 HP/s while Boost stays above 60.",
  },
  {
    name: "M67 Frag Grenade",
    key: "[G]",
    max: "5",
    effect: "Explosive — hold LMB to see the arc, release to throw",
    price: "$150",
    img: "/equipment/grenade.png",
    model: "/models/grenade.glb",
    color: "text-blood",
    detail:
      "Press RMB while holding to safely cancel the throw without wasting the grenade. 0.85s cooldown between throws.",
  },
];

const shopPrices = [
  { item: "First Aid Box", price: "$180" },
  { item: "Energy Drink", price: "$100" },
  { item: "Frag Grenade", price: "$150" },
  { item: "Armor Vest", price: "$250" },
  { item: "Helmet", price: "$220" },
];

const income = [
  { source: "Zombie kill", amount: "$120", note: "+$15 every round" },
  { source: "Zombie headshot", amount: "+$40", note: "bonus on top of kill" },
  { source: "Mutant kill", amount: "$480", note: "+$30 every round" },
  { source: "Mutant headshot", amount: "+$120", note: "bonus on top of kill" },
  { source: "Round survived", amount: "$100+", note: "$100 + $50 × round number" },
  { source: "Rival AI eliminated", amount: "$400", note: "+$100 if headshot" },
];

const roundScaling = [
  { stat: "Zombies per round", value: "6 +4/round", cap: "cap 64" },
  { stat: "Max active at once", value: "8 +3/round", cap: "cap 32" },
  { stat: "Zombie health", value: "100 +30/round", cap: "×1.10 late" },
  { stat: "Zombie speed", value: "1.65 +0.28/round", cap: "cap 4.6" },
  { stat: "Zombie damage", value: "14 +2.5/round", cap: "cap 48" },
  { stat: "Spawn interval", value: "2.8s −0.22/round", cap: "min 0.65s" },
];

const mutants = [
  { stat: "First appear", value: "Round 2" },
  { stat: "Spawn chance", value: "16% +5%/round (cap 42%)" },
  { stat: "Health", value: "×4.2 a normal zombie" },
  { stat: "Damage", value: "×2.1 a normal zombie" },
  { stat: "Kill reward", value: "$480 +$30/round (+$120 headshot)" },
];

const mutantRoster = [
  {
    name: "MUTANT BRUTE",
    tier: "Heavy Boss",
    hp: "480",
    dmg: "32",
    reach: "2.5m",
    bounty: "$480",
    img: "/enemies/mutant-brute.png",
    note: "Bloated frontline tank. Heavy overhead smashes with a 25% headshot chance.",
  },
  {
    name: "MUTANT TANK",
    tier: "Toxic Boss",
    hp: "500",
    dmg: "34",
    reach: "2.5m",
    bounty: "$500",
    img: "/enemies/mutant-tank.png",
    note: "Bile-soaked brute with a thicker health pool — soak it with headshots or frag grenades.",
  },
  {
    name: "MUTANT CRUSHER",
    tier: "Crimson Boss",
    hp: "520",
    dmg: "35",
    reach: "2.6m",
    bounty: "$520",
    img: "/enemies/mutant-crusher.png",
    note: "Glowing crimson veins and extended swing reach. Keep moving so it can't corner you.",
  },
  {
    name: "APEX MUTANT",
    tier: "Apex Boss",
    hp: "560",
    dmg: "38",
    reach: "2.6m",
    bounty: "$550",
    img: "/enemies/mutant-apex.png",
    note: "Tallest and deadliest strain. Highest base HP, hardest hit, and biggest cash payout.",
  },
];

const brRules = [
  {
    title: "3 rival AI survivors",
    detail:
      "ALPHA, BRAVO and CHARLIE drop into houses spread 120–300m across the map. Everyone starts peaceful — looting before the PvP starts.",
  },
  {
    title: "They're playing the same game",
    detail:
      "Rivals loot, fight zombies, heal with their own medkits (they carry 2), and hunt each other — and you. Each has 120 HP and up to 60 armor.",
  },
  {
    title: "Gunfire gives you away",
    detail:
      "Rivals are invisible on the minimap until they shoot. Every shot pings their position for 3 seconds — same rule applies to them hunting you.",
  },
  {
    title: "The horde splits its attention",
    detail:
      "Zombie waves distribute across ALL living survivors, not just you. A rival under siege is a rival distracted — use it.",
  },
];

export default function DocsPage() {
  return (
    <>
      <AosInit />
      <SmoothScroll />
      <SiteNav />

      <PageTransition>
      <main className="flex-1">
        {/* Header */}
        <section className="grid-bg relative overflow-hidden border-b border-border/60 pt-16">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgb(251_146_60/0.08),transparent_60%)]" />
          <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
            <p
              className="font-mono text-xs tracking-widest text-ember uppercase"
              data-aos="fade-up"
            >
              {"// Docs · Field Manual"}
            </p>
            <h1
              className="mt-3 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl"
              data-aos="fade-up"
              data-aos-delay={80}
            >
              Everything you need to
              <br />
              <span className="text-ember text-glow">stay alive.</span>
            </h1>
            <p
              className="mt-5 max-w-2xl leading-7 text-muted"
              data-aos="fade-up"
              data-aos-delay={160}
            >
              The complete survivor&apos;s manual — controls, guns, gear,
              consumables, cash, and how the horde scales. Read it once, then
              go die slightly less often.
            </p>

            {/* TOC */}
            <nav
              className="mt-10 flex flex-wrap gap-2"
              data-aos="fade-up"
              data-aos-delay={240}
              aria-label="Manual sections"
            >
              {toc.map((t) => (
                <a
                  key={t.href}
                  href={t.href}
                  className="rounded-full border border-border bg-surface px-4 py-2 font-mono text-xs text-muted transition-colors hover:border-ember hover:text-ember"
                >
                  {t.label}
                </a>
              ))}
            </nav>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Controls */}
          <section id="controls" className="border-b border-border/60 py-16 sm:py-20">
            <div className="max-w-2xl" data-aos="fade-up">
              <p className="font-mono text-xs tracking-widest text-ember uppercase">
                {"// Section 01"}
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                Controls
              </h2>
              <p className="mt-3 text-muted">
                Third-person combat with three stances. Sprinting stands you
                up; going prone makes you quiet but takes away your trigger.
              </p>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3 lg:gap-6">
              {[
                { title: "Movement", rows: controlsMove },
                { title: "Combat", rows: controlsCombat },
                { title: "World & Items", rows: controlsWorld },
              ].map((g, gi) => (
                <div
                  key={g.title}
                  data-aos="fade-up"
                  data-aos-delay={gi * 100}
                >
                  <div className="card card-plain h-full rounded-xl border border-border bg-surface p-5">
                    <h3 className="font-mono text-xs font-bold tracking-widest text-ember uppercase">
                      {g.title}
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {g.rows.map((r) => (
                        <li key={r.key} className="flex items-start gap-3">
                          <kbd className="shrink-0 rounded border border-border bg-surface-2 px-2 py-0.5 font-mono text-xs text-ember">
                            {r.key}
                          </kbd>
                          <span className="text-sm leading-5 text-muted">
                            {r.action}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            <div
              className="mt-6 rounded-xl border border-border bg-surface p-5"
              data-aos="fade-up"
            >
              <p className="text-sm leading-6 text-muted">
                <span className="font-mono text-xs font-bold tracking-widest text-ember uppercase">
                  Fall damage ·{" "}
                </span>
                Drops over ~3.2m cause a hard landing — 12 to 45 damage scaling
                with distance, plus a brief moment where you can&apos;t move.
                Don&apos;t jump off roofs mid-fight.
              </p>
            </div>
          </section>

          {/* Vitals */}
          <section id="vitals" className="border-b border-border/60 py-16 sm:py-20">
            <div className="max-w-2xl" data-aos="fade-up">
              <p className="font-mono text-xs tracking-widest text-ember uppercase">
                {"// Section 02"}
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                Health, armor &amp; helmet
              </h2>
              <p className="mt-3 text-muted">
                Four bars keep you breathing. Health is the only one that ends
                the run — the other three keep it from hitting zero.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {vitals.map((v, i) => (
                <div key={v.title} data-aos="fade-up" data-aos-delay={i * 80}>
                  <EquipmentCard model={v.model} name={v.title}>
                  <div className="card card-plain h-full rounded-xl border border-border bg-surface p-6">
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-mono text-2xl font-bold text-ember">
                        {v.value}
                      </p>
                      {v.img && (
                        <Image
                          src={v.img}
                          alt={v.title}
                          width={256}
                          height={256}
                          className="h-14 w-14 object-contain"
                        />
                      )}
                    </div>
                    <h3 className="mt-1 font-semibold">{v.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {v.detail}
                    </p>
                  </div>
                  </EquipmentCard>
                </div>
              ))}
            </div>

            <div
              className="mt-6 rounded-xl border border-ember/40 bg-ember/5 p-5"
              data-aos="fade-up"
            >
              <p className="text-sm leading-6 text-muted">
                <span className="font-mono text-xs font-bold tracking-widest text-ember uppercase">
                  How armor works ·{" "}
                </span>
                Armor and helmet each soak up 70% of incoming damage — the vest
                covers body shots, the helmet covers headshots. They deplete as
                they absorb, so top them off between rounds.
              </p>
            </div>
          </section>

          {/* Weapons */}
          <section id="weapons" className="border-b border-border/60 py-16 sm:py-20">
            <div className="max-w-2xl" data-aos="fade-up">
              <p className="font-mono text-xs tracking-widest text-ember uppercase">
                {"// Section 03"}
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                Weapons
              </h2>
              <p className="mt-3 text-muted">
                14 guns across five classes, all looted from houses around the
                city. You carry a maximum of two — Slot [2] and Slot [3] — and
                headshots always hit harder. Guns in the same class share the
                same stats; pick the one you like the look of.
              </p>
            </div>

            <div className="mt-10 space-y-4 lg:space-y-6">
              {weaponClasses.map((w, i) => (
                <div key={w.name} data-aos="fade-up" data-aos-delay={i * 60}>
                  <div className="card card-plain overflow-hidden rounded-xl border border-border bg-surface">
                    <div className="grid gap-0 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                      <div className="border-b border-border/60 p-5 lg:border-r lg:border-b-0">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="font-semibold">{w.name}</h3>
                            <p className="mt-0.5 font-mono text-xs text-muted">
                              {w.caliber} · {w.mode} · {w.mag} MAG
                            </p>
                          </div>
                          <div className="shrink-0 text-right">
                            <p className="font-mono text-sm font-bold text-ember">
                              {w.damage}
                            </p>
                            <p className="font-mono text-xs text-muted">DMG</p>
                          </div>
                        </div>
                        <p className="mt-3 text-sm leading-6 text-muted">
                          {w.note}
                        </p>
                        <dl className="mt-4 grid grid-cols-4 gap-px overflow-hidden rounded-lg border border-border bg-border/60 font-mono text-xs">
                          {[
                            { k: "RPM", v: w.rpm },
                            { k: "RELOAD", v: w.reload },
                            { k: "RANGE", v: w.range },
                            { k: "SCOPE", v: w.scope },
                          ].map((s) => (
                            <div key={s.k} className="bg-surface-2/60 px-2 py-2">
                              <dt className="text-[10px] tracking-widest text-muted">
                                {s.k}
                              </dt>
                              <dd className="mt-0.5 font-bold text-foreground">
                                {s.v}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                      <div className="grid-bg grid grid-cols-2 gap-3 bg-surface-2/40 p-4 sm:grid-cols-4">
                        {w.variants.map((v) => (
                          <div
                            key={v}
                            className="group flex flex-col items-center justify-center rounded-lg border border-border/60 bg-surface/70 p-3"
                          >
                            <Image
                              src={`/weapons/${v}.png`}
                              alt={weaponLabel(v)}
                              width={256}
                              height={128}
                              className="h-16 w-auto object-contain drop-shadow-[0_8px_16px_rgb(0_0_0/0.45)] transition-transform duration-300 group-hover:scale-110"
                            />
                            <p className="mt-2 text-center font-mono text-[11px] text-muted">
                              {weaponLabel(v)}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div
                className="rounded-xl border border-ember/40 bg-ember/5 p-5"
                data-aos="fade-right"
              >
                <p className="font-mono text-xs font-bold tracking-widest text-ember uppercase">
                  Ammo by caliber
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                  {ammoTypes.map((a) => (
                    <li key={a.name} className="flex justify-between gap-4">
                      <span>
                        {a.name}{" "}
                        <span className="text-xs">· {a.guns}</span>
                      </span>
                      <span className="font-mono text-xs text-foreground">
                        {a.pickup}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className="rounded-xl border border-border bg-surface p-5"
                data-aos="fade-left"
              >
                <p className="font-mono text-xs font-bold tracking-widest text-ember uppercase">
                  Picking up guns
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                  <li>· Press [F] near a glowing gun to grab it.</li>
                  <li>· Both slots full? The new gun replaces the one in your hands — the old one drops to the floor.</li>
                  <li>· Each class uses its own ammo, so a full rifle stash won&apos;t feed your shotgun.</li>
                  <li>· Found a scope? Press [T] to cycle 2X / 4X / 6X / 8X on rifles, SMGs and Sniper Rifle 2.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Scopes */}
          <section id="scopes" className="border-b border-border/60 py-16 sm:py-20">
            <div className="max-w-2xl" data-aos="fade-up">
              <p className="font-mono text-xs tracking-widest text-ember uppercase">
                {"// Section 04"}
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                Scopes &amp; optics
              </h2>
              <p className="mt-3 text-muted">
                Four attachable 3D optics — from the 2X Red Dot / Holo to the 8X
                Sniper Scope. Compatible with Assault Rifles, SMGs, and Sniper
                Rifle 2 (Sniper Rifle 1 has a built-in 8X). Click any optic to
                inspect it in 3D.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {scopes.map((s, i) => (
                <div key={s.name} data-aos="fade-up" data-aos-delay={i * 70}>
                  <EquipmentCard model={s.model} name={s.name}>
                    <div className="card card-plain group h-full overflow-hidden rounded-xl border border-border bg-surface">
                      <div className="grid-bg relative flex h-40 items-center justify-center border-b border-border/60 bg-surface-2/60 p-4">
                        <span className="absolute left-3 top-3 rounded border border-ember/40 bg-black/60 px-2 py-0.5 font-mono text-[11px] font-bold text-ember">
                          {s.zoom}
                        </span>
                        <Image
                          src={s.img}
                          alt={s.name}
                          width={512}
                          height={512}
                          className="max-h-full w-auto object-contain drop-shadow-[0_10px_20px_rgb(0_0_0/0.45)] transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-5">
                        <h3 className="font-semibold">{s.name}</h3>
                        <p className="mt-0.5 font-mono text-xs text-ember">
                          {s.reticle}
                        </p>
                        <p className="mt-2.5 text-sm leading-6 text-muted">
                          {s.note}
                        </p>
                        <dl className="mt-4 grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-border bg-border/60 font-mono text-xs">
                          {[
                            { k: "FOV", v: s.fov },
                            { k: "SENS", v: s.sens },
                            { k: "WEIGHT", v: s.weight },
                          ].map((st) => (
                            <div
                              key={st.k}
                              className="bg-surface-2/60 px-2 py-1.5"
                            >
                              <dt className="text-[10px] tracking-widest text-muted">
                                {st.k}
                              </dt>
                              <dd className="mt-0.5 font-bold text-foreground">
                                {st.v}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    </div>
                  </EquipmentCard>
                </div>
              ))}
            </div>

            <div
              className="mt-6 rounded-xl border border-ember/40 bg-ember/5 p-5"
              data-aos="fade-up"
            >
              <p className="text-sm leading-6 text-muted">
                <span className="font-mono text-xs font-bold tracking-widest text-ember uppercase">
                  How scopes equip ·{" "}
                </span>
                Press [F] on a scope pickup to mount it directly onto your held
                gun if its rail is empty — otherwise it goes into your backpack
                (weight 5). Open your bag with [B] to drag scopes between your
                bag and either weapon slot, or press [T] to cycle scopes.
              </p>
            </div>
          </section>

          {/* Backpacks */}
          <section id="backpacks" className="border-b border-border/60 py-16 sm:py-20">
            <div className="max-w-2xl" data-aos="fade-up">
              <p className="font-mono text-xs tracking-widest text-ember uppercase">
                {"// Section 05"}
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                Backpacks &amp; bag levels
              </h2>
              <p className="mt-3 text-muted">
                You drop in with no bag — just <span className="font-mono text-ember">40</span> pocket
                capacity. Loot a Level 1, 2, or 3 backpack to multiply what you
                can carry. Individual items have no stack cap; only total bag
                weight matters.
              </p>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3 lg:gap-6">
              {backpacks.map((b, i) => (
                <div key={b.name} data-aos="fade-up" data-aos-delay={i * 80}>
                  <EquipmentCard model={b.model} name={`${b.level} — ${b.name}`}>
                    <div className="card card-plain group h-full overflow-hidden rounded-xl border border-border bg-surface">
                      <div className="grid-bg relative flex h-48 items-center justify-center border-b border-border/60 bg-surface-2/60 p-4">
                        <span className="absolute left-3 top-3 rounded border border-ember/40 bg-black/60 px-2 py-0.5 font-mono text-[11px] font-bold text-ember">
                          {b.level}
                        </span>
                        <Image
                          src={b.img}
                          alt={`${b.level} ${b.name}`}
                          width={512}
                          height={512}
                          className="max-h-full w-auto object-contain drop-shadow-[0_12px_22px_rgb(0_0_0/0.5)] transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-5">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="font-semibold">{b.name}</h3>
                            <p className="mt-0.5 font-mono text-xs text-muted">
                              {b.multiplier}
                            </p>
                          </div>
                          <div className="shrink-0 text-right">
                            <p className="font-mono text-lg font-bold text-ember">
                              {b.capacity}
                            </p>
                            <p className="font-mono text-[10px] tracking-widest text-muted">
                              CAPACITY
                            </p>
                          </div>
                        </div>
                        <p className="mt-3 text-sm leading-6 text-muted">
                          {b.note}
                        </p>
                      </div>
                    </div>
                  </EquipmentCard>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div
                className="rounded-xl border border-border bg-surface p-5"
                data-aos="fade-right"
              >
                <p className="font-mono text-xs font-bold tracking-widest text-ember uppercase">
                  Item weights
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                  {itemWeights.map((w) => (
                    <li key={w.item} className="flex justify-between gap-4">
                      <span>{w.item}</span>
                      <span className="shrink-0 font-mono text-xs text-foreground">
                        {w.weight}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className="rounded-xl border border-ember/40 bg-ember/5 p-5"
                data-aos="fade-left"
              >
                <p className="font-mono text-xs font-bold tracking-widest text-ember uppercase">
                  Inventory &amp; upgrades
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                  <li>· Starting pockets hold <span className="font-mono text-foreground">40</span> weight — upgrade to <span className="font-mono text-foreground">100 / 180 / 300</span> with L1 / L2 / L3 bags.</li>
                  <li>· Press [B] to open the full inventory screen with Character &amp; Weapon tabs.</li>
                  <li>· Drag items outside the inventory window to drop them and free space.</li>
                  <li>· Equipped backpacks render on your soldier&apos;s back in third-person and auto-hide in first-person.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Consumables */}
          <section id="consumables" className="border-b border-border/60 py-16 sm:py-20">
            <div className="max-w-2xl" data-aos="fade-up">
              <p className="font-mono text-xs tracking-widest text-ember uppercase">
                {"// Section 06"}
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                Consumables
              </h2>
              <p className="mt-3 text-muted">
                Three carryables, five slots each. Loot them from houses with
                [F] or buy them at the Supply Machine — then trigger them with
                a hotkey.
              </p>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3 lg:gap-6">
              {consumables.map((c, i) => (
                <div key={c.name} data-aos="fade-up" data-aos-delay={i * 100}>
                  <EquipmentCard model={c.model} name={c.name}>
                  <div className="card card-plain h-full rounded-xl border border-border bg-surface p-6">
                    <div className="flex items-center justify-between">
                      <kbd className={`rounded border border-border bg-surface-2 px-2 py-0.5 font-mono text-xs ${c.color}`}>
                        {c.key}
                      </kbd>
                      <span className="font-mono text-xs text-muted">
                        max {c.max} · {c.price}
                      </span>
                    </div>
                    <div className="grid-bg mt-4 flex h-24 items-center justify-center rounded-lg border border-border/60 bg-surface-2/60">
                      <Image
                        src={c.img}
                        alt={c.name}
                        width={256}
                        height={256}
                        className="h-20 w-20 object-contain drop-shadow-[0_8px_16px_rgb(0_0_0/0.4)]"
                      />
                    </div>
                    <h3 className="mt-3 font-semibold">{c.name}</h3>
                    <p className="mt-1 font-mono text-xs text-ember">
                      {c.effect}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {c.detail}
                    </p>
                  </div>
                  </EquipmentCard>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div
                className="rounded-xl border border-ember/40 bg-ember/5 p-5"
                data-aos="fade-right"
              >
                <p className="font-mono text-xs font-bold tracking-widest text-ember uppercase">
                  Energy Drink deep-dive
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                  <li>· Every house has a guaranteed Energy Drink in its loot — plus ~14% chance per extra slot.</li>
                  <li>· Press [5] to chug: 1.5s channel, then +40 Boost.</li>
                  <li>· Boost drains 2/sec — a full bar lasts ~50 seconds.</li>
                  <li>· Above 60 Boost, health regen jumps from 3.5 to 5.5 HP/s.</li>
                  <li>· If Boost is already at 100, the game blocks the drink — no waste.</li>
                </ul>
              </div>
              <div
                className="rounded-xl border border-blood/40 bg-blood/5 p-5"
                data-aos="fade-left"
              >
                <p className="font-mono text-xs font-bold tracking-widest text-blood uppercase">
                  Interruption rules
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                  <li>· Firing, reloading, or pulling a grenade pin cancels a heal/drink — the item is NOT consumed.</li>
                  <li>· You can&apos;t use an item while another is channeling, or while dead.</li>
                  <li>· Bag full? Picking up or buying more does nothing — you&apos;ll see &quot;BAG FULL (5/5)&quot;.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Economy */}
          <section id="economy" className="border-b border-border/60 py-16 sm:py-20">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
              <div data-aos="fade-right">
                <p className="font-mono text-xs tracking-widest text-ember uppercase">
                  {"// Section 07"}
                </p>
                <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                  Cash &amp; the Supply Machine
                </h2>
                <p className="mt-3 leading-7 text-muted">
                  You spawn with <span className="font-mono text-ember">$2,500</span>.
                  Everything after that is earned in blood — kills, headshots,
                  and surviving rounds all pay out.
                </p>

                <div className="mt-6 overflow-hidden rounded-xl border border-border">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-border bg-surface">
                        <th className="px-4 py-3 font-mono text-xs tracking-widest text-ember uppercase">
                          Income
                        </th>
                        <th className="px-4 py-3 font-mono text-xs tracking-widest text-ember uppercase">
                          Pays
                        </th>
                        <th className="px-4 py-3 font-mono text-xs tracking-widest text-ember uppercase">
                          Scaling
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {income.map((r) => (
                        <tr
                          key={r.source}
                          className="border-b border-border/60 last:border-0"
                        >
                          <td className="px-4 py-3">{r.source}</td>
                          <td className="px-4 py-3 font-mono text-ember">
                            {r.amount}
                          </td>
                          <td className="px-4 py-3 text-muted">{r.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div data-aos="fade-left">
                <h3 className="font-mono text-xs font-bold tracking-widest text-ember uppercase">
                  Supply Machine price list
                </h3>
                <p className="mt-2 text-sm text-muted">
                  Press [E] near a machine to open the shop. Everything on the
                  menu:
                </p>
                <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border/60">
                  {shopPrices.map((p) => (
                    <div
                      key={p.item}
                      className="flex items-center justify-between bg-surface px-4 py-2.5"
                    >
                      <span className="text-sm">{p.item}</span>
                      <span className="font-mono text-sm text-ember">
                        {p.price}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-sm leading-6 text-muted">
                  The shop blocks movement while open — close it with [E] or
                  [ESC] before a zombie reminds you why.
                </p>
              </div>
            </div>
          </section>

          {/* Rounds */}
          <section id="rounds" className="border-b border-border/60 py-16 sm:py-20">
            <div className="max-w-2xl" data-aos="fade-up">
              <p className="font-mono text-xs tracking-widest text-ember uppercase">
                {"// Section 08"}
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                Zombie rounds
              </h2>
              <p className="mt-3 text-muted">
                Clear every zombie in a round to advance. Each round adds
                bodies, health, speed and damage — with a 30-second breather
                in between.
              </p>
            </div>

            <div className="mt-10 overflow-x-auto rounded-xl border border-border" data-aos="fade-up">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-surface">
                    <th className="px-4 py-3 font-mono text-xs tracking-widest text-ember uppercase">
                      Stat
                    </th>
                    <th className="px-4 py-3 font-mono text-xs tracking-widest text-ember uppercase">
                      Scaling
                    </th>
                    <th className="px-4 py-3 font-mono text-xs tracking-widest text-ember uppercase">
                      Cap
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {roundScaling.map((r) => (
                    <tr
                      key={r.stat}
                      className="border-b border-border/60 last:border-0"
                    >
                      <td className="px-4 py-3">{r.stat}</td>
                      <td className="px-4 py-3 font-mono text-muted">
                        {r.value}
                      </td>
                      <td className="px-4 py-3 font-mono text-ember">
                        {r.cap}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div
                className="rounded-xl border border-border bg-surface p-5"
                data-aos="fade-right"
              >
                <p className="font-mono text-xs font-bold tracking-widest text-blood uppercase">
                  Mutants
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                  {mutants.map((m) => (
                    <li key={m.stat} className="flex justify-between gap-4">
                      <span>{m.stat}</span>
                      <span className="text-right font-mono text-xs text-foreground">
                        {m.value}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className="rounded-xl border border-border bg-surface p-5"
                data-aos="fade-left"
              >
                <p className="font-mono text-xs font-bold tracking-widest text-ember uppercase">
                  Between rounds
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                  <li>· 30-second break after every cleared round — spend it at the machine.</li>
                  <li>· Surviving pays a bonus: $100 + $50 × the round number, to every living survivor.</li>
                  <li>· If no zombie chases anyone for 60s, distant stragglers despawn and a fresh wave launches.</li>
                  <li>· Every round ≥ 2 guarantees at least one Mutant in the final spawns.</li>
                </ul>
              </div>
            </div>

            {/* Mutant Roster */}
            <div id="mutants" className="mt-12 scroll-mt-24">
              <div className="max-w-2xl" data-aos="fade-up">
                <p className="font-mono text-xs tracking-widest text-blood uppercase">
                  {"// Mutant Bosses"}
                </p>
                <h3 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">
                  Four mutant strains
                </h3>
                <p className="mt-2 text-sm text-muted">
                  Mutants spawn in open streets (never through narrow windows),
                  carry an overhead boss health bar, and pay +$120 extra on a
                  headshot kill. Frag grenades deal ×2.2 blast damage against
                  them.
                </p>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {mutantRoster.map((m, i) => (
                  <div
                    key={m.name}
                    data-aos="fade-up"
                    data-aos-delay={i * 70}
                  >
                    <div className="card card-zoom h-full overflow-hidden rounded-xl border border-blood/35 bg-surface">
                      <div className="overflow-hidden border-b border-border/60">
                        <Image
                          src={m.img}
                          alt={m.name}
                          width={512}
                          height={512}
                          className="zoom-img aspect-square w-full object-cover"
                        />
                      </div>
                      <div className="p-4">
                        <p className="font-mono text-[11px] font-bold tracking-widest text-blood uppercase">
                          {m.tier}
                        </p>
                        <h4 className="mt-1 font-semibold">{m.name}</h4>
                        <p className="mt-2 text-xs leading-5 text-muted">
                          {m.note}
                        </p>
                        <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border/60 font-mono text-xs">
                          {[
                            { k: "BASE HP", v: m.hp },
                            { k: "BASE DMG", v: m.dmg },
                            { k: "REACH", v: m.reach },
                            { k: "BOUNTY", v: m.bounty },
                          ].map((s) => (
                            <div
                              key={s.k}
                              className="bg-surface-2/60 px-2.5 py-1.5"
                            >
                              <dt className="text-[10px] tracking-widest text-muted">
                                {s.k}
                              </dt>
                              <dd className="mt-0.5 font-bold text-foreground">
                                {s.v}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Battle Royale */}
          <section id="battleroyale" className="py-16 sm:py-20">
            <div className="max-w-2xl" data-aos="fade-up">
              <p className="font-mono text-xs tracking-widest text-ember uppercase">
                {"// Section 09"}
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                Battle Royale rules
              </h2>
              <p className="mt-3 text-muted">
                Same city, same zombies — but three AI survivors want the same
                win. Last one standing takes it.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:gap-6">
              {brRules.map((r, i) => (
                <div key={r.title} data-aos="fade-up" data-aos-delay={i * 80}>
                  <div className="card card-plain h-full rounded-xl border border-border bg-surface p-6">
                    <div className="card-bar mb-4 h-1 w-10 rounded bg-ember/70" />
                    <h3 className="font-semibold">{r.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {r.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div
              className="mt-6 rounded-xl border border-ember/40 bg-ember/5 p-5"
              data-aos="fade-up"
            >
              <p className="text-sm leading-6 text-muted">
                <span className="font-mono text-xs font-bold tracking-widest text-ember uppercase">
                  Bounty ·{" "}
                </span>
                Eliminating a rival pays $400 — $500 on a headshot. That&apos;s
                four zombies&apos; worth of income in one bullet.
              </p>
            </div>
          </section>

          {/* CTA */}
          <section className="grid-bg relative mb-16 overflow-hidden rounded-2xl border border-border/60 sm:mb-20">
            <div
              className="relative px-6 py-14 text-center sm:px-10 sm:py-16"
              data-aos="zoom-in"
            >
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Manual&apos;s over.{" "}
                <span className="text-ember">The horde isn&apos;t.</span>
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-muted">
                You know the controls, the prices, and what kills you. Time to
                put it to work.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href="/api/download?file=exe"
                  className="btn rounded-md bg-ember px-8 py-3.5 text-sm font-semibold text-black [--btn-corner:rgb(0_0_0/0.55)] hover:bg-ember-dim"
                >
                  Download REBOLUZYON
                </a>
                <Link
                  href="/"
                  transitionTypes={["nav-back"]}
                  className="btn rounded-md border border-border px-8 py-3.5 text-sm font-semibold text-foreground hover:border-ember hover:text-ember"
                >
                  ← Back to home
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
      </PageTransition>
    </>
  );
}
