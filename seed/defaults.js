// COPIED from genetic-ayur-front/lib/defaults.js on 2026-11-22 (seed only).
// The storefront and this seed share one shape. The database is the source of
// truth after the first seed; editing this file changes nothing in a running
// store unless you run `npm run seed:force` (which overwrites dashboard edits).

// Seed data for the static phase. Three documents, each of which becomes one
// API resource in the backend phase:
//   site    -> store settings + shipping rates   (GET /api/site-settings)
//   product -> the single product                (GET /api/products/:slug)
//   landing -> landing page sections             (GET /api/landing)
// Keep these shapes stable: the storefront and the dashboard both read them,
// and the backend seed will be generated from this file.

const unsplash = (id, w = 900) =>
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const defaultSite = {
    storeName: "Genetic Ayur",
    storeNameBn: "জেনেটিক আয়ুর",
    logo: "/images/logo.webp",
    phone: "01903-041454",
    whatsapp: "01903-041454",
    email: "geneticayur@gmail.com",
    address: "বাড়ি #৯৫২, রোড #১৩/৪, বসুন্ধরা রিভারভিউ, দক্ষিণ কেরানীগঞ্জ, ঢাকা।",
    facebook: "",
    announcement: {
        enabled: true,
        text: "সারা দেশে ক্যাশ অন ডেলিভারি। পণ্য হাতে পেয়ে মূল্য পরিশোধ করুন।",
    },
    // locationType keys match Footpath's ShippingConfig rate enum.
    shipping: [
        { key: "dhaka_inside", label: "ঢাকা সিটির ভিতরে", charge: 70, enabled: true },
        { key: "dhaka_sub", label: "ঢাকার আশেপাশে", charge: 100, enabled: true },
        { key: "outside_dhaka", label: "ঢাকার বাইরে", charge: 130, enabled: true },
    ],
    footer: {
        about: "জেনেটিক আয়ুর বাছাই করা ভেষজ উপাদান দিয়ে আয়ুর্বেদিক পণ্য তৈরি ও বাজারজাত করে।",
        disclaimer:
            "এই পণ্য কোনো রোগ নির্ণয়, চিকিৎসা বা নিরাময়ের জন্য নয়। গুরুতর অসুস্থতা থাকলে বা নিয়মিত ওষুধ সেবন করলে ব্যবহারের আগে চিকিৎসকের পরামর্শ নিন।",
        copyright: "© ২০২৬ জেনেটিক আয়ুর। সর্বস্বত্ব সংরক্ষিত।",
    },
    // Privacy and terms pages. Body format: blank line between paragraphs,
    // "## " starts a heading, "- " starts a list item. Rendered as plain text,
    // never as HTML.
    legal: {
        privacy: {
            title: "গোপনীয়তা নীতি",
            updated: "১২ নভেম্বর ২০২৬",
            body: `জেনেটিক আয়ুর আপনার ব্যক্তিগত তথ্যের গোপনীয়তাকে গুরুত্ব দেয়। এই ওয়েবসাইটে অর্ডার করার সময় আপনি যে তথ্য দেন, তা আমরা কীভাবে সংগ্রহ, ব্যবহার ও সংরক্ষণ করি, এই পাতায় তা জানানো হলো।

## যে তথ্য আমরা নিই
- আপনার নাম
- মোবাইল নম্বর
- ডেলিভারির ঠিকানা
- অর্ডারের সাথে আপনি যে নোট লেখেন

এর বাইরে আমরা কোনো ব্যাংক বা কার্ডের তথ্য নিই না। মূল্য পরিশোধ হয় পণ্য হাতে পাওয়ার পর, ক্যাশ অন ডেলিভারিতে।

## তথ্য কেন ব্যবহার করি
- ফোন করে আপনার অর্ডার নিশ্চিত করতে
- কুরিয়ারের মাধ্যমে পণ্য পৌঁছে দিতে
- অর্ডার বা পণ্য নিয়ে আপনার প্রশ্নের উত্তর দিতে

## কার সাথে তথ্য শেয়ার করা হয়
পণ্য পৌঁছানোর জন্য শুধু আপনার নাম, মোবাইল নম্বর ও ঠিকানা কুরিয়ার প্রতিষ্ঠানকে দেওয়া হয়। আপনার তথ্য আমরা কোনো তৃতীয় পক্ষের কাছে বিক্রি করি না এবং বিজ্ঞাপনের জন্য অন্য কাউকে দিই না।

## তথ্য সংরক্ষণ
অর্ডার ও ডেলিভারির হিসাব রাখার জন্য যতদিন প্রয়োজন, ততদিন তথ্য সংরক্ষণ করা হয়। আপনি চাইলে আমাদের ফোন বা ইমেইল করে আপনার তথ্য মুছে ফেলার অনুরোধ করতে পারেন।

## কুকি ও ব্রাউজার স্টোরেজ
ওয়েবসাইট ঠিকভাবে চালানোর জন্য আপনার ব্রাউজারে সামান্য কিছু তথ্য রাখা হতে পারে, যেমন আপনি পাতাটি আগে দেখেছেন কি না। এতে আপনার ব্যক্তিগত পরিচয়ের কোনো তথ্য থাকে না।

## নীতিতে পরিবর্তন
প্রয়োজনে এই নীতি হালনাগাদ করা হতে পারে। পরিবর্তন হলে এই পাতায় নতুন তারিখসহ প্রকাশ করা হবে।`,
        },
        terms: {
            title: "শর্তাবলি",
            updated: "১২ নভেম্বর ২০২৬",
            body: `এই ওয়েবসাইট থেকে অর্ডার করার মাধ্যমে আপনি নিচের শর্তগুলোতে সম্মত হচ্ছেন। অর্ডারের আগে অনুগ্রহ করে মনোযোগ দিয়ে পড়ুন।

## পণ্য ব্যবহার
- কস্তুরী অ্যাকটিভ পাওয়ার ১৮ বছরের কম বয়সীদের জন্য নয়।
- সেবনবিধি মেনে পণ্যটি ব্যবহার করুন।
- কোনো রোগ থাকলে বা নিয়মিত ওষুধ খেলে ব্যবহারের আগে চিকিৎসকের পরামর্শ নিন।
- সেবনের পর কোনো সমস্যা বোধ করলে সেবন বন্ধ রেখে আমাদের ফোন করুন।

## অর্ডার ও নিশ্চিতকরণ
ওয়েবসাইটে অর্ডার করার পর আমাদের প্রতিনিধি ফোন করে অর্ডার নিশ্চিত করবেন। ভুল বা অসম্পূর্ণ তথ্য দিলে, অথবা ফোনে যোগাযোগ করা না গেলে অর্ডার বাতিল হতে পারে।

## মূল্য ও পরিশোধ
- ওয়েবসাইটে দেখানো মূল্যই চূড়ান্ত। ডেলিভারি চার্জ এলাকাভেদে আলাদা এবং অর্ডারের সময় দেখানো হয়।
- মূল্য পরিশোধ হবে ক্যাশ অন ডেলিভারিতে, পণ্য হাতে পাওয়ার পর।
- আগাম ঘোষণা ছাড়াই মূল্য পরিবর্তন হতে পারে, তবে নিশ্চিত হওয়া অর্ডারের মূল্য বদলাবে না।

## ডেলিভারি
ঢাকার ভিতরে সাধারণত ১ থেকে ২ দিন এবং ঢাকার বাইরে ২ থেকে ৪ দিনের মধ্যে পণ্য পৌঁছায়। কুরিয়ার, আবহাওয়া বা ছুটির কারণে কখনো কিছুটা দেরি হতে পারে।

## পণ্য গ্রহণ ও ফেরত
ডেলিভারির সময় ডেলিভারি কর্মীর সামনেই প্যাকেট দেখে নিন। সিল ভাঙা, ক্ষতিগ্রস্ত বা ভুল পণ্য হলে গ্রহণ না করে তখনই আমাদের ফোন করুন। স্বাস্থ্যসংক্রান্ত পণ্য হওয়ায় সিল খোলার পর পণ্য ফেরত নেওয়া হয় না।

## দায়সীমা
এই পণ্য কোনো রোগ নির্ণয় বা চিকিৎসার বিকল্প নয়। ফলাফল ব্যক্তিভেদে ভিন্ন হতে পারে।

## আইন
এই শর্তাবলি বাংলাদেশের প্রচলিত আইন অনুযায়ী পরিচালিত হবে।`,
        },
    },
    seo: {
        title: "কস্তুরী অ্যাকটিভ পাওয়ার | জেনেটিক আয়ুর",
        description:
            "কস্তুরী, অশ্বগন্ধা, শিলাজিৎ, জাফরানসহ ৩০ প্রকার ভেষজে তৈরি আয়ুর্বেদিক রসায়ন। সারা দেশে ক্যাশ অন ডেলিভারি।",
    },
};

export const defaultProduct = {
    name: "Kasturi Active Power",
    nameBn: "কস্তুরী অ্যাকটিভ পাওয়ার",
    slug: "kasturi-active-power",
    image: "/images/kasturi-jar.webp",
    netWeight: "১০০ গ্রাম",
    stock: 120,
    isActive: true,
    // A variant has no id, same rule as the Footpath base: it is identified
    // only by its options array. Do not add ids here.
    // One pack for now; the order form adds a quantity stepper. More packs
    // can be added from the dashboard (Product > Packs and prices).
    variants: [
        {
            options: [{ name: "প্যাক", value: "১ কৌটা" }],
            note: "১০০ গ্রাম",
            price: 1200,
            comparePrice: 0,
            freeShipping: false,
            isPopular: false,
        },
    ],
};

export const defaultLanding = {
    // Render order of the page body. Header, footer and the order form's
    // position in this list are all editable from the dashboard.
    order: ["hero", "trust", "benefits", "ingredients", "usage", "reviews", "order", "faq"],
    sections: {
        hero: {
            enabled: true,
            kicker: "জেনেটিক আয়ুরের আয়ুর্বেদিক রসায়ন",
            // \n is honoured: the client wrote the title as two lines.
            title: "ভেষজের শক্তিতে পরিপূর্ণ হোক দাম্পত্যের রসায়ন,\nফিরুক প্রতিদিনের উদ্যম।",
            text: "কস্তুরী অ্যাকটিভ পাওয়ার তৈরি হয়েছে এমন সব শ্রেষ্ঠ উপাদানে, যা পুরুষের দৈনন্দিন প্রাণশক্তি, পুরুষত্ব ও সজীবতাকে ধরে রাখতে এবং নির্জীবতা হতে মুক্তি দিতে যুগ যুগ ধরে ব্যবহৃত হয়ে আসছে।",
            primaryCta: "এখনই অর্ডার করুন",
            secondaryCta: "কল করে জানুন",
            notes: ["৩০ প্রকার ভেষজ", "রাতে এক চামচ", "হাতে পেয়ে মূল্য"],
        },
        trust: {
            enabled: true,
            items: [
                { icon: "cash", title: "ক্যাশ অন ডেলিভারি", text: "পণ্য বুঝে নিয়ে টাকা দিন" },
                { icon: "truck", title: "২ থেকে ৪ দিনে ডেলিভারি", text: "সারা বাংলাদেশে কুরিয়ারে" },
                { icon: "phone", title: "ফোনে পরামর্শ", text: "সকাল ১০টা থেকে রাত ১০টা" },
            ],
        },
        benefits: {
            enabled: true,
            title: "কেন কস্তুরী অ্যাকটিভ পাওয়ার?",
            // Blank line (\n\n) starts a new paragraph on the page.
            text: "কস্তুরী অ্যাকটিভ পাওয়ার একটি অব্যর্থ আয়ুর্বেদ রসায়ন। প্রকৃত আয়ুর্বেদ রসায়ন মনুষ্য দেহ হতে জরা-ব্যাধি বিনাশ করে আয়ু, বল, বীর্য, মেধা, স্মৃতিশক্তি ও কান্তি বর্ধন করে। রসায়ন জীবনীশক্তি স্বরূপ।\n\nবয়োবৃদ্ধির সাথে সাথে শরীরের জীবনীশক্তি, বীর্য ক্ষমতা, স্মৃতিশক্তি এবং দৈহিক লাবণ্য-কান্তি ক্ষয়প্রাপ্ত হতে থাকে এবং ক্রমে ক্রমে নানাবিধ জরা-ব্যাধি দেহকে গ্রাস করে। এসময় শরীরে উপযুক্ত রসায়ন গ্রহণ না করলে দেহ জরাগ্রস্ত হয়ে জীর্ণতার পথে ধাবিত হয়।",
            image: unsplash("1759141936083-d10203b4d4f6"),
            handNote: "প্রকৃতি থেকে নেওয়া",
            items: [
                {
                    title: "দাম্পত্যে উদ্যম",
                    text: "কস্তুরী ও অশ্বগন্ধার মতো ভেষজ আপনার দাম্পত্যে আনবে চঞ্চল ঝর্নাধারার মতো উচ্ছলতা, পুনর্গঠিত করবে আপনার কর্মশক্তি।",
                },
                {
                    title: "সুখী জীবন",
                    text: "ধ্বজভঙ্গ, ক্ষীণবীর্য, বীর্য ধারণে অক্ষমতা, সঙ্গমে দুর্বলতা ইত্যাদি কারণে যে সকল পুরুষ অসুখী, এই ভেষজ ঔষধি তাদের সকল হতাশা দূর করে দেবে এক সুখী জীবন।",
                },
                {
                    title: "শরীর ও মনের ভারসাম্য",
                    text: "আয়ুর্বেদিক ভেষজ মানসিক চাপের সময়ে শরীরকে শান্ত ও স্থির রাখতে সহায়ক বলে পরিচিত।",
                },
                {
                    title: "কৃত্রিমতা বিবর্জিত",
                    text: "কস্তুরী অ্যাকটিভ পাওয়ার তৈরিতে ব্যবহার হয় শতভাগ প্রাকৃতিক উপাদান। বাজারের সেরা ভেষজ সংগ্রহ করে সম্পূর্ণ বিশুদ্ধ করে শুকিয়ে, হাতের স্পর্শ ছাড়াই চূর্ণ করে সর্বোচ্চ মান নিশ্চিত করে প্রস্তুত করা হয়।",
                },
            ],
        },
        ingredients: {
            enabled: true,
            title: "কী কী আছে কস্তুরী অ্যাকটিভ পাওয়ারে?",
            text: "কস্তুরী, অশ্বগন্ধা, শিলাজিৎ, জাফরানসহ ৩০ প্রকারের ভেষজের মিশ্রণ। প্রধান কয়েকটি উপাদান:",
            // featured: true shows the ingredient as a large photo (first four
            // featured ones); the rest are listed compactly below them.
            // Photos: the client's own, in the storefront's public/images/ingredients.
            items: [
                {
                    name: "কস্তুরী",
                    featured: true,
                    latin: "Musk",
                    text: "আয়ুর্বেদ ও ইউনানি চিকিৎসায় বহুমূল্য উপাদান, দেহে উষ্ণতা ও সজীবতা আনতে ব্যবহৃত।",
                    image: "/images/ingredients/kasturi.jpg",
                },
                {
                    name: "অশ্বগন্ধা",
                    featured: true,
                    latin: "Withania somnifera",
                    text: "শক্তি ও সহনশীলতার জন্য আয়ুর্বেদের সবচেয়ে পরিচিত মূল।",
                    image: "/images/ingredients/ashwagandha.jpg",
                },
                {
                    name: "শিলাজিৎ",
                    featured: true,
                    latin: "Asphaltum",
                    text: "পাহাড়ি শিলা থেকে পাওয়া খনিজসমৃদ্ধ প্রাকৃতিক উপাদান।",
                    image: "/images/ingredients/shilajit.jpg",
                },
                {
                    name: "জাফরান",
                    featured: true,
                    latin: "Crocus sativus",
                    text: "সজীবতা ও মন ভালো রাখতে প্রাচীনকাল থেকে সমাদৃত।",
                    image: "/images/ingredients/saffron.jpg",
                },
                {
                    name: "আমলকি",
                    latin: "Phyllanthus emblica",
                    text: "ভিটামিন সি সমৃদ্ধ ফল, আয়ুর্বেদের ত্রিফলার অন্যতম উপাদান।",
                    image: "/images/ingredients/amloki.jpg",
                },
                {
                    name: "হরতকি",
                    latin: "Terminalia chebula",
                    text: "আয়ুর্বেদে ভেষজের রাজা নামে পরিচিত, ত্রিফলার আরেক উপাদান।",
                    image: "/images/ingredients/horitoki.jpg",
                },
                {
                    name: "যষ্টিমধু",
                    latin: "Glycyrrhiza glabra",
                    text: "মিষ্টি স্বাদের ভেষজ মূল, প্রাচীনকাল থেকে আয়ুর্বেদে সমাদৃত।",
                    image: "/images/ingredients/joshtimodhu.jpg",
                },
                {
                    name: "যজ্ঞডুমুর",
                    latin: "Ficus racemosa",
                    text: "ডুমুর জাতীয় গাছ, যার ফল ও বাকল আয়ুর্বেদে ভেষজ হিসেবে ব্যবহৃত।",
                    image: "/images/ingredients/joggodumur.jpg",
                },
                {
                    name: "গোলমরিচ",
                    latin: "Piper nigrum",
                    text: "আয়ুর্বেদে অন্য ভেষজের সহায়ক হিসেবে বহুল ব্যবহৃত মশলা।",
                    image: "/images/ingredients/golmorich.jpg",
                },
                {
                    name: "কালোজিরা",
                    latin: "Nigella sativa",
                    text: "ঘরে ঘরে পরিচিত বীজ, দেহের সার্বিক সুস্থতায় যুগ যুগ ধরে ব্যবহৃত।",
                    image: "/images/ingredients/kalojira.jpg",
                },
            ],
        },
        usage: {
            enabled: true,
            title: "কীভাবে খাবেন",
            text: "নিয়ম মেনে খেলে ভেষজ সবচেয়ে ভালো কাজ করে। তাড়াহুড়ো নয়, নিয়মিত খান।",
            slipTitle: "সেবনবিধি",
            steps: [
                "প্রতিদিন অথবা ১ দিন পর পর, রাতে খাবারের পর ১ চা চামচ বিশুদ্ধ ঠান্ডা পানির সাথে",
                "এরপর ১ গ্লাস কুসুম গরম দুধ খেলে ভালো, না খেলেও ফলাফলে তেমন প্রভাব পড়বে না",
                "ভালো ফলাফলের জন্য টানা ৩০ দিন সেবন করুন",
            ],
            signature: "জেনেটিক আয়ুর",
            caution: "বিঃদ্রঃ ১৮ বছরের কম বয়সীদের জন্য নয়। সেবন পরবর্তীতে কোনো সমস্যা বোধ করলে আমাদের সাথে ফোনে যোগাযোগ করুন।",
        },
        reviews: {
            enabled: true,
            title: "যাঁরা ব্যবহার করেছেন",
            text: "গ্রাহকদের নিজের ভাষায় অভিজ্ঞতা।",
            // isSample items render with a visible "নমুনা" tag. Replace them with
            // real customer feedback from the dashboard before going live.
            items: [
                { name: "গ্রাহকের নাম", location: "জেলা", text: "এখানে গ্রাহকের আসল মতামত বসবে। ড্যাশবোর্ড থেকে যোগ করুন।", isSample: true },
                { name: "গ্রাহকের নাম", location: "জেলা", text: "এখানে গ্রাহকের আসল মতামত বসবে। ড্যাশবোর্ড থেকে যোগ করুন।", isSample: true },
                { name: "গ্রাহকের নাম", location: "জেলা", text: "এখানে গ্রাহকের আসল মতামত বসবে। ড্যাশবোর্ড থেকে যোগ করুন।", isSample: true },
            ],
        },
        order: {
            enabled: true,
            title: "অর্ডার করুন, টাকা দিন হাতে পেয়ে",
            text: "নিচের ফর্মটি পূরণ করুন। আমাদের প্রতিনিধি ফোন করে অর্ডার নিশ্চিত করবেন।",
            submitLabel: "অর্ডার নিশ্চিত করুন",
            successTitle: "আপনার অর্ডারটি পেয়েছি",
            successText: "খুব শীঘ্রই আমাদের প্রতিনিধি আপনাকে ফোন করে অর্ডার নিশ্চিত করবেন।",
        },
        faq: {
            enabled: true,
            title: "যা জানতে চান",
            text: "আরও কিছু জানার থাকলে সরাসরি ফোন করুন।",
            items: [
                {
                    q: "ডেলিভারি পেতে কত দিন লাগে?",
                    a: "ঢাকার ভিতরে সাধারণত ১ থেকে ২ দিন, ঢাকার বাইরে ২ থেকে ৪ দিন সময় লাগে।",
                },
                {
                    q: "টাকা কীভাবে দিতে হবে?",
                    a: "ক্যাশ অন ডেলিভারি। কুরিয়ার থেকে পণ্য হাতে পেয়ে তারপর মূল্য পরিশোধ করবেন। আগে কোনো টাকা দিতে হবে না।",
                },
                {
                    q: "এক কৌটা কত দিন চলে?",
                    a: "প্রতিদিন রাতে এক চা চামচ করে খেলে ১০০ গ্রামের এক কৌটায় প্রায় ৩০ দিনের কোর্স হয়।",
                },
                {
                    q: "কোনো পার্শ্বপ্রতিক্রিয়া আছে কি?",
                    a: "এটি প্রাকৃতিক ভেষজ উপাদানে তৈরি। সেবনের পর কোনো সমস্যা বোধ করলে আমাদের ফোন করুন। কোনো রোগ থাকলে বা নিয়মিত ওষুধ খেলে ব্যবহারের আগে চিকিৎসকের পরামর্শ নিন।",
                },
                {
                    q: "পণ্য হাতে পেয়ে সমস্যা মনে হলে কী করব?",
                    a: "ডেলিভারির সময় প্যাকেট খুলে দেখে নিন। সিল ভাঙা বা ক্ষতিগ্রস্ত হলে গ্রহণ না করে আমাদের ফোন করুন।",
                },
            ],
        },
    },
};
