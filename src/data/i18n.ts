import type { LanguageCode, LanguageConfig } from '../types/editorial';

export const SUPPORTED_LANGUAGES: LanguageConfig[] = [
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    shortLabel: 'EN',
    script: 'Latin',
    urlPrefix: '/en',
    editorialStatus: 'primary',
  },
  {
    code: 'hi',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    shortLabel: 'हिं',
    script: 'Devanagari',
    urlPrefix: '/hi',
    editorialStatus: 'reviewed_partial',
  },
  {
    code: 'gu',
    name: 'Gujarati',
    nativeName: 'ગુજરાતી',
    shortLabel: 'ગુ',
    script: 'Gujarati',
    urlPrefix: '/gu',
    editorialStatus: 'reviewed_partial',
  },
  {
    code: 'bn',
    name: 'Bengali',
    nativeName: 'বাংলা',
    shortLabel: 'বাং',
    script: 'Bengali',
    urlPrefix: '/bn',
    editorialStatus: 'reviewed_partial',
  },
];

export const PLANNED_INDIAN_LANGUAGES = [
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
];

export interface UiCopy {
  nav: {
    home: string;
    explore: string;
    politics: string;
    psychology: string;
    society: string;
    culture: string;
    curiosity: string;
    memes: string;
    jokes: string;
    play: string;
    studio: string;
    search: string;
  };
  hero: {
    statusLabel: string;
    headline: string;
    supportingTagline: string;
    description: string;
    exploreCta: string;
    surpriseCta: string;
  };
  sections: {
    editorsPick: string;
    exploreDepartments: string;
    latestDiscoveries: string;
    memeConnection: string;
    deepDive: string;
    playExe: string;
    newsletterHeading: string;
    newsletterDesc: string;
  };
  labels: {
    readArticle: string;
    minRead: string;
    originalLanguageNotice: string;
    reviewedTranslationBadge: string;
    saveArticle: string;
    savedArticle: string;
    searchPlaceholder: string;
    subscribeButton: string;
    signIn: string;
    signOut: string;
  };
}

export const UI_COPY: Record<LanguageCode, UiCopy> = {
  en: {
    nav: {
      home: 'Home',
      explore: 'Explore',
      politics: 'Politics',
      psychology: 'Psychology',
      society: 'Society',
      culture: 'Culture',
      curiosity: 'Curiosity',
      memes: 'Memes',
      jokes: 'Jokes',
      play: 'Play',
      studio: 'Studio',
      search: 'Search',
    },
    hero: {
      statusLabel: 'SYSTEM ONLINE · ISSUE 14 · INDEPENDENT KNOWLEDGE MAGAZINE',
      headline: 'Serious topics. Unserious internet.',
      supportingTagline: 'Knowledge, without the boring bits.',
      description:
        'Politics, psychology, history, society, science and everything in between. Explore ideas, question assumptions and discover something unexpected.',
      exploreCta: 'Explore the magazine',
      surpriseCta: 'Surprise me',
    },
    sections: {
      editorsPick: "Editor's Pick",
      exploreDepartments: 'Explore Departments',
      latestDiscoveries: 'Latest Discoveries',
      memeConnection: 'The Meme Connection',
      deepDive: 'Deep Dive',
      playExe: 'PLAY.exe',
      newsletterHeading: 'Stay curious.',
      newsletterDesc: 'Interesting ideas, fascinating discoveries and occasional internet chaos.',
    },
    labels: {
      readArticle: 'Read essay',
      minRead: 'min read',
      originalLanguageNotice:
        'A reviewed translation in this language is not yet published. Reading original English edition.',
      reviewedTranslationBadge: 'Reviewed editorial translation',
      saveArticle: 'Save',
      savedArticle: 'Saved',
      searchPlaceholder: 'Search essays, concepts, cognitive biases, Indian politics, memes…',
      subscribeButton: 'Subscribe',
      signIn: 'Sign in',
      signOut: 'Sign out',
    },
  },
  hi: {
    nav: {
      home: 'होम',
      explore: 'एक्सप्लोर',
      politics: 'राजनीति',
      psychology: 'मनोविज्ञान',
      society: 'समाज',
      culture: 'संस्कृति',
      curiosity: 'जिज्ञासा',
      memes: 'मीम्स',
      jokes: 'जोक्स',
      play: 'प्ले',
      studio: 'स्टूडियो',
      search: 'खोजें',
    },
    hero: {
      statusLabel: 'SYSTEM ONLINE · अंक 14 · स्वतंत्र ज्ञान पत्रिका',
      headline: 'गंभीर विषय। गैर-गंभीर इंटरनेट।',
      supportingTagline: 'ज्ञान, बिना बोरिंग हिस्सों के।',
      description:
        'राजनीति, मनोविज्ञान, इतिहास, समाज, विज्ञान और इनके बीच की हर बात। विचारों को परखिए, धारणाओं पर सवाल उठाइए और कुछ अप्रत्याशित जानिए।',
      exploreCta: 'पत्रिका पढ़ें',
      surpriseCta: 'सरप्राइज़ मी',
    },
    sections: {
      editorsPick: 'संपादक की पसंद',
      exploreDepartments: 'विभाग देखें',
      latestDiscoveries: 'नवीनतम खोजें',
      memeConnection: 'मीम कनेक्शन',
      deepDive: 'गहन अध्ययन',
      playExe: 'PLAY.exe',
      newsletterHeading: 'जिज्ञासु बने रहें।',
      newsletterDesc: 'दिलचस्प विचार, अनोखी खोजें और कभी-कभार इंटरनेट का मज़ेदार शोर।',
    },
    labels: {
      readArticle: 'लेख पढ़ें',
      minRead: 'मिनट पढ़ें',
      originalLanguageNotice:
        'इस लेख का समीक्षित हिन्दी अनुवाद अभी प्रकाशित नहीं हुआ है। मूल अंग्रेज़ी संस्करण प्रदर्शित किया जा रहा है।',
      reviewedTranslationBadge: 'समीक्षित संपादकीय अनुवाद',
      saveArticle: 'सहेजें',
      savedArticle: 'सहेजा गया',
      searchPlaceholder: 'लेख, सिद्धांत, राजनीति, मनोविज्ञान या मीम खोजें…',
      subscribeButton: 'सदस्यता लें',
      signIn: 'साइन इन',
      signOut: 'साइन आउट',
    },
  },
  gu: {
    nav: {
      home: 'હોમ',
      explore: 'એક્સપ્લોર',
      politics: 'રાજકારણ',
      psychology: 'મનોવિજ્ઞાન',
      society: 'સમાજ',
      culture: 'સંસ્કૃતિ',
      curiosity: 'જિજ્ઞાસા',
      memes: 'મીમ્સ',
      jokes: 'જોક્સ',
      play: 'પ્લે',
      studio: 'સ્ટુડિયો',
      search: 'શોધો',
    },
    hero: {
      statusLabel: 'SYSTEM ONLINE · અંક ૧૪ · સ્વતંત્ર જ્ઞાન સામયિક',
      headline: 'ગંભીર વિષયો. બિનગંભીર ઇન્ટરનેટ.',
      supportingTagline: 'જ્ઞાન, કંટાળાજનક ભાગ વગર.',
      description:
        'રાજકારણ, મનોવિજ્ઞાન, ઇતિહાસ, સમાજ, વિજ્ઞાન અને તે બધાની વચ્ચેની વાતો. વિચારો તપાસો, ધારણાઓને પ્રશ્ન કરો અને કંઈક નવું શોધો.',
      exploreCta: 'સામયિક વાંચો',
      surpriseCta: 'સરપ્રાઇઝ મી',
    },
    sections: {
      editorsPick: 'સંપાદકની પસંદગી',
      exploreDepartments: 'વિભાગો જુઓ',
      latestDiscoveries: 'તાજેતરની શોધો',
      memeConnection: 'મીમ કનેક્શન',
      deepDive: 'ઊંડો અભ્યાસ',
      playExe: 'PLAY.exe',
      newsletterHeading: 'જિજ્ઞાસુ રહો.',
      newsletterDesc: 'રસપ્રદ વિચારો, અનોખી શોધો અને ક્યારેક ઇન્ટરનેટની મજા.',
    },
    labels: {
      readArticle: 'લેખ વાંચો',
      minRead: 'મિનિટ વાંચન',
      originalLanguageNotice:
        'આ લેખનો સમીક્ષિત ગુજરાતી અનુવાદ હજુ પ્રકાશિત થયો નથી. મૂળ અંગ્રેજી આવૃત્તિ બતાવવામાં આવી રહી છે.',
      reviewedTranslationBadge: 'સમીક્ષિત સંપાદકીય અનુવાદ',
      saveArticle: 'સાચવો',
      savedArticle: 'સાચવેલ',
      searchPlaceholder: 'લેખો, વિચારો, રાજકારણ કે મનોવિજ્ઞાન શોધો…',
      subscribeButton: 'જોડાઓ',
      signIn: 'સાઇન ઇન',
      signOut: 'સાઇન આઉટ',
    },
  },
  bn: {
    nav: {
      home: 'হোম',
      explore: 'অন্বেষণ',
      politics: 'রাজনীতি',
      psychology: 'মনোবিজ্ঞান',
      society: 'সমাজ',
      culture: 'সংস্কৃতি',
      curiosity: 'কৌতূহল',
      memes: 'মিমস',
      jokes: 'জোকস',
      play: 'প্লে',
      studio: 'স্টুডিও',
      search: 'অনুসন্ধান',
    },
    hero: {
      statusLabel: 'SYSTEM ONLINE · সংখ্যা ১৪ · স্বাধীন জ্ঞান পত্রিকা',
      headline: 'গুরুত্বপূর্ণ বিষয়। অগভীর নয়, কিন্তু মজাদার ইন্টারনেট।',
      supportingTagline: 'জ্ঞান, একঘেয়ে অংশ ছাড়াই।',
      description:
        'রাজনীতি, মনোবিজ্ঞান, ইতিহাস, সমাজ, বিজ্ঞান এবং তার মাঝের সবকিছু। নতুন ধারণা খুঁজুন, প্রচলিত বিশ্বাসকে প্রশ্ন করুন এবং অপ্রত্যাশিত কিছু আবিষ্কার করুন।',
      exploreCta: 'পত্রিকা পড়ুন',
      surpriseCta: 'আমাকে চমকে দিন',
    },
    sections: {
      editorsPick: 'সম্পাদকের বাছাই',
      exploreDepartments: 'বিভাগসমূহ',
      latestDiscoveries: 'সাম্প্রতিক আবিষ্কার',
      memeConnection: 'মিম সংযোগ',
      deepDive: 'গভীর বিশ্লেষণ',
      playExe: 'PLAY.exe',
      newsletterHeading: 'কৌতূহলী থাকুন।',
      newsletterDesc: 'আকর্ষণীয় ধারণা, নতুন আবিষ্কার এবং মাঝেমধ্যে ইন্টারনেটের মজা।',
    },
    labels: {
      readArticle: 'প্রবন্ধ পড়ুন',
      minRead: 'মিনিট পাঠ',
      originalLanguageNotice:
        'এই প্রবন্ধটির পর্যালোচিত বাংলা অনুবাদ এখনো প্রকাশিত হয়নি। মূল ইংরেজি সংস্করণ দেখানো হচ্ছে।',
      reviewedTranslationBadge: 'পর্যালোচিত সম্পাদকীয় অনুবাদ',
      saveArticle: 'সংরক্ষণ',
      savedArticle: 'সংরক্ষিত',
      searchPlaceholder: 'প্রবন্ধ, তত্ত্ব, রাজনীতি, মনোবিজ্ঞান বা মিম খুঁজুন…',
      subscribeButton: 'সাবস্ক্রাইব',
      signIn: 'সাইন ইন',
      signOut: 'সাইন আউট',
    },
  },
};
