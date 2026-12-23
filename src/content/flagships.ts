/**
 * The longer story of each flagship app, shown on its detail page only.
 *
 * Every statement here comes from the app's own repository (README, code or the
 * running app). `results` is for outcomes the owner has measured in the field —
 * users, farmers reached, records collected. Leave it out until there is a real
 * figure: the section stays hidden, and nothing is guessed (design-system §7).
 */
type Text = { en: string; bn: string };

export type Flagship = {
  problem: Text;
  users: Text;
  does: Text[];
  /** Anything a visitor must know before relying on the app. */
  status?: Text;
  results?: (Text & { value: string })[];
  shot: { file: string; alt: Text; caption?: Text };
};

export const FLAGSHIPS: Record<string, Flagship> = {
  "web.krishiai.live": {
    problem: {
      en: "Diagnosis, weather advice and market prices usually come from separate sources, and many of them are not in Bangla.",
      bn: "রোগ নির্ণয়, আবহাওয়া পরামর্শ ও বাজারদর সাধারণত আলাদা আলাদা উৎস থেকে আসে, এবং তার অনেকগুলোই বাংলায় নয়।",
    },
    users: {
      en: "Farmers first, and the field officers who advise them.",
      bn: "প্রথমত কৃষক, এরপর তাঁদের পরামর্শদাতা মাঠ কর্মকর্তা।",
    },
    does: [
      {
        en: "Diagnoses crop problems from a photo, following CABI Plantwise steps.",
        bn: "সিএবিআই প্ল্যান্টওয়াইজ ধাপ মেনে ছবি থেকে ফসলের সমস্যা নির্ণয় করে।",
      },
      {
        en: "Answers questions in chat, including about an uploaded image or PDF.",
        bn: "চ্যাটে প্রশ্নের উত্তর দেয় — ছবি বা পিডিএফ দিয়েও প্রশ্ন করা যায়।",
      },
      {
        en: "Shows the local forecast with farming advice, market prices, and a map of agricultural offices.",
        bn: "স্থানীয় পূর্বাভাস ও চাষের পরামর্শ, বাজারদর এবং কৃষি অফিসের মানচিত্র দেখায়।",
      },
      {
        en: "Moves to another AI provider when one fails, and keeps basic functions without any.",
        bn: "একটি এআই সেবা বন্ধ হলে অন্যটিতে যায়; কোনোটি না থাকলেও মূল কাজগুলো চলে।",
      },
    ],
    shot: {
      file: "web-krishiai-live",
      alt: {
        en: "KrishiAI home page in Bangla: headline, service buttons and a seasonal advice strip",
        bn: "কৃষিএআই-এর বাংলা প্রথম পাতা: শিরোনাম, সেবার বোতাম ও মৌসুমি পরামর্শ",
      },
    },
  },
  "soil-media-portal": {
    problem: {
      en: "Training material on soil health is of little use in the field if staff need an account or a special app to open it.",
      bn: "মাটির স্বাস্থ্য বিষয়ক প্রশিক্ষণ উপকরণ খুলতে অ্যাকাউন্ট বা আলাদা অ্যাপ লাগলে মাঠে তা তেমন কাজে আসে না।",
    },
    users: {
      en: "DAE extension workers preparing or running farmer training.",
      bn: "কৃষক প্রশিক্ষণের প্রস্তুতি নেন বা পরিচালনা করেন এমন ডিএই সম্প্রসারণ কর্মী।",
    },
    does: [
      {
        en: "Groups videos, presentations, PDFs and infographics on separate tabs.",
        bn: "ভিডিও, উপস্থাপনা, পিডিএফ ও ইনফোগ্রাফিক আলাদা ট্যাবে সাজায়।",
      },
      {
        en: "Plays or previews each item in place, with a download for offline use.",
        bn: "প্রতিটি উপকরণ সেখানেই দেখা যায়, অফলাইনে ব্যবহারের জন্য ডাউনলোডও করা যায়।",
      },
      {
        en: "Needs no login and no API key: the whole portal is one HTML file and a list of files.",
        bn: "লগইন বা এপিআই কী লাগে না: পুরো পোর্টাল একটি এইচটিএমএল ফাইল ও একটি তালিকা।",
      },
    ],
    shot: {
      file: "soil-media-portal",
      alt: {
        en: "Soil Management Portal with tabs for videos, presentations, PDFs and infographics",
        bn: "মৃত্তিকা ব্যবস্থাপনা পোর্টাল: ভিডিও, উপস্থাপনা, পিডিএফ ও ইনফোগ্রাফিকের ট্যাব",
      },
      caption: {
        en: "Video previews load from Google Drive and are blank in this capture.",
        bn: "ভিডিওর প্রিভিউ গুগল ড্রাইভ থেকে আসে; এই ছবিতে তা ফাঁকা।",
      },
    },
  },
  "plantation-tracker": {
    problem: {
      en: "The programme to plant 25 crore trees in five years needs field records from places where the network often fails.",
      bn: "পাঁচ বছরে ২৫ কোটি বৃক্ষরোপণ কর্মসূচির তথ্য আসে এমন সব জায়গা থেকে, যেখানে প্রায়ই নেটওয়ার্ক থাকে না।",
    },
    users: {
      en: "DAE field staff who record planting, and the offices that compile it.",
      bn: "রোপণের তথ্য সংগ্রহকারী ডিএই মাঠকর্মী এবং তা সংকলনকারী কার্যালয়।",
    },
    does: [
      {
        en: "Records the planting location by GPS and fills in the address.",
        bn: "জিপিএস দিয়ে রোপণের স্থান নেয় এবং ঠিকানা নিজে পূরণ করে।",
      },
      {
        en: "Saves entries on the phone when offline and sends them when the network returns.",
        bn: "নেটওয়ার্ক না থাকলে তথ্য ফোনে রাখে, সংযোগ ফিরলে পাঠিয়ে দেয়।",
      },
      {
        en: "Installs on the phone like an app, directly from the browser.",
        bn: "ব্রাউজার থেকেই অ্যাপের মতো ফোনে ইনস্টল করা যায়।",
      },
    ],
    shot: {
      file: "plantation-tracker",
      alt: {
        en: "Plantation Tracker entry form in Bangla, with an online status and an offline record count",
        bn: "বৃক্ষরোপণ ট্র্যাকারের বাংলা ফরম, সংযোগের অবস্থা ও অফলাইন রেকর্ডের সংখ্যাসহ",
      },
    },
  },
  "cabi-diagnosis": {
    problem: {
      en: "Many crop problems are treated before anyone has worked out the cause, so money goes on the wrong product.",
      bn: "কারণ না বুঝেই অনেক সময় ফসলের চিকিৎসা শুরু হয়, ফলে ভুল পণ্যে টাকা খরচ হয়।",
    },
    users: {
      en: "Farmers and extension workers learning to diagnose for themselves.",
      bn: "নিজে রোগ নির্ণয় শিখতে চান এমন কৃষক ও সম্প্রসারণ কর্মী।",
    },
    does: [
      {
        en: "Teaches the CABI Plantwise five-step process with guides, five games and read-aloud Bangla.",
        bn: "নির্দেশিকা, পাঁচটি খেলা ও বাংলায় পড়ে শোনানোর মাধ্যমে সিএবিআই পাঁচ-ধাপ পদ্ধতি শেখায়।",
      },
      {
        en: "Examines up to three photos of a plant and suggests likely causes.",
        bn: "গাছের সর্বোচ্চ তিনটি ছবি দেখে সম্ভাব্য কারণ জানায়।",
      },
      {
        en: "Works offline with a built-in rule engine and 278 symptom pictures for comparison.",
        bn: "নিজস্ব নিয়মভিত্তিক ব্যবস্থা ও মিলিয়ে দেখার ২৭৮টি লক্ষণের ছবি নিয়ে অফলাইনেও চলে।",
      },
    ],
    shot: {
      file: "cabi-diagnosis",
      alt: {
        en: "Plant Detective home screen: scan and diagnose button, crop health steps and seasonal risks",
        bn: "উদ্ভিদ গোয়েন্দার প্রথম পাতা: স্ক্যান ও নির্ণয়ের বোতাম, ফসল স্বাস্থ্যের ধাপ ও মৌসুমি ঝুঁকি",
      },
    },
  },
  "krishak-card": {
    problem: {
      en: "A farmer's land, crops, subsidies and advice are recorded in separate places, so nobody sees the full picture.",
      bn: "কৃষকের জমি, ফসল, ভর্তুকি ও পরামর্শের তথ্য আলাদা জায়গায় থাকে, তাই পুরো চিত্র কেউ দেখতে পান না।",
    },
    users: {
      en: "Farmers, and the officers and policymakers deciding what a farmer card should do.",
      bn: "কৃষক, এবং কৃষক কার্ডে কী থাকা উচিত তা নির্ধারণকারী কর্মকর্তা ও নীতিনির্ধারক।",
    },
    does: [
      {
        en: "Shows on one dashboard what a card could hold: land, season, balance and insurance.",
        bn: "কার্ডে কী কী থাকতে পারে তা এক ড্যাশবোর্ডে দেখায়: জমি, মৌসুম, ব্যালেন্স ও বীমা।",
      },
      {
        en: "Lets visitors walk through services, crops, transactions and an AI adviser.",
        bn: "সেবা, ফসল, লেনদেন ও এআই উপদেষ্টার অংশগুলো ঘুরে দেখা যায়।",
      },
    ],
    status: {
      en: "This is a prototype with sample data. It is not connected to NID, subsidy or payment systems.",
      bn: "এটি নমুনা তথ্য দিয়ে তৈরি প্রোটোটাইপ। এনআইডি, ভর্তুকি বা অর্থ লেনদেনের ব্যবস্থার সঙ্গে যুক্ত নয়।",
    },
    shot: {
      file: "krishak-card",
      alt: {
        en: "Krishak Card dashboard with a sample farmer, land, season, subsidy and insurance tiles",
        bn: "কৃষক কার্ড ড্যাশবোর্ড: নমুনা কৃষক, জমি, মৌসুম, ভর্তুকি ও বীমার ঘর",
      },
      caption: {
        en: "The farmer and all figures shown are sample data.",
        bn: "ছবির কৃষক ও সব সংখ্যা নমুনা তথ্য।",
      },
    },
  },
  "pesticide-field-guide": {
    problem: {
      en: "Spraying the same kind of pesticide again and again breeds resistance. Avoiding that means knowing each product's chemical group.",
      bn: "একই ধরনের কীটনাশক বারবার দিলে প্রতিরোধ গড়ে ওঠে। তা এড়াতে প্রতিটি পণ্যের রাসায়নিক গ্রুপ জানা দরকার।",
    },
    users: {
      en: "Extension officers advising on crop protection.",
      bn: "ফসল সুরক্ষার পরামর্শ দেন এমন সম্প্রসারণ কর্মকর্তা।",
    },
    does: [
      {
        en: "Searches registered products by name, active ingredient, crop, pest or registration number.",
        bn: "নাম, সক্রিয় উপাদান, ফসল, বালাই বা নিবন্ধন নম্বর দিয়ে নিবন্ধিত পণ্য খোঁজা যায়।",
      },
      {
        en: "Shows the resistance group (IRAC, FRAC or HRAC) where it is known, to help choose a different one next time.",
        bn: "জানা থাকলে প্রতিরোধ গ্রুপ (আইআরএসি, এফআরএসি বা এইচআরএসি) দেখায়, যাতে পরের বার ভিন্ন গ্রুপ বেছে নেওয়া যায়।",
      },
      {
        en: "Marks records with missing data instead of guessing.",
        bn: "তথ্য না থাকলে অনুমান না করে তা চিহ্নিত করে।",
      },
    ],
    status: {
      en: "Always check the current label and registration before recommending a product.",
      bn: "কোনো পণ্যের পরামর্শ দেওয়ার আগে বর্তমান লেবেল ও নিবন্ধন যাচাই করুন।",
    },
    shot: {
      file: "pesticide-field-guide",
      alt: {
        en: "Pesticide search page with filters for crop, pest and category above a table of products",
        bn: "কীটনাশক খোঁজার পাতা: ফসল, বালাই ও ধরনের ফিল্টার এবং পণ্যের তালিকা",
      },
    },
  },
};
