"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";
import heroCrest from "@/public/reboluzyon-crest.png";

const content = {
  fil: {
    heroBadge: "ReboluZyon · 2036 · Isang Unity 6 Survival Experience",
    heroTitle1: "Bumagsak ang lungsod.",
    heroTitle2: "Ikaw, hindi.",
    heroLead:
      "Dinadala ka ng REBOLUZYON sa isang patay na lungsod sa Pilipinas na puno ng mga zombie. Lumaban sa tumitinding alon ng kalaban, mag-scavenge ng mga gamit, at talunin ang ibang survivor para ikaw ang matirang buhay.",
    heroDownload: "I-download para sa Windows",
    heroExplore: "Tuklasin ang Laro",
    heroMeta: "Libre · Windows · v0.1.3 — agarang download, walang redirect",
    scroll: "Scroll",
    stats: [
      { value: "Unity 6", label: "Game Engine" },
      { value: "20", label: "Zombie Spawn Points" },
      { value: "67", label: "Surprise Ambush Zones" },
      { value: "2", label: "Game Modes" },
    ],
    dossierEyebrow: "// Classified Dossier",
    dossierTitle1: "Taong 2036.",
    dossierTitle2: "Bumagsak ang bayan.",
    dossierSub:
      "Korapsyon ang nagpondo sa eksperimento. Ang eksperimento ang nagpabagsak sa bayan. Ito ang totoong nangyari.",
    photo1Caption: "Recovered photo — downtown sector, day 3 of the collapse",
    photo2Caption: "Recovered photo — evacuation route, day 1",
    caseFileLabel: "CASE FILE: PROYEKTO BIGAS",
    dossierP1:
      "Bago nagkaroon ng mga zombie, matagal nang nahaharap ang Pilipinas sa matinding korapsyon — ghost flood control, pekeng proyekto, kickback, vote buying, at political dynasty. Tuwing may eskandalo, nagbabato ang Palasyo ng ayuda para pagtakpan ang nakawan — hanggang sa hindi na ito gumana.",
    dossierP2a: "Noong 2034, dumating ang lihim na alok mula sa Estados Unidos: ang ",
    dossierP2b:
      ", isang compound na pampamanhid ng galit at pampasunod sa tao. Pumirma si ",
    dossierP2c:
      " kapalit ng bilyun-bilyong dolyar at armas. Isinama nila ito sa bigas, gamot, at ",
    dossierP2d: ' sa ilalim ng "Ayuda Para sa Bayan."',
    dossierQuote:
      '"Hindi gamot ang hindi mo masasabi kung ano ang laman." — VP Sarita',
    dossierP3a: "Si ",
    dossierP3b:
      " lang ang tumutol — kaya pinahiya siya, binawasan ng pondo, at sinisi sa harap ng bayan. Nang mag-overdose ang mga tao sa ayuda at bumagsak ang gobyerno sa loob ng pitong araw, nagpadala siya ng mensahe sa kapatid niyang si ",
    dossierP3c: " — isang dating sundalong hindi kailanman kumain ng ayuda.",
    dossierEnd: "DITO NAGSISIMULA ANG REBOLUZYON.",
    dossierBtn: "Basahin ang Buong Kwento →",
    modesEyebrow: "// Game Modes",
    modesTitle: "Dalawang paraan para lumaban",
    modesDesc:
      "Piliin ang laban mo — harapin ang walang katapusang alon ng zombie, o talunin ang lahat ng ibang survivor sa lungsod.",
    modes: [
      {
        title: "Wave Survival",
        image: "/mode-survival.jpg",
        description:
          "Lumaban sa tumitinding rounds ng mga zombie. Bawat wave ay mas malakas, mas mabilis, at mas delikado — hanggang kailan ka tatagal?",
        tag: "ZombieSpawner + RoundManager",
      },
      {
        title: "Battle Royale",
        image: "/mode-battleroyale.jpg",
        description:
          "Hindi ka nag-iisa sa patay na lungsod. May ibang survivor na naghahanap ng parehong loot — at ikaw ang target nila. Ang huling matira ang panalo.",
        tag: "RivalSurvivorSpawner + BattleRoyaleHUD",
      },
    ],
    featuresEyebrow: "// Features",
    featuresTitle: "Dinisenyo para sa matinding tensyon",
    featuresDesc:
      "Bawat sistema ay ginawa sa isang tanong: ano ang mangyayari kapag sabay-sabay nagkagulo ang lahat?",
    features: [
      {
        title: "Third-Person Combat",
        description:
          "Kontrolin ang sundalo gamit ang full third-person camera rig, character movement, at weapon HUD na real-time ang pagsubaybay sa firepower.",
        tag: "PlayerController + ThirdPersonCamera",
      },
      {
        title: "Zombie Wave Survival",
        description:
          "Walang katapusang rounds ng undead. Pinapanatili ng pooled zombie spawner at round manager ang pressure sa 20 spawn points sa lungsod.",
        tag: "ZombieSpawner + RoundManager",
      },
      {
        title: "Battle Royale Mode",
        description:
          "Hindi ka nag-iisa. May mga rival survivor na naghahanap ng parehong loot — at ikaw. Ang huling buhay ang panalo.",
        tag: "RivalSurvivorSpawner + BattleRoyaleHUD",
      },
      {
        title: "Loot & Scavenge",
        description:
          "Bawat bahay ay sugal. Nagkakalat ang dynamic loot spawner ng mga baril, bala, at supply sa loob ng mga gusali.",
        tag: "HouseLootSpawner",
      },
      {
        title: "Surprise Encounters",
        description:
          "May 67 ambush zones kaya walang tunay na ligtas na lugar. Maling liko lang at sasalubungin ka ng panganib.",
        tag: "SurpriseZombieManager",
      },
      {
        title: "Tactical Minimap",
        description:
          "Live overhead view mula sa minimap camera para makita ang mga banta, makapagplano ng ruta, at hindi ma-corner.",
        tag: "MinimapCamera + Canvas UI",
      },
    ],
    survivorsEyebrow: "// Survivors",
    survivorsTitle: "Piliin ang survivor mo",
    survivorsDesc:
      "Tatlong klase. Tatlong estilo ng laban. Piliin kung alin ang pinakamatagal kang pananatilihing buhay.",
    survivors: [
      {
        name: "Soldier",
        role: "Assault",
        image: "/portrait-soldier.png",
        description:
          "Ang pangunahing sundalo (Pilo). May gas mask at rifle na ginawa para sa matagalang bakbakan sa frontline.",
      },
      {
        name: "Recon",
        role: "Scout",
        image: "/portrait-recon.png",
        description:
          "Naka-hood, naka-goggles, at mabilis kumilos. Nakakakita ng ambush bago pa ito mangyari at mabilis mag-loot.",
      },
      {
        name: "Cyber",
        role: "Heavy",
        image: "/portrait-cyber.png",
        description:
          "Eksperimental na powered armor mula sa mismong lab ng COMPLIANCE-7. Mas mabagal pero napakahirap pabagsakin.",
      },
    ],
    mutantsEyebrow: "// Mutants",
    mutantsTitle: "Kilalanin ang mga mutant boss",
    mutantsDesc:
      "Warm-up lang ang mga normal na infected. Simula Round 2, apat na malalaking mutant strain ang gagala sa kalsada — may malaking HP, mabigat na hampas, at malaking bounty.",
    mutants: [
      {
        name: "Mutant Brute",
        tier: "Heavy Boss",
        hp: "480 HP",
        dmg: "32 DMG",
        image: "/enemies/mutant-brute.png",
        description:
          "Matigas at walang tigil. Kayang tiisin ang maliliit na bala at mabilis lumapit gamit ang mabibigat na hakbang.",
      },
      {
        name: "Mutant Tank",
        tier: "Toxic Boss",
        hp: "500 HP",
        dmg: "34 DMG",
        image: "/enemies/mutant-tank.png",
        description:
          "May nakalalasong kemikal at makapal na balat. Isang buong magazine ang kailangan — asintahin ang ulo o gumamit ng sniper.",
      },
      {
        name: "Mutant Crusher",
        tier: "Crimson Boss",
        hp: "520 HP",
        dmg: "35 DMG",
        image: "/enemies/mutant-crusher.png",
        description:
          "Nagliliwanag ang pulang ugat dahil sa blue crystal overdose. Mas mahaba ang abot at mabagsik ang overhead smash.",
      },
      {
        name: "Apex Mutant",
        tier: "Apex Boss",
        hp: "560 HP",
        dmg: "38 DMG",
        image: "/enemies/mutant-apex.png",
        description:
          "Subject 001 mula sa lab. Pinakamalakas, pinakamataas ang HP, pinakamasakit humampas, at pinakamalaki ang pabuya.",
      },
    ],
    worldEyebrow: "// The World",
    worldTitle: "Isang lungsod sa Pilipinas, matapos ang pagbagsak",
    worldDesc:
      "Nagsimula ang outbreak sa downtown at hindi na napigilan. Ang natira ay pamilyar na mga bahay, bakanteng kalsada, at baybaying wala nang lumalangoy.",
    worldCaption: "In-game: PhilippineCityScene",
    world: [
      {
        name: "Philippine City",
        detail:
          "Gawang-kamay na urban map — mga bahay, kalsada, at props na hango sa totoong kalye ng Pilipinas.",
      },
      {
        name: "Coastal Terrain",
        detail:
          "Malawak na lupain na nakaharap sa dagat, may mga puno at bato na humuhubog sa bawat laban.",
      },
      {
        name: "Living Streets",
        detail:
          "Mga props sa kalsada at ticket machine na nagpaparamdam na buhay ang lungsod — bago ito namatay.",
      },
    ],
    techEyebrow: "// Under the Hood",
    techTitle: "Pinapatakbo ng modernong Unity",
    roadmapEyebrow: "// Roadmap",
    roadmapTitle: "Ano ang susunod sa ReboluZyon",
    roadmapDesc:
      "Hindi pa tapos ang laban — at tuloy-tuloy din ang development. Ito ang mga susunod na dagdag.",
    inDevelopment: [
      {
        title: "Friendly Fire",
        badge: "Ginagawa Pa",
        description:
          "Mas seryoso ang squad battle. Ang ligaw na bala ay tatama sa kakampi — i-on para sa hardcore rules, o i-off para sa casual run.",
      },
      {
        title: "Betrayal System",
        badge: "Ginagawa Pa",
        description:
          "Pansamantala lang ang tiwala. Kahit may kasunduan na, puwedeng kanselahin ng sinuman ang pact at balikan ang sariling squad sa gitna ng laban.",
      },
    ],
    horizonEyebrow: "// On the Horizon",
    onTheHorizon: [
      {
        title: "Corrupt Elite Bosses",
        description:
          "Mga nag-mutate na dating opisyal na ginawang mini-boss, nagbabantay ng nakaw na loot sa loob ng government buildings.",
      },
      {
        title: "Faction Standing",
        description:
          "Mga Rebelde vs. Gov't Remnants. Ang pagbawi sa mga distrito ay nagbubukas ng ligtas na ruta, vendor, at reinforcements.",
      },
      {
        title: "Jeepney War-Rig",
        description:
          "Sumakay sa armored jeepney kasama ang buong squad para tumawid sa lungsod — mabagal, maingay, at hindi mapigilan.",
      },
      {
        title: "Safehouse Building",
        description:
          "Patibayin ang bahay sa pagitan ng waves: gumawa ng barikada, maglagay ng bitag, at lumaban kapag natunton kayo ng horde.",
      },
      {
        title: "Habagat Season",
        description:
          "Malalakas na bagyo at blackout nights. Kapag namatay ang ilaw, mas agresibo ang horde at ang mga rival survivor.",
      },
      {
        title: "Radio Propaganda Towers",
        description:
          "Kunin ang broadcast towers para makita ang intel sa mapa, i-jam ang comms ng kalaban, o tawagin ang mga NPC survivor.",
      },
    ],
    downloadEyebrow: "// Download",
    downloadTitle: "Kunin ang REBOLUZYON para sa Windows",
    downloadDesc:
      "Libreng laruin · Version 0.1.3. Piliin ang installer — agad magsisimula ang download, walang redirect.",
    recommended: "RECOMMENDED",
    portable: "PORTABLE",
    exeDesc:
      "One-click installer — inaayos agad ang laro at shortcuts para sa iyo.",
    exeAction: "↓ I-download ang installer",
    zipDesc:
      "Portable build — i-extract kahit saan at laruin agad, hindi kailangan mag-install.",
    zipAction: "↓ I-download ang zip",
    sysReqEyebrow: "// System Requirements",
    sysReqNote:
      "Kaya ng integrated graphics (Intel Iris Xe / Radeon Vega) sa Low settings — object-pooled at throttled ang zombie AI. Isaksak ang laptop para sa buong GPU clock.",
    itchPrefix: "Direktang naka-host sa ",
    itchSuffix: " — i-follow ang dev, i-rate ang laro, at mag-iwan ng feedback.",
    ctaTitle1: "Handa ka na bang ",
    ctaTitle2: "mabuhay",
    ctaDesc:
      "Hindi naghihintay ang horde. Kunin ang gamit mo, bantayan ang likod mo, at tingnan kung ilang rounds ka tatagal.",
    ctaBtn: "I-download ang REBOLUZYON",
  },
  en: {
    heroBadge: "ReboluZyon · 2036 · A Unity 6 Survival Experience",
    heroTitle1: "The city fell.",
    heroTitle2: "You didn't.",
    heroLead:
      "REBOLUZYON drops you into a dead Philippine city crawling with the undead. Fight through escalating waves, scavenge what the fallen left behind, and outgun rival survivors to be the last one standing.",
    heroDownload: "Download for Windows",
    heroExplore: "Explore the Game",
    heroMeta: "Free · Windows · v0.1.3 — instant download, no redirect",
    scroll: "Scroll",
    stats: [
      { value: "Unity 6", label: "Game Engine" },
      { value: "20", label: "Zombie Spawn Points" },
      { value: "67", label: "Surprise Ambush Zones" },
      { value: "2", label: "Game Modes" },
    ],
    dossierEyebrow: "// Classified Dossier",
    dossierTitle1: "Year 2036.",
    dossierTitle2: "The nation fell.",
    dossierSub:
      "Corruption funded the experiment. The experiment ended the world. This is how it happened.",
    photo1Caption: "Recovered photo — downtown sector, day 3 of the collapse",
    photo2Caption: "Recovered photo — evacuation route, day 1",
    caseFileLabel: "CASE FILE: PROYEKTO BIGAS",
    dossierP1:
      "Before the undead walked the streets, the Philippines was drowning in corruption — ghost flood control, fake projects, kickbacks, vote buying, and political dynasties. Every time a scandal broke, the Palace handed out relief aid to bury the headlines — until it stopped working.",
    dossierP2a: "In 2034, a secret offer arrived from the United States: ",
    dossierP2b:
      ", a compound built to numb anger and enforce obedience. ",
    dossierP2c:
      " signed the deal in exchange for billions in aid and weapons. They mixed it into rice, medicine, and ",
    dossierP2d: ' under "Ayuda Para sa Bayan."',
    dossierQuote:
      '"It isn\'t medicine if you can\'t tell people what\'s inside." — VP Sarita',
    dossierP3a: "",
    dossierP3b:
      " was the only one who refused — so she was humiliated, defunded, and blamed before the public. When the nation overdosed on the aid and the government collapsed in seven days, she sent an encrypted message to her brother ",
    dossierP3c: " — a former soldier who never touched the relief goods.",
    dossierEnd: "HERE BEGINS THE REVOLUTION.",
    dossierBtn: "Read Full Story →",
    modesEyebrow: "// Game Modes",
    modesTitle: "Two ways to die trying",
    modesDesc:
      "Pick your poison — hold out against the endless horde, or outlast every other survivor left in the city.",
    modes: [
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
    ],
    featuresEyebrow: "// Features",
    featuresTitle: "Built to keep you on the edge",
    featuresDesc:
      "Every system is designed around one question: what happens when everything goes wrong at once?",
    features: [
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
    ],
    survivorsEyebrow: "// Survivors",
    survivorsTitle: "Choose your survivor",
    survivorsDesc:
      "Three classes. Three ways to fight. Pick the one that keeps you breathing longest.",
    survivors: [
      {
        name: "Soldier",
        role: "Assault",
        image: "/portrait-soldier.png",
        description:
          "The standard-issue survivor (Pilo). A gas-masked rifleman built for sustained frontline combat — the first face the horde learns to fear.",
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
          "Experimental powered armor forged inside the COMPLIANCE-7 lab. Slower, louder, and nearly impossible to put down.",
      },
    ],
    mutantsEyebrow: "// Mutants",
    mutantsTitle: "Meet the mutant bosses",
    mutantsDesc:
      "Regular infected are just the warmup. Starting Round 2, four towering mutant strains stalk the open streets — each with a massive health pool, heavy smash attacks, and a huge cash bounty.",
    mutants: [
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
          "Veins glowing from blue crystal overdose. Longer reach and brutal overhead smashes that punish anyone caught cornered.",
      },
      {
        name: "Apex Mutant",
        tier: "Apex Boss",
        hp: "560 HP",
        dmg: "38 DMG",
        image: "/enemies/mutant-apex.png",
        description:
          "Subject 001 from the lab. Pale, towering, and jaw-split — highest health, hardest hit, biggest bounty.",
      },
    ],
    worldEyebrow: "// The World",
    worldTitle: "A Philippine city, after the fall",
    worldDesc:
      "The outbreak started downtown and never stopped spreading. What's left is a hauntingly familiar sprawl of houses, empty streets, and a coastline nobody swims in anymore.",
    worldCaption: "In-game: PhilippineCityScene",
    world: [
      {
        name: "Philippine City",
        detail:
          "A handcrafted urban environment — houses, roads, and props inspired by real Philippine streets.",
      },
      {
        name: "Coastal Terrain",
        detail:
          "Expansive terrain meets ocean water boundaries, with trees and rocks shaping every sightline.",
      },
      {
        name: "Living Streets",
        detail:
          "Road props and ticket machines line the streets, making the city feel lived-in — before it died.",
      },
    ],
    techEyebrow: "// Under the Hood",
    techTitle: "Powered by modern Unity",
    roadmapEyebrow: "// Roadmap",
    roadmapTitle: "What's coming to the reboluzyon",
    roadmapDesc:
      "The fight isn't over — and neither is development. Here's what's next.",
    inDevelopment: [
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
    ],
    horizonEyebrow: "// On the Horizon",
    onTheHorizon: [
      {
        title: "Corrupt Elite Bosses",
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
    ],
    downloadEyebrow: "// Download",
    downloadTitle: "Get REBOLUZYON for Windows",
    downloadDesc:
      "Free to play · Version 0.1.3. Pick your installer — the download starts instantly, no itch.io redirect needed.",
    recommended: "RECOMMENDED",
    portable: "PORTABLE",
    exeDesc: "One-click installer — sets up the game and shortcuts for you.",
    exeAction: "↓ Download installer",
    zipDesc:
      "Portable build — extract anywhere and run, no install required.",
    zipAction: "↓ Download zip",
    sysReqEyebrow: "// System Requirements",
    sysReqNote:
      "Integrated graphics (Intel Iris Xe / Radeon Vega) can run the game on Low — the zombie AI is object-pooled and throttled, so the GPU is usually the bottleneck. Plug in your laptop for full GPU clocks.",
    itchPrefix: "Serving files directly from ",
    itchSuffix: " — follow the dev, rate the game, leave feedback.",
    ctaTitle1: "Ready to ",
    ctaTitle2: "survive",
    ctaDesc:
      "The horde doesn't wait. Grab your gear, check your corners, and see how many rounds you can last.",
    ctaBtn: "Download REBOLUZYON",
  },
} as const;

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

export function HomeContent() {
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <main id="top" className="flex-1">
      {/* Hero */}
      <section className="grid-bg relative overflow-hidden pt-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgb(251_146_60/0.08),transparent_60%)]" />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <Image
            src={heroCrest}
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
            {t.heroBadge}
          </p>
          <h1 className="max-w-4xl text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            {t.heroTitle1}
            <br />
            <span className="text-ember text-glow">{t.heroTitle2}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            {t.heroLead}
          </p>
          <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href="/api/download?file=exe"
              className="btn rounded-md bg-ember px-8 py-3.5 text-sm font-semibold text-black [--btn-corner:rgb(0_0_0/0.55)] hover:bg-ember-dim"
            >
              {t.heroDownload}
            </a>
            <a
              href="#features"
              className="btn rounded-md border border-border px-8 py-3.5 text-sm font-semibold text-foreground hover:border-ember hover:text-ember"
            >
              {t.heroExplore}
            </a>
          </div>
          <p className="mt-3 font-mono text-xs text-muted">{t.heroMeta}</p>
          <a
            href="#story"
            aria-label="Scroll down"
            className="mt-14 flex flex-col items-center gap-1 text-ember/70 transition-colors hover:text-ember"
          >
            <span className="font-mono text-[10px] tracking-widest uppercase">
              {t.scroll}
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
            {t.stats.map((s, i) => (
              <div
                key={s.label}
                className="px-4 py-6 text-center sm:py-8"
                data-aos="fade-up"
                data-aos-delay={i * 100}
              >
                <div className="font-mono text-2xl font-bold text-ember sm:text-3xl">
                  {s.value}
                </div>
                <div className="mt-1 text-xs text-muted sm:text-sm">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story / Dossier */}
      <section id="story" className="border-b border-border/60">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="grid items-start gap-10 lg:grid-cols-5 lg:gap-16">
            <div className="lg:col-span-2" data-aos="fade-right">
              <p className="font-mono text-xs tracking-widest text-blood uppercase">
                {t.dossierEyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                {t.dossierTitle1}
                <br />
                {t.dossierTitle2}
              </h2>
              <p className="mt-4 leading-7 text-muted">{t.dossierSub}</p>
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
                    {t.photo1Caption}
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
                    {t.photo2Caption}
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
                  {t.caseFileLabel}
                </p>
                <div className="mt-5 space-y-4 text-sm leading-7 text-muted sm:text-base sm:leading-8">
                  <p>{t.dossierP1}</p>
                  <p>
                    {t.dossierP2a}
                    <span className="font-mono font-semibold text-foreground">
                      COMPLIANCE-7
                    </span>
                    {t.dossierP2b}
                    <span className="font-semibold text-foreground">
                      Pangulong BonBonZ
                    </span>
                    {t.dossierP2c}
                    <span className="font-semibold text-foreground">
                      blue crystal
                    </span>
                    {t.dossierP2d}
                  </p>
                  <blockquote className="border-l-4 border-blood pl-4 font-mono text-base font-bold tracking-wide text-foreground sm:text-lg">
                    {t.dossierQuote}
                  </blockquote>
                  <p>
                    {t.dossierP3a}
                    <span className="font-semibold text-foreground">
                      VP Sarita
                    </span>
                    {t.dossierP3b}
                    <span className="font-semibold text-ember">Pilo</span>
                    {t.dossierP3c}
                  </p>
                  <p className="pt-2 font-mono text-lg font-bold tracking-wide text-ember text-glow sm:text-xl">
                    {t.dossierEnd}
                  </p>
                  <div className="pt-3">
                    <Link
                      href="/story"
                      transitionTypes={["nav-forward"]}
                      className="btn inline-flex items-center gap-2 rounded-md border border-ember/60 bg-ember/10 px-5 py-2.5 text-sm font-semibold text-ember hover:bg-ember hover:text-black"
                    >
                      {t.dossierBtn}
                    </Link>
                  </div>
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
            {t.modesEyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            {t.modesTitle}
          </h2>
          <p className="mt-4 text-muted">{t.modesDesc}</p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:gap-6">
          {t.modes.map((m, i) => (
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
                  <h3 className="text-xl font-semibold sm:text-2xl">
                    {m.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-6 text-muted">
                    {m.description}
                  </p>
                  <p className="mt-3 font-mono text-xs text-ember/80">
                    {m.tag}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
      >
        <div className="max-w-2xl" data-aos="fade-up">
          <p className="font-mono text-xs tracking-widest text-ember uppercase">
            {t.featuresEyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            {t.featuresTitle}
          </h2>
          <p className="mt-4 text-muted">{t.featuresDesc}</p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {t.features.map((f, i) => (
            <article
              key={f.title}
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              <div className="card card-plain h-full rounded-xl border border-border bg-surface p-6">
                <div className="card-bar mb-4 h-1 w-10 rounded bg-ember/70" />
                <h3 className="text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {f.description}
                </p>
                <p className="mt-4 font-mono text-xs text-ember/70">{f.tag}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Survivors */}
      <section
        id="survivors"
        className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
      >
        <div className="max-w-2xl" data-aos="fade-up">
          <p className="font-mono text-xs tracking-widest text-ember uppercase">
            {t.survivorsEyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            {t.survivorsTitle}
          </h2>
          <p className="mt-4 text-muted">{t.survivorsDesc}</p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {t.survivors.map((s, i) => (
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
      <section
        id="mutants"
        className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-28"
      >
        <div className="max-w-2xl" data-aos="fade-up">
          <p className="font-mono text-xs tracking-widest text-blood uppercase">
            {t.mutantsEyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            {t.mutantsTitle}
          </h2>
          <p className="mt-4 text-muted">{t.mutantsDesc}</p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {t.mutants.map((m, i) => (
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
      <section
        id="world"
        className="border-y border-border/60 bg-surface/40"
      >
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div data-aos="fade-right">
              <p className="font-mono text-xs tracking-widest text-ember uppercase">
                {t.worldEyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                {t.worldTitle}
              </h2>
              <p className="mt-4 leading-7 text-muted">{t.worldDesc}</p>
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
                {t.worldCaption}
              </p>
            </div>
            <div className="flex flex-col gap-4">
              {t.world.map((w, i) => (
                <div
                  key={w.name}
                  className="rounded-xl border border-border bg-surface p-5"
                  data-aos="fade-left"
                  data-aos-delay={i * 100}
                >
                  <h3 className="font-semibold text-ember">{w.name}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-muted">
                    {w.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tech */}
      <section
        id="tech"
        className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
      >
        <div className="max-w-2xl" data-aos="fade-up">
          <p className="font-mono text-xs tracking-widest text-ember uppercase">
            {t.techEyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            {t.techTitle}
          </h2>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          {tech.map((item, i) => (
            <span
              key={item}
              className="rounded-full border border-border bg-surface px-4 py-2 font-mono text-xs text-muted sm:text-sm"
              data-aos="fade-up"
              data-aos-delay={i * 60}
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* Roadmap */}
      <section
        id="roadmap"
        className="border-t border-border/60 bg-surface/40"
      >
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="max-w-2xl" data-aos="fade-up">
            <p className="font-mono text-xs tracking-widest text-ember uppercase">
              {t.roadmapEyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              {t.roadmapTitle}
            </h2>
            <p className="mt-4 text-muted">{t.roadmapDesc}</p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:gap-6">
            {t.inDevelopment.map((f, i) => (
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
            {t.horizonEyebrow}
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {t.onTheHorizon.map((f, i) => (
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
      <section
        id="download"
        className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
      >
        <div className="mx-auto max-w-2xl text-center" data-aos="fade-up">
          <p className="font-mono text-xs tracking-widest text-ember uppercase">
            {t.downloadEyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            {t.downloadTitle}
          </h2>
          <p className="mt-4 text-muted">{t.downloadDesc}</p>
        </div>

        <div className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-2 lg:gap-6">
          <div data-aos="fade-right">
            <a
              href="/api/download?file=exe"
              className="card block rounded-xl border border-ember/40 bg-surface p-6"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-ember px-3 py-1 font-mono text-xs font-bold text-black">
                  {t.recommended}
                </span>
                <span className="font-mono text-xs text-muted">634 MB</span>
              </div>
              <h3 className="card-title mt-4 text-lg font-semibold">
                ReboluZyonSetup.exe
              </h3>
              <p className="mt-1.5 text-sm leading-6 text-muted">
                {t.exeDesc}
              </p>
              <p className="mt-4 font-mono text-xs text-ember">{t.exeAction}</p>
            </a>
          </div>

          <div data-aos="fade-left">
            <a
              href="/api/download?file=zip"
              className="card block rounded-xl border border-border bg-surface p-6"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted">
                  {t.portable}
                </span>
                <span className="font-mono text-xs text-muted">746 MB</span>
              </div>
              <h3 className="card-title mt-4 text-lg font-semibold">
                zombiegame-windows.zip
              </h3>
              <p className="mt-1.5 text-sm leading-6 text-muted">
                {t.zipDesc}
              </p>
              <p className="mt-4 font-mono text-xs text-ember">{t.zipAction}</p>
            </a>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-4xl" data-aos="fade-up">
          <p className="text-center font-mono text-xs tracking-widest text-ember uppercase">
            {t.sysReqEyebrow}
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
                    className={
                      ti > 0 ? "mt-6 border-t border-border/60 pt-5" : "mt-4"
                    }
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-widest uppercase ${
                          tier.name === "Recommended"
                            ? "border border-ember/40 bg-ember/15 text-ember"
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
          <p className="mt-4 text-center text-xs text-muted">{t.sysReqNote}</p>
        </div>

        <p className="mt-8 text-center text-xs text-muted">
          {t.itchPrefix}
          <a
            href="https://franco0354.itch.io/reboluzyon"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ember underline-offset-4 hover:underline"
          >
            itch.io
          </a>
          {t.itchSuffix}
        </p>
      </section>

      {/* CTA */}
      <section className="grid-bg relative overflow-hidden border-t border-border/60">
        <div
          className="relative mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 sm:py-28"
          data-aos="zoom-in"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {t.ctaTitle1}
            <span className="text-blood">{t.ctaTitle2}</span>?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">{t.ctaDesc}</p>
          <a
            href="#download"
            className="btn mt-8 inline-block rounded-md bg-ember px-8 py-3.5 text-sm font-semibold text-black [--btn-corner:rgb(0_0_0/0.55)] hover:bg-ember-dim"
          >
            {t.ctaBtn}
          </a>
        </div>
      </section>
    </main>
  );
}
