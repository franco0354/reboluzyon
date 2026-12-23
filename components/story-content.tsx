"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";

const copy = {
  fil: {
    eyebrow: "// Classified Dossier · Case File: Proyekto Bigas",
    heroTitle1: "Hindi ang virus ang",
    heroTitle2: "pumatay sa lungsod.",
    heroLead:
      "Bago nagkaroon ng mga zombie, matagal nang kontrolado ng Luzania Civil Relief Directorate (CRD) ang rasyon, mga lihim na kontrata sa Helios Bio-Logistics, at ayudang ginamit para patahimikin ang mga distrito. Ito ang kathang-isip na kwento ng pagbagsak ng Lungsod ng Silangan noong 2036.",
    disclaimer:
      "KATHANG-ISIP LAMANG: Lahat ng tauhan, korporasyon, ahensya, bansa (Republika ng Luzania), at pangyayari sa REBOLUZYON ay imbento para sa laro. Anumang pagkakahawig sa totoong tao, pamahalaan, o pangyayari ay nagkataon lamang.",
    toc: [
      { href: "#characters", label: "Mga Tauhan" },
      { href: "#deal", label: "Ang Kontrata" },
      { href: "#whistleblower", label: "Si Lira & Kael" },
      { href: "#corruption", label: "Ang Direktorado & Ayuda" },
      { href: "#proyekto-bigas", label: "Proyektong Bigas" },
      { href: "#outbreak", label: "Ang Outbreak" },
      { href: "#timeline", label: "Day 0 – Day 7" },
      { href: "#mutants", label: "Pinagmulan ng Mutants" },
      { href: "#factions", label: "Mga Grupo & Lihim" },
    ],
    sec1Eyebrow: "// Section 01",
    sec1Title: "Mga Pangunahing Tauhan",
    sec1Desc:
      "Tatlong pangalan sa gitna ng pagbagsak ng Lungsod ng Silangan — ang direktor na pumirma sa kontrata, ang siyentipikong tumutol, at ang trooper na naghahanap ng katotohanan.",
    keyCharacters: [
      {
        name: "Director Rael Montoya",
        role: "Pinuno · Luzania Civil Relief Directorate (CRD)",
        tag: "Citadel · Playable Operative",
        accent: "text-blood",
        border: "border-blood/40",
        detail:
          "Pumirma sa lihim na kontrata kasama ang Helios Bio-Logistics kapalit ng bilyun-bilyong kredito, bagong armored gear, at monopolyo sa supply chain. Ginamit ang Proyektong Bigas para patahimikin ang mga distrito.",
      },
      {
        name: "Dr. Lira Vergara",
        role: "Chief Bio-Safety Auditor · CRD",
        tag: "Ang Tumutol · Playable Operative",
        accent: "text-ember",
        border: "border-ember/40",
        detail:
          "Tanging biochemist na nagbasa ng buong annex ng kontrata at tumangging magbigay ng safety clearance sa 'mass distribution protocol'. Tinanggalan ng lisensya at pinagbintangan ng sabotahe — bago nagpadala ng naka-encrypt na distress signal kay Kael.",
      },
      {
        name: "Kael Vergara",
        role: "Ang Bida · Dating Rescue Trooper",
        tag: "Frontline Sentinel · Playable Operative",
        accent: "text-foreground",
        border: "border-border",
        detail:
          "Kapatid ni Dr. Lira na umalis sa CRD Security Corps matapos tumangging iwan ang isang quarantine district. Nakaligtas dahil sealed MRE rations lang ang kinain niya. Ngayon, hinahanap niya si Lira at ang buong katotohanan.",
      },
    ],
    sec2Eyebrow: "// Section 02 · 2031–2033",
    sec2Title: "Ang Lihim na Kontrata at mga Insidenteng Tinakpan",
    sec2P1:
      "Matapos ang sunod-sunod na krisis sa pagkain at enerhiya sa rehiyon, lumakas ang pribadong biotech conglomerate na Helios Bio-Logistics. Sa likod ng kanilang medical supply chain, may lihim silang armas na hindi nangangailangan ng bala: ang ",
    sec2P2a:
      "Dinisenyo ito para pahinain ang pagtutol at pamanhirin ang galit ng mga populasyon. Sa lab, maayos ang resulta. Pero sa kanilang mga offshore containment barge, pumalpak ito — sa ilan, ",
    sec2P2Highlight: "hindi pagkamanhid kundi matinding gutom",
    sec2P2b: " ang lumabas.",
    sec2P3a:
      "Ayaw itapon ng Helios Corp ang bilyun-bilyong ginastos sa proyekto. Naghanap sila ng emergency authority na madaling kontrolin. Dumating ang alok kay ",
    sec2P3Highlight: "Director Rael Montoya",
    sec2P3b:
      ': bilyun-bilyong kredito para sa "infrastructure stabilization," bagong armored gear, at monopolyo sa rasyon kapalit ng isang buong bansang "Pilot Program."',
    dossierCaption: "Leaked file — COMPLIANCE-7 Pilot Program Memorandum",
    heliosIncidentsTitle: "Mga Insidenteng Tinakpan ng Helios Corp",
    heliosIncidents: [
      "Sa Offshore Research Zone 4, isang containment breach sa biolab ang sinelyuhan at tinawag lang na 'industrial gas leak.'",
      "Sa Puerto Verde, may private security convoy na nagdulot ng pagkawala ng mga mangingisda — ibinaon bilang 'maritime incident.'",
      "Mga cargo tanker ng Helios ang nagtapon ng chemical runoff malapit sa baybayin ng Luzania nang walang nanagot.",
      "Mga bodega technician na nagreklamo sa kakaibang amoy ng bigas ay biglang tinanggal at nawala sa rekord.",
    ],
    heliosIncidentsFooter:
      'Kaya nang tumagas ang dokumento ng Pilot Program, mabilis itong itinanggi ng broadcast tower ng Citadel: "Walang batayan at pawang paninira sa rasyon."',
    sec3Eyebrow: "// Section 03",
    sec3Title: "Si Dr. Lira Vergara, ang Nag-iisang Tumutol",
    sec3Intro:
      'Si Dr. Lira Vergara ay independent biochemist na kinuha ng CRD para suriin ang kaligtasan ng emergency rations. Siya lang ang nagbasa ng buong kontrata at tumangging maglabas ng clearance sa "mass distribution protocol."',
    liraQuote: '"Hindi gamot ang hindi mo masasabi kung ano ang laman."',
    liraAttacksTitle: "Pagpapatahimik — Sa Papel at Sa Broadcast",
    liraAttacks: [
      "Pinawalang-bisa ng Direktorado ang kanyang lisensya at inakusahan siya ng 'sabotage ng emergency supply.'",
      "Pinutol ang pondo at akses ng kanyang laboratoryo sa lahat ng distrito.",
      "Pinilit ang mga dating kasamahan niyang maglabas ng scripted na pahayag na 'depektibo' ang kanyang mga lab test.",
      "Hinarang ang lahat ng ulat niya sa state broadcast network at nilagyan ng seal ang kanyang opisina.",
      "Kapag nagtatanong siya sa Ayuda Program, ang sagot ni Montoya: 'Doktora, mas mahalaga ang kaayusan kaysa sa haka-haka.'",
    ],
    kaelEyebrow: "// Ang Mensahe Kay Kael",
    kaelTitle: "Ang Trooper na Umalis sa Security Corps",
    kaelP1:
      "Si Kael Vergara ay dating coastal rescue at tactical trooper na umalis sa CRD Security Corps matapos tumanggi sa utos na iwan ang isang quarantine district na puno ng sibilyan. Namuhay siyang tahimik sa baybayin ng Distrito Tres.",
    kaelP2:
      "Hindi niya kinain ang rasyon ng CRD — hindi dahil alam niya ang lason, kundi dahil sealed MRE rations ang baon niya at sanay siyang hindi magtiwala sa Direktorado. Iyon ang dahilan kung bakit buhay pa siya nang bumagsak ang lungsod.",
    kaelP3a:
      "Sa mga huling oras bago maputol ang komunikasyon, nagpadala si Dr. Lira ng naka-encrypt na distress signal sa kanya. Mula noon, iisa na lang ang misyon ni Kael: ",
    kaelP3Highlight:
      "hanapin si Dr. Lira bago maunahan ng mga enforcer ng Direktorado, at ilabas ang buong katotohanan.",
    sec4Eyebrow: "// Section 04 · 2031–2035",
    sec4Title: "Ang Monopolyo ng Direktorado at Ayudang Pantakip",
    sec4Desc:
      "Bago pa dumating ang compound mula sa Helios Corp, hawak na ng Direktorado ang bawat rasyon sa Republika ng Luzania. Tuwing may protesta, nagbabato ang Citadel ng emergency relief drop para mawala ang galit — hanggang sa hindi na ito gumana.",
    corruptionActs: [
      {
        title: "Sirang Dike & Imprastraktura",
        detail:
          "Kinokolekta ang emergency levy sa bawat distrito, pero nananatiling lubog sa baha ang mga kalsada at sira ang mga tulay.",
      },
      {
        title: "Shell Quarantine Clinics",
        detail:
          "Mga pasilidad na nakalista sa ledger ng CRD pero walang gamot at ginagamit lang para maglabas ng pekeng health report.",
      },
      {
        title: "Monopolyo sa Supply Contracts",
        detail:
          "Tanging mga kompanyang kaalyado ng Citadel at Helios ang pinapayagang mag-angkat ng pagkain at gamot.",
      },
      {
        title: "Adulterated Grain & Expired Rations",
        detail:
          "Mga bodegang puno ng sako ng bigas na may halo at mga tabletang lampas na sa petsa ng bisa.",
      },
      {
        title: "Mandatory Ration Cards",
        detail:
          "Walang makakabili sa palengke nang walang CRD barcode — kaya nakatali ang buong populasyon sa rasyon ng Direktorado.",
      },
      {
        title: "Redacted Bio-Safety Audits",
        detail:
          "Bilyun-bilyong pondo ng emergency relief na walang independent audit at nakatago sa ilalim ng 'emergency security.'",
      },
    ],
    coverupCol1: "Krisis / Reklamo",
    coverupCol2: "Ibinabatong Rasyon (Pantakip)",
    coverupTable: [
      {
        scandal: "Baha at sirang drainage sa mga distrito",
        ayuda: '"Emergency Flood Ration Packs"',
      },
      {
        scandal: "Nabunyag ang mga shell clinic sa ledger",
        ayuda: '"Libreng sako ng bigas sa bawat baranggay"',
      },
      {
        scandal: "Tumagas ang redacted audit report",
        ayuda: '"Special District Voucher Release"',
      },
      {
        scandal: "Lumaki ang martsa ng mga manggagawa",
        ayuda: '"Directorate Unity Food Drive"',
      },
    ],
    turningPointLabel: "2034 Turning Point · ",
    turningPointText:
      "Nang hindi na kayang patahimikin ng ordinaryong rasyon ang mga distrito — lalo na nang lumabas ang mga drone photo ng luxury bunkers ng Citadel at nagsalita ang mga bodega technician — tinanggap ni Montoya ang alok ng Helios Corp: huwag nang itago ang mga mali, kundi ",
    turningPointHighlight: "alisin mismo ang kakayahan ng tao na magalit.",
    sec5Eyebrow: "// Section 05 · Q3 2035",
    sec5Title: 'Proyektong Bigas: "Ayuda Para sa Bayan"',
    sec5Desc:
      "Pumila ang mga residente ng Lungsod ng Silangan sa init ng araw para sa libreng kahon. May mga nakapansin na kakaiba ang lasa at amoy ng bigas, pero kapag gutom at libre, kinakain. Sa loob ng ilang buwan, tumahimik ang mga protesta at dumami ang nakatulala sa kalsada.",
    ayudaCol1: "Laman ng Rasyon",
    ayudaCol2: "Totoong Sangkap",
    ayudaContents: [
      {
        item: "Bigas (25 kg na sako)",
        truth: "Nilagyan ng COMPLIANCE-7 sa proseso ng pagpapaputi",
      },
      {
        item: "Gamot (paracetamol, bitamina, trangkaso)",
        truth: "Nakahalo ang compound sa loob ng tableta",
      },
      {
        item: '"Libreng gamot pang-kalma"',
        truth:
          "Dinagdagan ng blue crystal — synthetic stimulant na mas mabilis magpasunod at mas mabilis magpa-adik",
      },
      {
        item: "De-lata at noodles",
        truth: "May bakas ng COMPLIANCE-7 sa mga pampalasa",
      },
    ],
    ayudaCaption: "District depot stockpile — Ration Batch #00417",
    earlyEffectsTitle: "Senyales ng Unang Epekto",
    earlyEffects: [
      "Biglang tumahimik ang mga protesta sa mga distrito.",
      "Nawalan ng reaksyon ang mga tao sa mga ulat ng pagkawala ng supply.",
      'Dumami ang mga nakatulala sa kalsada at naghahanap ng "gamot" tuwing hatinggabi.',
      'Sa headquarters ng Helios, "Successful Pilot" ang ulat; sa Citadel, dumating ang bagong shipment ng armored riot gear.',
    ],
    outbreakCaption:
      "First wave — Lungsod ng Silangan street sector, 40 minutes after Patient Zero",
    sec6Eyebrow: "// Section 06 · Ang Lambat na Nagbutas",
    sec6Title: "Nang Mag-overdose ang mga Distrito",
    sec6P1a:
      "Hindi nila inasahan na iba-iba ang reaksyon ng katawan ng tao. Sa ikalawang taon, naipon sa dugo ang compound. Ang mga umabot sa overdose ng ",
    sec6P1Highlight: "blue crystal",
    sec6P1b:
      " ang unang nagbago: 42°C na lagnat, nanigas na panga, namuting mata, at gutom na hindi napapawi.",
    sec6P2a: "Ang unang naitalang kaso ay si ",
    sec6P2Highlight1: "Mang Berting",
    sec6P2b:
      ", 54 anyos na tricycle driver sa Distrito Tres. Bumagsak siya sa gitna ng pila ng rasyon — at ",
    sec6P2Highlight2: "bumangon makalipas ang apatnapung minuto",
    sec6P2c:
      ". Isang gabi lang ang kinailangan para kumalat sa buong lungsod.",
    sec6Footer:
      'Opisyal na ulat ng Direktorado noong unang gabi: "Isolated unrest incidents."',
    sec7Eyebrow: "// Section 07 · Ang Pagbagsak",
    sec7Title: "Pitong Araw: Day 0 – Day 7",
    sec7Desc:
      "Mula sa mga unang putol na livestream hanggang sa paglikas ni Director Montoya at pag-iwan sa Lungsod ng Silangan.",
    timeline: [
      {
        day: "DAY 0",
        title: "Mga Unang Ulat",
        detail:
          "Sunod-sunod na ulat ng 'mga nagwawalang sibilyan' sa Lungsod ng Silangan, Puerto Verde, at Bayan ng Sur. Pinutol ng CRD ang lahat ng cellular at livestream tower.",
        image: "/story-day0.jpg",
        caption: "Signal lost — live streams cut across Lungsod ng Silangan, day 0",
      },
      {
        day: "DAY 1",
        title: "Evacuation Route Alpha",
        detail:
          "Ipinag-utos ang evacuation, pero nakasara ang pangunahing tulay. Nasunog ang isang jeepney sa Avenida Norte at humarang sa dalawang linya — dito kuha ang unang recovered photo.",
        image: "/story-deadbody-2.jpg",
        caption: "Recovered photo — evacuation route, day 1",
      },
      {
        day: "DAY 2",
        title: "Pagtakas at Pagsisi",
        detail:
          "Naglabas ng recorded broadcast si Director Rael Montoya na 'kontrolado ang sitwasyon' habang lumilipad na ang pribadong jet niya patungong offshore platform ng Helios Corp. Pinaratangan niyang si Dr. Lira Vergara ang nagsabotahe sa mga bodega.",
        image: "/story-day2.jpg",
        caption: "Airstrip departure — private jet leaving Lungsod ng Silangan, day 2",
      },
      {
        day: "DAY 2 (GABI)",
        title: "Pagkawala ni Dr. Lira",
        detail:
          "Nawala si Dr. Lira Vergara sa lahat ng opisyal na tracking log. Walang nakakaalam kung nahuli siya, nakatakas, o nagtatago sa isang safehouse.",
        image: "/story-day2-night.jpg",
        caption:
          "Abandoned lab office — last known signal from Dr. Lira Vergara, day 2 night",
      },
      {
        day: "DAY 3",
        title: "Pagbagsak ng Downtown",
        detail:
          "Bumagsak ang downtown. Lumaban ang mga lokal na tanod, dating trooper, at ordinaryong mamamayan gamit ang kahit anong sandata. Kuha ng huling buhay na reporter ang larawan sa sektor na ito.",
        image: "/story-deadbody.jpg",
        caption: "Recovered photo — downtown sector, day 3 of the collapse",
      },
      {
        day: "DAY 5",
        title: "Paglikas ng Helios Corp",
        detail:
          "Dumating ang mga cargo plane ng Helios Bio-Logistics — hindi para mag-rescue ng sibilyan, kundi para kunin ang mga siyentipiko, lab sample, at server drive. Ni isang residente ay walang pinasakay.",
        image: "/story-day5.jpg",
        caption: "Airstrip extraction — Helios scientists & samples only, day 5",
      },
      {
        day: "DAY 7",
        title: "Katahimikan",
        detail:
          "Nagsara ang mga radyo. Naging tahimik ang buong Republika ng Luzania, maliban sa mga ungol at putok ng baril sa malayo.",
        image: "/story-day7.jpg",
        caption: "Dead frequency — silent city skyline, day 7",
      },
    ],
    sec8Eyebrow: "// Section 08",
    sec8Title: "Ang mga Sumunod na Mutant",
    sec8Desc:
      "Sa mga lumagpas ng isang linggo na may compound sa katawan, nagpatuloy ang mutasyon. Kilalanin kung saan nagmula ang apat na boss sa laro.",
    mutantOrigins: [
      {
        name: "Mutant Brute",
        tier: "Heavy Boss",
        img: "/enemies/mutant-brute.png",
        origin:
          "Dating mga armored enforcer ng CRD na gumamit ng combat stimulant ng Helios. Namaga ang kalamnan at hindi na nakakaramdam ng sakit.",
      },
      {
        name: "Mutant Tank",
        tier: "Toxic Boss",
        img: "/enemies/mutant-tank.png",
        origin:
          "Mga namatay sa loob ng water treatment facility na dinumihan ng chemical runoff. Maitim at nakalalason ang lamang-loob.",
      },
      {
        name: "Mutant Crusher",
        tier: "Crimson Boss",
        img: "/enemies/mutant-crusher.png",
        origin:
          "Mga biktima ng overdose ng blue crystal. Nagliliwanag ang pulang ugat sa balat at mas mahaba ang abot ng braso.",
      },
      {
        name: "Apex Mutant",
        tier: "Subject 001",
        img: "/enemies/mutant-apex.png",
        origin:
          "Ang unang tumanggap ng buong dosis sa lab ng Helios. Pinakamalakas at pinakamatalino — hinahanap nito ang mga hindi kailanman kumain ng rasyon.",
      },
    ],
    sec9Eyebrow: "// Section 09",
    sec9Title: "Ang Reboluzyon at ang Pinakamalaking Katotohanan",
    sec9Desc:
      "Sa gitna ng patay na lungsod, tatlong grupo ang nag-aagawan sa kapangyarihan at supply — habang unti-unting lumalabas ang lihim ng COMPLIANCE-7.",
    factions: [
      {
        name: "Mga Rebelde (Free Districts)",
        detail:
          "Mga dating trooper, estudyante, mangingisda, at manggagawang naghahanap ng katotohanan. Layunin nilang ilantad ang Proyektong Bigas at mabawi ang Lungsod ng Silangan.",
      },
      {
        name: "CRD Remnants",
        detail:
          "Mga natitirang enforcer at commander ng Direktorado na nagkukuta sa mga supply vault at ayaw mabunyag ang kontrata sa Helios Corp.",
      },
      {
        name: "Rival Survivors",
        detail:
          "Mga naglalakbay na scavenger na walang pinapanigan. Para sa kanila, supply at bala ang mas mahalaga kaysa katotohanan.",
      },
    ],
    survivorQuotes: [
      {
        name: "Soldier",
        img: "/portrait-soldier.png",
        quote:
          '"Wala nang darating na rescue. Hawakan mo ang linya o malulunod ang buong distrito."',
      },
      {
        name: "Kael Vergara",
        img: "/portrait-kael.png",
        quote:
          '"Sinabi ni Ate noong una pa. Pinatahimik nila siya. Ngayon kami ang magbabayad."',
      },
      {
        name: "Dr. Lira Vergara",
        img: "/portrait-lira.png",
        quote:
          '"Hindi gamot ang hindi mo masasabi kung ano ang laman — at ilalabas ko ang buong dossier."',
      },
      {
        name: "Director Rael Montoya",
        img: "/portrait-rael.png",
        quote:
          '"Kaayusan ang binili namin. Hindi nila sinabing buong lungsod ang kapalit."',
      },
      {
        name: "Tactical Survivor",
        img: "/portrait-survivor.png",
        quote:
          '"Huwag mong kakainin ang kahit anong may tatak ng CRD — at bantayan mo ang kakampi mo."',
      },
    ],
    operativeNoteLabel: "Mga Playable Operative · ",
    operativeNoteText:
      "Lahat ng limang operative — Soldier, Kael, Lira, Rael, at Tactical Survivor — ay puwedeng laruin sa Survival, AI Battle Royale, at Online Multiplayer, kasama ang mga bagong mutant strain gaya ng Horror Stalker at Grimfang Dog.",
    collectiblesTitle: "Recovered Documents (Collectibles)",
    collectibles: [
      '"Resibo ng Rasyon #00417" — listahan ng mga distritong nabigyan ng unang batch.',
      "Ulat ng isang clinic nurse na unang nakapansin ng kakaibang pagbabago sa dugo.",
      "Transcript ng tawag ng isang Citadel officer sa isang Helios Bio-Logistics handler.",
      "Talaarawan ng isang batang sabik na naghihintay sa pila ng rasyon sa Distrito Tres.",
    ],
    broadcastsTitle: "Radio Propaganda Towers",
    broadcasts: [
      '"Kumain po tayo ng rasyon ng Direktorado. Ligtas at nasuri po iyan."',
      '"Huwag po kayong maniwala sa mga sabotahe at maling balita."',
      '"Sa mga hindi pa nakakakuha, may natitira pang kahon sa district depot."',
    ],
    closingQuote:
      '"Hindi ang virus ang pumatay sa lungsod. Ang pumatay dito ay ang mga nagpakain ng lason — at ang mga nagpilit sa bayang magpasalamat pa."',
    closingTag: "Dito Nagsisimula ang Reboluzyon.",
    ctaTitle1: "Alam mo na ang kwento.",
    ctaTitle2: "Handa ka na bang lumaban?",
    ctaDesc:
      "Basahin ang Field Manual para sa armas at controls, o i-download na ang laro para simulan ang misyon.",
    ctaDownload: "Download REBOLUZYON",
    ctaManual: "Read Field Manual →",
  },
  en: {
    eyebrow: "// Classified Dossier · Case File: Proyekto Bigas",
    heroTitle1: "It wasn't the virus",
    heroTitle2: "that killed the city.",
    heroLead:
      "Before the undead walked the streets, the Luzania Civil Relief Directorate (CRD) held total control over rations, secret contracts with Helios Bio-Logistics, and relief boxes weaponized to quiet the districts. This is the fictional story of the 2036 collapse of Lungsod ng Silangan.",
    disclaimer:
      "WORK OF FICTION: All characters, corporations, agencies, nations (Republic of Luzania), and events in REBOLUZYON are entirely fictional. Any resemblance to real persons, governments, or actual events is purely coincidental.",
    toc: [
      { href: "#characters", label: "Key Figures" },
      { href: "#deal", label: "The Contract" },
      { href: "#whistleblower", label: "Lira & Kael" },
      { href: "#corruption", label: "The Directorate & Aid" },
      { href: "#proyekto-bigas", label: "Project Rice" },
      { href: "#outbreak", label: "The Outbreak" },
      { href: "#timeline", label: "Day 0 – Day 7" },
      { href: "#mutants", label: "Mutant Origins" },
      { href: "#factions", label: "Factions & Secrets" },
    ],
    sec1Eyebrow: "// Section 01",
    sec1Title: "Key Figures",
    sec1Desc:
      "Three names at the center of Lungsod ng Silangan's collapse — the director who signed the contract, the scientist who refused clearance, and the trooper searching for the truth.",
    keyCharacters: [
      {
        name: "Director Rael Montoya",
        role: "Head · Luzania Civil Relief Directorate (CRD)",
        tag: "Citadel · Playable Operative",
        accent: "text-blood",
        border: "border-blood/40",
        detail:
          "Signed a secret contract with Helios Bio-Logistics in exchange for billions in credits, armored gear, and total supply-chain monopoly. Used Project Rice to pacify district unrest.",
      },
      {
        name: "Dr. Lira Vergara",
        role: "Chief Bio-Safety Auditor · CRD",
        tag: "The Whistleblower · Playable Operative",
        accent: "text-ember",
        border: "border-ember/40",
        detail:
          "The only biochemist who read the full contract annex and refused safety clearance for the 'mass distribution protocol.' Stripped of her license and framed for sabotage — before sending an encrypted distress signal to Kael.",
      },
      {
        name: "Kael Vergara",
        role: "Protagonist · Former Rescue Trooper",
        tag: "Frontline Sentinel · Playable Operative",
        accent: "text-foreground",
        border: "border-border",
        detail:
          "Dr. Lira's brother who left the CRD Security Corps after refusing orders to abandon a civilian quarantine district. Survived by relying strictly on sealed MRE rations. Now he's hunting for Lira and the truth.",
      },
    ],
    sec2Eyebrow: "// Section 02 · 2031–2033",
    sec2Title: "The Secret Contract & Covered-Up Incidents",
    sec2P1:
      "After years of regional food and energy crises, private biotech conglomerate Helios Bio-Logistics expanded its reach. Behind its medical supply chains lay a quieter weapon that didn't need bullets: ",
    sec2P2a:
      "Engineered to suppress dissent and numb anger, it worked in the lab. On their offshore containment barges, it backfired — instead of compliance, some subjects developed ",
    sec2P2Highlight: "an insatiable, violent hunger",
    sec2P2b: ".",
    sec2P3a:
      "Unwilling to scrap a multi-billion-credit project, Helios executives looked for a desperate emergency authority they could buy. The offer reached ",
    sec2P3Highlight: "Director Rael Montoya",
    sec2P3b:
      ': billions in "infrastructure stabilization" credits, new armored gear, and a ration monopoly in exchange for a nationwide "Pilot Program."',
    dossierCaption: "Leaked file — COMPLIANCE-7 Pilot Program Memorandum",
    heliosIncidentsTitle: "Incidents Buried by Helios Corp",
    heliosIncidents: [
      "At Offshore Research Zone 4, a biolab containment breach was sealed off and labeled an 'industrial gas leak.'",
      "In Puerto Verde, a private security convoy was linked to missing fishermen — buried as a 'maritime incident.'",
      "Helios cargo tankers dumped chemical runoff along Luzania's coast with zero accountability.",
      "Warehouse technicians who reported the strange smell in the rice shipments vanished from payroll records.",
    ],
    heliosIncidentsFooter:
      'So when Pilot Program memos leaked, the Citadel broadcast tower quickly dismissed them as "baseless sabotage against the ration supply."',
    sec3Eyebrow: "// Section 03",
    sec3Title: "Dr. Lira Vergara, the Lone Dissenter",
    sec3Intro:
      'Dr. Lira Vergara was an independent biochemist hired by the CRD to audit emergency rations. She was the only one who read the entire contract annex and refused safety clearance for the "mass distribution protocol."',
    liraQuote: '"It isn\'t medicine if you can\'t tell people what\'s inside."',
    liraAttacksTitle: "Silenced — On Paper & Over the Airwaves",
    liraAttacks: [
      "The Directorate revoked her lab license and accused her of 'sabotaging emergency supplies.'",
      "Her laboratory's funding and district testing access were cut overnight.",
      "Former lab staff were pressured into reading scripted statements calling her tests 'defective.'",
      "Her safety reports were blocked on state broadcast towers and her office was sealed.",
      "Whenever she questioned the Aid Program, Montoya replied: 'Doctor, order matters more than speculation.'",
    ],
    kaelEyebrow: "// The Message to Kael",
    kaelTitle: "The Trooper Who Walked Away",
    kaelP1:
      "Kael Vergara is a former coastal rescue and tactical trooper who left the CRD Security Corps after refusing an order to abandon a civilian quarantine zone. He lived quietly along the coast of District Three.",
    kaelP2:
      "He never touched CRD rations — not because he knew about the poison, but because he lived on sealed military MREs out of habit and distrust of the Directorate. That single habit kept him alive when the city fell.",
    kaelP3a:
      "In the final hours before communications died, Dr. Lira sent him an encrypted distress signal. From that moment on, Kael had one mission: ",
    kaelP3Highlight:
      "find Dr. Lira before Directorate enforcers do, and expose the truth.",
    sec4Eyebrow: "// Section 04 · 2031–2035",
    sec4Title: "The Directorate Monopoly & Aid Cover-Up",
    sec4Desc:
      "Long before the Helios compound arrived, the Directorate controlled daily survival across the Republic of Luzania. Every time unrest flared, the Citadel flooded the districts with ration drops to calm the streets — until it stopped working.",
    corruptionActs: [
      {
        title: "Crumbling Dikes & Infrastructure",
        detail:
          "Emergency levies were collected in every district while coastal roads remained flooded and bridges fell apart.",
      },
      {
        title: "Shell Quarantine Clinics",
        detail:
          "Facilities listed on CRD ledgers with zero medicine, existing only to file fabricated health reports.",
      },
      {
        title: "Supply Contract Monopolies",
        detail:
          "Only Citadel-backed brokers and Helios subsidiaries were allowed to import food and pharmaceuticals.",
      },
      {
        title: "Adulterated Grain & Expired Rations",
        detail:
          "Depots stacked with cut rice sacks and expired tablets re-stamped as fresh relief packs.",
      },
      {
        title: "Mandatory Ration Cards",
        detail:
          "No market purchase was allowed without a CRD barcode — tying every citizen's survival to Directorate depots.",
      },
      {
        title: "Redacted Bio-Safety Audits",
        detail:
          "Billions in emergency relief budgets spent without independent oversight under 'emergency security' seals.",
      },
    ],
    coverupCol1: "Crisis / Unrest",
    coverupCol2: "Relief Ration Cover-Up",
    coverupTable: [
      {
        scandal: "Flooded districts and broken drainage",
        ayuda: '"Emergency Flood Ration Packs"',
      },
      {
        scandal: "Shell quarantine clinics exposed on ledgers",
        ayuda: '"Free rice sacks for every district"',
      },
      {
        scandal: "Redacted bio-safety audit leaked",
        ayuda: '"Special District Voucher Release"',
      },
      {
        scandal: "Dockworker marches spread downtown",
        ayuda: '"Directorate Unity Food Drive"',
      },
    ],
    turningPointLabel: "2034 Turning Point · ",
    turningPointText:
      "When ordinary rations could no longer contain public anger — especially after drone photos revealed Citadel luxury bunkers and depot technicians spoke up — Montoya accepted the Helios Corp offer: stop hiding the failures, and ",
    turningPointHighlight: "remove the people's ability to feel anger at all.",
    sec5Eyebrow: "// Section 05 · Q3 2035",
    sec5Title: 'Project Rice: "Aid for the Nation"',
    sec5Desc:
      "Residents of Lungsod ng Silangan lined up under the blazing sun for free boxes. Some noticed the rice tasted and smelled strange, but when you're hungry and it's free, you eat it. Within months, street protests vanished and people stared blankly along the roads.",
    ayudaCol1: "Relief Package Item",
    ayudaCol2: "True Contents",
    ayudaContents: [
      {
        item: "Rice (25 kg sacks)",
        truth: "Laced with COMPLIANCE-7 during the bleaching process",
      },
      {
        item: "Medicine (paracetamol, vitamins, flu tabs)",
        truth: "Compound pressed directly into the tablets",
      },
      {
        item: '"Free calming medication"',
        truth:
          "Spiked with blue crystal — a synthetic stimulant engineered for rapid addiction and compliance",
      },
      {
        item: "Canned goods & noodles",
        truth: "Trace levels of COMPLIANCE-7 mixed into the seasoning",
      },
    ],
    ayudaCaption: "District depot stockpile — Ration Batch #00417",
    earlyEffectsTitle: "Early Warning Signs",
    earlyEffects: [
      "District rallies and street protests suddenly went silent.",
      "Citizens stopped reacting to supply shortage reports.",
      'More residents wandered the streets dazed, craving "medicine" at midnight.',
      'Helios HQ logged a "Successful Pilot"; the Citadel received its first shipment of armored riot gear.',
    ],
    outbreakCaption:
      "First wave — Lungsod ng Silangan street sector, 40 minutes after Patient Zero",
    sec6Eyebrow: "// Section 06 · The Breaking Point",
    sec6Title: "When the Districts Overdosed",
    sec6P1a:
      "They never accounted for how differently bodies would react. By year two, the compound had built up in the bloodstream. Those who overdosed on ",
    sec6P1Highlight: "blue crystal",
    sec6P1b:
      " turned first: 42°C fevers, locked jaws, bleached eyes, and an uncontrollable urge to bite.",
    sec6P2a: "The first recorded case was ",
    sec6P2Highlight1: "Mang Berting",
    sec6P2b:
      ", a 54-year-old tricycle driver in District Three. He collapsed in the ration line — and ",
    sec6P2Highlight2: "stood back up forty minutes later",
    sec6P2c: ". It took a single night to tear through the city.",
    sec6Footer: 'Official Directorate report on night one: "Isolated unrest incidents."',
    sec7Eyebrow: "// Section 07 · The Collapse",
    sec7Title: "Seven Days: Day 0 – Day 7",
    sec7Desc:
      "From the first cut livestreams to Director Montoya's escape and a city left behind.",
    timeline: [
      {
        day: "DAY 0",
        title: "First Reports",
        detail:
          "Reports of 'violent civilians' surged across Lungsod ng Silangan, Puerto Verde, and Bayan ng Sur. The CRD killed cellular towers and livestreams.",
        image: "/story-day0.jpg",
        caption: "Signal lost — live streams cut across Lungsod ng Silangan, day 0",
      },
      {
        day: "DAY 1",
        title: "Evacuation Route Alpha",
        detail:
          "Evacuation was ordered, but the main bridge was sealed. A burning jeepney on Avenida Norte blocked two lanes — where the first recovered photo was taken.",
        image: "/story-deadbody-2.jpg",
        caption: "Recovered photo — evacuation route, day 1",
      },
      {
        day: "DAY 2",
        title: "Escape & Blame",
        detail:
          "Director Rael Montoya aired a pre-recorded statement claiming 'the situation is under control' while his private jet took off for a Helios offshore platform. He blamed Dr. Lira Vergara for sabotaging the depots.",
        image: "/story-day2.jpg",
        caption: "Airstrip departure — private jet leaving Lungsod ng Silangan, day 2",
      },
      {
        day: "DAY 2 (NIGHT)",
        title: "Dr. Lira Vanishes",
        detail:
          "Dr. Lira Vergara disappeared from all official tracking logs. Nobody knows whether she was captured, escaped, or went underground.",
        image: "/story-day2-night.jpg",
        caption:
          "Abandoned lab office — last known signal from Dr. Lira Vergara, day 2 night",
      },
      {
        day: "DAY 3",
        title: "Downtown Falls",
        detail:
          "Downtown collapsed. Local watchmen, former troopers, and civilians fought with whatever weapons they could scavenge. The last surviving reporter captured this sector.",
        image: "/story-deadbody.jpg",
        caption: "Recovered photo — downtown sector, day 3 of the collapse",
      },
      {
        day: "DAY 5",
        title: "Helios Extraction",
        detail:
          "Helios Bio-Logistics cargo planes landed — not to rescue residents, but to extract scientists, lab samples, and server drives. Not a single civilian boarded.",
        image: "/story-day5.jpg",
        caption: "Airstrip extraction — Helios scientists & samples only, day 5",
      },
      {
        day: "DAY 7",
        title: "Dead Air",
        detail:
          "Radio stations went silent. The entire Republic of Luzania fell quiet, broken only by distant groans and gunfire.",
        image: "/story-day7.jpg",
        caption: "Dead frequency — silent city skyline, day 7",
      },
    ],
    sec8Eyebrow: "// Section 08",
    sec8Title: "The Mutant Strains",
    sec8Desc:
      "In hosts who carried the compound past a week, the mutation didn't stop. Here is where each of the four bosses came from.",
    mutantOrigins: [
      {
        name: "Mutant Brute",
        tier: "Heavy Boss",
        img: "/enemies/mutant-brute.png",
        origin:
          "Former CRD armored enforcers issued Helios combat stimulants. Swollen muscle mass, completely numb to pain.",
      },
      {
        name: "Mutant Tank",
        tier: "Toxic Boss",
        img: "/enemies/mutant-tank.png",
        origin:
          "Victims who died inside chemical-contaminated water treatment plants. Bloated with toxic, rotting bile.",
      },
      {
        name: "Mutant Crusher",
        tier: "Crimson Boss",
        img: "/enemies/mutant-crusher.png",
        origin:
          "Heavy blue crystal overdose cases. Crimson veins glow beneath the skin with elongated, crushing reach.",
      },
      {
        name: "Apex Mutant",
        tier: "Subject 001",
        img: "/enemies/mutant-apex.png",
        origin:
          "The very first Helios lab subject given the full dose. Strongest and smartest of them all — it hunts survivors who never ate the rations.",
      },
    ],
    sec9Eyebrow: "// Section 09",
    sec9Title: "The Revolution & the Final Truth",
    sec9Desc:
      "Inside the dead city, three factions fight over territory and supplies — while the truth behind COMPLIANCE-7 surfaces.",
    factions: [
      {
        name: "The Rebels (Free Districts)",
        detail:
          "Former troopers, students, fishermen, and workers fighting to expose Project Rice and reclaim Lungsod ng Silangan.",
      },
      {
        name: "CRD Remnants",
        detail:
          "Surviving Directorate enforcers barricaded inside fortified supply vaults, desperate to keep the Helios contract buried.",
      },
      {
        name: "Rival Survivors",
        detail:
          "Wandering scavengers loyal to no flag. To them, ammo and supplies matter more than truth.",
      },
    ],
    survivorQuotes: [
      {
        name: "Soldier",
        img: "/portrait-soldier.png",
        quote:
          '"No extraction is coming. Hold the street or the whole district goes under."',
      },
      {
        name: "Kael Vergara",
        img: "/portrait-kael.png",
        quote:
          '"My sister warned them from the start. They silenced her. Now we pay the price."',
      },
      {
        name: "Dr. Lira Vergara",
        img: "/portrait-lira.png",
        quote:
          '"It isn\'t medicine if you can\'t tell people what\'s inside — and the full dossier will get out."',
      },
      {
        name: "Director Rael Montoya",
        img: "/portrait-rael.png",
        quote:
          '"We bought order. They never told us the price was the entire city."',
      },
      {
        name: "Tactical Survivor",
        img: "/portrait-survivor.png",
        quote:
          '"Never touch anything with a CRD ration stamp — and never turn your back on an ally."',
      },
    ],
    operativeNoteLabel: "Playable Operatives · ",
    operativeNoteText:
      "All five operatives — Soldier, Kael, Lira, Rael, and Tactical Survivor — are playable across Wave Survival, AI Battle Royale, and Online Multiplayer, facing mutated horrors including the Horror Stalker and Grimfang Dogs.",
    collectiblesTitle: "Recovered Documents (Collectibles)",
    collectibles: [
      '"Ration Receipt #00417" — manifest of districts that received the first batch.',
      "Field report from a clinic nurse who first noticed abnormal bloodwork.",
      "Call transcript between a Citadel officer and a Helios Bio-Logistics handler.",
      "Diary of a child waiting in line at the District Three ration depot.",
    ],
    broadcastsTitle: "Radio Propaganda Towers",
    broadcasts: [
      '"Eat the Directorate rations, citizens. They are tested and safe."',
      '"Do not listen to saboteurs spreading panic."',
      '"For those who haven\'t claimed yours, boxes remain at the district depot."',
    ],
    closingQuote:
      '"It wasn\'t the virus that killed the city. It was those who served the poison — and forced the districts to say thank you."',
    closingTag: "Here Begins the Revolution.",
    ctaTitle1: "Now you know the story.",
    ctaTitle2: "Are you ready to fight?",
    ctaDesc:
      "Read the Field Manual for weapons and controls, or download the game to start the mission.",
    ctaDownload: "Download REBOLUZYON",
    ctaManual: "Read Field Manual →",
  },
} as const;

export function StoryContent() {
  const { lang } = useLanguage();
  const t = copy[lang];

  return (
    <main className="flex-1">
      {/* Header */}
      <section className="grid-bg relative overflow-hidden border-b border-border/60 pt-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgb(220_38_38/0.1),transparent_60%)]" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <p
            className="font-mono text-xs tracking-widest text-blood uppercase"
            data-aos="fade-up"
          >
            {t.eyebrow}
          </p>

          <h1
            className="mt-3 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl"
            data-aos="fade-up"
            data-aos-delay={80}
          >
            {t.heroTitle1}
            <br />
            <span className="text-ember text-glow">{t.heroTitle2}</span>
          </h1>
          <p
            className="mt-5 max-w-2xl leading-7 text-muted"
            data-aos="fade-up"
            data-aos-delay={160}
          >
            {t.heroLead}
          </p>
          <p
            className="mt-4 max-w-2xl rounded-lg border border-ember/30 bg-surface/80 px-4 py-2.5 font-mono text-xs leading-5 text-muted"
            data-aos="fade-up"
            data-aos-delay={200}
          >
            {t.disclaimer}
          </p>

          {/* TOC */}
          <nav
            className="mt-10 flex flex-wrap gap-2"
            data-aos="fade-up"
            data-aos-delay={240}
            aria-label="Story sections"
          >
            {t.toc.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full border border-border bg-surface px-4 py-2 font-mono text-xs text-muted transition-colors hover:border-ember hover:text-ember"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section 01: Characters */}
        <section
          id="characters"
          className="border-b border-border/60 py-16 sm:py-20"
        >
          <div className="max-w-2xl" data-aos="fade-up">
            <p className="font-mono text-xs tracking-widest text-ember uppercase">
              {t.sec1Eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              {t.sec1Title}
            </h2>
            <p className="mt-3 text-muted">{t.sec1Desc}</p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3 lg:gap-6">
            {t.keyCharacters.map((c, i) => (
              <div key={c.name} data-aos="fade-up" data-aos-delay={i * 90}>
                <div
                  className={`card card-plain h-full rounded-xl border ${c.border} bg-surface p-6`}
                >
                  <p className="font-mono text-xs tracking-widest text-muted uppercase">
                    {c.tag}
                  </p>
                  <h3 className={`mt-2 text-lg font-bold ${c.accent}`}>
                    {c.name}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-ember">
                    {c.role}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {c.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 02: The Deal & US Crimes */}
        <section
          id="deal"
          className="border-b border-border/60 py-16 sm:py-20"
        >
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
            <div data-aos="fade-right">
              <p className="font-mono text-xs tracking-widest text-ember uppercase">
                {t.sec2Eyebrow}
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                {t.sec2Title}
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-7 text-muted sm:text-base">
                <p>
                  {t.sec2P1}
                  <span className="font-mono font-semibold text-foreground">
                    COMPLIANCE-7
                  </span>
                  .
                </p>
                <p>
                  {t.sec2P2a}
                  <span className="font-semibold text-blood">
                    {t.sec2P2Highlight}
                  </span>
                  {t.sec2P2b}
                </p>
                <p>
                  {t.sec2P3a}
                  <span className="font-semibold text-foreground">
                    {t.sec2P3Highlight}
                  </span>
                  {t.sec2P3b}
                </p>
              </div>
            </div>

            <div className="space-y-6" data-aos="fade-left">
              <div className="overflow-hidden rounded-xl border border-border bg-surface">
                <Image
                  src="/story-dossier.jpg"
                  alt="Classified COMPLIANCE-7 dossier and leaked surveillance files"
                  width={1376}
                  height={768}
                  className="aspect-video w-full object-cover"
                />
                <p className="border-t border-border/60 px-4 py-2.5 font-mono text-xs text-muted">
                  {t.dossierCaption}
                </p>
              </div>

              <div className="rounded-xl border border-blood/40 bg-blood/5 p-5">
                <p className="font-mono text-xs font-bold tracking-widest text-blood uppercase">
                  {t.heliosIncidentsTitle}
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                  {t.heliosIncidents.map((item) => (
                    <li key={item}>· {item}</li>
                  ))}
                </ul>
                <p className="mt-3 font-mono text-xs text-foreground/80">
                  {t.heliosIncidentsFooter}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 03: Dr. Lira & Kael */}
        <section
          id="whistleblower"
          className="border-b border-border/60 py-16 sm:py-20"
        >
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div data-aos="fade-right">
              <p className="font-mono text-xs tracking-widest text-ember uppercase">
                {t.sec3Eyebrow}
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                {t.sec3Title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
                {t.sec3Intro}
              </p>
              <blockquote className="mt-5 border-l-4 border-ember pl-4 font-mono text-base font-bold text-foreground">
                {t.liraQuote}
              </blockquote>

              <div className="mt-6 rounded-xl border border-border bg-surface p-5">
                <p className="font-mono text-xs font-bold tracking-widest text-blood uppercase">
                  {t.liraAttacksTitle}
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                  {t.liraAttacks.map((a) => (
                    <li key={a}>· {a}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div data-aos="fade-left">
              <div className="rounded-xl border border-ember/40 bg-surface p-6 sm:p-8">
                <p className="font-mono text-xs tracking-widest text-ember uppercase">
                  {t.kaelEyebrow}
                </p>
                <h3 className="mt-2 text-xl font-bold">{t.kaelTitle}</h3>
                <div className="mt-4 space-y-4 text-sm leading-7 text-muted sm:text-base">
                  <p>{t.kaelP1}</p>
                  <p>{t.kaelP2}</p>
                  <p>
                    {t.kaelP3a}
                    <span className="font-semibold text-ember">
                      {t.kaelP3Highlight}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 04: Corruption & Ayuda Cover-up */}
        <section
          id="corruption"
          className="border-b border-border/60 py-16 sm:py-20"
        >
          <div className="max-w-2xl" data-aos="fade-up">
            <p className="font-mono text-xs tracking-widest text-ember uppercase">
              {t.sec4Eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              {t.sec4Title}
            </h2>
            <p className="mt-3 text-muted">{t.sec4Desc}</p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.corruptionActs.map((c, i) => (
              <div key={c.title} data-aos="fade-up" data-aos-delay={i * 70}>
                <div className="card card-plain h-full rounded-xl border border-border bg-surface p-5">
                  <div className="card-bar mb-3 h-1 w-10 rounded bg-blood/70" />
                  <h3 className="font-semibold">{c.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {c.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div
            className="mt-8 overflow-hidden rounded-xl border border-border"
            data-aos="fade-up"
          >
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-surface">
                  <th className="px-4 py-3 font-mono text-xs tracking-widest text-blood uppercase">
                    {t.coverupCol1}
                  </th>
                  <th className="px-4 py-3 font-mono text-xs tracking-widest text-ember uppercase">
                    {t.coverupCol2}
                  </th>
                </tr>
              </thead>
              <tbody>
                {t.coverupTable.map((row) => (
                  <tr
                    key={row.scandal}
                    className="border-b border-border/60 last:border-0"
                  >
                    <td className="px-4 py-3 text-muted">{row.scandal}</td>
                    <td className="px-4 py-3 font-mono text-foreground">
                      {row.ayuda}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div
            className="mt-6 rounded-xl border border-ember/40 bg-ember/5 p-5"
            data-aos="fade-up"
          >
            <p className="text-sm leading-6 text-muted">
              <span className="font-mono text-xs font-bold tracking-widest text-ember uppercase">
                {t.turningPointLabel}
              </span>
              {t.turningPointText}
              <span className="font-semibold text-foreground">
                {t.turningPointHighlight}
              </span>
            </p>
          </div>
        </section>

        {/* Section 05: Proyektong Bigas */}
        <section
          id="proyekto-bigas"
          className="border-b border-border/60 py-16 sm:py-20"
        >
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
            <div data-aos="fade-right">
              <p className="font-mono text-xs tracking-widest text-ember uppercase">
                {t.sec5Eyebrow}
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                {t.sec5Title}
              </h2>
              <p className="mt-3 leading-7 text-muted">{t.sec5Desc}</p>

              <div className="mt-6 overflow-hidden rounded-xl border border-border">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-border bg-surface">
                      <th className="px-4 py-3 font-mono text-xs tracking-widest text-ember uppercase">
                        {t.ayudaCol1}
                      </th>
                      <th className="px-4 py-3 font-mono text-xs tracking-widest text-blood uppercase">
                        {t.ayudaCol2}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {t.ayudaContents.map((a) => (
                      <tr
                        key={a.item}
                        className="border-b border-border/60 last:border-0"
                      >
                        <td className="px-4 py-3 font-medium">{a.item}</td>
                        <td className="px-4 py-3 text-muted">{a.truth}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div data-aos="fade-left">
              <div className="overflow-hidden rounded-xl border border-border bg-surface">
                <Image
                  src="/story-ayuda.jpg"
                  alt="Ayuda Para sa Bayan rice sacks, medicine blister packs, and blue crystal vials"
                  width={1376}
                  height={768}
                  className="aspect-video w-full object-cover"
                />
                <p className="border-t border-border/60 px-4 py-2.5 font-mono text-xs text-muted">
                  {t.ayudaCaption}
                </p>
              </div>

              <div className="mt-6 rounded-xl border border-border bg-surface p-5">
                <p className="font-mono text-xs font-bold tracking-widest text-ember uppercase">
                  {t.earlyEffectsTitle}
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                  {t.earlyEffects.map((e) => (
                    <li key={e}>· {e}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 06: The Outbreak */}
        <section
          id="outbreak"
          className="border-b border-border/60 py-16 sm:py-20"
        >
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div
              className="overflow-hidden rounded-xl border border-blood/40 bg-surface"
              data-aos="fade-right"
            >
              <Image
                src="/story-outbreak.jpg"
                alt="Lungsod ng Silangan street outbreak at night with abandoned jeepney and infected silhouettes"
                width={1376}
                height={768}
                className="aspect-video w-full object-cover"
              />
              <p className="border-t border-border/60 px-4 py-2.5 font-mono text-xs text-muted">
                {t.outbreakCaption}
              </p>
            </div>

            <div data-aos="fade-left">
              <p className="font-mono text-xs tracking-widest text-blood uppercase">
                {t.sec6Eyebrow}
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                {t.sec6Title}
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-7 text-muted sm:text-base">
                <p>
                  {t.sec6P1a}
                  <span className="font-semibold text-foreground">
                    {t.sec6P1Highlight}
                  </span>
                  {t.sec6P1b}
                </p>
                <p>
                  {t.sec6P2a}
                  <span className="font-semibold text-ember">
                    {t.sec6P2Highlight1}
                  </span>
                  {t.sec6P2b}
                  <span className="font-semibold text-blood">
                    {t.sec6P2Highlight2}
                  </span>
                  {t.sec6P2c}
                </p>
                <p className="font-mono text-xs text-muted">{t.sec6Footer}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 07: Timeline */}
        <section
          id="timeline"
          className="border-b border-border/60 py-16 sm:py-20"
        >
          <div className="max-w-2xl" data-aos="fade-up">
            <p className="font-mono text-xs tracking-widest text-ember uppercase">
              {t.sec7Eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              {t.sec7Title}
            </h2>
            <p className="mt-3 text-muted">{t.sec7Desc}</p>
          </div>

          <div className="mt-10 space-y-4">
            {t.timeline.map((item, i) => (
              <div
                key={item.day}
                data-aos="fade-up"
                data-aos-delay={i * 60}
                className="rounded-xl border border-border bg-surface p-5 sm:p-6"
              >
                <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto]">
                  <div>
                    <span className="inline-block rounded border border-blood/50 bg-blood/10 px-2.5 py-0.5 font-mono text-xs font-bold text-blood">
                      {item.day}
                    </span>
                    <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {item.detail}
                    </p>
                  </div>
                  <div className="w-full overflow-hidden rounded-lg border border-border lg:w-72">
                    <Image
                      src={item.image}
                      alt={item.caption}
                      width={1376}
                      height={768}
                      className="aspect-video w-full object-cover"
                    />
                    <p className="bg-surface-2/70 px-3 py-1.5 font-mono text-[11px] text-muted">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 08: Mutant Origins */}
        <section
          id="mutants"
          className="border-b border-border/60 py-16 sm:py-20"
        >
          <div className="max-w-2xl" data-aos="fade-up">
            <p className="font-mono text-xs tracking-widest text-blood uppercase">
              {t.sec8Eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              {t.sec8Title}
            </h2>
            <p className="mt-3 text-muted">{t.sec8Desc}</p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.mutantOrigins.map((m, i) => (
              <div key={m.name} data-aos="fade-up" data-aos-delay={i * 70}>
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
                    <h3 className="mt-1 font-semibold">{m.name}</h3>
                    <p className="mt-2 text-xs leading-5 text-muted">
                      {m.origin}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 09: Factions, Survivors & Secrets */}
        <section id="factions" className="py-16 sm:py-20">
          <div className="max-w-2xl" data-aos="fade-up">
            <p className="font-mono text-xs tracking-widest text-ember uppercase">
              {t.sec9Eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              {t.sec9Title}
            </h2>
            <p className="mt-3 text-muted">{t.sec9Desc}</p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {t.factions.map((f, i) => (
              <div key={f.name} data-aos="fade-up" data-aos-delay={i * 80}>
                <div className="card card-plain h-full rounded-xl border border-border bg-surface p-6">
                  <div className="card-bar mb-4 h-1 w-10 rounded bg-ember/70" />
                  <h3 className="font-semibold">{f.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {f.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {t.survivorQuotes.map((s, i) => (
              <div
                key={s.name}
                data-aos="fade-up"
                data-aos-delay={i * 70}
                className="w-full md:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)]"
              >
                <div className="flex h-full items-center gap-4 rounded-xl border border-border bg-surface p-4">
                  <Image
                    src={s.img}
                    alt={s.name}
                    width={96}
                    height={96}
                    className="h-16 w-16 shrink-0 rounded-lg border border-border object-cover"
                  />
                  <div>
                    <p className="font-mono text-xs font-bold text-ember uppercase">
                      {s.name}
                    </p>
                    <p className="mt-1 text-xs italic leading-5 text-muted">
                      {s.quote}
                    </p>
                  </div>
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
                {t.operativeNoteLabel}
              </span>
              {t.operativeNoteText}
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div
              className="rounded-xl border border-border bg-surface p-5"
              data-aos="fade-right"
            >
              <p className="font-mono text-xs font-bold tracking-widest text-ember uppercase">
                {t.collectiblesTitle}
              </p>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                {t.collectibles.map((c) => (
                  <li key={c}>· {c}</li>
                ))}
              </ul>
            </div>
            <div
              className="rounded-xl border border-blood/40 bg-blood/5 p-5"
              data-aos="fade-left"
            >
              <p className="font-mono text-xs font-bold tracking-widest text-blood uppercase">
                {t.broadcastsTitle}
              </p>
              <ul className="mt-3 space-y-2 text-sm italic leading-6 text-muted">
                {t.broadcasts.map((b) => (
                  <li key={b}>· {b}</li>
                ))}
              </ul>
            </div>
          </div>

          <div
            className="mt-8 rounded-xl border border-blood/50 bg-surface p-6 text-center sm:p-8"
            data-aos="zoom-in"
          >
            <p className="text-base italic leading-7 text-foreground sm:text-lg">
              {t.closingQuote}
            </p>
            <p className="mt-4 font-mono text-sm font-bold tracking-widest text-ember text-glow uppercase">
              {t.closingTag}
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
              {t.ctaTitle1}{" "}
              <span className="text-ember">{t.ctaTitle2}</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-muted">{t.ctaDesc}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="/api/download?file=exe"
                className="btn rounded-md bg-ember px-8 py-3.5 text-sm font-semibold text-black [--btn-corner:rgb(0_0_0/0.55)] hover:bg-ember-dim"
              >
                {t.ctaDownload}
              </a>
              <Link
                href="/docs"
                transitionTypes={["nav-forward"]}
                className="btn rounded-md border border-border px-8 py-3.5 text-sm font-semibold text-foreground hover:border-ember hover:text-ember"
              >
                {t.ctaManual}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
