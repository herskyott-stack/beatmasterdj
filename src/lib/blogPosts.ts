// Blog posts for Beatmaster DJ. One entry here = one page at /blog/<slug>, one line in the
// index, the RSS feed and the head tags. Add the URL to public/sitemap.xml and
// public/llms.txt too: src/test/blogPosts.test.ts fails until you do.
//
// House rules (Jake, Dec 31, 2026), enforced by that test:
// - Prices only from src/lib/bookingCatalog.ts. Flat fee. Never "plus tax", never HST, no promo codes.
// - No years-of-experience, event-count or insurance claims until Jake confirms them.
// - 5.0 stars and the review count from src/lib/reviews.ts are the only review claim.
// - Backup gear comes with Premium and Ultimate only.
// - Plain words, no em dashes, no marketing filler. Real photos only.
//
// Text supports **bold** and [links](/path).

import { REVIEW_COUNT } from "@/lib/reviews";

export type Lang = "en" | "fr";

export type Photo = {
  /** Base name in public/blog. `${file}-lg.jpg` and `${file}-sm.jpg` (640 px wide) must both exist. */
  file: string;
  alt: string;
  /** Size of the -lg file, so the page doesn't jump while it loads. */
  width: number;
  height: number;
  caption?: string;
  /** Different crop for the small cards, when the -sm file would cut something in half. */
  card?: string;
};

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "packages" }
  | { type: "photo"; photo: Photo }
  /** The same line in English and French. */
  | { type: "lines"; rows: { moment: string; en: string; fr: string }[] }
  | { type: "question"; q: string; why: string; good: string; watch: string }
  | { type: "facts"; rows: [string, string][] }
  | { type: "copy"; text: string };

export type BlogPost = {
  slug: string;
  lang: Lang;
  title: string;
  /** Meta description: 160 characters or fewer. */
  description: string;
  datePublished: string;
  dateModified: string;
  answer: string;
  hero: Photo;
  blocks: Block[];
  alternate?: { lang: Lang; slug: string };
};

const photos = {
  table: { file: "wedding-table", width: 1080, height: 720 },
  forest: { file: "forest-ceremony", width: 1080, height: 720 },
  sign: {
    file: "bienvenue-wakefield",
    card: "bienvenue-wakefield-card",
    width: 1200,
    height: 1200,
  },
  jake: { file: "jake-hersky", width: 1200, height: 960 },
  song: { file: "tent-song", width: 720, height: 540 },
};

const TEN_QUESTIONS = [
  {
    q: "Who exactly will DJ our wedding?",
    why: "Some companies book first and assign a DJ later. You meet one person, then someone else walks in with the speakers.",
    good: "A name, and that name is in the contract.",
    watch: "“One of our DJs. We'll confirm closer to the date.”",
  },
  {
    q: "Can we talk to that person before we sign?",
    why: "They'll be holding the mic in front of your whole family. You should know what they sound like first.",
    good: "Yes, and it's the DJ on the call, not a salesperson.",
    watch: "You only ever deal with the office.",
  },
  {
    q: "What happens if you can't make it?",
    why: "People get sick. A plan made now beats a phone call that morning.",
    good: "A plan in writing: who would step in, whether you'd meet them first, and what you get back if nobody can.",
    watch: "“That's never happened.”",
  },
  {
    q: "What if a speaker or a laptop dies?",
    why: "Gear fails. What matters is how long the room stays quiet.",
    good: "What they'd switch to, how fast, and which packages include backup gear.",
    watch: "A long pause.",
  },
  {
    q: "Do you cover the ceremony?",
    why: "A ceremony needs its own speaker, a mic for the officiant, and someone cueing the music by hand.",
    good: "It's listed in the package, with its own setup and its own mic.",
    watch: "“We'll just turn the reception speakers around.”",
  },
  {
    q: "How do we plan the music with you?",
    why: "You want a must play list, a do not play list and a timeline, and you want them used.",
    good: "A real conversation before the wedding, and a straight yes to your do not play list.",
    watch: "“Just send me a playlist.”",
  },
  {
    q: "Do you mix live?",
    why: "A playlist can't see that your aunts just sat down. A DJ can.",
    good: "They can tell you what they do when the floor starts to empty.",
    watch: "The whole set is locked before the day.",
  },
  {
    q: "Are you the MC too, in English and French?",
    why: "Someone has to call the entrance, the toasts and dinner. Around here that often means both languages.",
    good: "Same person, both languages. Ask them to switch to French on the call.",
    watch: "“A cousin could do the French part.”",
  },
  {
    q: "When do you set up, and what do you need from our venue?",
    why: "Sound and lights should be up and tested before the first guest walks in. Some venues also have noise rules, access times, or ask vendors for proof of insurance.",
    good: "They ask for your venue contact and sort it out directly.",
    watch: "They plan to show up when the guests do.",
  },
  {
    q: "What's the final price, and is all of this in writing?",
    why: "Compare one final number, not a starting price.",
    good: "One number with tax in it, plus the deposit, the hours, what's included and what an extra hour costs.",
    watch: "“We'll sort out the details later.”",
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "wedding-dj-cost-ottawa-2027",
    lang: "en",
    title: "How Much Does a Wedding DJ Cost in Ottawa in 2027?",
    description:
      "Real 2027 wedding DJ prices in Ottawa: four flat-fee packages from $2,034 to $5,650, what drives the cost, and 8 questions to ask any DJ about price.",
    datePublished: "2026-12-31",
    dateModified: "2026-12-31",
    alternate: { lang: "fr", slug: "prix-dj-mariage-ottawa-gatineau-2027" },
    answer:
      "My 2027 wedding packages run from $2,034 to $5,650, flat fee. Classic at $2,825 is the most popular. It covers the ceremony and the reception.",
    hero: {
      ...photos.table,
      alt: "Red flowers and set tables in the reception hall before guests arrive at a wedding",
    },
    blocks: [
      {
        type: "p",
        text: "I'm Jake. I run Beatmaster DJ, and I'm the one who shows up and plays your wedding. A lot of DJ sites make you fill out a form before you see a number. Here are mine, and how to compare them with anyone else's.",
      },
      { type: "h2", text: "My four wedding packages" },
      { type: "packages" },
      {
        type: "p",
        text: "Every package comes with me as your DJ and MC in English and French, live mixing, sound, lighting and at least one wireless mic. A 50% deposit locks your date. The full list is on the [wedding packages page](/packages/weddings).",
      },
      { type: "h2", text: "Which one fits your day" },
      {
        type: "list",
        items: [
          "**Essential** if your ceremony is at a church or city hall and you only need music for the reception.",
          "**Classic** if you want the ceremony and the reception covered. This is the most popular one.",
          "**Premium** if your guests have a cocktail hour while you take photos. That hour needs music too, often in a different spot.",
          "**Ultimate** if you want the longest day covered, with your names and visuals on screen while I mix.",
        ],
      },
      { type: "h2", text: "What actually drives the price" },
      {
        type: "p",
        text: "**Hours.** The music is the part you see. Loading, driving, setting up, testing everything and packing out at the end of the night are part of the same booking.",
      },
      {
        type: "p",
        text: "**Setups.** A ceremony outside and a reception inside is two sound systems to place and test, not one. Add a cocktail hour in another room and it can be three.",
      },
      {
        type: "photo",
        photo: {
          ...photos.forest,
          alt: "Guests seated at a wedding ceremony in the middle of the woods",
          caption:
            "A ceremony in the woods needs its own speaker and its own mic.",
        },
      },
      {
        type: "p",
        text: "**The room.** A tent with 60 people and a hall with 200 don't need the same speakers or the same lights.",
      },
      {
        type: "p",
        text: "**Who shows up.** With an agency, part of what you pay runs the office and part goes to the DJ they send. With an owner-operator, the person you pay is the person at your wedding.",
      },
      {
        type: "p",
        text: "**Backup gear.** A second set of equipment costs money to own and to bring. Ask which packages include it. With mine, backup equipment and an emergency plan come with Premium and Ultimate.",
      },
      {
        type: "p",
        text: "**Language.** A lot of couples here need announcements in English and French. If your DJ can't do both, you have to find someone else to hold the mic. I do both, at every price. Here's [how a bilingual reception works](/blog/bilingual-wedding-dj-ottawa-gatineau).",
      },
      { type: "h2", text: "What flat fee means" },
      {
        type: "p",
        text: "The number on the page is the number on your contract. No taxes or fees get added on top.",
      },
      {
        type: "p",
        text: "That matters when you compare. A low quote can climb once you add the ceremony, a second mic, lights, travel and tax. Get every quote down to one final number, then compare.",
      },
      {
        type: "p",
        text: "Your price is locked once you sign. If my prices change later, yours doesn't.",
      },
      { type: "h2", text: "8 questions to ask any DJ about price" },
      {
        type: "list",
        ordered: true,
        items: [
          "Is tax included in that number?",
          "Is the ceremony included, or is it extra?",
          "Is lighting included, and what lights are they?",
          "How many wireless mics do we get, and is one for the officiant?",
          "Do you charge for travel to our venue?",
          "Do our hours start when you arrive or when the music starts?",
          "What does an extra hour cost if the party is still going?",
          "How much holds the date, and what happens if we have to move it?",
        ],
      },
      {
        type: "p",
        text: "A good DJ can answer all eight in one email. For everything that isn't about money, use these [10 questions to ask before you book](/blog/questions-to-ask-wedding-dj-ottawa).",
      },
      { type: "h2", text: "Can you pay less?" },
      {
        type: "p",
        text: "Yes. There are cheaper DJs in Ottawa and some of them are good. Before you book one, find out who's coming, what gear they bring and what's in writing. If those three answers are clear, you're comparing fairly.",
      },
    ],
  },
  {
    slug: "bilingual-wedding-dj-ottawa-gatineau",
    lang: "en",
    title:
      "Wedding DJ in Ottawa: English, French, or Both? Planning a Bilingual Reception",
    description:
      "How a bilingual wedding reception works in Ottawa-Gatineau: what to announce in both languages, how to handle toasts, and MC lines in English and French.",
    datePublished: "2026-12-31",
    dateModified: "2026-12-31",
    answer:
      "Do both, but not for everything. The big moments get both languages, one short line each. Toasts stay in the language the speaker is comfortable in. Once the dance floor is full, nobody needs a translation.",
    hero: {
      ...photos.sign,
      alt: "French welcome sign at a wedding in Wakefield, Quebec, that reads Bienvenue au mariage de Charlène et Vincent",
    },
    blocks: [
      {
        type: "p",
        text: "Ottawa is on one side of the river and Gatineau is on the other, so plenty of couples here have family on both. I'm Jake, and I MC in English and French myself. Here's how to plan it so nobody spends dinner asking their cousin what was just said.",
      },
      { type: "h2", text: "Pick one of three setups" },
      {
        type: "list",
        items: [
          "**One main language, key moments in both.** Works when most guests follow one language and a few don't.",
          "**Both all night.** Works when the room is close to half and half.",
          "**Split by moment.** Ceremony in French and reception in English, or the other way around. Works when each family has a part of the day that matters most to them.",
        ],
      },
      {
        type: "p",
        text: "Not sure? Go through your guest list and count who would be lost in the main language. If it's more than one table, do the key moments in both.",
      },
      { type: "h2", text: "What to say in both languages" },
      {
        type: "list",
        items: [
          "The welcome, and where to find the bar and the washrooms",
          "The grand entrance",
          "Dinner, and which table goes first",
          "The first dance and the parent dances",
          "The cake and the late night food",
          "The last song, and when the shuttle leaves",
        ],
      },
      {
        type: "p",
        text: "Say the two lines back to back and keep both short. Switch which language goes first through the night, so neither family always gets the translation.",
      },
      {
        type: "p",
        text: "Skip it for everything else. When the floor is full, the best thing an MC can do is stay off the mic.",
      },
      { type: "h2", text: "Lines you can use" },
      {
        type: "lines",
        rows: [
          {
            moment: "Grand entrance",
            en: "Everyone on your feet. Here are your newlyweds!",
            fr: "Tout le monde debout. Voici les nouveaux mariés!",
          },
          {
            moment: "Dinner",
            en: "Dinner is served. We'll call you up table by table.",
            fr: "Le souper est servi. On vous appelle table par table.",
          },
          {
            moment: "First dance",
            en: "Come in close. It's time for the first dance.",
            fr: "Approchez-vous. C'est l'heure de la première danse.",
          },
          {
            moment: "Toasts",
            en: "Next up, the maid of honour.",
            fr: "On laisse la parole à la demoiselle d'honneur.",
          },
          {
            moment: "Last song",
            en: "Last song of the night. Everyone on the floor.",
            fr: "Dernière chanson de la soirée. Tout le monde sur la piste.",
          },
        ],
      },
      { type: "h2", text: "Toasts" },
      {
        type: "p",
        text: "Let people speak the language they're funny in. A dad who stops to translate himself loses both sides of the room.",
      },
      {
        type: "p",
        text: "What works better is one line from the MC before each toast, in the other language: who's speaking, how they know you, and that glasses go up at the end. If a toast matters to someone who won't follow it, ask the speaker for three sentences ahead of time and print them in the other language.",
      },
      {
        type: "photo",
        photo: {
          ...photos.song,
          alt: "Two people perform with a guitar and a microphone under string lights in a wedding tent",
          caption: "Speaking or singing, everyone gets a working mic.",
        },
      },
      { type: "h2", text: "Names" },
      {
        type: "p",
        text: "Before the wedding, send your DJ every name that will be said out loud, spelled the way it sounds. A name said wrong in front of the family is the mistake people remember.",
      },
      { type: "h2", text: "Music for both sides of the family" },
      {
        type: "p",
        text: "Don't play a French block and then an English block. Half the floor sits down each time. Put a French song everyone knows between two English ones and watch who stays.",
      },
      {
        type: "p",
        text: "Ask each family for five songs they would get up for. Those ten songs will do more than any list you find online.",
      },
      { type: "h2", text: "If the ceremony is bilingual" },
      {
        type: "p",
        text: "Send your DJ the officiant's script. The music is timed to words, and if the last line is in French, the person running the music has to catch it. Ceremony coverage starts with my Classic package, $2,825 flat. The [full price breakdown is here](/blog/wedding-dj-cost-ottawa-2027).",
      },
      { type: "h2", text: "Five things to decide" },
      {
        type: "list",
        ordered: true,
        items: [
          "Who would be lost in English, and who would be lost in French?",
          "What language is the ceremony in?",
          "Who is giving a toast, and in which language?",
          "Which names need a pronunciation note?",
          "Which five songs would get each family up?",
        ],
      },
      {
        type: "p",
        text: "Send me those answers when you check your date and we'll start from there.",
      },
    ],
  },
  {
    slug: "questions-to-ask-wedding-dj-ottawa",
    lang: "en",
    title: "10 Questions to Ask Before You Book a Wedding DJ in Ottawa",
    description:
      "Ten questions to ask a wedding DJ before you pay a deposit: who shows up, what happens if gear fails, what the ceremony needs and what goes in writing.",
    datePublished: "2026-12-31",
    dateModified: "2026-12-31",
    answer:
      "If you only ask one, make it this: who exactly will be at our wedding, and is their name in the contract?",
    hero: {
      ...photos.jake,
      alt: "Jake Hersky of Beatmaster DJ tipping a black cowboy hat in the photo booth at a wedding",
    },
    blocks: [
      {
        type: "p",
        text: "That's me in the hat. I DJ weddings in Ottawa and Gatineau, so yes, I'd like you to book me. These questions work on me too. Ask every DJ on your list the same ten and the differences show up fast.",
      },
      ...TEN_QUESTIONS.map((q): Block => ({ type: "question", ...q })),
      { type: "h2", text: "Copy all ten" },
      {
        type: "copy",
        text: TEN_QUESTIONS.map((q, i) => `${i + 1}. ${q.q}`).join("\n"),
      },
      { type: "h2", text: "My answers" },
      {
        type: "facts",
        rows: [
          ["Who shows up", "Me, Jake. Every wedding I book."],
          ["MC", "Me, in English and French."],
          ["Mixing", "Live, in every package."],
          [
            "Music",
            "Your must plays, your do not plays and your timeline, planned together before the day.",
          ],
          [
            "Ceremony",
            "Included in Classic, Premium and Ultimate. Essential is reception only.",
          ],
          [
            "Backup gear",
            "Included in Premium and Ultimate, with an emergency plan.",
          ],
          [
            "Price",
            "$2,034 to $5,650, flat fee. A 50% deposit locks your date.",
          ],
          ["Reviews", `5.0 stars from ${REVIEW_COUNT} Google reviews.`],
        ],
      },
      {
        type: "p",
        text: "The numbers are explained in [how much a wedding DJ costs in Ottawa in 2027](/blog/wedding-dj-cost-ottawa-2027).",
      },
    ],
  },
  {
    slug: "prix-dj-mariage-ottawa-gatineau-2027",
    lang: "fr",
    title: "Combien coûte un DJ de mariage à Ottawa-Gatineau en 2027?",
    description:
      "Les vrais prix d'un DJ de mariage à Ottawa-Gatineau en 2027 : quatre forfaits à prix fixe, de 2 034 $ à 5 650 $, et 8 questions à poser avant de signer.",
    datePublished: "2026-12-31",
    dateModified: "2026-12-31",
    alternate: { lang: "en", slug: "wedding-dj-cost-ottawa-2027" },
    answer:
      "Mes forfaits mariage 2027 vont de 2 034 $ à 5 650 $, à prix fixe. Le plus populaire est Classic, à 2 825 $. Il couvre la cérémonie et la réception.",
    hero: {
      ...photos.forest,
      alt: "Invités assis pendant une cérémonie de mariage en pleine forêt",
    },
    blocks: [
      {
        type: "p",
        text: "Moi, c'est Jake. Beatmaster DJ, c'est moi, et c'est moi qui serai aux platines à votre mariage, pas un DJ envoyé par une agence. Je travaille des deux côtés de la rivière, en français et en anglais. Voici mes prix, et comment les comparer à ceux des autres.",
      },
      { type: "h2", text: "Mes quatre forfaits mariage" },
      { type: "packages" },
      {
        type: "p",
        text: "Dans chaque forfait, c'est moi qui mixe et qui anime, en français et en anglais. Le mixage en direct, le son, l'éclairage et au moins un micro sans fil sont inclus. Un acompte de 50 % réserve votre date. Le détail complet est sur la [page des forfaits](/packages/weddings), en anglais.",
      },
      { type: "h2", text: "Lequel vous convient?" },
      {
        type: "list",
        items: [
          "**Essential** si vous vous mariez à l'église ou au palais de justice et que vous avez seulement besoin de musique pour la réception.",
          "**Classic** si vous voulez la cérémonie et la réception. C'est le plus populaire.",
          "**Premium** si vos invités prennent un verre pendant vos photos. Il faut de la musique là aussi, souvent dans un autre coin de la salle ou dehors.",
          "**Ultimate** si vous voulez couvrir la plus longue journée, avec vos noms et des visuels à l'écran pendant que je mixe.",
        ],
      },
      { type: "h2", text: "Ce qui fait vraiment bouger le prix" },
      {
        type: "p",
        text: "**Les heures.** La musique, c'est la partie que vous voyez. Le chargement, la route, l'installation, le test de son et le démontage en fin de soirée font partie du même contrat.",
      },
      {
        type: "p",
        text: "**Le nombre d'installations.** Une cérémonie dehors et une réception à l'intérieur, ça fait deux systèmes de son à placer et à tester. Ajoutez un cocktail dans une autre pièce et on peut monter à trois.",
      },
      {
        type: "p",
        text: "**La salle.** Une tente de 60 personnes et une salle de 200 ne demandent ni les mêmes haut-parleurs ni le même éclairage.",
      },
      {
        type: "p",
        text: "**La personne qui se présente.** Avec une agence, une partie de votre argent paie le bureau et une autre paie le DJ qu'on vous envoie. Avec moi, vous payez la personne qui est là.",
      },
      {
        type: "p",
        text: "**L'équipement de secours.** Un deuxième ensemble d'équipement, ça coûte de l'argent. Demandez quels forfaits l'incluent. Chez moi, l'équipement de secours et un plan d'urgence viennent avec Premium et Ultimate.",
      },
      { type: "h2", text: "Un mariage des deux côtés de la rivière" },
      {
        type: "p",
        text: "Une famille à Gatineau, l'autre à Ottawa : ici, c'est courant. Si votre DJ anime seulement en anglais, une partie de la salle manque la moitié de la soirée, ou bien c'est un cousin qui se retrouve au micro pour faire le français. J'anime moi-même dans les deux langues, peu importe le forfait.",
      },
      {
        type: "photo",
        photo: {
          ...photos.sign,
          alt: "Affiche Bienvenue au mariage de Charlène et Vincent, à Wakefield au Québec",
          caption: "À l'entrée d'un mariage à Wakefield, au Québec.",
        },
      },
      {
        type: "p",
        text: "Pour le déplacement, je couvre Ottawa, Gatineau et un rayon d'environ 50 km. Votre salle est plus loin? Dites-moi où et on s'entend avant de signer.",
      },
      { type: "h2", text: "Prix fixe, ça veut dire quoi?" },
      {
        type: "p",
        text: "Le chiffre affiché est celui de votre contrat. Aucune taxe et aucuns frais ne s'ajoutent.",
      },
      {
        type: "p",
        text: "Ça compte quand vous comparez. Une soumission basse grimpe vite quand on ajoute la cérémonie, un deuxième micro, l'éclairage, le déplacement et les taxes. Ramenez chaque soumission à un seul montant final, puis comparez.",
      },
      {
        type: "p",
        text: "Votre prix est protégé une fois le contrat signé. Si mes tarifs changent plus tard, le vôtre ne bouge pas.",
      },
      { type: "h2", text: "8 questions sur le prix à poser à tous les DJ" },
      {
        type: "list",
        ordered: true,
        items: [
          "Les taxes sont-elles comprises dans ce montant?",
          "La cérémonie est-elle incluse ou en supplément?",
          "L'éclairage est-il inclus, et lequel?",
          "Combien de micros sans fil, et y en a-t-il un pour le célébrant?",
          "Y a-t-il des frais de déplacement pour notre salle?",
          "Nos heures commencent-elles à votre arrivée ou au début de la musique?",
          "Combien coûte une heure de plus si la fête continue?",
          "Combien faut-il verser pour réserver, et qu'arrive-t-il si on change de date?",
        ],
      },
      {
        type: "p",
        text: "Un bon DJ peut répondre à tout ça dans un seul courriel.",
      },
      { type: "h2", text: "Peut-on payer moins cher?" },
      {
        type: "p",
        text: "Oui. Il y a des DJ moins chers dans la région et certains sont bons. Avant de signer, demandez qui se présente, quel équipement est fourni et ce qui est écrit au contrat. Si ces trois réponses sont claires, vous comparez des pommes avec des pommes.",
      },
    ],
  },
];

export const getBlogPost = (slug: string) =>
  blogPosts.find((p) => p.slug === slug);

/** Every reader-facing string in a post, for word counts and the house-rules test. */
export const postText = (post: BlogPost): string[] => [
  post.title,
  post.description,
  post.answer,
  post.hero.alt,
  ...post.blocks.flatMap((b): string[] => {
    switch (b.type) {
      case "p":
      case "h2":
      case "copy":
        return [b.text];
      case "list":
        return b.items;
      case "photo":
        return [b.photo.alt, b.photo.caption ?? ""];
      case "lines":
        return b.rows.flatMap((r) => [r.moment, r.en, r.fr]);
      case "question":
        return [b.q, b.why, b.good, b.watch];
      case "facts":
        return b.rows.flat();
      case "packages":
        return [];
    }
  }),
];

export const readingMinutes = (post: BlogPost) =>
  Math.max(2, Math.round(postText(post).join(" ").split(/\s+/).length / 220));

/** French spacing: keep numbers, $, % and colons from wrapping onto their own line. */
export const typeset = (text: string, lang: Lang) =>
  lang === "fr"
    ? text
        .replace(/(\d) (?=\d{3})/g, "$1\u00a0")
        .replace(/ (?=[$%:])/g, "\u00a0")
    : text;

export const dateLabel = (iso: string, lang: Lang) =>
  new Intl.DateTimeFormat(lang === "fr" ? "fr-CA" : "en-CA", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(iso));

export const postUrl = (slug: string) => `https://beatmasterdj.ca/blog/${slug}`;
export const ogImage = (slug: string) =>
  `https://beatmasterdj.ca/blog/og-${slug}.jpg`;

/** Hours and coverage per wedding package. Names and prices come from bookingCatalog. */
export const packageCoverage: Record<
  string,
  { hours: number; en: string; fr: string }
> = {
  Essential: {
    hours: 4,
    en: "Reception only, no ceremony",
    fr: "Réception seulement, sans cérémonie",
  },
  Classic: {
    hours: 6,
    en: "Ceremony and reception",
    fr: "Cérémonie et réception",
  },
  Premium: {
    hours: 8,
    en: "Ceremony, cocktail hour and reception",
    fr: "Cérémonie, cocktail et réception",
  },
  Ultimate: {
    hours: 10,
    en: "Ceremony, cocktail hour and reception, with Logo Pulse visuals",
    fr: "Cérémonie, cocktail et réception, avec les visuels Logo Pulse",
  },
};
