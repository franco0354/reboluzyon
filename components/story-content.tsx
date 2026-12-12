"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage, type Lang } from "@/components/language-provider";

const copy = {
  fil: {
    eyebrow: "// Classified Dossier · Case File: Proyekto Bigas",
    heroTitle1: "Hindi ang virus ang",
    heroTitle2: "pumatay sa bayan.",
    heroLead:
      "Bago nagkaroon ng mga zombie, matagal nang nahaharap ang Pilipinas sa matinding korapsyon, mga lihim na kasunduan sa labas ng bansa, at ayudang ginamit para patahimikin ang taumbayan. Ito ang buong kwento ng pagbagsak ng Pilipinas noong 2036.",
    disclaimer:
      "Kathang-isip lamang. Lahat ng tauhan, ahensya, at pangyayari ay likha para sa laro.",
    toc: [
      { href: "#characters", label: "Mga Tauhan" },
      { href: "#deal", label: "Ang Kasunduan" },
      { href: "#sarita", label: "Si Sarita & Pilo" },
      { href: "#corruption", label: "Korapsyon & Ayuda" },
      { href: "#proyekto-bigas", label: "Proyektong Bigas" },
      { href: "#outbreak", label: "Ang Outbreak" },
      { href: "#timeline", label: "Day 0 – Day 7" },
      { href: "#mutants", label: "Pinagmulan ng Mutants" },
      { href: "#factions", label: "Mga Grupo & Lihim" },
    ],
    sec1Eyebrow: "// Section 01",
    sec1Title: "Mga Pangunahing Tauhan",
    sec1Desc:
      "Tatlong pangalan sa gitna ng pagbagsak — ang pumirma sa kasunduan, ang naglakas-loob tumutol, at ang sundalong naghahanap ng katotohanan.",
    keyCharacters: [
      {
        name: "Pangulong BonBonZ",
        role: "Pangulo ng Pilipinas",
        tag: "Palasyo · Pilot Program",
        accent: "text-blood",
        border: "border-blood/40",
        detail:
          "Pumirma sa lihim na kasunduan kasama ang US kapalit ng bilyun-bilyong dolyar na 'development aid', bagong sandata, at proteksyon sa pulitika. Ginamit ang Proyektong Bigas para patahimikin ang galit ng bayan.",
      },
      {
        name: "VP Sarita",
        role: "Pangalawang Pangulo",
        tag: "Ang Tumutol · Nawawala",
        accent: "text-ember",
        border: "border-ember/40",
        detail:
          "Tanging opisyal na nagbasa ng buong kasunduan at tumangging pumirma sa 'mass distribution protocol'. Pinahiya, binawasan ng pondo, at pinagbintangan — bago nagpadala ng naka-encrypt na mensahe kay Pilo.",
      },
      {
        name: "Pilo (Soldier)",
        role: "Ang Bida · Dating Sundalo",
        tag: "Playable Survivor",
        accent: "text-foreground",
        border: "border-border",
        detail:
          "Kapatid ni Sarita na umalis sa serbisyo matapos tumanggi sa utos na nagpahamak sa mga sibilyan. Hindi kumain ng ayuda dahil sa pagiging maingat. Ngayon, hinahanap niya si Sarita at ang buong katotohanan.",
      },
    ],
    sec2Eyebrow: "// Section 02 · 2031–2033",
    sec2Title: "Ang Kasunduan at mga Krimen na Hindi Naparusahan",
    sec2P1:
      "Matapos ang sunod-sunod na gyera sa Silangang Europa, Gitnang Silangan, at Pasipiko, nauubusan na ng pondo at sundalo ang Estados Unidos. Pero may bago silang armas na hindi nangangailangan ng baril: ang ",
    sec2P2a:
      "Dinisenyo ito para pahinain ang pagtutol at pamanhirin ang galit ng tao. Sa laboratoryo, maayos ang resulta. Pero sa mga bilanggo ng digmaan, pumalpak ito — sa ilan, ",
    sec2P2Highlight: "hindi pagkamanhid kundi matinding gutom",
    sec2P2b: " ang lumabas.",
    sec2P3a:
      "Ayaw itapon ng mga siyentipiko ang proyekto dahil sa laki ng ginastos. Naghanap sila ng bansang may mahinang bantay at pangulong kayang bilhin. Dumating ang alok kay ",
    sec2P3Highlight: "Pangulong BonBonZ",
    sec2P3b:
      ': bilyun-bilyong dolyar na "development aid," bagong sandata, at proteksyon sa pulitika kapalit ng isang buong bansang "Pilot Program."',
    dossierCaption: "Leaked file — COMPLIANCE-7 Pilot Program Memorandum",
    usCrimesTitle: "Mga Krimeng Nakalusot Noon",
    usCrimes: [
      "Isang dayuhang sundalo ang pumatay sa isang babae sa Subic — ilang buwan lang nakulong sa loob pa ng sariling base.",
      "Sa Mindanao, may 'joint training' na nauwi sa pagkamatay ng mga sibilyan, pero tinawag lang na 'collateral incident'.",
      "Mga barkong nagtapon ng basura at kemikal sa karagatan ng Pilipinas nang walang nanagot.",
      "Mga anak ng sundalo na iniwan at hindi kailanman kinilala.",
    ],
    usCrimesFooter:
      'Kaya nang tumagas ang dokumento ng Pilot Program, walang naniwala. Sagot ng Palasyo: "Fake news po iyan."',
    sec3Eyebrow: "// Section 03",
    sec3Title: "Si Sarita, ang Nag-iisang Tumutol",
    sec3Intro:
      'Si VP Sarita ay nasa gitna ng gabinete — hindi buong kaaway at hindi buong kakampi. Siya lang ang nagbasa ng buong kasunduan at tumangging pumirma sa "mass distribution protocol."',
    saritaQuote: '"Hindi gamot ang hindi mo masasabi kung ano ang laman."',
    saritaAttacksTitle: "Paninira — Hindi Pisikal, Kundi Sa Publiko",
    saritaAttacks: [
      "Naglabas ang Palasyo ng ulat na may 'ghost projects' daw sa opisina niya.",
      "Pinalabas sa balita na hindi niya kayang pamahalaan ang sarili niyang departamento.",
      "Ininterbyu ang mga dating kasamahan at pinasalita laban sa kanya sa harap ng kamera.",
      "Binawasan ang pondo ng opisina niya at pinahiya siya sa harap ng buong gabinete.",
      "Kapag nagtatanong siya sa Ayuda Program, ang sagot ng pangulo: 'Ma'am, baka naman may personal po kayong interes?'",
    ],
    piloEyebrow: "// Ang Mensahe Kay Pilo",
    piloTitle: "Ang Kapatid na Tumalikod sa Pulitika",
    piloP1:
      "Si Pilo ay dating sundalo na umalis sa serbisyo matapos tumanggi sa isang utos na nagpahamak sa mga sibilyan. Namuhay siyang tahimik, malayo sa pulitika.",
    piloP2:
      "Hindi niya kinain ang ayuda — hindi dahil alam niya ang lason, kundi dahil sadyang maingat siya. Iyon ang tanging dahilan kung bakit buhay pa siya nang bumagsak ang lungsod.",
    piloP3a:
      "Sa mga huling oras bago maputol ang komunikasyon, nagpadala si Sarita ng isang naka-encrypt na mensahe sa kanya. Mula noon, iisa na lang ang misyon ni Pilo: ",
    piloP3Highlight:
      "hanapin si Sarita bago maunahan ng mga tauhan ng pangulo, at ilabas ang buong katotohanan.",
    sec4Eyebrow: "// Section 04 · 2031–2035",
    sec4Title: "Korapsyon at ang Ayudang Pantakip",
    sec4Desc:
      "Bago pa dumating ang compound mula sa US, bulok na ang sistema. Tuwing may eskandalo, nagbabato ang Palasyo ng ayuda para mawala sa headline ang nakawan — hanggang sa hindi na ito gumana.",
    corruptionActs: [
      {
        title: "Ghost Flood Control & Kalsada",
        detail:
          "Nabayaran na ng bilyun-bilyon, pero nananatiling baha ang mga barangay at putik ang mga daan.",
      },
      {
        title: "Ghost Projects & Beneficiaries",
        detail:
          "Mga paaralan, tulay, at pangalan ng tao na nasa papel lang para maibulsa ang pondo.",
      },
      {
        title: "Kickback sa Kontratista",
        detail:
          "Mga kaalyado at kamag-anak ang nananalo sa bidding, habang pinaghahatian ang pondo.",
      },
      {
        title: "Pekeng Bigas & Expired na Gamot",
        detail:
          "Mga bodegang puno ng sako na kalahati ay buhangin, at gamot na lampas na sa expiry.",
      },
      {
        title: "Vote Buying & Political Dynasty",
        detail:
          "Sobre sa araw ng halalan at iisang pamilya mula mayor hanggang senador, kaya walang makakasuhan.",
      },
      {
        title: "Confidential Funds",
        detail:
          "Milyun-milyong pisong lihim na pondo na ginagastos nang walang malinaw na resibo.",
      },
    ],
    coverupCol1: "Eskandalo",
    coverupCol2: "Ibinabatong Ayuda (Pantakip)",
    coverupTable: [
      {
        scandal: "Nabunyag ang ghost flood control",
        ayuda: '"Ayuda para sa mga binaha"',
      },
      {
        scandal: "Nahuli ang kontratistang kaalyado",
        ayuda: '"Libreng bigas sa 4Ps"',
      },
      {
        scandal: "Nag-viral ang resibo ng confidential funds",
        ayuda: '"Cash assistance para sa mahihirap"',
      },
      {
        scandal: "Nagkaroon ng malakihang protesta",
        ayuda: '"Pamasko ng pangulo"',
      },
    ],
    turningPointLabel: "2034 Turning Point · ",
    turningPointText:
      "Nang hindi na kayang takpan ng ordinaryong ayuda ang galit ng bayan — lalo na nang lumabas ang mga whistleblower at luxury assets ng mga opisyal — tinanggap ng Palasyo ang alok ng US: huwag nang itago ang nakaw, kundi ",
    turningPointHighlight: "alisin mismo ang kakayahan ng tao na magalit.",
    sec5Eyebrow: "// Section 05 · Q3 2035",
    sec5Title: 'Proyektong Bigas: "Ayuda Para sa Bayan"',
    sec5Desc:
      "Pumila ang mga tao sa init ng araw para sa libreng kahon. May mga nakapansin na kakaiba ang lasa at amoy ng bigas, pero kapag libre, kinakain. Sa loob ng ilang buwan, tumahimik ang mga rally at dumami ang nakatulala sa kalsada.",
    ayudaCol1: "Laman ng Ayuda",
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
        item: '"Libreng gamot sa rehab"',
        truth:
          "Dinagdagan ng blue crystal — bagong droga na mas mabilis magpasunod at mas mabilis magpa-adik",
      },
      {
        item: "De-lata at noodles",
        truth: "May bakas ng COMPLIANCE-7 sa mga pampalasa",
      },
    ],
    ayudaCaption: "Barangay distribution stockpile — Ayuda Batch #00417",
    earlyEffectsTitle: "Senyales ng Unang Epekto",
    earlyEffects: [
      "Biglang tumahimik ang mga protesta sa lungsod.",
      "Hindi na nagagalit ang mga tao sa balita.",
      'Dumami ang mga nakatulala sa kalsada at naghahanap ng "gamot" tuwing hatinggabi.',
      'Sa Washington, "Successful Pilot" ang ulat; sa Malacañang, dumating ang bagong armas.',
    ],
    outbreakCaption:
      "First wave — Metro Manila street sector, 40 minutes after Patient Zero",
    sec6Eyebrow: "// Section 06 · Ang Lambat na Nagbutas",
    sec6Title: "Nang Mag-overdose ang Bayan",
    sec6P1a:
      "Hindi nila inasahan na iba-iba ang reaksyon ng katawan. Sa ikalawang taon, naipon sa dugo ang compound. Ang mga umabot sa overdose ng ",
    sec6P1Highlight: "blue crystal",
    sec6P1b:
      " ang unang nagbago: 42°C na lagnat, nanigas na panga, namuting mata, at gutom na hindi napapawi.",
    sec6P2a: "Ang unang naitalang kaso ay si ",
    sec6P2Highlight1: "Mang Berting",
    sec6P2b:
      ", 54 anyos na tricycle driver sa Tondo. Namatay siya sa gitna ng pila ng ayuda — at ",
    sec6P2Highlight2: "bumangon makalipas ang apatnapung minuto",
    sec6P2c:
      ". Isang gabi lang ang kinailangan para kumalat sa buong lungsod.",
    sec6Footer:
      'Opisyal na ulat ng gobyerno noong unang gabi: "Riot-related deaths."',
    sec7Eyebrow: "// Section 07 · Ang Pagbagsak",
    sec7Title: "Pitong Araw: Day 0 – Day 7",
    sec7Desc:
      "Mula sa mga unang putol na livestream hanggang sa paglikas ng pangulo at pag-iwan sa buong bansa.",
    timeline: [
      {
        day: "DAY 0",
        title: "Mga Unang Ulat",
        detail:
          "Sunod-sunod na ulat ng 'mga lasing na nanggugulo' sa Maynila, Cebu, at Davao. Pinutol ng gobyerno ang mga live video sa social media.",
        image: "/story-day0.jpg",
        caption: "Signal lost — live streams cut across Metro Manila, day 0",
      },
      {
        day: "DAY 1",
        title: "Evacuation Route Alpha",
        detail:
          "Ipinag-utos ang evacuation, pero nakasara ang tulay. Nasunog ang isang jeepney sa EDSA at humarang sa dalawang linya — dito kuha ang unang recovered photo.",
        image: "/story-deadbody-2.jpg",
        caption: "Recovered photo — evacuation route, day 1",
      },
      {
        day: "DAY 2",
        title: "Pagtakas at Pagsisi",
        detail:
          "Nagpahayag si Pangulong BonBonZ na 'kontrolado ang sitwasyon' habang lumilipad na ang private jet niya papuntang US base. Pinaratangan niyang si VP Sarita ang nagkalat ng kaguluhan.",
        image: "/story-day2.jpg",
        caption: "Airstrip departure — private jet leaving Manila, day 2",
      },
      {
        day: "DAY 2 (GABI)",
        title: "Pagkawala ni Sarita",
        detail:
          "Nawala si VP Sarita sa lahat ng opisyal na ulat. Walang nakakaalam kung nahuli, nakatakas, o nagtatago siya.",
        image: "/story-day2-night.jpg",
        caption:
          "Abandoned office — last known signal from VP Sarita, day 2 night",
      },
      {
        day: "DAY 3",
        title: "Pagbagsak ng Downtown",
        detail:
          "Bumagsak ang downtown. Lumaban ang mga pulis, sundalo, at ordinaryong mamamayan gamit ang kahit anong sandata. Kuha ng huling buhay na reporter ang larawan sa sektor na ito.",
        image: "/story-deadbody.jpg",
        caption: "Recovered photo — downtown sector, day 3 of the collapse",
      },
      {
        day: "DAY 5",
        title: "Paglikas ng mga Ahente",
        detail:
          "Dumating ang mga eroplano ng US — hindi para tumulong, kundi para kunin ang mga siyentipiko, sample, at dokumento. Ni isang sibilyan ay walang isinakay.",
        image: "/story-day5.jpg",
        caption: "Airstrip extraction — scientists & samples only, day 5",
      },
      {
        day: "DAY 7",
        title: "Katahimikan",
        detail:
          "Nagsara ang mga radyo. Naging tahimik ang buong bansa, maliban sa mga ungol at putok ng baril sa malayo.",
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
          "Dating mga pulis at sundalong gumamit ng 'gamot' ng gobyerno. Namaga ang kalamnan at hindi na nakakaramdam ng sakit.",
      },
      {
        name: "Mutant Tank",
        tier: "Toxic Boss",
        img: "/enemies/mutant-tank.png",
        origin:
          "Mga namatay sa loob ng water treatment facility na dinumihan ng kemikal. Maitim at nakalalason ang lamang-loob.",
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
          "Ang unang tumanggap ng buong dosis sa lab. Pinakamalakas at pinakamatalino — hinahanap nito ang mga hindi kailanman kumain ng ayuda.",
      },
    ],
    sec9Eyebrow: "// Section 09",
    sec9Title: "Ang Reboluzyon at ang Pinakamalaking Katotohanan",
    sec9Desc:
      "Sa gitna ng patay na lungsod, tatlong grupo ang nag-aagawan sa kapangyarihan at supply — habang unti-unting lumalabas ang lihim ng COMPLIANCE-7.",
    factions: [
      {
        name: "Mga Rebelde",
        detail:
          "Mga dating sundalo, estudyante, magsasaka, at manggagawang naghahanap ng katotohanan. Layunin nilang ilantad ang Proyektong Bigas at mabawi ang bansa.",
      },
      {
        name: "Gov't Remnants",
        detail:
          "Mga natitirang opisyal na nagkukuta sa mga ligtas na gusali at ayaw maungkat ang kanilang mga kasalanan.",
      },
      {
        name: "Rival Survivors",
        detail:
          "Mga naglalakbay na walang pinapanigan. Para sa kanila, supply at bala ang mas mahalaga kaysa katotohanan.",
      },
    ],
    survivorQuotes: [
      {
        name: "Soldier (Pilo)",
        img: "/portrait-soldier.png",
        quote:
          '"Sinabi ni Ate noong una pa. Pinahiya nila siya. Ngayon kami ang magbabayad."',
      },
      {
        name: "Recon",
        img: "/portrait-recon.png",
        quote: '"Huwag mong kakainin ang kahit anong may tatak ng ayuda."',
      },
      {
        name: "Cyber",
        img: "/portrait-cyber.png",
        quote: '"Ginawa nila ako para sumunod. Ngayon pipiliin kong lumaban."',
      },
    ],
    cyberLabel: "Lihim ng Cyber Suit · ",
    cyberText:
      "Si Cyber ay hindi basta powered armor — ginawa ang suit sa mismong lab ng COMPLIANCE-7. Ito ang dahilan kung bakit nasa kanya ang pinakamalaking sagot, at ang pinakamabigat na kasalanan.",
    collectiblesTitle: "Recovered Documents (Collectibles)",
    collectibles: [
      '"Resibo ng Ayuda #00417" — listahan ng mga barangay na nabigyan ng unang batch.',
      "Ulat ng isang nurse na unang nakapansin ng kakaibang pagbabago sa dugo.",
      "Transcript ng tawag ng isang opisyal ng Palasyo sa Amerikanong ahente.",
      "Talaarawan ng isang batang sabik na naghihintay sa pila ng ayuda.",
    ],
    broadcastsTitle: "Radio Propaganda Towers",
    broadcasts: [
      '"Kumain po tayo ng ayuda, mga kababayan. Ligtas po iyan."',
      '"Huwag po kayong maniwala sa mga nagkakalat ng takot."',
      '"Sa mga hindi pa nakakakuha, may natitira pa po sa barangay hall."',
    ],
    closingQuote:
      '"Hindi ang virus ang pumatay sa bayan. Ang pumatay sa bayan ay ang mga nagpakain ng lason, at ang mga nagpasalamat pa."',
    closingTag: "Dito Nagsisimula ang Reboluzyon.",
    ctaTitle1: "Alam mo na ang katotohanan.",
    ctaTitle2: "Handa ka na bang lumaban?",
    ctaDesc:
      "Basahin ang Field Manual para sa armas at controls, o i-download na ang laro para simulan ang misyon.",
    ctaDownload: "Download REBOLUZYON",
    ctaManual: "Read Field Manual →",
  },
  en: {
    eyebrow: "// Classified Dossier · Case File: Proyekto Bigas",
    heroTitle1: "It wasn't the virus",
    heroTitle2: "that killed the nation.",
    heroLead:
      "Before the undead walked the streets, the Philippines was already drowning in corruption, secret foreign deals, and relief aid weaponized to silence the public. This is the full story of the 2036 collapse.",
    disclaimer:
      "Work of fiction. All characters, agencies, and events are created for the game.",
    toc: [
      { href: "#characters", label: "Key Figures" },
      { href: "#deal", label: "The Deal" },
      { href: "#sarita", label: "Sarita & Pilo" },
      { href: "#corruption", label: "Corruption & Aid" },
      { href: "#proyekto-bigas", label: "Project Rice" },
      { href: "#outbreak", label: "The Outbreak" },
      { href: "#timeline", label: "Day 0 – Day 7" },
      { href: "#mutants", label: "Mutant Origins" },
      { href: "#factions", label: "Factions & Secrets" },
    ],
    sec1Eyebrow: "// Section 01",
    sec1Title: "Key Figures",
    sec1Desc:
      "Three names at the center of the collapse — the president who signed the deal, the vice president who refused, and the soldier searching for the truth.",
    keyCharacters: [
      {
        name: "President BonBonZ",
        role: "President of the Philippines",
        tag: "Palace · Pilot Program",
        accent: "text-blood",
        border: "border-blood/40",
        detail:
          "Signed a secret deal with the US in exchange for billions in 'development aid,' military hardware, and political protection. Used Project Rice to pacify public outrage.",
      },
      {
        name: "VP Sarita",
        role: "Vice President",
        tag: "The Dissenter · Missing",
        accent: "text-ember",
        border: "border-ember/40",
        detail:
          "The only official who read the full agreement and refused to sign the 'mass distribution protocol.' Publicly smeared, defunded, and blamed — before sending an encrypted message to Pilo.",
      },
      {
        name: "Pilo (Soldier)",
        role: "Protagonist · Former Soldier",
        tag: "Playable Survivor",
        accent: "text-foreground",
        border: "border-border",
        detail:
          "Sarita's brother who left the military after refusing an order that endangered civilians. Never ate the relief aid out of sheer caution. Now he's hunting for Sarita and the truth.",
      },
    ],
    sec2Eyebrow: "// Section 02 · 2031–2033",
    sec2Title: "The Secret Deal & Unpunished Crimes",
    sec2P1:
      "After years of endless wars in Eastern Europe, the Middle East, and the Pacific, the United States was running out of money and troops. So they turned to a quieter weapon that didn't need bullets: ",
    sec2P2a:
      "Engineered to suppress dissent and numb anger, it worked in the lab. On prisoners of war, it backfired — instead of obedience, some subjects developed ",
    sec2P2Highlight: "an insatiable, violent hunger",
    sec2P2b: ".",
    sec2P3a:
      "Unwilling to scrap a multi-billion-dollar project, scientists looked for a country with weak oversight and a leader for sale. The offer reached ",
    sec2P3Highlight: "President BonBonZ",
    sec2P3b:
      ': billions in "development aid," new weapons, and political immunity in exchange for a nationwide "Pilot Program."',
    dossierCaption: "Leaked file — COMPLIANCE-7 Pilot Program Memorandum",
    usCrimesTitle: "A History of Impunity",
    usCrimes: [
      "A foreign soldier killed a woman in Subic — serving only months inside their own base.",
      "In Mindanao, a 'joint training' operation killed civilians and was written off as a 'collateral incident.'",
      "Foreign ships dumped toxic waste and chemicals into Philippine waters with zero accountability.",
      "Children of stationed troops abandoned without recognition.",
    ],
    usCrimesFooter:
      'So when documents about the Pilot Program leaked, nobody believed them. The Palace called it "fake news."',
    sec3Eyebrow: "// Section 03",
    sec3Title: "Sarita, the Lone Dissenter",
    sec3Intro:
      'VP Sarita stood in the middle of the cabinet — neither full ally nor open enemy. She was the only one who read the entire agreement and refused to witness the "mass distribution protocol."',
    saritaQuote: '"It isn\'t medicine if you can\'t tell people what\'s inside."',
    saritaAttacksTitle: "Character Assassination — Never Physical, Always Public",
    saritaAttacks: [
      "The Palace leaked fabricated reports accusing her office of 'ghost projects.'",
      "State-aligned media painted her as incompetent to run her own department.",
      "Former colleagues were paraded on camera to speak against her.",
      "Her office budget was slashed and she was humiliated in front of the cabinet.",
      "Whenever she questioned the Aid Program, the President replied: 'Ma'am, perhaps you have a personal agenda?'",
    ],
    piloEyebrow: "// The Message to Pilo",
    piloTitle: "The Brother Who Walked Away",
    piloP1:
      "Pilo is a former soldier who left the service after refusing an order that put civilians in harm's way. He lived quietly, far from his family's political battles.",
    piloP2:
      "He never touched the relief goods — not because he knew about the poison, but out of habit and caution. That single habit kept him alive when the city fell.",
    piloP3a:
      "In the final hours before communications died, Sarita sent him an encrypted message. From that moment on, Pilo had one mission: ",
    piloP3Highlight:
      "find Sarita before the President's men do, and expose the truth.",
    sec4Eyebrow: "// Section 04 · 2031–2035",
    sec4Title: "Corruption & the Aid Cover-Up",
    sec4Desc:
      "Long before the US compound arrived, the system was already rotten. Every time a scandal broke, the Palace flooded the streets with relief aid to bury the headlines — until it stopped working.",
    corruptionActs: [
      {
        title: "Ghost Flood Control & Roads",
        detail:
          "Billions paid out, yet neighborhoods stayed underwater and roads remained mud.",
      },
      {
        title: "Ghost Projects & Beneficiaries",
        detail:
          "Schools, bridges, and recipient lists that existed only on paper to pocket public funds.",
      },
      {
        title: "Contractor Kickbacks",
        detail:
          "Allies and relatives won every bid while officials split the budget behind closed doors.",
      },
      {
        title: "Fake Rice & Expired Medicine",
        detail:
          "Warehouses stacked with sacks cut with grit and expired pills passed off as aid.",
      },
      {
        title: "Vote Buying & Political Dynasties",
        detail:
          "Cash envelopes on election day and one family holding mayor to senator — guaranteeing zero prosecution.",
      },
      {
        title: "Confidential Funds",
        detail:
          "Millions in secret slush funds spent without receipts or oversight.",
      },
    ],
    coverupCol1: "Scandal",
    coverupCol2: "Relief Aid Cover-Up",
    coverupTable: [
      {
        scandal: "Ghost flood control exposed",
        ayuda: '"Emergency flood relief"',
      },
      {
        scandal: "Allied contractor caught",
        ayuda: '"Free rice for 4Ps"',
      },
      {
        scandal: "Confidential fund receipts leaked",
        ayuda: '"Cash assistance for the poor"',
      },
      {
        scandal: "Nationwide protests erupted",
        ayuda: '"Presidential holiday packs"',
      },
    ],
    turningPointLabel: "2034 Turning Point · ",
    turningPointText:
      "When ordinary aid could no longer contain public anger — especially after whistleblowers exposed officials' luxury assets — the Palace accepted the US offer: stop hiding the theft, and ",
    turningPointHighlight: "remove the people's ability to feel anger at all.",
    sec5Eyebrow: "// Section 05 · Q3 2035",
    sec5Title: 'Project Rice: "Aid for the Nation"',
    sec5Desc:
      "Citizens lined up under the blazing sun for free boxes. Some noticed the rice tasted and smelled strange, but when it's free, you eat it. Within months, street protests vanished and people stared blankly along the roads.",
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
        item: '"Free rehab medication"',
        truth:
          "Spiked with blue crystal — a synthetic drug designed for rapid addiction and obedience",
      },
      {
        item: "Canned goods & noodles",
        truth: "Trace levels of COMPLIANCE-7 mixed into the seasoning",
      },
    ],
    ayudaCaption: "Barangay distribution stockpile — Ayuda Batch #00417",
    earlyEffectsTitle: "Early Warning Signs",
    earlyEffects: [
      "Street rallies and protests suddenly went silent.",
      "People stopped reacting to corruption news.",
      'More citizens wandered the streets dazed, craving "medicine" at midnight.',
      'Washington logged it as a "Successful Pilot"; Malacañang received its first shipment of new military hardware.',
    ],
    outbreakCaption:
      "First wave — Metro Manila street sector, 40 minutes after Patient Zero",
    sec6Eyebrow: "// Section 06 · The Breaking Point",
    sec6Title: "When the Nation Overdosed",
    sec6P1a:
      "They never accounted for how differently bodies would react. By year two, the compound had built up in the bloodstream. Those who overdosed on ",
    sec6P1Highlight: "blue crystal",
    sec6P1b:
      " turned first: 42°C fevers, locked jaws, bleached eyes, and an uncontrollable urge to bite.",
    sec6P2a: "The first recorded case was ",
    sec6P2Highlight1: "Mang Berting",
    sec6P2b:
      ", a 54-year-old tricycle driver in Tondo. He collapsed in the aid line — and ",
    sec6P2Highlight2: "stood back up forty minutes later",
    sec6P2c: ". It took a single night to tear through the city.",
    sec6Footer: 'Official government report on night one: "Riot-related deaths."',
    sec7Eyebrow: "// Section 07 · The Collapse",
    sec7Title: "Seven Days: Day 0 – Day 7",
    sec7Desc:
      "From the first cut livestreams to the president's escape and a nation left behind.",
    timeline: [
      {
        day: "DAY 0",
        title: "First Reports",
        detail:
          "Reports of 'violent drunks' surged across Manila, Cebu, and Davao. The government killed livestreams across social media.",
        image: "/story-day0.jpg",
        caption: "Signal lost — live streams cut across Metro Manila, day 0",
      },
      {
        day: "DAY 1",
        title: "Evacuation Route Alpha",
        detail:
          "Evacuation was ordered, but the bridge was sealed. A burning jeepney on EDSA blocked two lanes — where the first recovered photo was taken.",
        image: "/story-deadbody-2.jpg",
        caption: "Recovered photo — evacuation route, day 1",
      },
      {
        day: "DAY 2",
        title: "Escape & Blame",
        detail:
          "President BonBonZ announced 'the situation is under control' while his private jet took off for a US base. He blamed VP Sarita for sparking the chaos.",
        image: "/story-day2.jpg",
        caption: "Airstrip departure — private jet leaving Manila, day 2",
      },
      {
        day: "DAY 2 (NIGHT)",
        title: "Sarita Vanishes",
        detail:
          "VP Sarita disappeared from all official logs. Nobody knows whether she was captured, escaped, or went underground.",
        image: "/story-day2-night.jpg",
        caption:
          "Abandoned office — last known signal from VP Sarita, day 2 night",
      },
      {
        day: "DAY 3",
        title: "Downtown Falls",
        detail:
          "Downtown collapsed. Police, soldiers, and civilians fought with whatever weapons they could scavenge. The last surviving reporter captured this sector.",
        image: "/story-deadbody.jpg",
        caption: "Recovered photo — downtown sector, day 3 of the collapse",
      },
      {
        day: "DAY 5",
        title: "Extraction",
        detail:
          "US cargo planes landed — not to rescue citizens, but to extract scientists, samples, and server drives. Not a single civilian boarded.",
        image: "/story-day5.jpg",
        caption: "Airstrip extraction — scientists & samples only, day 5",
      },
      {
        day: "DAY 7",
        title: "Dead Air",
        detail:
          "Radio stations went silent. The entire country fell quiet, broken only by distant groans and gunfire.",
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
          "Former police and soldiers who took government-issued 'meds.' Swollen muscle mass, completely numb to pain.",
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
          "The very first lab subject given the full dose. Strongest and smartest of them all — it hunts survivors who never ate the aid.",
      },
    ],
    sec9Eyebrow: "// Section 09",
    sec9Title: "The Revolution & the Final Truth",
    sec9Desc:
      "Inside the dead city, three factions fight over territory and supplies — while the truth behind COMPLIANCE-7 surfaces.",
    factions: [
      {
        name: "The Rebels",
        detail:
          "Former soldiers, students, farmers, and workers fighting to expose Project Rice and reclaim the nation.",
      },
      {
        name: "Gov't Remnants",
        detail:
          "Surviving officials barricaded inside fortified compounds, desperate to keep their crimes buried.",
      },
      {
        name: "Rival Survivors",
        detail:
          "Wandering scavengers loyal to no flag. To them, ammo and supplies matter more than truth.",
      },
    ],
    survivorQuotes: [
      {
        name: "Soldier (Pilo)",
        img: "/portrait-soldier.png",
        quote:
          '"My sister warned them from the start. They humiliated her. Now we pay the price."',
      },
      {
        name: "Recon",
        img: "/portrait-recon.png",
        quote: '"Never touch anything with a relief-aid stamp on it."',
      },
      {
        name: "Cyber",
        img: "/portrait-cyber.png",
        quote: '"They built me to obey. Now I choose to fight."',
      },
    ],
    cyberLabel: "Secret of the Cyber Suit · ",
    cyberText:
      "Cyber isn't ordinary powered armor — the suit was forged inside the COMPLIANCE-7 lab itself. That's why it holds the biggest answer, and the heaviest sin.",
    collectiblesTitle: "Recovered Documents (Collectibles)",
    collectibles: [
      '"Ayuda Receipt #00417" — manifest of barangays that received the first batch.',
      "Field report from a nurse who first noticed abnormal bloodwork.",
      "Call transcript between a Palace official and a US handler.",
      "Diary of a child waiting in line for the relief box.",
    ],
    broadcastsTitle: "Radio Propaganda Towers",
    broadcasts: [
      '"Eat the relief aid, countrymen. It is completely safe."',
      '"Do not listen to those spreading fear."',
      '"For those who haven\'t claimed yours, supplies remain at the barangay hall."',
    ],
    closingQuote:
      '"It wasn\'t the virus that killed the nation. It was those who served the poison — and forced us to say thank you."',
    closingTag: "Here Begins the Revolution.",
    ctaTitle1: "Now you know the truth.",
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
            className="mt-3 font-mono text-xs text-muted/80"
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
                  {t.usCrimesTitle}
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                  {t.usCrimes.map((item) => (
                    <li key={item}>· {item}</li>
                  ))}
                </ul>
                <p className="mt-3 font-mono text-xs text-foreground/80">
                  {t.usCrimesFooter}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 03: Sarita & Pilo */}
        <section
          id="sarita"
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
                {t.saritaQuote}
              </blockquote>

              <div className="mt-6 rounded-xl border border-border bg-surface p-5">
                <p className="font-mono text-xs font-bold tracking-widest text-blood uppercase">
                  {t.saritaAttacksTitle}
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                  {t.saritaAttacks.map((a) => (
                    <li key={a}>· {a}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div data-aos="fade-left">
              <div className="rounded-xl border border-ember/40 bg-surface p-6 sm:p-8">
                <p className="font-mono text-xs tracking-widest text-ember uppercase">
                  {t.piloEyebrow}
                </p>
                <h3 className="mt-2 text-xl font-bold">{t.piloTitle}</h3>
                <div className="mt-4 space-y-4 text-sm leading-7 text-muted sm:text-base">
                  <p>{t.piloP1}</p>
                  <p>{t.piloP2}</p>
                  <p>
                    {t.piloP3a}
                    <span className="font-semibold text-ember">
                      {t.piloP3Highlight}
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
                alt="Philippine street outbreak at night with abandoned jeepney and infected silhouettes"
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

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {t.survivorQuotes.map((s, i) => (
              <div key={s.name} data-aos="fade-up" data-aos-delay={i * 80}>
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
                {t.cyberLabel}
              </span>
              {t.cyberText}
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
