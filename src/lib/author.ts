/**
 * Author identity.
 *
 * Sourced from the author's own repositories — `info/index_1.html` and
 * `soil-media-portal/index.html` — not from any generated copy. The previous
 * build of this site shipped a hardcoded `monir@example.com` placeholder; that
 * is gone.
 *
 * `…Bn` fields are the Bangla wording of the field above them; keep both in step.
 *
 * Numbers here are transcribed from the CV, EXCEPT `repos` / `live`, which are
 * counted from repos.generated.json at runtime so they can never drift. See
 * design-system.md §7 "Claims discipline".
 */

import { snapshotYear } from "@/lib/data";

export const author = {
  name: "Abu Md. Moniruzjaman",
  /** Spelling used in the author's own repositories. */
  nameBn: "আবু মো. মনিরুজ্জামান",
  nameAlt: "Abu Md. Moniruzjaman",
  short: "Moniruzjaman",
  initials: "AM",
  role: "Additional Deputy Director (Horticulture)",
  roleBn: "অতিরিক্ত উপপরিচালক (উদ্যান)",
  org: "Department of Agricultural Extension (DAE)",
  orgBn: "কৃষি সম্প্রসারণ অধিদপ্তর",
  location: "Kurigram, Rangpur Division, Bangladesh",
  locationBn: "কুড়িগ্রাম, রংপুর বিভাগ, বাংলাদেশ",
  cadre: "31st BCS Agriculture Cadre",
  cadreBn: "৩১তম বিসিএস (কৃষি) ক্যাডার",
  email: "mithun.hstu@gmail.com",
  // Published at the author's request (December 2026). This file ships in the
  // public bundle, so anything added here is public whether or not a page shows it.
  phone: "+8801712663740",
  phoneDisplay: "+880 1712-663740",
  phoneDisplayBn: "+৮৮০ ১৭১২-৬৬৩৭৪০",
  // Social profile URLs — single source of truth (see src/components/Socials.tsx).
  github: "https://github.com/moniruzjaman",
  githubHandle: "moniruzjaman",
  linkedin: "https://www.linkedin.com/in/abu-md-moniruzjaman-a55b5034/",
  facebook: "https://www.facebook.com/moniruzjaman2021",
  youtube: "https://www.youtube.com/@AgriWisdomBd",
  site: "https://moniruzjaman.github.io",

  vision:
    "Transforming Bangladesh's agricultural extension from paper-based to AI-powered — bringing science, data, and connectivity directly into the hands of smallholder farmers.",
  visionBn:
    "বাংলাদেশের কৃষি সম্প্রসারণকে কাগজনির্ভরতা থেকে এআই-চালিত সেবায় রূপান্তর — বিজ্ঞান, তথ্য ও সংযোগ সরাসরি ক্ষুদ্র কৃষকের হাতে পৌঁছে দেওয়া।",

  education: [
    {
      degree: "MBA",
      degreeBn: "এমবিএ (মার্কেটিং)",
      field: "Marketing",
      org: "North South University",
      orgBn: "নর্থ সাউথ বিশ্ববিদ্যালয়",
      year: 2011,
      detail: "CGPA 3.13 / 4.00",
      detailBn: "সিজিপিএ ৩.১৩ / ৪.০০",
    },
    {
      degree: "B.Sc. Ag. (Hons.)",
      degreeBn: "বিএসসি এজি (অনার্স)",
      field: "Agriculture Science",
      org: "Hajee Mohammad Danesh S&T University",
      orgBn: "হাজী মোহাম্মদ দানেশ বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়",
      year: 2008,
      detail: "CGPA 2.91 / 4.00",
      detailBn: "সিজিপিএ ২.৯১ / ৪.০০",
    },
  ],

  career: [
    {
      from: "2024",
      to: "Present",
      role: "Additional Deputy Director (Horticulture)",
      roleBn: "অতিরিক্ত উপপরিচালক (উদ্যান)",
      place: "DAE, Kurigram",
      placeBn: "ডিএই, কুড়িগ্রাম",
      note: "District strategic leadership for horticulture extension — digital transformation of extension services, AI app deployment, farmer outreach in the northern river delta.",
      noteBn:
        "জেলা পর্যায়ে উদ্যানতাত্ত্বিক সম্প্রসারণের কৌশলগত নেতৃত্ব — সম্প্রসারণ সেবার ডিজিটাল রূপান্তর, এআই অ্যাপ চালু করা এবং উত্তরের নদী-বদ্বীপ অঞ্চলে কৃষকের কাছে সেবা পৌঁছানো।",
    },
    {
      from: "2022",
      to: "2024",
      role: "Upazila Agriculture Officer",
      roleBn: "উপজেলা কৃষি কর্মকর্তা",
      place: "Rangpur Sadar & Kaunia, Rangpur",
      placeBn: "রংপুর সদর ও কাউনিয়া, রংপুর",
      note: "Digital farmer services and crop advisory across the fertile Rangpur plains.",
      noteBn: "রংপুরের উর্বর সমভূমিতে ডিজিটাল কৃষকসেবা ও ফসল পরামর্শ।",
    },
    {
      from: "2021",
      to: "2022",
      role: "Upazila Agriculture Officer",
      roleBn: "উপজেলা কৃষি কর্মকর্তা",
      place: "Rangamati Sadar & Naniarchar, Rangamati",
      placeBn: "রাঙ্গামাটি সদর ও নানিয়ারচর, রাঙ্গামাটি",
      note: "Hill tracts agriculture extension in the CHT — indigenous farming systems and upland crop management.",
      noteBn: "পার্বত্য চট্টগ্রামে কৃষি সম্প্রসারণ — আদিবাসী চাষপদ্ধতি ও পাহাড়ি ফসল ব্যবস্থাপনা।",
    },
    {
      from: "2021",
      to: "2021",
      role: "Instructor, Agriculture Training Institute (ATI)",
      roleBn: "প্রশিক্ষক, কৃষি প্রশিক্ষণ ইনস্টিটিউট (এটিআই)",
      place: "Bangladesh",
      placeBn: "বাংলাদেশ",
      note: "Technical knowledge transfer to field extension officers; curriculum for modern crop management.",
      noteBn: "মাঠপর্যায়ের সম্প্রসারণ কর্মকর্তাদের কারিগরি প্রশিক্ষণ; আধুনিক ফসল ব্যবস্থাপনার পাঠ্যক্রম।",
    },
    {
      from: "2018",
      to: "2021",
      role: "Upazila Agriculture Officer",
      roleBn: "উপজেলা কৃষি কর্মকর্তা",
      place: "Dirai & Shalla, Sunamganj",
      placeBn: "দিরাই ও শাল্লা, সুনামগঞ্জ",
      note: "Haor wetland crop management — flood-resilient, disaster-adaptive farming for the seasonally inundated haor ecosystem.",
      noteBn:
        "হাওরের জলাভূমিতে ফসল ব্যবস্থাপনা — মৌসুমি প্লাবনের হাওর অঞ্চলে বন্যাসহনশীল ও দুর্যোগ-অভিযোজিত চাষাবাদ।",
    },
    {
      from: "2017",
      to: "2018",
      role: "Agricultural Extension Officer",
      roleBn: "কৃষি সম্প্রসারণ কর্মকর্তা",
      place: "Natore Sadar, Natore",
      placeBn: "নাটোর সদর, নাটোর",
      note: "Commencement of civil service. Field-level extension work for smallholder farmers.",
      noteBn: "সরকারি চাকরিজীবনের শুরু। ক্ষুদ্র কৃষকদের জন্য মাঠপর্যায়ের সম্প্রসারণ কাজ।",
    },
  ],

  competencies: [
    {
      group: "Agricultural Science",
      groupBn: "কৃষি বিজ্ঞান",
      items: [
        "CABI Plantwise Diagnostics",
        "IPM / Crop Protection",
        "Horticulture Management",
        "Haor & Hill Tract Agronomy",
        "Farmer Field Schools",
      ],
      itemsBn: [
        "সিএবিআই প্ল্যান্টওয়াইজ রোগ নির্ণয়",
        "আইপিএম / ফসল সুরক্ষা",
        "উদ্যান ফসল ব্যবস্থাপনা",
        "হাওর ও পাহাড়ি অঞ্চলের কৃষিতত্ত্ব",
        "কৃষক মাঠ স্কুল",
      ],
    },
    {
      group: "Software Development",
      groupBn: "সফটওয়্যার উন্নয়ন",
      items: [
        "React / React Native",
        "Vite / Node.js",
        "Vercel Serverless Functions",
        "Cloudflare Workers",
        "Google Apps Script",
      ],
      // Product names; the same in both languages.
      itemsBn: null,
    },
    {
      group: "AI & Data",
      groupBn: "এআই ও তথ্য",
      items: [
        "Multimodal LLM orchestration",
        "Bengali NLP / TTS / ASR",
        "On-device model inference",
        "Retrieval over field datasets",
      ],
      itemsBn: [
        "মাল্টিমোডাল এলএলএম সমন্বয়",
        "বাংলা এনএলপি / টিটিএস / এএসআর",
        "ডিভাইসেই মডেল চালানো",
        "মাঠের ডেটাসেট থেকে তথ্য অনুসন্ধান",
      ],
    },
    {
      group: "Management & Policy",
      groupBn: "ব্যবস্থাপনা ও নীতি",
      items: [
        "Agricultural Policy Analysis",
        "Extension Programme Management",
        "Strategic Planning (MBA)",
        "Report Writing & Proposals",
      ],
      itemsBn: [
        "কৃষি নীতি বিশ্লেষণ",
        "সম্প্রসারণ কর্মসূচি ব্যবস্থাপনা",
        "কৌশলগত পরিকল্পনা (এমবিএ)",
        "প্রতিবেদন ও প্রস্তাবনা রচনা",
      ],
    },
  ],
} as const;

/**
 * Derived from `career` so they cannot drift (design-system.md §7). Counted to the
 * synced snapshot, not the visitor's clock, so hydration matches the prerender.
 */
export const figures = {
  yearsField: snapshotYear - Number(author.career[author.career.length - 1].from),
  postings: author.career.length,
  edu: author.education.length,
};

export type Author = typeof author;
