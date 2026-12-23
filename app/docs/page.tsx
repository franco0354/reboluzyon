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
    "The complete REBOLUZYON v0.1.23 field manual: controls, TPP/FPP combat, weapons & 3D skins, armor tiers, throwables, Day/Night & Blood Moon, mutants, Safe Zone, Online Multiplayer, and Battle Pass.",
};

const toc = [
  { href: "#controls", label: "Controls" },
  { href: "#vitals", label: "Health, Armor & Helmet" },
  { href: "#weapons", label: "Weapons & Skins" },
  { href: "#scopes", label: "Scopes" },
  { href: "#backpacks", label: "Backpacks" },
  { href: "#consumables", label: "Consumables & Throwables" },
  { href: "#economy", label: "Cash & Supply Machine" },
  { href: "#bloodmoon", label: "Day/Night & Blood Moon" },
  { href: "#rounds", label: "Zombie Rounds" },
  { href: "#mutants", label: "Mutants & Bosses" },
  { href: "#battleroyale", label: "BR, Safe Zone & Alliance" },
];

const controlsMove = [
  { key: "W A S D", action: "Move" },
  { key: "SHIFT", action: "Sprint (cancels crouch & prone)" },
  { key: "C", action: "Toggle crouch" },
  { key: "Z", action: "Toggle prone — low profile; can't fire or aim while prone" },
  { key: "SPACE", action: "Jump — also stands you up from crouch / prone" },
  { key: "V", action: "Toggle Third-Person (TPP) / First-Person (FPP) camera" },
  { key: "LEFT ALT", action: "Free-look around your operative in TPP" },
];

const controlsCombat = [
  { key: "LMB", action: "Fire (hold for full-auto) · hold to aim throwable, release to throw" },
  { key: "RMB", action: "Aim down sights (hold) · safely cancel a primed throwable" },
  { key: "R", action: "Reload — also cancels a heal / drink in progress" },
  { key: "1", action: "Unarmed / Fists" },
  { key: "2 / 3", action: "Primary Weapon Slots 1 & 2" },
  { key: "4", action: "Dedicated Sidearm Pistol slot" },
  { key: "Q / E", action: "Cycle weapons (E also opens Supply Machine when nearby)" },
  { key: "G", action: "Equip / throw active throwable" },
  { key: "T", action: "Cycle Scope (2X–8X) on rifles, SMGs & Sniper 2 · Cycle Throwable type" },
];

const controlsWorld = [
  { key: "F", action: "Loot glowing pickups, scopes, bags, or guns (~3m) & open/close doors" },
  { key: "5", action: "Use First Aid Kit (+45 HP, 2.2s channel)" },
  { key: "6", action: "Drink Energy Drink (+15s speed & HP regen boost)" },
  { key: "B", action: "Open / close Backpack & Inventory (drag scopes, use or drop items)" },
  { key: "E", action: "Open / close Supply Machine shop" },
  { key: "M", action: "Full Tactical Map (Left-click pin waypoint, Right-click clear)" },
  { key: "TAB", action: "Live Match Scoreboard & eliminations" },
  { key: "ENTER", action: "In-Game Chat (ALL / TEAM channels)" },
  { key: "H / Y / N", action: "Alliance Mode: Request truce (H), Accept (Y), or Decline (N)" },
  { key: "ESC", action: "Pause menu / unlock cursor / close open UI" },
];

const vitals = [
  {
    title: "Health",
    value: "100",
    img: "/equipment/firstaid.png",
    model: "/models/firstaid.glb",
    detail:
      "You start at full HP. Recover health through First Aid Kits (+45 HP) or an active Energy Drink boost (+2.5 HP/s). Hit zero and the run ends.",
  },
  {
    title: "Armor Vest",
    value: "Lv.1–3",
    img: "/equipment/armorvest.png",
    model: "/models/armorvest.glb",
    detail:
      "Three protection tiers — Lv.1 (100, Green), Lv.2 (150, Blue), and Lv.3 (200, Gold). Soaks body-shot damage before it touches your HP ($250 / $450 / $750).",
  },
  {
    title: "Helmet",
    value: "Lv.1–3",
    detail:
      "Three protection tiers — Lv.1 (100, Green), Lv.2 (150, Blue), and Lv.3 (200, Gold). Absorbs lethal headshot damage from zombies and rival survivors ($220 / $400 / $680).",
    img: "/equipment/helmet.png",
    model: "/models/helmet.glb",
  },
  {
    title: "Boost",
    value: "30s MAX",
    img: "/equipment/energydrink.png",
    model: "/models/energydrink.glb",
    detail:
      "Triggered by Energy Drinks. Each drink grants +15s (stacking up to 30s), increasing movement speed by +28% and regenerating +2.5 HP/s.",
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
    note: "Dedicated Slot [4] sidearm with the fastest reload. Reliable backup when your primary mag runs dry.",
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
    note: "Boxy holographic housing with a glowing red center dot and fine cross-ticks. Built for fast target acquisition in close-to-mid fights ($180 at Supply Machine).",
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
    note: "Mid-range circular tactical optic with rangefinder mil-dot ticks and an illuminated red center dot. Ideal on Assault Rifles ($300 at Supply Machine).",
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
    note: "High-magnification street optic. Tight zoom for landing headshots on Mutants and rival survivors down long avenues ($450 at Supply Machine).",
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
    note: "Maximum zoom in the game. Built into Sniper Rifle 1, or loot/buy ($650) and mount on Assault Rifles, SMGs, and Sniper Rifle 2.",
  },
];

const backpacks = [
  {
    level: "LEVEL 1",
    name: "CANVAS BACKPACK",
    capacity: "100",
    multiplier: "2.5× pockets · $200",
    img: "/equipment/bag_l1.png",
    model: "/models/bag_l1.glb",
    note: "Compact camo daypack. Multiplies your starting pocket space right away so you can haul extra mags and meds.",
  },
  {
    level: "LEVEL 2",
    name: "TACTICAL PACK",
    capacity: "180",
    multiplier: "4.5× pockets · $420",
    img: "/equipment/bag_l2.png",
    model: "/models/bag_l2.glb",
    note: "Reinforced nylon pack with dual front MOLLE pouches. Plenty of room for spare scopes, throwables, and multiple ammo calibers.",
  },
  {
    level: "LEVEL 3",
    name: "MILITARY RUCKSACK",
    capacity: "300",
    multiplier: "7.5× pockets · $700",
    img: "/equipment/bag_l3.png",
    model: "/models/bag_l3.glb",
    note: "Top-tier heavy rucksack with side pouches and bedroll. Lets you hoard throwables, sniper rounds, and healing for Blood Moon waves.",
  },
];

const itemWeights = [
  { item: "Small Ammo (5.56 / 9MM / .45 ACP)", weight: "0.5 / round" },
  { item: "Heavy Ammo (12 GA / .308 WIN)", weight: "1.0 / round" },
  { item: "Energy Drink", weight: "4" },
  { item: "Stored Scope (2X / 4X / 6X / 8X)", weight: "5" },
  { item: "First Aid Kit", weight: "6" },
  { item: "Throwables (Frag / Smoke / Toxic / Stun / Molotov)", weight: "8" },
];

const consumables = [
  {
    name: "First Aid Kit",
    key: "[5]",
    max: "Bag weight",
    effect: "+45 HP instantly after a 2.2s channel",
    price: "$180",
    img: "/equipment/firstaid.png",
    model: "/models/firstaid.glb",
    color: "text-emerald-400",
    detail:
      "Your panic button. Loot it from houses or buy it at any Supply Machine. Firing or reloading safely cancels the channel without wasting the kit.",
  },
  {
    name: "Energy Drink",
    key: "[6]",
    max: "Bag weight",
    effect: "+15s Boost (30s cap) — +28% speed & +2.5 HP/s",
    price: "$100",
    img: "/equipment/energydrink.png",
    model: "/models/energydrink.glb",
    color: "text-ember",
    detail:
      "Chug before a sprint or Blood Moon push. Stacks up to 30 seconds of continuous health regeneration and +28% movement speed.",
  },
  {
    name: "RGD-5 Frag Grenade",
    key: "[G]",
    max: "Bag weight",
    effect: "Explosive blast — ×2.2 damage vs. Mutants",
    price: "$150",
    img: "/equipment/grenade.png",
    model: "/models/grenade.glb",
    color: "text-blood",
    detail:
      "Hold LMB to preview the throw arc, release to toss, or press RMB to safely cancel. Press [T] to switch between all 5 tactical throwables.",
  },
];

const throwableArsenal = [
  {
    name: "RGD-5 Frag",
    price: "$150",
    role: "High-explosive blast — shreds clustered hordes and deals ×2.2 damage to Mutants.",
  },
  {
    name: "M18 Smoke",
    price: "$120",
    role: "Deploys a dense smoke screen to break line of sight, loot bodies, or revive/reposition.",
  },
  {
    name: "Toxic Splash Bomb",
    price: "$180",
    role: "Shatters into an area-of-effect corrosive acid pool dealing sustained DoT.",
  },
  {
    name: "M84 Stun",
    price: "$130",
    role: "Blinding flashbang detonation that disorients rival survivors and staggers infected.",
  },
  {
    name: "Molotov Cocktail",
    price: "$170",
    role: "Ignites choke points and doorways with a burning fire zone for area denial.",
  },
];

const shopTabs = [
  {
    tab: "Weapons",
    items: [
      { item: "Pistols (1–4)", price: "$200+" },
      { item: "SMGs (1–2)", price: "$520+" },
      { item: "Shotguns (1–2)", price: "$650+" },
      { item: "Assault Rifles (1–4)", price: "$950–$1,500" },
      { item: "Sniper Rifles (1–2)", price: "$1,350–$1,600" },
    ],
  },
  {
    tab: "Ammo",
    items: [
      { item: "9MM Pistol (+30)", price: "$80" },
      { item: ".45 SMG (+60)", price: "$100" },
      { item: "5.56 Rifle (+60)", price: "$120" },
      { item: "12 GA Shells (+24)", price: "$130" },
      { item: ".308 Sniper (+20)", price: "$160" },
    ],
  },
  {
    tab: "Supplies & Throwables",
    items: [
      { item: "Energy Drink", price: "$100" },
      { item: "M18 Smoke / M84 Stun", price: "$120 / $130" },
      { item: "RGD-5 Frag / Molotov", price: "$150 / $170" },
      { item: "First Aid / Toxic Bomb", price: "$180" },
    ],
  },
  {
    tab: "Gear, Bags & Scopes",
    items: [
      { item: "Armor Vest Lv.1 / 2 / 3", price: "$250 / $450 / $750" },
      { item: "Helmet Lv.1 / 2 / 3", price: "$220 / $400 / $680" },
      { item: "Backpack Lv.1 / 2 / 3", price: "$200 / $420 / $700" },
      { item: "Scopes 2X / 4X / 6X / 8X", price: "$180 / $300 / $450 / $650" },
    ],
  },
];

const income = [
  { source: "Zombie / Ghoul kill", amount: "$120", note: "+$15/round (+$40 headshot)" },
  { source: "Grimfang Dog kill", amount: "$140", note: "fast flanking pack hound" },
  { source: "Mutant kill", amount: "$480+", note: "+$30/round (+$120 headshot)" },
  { source: "Subject 001 Boss Wave", amount: "$1,200+", note: "+$150 × round + Boss Loot crates" },
  { source: "Round survived", amount: "$100+", note: "$100 + $50 × round number" },
  { source: "Rival eliminated", amount: "$400", note: "+$100 headshot bonus" },
  { source: "Night / Blood Moon", amount: "1.5× / 2.5×", note: "cash multiplier on all kills" },
];

const dayNightPhases = [
  {
    phase: "DAY",
    duration: "45s",
    cash: "1.0× Cash",
    tone: "text-amber-300 border-amber-400/30",
    detail:
      "Clear visibility for looting houses, visiting Supply Machines, and repositioning before sunset.",
  },
  {
    phase: "DUSK",
    duration: "10s",
    cash: "Warning",
    tone: "text-ember border-ember/40",
    detail:
      "Sky shifts amber-to-crimson. If a Blood Moon is rising on an even night, sirens and HUD warnings fire now.",
  },
  {
    phase: "NIGHT",
    duration: "45s",
    cash: "1.5× Cash",
    tone: "text-sky-300 border-sky-400/30",
    detail:
      "+30% zombies, +20% speed, flashlights on. 18% zombie and 65% mutant loot drop chance.",
  },
  {
    phase: "BLOOD MOON",
    duration: "Every 2nd Night",
    cash: "2.5× Cash",
    tone: "text-blood border-blood/50",
    detail:
      "+60% horde cap, +35% speed, +25% damage. 35% zombie drops and 100% guaranteed mutant gear drops (Lv.3 armor, 4X–8X scopes, Lv.3 bags, rare guns).",
  },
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
  { stat: "Boss Wave", value: "Every 5th Round (Subject 001 ×3.1 HP)" },
  { stat: "Mutant HP / DMG", value: "×4.2 HP · ×2.1 DMG vs. normal" },
  { stat: "Kill reward", value: "$480+ (+$30/round · +$120 headshot)" },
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
    note: "Heavy Charge & Knockback rush plus crushing overhead smashes. Sidestep its telegraph before it pins you.",
  },
  {
    name: "MUTANT TANK",
    tier: "Toxic Boss",
    hp: "500",
    dmg: "34",
    reach: "2.5m",
    bounty: "$500",
    img: "/enemies/mutant-tank.png",
    note: "Launches ranged Acid Spit that erupts into a lingering Toxic Cloud — relocate immediately and punish with headshots.",
  },
  {
    name: "MUTANT CRUSHER",
    tier: "Crimson Boss",
    hp: "520",
    dmg: "35",
    reach: "2.6m",
    bounty: "$520",
    img: "/enemies/mutant-crusher.png",
    note: "Triggers seismic Ground Slam shockwaves with glowing crimson veins and extended melee reach.",
  },
  {
    name: "SUBJECT 001 (APEX)",
    tier: "5th-Round Boss",
    hp: "560 / ×3.1",
    dmg: "38",
    reach: "2.6m",
    bounty: "$1,200+",
    img: "/enemies/mutant-apex.png",
    note: "Combines Ground Slam & Heavy Charge, Enrages below 40% HP, and headlines every 5th-round Boss Wave with guaranteed Boss Loot crates.",
  },
];

const brRules = [
  {
    title: "5-Phase Safe Zone & Toxic Fog",
    detail:
      "Every match contracts through 5 Safe Zone phases (2:00 wait + 0:30 shrink). Toxic Fog damage escalates from -2 → -4 → -7 → -11 → -16 HP/s, and the final circle always closes on a random Supply Machine.",
  },
  {
    title: "Online Multiplayer (Solo · Duo · Alliance)",
    detail:
      "Drop in with up to 8 real players via Unity Relay and Vivox proximity/team voice chat. In Alliance Mode, press [H] near another survivor to propose a truce ([Y]/[N] to respond).",
  },
  {
    title: "Silent Betrayal & Betrayed Pass",
    detail:
      "Allies can secretly turn traitor at any moment. Carrying a Betrayed Pass ($2,500 Armory Shop) automatically activates 15s of directional immunity against the betrayer while letting you return lethal fire immediately.",
  },
  {
    title: "AI Battle Royale & Shared Horde",
    detail:
      "Offline BR pits you against rival AI survivors ALPHA, BRAVO, and CHARLIE (120 HP, medkits, 3s gunshot minimap pings). Zombies hunt everyone, and Death Loot crates stay on the ground for 60 seconds.",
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
              {"// Docs · Field Manual · v0.1.23"}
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
              The complete v0.1.23 survivor&apos;s manual — TPP/FPP controls,
              14 upgradeable guns &amp; 50+ 3D skins, Lv.1–3 armor, 5 throwables,
              Blood Moon nights, mutant bosses, Safe Zone rules, and Alliance
              Multiplayer.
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
                Seamless Third-Person (TPP) and First-Person (FPP) combat with
                three stances, tactical free-look, dedicated sidearm slot, and
                Alliance diplomacy hotkeys.
              </p>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3 lg:gap-6">
              {[
                { title: "Movement & Camera", rows: controlsMove },
                { title: "Combat & Loadout", rows: controlsCombat },
                { title: "World, Map & Alliance", rows: controlsWorld },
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
                Drops over <span className="font-mono text-foreground">4.2m</span>{" "}
                cause hard-landing damage at{" "}
                <span className="font-mono text-foreground">16 DMG/m</span>{" "}
                (capped at <span className="font-mono text-foreground">30 HP</span>,
                lethal if your HP drops to zero) plus a brief landing stagger.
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
                Four bars keep you breathing. Vests and helmets now scale across
                three color-coded tiers so you can tank late-round hits and
                rival headshots.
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
                  Armor tiers ·{" "}
                </span>
                Both vests (body protection) and helmets (headshot protection)
                scale across{" "}
                <span className="font-mono text-emerald-400">Lv.1 Green (100)</span>,{" "}
                <span className="font-mono text-sky-400">Lv.2 Blue (150)</span>, and{" "}
                <span className="font-mono text-amber-300">Lv.3 Gold (200)</span>.
                Top them off or upgrade tiers at a Supply Machine between rounds.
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
                Weapons, upgrades &amp; 3D skins
              </h2>
              <p className="mt-3 text-muted">
                14 base guns across five classes — all unlocked by default in
                the Armory Shop and lootable around the map or sold at Supply
                Machines. Carry two Primary guns (Slots [2] &amp; [3]) plus a
                dedicated Sidearm Pistol (Slot [4]).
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

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div
                className="rounded-xl border border-ember/40 bg-ember/5 p-5"
                data-aos="fade-up"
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
                data-aos="fade-up"
                data-aos-delay={80}
              >
                <p className="font-mono text-xs font-bold tracking-widest text-ember uppercase">
                  Picking up guns
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                  <li>· Press [F] near a glowing gun to grab it.</li>
                  <li>· Primary guns occupy Slots [2] &amp; [3]; pistols go into your dedicated Slot [4].</li>
                  <li>· Each class uses its own ammo, so a full rifle stash won&apos;t feed your shotgun.</li>
                  <li>· Press [T] to cycle mounted scopes (2X–8X) on rifles, SMGs, and Sniper 2.</li>
                </ul>
              </div>
              <div
                className="rounded-xl border border-border bg-surface p-5"
                data-aos="fade-up"
                data-aos-delay={160}
              >
                <p className="font-mono text-xs font-bold tracking-widest text-ember uppercase">
                  Armory, Upgrades &amp; 50+ Skins
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                  <li>· <strong className="text-foreground">10-Stat Workbench:</strong> Upgrade Recoil, Accuracy, Stability, Fire Rate, Reload, Mag, Damage, Range, ADS, and Hip-Fire up to Lv.5.</li>
                  <li>· <strong className="text-foreground">Weapon Mastery:</strong> Level every weapon from Unranked up to Grandmaster.</li>
                  <li>· <strong className="text-foreground">50+ 3D Gun Skins:</strong> Standard, Rare, Epic, Elite, Legend &amp; Mythic tiers — VIP high-tier skins ignite with custom URP edge-fire auras.</li>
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
                Sniper Scope. Loot them from buildings, Blood Moon mutants, or
                buy them directly from the Supply Machine Scopes tab. Click any
                optic to inspect it in 3D.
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
                bag and either primary slot, or press [T] to cycle optics.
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
                Backpacks, bag levels &amp; skins
              </h2>
              <p className="mt-3 text-muted">
                You drop in with no bag — just <span className="font-mono text-ember">40</span> pocket
                capacity. Loot or buy a Level 1, 2, or 3 backpack to multiply
                what you can carry, and customize its look in the Armory with 4
                cosmetic Backpack Skins.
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
                  Inventory &amp; Armory Bag Skins
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                  <li>· Starting pockets hold <span className="font-mono text-foreground">40</span> weight — upgrade to <span className="font-mono text-foreground">100 / 180 / 300</span> with L1 / L2 / L3 bags.</li>
                  <li>· Press [B] to open the full inventory screen with Character &amp; Weapon tabs, or drag items out to drop them.</li>
                  <li>· Equipped bags render on your operative&apos;s back in TPP and auto-hide in FPP.</li>
                  <li>· <strong className="text-foreground">4 Bag Skins:</strong> Tactical Pack (Free), Urban Ops ($1,200), Outbreak Horror ($1,800), and VIP Gold ($2,500).</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Consumables & Throwables */}
          <section id="consumables" className="border-b border-border/60 py-16 sm:py-20">
            <div className="max-w-2xl" data-aos="fade-up">
              <p className="font-mono text-xs tracking-widest text-ember uppercase">
                {"// Section 06"}
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                Consumables, throwables &amp; Armory items
              </h2>
              <p className="mt-3 text-muted">
                Heal on the move with hotkeys [5] and [6], cycle 5 tactical
                throwables with [T] and [G], or carry a Betrayed Pass for
                Alliance Mode survival.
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
                        {c.max} · {c.price}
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

            {/* 5 Tactical Throwables + Betrayed Pass */}
            <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
              <div
                className="rounded-xl border border-border bg-surface p-5"
                data-aos="fade-right"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-xs font-bold tracking-widest text-ember uppercase">
                    5 Tactical Throwables · 7 Armory Bomb Skins
                  </p>
                  <span className="font-mono text-[11px] text-muted">
                    [G] Equip · [T] Cycle · [RMB] Cancel
                  </span>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm leading-6 text-muted">
                  {throwableArsenal.map((t) => (
                    <li
                      key={t.name}
                      className="flex items-start justify-between gap-4 border-b border-border/50 pb-2 last:border-0 last:pb-0"
                    >
                      <div>
                        <span className="font-semibold text-foreground">{t.name}</span>
                        <span className="ml-2 text-xs text-muted">{t.role}</span>
                      </div>
                      <span className="shrink-0 font-mono text-xs text-ember">
                        {t.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="rounded-xl border border-ember/40 bg-ember/5 p-5 flex flex-col justify-between"
                data-aos="fade-left"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-xs font-bold tracking-widest text-ember uppercase">
                      Armory Special · Alliance Mode
                    </p>
                    <span className="font-mono text-xs text-foreground">
                      $2,500 · max 99
                    </span>
                  </div>
                  <div className="mt-4 flex items-center gap-4">
                    <div className="shrink-0 rounded-xl border border-ember/40 bg-surface p-2.5">
                      <Image
                        src="/items/betrayed-pass.png"
                        alt="Betrayed Pass"
                        width={256}
                        height={256}
                        className="h-16 w-16 object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Betrayed Pass</h3>
                      <p className="mt-1 font-mono text-xs text-ember">
                        15s directional anti-betrayal shield
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    Bought in the Armory Shop and earned through the Battle Pass.
                    When an ally turns traitor in Online Alliance Mode, 1 pass
                    auto-consumes to grant 15 seconds of immunity from the
                    betrayer while letting you return lethal fire immediately.
                  </p>
                </div>
              </div>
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
                  <li>· Press [6] to chug an Energy Drink: adds <span className="font-mono text-foreground">+15s</span> boost duration (stacks up to <span className="font-mono text-foreground">30s</span>).</li>
                  <li>· While active, you sprint and strafe <span className="font-mono text-foreground">+28% faster</span> and regenerate <span className="font-mono text-foreground">+2.5 HP/s</span>.</li>
                  <li>· Ideal for escaping Toxic Fog, kiting Blood Moon runners, or flanking rival players.</li>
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
                  <li>· Firing, reloading, or priming a throwable cancels an active heal/drink — the item is NOT consumed.</li>
                  <li>· You can&apos;t channel a second consumable while one is already active, or while dead.</li>
                  <li>· Carry limits depend on total bag weight (Pocket 40 → L3 Bag 300), so upgrade bags early.</li>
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
                  Every match pays out cash in real time — kills, headshots,
                  Night / Blood Moon multipliers, Boss Waves, and surviving
                  rounds fuel your Supply Machine purchases and persistent
                  Armory Coins.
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
                  Supply Machine — 5 Shop Tabs
                </h3>
                <p className="mt-2 text-sm text-muted">
                  Press [E] near any Supply Machine to open Weapons, Ammo,
                  Supplies, Gear &amp; Bags, and Scopes:
                </p>
                <div className="mt-4 space-y-3">
                  {shopTabs.map((group) => (
                    <div
                      key={group.tab}
                      className="overflow-hidden rounded-xl border border-border bg-surface"
                    >
                      <div className="border-b border-border/60 bg-surface-2/60 px-4 py-2 font-mono text-[11px] font-bold tracking-widest text-ember uppercase">
                        {group.tab}
                      </div>
                      <div className="divide-y divide-border/50">
                        {group.items.map((p) => (
                          <div
                            key={p.item}
                            className="flex items-center justify-between px-4 py-2 text-sm"
                          >
                            <span>{p.item}</span>
                            <span className="font-mono text-xs text-ember">
                              {p.price}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-sm leading-6 text-muted">
                  The machine locks movement while open — close it with [E] or
                  [ESC] before a flanking hound or rival catches you shopping.
                </p>
              </div>
            </div>
          </section>

          {/* Day/Night & Blood Moon */}
          <section id="bloodmoon" className="border-b border-border/60 py-16 sm:py-20">
            <div className="max-w-2xl" data-aos="fade-up">
              <p className="font-mono text-xs tracking-widest text-blood uppercase">
                {"// Section 08"}
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                Day / Night cycle &amp; Blood Moon
              </h2>
              <p className="mt-3 text-muted">
                Time never stands still in Lungsod ng Silangan or the Flooded
                Village. Every 110 seconds completes a full cycle (Day 45s →
                Dusk 10s → Night 45s → Dawn 10s), and every second night erupts
                into a Blood Moon.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {dayNightPhases.map((p, i) => (
                <div key={p.phase} data-aos="fade-up" data-aos-delay={i * 70}>
                  <div className={`card card-plain h-full rounded-xl border bg-surface p-5 ${p.tone}`}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold tracking-widest uppercase">
                        {p.phase}
                      </span>
                      <span className="font-mono text-[11px] text-muted">
                        {p.duration}
                      </span>
                    </div>
                    <p className="mt-2 font-mono text-sm font-bold text-foreground">
                      {p.cash}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {p.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div
              className="mt-6 rounded-xl border border-amber-400/40 bg-amber-500/5 p-5"
              data-aos="fade-up"
            >
              <p className="text-sm leading-6 text-muted">
                <span className="font-mono text-xs font-bold tracking-widest text-amber-300 uppercase">
                  Dawn Survival Cache ·{" "}
                </span>
                Survive a Blood Moon until Dawn to trigger a{" "}
                <strong className="text-foreground">golden beacon Survival Cache</strong>{" "}
                loaded with high-tier armor, scopes, backpacks, and heavy
                weapons. Watch the skyline — rival survivors see the beacon too.
              </p>
            </div>
          </section>

          {/* Rounds & Mutants */}
          <section id="rounds" className="border-b border-border/60 py-16 sm:py-20">
            <div className="max-w-2xl" data-aos="fade-up">
              <p className="font-mono text-xs tracking-widest text-ember uppercase">
                {"// Section 09"}
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                Zombie rounds &amp; enemy behavior
              </h2>
              <p className="mt-3 text-muted">
                Clear every zombie in a round to advance. Shoot regular infected
                in the legs to cripple them into crawlers, watch for fast
                Grimfang Dogs, and brace for Subject 001 Boss Waves every 5th
                round.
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
                  Mutants &amp; Boss Waves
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
                  <li>· 30-second break after every cleared round — restock ammo, armor, and throwables at the Supply Machine.</li>
                  <li>· Surviving pays a bonus: $100 + $50 × round number to every living survivor.</li>
                  <li>· Every round ≥ 2 guarantees at least one Mutant; every 5th round launches a Subject 001 Boss Wave with Boss Health Bar &amp; Boss Loot crates.</li>
                  <li>· Aim for the legs on regular infected to turn sprinters into slow crawlers.</li>
                </ul>
              </div>
            </div>

            {/* Mutant Roster */}
            <div id="mutants" className="mt-12 scroll-mt-24">
              <div className="max-w-2xl" data-aos="fade-up">
                <p className="font-mono text-xs tracking-widest text-blood uppercase">
                  {"// Mutant Bosses & Special Threats"}
                </p>
                <h3 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">
                  Mutant strains &amp; special abilities
                </h3>
                <p className="mt-2 text-sm text-muted">
                  Every mutant strain brings signature active abilities, an
                  overhead boss health bar, and +$120 extra bounty on a headshot
                  kill. Frag grenades deal ×2.2 blast damage against them.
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

              {/* Additional Threats: Horror Stalker & Grimfang Dog */}
              <div className="mt-6 grid gap-4 md:grid-cols-2" data-aos="fade-up">
                <div className="rounded-xl border border-blood/40 bg-blood/5 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-xs font-bold tracking-widest text-blood uppercase">
                      Horror Stalker · Mutant Hunter
                    </p>
                    <span className="font-mono text-xs text-foreground">
                      480 HP · 32 DMG
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    Nightmare ambush predator packing three special abilities:{" "}
                    <strong className="text-foreground">Shadow Pounce</strong>{" "}
                    gap-closer leap,{" "}
                    <strong className="text-foreground">Nightmare Screech</strong>{" "}
                    that sends nearby zombies into a speed frenzy, and{" "}
                    <strong className="text-foreground">Necrotic Acid Spit</strong>.
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-surface p-5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-xs font-bold tracking-widest text-ember uppercase">
                      Grimfang Dog · Fast Pack Hound
                    </p>
                    <span className="font-mono text-xs text-foreground">
                      85 HP · $140 Bounty
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    Low-profile infected hound built for speed. Flanks around
                    cover while regular zombies pin you down — prioritize with
                    SMGs, shotguns, or quick sidearm bursts.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Battle Royale, Safe Zone & Online Multiplayer */}
          <section id="battleroyale" className="py-16 sm:py-20">
            <div className="max-w-2xl" data-aos="fade-up">
              <p className="font-mono text-xs tracking-widest text-ember uppercase">
                {"// Section 10"}
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                Battle Royale, Safe Zone &amp; Online Multiplayer
              </h2>
              <p className="mt-3 text-muted">
                Fight offline AI rivals, drop into 8-player online lobbies in
                Solo, Duo, or Alliance Mode, sharpen your aim in Practice Range,
                and climb the 50-tier Outbreak Pass.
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

            <div className="mt-6 grid gap-4 md:grid-cols-2" data-aos="fade-up">
              <div className="rounded-xl border border-ember/40 bg-ember/5 p-5">
                <p className="text-sm leading-6 text-muted">
                  <span className="font-mono text-xs font-bold tracking-widest text-ember uppercase">
                    Season 1: Outbreak Pass ·{" "}
                  </span>
                  50 Tiers (1,000 XP/tier — earn 350–1,200 XP per match or skip
                  tiers with coins). Features{" "}
                  <strong className="text-foreground">24 direct rewards</strong>{" "}
                  (Coins, Betrayed Passes, Bag Skins, 6-tier Rarity Cards from
                  Standard to Mythic, and Weapons) plus{" "}
                  <strong className="text-foreground">10 Milestone Mystery Boxes</strong>{" "}
                  every 5 tiers.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-surface p-5">
                <p className="text-sm leading-6 text-muted">
                  <span className="font-mono text-xs font-bold tracking-widest text-ember uppercase">
                    Practice Range &amp; Rival Bounties ·{" "}
                  </span>
                  Warm up recoil patterns and optics anytime in Practice Range.
                  In BR and Online matches, eliminating a rival pays{" "}
                  <strong className="text-foreground">$400</strong> (
                  <strong className="text-foreground">$500</strong> on a
                  headshot) and drops their loot crate for 60 seconds.
                </p>
              </div>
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
                You know the controls, the Blood Moon rules, and what kills you.
                Time to put it to work.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href="/api/download?file=exe"
                  className="btn rounded-md bg-ember px-8 py-3.5 text-sm font-semibold text-black [--btn-corner:rgb(0_0_0/0.55)] hover:bg-ember-dim"
                >
                  Download REBOLUZYON v0.1.23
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
