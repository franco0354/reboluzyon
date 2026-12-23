"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";
import heroCrest from "@/public/reboluzyon-crest.png";

const content = {
  fil: {
    heroBadge: "ReboluZyon · 2036 · Unity 6 Survival & Online Multiplayer",
    heroTitle1: "Bumagsak ang lungsod.",
    heroTitle2: "Ikaw, hindi.",
    heroLead:
      "Dinadala ka ng REBOLUZYON sa Lungsod ng Silangan at Flooded Village — mga patay na sektor sa kathang-isip na Republika ng Luzania. Lumaban sa tumitinding alon ng zombie at Blood Moon, mag-scavenge ng mga gamit, at harapin ang mga rival survivor sa Solo, Duo, o Alliance Mode.",
    heroDownload: "I-download para sa Windows",
    heroExplore: "Tuklasin ang Laro",
    heroMeta: "Libre · Windows · v0.1.23 — may built-in auto-updater, walang redirect",
    scroll: "Scroll",
    stats: [
      { value: "Unity 6", label: "Game Engine" },
      { value: "5", label: "Playable Operatives" },
      { value: "2", label: "Playable Maps" },
      { value: "4", label: "Game Modes" },
    ],
    dossierEyebrow: "// Classified Dossier",
    dossierTitle1: "Taong 2036.",
    dossierTitle2: "Bumagsak ang bayan.",
    dossierSub:
      "Kasakiman ng korporasyon ang nagpondo sa eksperimento. Ang eksperimento ang nagpabagsak sa lungsod. Ito ang kathang-isip na kwento ng pagbagsak.",
    photo1Caption: "Recovered photo — downtown sector, day 3 of the collapse",
    photo2Caption: "Recovered photo — evacuation route, day 1",
    caseFileLabel: "CASE FILE: PROYEKTO BIGAS",
    dossierP1:
      "Bago nagkaroon ng mga zombie, matagal nang kontrolado ng Luzania Civil Relief Directorate (CRD) ang rasyon at imprastraktura sa Republika ng Luzania — mga shell clinic, monopolyo sa kontrata, at pilit na ration cards. Tuwing may reklamo, nagbabato ang Direktorado ng ayuda para patahimikin ang mga distrito — hanggang sa hindi na ito gumana.",
    dossierP2a: "Noong 2034, dumating ang lihim na alok mula sa Helios Bio-Logistics: ang ",
    dossierP2b:
      ", isang synthetic neuro-suppressant na pampamanhid ng galit at pampasunod sa tao. Pumirma si ",
    dossierP2c:
      " kapalit ng bilyun-bilyong kredito at armored gear. Isinama nila ito sa bigas, gamot, at ",
    dossierP2d: ' sa ilalim ng "Ayuda Para sa Bayan."',
    dossierQuote:
      '"Hindi gamot ang hindi mo masasabi kung ano ang laman." — Dr. Lira Vergara',
    dossierP3a: "Si ",
    dossierP3b:
      " lang ang tumutol — kaya tinanggalan siya ng lisensya, pinutulan ng pondo ang lab niya, at pinagbintangan ng sabotahe. Nang mag-overdose ang mga tao sa rasyon at bumagsak ang Lungsod ng Silangan sa loob ng pitong araw, nagpadala siya ng naka-encrypt na mensahe sa kapatid niyang si ",
    dossierP3c: " — isang dating rescue trooper na hindi kailanman kumain ng rasyon ng CRD.",
    dossierDisclaimer:
      "Kathang-isip lamang. Lahat ng tauhan, korporasyon, bansa, at pangyayari ay imbento para sa laro.",
    dossierEnd: "DITO NAGSISIMULA ANG REBOLUZYON.",
    dossierBtn: "Basahin ang Buong Kwento →",
    modesEyebrow: "// Game Modes",
    modesTitle: "Apat na paraan para lumaban",
    modesDesc:
      "Harapin ang walang katapusang horde sa Survival, makipag-agawan sa AI Battle Royale, sumabak sa Online Multiplayer & Alliance Mode, o mag-ensayo sa Practice Range.",
    modes: [
      {
        title: "Wave Survival",
        image: "/mode-survival.jpg",
        description:
          "Lumaban sa tumitinding rounds ng undead na may Day/Night cycle, Blood Moon events, breakable window barricades, at Subject 001 Boss Waves tuwing ika-5 round.",
        tag: "Solo Survival · Day/Night · Blood Moon",
      },
      {
        title: "AI Battle Royale",
        image: "/mode-battleroyale.jpg",
        description:
          "Hindi ka nag-iisa sa patay na lungsod. Lumiliit ang 5-phase Toxic Fog Safe Zone habang naghahanap ng loot at nagbabarilan ang mga rival AI survivor. Huling matira ang panalo.",
        tag: "SafeZoneManager · RivalSurvivorAI · Death Loot",
      },
      {
        title: "Online Multiplayer & Alliance",
        image: "/map-philippine-city.png",
        description:
          "Hanggang 8 players online sa Solo, Duo, o Alliance Mode. Makipag-team-up sa gitna ng laban — o tahimik na magtaksil. May Betrayed Pass counter-shield, Vivox voice chat, at TEAM/ALL text chat.",
        tag: "Netcode · Solo / Duo / Alliance · Vivox Voice",
      },
      {
        title: "Practice Range & Test Room",
        image: "/story-outbreak.jpg",
        description:
          "23-step interactive tutorial na may live pointer guides para sanayin ang baril, scope, at throwables — plus Private Sandbox Test Room para subukan ang armas, skins, at mutants.",
        tag: "23-Step Tutorial · Sandbox Armory [P]",
      },
    ],
    featuresEyebrow: "// Features",
    featuresTitle: "Dinisenyo para sa matinding tensyon",
    featuresDesc:
      "Mula TPP/FPP combat at Blood Moon hanggang online betrayal at 3D gun skins — lahat ng sistema ay sabay-sabay na susubok sa iyo.",
    features: [
      {
        title: "Dual Perspective (TPP / FPP)",
        description:
          "Magpalit anumang oras sa pagitan ng Third-Person at First-Person ([V]) na may weapon hand IK, 3 stances, tactical compass, at interactive full map ([M]) na may waypoints.",
        tag: "PlayerController + ThirdPersonCamera",
      },
      {
        title: "Day / Night & Blood Moon",
        description:
          "Mula Day at Dusk patungong Night (1.5× Cash) at Blood Moon tuwing ika-2 gabi (2.5× Cash, enraged horde, 100% mutant gear drops, at Dawn Survival Cache).",
        tag: "NightAtmosphereManager + NightLootDrop",
      },
      {
        title: "Online Alliance, Betrayal & Voice",
        description:
          "Mag-squad sa Solo, Duo, o Alliance Mode. Bumuo ng kasunduan sa laban, magtaksil nang walang abiso, o magbaon ng Betrayed Pass (15s immunity). May Vivox ALL/TEAM voice chat.",
        tag: "AllianceManager + Vivox Voice Chat",
      },
      {
        title: "50-Tier Battle Pass & Armory",
        description:
          "Umangat sa Season 1: Outbreak Pass na may 10 Mystery Supply Boxes, 6-tier Rarity Cards, 10-stat Weapon Upgrades, 95 Medals, Daily Quests, at 17-tier Ranked Ladder.",
        tag: "BattlePassData + WeaponUpgradeData",
      },
      {
        title: "50+ 3D Gun Skins & VIP Flame Aura",
        description:
          "14 base weapons na unlocked agad, 50+ custom 3D gun skins (Standard hanggang Mythic) na may custom URP VIP edge-fire aura, 4 backpack skins, 5 throwables, at 7 bomb skins.",
        tag: "WeaponSkinData + VipWeaponAuraVfx",
      },
      {
        title: "Signed Auto-Updater & Cloud Sync",
        description:
          "ECDSA-signed HDiffPatch delta updates na nag-a-update diretso sa loob ng laro, may Unity Cloud Save, Google/Facebook sign-in, friends, at global leaderboards.",
        tag: "ReboluZyonUpdater + UGS Cloud Save",
      },
    ],
    survivorsEyebrow: "// Playable Operatives",
    survivorsTitle: "Piliin ang operative mo",
    survivorsDesc:
      "Limang playable operative na may sari-sariling karakter, gear, at presyo sa Armory Shop — plus rotating 7-day exclusive remote operatives sa Weekly Rewards.",
    survivors: [
      {
        name: "Soldier",
        role: "SWAT Tactical Operator",
        price: "DEFAULT · FREE",
        image: "/portrait-soldier.png",
        description:
          "Standard-issue gas-masked SWAT operator na may balanseng combat gear. Handa sa unang salang sa frontline ng outbreak.",
      },
      {
        name: "Kael",
        role: "Standing Guard · Frontline Sentinel",
        price: "$15,000",
        image: "/portrait-kael.png",
        description:
          "Si Kael Vergara — dating coastal rescue at tactical trooper na umalis sa CRD Security Corps. Sanay sa matagalang bakbakan sa frontline.",
      },
      {
        name: "Lira",
        role: "Ivory Elegance · Agile Recon",
        price: "$12,000",
        image: "/portrait-lira.png",
        description:
          "Si Dr. Lira Vergara — ang nag-iisang bio-safety auditor na tumutol sa COMPLIANCE-7. Mabilis kumilos at eksperto sa pag-ikot sa mga bumagsak na sektor.",
      },
      {
        name: "Rael",
        role: "White Space · Precision Strike",
        price: "$7,500",
        image: "/portrait-rael.png",
        description:
          "Si Director Rael Montoya — dating pinuno ng Civil Relief Directorate. Kalkulado, malamig magdesisyon, at nakatuon sa precision strike.",
      },
      {
        name: "Survivor",
        role: "Tactical Survivor · Field Specialist",
        price: "$18,000",
        image: "/portrait-survivor.png",
        description:
          "Beteranong wasteland field specialist na naka-shemagh, plate carrier, at tactical radio. Dinisenyo para sa matagalang survival at scavenging.",
      },
    ],
    mutantsEyebrow: "// Mutants & Threats",
    mutantsTitle: "Kilalanin ang mga mutant boss",
    mutantsDesc:
      "Warm-up lang ang mga normal na infected. Simula Round 2, may mga malalaking mutant boss na may special abilities — at tuwing ika-5 round, papasok si Subject 001: Apex Mutant.",
    mutants: [
      {
        name: "Mutant Brute",
        tier: "Heavy Boss · Charge",
        hp: "480 HP",
        dmg: "32 DMG",
        image: "/enemies/mutant-brute.png",
        description:
          "Matigas at walang tigil. Gumagamit ng Heavy Charge na may malakas na knockback at kayang tiisin ang maliliit na bala.",
      },
      {
        name: "Mutant Tank",
        tier: "Toxic Boss · Acid Spit",
        hp: "500 HP",
        dmg: "34 DMG",
        image: "/enemies/mutant-tank.png",
        description:
          "May nakalalasong kemikal at bumubuga ng Acid Spit na nag-iiwan ng Toxic Cloud AoE hazard. Asintahin ang ulo o gumamit ng sniper.",
      },
      {
        name: "Mutant Crusher",
        tier: "Crimson Boss · Ground Slam",
        hp: "520 HP",
        dmg: "35 DMG",
        image: "/enemies/mutant-crusher.png",
        description:
          "Nagliliwanag ang pulang ugat dahil sa blue crystal overdose. May telegraphed Ground Slam shockwave na dumudurog sa na-corner.",
      },
      {
        name: "Apex Mutant",
        tier: "Subject 001 · Boss Wave",
        hp: "560+ HP",
        dmg: "38 DMG",
        image: "/enemies/mutant-apex.png",
        description:
          "Lumalabas tuwing Round 5, 10, 15 na may Boss Health Bar. Pinagsasama ang Ground Slam at Charge, nag-e-Enrage sa 40% HP, at nagda-drop ng Boss Loot.",
      },
    ],
    extraThreats: [
      {
        badge: "NEW MUTANT BOSS · 480 HP · 32 DMG",
        name: "Horror Stalker",
        detail:
          "Mabigat at nakakayanig na bagong mutant strain. Gumagamit ng parabolic Shadow Pounce leap na may landing shockwave, Nightmare Screech na nagpapabilis sa katabing zombies, at Necrotic Acid Spit.",
      },
      {
        badge: "PACK HUNTERS · 85–110 HP",
        name: "Grimfang Dog, Ghouls & Infected",
        detail:
          "Bukod sa Walkers at Runners (na puwedeng barilin sa binti para maging mabagal na crawler), humahabol na rin ang mabibilis na Grimfang Dogs sa mga kalsada at eskinita.",
      },
    ],
    worldEyebrow: "// The World",
    worldTitle: "Dalawang larangan ng survival",
    worldDesc:
      "Mula sa bagong-ayos na Pinoy barangay ng Lungsod ng Silangan hanggang sa maulap na baybayin ng Flooded Village — bawat mapa ay may interactive doors, Supply Machines, at 5-phase Toxic Fog.",
    worldCaption: "Philippine City — Lungsod ng Silangan (Urban Barangay Map)",
    world: [
      {
        name: "Philippine City (Lungsod ng Silangan)",
        detail:
          "Overhauled Pinoy barangay na may 62 grounded shanty houses, makikitid na eskinita, sari-sari stores, mga poste na may kawad ng kuryente, at interactive na pinto.",
      },
      {
        name: "Flooded Village",
        detail:
          "Maulap na post-apocalyptic coastal village na may mga kahoy na kabina, breakable window barricades, gubat, at lubog na baybayin.",
      },
      {
        name: "Dynamic Cycle & Toxic Fog",
        detail:
          "Sabay na umiikot ang Day/Dusk/Night/Blood Moon lighting, surprise ambush zones, at lumiliit na 5-phase Safe Zone na nagtatapos sa isang random Supply Machine.",
      },
    ],
    techEyebrow: "// Under the Hood",
    techTitle: "Pinapatakbo ng modernong Unity 6",
    roadmapEyebrow: "// Roadmap",
    roadmapTitle: "Ano ang susunod sa ReboluZyon",
    roadmapDesc:
      "Live na ang Alliance Mode, Silent Betrayal, Betrayed Pass, Blood Moon, 50-Tier Battle Pass, at 3D Gun Skins. Ito ang mga susunod na dagdag.",
    inDevelopment: [
      {
        title: "Directorate Enforcer Vaults",
        badge: "Susunod",
        description:
          "Mga selyadong CRD supply vault na binabantayan ng nag-mutate na bio-containment commanders at naglalaman ng high-tier loot at lore dossiers.",
      },
      {
        title: "Seasonal Events & Remote Drops",
        badge: "Tuloy-Tuloy",
        description:
          "Mga bagong rotating 7-day exclusive operatives (tulad ng Batik), seasonal Battle Pass chapters, at zero-patch remote R2 asset drops.",
      },
    ],
    horizonEyebrow: "// On the Horizon",
    onTheHorizon: [
      {
        title: "Faction Standing",
        description:
          "Mga Rebelde vs. CRD Remnants. Ang pagbawi sa mga distrito ay nagbubukas ng ligtas na ruta, vendor, at reinforcements.",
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
      {
        title: "Expanded Story Campaign",
        description:
          "Sundan ang naka-encrypt na signal ni Dr. Lira sa mga bagong sektor ng Republika ng Luzania upang ilantad ang Proyektong Bigas.",
      },
    ],
    downloadEyebrow: "// Download",
    downloadTitle: "Kunin ang REBOLUZYON para sa Windows",
    downloadDesc:
      "Libreng laruin · Version 0.1.23. Piliin ang installer — agad magsisimula ang download, at awtomatikong mag-u-update sa loob ng laro kapag may bagong patch.",
    recommended: "RECOMMENDED",
    portable: "PORTABLE",
    exeSize: "~231 MB",
    zipSize: "PORTABLE ZIP",
    exeDesc:
      "One-click installer — inaayos agad ang laro, shortcuts, at built-in signed auto-updater.",
    exeAction: "↓ I-download ang installer",
    zipDesc:
      "Portable build — i-extract kahit saan at laruin agad, hindi kailangan mag-install.",
    zipAction: "↓ I-download ang zip",
    sysReqEyebrow: "// System Requirements",
    sysReqNote:
      "Kaya ng integrated graphics (Intel Iris Xe / Radeon Vega) sa Low settings — object-pooled ang zombie AI at spatially culled ang mapa. Isaksak ang laptop para sa buong GPU clock.",
    itchPrefix: "Direktang naka-host sa ",
    itchSuffix: " — i-follow ang dev, i-rate ang laro, at mag-iwan ng feedback.",
    ctaTitle1: "Handa ka na bang ",
    ctaTitle2: "mabuhay",
    ctaDesc:
      "Hindi naghihintay ang horde. Piliin ang operative mo, bantayan ang kakampi mo, at tingnan kung ilang Blood Moon ka tatagal.",
    ctaBtn: "I-download ang REBOLUZYON",
  },
  en: {
    heroBadge: "ReboluZyon · 2036 · Unity 6 Survival & Online Multiplayer",
    heroTitle1: "The city fell.",
    heroTitle2: "You didn't.",
    heroLead:
      "REBOLUZYON drops you into Lungsod ng Silangan and Flooded Village — fallen sectors of the fictional Republic of Luzania. Fight escalating hordes through Day/Night & Blood Moon cycles, scavenge gear, and outlast rival survivors in Solo, Duo, or Alliance Mode.",
    heroDownload: "Download for Windows",
    heroExplore: "Explore the Game",
    heroMeta: "Free · Windows · v0.1.23 — built-in auto-updater, no redirect",
    scroll: "Scroll",
    stats: [
      { value: "Unity 6", label: "Game Engine" },
      { value: "5", label: "Playable Operatives" },
      { value: "2", label: "Playable Maps" },
      { value: "4", label: "Game Modes" },
    ],
    dossierEyebrow: "// Classified Dossier",
    dossierTitle1: "Year 2036.",
    dossierTitle2: "The city fell.",
    dossierSub:
      "Corporate greed funded the experiment. The experiment ended the city. Here is the fictional story of the collapse.",
    photo1Caption: "Recovered photo — downtown sector, day 3 of the collapse",
    photo2Caption: "Recovered photo — evacuation route, day 1",
    caseFileLabel: "CASE FILE: PROYEKTO BIGAS",
    dossierP1:
      "Before the undead walked the streets, the Luzania Civil Relief Directorate (CRD) tightly controlled rations and infrastructure across the Republic of Luzania — shell quarantine clinics, supply monopolies, and mandatory ration cards. Whenever unrest broke out, the Directorate flooded the districts with relief boxes to keep the peace — until it stopped working.",
    dossierP2a: "In 2034, a secret offer arrived from Helios Bio-Logistics: ",
    dossierP2b:
      ", a synthetic neuro-suppressant built to numb anger and enforce compliance. ",
    dossierP2c:
      " signed the contract in exchange for billions in credits and armored gear. They mixed it into rice, medicine, and ",
    dossierP2d: ' under "Ayuda Para sa Bayan."',
    dossierQuote:
      '"It isn\'t medicine if you can\'t tell people what\'s inside." — Dr. Lira Vergara',
    dossierP3a: "",
    dossierP3b:
      " was the only bio-safety auditor who refused clearance — so her license was revoked, her lab defunded, and she was accused of sabotage. When the districts overdosed on the rations and Lungsod ng Silangan collapsed in seven days, she sent an encrypted distress signal to her brother ",
    dossierP3c: " — a former rescue trooper who never touched CRD rations.",
    dossierDisclaimer:
      "Work of fiction. All characters, corporations, nations, and events are entirely fictional.",
    dossierEnd: "HERE BEGINS THE REVOLUTION.",
    dossierBtn: "Read Full Story →",
    modesEyebrow: "// Game Modes",
    modesTitle: "Four ways to fight",
    modesDesc:
      "Hold the line in Wave Survival, outlast rivals in AI Battle Royale, squad up (or betray) in Online Multiplayer & Alliance Mode, or drill in Practice Range.",
    modes: [
      {
        title: "Wave Survival",
        image: "/mode-survival.jpg",
        description:
          "Hold out against escalating rounds with a dynamic Day/Night cycle, Blood Moon events, breakable window barricades, and Subject 001 Boss Waves every 5th round.",
        tag: "Solo Survival · Day/Night · Blood Moon",
      },
      {
        title: "AI Battle Royale",
        image: "/mode-battleroyale.jpg",
        description:
          "You're not alone in the dead city. A 5-phase Toxic Fog Safe Zone closes in while rival AI survivors loot houses and hunt each other — and you. Last one standing wins.",
        tag: "SafeZoneManager · RivalSurvivorAI · Death Loot",
      },
      {
        title: "Online Multiplayer & Alliance",
        image: "/map-philippine-city.png",
        description:
          "Up to 8 players online across Solo, Duo, and Alliance Mode. Form mid-match pacts — or break them silently. Includes Betrayed Pass counter-shields, Vivox voice chat, and TEAM/ALL text chat.",
        tag: "Netcode · Solo / Duo / Alliance · Vivox Voice",
      },
      {
        title: "Practice Range & Test Room",
        image: "/story-outbreak.jpg",
        description:
          "Guided 23-step interactive tutorial with pointer cues to master guns, scopes, and throwables — plus Private Sandbox Test Rooms to test any weapon, skin, or mutant.",
        tag: "23-Step Tutorial · Sandbox Armory [P]",
      },
    ],
    featuresEyebrow: "// Features",
    featuresTitle: "Built to keep you on the edge",
    featuresDesc:
      "From dual TPP/FPP combat and Blood Moon nights to silent online betrayal and 3D VIP weapon skins — every system raises the stakes.",
    features: [
      {
        title: "Dual Perspective (TPP / FPP)",
        description:
          "Switch seamlessly between Third-Person and First-Person ([V]) with full weapon hand IK, 3 stances, top directional compass, and an interactive full map ([M]) with waypoints.",
        tag: "PlayerController + ThirdPersonCamera",
      },
      {
        title: "Day / Night & Blood Moon",
        description:
          "Loot safely by Day, then survive Night (1.5× Cash) and every-2nd-night Blood Moons (2.5× Cash, enraged hordes, 100% mutant gear drops, and Dawn Survival Caches).",
        tag: "NightAtmosphereManager + NightLootDrop",
      },
      {
        title: "Online Alliance, Betrayal & Voice",
        description:
          "Drop into Solo, Duo, or Alliance rooms. Team up mid-match, betray silently with zero warning, or carry a Betrayed Pass (15s immunity). Full Vivox ALL/TEAM voice chat included.",
        tag: "AllianceManager + Vivox Voice Chat",
      },
      {
        title: "50-Tier Battle Pass & Armory",
        description:
          "Grind Season 1: Outbreak Pass with 10 Mystery Supply Boxes, 6-tier Rarity Cards, 10-stat Weapon Upgrades, 95 Medals, Daily Quests, and a 17-tier Ranked Ladder.",
        tag: "BattlePassData + WeaponUpgradeData",
      },
      {
        title: "50+ 3D Gun Skins & VIP Flame Aura",
        description:
          "All 14 base weapons unlocked from the start, plus 50+ custom 3D gun skins (Standard to Mythic) with custom URP edge-fire flame auras, 4 backpack skins, 5 throwables, and 7 bomb skins.",
        tag: "WeaponSkinData + VipWeaponAuraVfx",
      },
      {
        title: "Signed Auto-Updater & Cloud Sync",
        description:
          "ECDSA-signed HDiffPatch binary delta updates patch your install right from the lobby, backed by Unity Cloud Save, Google/Facebook sign-in, friends, and global leaderboards.",
        tag: "ReboluZyonUpdater + UGS Cloud Save",
      },
    ],
    survivorsEyebrow: "// Playable Operatives",
    survivorsTitle: "Choose your operative",
    survivorsDesc:
      "Five playable operatives ready to deploy from the Armory Shop — alongside rotating 7-day exclusive remote operatives in Weekly Rewards.",
    survivors: [
      {
        name: "Soldier",
        role: "SWAT Tactical Operator",
        price: "DEFAULT · FREE",
        image: "/portrait-soldier.png",
        description:
          "Standard-issue gas-masked SWAT operator with balanced combat gear. Built for sustained frontline combat from your very first deployment.",
      },
      {
        name: "Kael",
        role: "Standing Guard · Frontline Sentinel",
        price: "$15,000",
        image: "/portrait-kael.png",
        description:
          "Kael Vergara — former coastal rescue and tactical trooper who walked away from the CRD Security Corps. Hardened for relentless frontline firefights.",
      },
      {
        name: "Lira",
        role: "Ivory Elegance · Agile Recon",
        price: "$12,000",
        image: "/portrait-lira.png",
        description:
          "Dr. Lira Vergara — the lone bio-safety auditor who refused clearance for COMPLIANCE-7. Agile, sharp, and built for navigating fallen districts.",
      },
      {
        name: "Rael",
        role: "White Space · Precision Strike",
        price: "$7,500",
        image: "/portrait-rael.png",
        description:
          "Director Rael Montoya — former head of the Civil Relief Directorate. Calculated, composed, and lethal in precision engagements.",
      },
      {
        name: "Survivor",
        role: "Tactical Survivor · Field Specialist",
        price: "$18,000",
        image: "/portrait-survivor.png",
        description:
          "Hardened wasteland specialist kitted in a shemagh, plate carrier, and tactical comms. Engineered for extended scavenging and endurance runs.",
      },
    ],
    mutantsEyebrow: "// Mutants & Threats",
    mutantsTitle: "Meet the mutant bosses",
    mutantsDesc:
      "Regular infected are just the warmup. Starting Round 2, towering mutant strains unleash signature special abilities — and every 5th round, Subject 001: Apex Mutant enters with a Boss Health Bar.",
    mutants: [
      {
        name: "Mutant Brute",
        tier: "Heavy Boss · Charge",
        hp: "480 HP",
        dmg: "32 DMG",
        image: "/enemies/mutant-brute.png",
        description:
          "Bloated, relentless, and built like a wrecking ball. Launches a Heavy Charge with brutal knockback and shrugs off small-arms fire.",
      },
      {
        name: "Mutant Tank",
        tier: "Toxic Boss · Acid Spit",
        hp: "500 HP",
        dmg: "34 DMG",
        image: "/enemies/mutant-tank.png",
        description:
          "Rotting bile and reinforced hide. Spits long-range Acid projectiles that burst into lingering Toxic Cloud AoE hazards.",
      },
      {
        name: "Mutant Crusher",
        tier: "Crimson Boss · Ground Slam",
        hp: "520 HP",
        dmg: "35 DMG",
        image: "/enemies/mutant-crusher.png",
        description:
          "Veins glowing from blue crystal overdose. Unleashes a telegraphed Ground Slam shockwave that punishes anyone caught cornered.",
      },
      {
        name: "Apex Mutant",
        tier: "Subject 001 · Boss Wave",
        hp: "560+ HP",
        dmg: "38 DMG",
        image: "/enemies/mutant-apex.png",
        description:
          "Enters every Round 5, 10, 15 with a Boss Health Bar. Combines Ground Slam and Charge, Enrages at 40% HP, and drops guaranteed Boss Loot.",
      },
    ],
    extraThreats: [
      {
        badge: "NEW MUTANT BOSS · 480 HP · 32 DMG",
        name: "Horror Stalker",
        detail:
          "A heavy nightmare mutant packing parabolic Shadow Pounce leaps with landing shockwaves, Nightmare Screech pack frenzy that buffs nearby zombies, and Necrotic Acid Spit.",
      },
      {
        badge: "PACK HUNTERS · 85–110 HP",
        name: "Grimfang Dog, Ghouls & Infected",
        detail:
          "Alongside Walkers and Runners (shoot their legs to turn regular zombies into slow crawlers), fast Grimfang Dogs now prowl alleys and open roads.",
      },
    ],
    worldEyebrow: "// The World",
    worldTitle: "Two battlegrounds of the collapse",
    worldDesc:
      "Deploy across the overhauled urban barangay of Lungsod ng Silangan or the foggy coastal cabins of Flooded Village — both featuring interactive doors, Supply Machines, and a 5-phase shrinking Toxic Fog.",
    worldCaption: "Philippine City — Lungsod ng Silangan (Urban Barangay Map)",
    world: [
      {
        name: "Philippine City (Lungsod ng Silangan)",
        detail:
          "Overhauled Pinoy barangay with 62 grounded shanty houses, narrow eskinita alleys, sari-sari stores, sagging utility wires, and clean interactive doors.",
      },
      {
        name: "Flooded Village",
        detail:
          "Foggy post-apocalyptic coastal settlement featuring wooden cabins, breakable window barricades, forest trails, and flooded shorelines.",
      },
      {
        name: "Dynamic Cycle & Toxic Fog",
        detail:
          "Every match cycles through Day, Dusk, Night, and Blood Moon while surprise ambush zones and a 5-phase Toxic Safe Zone close toward a random Supply Machine.",
      },
    ],
    techEyebrow: "// Under the Hood",
    techTitle: "Powered by modern Unity 6",
    roadmapEyebrow: "// Roadmap",
    roadmapTitle: "What's coming to the reboluzyon",
    roadmapDesc:
      "Alliance Mode, Silent Betrayal, Betrayed Pass, Blood Moon, 50-Tier Battle Pass, and 3D Gun Skins are now live. Here is what comes next.",
    inDevelopment: [
      {
        title: "Directorate Enforcer Vaults",
        badge: "Up Next",
        description:
          "Sealed CRD supply vaults guarded by mutated bio-containment commanders holding high-tier gear and classified lore dossiers.",
      },
      {
        title: "Seasonal Events & Remote Drops",
        badge: "Ongoing",
        description:
          "Rotating 7-day exclusive remote operatives (such as Batik), new Battle Pass seasons, and zero-patch Cloudflare R2 content drops.",
      },
    ],
    horizonEyebrow: "// On the Horizon",
    onTheHorizon: [
      {
        title: "Faction Standing",
        description:
          "Rebels vs. CRD Remnants. Liberating districts shifts control of the map and unlocks safe routes, vendors, and reinforcements.",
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
      {
        title: "Expanded Story Campaign",
        description:
          "Follow Dr. Lira's encrypted signal across new sectors of the Republic of Luzania to expose Project Rice.",
      },
    ],
    downloadEyebrow: "// Download",
    downloadTitle: "Get REBOLUZYON for Windows",
    downloadDesc:
      "Free to play · Version 0.1.23. Pick your download — starts instantly with no itch.io redirect, and future patches update right inside the game.",
    recommended: "RECOMMENDED",
    portable: "PORTABLE",
    exeSize: "~231 MB",
    zipSize: "PORTABLE ZIP",
    exeDesc:
      "One-click installer — sets up the game, shortcuts, and signed in-place auto-updater.",
    exeAction: "↓ Download installer",
    zipDesc:
      "Portable build — extract anywhere and run, no install required.",
    zipAction: "↓ Download zip",
    sysReqEyebrow: "// System Requirements",
    sysReqNote:
      "Integrated graphics (Intel Iris Xe / Radeon Vega) can run the game on Low — zombie AI is object-pooled and city sectors are spatially culled. Plug in your laptop for full GPU clocks.",
    itchPrefix: "Serving files directly from ",
    itchSuffix: " — follow the dev, rate the game, leave feedback.",
    ctaTitle1: "Ready to ",
    ctaTitle2: "survive",
    ctaDesc:
      "The horde doesn't wait. Pick your operative, watch your allies, and see how many Blood Moons you can last.",
    ctaBtn: "Download REBOLUZYON",
  },
} as const;

const tech = [
  "Unity 6",
  "Universal Render Pipeline",
  "Netcode for GameObjects",
  "Vivox Voice Chat",
  "Unity Gaming Services",
  "NavMesh AI & Animation Rigging",
  "Custom URP VIP Aura Shaders",
  "HDiffPatch Auto-Updater",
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
                      alt="A dead soldier slumped against a wall in a ruined coastal city street"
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
                      alt="A dead soldier near a burning jeepney in the abandoned city of Lungsod ng Silangan"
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
                      Director Rael Montoya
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
                      Dr. Lira Vergara
                    </span>
                    {t.dossierP3b}
                    <span className="font-semibold text-ember">Kael Vergara</span>
                    {t.dossierP3c}
                  </p>
                  <p className="font-mono text-xs text-muted/80">
                    {t.dossierDisclaimer}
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
              data-aos={i % 2 === 0 ? "fade-right" : "fade-left"}
            >
              <div className="card-zoom relative overflow-hidden rounded-xl border border-border">
                <Image
                  src={m.image}
                  alt={`${m.title} key art`}
                  width={1376}
                  height={768}
                  className="zoom-img aspect-[16/9] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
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

      {/* Survivors / Playable Operatives */}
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

        <div className="mt-12 flex flex-wrap justify-center gap-4 lg:gap-6">
          {t.survivors.map((s, i) => (
            <article
              key={s.name}
              data-aos="fade-up"
              data-aos-delay={i * 80}
              className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-1rem)]"
            >
              <div className="card card-zoom h-full overflow-hidden rounded-xl border border-border bg-surface">
                <div className="relative overflow-hidden">
                  <Image
                    src={s.image}
                    alt={`${s.name} portrait`}
                    width={512}
                    height={512}
                    className="zoom-img aspect-square w-full object-cover"
                  />
                  <span className="absolute right-3 top-3 rounded border border-ember/40 bg-black/75 px-2.5 py-0.5 font-mono text-[11px] font-bold text-ember backdrop-blur-sm">
                    {s.price}
                  </span>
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

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:gap-6">
          {t.extraThreats.map((th, i) => (
            <div
              key={th.name}
              data-aos="fade-up"
              data-aos-delay={i * 90}
              className="rounded-xl border border-blood/35 bg-blood/5 p-5"
            >
              <p className="font-mono text-[11px] font-bold tracking-widest text-blood uppercase">
                {th.badge}
              </p>
              <h3 className="mt-1.5 text-base font-semibold">{th.name}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{th.detail}</p>
            </div>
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
                  alt="Philippine City — Lungsod ng Silangan urban barangay map"
                  width={1344}
                  height={756}
                  className="aspect-video w-full object-cover"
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
                <span className="font-mono text-xs text-muted">{t.exeSize}</span>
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
                <span className="font-mono text-xs text-muted">{t.zipSize}</span>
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
