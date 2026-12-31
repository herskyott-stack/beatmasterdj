// Blog posts for Beatmaster DJ — crawlable SEO content, Dec 31, 2026.
// Facts are limited to the verified proof bar: 500+ events, 15+ years,
// 5.0 Google rating from 18 reviews, insured, backup equipment,
// 24-hour response, owner-operator (Jake Hersky, never a substitute),
// fully bilingual EN/FR, flat-fee packages from src/lib/bookingCatalog.ts.

export type BlogSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type BlogPost = {
  slug: string;
  lang: "en" | "fr";
  title: string;
  description: string;
  datePublished: string;
  readingTime: string;
  intro: string[];
  sections: BlogSection[];
  landingPath: string;
  landingLabel: string;
  alternate?: { lang: "en" | "fr"; slug: string; label: string };
};

export const BLOG_DATE = "2026-12-31";

export const blogPosts: BlogPost[] = [
  {
    slug: "wedding-dj-cost-ottawa-2027",
    lang: "en",
    title: "How Much Does a Wedding DJ Cost in Ottawa in 2027?",
    description:
      "Real Ottawa wedding DJ prices for 2027: Beatmaster DJ flat-fee packages from $2,034 to $5,650, what each package covers, what drives the cost, and the questions that reveal hidden fees.",
    datePublished: BLOG_DATE,
    readingTime: "6 min read",
    landingPath: "/wedding-dj-ottawa",
    landingLabel: "See the Ottawa wedding DJ landing page",
    alternate: {
      lang: "fr",
      slug: "prix-dj-mariage-ottawa-gatineau-2027",
      label: "Lire cet article en français : Combien coûte un DJ de mariage à Ottawa-Gatineau en 2027?",
    },
    intro: [
      "If you are planning a wedding in Ottawa or Gatineau for 2027, the DJ is one of the first vendors where prices seem to be all over the map. One quote looks like a bargain, the next looks like a typo, and it is hard to tell what you are actually paying for. This guide uses real, published package prices so you can compare properly: every Beatmaster DJ wedding package below is a flat fee, and the price you see is the price you pay, with nothing added on top later.",
      "Beatmaster DJ is run by Jake Hersky (DJ Hersky), an owner-operator with 500+ events and 15+ years of experience, a 5.0 Google rating from 18 reviews, full insurance, backup equipment, and a 24-hour response time on inquiries. You get Jake himself at your wedding, never a substitute sent in his place.",
    ],
    sections: [
      {
        heading: "The four wedding packages, with real prices",
        paragraphs: [
          "Every package includes professional sound, microphones, lighting, live mixing (never a playlist on autopilot), and bilingual EN/FR MC announcements. The difference between packages is how much of your day is covered and which extras are included.",
        ],
        bullets: [
          "Essential — $2,034: reception only. This package does not include ceremony coverage. It is the right fit when your ceremony is at a church or another location with its own music, and you only need the party covered.",
          "Classic — $2,825: ceremony coverage starts here. Your ceremony music, processional and recessional cues, and a microphone for your officiant are covered, then the reception follows with the same system and the same DJ.",
          "Premium — $3,955: ceremony plus cocktail hour coverage, and Logo Pulse visuals included, so your names or monogram are projected as part of the room design during the reception.",
          "Ultimate — $5,650: the fullest coverage — ceremony, cocktail hour, and reception, with Logo Pulse visuals included and the longest playing time for couples who want one person handling the entire day.",
        ],
      },
      {
        heading: "What actually drives the cost of a wedding DJ",
        paragraphs: [
          "Hours of coverage is the biggest factor. A reception-only booking is a shorter day than a full ceremony-to-last-dance booking, and the pricing above reflects that honestly instead of hiding it in add-ons. Ceremony and cocktail coverage add setup locations, extra speakers and microphones, and more planning, which is why Classic and above cost more than Essential.",
          "Lighting and visuals matter too. Basic dance-floor lighting is included across the packages, while projected visuals like Logo Pulse are bundled into Premium and Ultimate rather than sold as a surprise upgrade at the contract stage. Travel within Ottawa and Gatineau is part of the normal service area; venues well outside the region can change a quote, and that should always be stated up front, before you sign anything.",
          "Experience is the quiet line item. A DJ who has played 500+ events has already solved the problems you have not thought of yet: the venue with one awkward power outlet, the timeline that slips by 40 minutes, the microphone that misbehaves during speeches. That experience is a large part of what a professional rate buys.",
        ],
      },
      {
        heading: "Flat-fee pricing: no surprises after you book",
        paragraphs: [
          "All four packages are flat fees. The number on the package is the full price for that package — there is no second invoice later for setup, teardown, standard lighting, or MC services that were implied in the first conversation. A 50% deposit holds your date, and the date is not held without it, which protects you as much as anyone: once your deposit is in, your date is yours and it is not offered to another couple.",
          "Signed bookings keep their contracted prices. If package prices change for a future season, the price in your signed agreement is the price you pay.",
        ],
      },
      {
        heading: "Questions that reveal hidden fees from other quotes",
        paragraphs: [
          "When you compare quotes, these questions separate a complete price from a starter price. Ask them of every DJ you talk to, including Beatmaster DJ:",
        ],
        bullets: [
          "Is ceremony coverage included, or is it an add-on? (With Beatmaster DJ, ceremony starts at Classic; Essential is reception only, stated plainly.)",
          "Are setup and teardown time billed, and how early do you arrive?",
          "Are microphones for speeches and the officiant included?",
          "Is lighting included, and what does it actually consist of?",
          "What is the travel charge for my venue, exactly?",
          "What deposit holds my date, and is my price locked in the contract?",
          "Who exactly will be my DJ on the day? (Here, the answer is Jake Hersky, every time.)",
        ],
      },
      {
        heading: "So what should you budget for 2027?",
        paragraphs: [
          "For a professional, insured, owner-operated wedding DJ in Ottawa in 2027, budget in the $2,034 to $5,650 range depending on how much of the day you want covered. Reception only: Essential at $2,034. Ceremony included: Classic at $2,825. Ceremony, cocktail hour, and visuals: Premium at $3,955 or Ultimate at $5,650 for the longest coverage. Pick based on the shape of your day, not on pressure to buy the biggest package — the right package is the one that covers your timeline with nothing missing and nothing wasted.",
        ],
      },
    ],
  },
  {
    slug: "bilingual-wedding-dj-ottawa-gatineau",
    lang: "en",
    title: "Wedding DJ Ottawa: English, French, or Both? Planning a Bilingual Reception in Ottawa-Gatineau",
    description:
      "Planning a bilingual wedding reception in Ottawa-Gatineau: how a fully bilingual EN/FR DJ and MC handles announcements, requests, ceremony wording, and timeline cues so both families feel at home.",
    datePublished: BLOG_DATE,
    readingTime: "5 min read",
    landingPath: "/wedding-dj-ottawa",
    landingLabel: "See the Ottawa wedding DJ landing page",
    intro: [
      "Ottawa-Gatineau is one of the most naturally bilingual wedding markets in Canada. One family speaks mostly English, the other mostly French, and half the guest list switches mid-sentence. Your DJ and MC is the voice of the whole evening, so the language question is not a detail — it shapes whether both sides of the room feel like insiders or like guests at someone else's party.",
      "Beatmaster DJ is fully bilingual. Jake Hersky runs ceremonies and receptions in English, in French, or in a planned mix of both, with MC announcements, song requests, and timeline cues handled in the languages your families actually speak.",
    ],
    sections: [
      {
        heading: "MC announcements in both languages",
        paragraphs: [
          "The moments that need announcing are the moments nobody should miss: the grand entrance, dinner service, speeches, the first dance, parent dances, the bouquet toss, and last call. In a bilingual reception, each key announcement is made in both languages, briefly and in the same energy, so nobody has to lean over and ask a tablemate what just happened. The order can alternate through the night so neither language always feels like the translation.",
          "This is planned in advance, not improvised. Before the wedding, you and Jake map out which moments get both languages, which get one, and who is being introduced — with names pronounced correctly in the language that family uses.",
        ],
      },
      {
        heading: "Bilingual song requests and reading a mixed room",
        paragraphs: [
          "A bilingual guest list brings a bilingual request list: French-language favourites that fill one side of the floor, English classics that fill the other, and plenty of overlap in between. Taking requests in both languages at the booth sounds simple, but it changes the night — guests ask for the songs they actually grew up with instead of settling for what they can name in their second language.",
          "Reading the room matters as much as the request list. A good bilingual DJ watches which language groups are on the floor for which songs and sequences the night so both families get their moments without the energy dipping in between.",
        ],
      },
      {
        heading: "Mixed families: making both sides feel at home",
        paragraphs: [
          "Speeches are where mixed-language weddings most often lose half the room. A bilingual MC can introduce each speaker, set expectations in both languages, and keep the transitions warm so a French speech lands with the English side of the family too, even if they only catch the laughter. Small courtesies carry weight here: thanking both families in both languages, and making sure traditions from each side are announced with the same respect.",
          "With 500+ events across Ottawa and Gatineau over 15+ years, these mixed receptions are the local normal for Beatmaster DJ, not an exception that needs special pleading.",
        ],
      },
      {
        heading: "Ceremony wording and timeline cues",
        paragraphs: [
          "If your ceremony is bilingual, the music cues have to match the wording your officiant is using in each language: processional timing, the signing of the register, and the recessional all land on spoken cues that may switch languages mid-ceremony. Ceremony coverage starts with the Classic package at $2,825; Essential at $2,034 is reception only. Premium ($3,955) and Ultimate ($5,650) add cocktail hour coverage and Logo Pulse visuals. Every package is a flat fee, and a 50% deposit holds your date.",
          "Timeline cues run the same way all night. Your MC keeps vendors, the venue, and both sides of the family synced in the languages each of them works in, so the evening moves without a confused pause at every transition.",
        ],
      },
      {
        heading: "How to plan your language mix",
        paragraphs: [
          "Start with three decisions: the language of the ceremony, the language balance for announcements, and whether speeches will be interpreted, summarized, or left as spoken. Bring those to your DJ consultation and build the run sheet around them. If you are still deciding, that is exactly the kind of planning conversation Beatmaster DJ has with every couple, in whichever language you are more comfortable using for it.",
        ],
      },
    ],
  },
  {
    slug: "questions-to-ask-wedding-dj-ottawa",
    lang: "en",
    title: "10 Questions to Ask Before You Book a Wedding DJ in Ottawa",
    description:
      "The 10 questions that actually matter before booking a wedding DJ in Ottawa, with honest answers from Beatmaster DJ: who DJs your wedding, backup gear, insurance, bilingual MC, deposits, and what happens if your DJ is sick.",
    datePublished: BLOG_DATE,
    readingTime: "6 min read",
    landingPath: "/wedding-dj-ottawa",
    landingLabel: "See the Ottawa wedding DJ landing page",
    intro: [
      "Most wedding DJ checklists are padded with questions that sound thorough and reveal nothing. These ten are different: each one protects you from a specific, real way a wedding night can go wrong. The answers below are Beatmaster DJ's own, stated the way they would be in a consultation — including the question at the end that a lot of DJs would rather not be asked.",
    ],
    sections: [
      {
        heading: "1. Who exactly will be my DJ?",
        paragraphs: [
          "This is the most important question on the list. Some companies book you with one person and send whoever is available. Beatmaster DJ is owner-operated: Jake Hersky (DJ Hersky) DJs every wedding himself, never a substitute. The person you plan with is the person who shows up, knows your names, your songs, and your timeline.",
        ],
      },
      {
        heading: "2. What backup equipment do you bring?",
        paragraphs: [
          "Speakers fail, laptops freeze, cables die. Beatmaster DJ brings backup equipment so a single failure does not become the story of your wedding. Ask any DJ what their backup plan is for the main playback device and the main speaker specifically — vague answers here are a warning sign.",
        ],
      },
      {
        heading: "3. Are you insured?",
        paragraphs: [
          "Yes. Beatmaster DJ is insured, and many Ottawa and Gatineau venues require vendor insurance before they will let a DJ set up. Ask for proof if your venue wants it; a professional should treat that request as routine.",
        ],
      },
      {
        heading: "4. Can you MC in English and French?",
        paragraphs: [
          "In Ottawa-Gatineau, this is a practical question, not a bonus feature. Jake is a fully bilingual EN/FR MC and can run your announcements in English, French, or a planned mix of both, so both families follow every moment of the night.",
        ],
      },
      {
        heading: "5. How do we plan the music together?",
        paragraphs: [
          "You should get a real planning process: your must-play songs, your do-not-play list, the vibe for dinner versus dancing, and the key moments of the timeline. With 500+ events and 15+ years of experience, Jake builds the night around your list and reads the room live from there — live mixing, not a fixed playlist.",
        ],
      },
      {
        heading: "6. Do you take requests, and how do you handle our do-not-play list?",
        paragraphs: [
          "Requests are welcome — they are how the room tells the DJ what it wants — and your do-not-play list is law. If a guest requests a song on that list, it does not get played, politely and without a scene. Agree on this before the wedding, not during it.",
        ],
      },
      {
        heading: "7. How much setup time do you need?",
        paragraphs: [
          "Ask when the DJ arrives relative to guest arrival, and confirm the venue allows that access window. Professional sound and lighting need real setup and a sound check before the first guest walks in; a DJ who plans to arrive as doors open is planning to test the system on your guests.",
        ],
      },
      {
        heading: "8. How do the deposit and contract work?",
        paragraphs: [
          "At Beatmaster DJ, a 50% deposit holds your date, the agreement is in writing, and signed bookings keep their contracted prices. Packages are flat fees: Essential $2,034 (reception only, no ceremony), Classic $2,825 (ceremony coverage starts here), Premium $3,955 and Ultimate $5,650 (ceremony plus cocktail hour, Logo Pulse visuals included). The price in your contract is the price you pay.",
        ],
      },
      {
        heading: "9. What do your reviews actually say?",
        paragraphs: [
          "Beatmaster DJ holds a 5.0 Google rating from 18 reviews. Read reviews for specifics — dance floors that stayed full, smooth timelines, calm handling of surprises — rather than star counts alone, and weigh recent reviews from weddings like yours.",
        ],
      },
      {
        heading: "10. What happens if you are sick on our wedding day?",
        paragraphs: [
          "The honest answer: Jake is an owner-operator, and he does not pretend a substitute DJ would be the same thing — that is the whole point of booking him. He takes on bookings he can personally fulfil, looks after his health around event dates, brings backup equipment and an emergency plan for gear problems, and would tell you immediately and help you find a solution rather than sending a stranger without your knowledge. Any DJ who guarantees you will never notice a swap is selling you the swap. One more honest note, since couples ask: a drone is sometimes offered as a weather-dependent free bonus only — it is never paid for and never guaranteed, because weather and venue rules decide on the day.",
        ],
      },
    ],
  },
  {
    slug: "prix-dj-mariage-ottawa-gatineau-2027",
    lang: "fr",
    title: "Combien coûte un DJ de mariage à Ottawa-Gatineau en 2027?",
    description:
      "Les vrais prix d'un DJ de mariage à Ottawa-Gatineau en 2027 : les forfaits à prix fixe de Beatmaster DJ, de 2 034 $ à 5 650 $, ce que chaque forfait couvre et les questions qui révèlent les frais cachés.",
    datePublished: BLOG_DATE,
    readingTime: "6 min de lecture",
    landingPath: "/dj-mariage-ottawa",
    landingLabel: "Voir la page DJ de mariage à Ottawa",
    alternate: {
      lang: "en",
      slug: "wedding-dj-cost-ottawa-2027",
      label: "Read this article in English: How Much Does a Wedding DJ Cost in Ottawa in 2027?",
    },
    intro: [
      "Si vous planifiez un mariage à Ottawa ou à Gatineau pour 2027, le DJ est l'un des premiers fournisseurs dont les prix semblent varier du simple au double. Un devis paraît une aubaine, le suivant paraît exorbitant, et il est difficile de savoir ce que vous payez vraiment. Ce guide utilise de vrais prix publiés : chaque forfait mariage de Beatmaster DJ ci-dessous est à prix fixe, et le prix affiché est le prix que vous payez, sans rien d'ajouté par la suite.",
      "Beatmaster DJ est dirigé par Jake Hersky (DJ Hersky), propriétaire-exploitant comptant plus de 500 événements et plus de 15 ans d'expérience, une note Google de 5,0 sur 18 avis, une assurance complète, de l'équipement de secours et un délai de réponse de 24 heures. C'est Jake lui-même qui anime votre mariage, jamais un remplaçant envoyé à sa place.",
    ],
    sections: [
      {
        heading: "Les quatre forfaits mariage, avec les vrais prix",
        paragraphs: [
          "Chaque forfait comprend le son professionnel, les micros, l'éclairage, le mixage en direct (jamais une simple liste de lecture en pilote automatique) et l'animation bilingue FR/EN. La différence entre les forfaits, c'est la portion de votre journée qui est couverte et les extras inclus.",
        ],
        bullets: [
          "Essentiel — 2 034 $ : réception seulement. Ce forfait ne comprend pas la cérémonie. C'est le bon choix si votre cérémonie a lieu à l'église ou dans un lieu qui a sa propre musique et que vous avez seulement besoin de la soirée.",
          "Classique — 2 825 $ : la couverture de la cérémonie commence ici. La musique de votre cérémonie, les repères d'entrée et de sortie et un micro pour votre célébrant sont couverts, puis la réception suit avec le même système et le même DJ.",
          "Premium — 3 955 $ : cérémonie et heure du cocktail, avec les visuels Logo Pulse inclus, pour projeter vos noms ou votre monogramme dans le décor de la salle pendant la réception.",
          "Ultime — 5 650 $ : la couverture la plus complète — cérémonie, cocktail et réception, visuels Logo Pulse inclus et le temps de jeu le plus long pour les couples qui veulent une seule personne pour toute la journée.",
        ],
      },
      {
        heading: "Ce qui fait vraiment varier le prix d'un DJ de mariage",
        paragraphs: [
          "Les heures de couverture sont le facteur le plus important. Une réservation pour la réception seulement représente une journée plus courte qu'une couverture de la cérémonie à la dernière danse, et les prix ci-dessus le reflètent honnêtement au lieu de le cacher dans des options. La cérémonie et le cocktail ajoutent des lieux d'installation, des haut-parleurs et des micros supplémentaires et plus de planification, ce qui explique pourquoi le forfait Classique et les suivants coûtent plus cher que l'Essentiel.",
          "L'éclairage et les visuels comptent aussi. L'éclairage de piste de danse de base est inclus dans tous les forfaits, tandis que les visuels projetés comme Logo Pulse sont intégrés aux forfaits Premium et Ultime plutôt que vendus comme une surprise au moment du contrat. Les déplacements dans Ottawa et Gatineau font partie de la zone de service normale; un lieu bien à l'extérieur de la région peut modifier un devis, et cela doit toujours être annoncé à l'avance, avant toute signature.",
          "L'expérience est le poste invisible. Un DJ qui a animé plus de 500 événements a déjà réglé les problèmes auxquels vous n'avez pas encore pensé : la salle avec une seule prise de courant mal placée, l'horaire qui glisse de 40 minutes, le micro qui fait des siennes pendant les discours. Cette expérience représente une grande partie de ce qu'un tarif professionnel achète.",
        ],
      },
      {
        heading: "Des prix fixes : aucune surprise après la réservation",
        paragraphs: [
          "Les quatre forfaits sont à prix fixe. Le montant du forfait est le prix complet de ce forfait — il n'y a pas de deuxième facture plus tard pour l'installation, le démontage, l'éclairage standard ou l'animation qui semblaient inclus dans la première conversation. Un acompte de 50 % réserve votre date, et la date n'est pas réservée sans lui, ce qui vous protège autant que quiconque : une fois votre acompte versé, votre date est à vous et n'est pas offerte à un autre couple.",
          "Les réservations signées conservent leurs prix contractuels. Si les prix des forfaits changent pour une saison future, le prix dans votre entente signée est celui que vous payez.",
        ],
      },
      {
        heading: "Les questions qui révèlent les frais cachés des autres devis",
        paragraphs: [
          "Quand vous comparez des devis, ces questions séparent un prix complet d'un prix de départ. Posez-les à chaque DJ, y compris à Beatmaster DJ :",
        ],
        bullets: [
          "La cérémonie est-elle incluse ou en option? (Chez Beatmaster DJ, elle commence au forfait Classique; l'Essentiel couvre la réception seulement, et c'est écrit noir sur blanc.)",
          "L'installation et le démontage sont-ils facturés, et à quelle heure arrivez-vous?",
          "Les micros pour les discours et le célébrant sont-ils inclus?",
          "L'éclairage est-il inclus, et en quoi consiste-t-il exactement?",
          "Quels sont les frais de déplacement exacts pour mon lieu de réception?",
          "Quel acompte réserve ma date, et mon prix est-il garanti dans le contrat?",
          "Qui sera exactement mon DJ le jour venu? (Ici, la réponse est Jake Hersky, chaque fois.)",
        ],
      },
      {
        heading: "Alors, quel budget prévoir pour 2027?",
        paragraphs: [
          "Pour un DJ de mariage professionnel, assuré et propriétaire-exploitant à Ottawa en 2027, prévoyez entre 2 034 $ et 5 650 $ selon la portion de la journée à couvrir. Réception seulement : Essentiel à 2 034 $. Cérémonie incluse : Classique à 2 825 $. Cérémonie, cocktail et visuels : Premium à 3 955 $ ou Ultime à 5 650 $ pour la couverture la plus longue. Choisissez selon la forme de votre journée, pas sous pression d'acheter le plus gros forfait — le bon forfait est celui qui couvre votre horaire sans rien oublier et sans rien gaspiller.",
        ],
      },
    ],
  },
];

export const getBlogPost = (slug: string) => blogPosts.find((p) => p.slug === slug);
