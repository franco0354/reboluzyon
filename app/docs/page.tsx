import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AosInit } from "@/components/aos-init";
import { EquipmentCard } from "@/components/equipment-card";
import { PageTransition } from "@/components/page-transition";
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
  { href: "#consumables", label: "Consumables" },
  { href: "#economy", label: "Cash & Supply Machine" },
  { href: "#rounds", label: "Zombie Rounds" },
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
  { key: "G / 6", action: "Equip grenade — hold LMB to aim, release to throw" },
];

const controlsWorld = [
  { key: "F", action: "Loot item (glowing pickups, ~3m range)" },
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

const weapons = [
  {
    name: "SERVICE PISTOL",
    spec: "9MM · SEMI-AUTO · 32 MAG",
    damage: "28",
    price: "$200",
    img: { src: "/equipment/servicepistol.png", w: 512, h: 256 },
    model: "/models/servicepistol.glb",
    note: "Reliable sidearm. Fastest reload in the game (1.35s).",
  },
  {
    name: "BOLT RIFLE",
    spec: "7.62MM · BOLT ACTION · 32 MAG",
    damage: "74",
    price: "$350",
    img: { src: "/equipment/boltactionrifle.png", w: 512, h: 160 },
    model: "/models/boltactionrifle.glb",
    note: "Highest single-shot damage. One headshot drops most early-round zombies.",
  },
  {
    name: "DOUBLE-BARREL",
    spec: "12GA · 6-PELLET · 2 SHELLS",
    damage: "26×6",
    price: "$650",
    img: { src: "/equipment/doublebarrel.png", w: 512, h: 224 },
    model: "/models/doublebarrel.glb",
    note: "156 damage point-blank. Two shells, make them count.",
  },
  {
    name: "HK416",
    spec: "5.56MM · FULL-AUTO · 32 MAG",
    damage: "36",
    price: "$950",
    img: { src: "/equipment/hk416.png", w: 512, h: 224 },
    model: "/models/hk416.glb",
    note: "True full-auto — hold LMB and hose the horde.",
  },
  {
    name: "FN SCAR-H",
    spec: "7.62MM · HEAVY AUTO · 32 MAG",
    damage: "46",
    price: "$1,200",
    img: { src: "/equipment/scar.png", w: 512, h: 224 },
    model: "/models/scar.glb",
    note: "Heavier hitting full-auto. The mid-round workhorse.",
  },
  {
    name: "HK416 TITANIUM",
    spec: "5.56MM · RAPID AUTO · 32 MAG",
    damage: "42",
    price: "$1,500",
    img: { src: "/equipment/hk416_titanium.png", w: 512, h: 224 },
    model: "/models/hk416_titanium.glb",
    note: "Fastest fire rate in the shop. Top-tier endgame gun.",
  },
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
  { item: "Service Pistol", price: "$200" },
  { item: "Bolt Rifle", price: "$350" },
  { item: "Double-Barrel", price: "$650" },
  { item: "HK416", price: "$950" },
  { item: "FN SCAR-H", price: "$1,200" },
  { item: "HK416 Titanium", price: "$1,500" },
  { item: "Ammo — Slot 1 gun", price: "$120" },
  { item: "Ammo — Slot 2 gun", price: "$100" },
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
                You carry a maximum of two guns — Slot [2] and Slot [3]. All
                six are sold at the Supply Machine, and headshots always deal
                double damage.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {weapons.map((w, i) => (
                <div key={w.name} data-aos="fade-up" data-aos-delay={i * 60}>
                  <EquipmentCard model={w.model} name={w.name}>
                  <div className="card card-plain group h-full overflow-hidden rounded-xl border border-border bg-surface">
                    <div className="grid-bg flex h-36 items-center justify-center border-b border-border/60 bg-surface-2/60 p-4">
                      <Image
                        src={w.img.src}
                        alt={w.name}
                        width={w.img.w}
                        height={w.img.h}
                        className="max-h-full w-auto object-contain drop-shadow-[0_10px_20px_rgb(0_0_0/0.45)] transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-semibold">{w.name}</h3>
                          <p className="mt-0.5 font-mono text-xs text-muted">
                            {w.spec}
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
                      <p className="mt-3 font-mono text-xs">
                        <span className="text-muted">Supply Machine · </span>
                        <span className="font-bold text-ember">{w.price}</span>
                      </p>
                    </div>
                  </div>
                  </EquipmentCard>
                </div>
              ))}
            </div>

            <p className="mt-4 font-mono text-xs text-muted" data-aos="fade-up">
              Ammo refills at the machine: $120 for Slot 1, $100 for Slot 2
              (+32 rounds, or +16 shells for the Double-Barrel). Buying a gun
              replaces the weapon in your selected slot.
            </p>
          </section>

          {/* Consumables */}
          <section id="consumables" className="border-b border-border/60 py-16 sm:py-20">
            <div className="max-w-2xl" data-aos="fade-up">
              <p className="font-mono text-xs tracking-widest text-ember uppercase">
                {"// Section 04"}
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
                  {"// Section 05"}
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
                {"// Section 06"}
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
          </section>

          {/* Battle Royale */}
          <section id="battleroyale" className="py-16 sm:py-20">
            <div className="max-w-2xl" data-aos="fade-up">
              <p className="font-mono text-xs tracking-widest text-ember uppercase">
                {"// Section 07"}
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

      <footer className="border-t border-border/60 bg-surface/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted sm:flex-row sm:px-6">
          <p className="font-mono text-xs tracking-widest uppercase">
            Rebolu<span className="text-ember">Zyon</span>
          </p>
          <p className="text-xs">
            Survive the fall. Outlast the living.
          </p>
        </div>
      </footer>
      </PageTransition>
    </>
  );
}
