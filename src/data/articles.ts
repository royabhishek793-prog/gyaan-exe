import type { Article } from '../types/editorial';

export const ARTICLES: Article[] = [
  {
    id: 'art-coalitions',
    slug: 'why-do-political-parties-form-alliances-with-their-rivals',
    department: 'politics',
    isEditorsPick: true,
    originalLanguage: 'en',
    author: 'Meera Nair',
    authorRole: 'Political Institutions Editor',
    publishedDate: '2026-11-28',
    readingTimeMinutes: 8,
    featuredImage: '/assets/editorial/sansad-bhavan-delhi.webp',
    featuredImageAlt: 'Sansad Bhavan (Parliament House) in New Delhi framed by red sandstone lawns and an auto-rickshaw',
    featuredImageCaption: 'Fig. 1 — Sansad Bhavan, New Delhi, where parliamentary arithmetic routinely reshapes campaign rhetoric.',
    featuredImageCredit: 'NEW DELHI · NIKHILB239 / CC BY-SA',
    tags: ['coalitions', 'indian-politics', 'parliament', 'governance', 'elections'],
    memeId: 'two-buttons',
    title: 'Why do political parties form alliances with their rivals?',
    subtitle: 'Understanding coalition governments, political compromise, and the hidden mathematics of power-sharing.',
    shortDescription:
      'Understanding coalition governments, political compromise and power-sharing in multi-party democracies.',
    sections: {
      topicIntro:
        'Every few election cycles in India—and across Europe from Berlin to Rome—voters watch two parties that spent months trading fierce speeches suddenly share a stage, a common minimum programme, and a cabinet table. It is easy to dismiss this as pure opportunism. Yet political science reveals something more structural: in diverse parliamentary democracies, coalitions are often the very mechanism that keeps a fractured society governable.',
      everydaySituation:
        'Imagine planning a college farewell dinner with five friend groups who disagree fiercely on the venue, the playlist, and the budget. Nobody has enough votes to book a hall alone. If your group refuses to compromise with your biggest rival on the playlist, nobody eats. Parliamentary seat-sharing runs on the exact same constraint, just with a few hundred million voters watching.',
      whatsActuallyHappening:
        'In a parliamentary system like India’s, executive authority requires the confidence of a majority of elected legislators (272 seats in the 543-member Lok Sabha). Under First-Past-the-Post elections in a country with 28 states, dozens of major languages, and deep regional identities, a single party rarely captures every social bloc simultaneously. When no party crosses the halfway mark—or when a national party wants regional vote transfers before polling day—alliances turn scattered pluralities into governing majorities.',
      deeperExplanation:
        'Political scientist William Riker formulated the "size principle" in 1962: rational parties try to form a Minimum Winning Coalition—just large enough to cross 50%, and no larger, because every extra partner demands cabinet portfolios and policy concessions. Later scholars such as Arend Lijphart showed that "consociational" power-sharing actually lowers civic conflict in deeply diverse societies by forcing rivals to negotiate inside cabinet rooms rather than on the streets. In India, the coalition era (1989–2014) and the return of alliance politics in 2024 demonstrate how pre-poll alliances build arithmetic, while post-poll coalitions test ideological elasticity.',
      theoriesAndResearch: [
        'William Riker (1962), The Theory of Political Coalitions — Minimum Winning Coalition theory.',
        'Arend Lijphart (1999), Patterns of Democracy — consensus democracies vs. majoritarian rule.',
        'E. Sridharan (2014), Coalition Politics in India — how state-level party systems drive national alliances.',
      ],
      indiaAndGlobalExamples: [
        {
          region: 'India',
          title: 'The 1991–2014 Coalition Era & 2024 Parliamentary Arithmetic',
          detail:
            'From the UPA and NDA common minimum programmes to state-level shifts in Maharashtra and Bihar, regional parties have shaped national budgets, GST negotiations, and federal transfers.',
        },
        {
          region: 'Germany',
          title: 'The "Traffic Light" (Ampel) Coalition',
          detail:
            'Social Democrats, Greens, and pro-market Free Democrats governed together despite sharp disagreements on taxation and public spending, bound by a 177-page written coalition treaty.',
        },
      ],
      keyTakeaways: [
        'Coalitions are a structural outcome of multi-party parliamentary math, not merely personal hypocrisy.',
        'Pre-poll alliances maximise vote transfers; post-poll coalitions solve hung assemblies.',
        'Power-sharing slows unilateral decision-making, but broadens regional representation.',
      ],
      pullQuote:
        'What looks like ideological whiplash on television is often the quiet grammar of parliamentary survival.',
      marginNote:
        'Between 1989 and 2014, every single Union Government in New Delhi was a coalition or minority administration backed by outside allies.',
    },
    furtherReading: [
      {
        title: 'How India Votes: Election Laws, Practice and Procedure',
        author: 'V. S. Rama Devi & S. K. Mendiratta',
        note: 'Authoritative guide to Indian parliamentary elections and seat mechanics.',
      },
      {
        title: 'Coalition Politics and Democratic Consolidation in Asia',
        author: 'E. Sridharan (ed.)',
        note: 'Comparative scholarship on Indian and Asian alliance stability.',
      },
    ],
    references: [
      { citation: 'Riker, W. H. (1962). The Theory of Political Coalitions. Yale University Press.' },
      { citation: 'Lijphart, A. (1999). Patterns of Democracy. Yale University Press.' },
      { citation: 'Election Commission of India, Statistical Reports on General Elections (1989–2024).' },
    ],
    translations: {
      hi: {
        language: 'hi',
        reviewedBy: 'Ananya Verma (Hindi Editorial Desk)',
        reviewedDate: '2026-11-30',
        title: 'राजनीतिक दल अपने प्रतिद्वंद्वियों से गठबंधन क्यों करते हैं?',
        subtitle: 'गठबंधन सरकारों, राजनीतिक समझौते और सत्ता-साझेदारी का गणित समझना।',
        shortDescription: 'बहुदलीय लोकतंत्र में गठबंधन सरकारों, समझौते और सत्ता-साझेदारी की वास्तविक प्रक्रिया।',
        sections: {
          topicIntro:
            'भारत में हर कुछ चुनावों के बाद—और यूरोप के कई लोकतंत्रों में भी—मतदाता देखते हैं कि जो दो दल महीनों तक एक-दूसरे पर तीखे हमले कर रहे थे, वे अचानक एक मंच और एक मंत्रिमंडल साझा करने लगते हैं। इसे केवल अवसरवाद कहकर खारिज करना आसान है, लेकिन राजनीति विज्ञान बताता है कि विविध समाजों में गठबंधन अक्सर शासन को टिकाऊ बनाए रखने का माध्यम होते हैं।',
          everydaySituation:
            'कल्पना कीजिए कि कॉलेज की विदाई पार्टी की योजना पाँच समूह बना रहे हैं और किसी एक समूह के पास अकेले बहुमत नहीं है। यदि आप अपने सबसे बड़े प्रतिद्वंद्वी से संगीत या स्थान पर समझौता न करें, तो कार्यक्रम ही नहीं हो पाएगा। संसदीय बहुमत भी इसी गणित पर चलता है।',
          whatsActuallyHappening:
            'संसदीय प्रणाली में सरकार बनाने के लिए लोकसभा की 543 में से कम से कम 272 सीटों का समर्थन आवश्यक होता है। 28 राज्यों और अनेक क्षेत्रीय अस्मिताओं वाले देश में किसी एक दल के लिए हर सामाजिक वर्ग को अकेले साधना कठिन होता है। यही कारण है कि चुनाव-पूर्व और चुनाव-पश्चात गठबंधन बनते हैं।',
          deeperExplanation:
            'राजनीति विज्ञानी विलियम राइकर ने 1962 में "न्यूनतम विजयी गठबंधन" (Minimum Winning Coalition) का सिद्धांत दिया था—दल उतना ही बड़ा गठबंधन बनाते हैं जितना बहुमत के लिए आवश्यक हो, ताकि मंत्रालयों और नीतिगत समझौतों का बँटवारा सीमित रहे। वहीं आरेंड लिजफार्ट ने दर्शाया कि विविधतापूर्ण समाजों में सत्ता-साझेदारी सामाजिक टकराव को कम करती है।',
          theoriesAndResearch: [
            'विलियम राइकर (1962) — न्यूनतम विजयी गठबंधन सिद्धांत।',
            'आरेंड लिजफार्ट (1999) — सहमति-आधारित लोकतंत्र बनाम बहुमतवाद।',
            'ई. श्रीधरन (2014) — भारतीय राज्य स्तरीय दलीय व्यवस्था और राष्ट्रीय गठबंधन।',
          ],
          indiaAndGlobalExamples: [
            {
              region: 'भारत',
              title: '1989–2014 का गठबंधन युग और 2024 का संसदीय गणित',
              detail:
                'यूपीए और एनडीए के साझा न्यूनतम कार्यक्रमों से लेकर महाराष्ट्र और बिहार के समीकरणों तक, क्षेत्रीय दलों ने संघीय राजनीति को नई दिशा दी।',
            },
            {
              region: 'जर्मनी',
              title: '"ट्रैफ़िक लाइट" गठबंधन',
              detail:
                'वैचारिक मतभेदों के बावजूद सोशल डेमोक्रेट्स, ग्रीन्स और फ्री डेमोक्रेट्स ने 177 पृष्ठों के लिखित समझौते के आधार पर साझा सरकार चलाई।',
            },
          ],
          keyTakeaways: [
            'गठबंधन केवल व्यक्तिगत अवसरवाद नहीं, बल्कि बहुदलीय संसदीय प्रणाली का संरचनात्मक परिणाम हैं।',
            'चुनाव-पूर्व गठबंधन वोट ट्रांसफर बढ़ाते हैं, जबकि चुनाव-बाद गठबंधन त्रिशंकु सदन का समाधान करते हैं।',
            'सत्ता-साझेदारी निर्णय प्रक्रिया को धीमा कर सकती है, पर क्षेत्रीय प्रतिनिधित्व को गहरा बनाती है।',
          ],
          pullQuote:
            'टीवी बहसों में जो वैचारिक पलटी जैसा दिखता है, वह अक्सर संसदीय अस्तित्व का शांत व्याकरण होता है।',
          marginNote:
            '1989 से 2014 के बीच नई दिल्ली में बनी हर केंद्र सरकार गठबंधन या बाहरी समर्थन पर आधारित थी।',
        },
      },
      bn: {
        language: 'bn',
        reviewedBy: 'Sohini Chatterjee (Bengali Editorial Desk)',
        reviewedDate: '2026-12-01',
        title: 'রাজনৈতিক দলগুলি কেন নিজেদের প্রতিদ্বন্দ্বীদের সঙ্গে জোট বাঁধে?',
        subtitle: 'জোট সরকার, রাজনৈতিক সমঝোতা এবং ক্ষমতা ভাগাভাগির অঙ্ক বোঝা।',
        shortDescription: 'বহুদলীয় গণতন্ত্রে জোট সরকার, রাজনৈতিক সমঝোতা এবং ক্ষমতা ভাগাভাগির বাস্তবতা।',
        sections: {
          topicIntro:
            'ভারতে—এবং ইউরোপের বহু গণতন্ত্রেও—প্রায় প্রতিটি নির্বাচনী চক্রেই ভোটাররা দেখেন, যে দুটি দল কয়েক মাস ধরে তীব্র বাকযুদ্ধে লিপ্ত ছিল, তারা হঠাৎ এক মঞ্চে ও এক মন্ত্রিসভায় বসছে। একে শুধুই সুবিধাবাদ বলে উড়িয়ে দেওয়া সহজ, কিন্তু রাষ্ট্রবিজ্ঞান দেখায় যে বৈচিত্র্যময় সমাজে জোট রাজনীতি প্রায়ই স্থিতিশীলতার কাঠামোগত উপায়।',
          everydaySituation:
            'ভাবুন কলেজের অনুষ্ঠান আয়োজনের জন্য পাঁচটি দল মিলে সিদ্ধান্ত নিচ্ছে, কিন্তু কারও একক সংখ্যাগরিষ্ঠতা নেই। প্রতিদ্বন্দ্বী দলের সঙ্গে সামান্য আপস না করলে অনুষ্ঠানটাই বাতিল হবে। সংসদীয় রাজনীতিও একই গাণিতিক বাস্তবতায় চলে।',
          whatsActuallyHappening:
            'সংসদীয় গণতন্ত্রে সরকার গড়তে লোকসভার ৫৪৩টি আসনের মধ্যে অন্তত ২৭২টির সমর্থন দরকার। ২৮টি রাজ্য ও বহু আঞ্চলিক পরিচয়ের দেশে এককভাবে সব সামাজিক গোষ্ঠীর সমর্থন পাওয়া কঠিন। তাই ভোটের আগে বা পরে জোট অপরিহার্য হয়ে ওঠে।',
          deeperExplanation:
            'রাষ্ট্রবিজ্ঞানী উইলিয়াম রাইকার ১৯৬২ সালে "মিনিমাম উইনিং কোয়ালিশন" তত্ত্ব দেন—দলগুলি ঠিক ততটুকুই বড় জোট গড়ে যতটুকু সংখ্যাগরিষ্ঠতার জন্য যথেষ্ট। আরেন্ড লিফহার্ট দেখিয়েছেন, বৈচিত্র্যময় দেশে ক্ষমতা ভাগাভাগি সামাজিক সংঘাত কমায়।',
          theoriesAndResearch: [
            'উইলিয়াম রাইকার (১৯৬২) — মিনিমাম উইনিং কোয়ালিশন তত্ত্ব।',
            'আরেন্ড লিফহার্ট (১৯৯৯) — ঐকমত্যভিত্তিক গণতন্ত্র।',
            'ই. শ্রীধরন (২০১৪) — ভারতে জোট রাজনীতি ও আঞ্চলিক দলের ভূমিকা।',
          ],
          indiaAndGlobalExamples: [
            {
              region: 'ভারত',
              title: '১৯৮৯–২০১৪ জোট যুগ এবং ২০২৪-এর সংসদীয় সমীকরণ',
              detail:
                'ইউপিএ ও এনডিএ-র সাধারণ ন্যূনতম কর্মসূচি থেকে শুরু করে মহারাষ্ট্র ও বিহারের জোট—আঞ্চলিক দলগুলি জাতীয় নীতিতে বড় প্রভাব ফেলেছে।',
            },
            {
              region: 'জার্মানি',
              title: 'ট্র্যাফিক লাইট জোট',
              detail:
                'আদর্শগত ফারাক সত্ত্বেও ১৭৭ পাতার লিখিত চুক্তির ভিত্তিতে তিনটি ভিন্ন মতের দল যৌথ সরকার চালিয়েছে।',
            },
          ],
          keyTakeaways: [
            'জোট শুধুই সুবিধাবাদ নয়, বহুদলীয় সংসদীয় গণতন্ত্রের স্বাভাবিক কাঠামো।',
            'ভোট-পূর্ব জোট ভোটের অঙ্ক মেলায়; ভোট-পরবর্তী জোট ঝুলন্ত সংসদের সমাধান করে।',
            'ক্ষমতা ভাগাভাগি সিদ্ধান্তের গতি কমালেও আঞ্চলিক প্রতিনিধিত্ব নিশ্চিত করে।',
          ],
          pullQuote:
            'টেলিভিশনের পর্দায় যা আদর্শগত উল্টোপাল্টা বলে মনে হয়, সংসদের ভেতরে তা প্রায়ই টিকে থাকার বাস্তব ব্যাকরণ।',
          marginNote:
            '১৯৮৯ থেকে ২০১৪ সালের মধ্যে দিল্লির প্রতিটি কেন্দ্রীয় সরকারই জোট বা বাইরের সমর্থনে গঠিত হয়েছিল।',
        },
      },
    },
  },
  {
    id: 'art-english-status',
    slug: 'why-is-english-associated-with-social-status-in-india',
    department: 'society',
    cultureTopic: true,
    originalLanguage: 'en',
    author: 'Devika Sen',
    authorRole: 'Culture & Society Editor',
    publishedDate: '2026-12-03',
    readingTimeMinutes: 7,
    featuredImage: '/assets/editorial/indian-coffee-house-kolkata.webp',
    featuredImageAlt: 'Iconic yellow signboard of Indian Coffee House on College Street in Kolkata alongside Bengali script and Sarada Book Stall',
    featuredImageCaption: 'Fig. 2 — Indian Coffee House & bookstalls on College Street, Kolkata, reflecting two centuries of literary bilingualism and class mobility.',
    featuredImageCredit: 'KOLKATA · MANUEL MENAL / CC BY-SA',
    tags: ['language', 'india', 'sociology', 'colonial-history', 'class'],
    memeId: 'joseph-ducreux',
    title: 'Why is English associated with social status in India?',
    subtitle: 'How a colonial administrative tool evolved into India’s most visible marker of cultural capital.',
    shortDescription:
      'Tracing how history, labour markets, and Bourdieu’s cultural capital turned fluency in English into a class signal.',
    sections: {
      topicIntro:
        'In most countries, speaking an accent-free second language is admired as a practical skill. In India, English often carries an extra weight: it quietly sorts job interviews, wedding biodatas, cafe interactions, and even whose ideas get taken seriously in a boardroom. Why did one language acquire such outsized social prestige?',
      everydaySituation:
        'Walk into a sleek metro-city restaurant and notice how effortlessly a waiter switches from Hindi, Tamil, or Bengali to English the moment a customer orders in crisp convent-school diction. Nobody announces a rule, yet everyone in the room recognises the subtle social signal.',
      whatsActuallyHappening:
        'Sociologist Pierre Bourdieu coined the term "cultural capital" to describe non-financial assets—accent, posture, credentials, linguistic polish—that convert directly into economic opportunity. In post-1991 India, English became the gateway language to software exports, global finance, higher judiciary proceedings, and elite university curricula. As returns on English fluency spiked, families began treating English-medium schooling not as a linguistic preference, but as an economic insurance policy.',
      deeperExplanation:
        'The story starts with Thomas Babington Macaulay’s 1835 Minute on Indian Education, which positioned English as the medium of colonial administration and law. After Independence, India chose a pragmatic three-language formula while retaining English as an associate official language—largely because southern and northeastern states resisted replacing it with Hindi. Over decades, English shifted from a "foreign" language to an aspirational pan-Indian bridge language, while also reproducing steep inequalities between metropolitan private schools and underfunded regional-medium classrooms.',
      theoriesAndResearch: [
        'Pierre Bourdieu (1986), The Forms of Capital — linguistic habitus as convertible social capital.',
        'Meenakshi Azam, Aimee Chin & Nishith Prakash (2013), "The Returns to English-Language Skills in India", Economic Development and Cultural Change.',
        'Peggy Mohan (2021), Wanderers, Kings, Merchants — the historical stratification of languages in India.',
      ],
      indiaAndGlobalExamples: [
        {
          region: 'India',
          title: 'The Wage Premium of Fluency',
          detail:
            'Econometric studies using India Human Development Survey data found that fluent English speakers earn roughly 34% higher hourly wages on average than peers with similar education who do not speak English.',
        },
        {
          region: 'Global',
          title: 'French in 19th-Century Russia & English in Post-Colonial Africa',
          detail:
            'Status languages are not unique to India: Russian aristocrats spoke French in Tolstoy’s War and Peace to signal cosmopolitan distance from the peasantry.',
        },
      ],
      keyTakeaways: [
        'English functions as both a global economic ladder and a domestic class filter.',
        'Its prestige was shaped equally by colonial administration and India’s post-1991 services boom.',
        'Mistaking English fluency for intelligence confuses linguistic exposure with cognitive ability.',
      ],
      pullQuote:
        'English in India is rarely judged merely as a language; it is frequently misread as a proxy for competence.',
      marginNote:
        'According to the 2011 Census of India, roughly 10.6% of Indians reported knowing English as a first, second, or third language—yet it dominates Supreme Court and corporate discourse.',
    },
    furtherReading: [
      {
        title: 'Wanderers, Kings, Merchants: The Story of India through Its Languages',
        author: 'Peggy Mohan',
        note: 'Lucid linguistic history of Sanskrit, Persian, Urdu, and English in India.',
      },
    ],
    references: [
      { citation: 'Azam, M., Chin, A., & Prakash, N. (2013). The Returns to English-Language Skills in India. EDCC, 61(2).' },
      { citation: 'Bourdieu, P. (1991). Language and Symbolic Power. Harvard University Press.' },
    ],
    translations: {
      hi: {
        language: 'hi',
        reviewedBy: 'Ananya Verma (Hindi Editorial Desk)',
        reviewedDate: '2026-12-04',
        title: 'भारत में अंग्रेज़ी को सामाजिक प्रतिष्ठा से क्यों जोड़ा जाता है?',
        subtitle: 'औपनिवेशिक प्रशासनिक भाषा से भारतीय सांस्कृतिक पूँजी के प्रतीक बनने की कहानी।',
        shortDescription: 'इतिहास, रोज़गार बाज़ार और सांस्कृतिक पूँजी ने अंग्रेज़ी को वर्ग-संकेत में कैसे बदला।',
        sections: {
          topicIntro:
            'दुनिया के अधिकांश देशों में दूसरी भाषा बोलना एक व्यावहारिक कौशल माना जाता है। भारत में अंग्रेज़ी के साथ एक अतिरिक्त सामाजिक भार जुड़ा है—वह नौकरी के साक्षात्कार से लेकर बैठक कक्षों तक अनकहे ढंग से हैसियत का संकेत बन जाती है।',
          everydaySituation:
            'किसी बड़े शहर के कैफ़े या कार्यालय में ध्यान दीजिए कि धाराप्रवाह अंग्रेज़ी बोलते ही व्यवहार का लहजा कैसे बदल जाता है। कोई लिखित नियम नहीं है, फिर भी हर कोई इस सामाजिक संकेत को पहचानता है।',
          whatsActuallyHappening:
            'समाजशास्त्री पियरे बोर्दू ने "सांस्कृतिक पूँजी" (Cultural Capital) की अवधारणा दी थी—भाषा, उच्चारण और शैक्षणिक प्रमाण जो सीधे आर्थिक अवसरों में बदलते हैं। 1991 के आर्थिक उदारीकरण के बाद आईटी, वित्त और उच्च न्यायपालिका में अंग्रेज़ी के महत्व ने इसे आर्थिक सुरक्षा की कुंजी बना दिया।',
          deeperExplanation:
            '1835 के मैकाले मिनट से शुरू होकर स्वतंत्रता के बाद के त्रिभाषा सूत्र तक, अंग्रेज़ी भारत में केवल औपनिवेशिक विरासत नहीं रही, बल्कि एक अंतर-राज्यीय संपर्क भाषा भी बन गई। हालांकि, इसने महानगरों के निजी स्कूलों और क्षेत्रीय माध्यम की शिक्षा के बीच की खाई को भी गहरा किया।',
          theoriesAndResearch: [
            'पियरे बोर्दू (1986) — सांस्कृतिक पूँजी का सिद्धांत।',
            'आज़म, चिन व प्रकाश (2013) — भारत में अंग्रेज़ी कौशल का आर्थिक प्रतिफल।',
          ],
          indiaAndGlobalExamples: [
            {
              region: 'भारत',
              title: 'वेतन में अंतर',
              detail:
                'अर्थमितीय अध्ययनों में पाया गया कि समान शिक्षा होने पर भी धाराप्रवाह अंग्रेज़ी बोलने वाले औसतन लगभग 34% अधिक वेतन अर्जित करते हैं।',
            },
          ],
          keyTakeaways: [
            'भारत में अंग्रेज़ी एक आर्थिक सीढ़ी भी है और सामाजिक फ़िल्टर भी।',
            'अंग्रेज़ी प्रवाह को बुद्धिमत्ता मान लेना भाषाई अवसर और योग्यता को मिला देना है।',
          ],
          pullQuote:
            'भारत में अंग्रेज़ी को केवल एक भाषा की तरह नहीं, बल्कि अक्सर योग्यता के प्रमाणपत्र की तरह पढ़ लिया जाता है।',
          marginNote:
            '2011 की जनगणना के अनुसार लगभग 10.6% भारतीय अंग्रेज़ी जानते हैं, फिर भी उच्च न्यायालयों और कॉर्पोरेट क्षेत्र में इसका वर्चस्व है।',
        },
      },
      gu: {
        language: 'gu',
        reviewedBy: 'Parthiv Desai (Gujarati Editorial Desk)',
        reviewedDate: '2026-12-05',
        title: 'ભારતમાં અંગ્રેજી ભાષાને સામાજિક પ્રતિષ્ઠા સાથે કેમ જોડવામાં આવે છે?',
        subtitle: 'વહીવટી ભાષાથી સાંસ્કૃતિક મૂડીના પ્રતીક સુધીની સફર.',
        shortDescription: 'ઇતિહાસ, રોજગાર બજાર અને સાંસ્કૃતિક મૂડીએ ભારતમાં અંગ્રેજીને સામાજિક દરજ્જાનું પ્રતીક કેવી રીતે બનાવ્યું.',
        sections: {
          topicIntro:
            'મોટાભાગના દેશોમાં બીજી ભાષા આવડવી એ માત્ર એક કૌશલ્ય છે. ભારતમાં અંગ્રેજી માત્ર ભાષા નથી—તે ઘણીવાર શિક્ષણ, વર્ગ અને વિશ્વસનીયતાના અણકહેલા સંકેત તરીકે કામ કરે છે.',
          everydaySituation:
            'શહેરની કોઈ પણ કોર્પોરેટ મીટિંગ કે કાફેમાં જુઓ: અસ્ખલિત અંગ્રેજી બોલનાર વ્યક્તિને અનાયાસે વધુ ગંભીરતાથી સાંભળવામાં આવે છે.',
          whatsActuallyHappening:
            'સમાજશાસ્ત્રી પિયરે બોર્દ્યુએ "સાંસ્કૃતિક મૂડી" (Cultural Capital) નો ખ્યાલ આપ્યો હતો. ૧૯૯૧ પછી ભારતના આઇટી અને સેવા ક્ષેત્રના વિકાસે અંગ્રેજીને વૈશ્વિક તકોનું પ્રવેશદ્વાર બનાવી દીધું.',
          deeperExplanation:
            '૧૮૩૫ના મેકોલેના નિર્ણયથી શરૂ કરીને સ્વતંત્રતા પછીની ભાષા-નીતિ સુધી, અંગ્રેજી એક સંપર્ક ભાષા તરીકે ટકી રહી—પરંતુ સાથે જ ખાનગી અંગ્રેજી માધ્યમ અને પ્રાદેશિક માધ્યમ વચ્ચે અંતર પણ વધ્યું.',
          theoriesAndResearch: [
            'પિયરે બોર્દ્યુ (૧૯૮૬) — સાંસ્કૃતિક મૂડીનો સિદ્ધાંત.',
            'આઝમ, ચિન અને પ્રકાશ (૨૦૧૩) — ભારતમાં અંગ્રેજી કૌશલ્યનું આર્થિક વળતર.',
          ],
          indiaAndGlobalExamples: [
            {
              region: 'ભારત',
              title: 'આવક પર અસર',
              detail:
                'અભ્યાસો દર્શાવે છે કે સમાન ડિગ્રી હોવા છતાં અસ્ખલિત અંગ્રેજી બોલનાર કર્મચારીઓની સરેરાશ આવક લગભગ ૩૪% વધુ હોય છે.',
            },
          ],
          keyTakeaways: [
            'ભારતમાં અંગ્રેજી આર્થિક પ્રગતિની સીડી અને સામાજિક ફિલ્ટર બંને છે.',
            'ભાષાની આવડતને બુદ્ધિમત્તાનું માપદંડ માનવું એ મોટી ભૂલ છે.',
          ],
          pullQuote:
            'ભારતમાં અંગ્રેજીને ઘણીવાર ભાષા તરીકે નહીં, પણ આવડતના પ્રમાણપત્ર તરીકે જોવામાં આવે છે.',
          marginNote:
            '૨૦૧૧ની વસ્તી ગણતરી મુજબ લગભગ ૧૦.૬% ભારતીયો અંગ્રેજી જાણે છે, છતાં ઉચ્ચ અદાલતો અને કોર્પોરેટ જગતમાં તે મુખ્ય ભાષા છે.',
        },
      },
    },
  },
  {
    id: 'art-embarrassing-moments',
    slug: 'why-do-we-remember-embarrassing-moments-for-years',
    department: 'mind',
    originalLanguage: 'en',
    author: 'Dr. Kavita Subramanian',
    authorRole: 'Cognitive Science Columnist',
    publishedDate: '2026-12-01',
    readingTimeMinutes: 6,
    featuredImage: '/assets/editorial/marine-drive-dusk-mumbai.webp',
    featuredImageAlt: 'Twilight over Marine Drive promenade in Mumbai as city lights flicker on along the Arabian Sea',
    featuredImageCaption: 'Fig. 3 — Evening stillness along Mumbai’s Marine Drive, when the quiet mind replays decade-old social slips.',
    featuredImageCredit: 'MUMBAI · A. SAVIN / ARCHIVE',
    editorialPlatePattern: 'memory',
    tags: ['psychology', 'memory', 'neuroscience', 'spotlight-effect'],
    memeId: 'control-uday',
    title: 'Why do we remember embarrassing moments for years?',
    subtitle: 'Why your brain replays calling your teacher "Mummy" in Class 6 at 2:14 AM—and refuses to let it go.',
    shortDescription:
      'How the amygdala, negativity bias, and the Spotlight Effect turn fleeting social slips into permanent midnight reruns.',
    sections: {
      topicIntro:
        'You can forget where you placed your keys ten minutes ago, yet recall in crisp 4K detail the exact tone of your voice when you waved back at someone who was waving at the person behind you in 2017. That asymmetry is not a design flaw in your memory—it is an ancient social-survival feature working overtime.',
      everydaySituation:
        'Everything is peaceful. You are drifting off to sleep. Suddenly, your brain opens a dusty archive folder titled "Awkward Things You Said at Your Cousin’s Wedding" and plays the highlight reel without asking permission.',
      whatsActuallyHappening:
        'Memory is not a neutral hard drive; it is a priority-tagging system. When you experience social embarrassment, your brain interprets the threat of group rejection using neural circuitry closely linked to physical danger. The amygdala releases stress hormones that signal the hippocampus to consolidate that moment with extra synaptic permanence—essentially annotating it: "Never do this again."',
      deeperExplanation:
        'Two psychological forces keep the replay loop alive. First, Roy Baumeister’s "bad is stronger than good" principle shows that negative events carry far heavier cognitive weight than positive ones of equal magnitude. Second, psychologist Thomas Gilovich’s "Spotlight Effect" demonstrates that humans drastically overestimate how much others notice or remember our blunders. In classic Cornell experiments where participants wore an embarrassing Barry Manilow T-shirt into a crowded room, wearers estimated 50% of peers noticed; in reality, fewer than 25% did.',
      theoriesAndResearch: [
        'Thomas Gilovich, Victoria Medvec & Kenneth Savitsky (2000), "The Spotlight Effect in Social Judgment", Journal of Personality and Social Psychology.',
        'Roy Baumeister et al. (2001), "Bad Is Stronger Than Good", Review of General Psychology.',
        'James McGaugh (2004), "The Amygdala Modulates the Consolidation of Memories of Emotionally Arousing Experiences", Annual Review of Neuroscience.',
      ],
      indiaAndGlobalExamples: [
        {
          region: 'Everyday India',
          title: 'The "You Too!" Auto-Reply Reflex',
          detail:
            'Telling a cinema usher "Enjoy the movie, you too!" triggers instant internal cringing—yet the usher hears it fifty times a shift and forgets it in four seconds.',
        },
        {
          region: 'Lab Research',
          title: 'Memory Reconsolidation',
          detail:
            'Every time you recall an embarrassing memory with calm self-compassion rather than panic, your brain slightly rewrites its emotional intensity during reconsolidation.',
        },
      ],
      keyTakeaways: [
        'Embarrassing memories stick because the amygdala treats social awkwardness as a survival warning.',
        'The Spotlight Effect inflates how much anyone else actually remembers your mistakes.',
        'Reframing cringe memories as evidence of growth weakens their emotional sting over time.',
      ],
      pullQuote:
        'Your brain remembers the cringe so vividly because it thinks it is protecting your place in the tribe—even when the tribe has already gone home.',
      marginNote:
        'In Gilovich’s Spotlight Effect trials, subjects overestimated peer noticeability by roughly 2× across both embarrassing outfits and group discussion slip-ups.',
    },
    furtherReading: [
      {
        title: 'Why We Remember: Unlocking Memory’s Power to Hold on to What Matters',
        author: 'Charan Ranganath',
        note: 'Accessible neuroscientist’s account of selective memory and emotional tagging.',
      },
    ],
    references: [
      { citation: 'Gilovich, T., Medvec, V. H., & Savitsky, K. (2000). The Spotlight Effect in Social Judgment. JPSP, 78(2), 211–222.' },
      { citation: 'Baumeister, R. F., et al. (2001). Bad Is Stronger Than Good. Review of General Psychology, 5(4), 323–370.' },
    ],
  },
  {
    id: 'art-confirmation-bias',
    slug: 'the-psychology-of-confirmation-bias',
    department: 'mind',
    originalLanguage: 'en',
    author: 'Dr. Kavita Subramanian',
    authorRole: 'Cognitive Science Columnist',
    publishedDate: '2026-11-22',
    readingTimeMinutes: 7,
    featuredImage: '/assets/editorial/indian-newspaper-stall.webp',
    featuredImageAlt: 'Indian street newsstand displaying English and regional dailies clipped along a painted shutter',
    featuredImageCaption: 'Fig. 4 — A street newsstand in India: identical headlines get filtered through very different prior beliefs.',
    featuredImageCredit: 'INDIA PRESS · FREDERICK NORONHA',
    tags: ['cognitive-bias', 'psychology', 'media-literacy', 'critical-thinking'],
    memeId: 'distracted-boyfriend',
    title: 'The psychology of confirmation bias',
    subtitle: 'Why intelligent people are often the best at defending ideas they never properly tested.',
    shortDescription:
      'How our brains act less like impartial scientists and more like sharp defence lawyers for existing beliefs.',
    sections: {
      topicIntro:
        'We like to think we gather facts first and form opinions afterward. In practice, cognitive psychology reveals the reverse: we form an intuitive verdict swiftly, then recruit our intellect to search for courtroom evidence that defends it. That habit—confirmation bias—quietly shapes family WhatsApp debates, stock picks, medical anxieties, and electoral arguments.',
      everydaySituation:
        'Suppose you suspect your favourite cricket captain is unlucky in tosses, or that a certain diet cures fatigue. You instantly notice every match where the coin lands wrong and every testimonial praising the diet, while effortlessly forgetting ten counterexamples.',
      whatsActuallyHappening:
        'British psychologist Peter Wason coined the term in 1960 using a deceptively simple number-sequence test (the 2-4-6 task). Participants had to guess the hidden rule behind "2, 4, 6." Almost everyone tested sequences that confirmed their guess ("8, 10, 12") rather than sequences designed to falsify it ("1, 2, 3" or "7, 5, 3"). The real rule was simply "any ascending numbers"—yet people clung to narrower theories because they never tried to prove themselves wrong.',
      deeperExplanation:
        'Confirmation bias operates across three stages: selective exposure (which channels and feeds you follow), selective perception (reading ambiguity in favour of your team), and selective memory (retaining hits and discarding misses). Crucially, studies by Dan Kahan at Yale show that higher numerical literacy does not automatically cure motivated reasoning—in politically charged topics, sharper minds can simply construct more elaborate rationalisations unless they consciously practise "steel-manning" opposing evidence.',
      theoriesAndResearch: [
        'Peter Wason (1960), "On the failure to eliminate hypotheses in a conceptual task", Quarterly Journal of Experimental Psychology.',
        'Charles Lord, Lee Ross & Mark Lepper (1979), "Biased assimilation and attitude polarization", JPSP.',
        'Hugo Mercier & Dan Sperber (2017), The Enigma of Reason — why human reasoning evolved for argumentation.',
      ],
      indiaAndGlobalExamples: [
        {
          region: 'India',
          title: 'Algorithmic Echo Chambers & Viral Health Claims',
          detail:
            'Recommendation engines reward engagement, not falsification—serving users five more clips supporting their prior suspicion after a single search.',
        },
        {
          region: 'Science',
          title: 'Double-Blind Clinical Trials',
          detail:
            'Modern medicine invented double-blind trials precisely because even trained doctors unconsciously see better outcomes in patients they believe received the active drug.',
        },
      ],
      keyTakeaways: [
        'Confirmation bias affects information search, interpretation, and memory alike.',
        'High intelligence does not immunise against bias; deliberate falsification habits do.',
        'Ask "What specific evidence would change my mind?" before arguing a point.',
      ],
      pullQuote:
        'Our intellect is rarely a neutral judge; left unsupervised, it moonlights as a brilliant press secretary for our gut instincts.',
      marginNote:
        'In Lord, Ross & Lepper’s 1979 Stanford study, showing both sides the exact same mixed research report actually made both groups MORE polarised, not less.',
    },
    furtherReading: [
      {
        title: 'Thinking, Fast and Slow',
        author: 'Daniel Kahneman',
        note: 'Foundational tour of cognitive heuristics, framing, and overconfidence.',
      },
    ],
    references: [
      { citation: 'Wason, P. C. (1960). On the failure to eliminate hypotheses in a conceptual task. QJEP, 12(3), 129–140.' },
      { citation: 'Lord, C. G., Ross, L., & Lepper, M. R. (1979). Biased assimilation and attitude polarization. JPSP, 37(11).' },
    ],
    translations: {
      hi: {
        language: 'hi',
        reviewedBy: 'Ananya Verma (Hindi Editorial Desk)',
        reviewedDate: '2026-11-26',
        title: 'कन्फ़र्मेशन बायस (पुष्टि पूर्वाग्रह) का मनोविज्ञान',
        subtitle: 'तेज़ दिमाग़ वाले लोग भी अपने पहले से बने विचारों का बचाव इतनी कुशलता से क्यों करते हैं?',
        shortDescription: 'हमारा मस्तिष्क निष्पक्ष वैज्ञानिक की तरह नहीं, बल्कि अपने ही विचारों के वकील की तरह कैसे काम करता है।',
        sections: {
          topicIntro:
            'हम मानते हैं कि हम पहले तथ्य जुटाते हैं और बाद में राय बनाते हैं। लेकिन संज्ञानात्मक मनोविज्ञान दिखाता है कि अक्सर हम पहले निष्कर्ष चुन लेते हैं और फिर उसके पक्ष में सबूत खोजते हैं।',
          everydaySituation:
            'यदि आपको लगे कि किसी विशेष उपाय से थकान दूर होती है, तो आप उसके पक्ष के हर अनुभव को याद रखते हैं और विपरीत उदाहरणों को आसानी से भूल जाते हैं।',
          whatsActuallyHappening:
            '1960 में ब्रिटिश मनोवैज्ञानिक पीटर वेसन ने 2-4-6 परीक्षण के ज़रिये दिखाया कि लोग अपने अनुमान को गलत साबित करने के बजाय केवल उसे सही ठहराने वाले उदाहरण खोजते हैं।',
          deeperExplanation:
            'पुष्टि पूर्वाग्रह तीन स्तरों पर काम करता है—चयनात्मक सूचना चुनना, चयनात्मक व्याख्या करना और चयनात्मक स्मृति। इससे बचने का सबसे अच्छा तरीका है खुद से पूछना: "कौन-सा प्रमाण मेरी राय बदल सकता है?"',
          theoriesAndResearch: [
            'पीटर वेसन (1960) — 2-4-6 परिकल्पना परीक्षण।',
            'लॉर्ड, रॉस और लेपर (1979) — ध्रुवीकरण और पक्षपाती आत्मसात्करण।',
          ],
          indiaAndGlobalExamples: [
            {
              region: 'भारत',
              title: 'एल्गोरिदम और फ़ॉरवर्ड संस्कृति',
              detail:
                'सोशल मीडिया फ़ीड वही सामग्री बार-बार दिखाते हैं जिससे आप पहले से सहमत हैं, जिससे पूर्वाग्रह और गहरा होता है।',
            },
          ],
          keyTakeaways: [
            'उच्च बुद्धिमत्ता भी पुष्टि पूर्वाग्रह से अपने आप नहीं बचाती।',
            'हर बहस से पहले पूछें: "मैं किस आधार पर अपनी राय बदलूँगा?"',
          ],
          pullQuote:
            'हमारी बुद्धि निष्पक्ष न्यायाधीश कम, और हमारी पूर्व धारणाओं की कुशल वकील अधिक होती है।',
          marginNote:
            '1979 के स्टैनफ़ोर्ड अध्ययन में समान मिश्रित रिपोर्ट पढ़ने के बाद दोनों पक्ष और अधिक ध्रुवीकृत हो गए थे।',
        },
      },
    },
  },
  {
    id: 'art-cold-war',
    slug: 'how-did-the-cold-war-shape-todays-world',
    department: 'politics',
    originalLanguage: 'en',
    author: 'Siddharth Menon',
    authorRole: 'History & Geopolitics Correspondent',
    publishedDate: '2026-11-19',
    readingTimeMinutes: 9,
    featuredImage: '/assets/editorial/berlin-wall-1989.webp',
    featuredImageAlt: 'Pedestrians walking past graffiti-covered slabs during the Fall of the Berlin Wall in November 1989',
    featuredImageCaption: 'Fig. 5 — Berlin, November 1989: the wall came down, yet Cold War borders, institutions, and tech infrastructure remain.',
    featuredImageCredit: 'BERLIN 1989 · R. THIÉMARD / CC BY-SA',
    editorialPlatePattern: 'coldwar',
    tags: ['history', 'geopolitics', 'cold-war', 'non-aligned-movement'],
    memeId: 'always-has-been',
    title: "How did the Cold War shape today's world?",
    subtitle: 'From GPS satellites and the internet to India’s strategic autonomy, the 20th century’s longest standoff never truly vanished.',
    shortDescription:
      'Why the rivalry between Washington and Moscow still governs our borders, space programmes, digital networks, and foreign policy.',
    sections: {
      topicIntro:
        'Textbooks neatly close the Cold War chapter in December 1991, when the Soviet flag came down over the Kremlin. Yet look at the GPS chip in your phone, the architecture of the UN Security Council, India’s defence supply chains, and today’s debates around multi-alignment—nearly all of them were forged inside that 45-year ideological standoff.',
      everydaySituation:
        'Every time you open a food-delivery tracker on your phone, you are using a network of satellites originally funded by the US Department of Defense for missile navigation, running over packet-switched internet protocols born out of DARPA’s quest for communications that could survive a nuclear strike.',
      whatsActuallyHappening:
        'Between 1947 and 1991, the United States and the Soviet Union avoided direct military war against each other because of nuclear deterrence ("Mutually Assured Destruction"), yet competed fiercely across every other arena: proxy conflicts, economic aid, scientific prestige, and diplomatic blocs. Newly decolonised nations—led prominently by India, Egypt, Indonesia, Yugoslavia, and Ghana—refused to become junior satellites and founded the Non-Aligned Movement (NAM) in 1961.',
      deeperExplanation:
        'Historian Odd Arne Westad demonstrated that the Cold War’s deepest, longest-lasting scars were not in Europe, but across Asia, Africa, and Latin America—where superpower interventions reshaped borders, militaries, and political economies. For India, Cold War realities led to a distinctive blend: democratic institutions paired with heavy public-sector steel plants (such as Bhilai built with Soviet collaboration and Rourkela with West German partners), non-alignment in rhetoric, and the 1971 Indo-Soviet Treaty during the Bangladesh Liberation War.',
      theoriesAndResearch: [
        'Odd Arne Westad (2005), The Global Cold War — reframing the superpower conflict through the Global South.',
        'Kenneth Waltz (1979), Theory of International Politics — bipolarity and nuclear deterrence stability.',
        'Srinath Raghavan (2013), 1971: A Global History of the Creation of Bangladesh.',
      ],
      indiaAndGlobalExamples: [
        {
          region: 'India',
          title: 'From Non-Alignment to Multi-Alignment',
          detail:
            'India’s contemporary policy of engaging Washington, Moscow, Europe, and the Global South simultaneously inherits its Cold War instinct for strategic autonomy.',
        },
        {
          region: 'Global Tech',
          title: 'ARPANET, Space Race & Semiconductor Subsidies',
          detail:
            'Both Apollo moon landings and modern silicon supply-chain geopolitics grew out of state-backed Cold War R&D.',
        },
      ],
      keyTakeaways: [
        'Modern digital infrastructure—GPS and the internet—originated in Cold War defence research.',
        'India’s Non-Aligned heritage laid the intellectual foundation for today’s multi-alignment diplomacy.',
        'Many contemporary regional conflicts still trace directly to Cold War alliances and border settlements.',
      ],
      pullQuote:
        'The Cold War ended on paper in 1991, but its blueprints still run our satellites, treaties, and diplomatic instincts.',
      marginNote:
        'The first Non-Aligned Movement summit in Belgrade (1961) brought together 25 nations representing over a third of the world’s population at the time.',
    },
    furtherReading: [
      {
        title: 'The Global Cold War',
        author: 'Odd Arne Westad',
        note: 'Essential global history centering Asia, Africa, and Latin America.',
      },
    ],
    references: [
      { citation: 'Westad, O. A. (2005). The Global Cold War. Cambridge University Press.' },
      { citation: 'Raghavan, S. (2013). 1971: A Global History of the Creation of Bangladesh. Harvard University Press.' },
    ],
  },
  {
    id: 'art-ai-understand',
    slug: 'does-artificial-intelligence-actually-understand-us',
    department: 'curiosity',
    originalLanguage: 'en',
    author: 'Rohan Kulkarni',
    authorRole: 'Science & Systems Editor',
    publishedDate: '2026-12-06',
    readingTimeMinutes: 8,
    featuredImage: '/assets/editorial/cern-server-hall.webp',
    featuredImageAlt: 'Rows of computing and World Wide Web server racks inside a data hall',
    featuredImageCaption: 'Fig. 6 — Rows of high-density computing racks: statistical fluency at scale does not automatically equal conscious understanding.',
    featuredImageCredit: 'COMPUTE ARCHIVE · F. HIRZINGER',
    tags: ['artificial-intelligence', 'philosophy-of-mind', 'technology', 'cognitive-science'],
    memeId: 'this-is-fine',
    title: 'Does artificial intelligence actually understand us?',
    subtitle: 'Between statistical fluency and genuine comprehension lies one of philosophy’s sharpest puzzles.',
    shortDescription:
      'Exploring John Searle’s Chinese Room, emergent world models, and why fluent conversation is not the same as consciousness.',
    sections: {
      topicIntro:
        'Ask a frontier AI model to explain Mirza Ghalib’s couplets, debug a Python script, or comfort you after a bad week, and the answer arrives in warm, articulate prose. It feels uncannily like talking to a mind. Yet computer scientists and philosophers remain fiercely divided on a deceptively basic question: is there anybody "home" inside the weights?',
      everydaySituation:
        'You ask an AI assistant for a local train schedule or a historical quote. It answers with utter poise—only for you to discover two stops do not exist. How can a system ace a graduate law exam in one prompt and invent a fictional railway station in the next?',
      whatsActuallyHappening:
        'Large language models are trained on vast corpora of text, code, and multimodal data to predict patterns and optimize reasoning traces. Because human language encodes huge amounts of relational structure about physics, psychology, and culture, compression at scale produces internal geometric representations that behave remarkably like partial "world models." However, these systems lack biological embodiment, lived stakes, or intrinsic subjective experience.',
      deeperExplanation:
        'In 1980, philosopher John Searle proposed the "Chinese Room" thought experiment: imagine a person who knows zero Chinese sitting in a room with an exhaustive rulebook matching incoming Chinese characters to outgoing answers. Outsiders conclude the room speaks fluent Chinese—yet the person inside understands nothing. Critics (such as Daniel Dennett and modern mechanistic interpretability researchers) counter that "understanding" might not be an all-or-nothing light switch, but a spectrum of functional capabilities where internal circuits genuinely model grammar, logic, and causal relationships without needing human feelings.',
      theoriesAndResearch: [
        'John Searle (1980), "Minds, Brains, and Programs", Behavioral and Brain Sciences — syntax vs. semantics.',
        'Alan Turing (1950), "Computing Machinery and Intelligence", Mind — the Imitation Game.',
        'Emily Bender & Alexander Koller (2020), "Climbing towards NLU: On Meaning, Form, and Understanding in the Age of Data".',
      ],
      indiaAndGlobalExamples: [
        {
          region: 'India',
          title: 'Multilingual AI & Indic Script Complexity',
          detail:
            'Models that excel in English often stumble on idioms in Bhojpuri, Assamese, or Gujarati legal terminology—revealing how tightly AI competence tracks training-data density rather than universal comprehension.',
        },
        {
          region: 'Global AI Research',
          title: 'Mechanistic Interpretability',
          detail:
            'Researchers inspecting transformer layers have discovered internal circuits tracking board states in chess and Othello—suggesting models build structured internal maps, not mere shallow memorisation.',
        },
      ],
      keyTakeaways: [
        'Fluency is a powerful illusion: grammatical polish does not guarantee factual grounding.',
        'Understanding may exist on a functional spectrum—distinct from human consciousness or emotion.',
        'Treating AI as a sharp analytical tool rather than an infallible oracle keeps human judgement in charge.',
      ],
      pullQuote:
        'The real risk is not that machines will suddenly think like humans, but that humans will mistake eloquence for understanding.',
      marginNote:
        'Alan Turing deliberately bypassed the murky word "consciousness" in 1950, asking instead whether a machine could exhibit indistinguishable intelligent behaviour.',
    },
    furtherReading: [
      {
        title: 'The Alignment Problem',
        author: 'Brian Christian',
        note: 'Clear narrative reporting on how machine learning systems learn—and mislearn—human values.',
      },
    ],
    references: [
      { citation: 'Turing, A. M. (1950). Computing Machinery and Intelligence. Mind, 59(236), 433–460.' },
      { citation: 'Searle, J. R. (1980). Minds, Brains, and Programs. Behavioral and Brain Sciences, 3(3), 417–424.' },
    ],
  },
  {
    id: 'art-states-centre',
    slug: 'why-do-indian-states-sometimes-disagree-with-the-centre',
    department: 'politics',
    originalLanguage: 'en',
    author: 'Meera Nair',
    authorRole: 'Political Institutions Editor',
    publishedDate: '2026-11-15',
    readingTimeMinutes: 7,
    featuredImage: '/assets/editorial/vidhana-soudha-bengaluru.webp',
    featuredImageAlt: 'Vidhana Soudha in Bengaluru illuminated at night with its carved motto Government Work is God’s Work',
    featuredImageCaption: 'Fig. 7 — Vidhana Soudha, Bengaluru: strong state legislatures and fiscal debates are built directly into India’s federal architecture.',
    featuredImageCredit: 'BENGALURU · DEEPANJAN GHOSH',
    editorialPlatePattern: 'federalism',
    tags: ['federalism', 'constitution', 'indian-politics', 'governance'],
    memeId: 'yeh-bik-gayi-hai-gormint',
    title: 'Why do Indian states sometimes disagree with the Centre?',
    subtitle: 'Tax devolution, the Seventh Schedule, and why friction is built into India’s constitutional DNA.',
    shortDescription:
      'Decoding India’s Union, State, and Concurrent Lists, Finance Commission formulas, and cooperative federalism.',
    sections: {
      topicIntro:
        'From GST compensation and Finance Commission tax shares to education policy and river water disputes, Chief Ministers and the Union Government regularly clash in public. Rather than signaling a broken republic, these disagreements sit at the very heart of how a continent-sized democracy negotiates unity with diversity.',
      everydaySituation:
        'Think of a joint family where everyone pools money into a common household account, yet each sibling manages a different floor with wildly different expenses. Disagreements over who contributes more and who needs more repairs are not signs of hatred—they are inevitable governance questions.',
      whatsActuallyHappening:
        'Article 1 describes India as a "Union of States," and the Seventh Schedule divides legislative subjects across three lists: the Union List (defence, foreign affairs, railways), the State List (police, public health, agriculture), and the Concurrent List (education, forests, criminal law). Because fiscal revenues are heavily centralised while welfare delivery happens mostly at the state level, states and the Centre must continually negotiate funding and autonomy.',
      deeperExplanation:
        'Constitutional scholar Granville Austin famously described India’s model as "cooperative federalism" with a strong unitary tilt—designed by B. R. Ambedkar and the Constituent Assembly in the shadow of Partition to prevent secession while still respecting regional languages and local administration. Today, institutions like the GST Council (where the Centre holds one-third voting weight and states collectively hold two-thirds) and the Finance Commission (which balances population, forest cover, and demographic performance when splitting tax revenue) act as the pressure valves of this federal bargain.',
      theoriesAndResearch: [
        'Granville Austin (1966), The Indian Constitution: Cornerstone of a Nation.',
        'Sarkaria Commission Report (1988) & Punchhi Commission Report (2010) on Centre-State Relations.',
        'S. R. Bommai v. Union of India (1994) — Supreme Court landmark curbing arbitrary President’s Rule.',
      ],
      indiaAndGlobalExamples: [
        {
          region: 'India',
          title: 'The 15th & 16th Finance Commission Debates',
          detail:
            'Southern states that curbed population growth early often argue tax formulas should reward demographic efficiency, while populous northern states emphasize poverty-reduction equity.',
        },
        {
          region: 'Canada & USA',
          title: 'Asymmetric Federalism Worldwide',
          detail:
            'Quebec’s linguistic autonomy in Canada and state vs. federal court battles in the US show that democratic federations are always ongoing negotiations.',
        },
      ],
      keyTakeaways: [
        'Centre-State friction is a designed constitutional balance, not automatically a crisis.',
        'The Seventh Schedule splits responsibilities, while the Finance Commission and GST Council mediate fiscal sharing.',
        'Landmark rulings like S. R. Bommai strengthened state-level democratic autonomy.',
      ],
      pullQuote:
        'Federalism is not the absence of argument; it is an agreement on the rules by which a vast country argues peacefully.',
      marginNote:
        'The Seventh Schedule originally listed 97 Union subjects, 66 State subjects, and 47 Concurrent subjects—making it one of the most detailed federal charters in the world.',
    },
    furtherReading: [
      {
        title: 'The Indian Constitution: Cornerstone of a Nation',
        author: 'Granville Austin',
        note: 'Classic narrative history of the Constituent Assembly’s federal design.',
      },
    ],
    references: [
      { citation: 'Constitution of India, Article 246 & Seventh Schedule.' },
      { citation: 'S. R. Bommai v. Union of India, (1994) 3 SCC 1.' },
    ],
  },
  {
    id: 'art-govt-jobs',
    slug: 'why-is-government-employment-so-desirable-in-india',
    department: 'society',
    cultureTopic: true,
    originalLanguage: 'en',
    author: 'Devika Sen',
    authorRole: 'Culture & Society Editor',
    publishedDate: '2026-11-12',
    readingTimeMinutes: 7,
    featuredImage: '/assets/editorial/csmt-mumbai-railways.webp',
    featuredImageAlt: 'Chhatrapati Shivaji Maharaj Terminus in Mumbai, historic headquarters of Central Railway, in bright morning sunlight',
    featuredImageCaption: 'Fig. 8 — Chhatrapati Shivaji Maharaj Terminus, Mumbai: Indian Railways and public institutions anchor the prestige of sarkari naukri.',
    featuredImageCredit: 'MUMBAI · JOE RAVI / CC BY-SA',
    editorialPlatePattern: 'sarkari',
    tags: ['economics', 'india', 'employment', 'society', 'history'],
    memeId: 'highway-exit',
    title: 'Why is government employment so desirable in India?',
    subtitle: 'Security, prestige, risk aversion, and the economics behind millions preparing for UPSC, SSC, and state exams.',
    shortDescription:
      'Why a "sarkari naukri" remains a powerful economic and cultural anchor even in a booming private-sector economy.',
    sections: {
      topicIntro:
        'Every year, over a million candidates apply for roughly a thousand UPSC Civil Services posts, and tens of millions sit for railway, banking, and state administrative exams. In an era of unicorns and tech campuses, why does government employment retain such extraordinary cultural gravity across India?',
      everydaySituation:
        'At any Indian family gathering, mention that a cousin works at a fast-growing startup and uncles ask about layoffs; mention a cousin cleared a Grade-A public sector exam and someone immediately brings out a box of kaju katli.',
      whatsActuallyHappening:
        'Economists point to three concrete factors rather than mere nostalgia: job security in an economy with a thin universal social safety net, formal wage compression at entry and mid levels (where lower-tier public-sector salaries often outpay comparable private jobs outside top metro firms), and social legitimacy. In districts far from Bengaluru, Mumbai, or Gurugram, the state remains the single largest formal, law-abiding employer.',
      deeperExplanation:
        'Historically, the prestige of civil service dates back to the colonial Indian Civil Service (ICS)—called the "steel frame"—and expanded after 1947 as the postcolonial state became the primary engine of industrial development and social mobility. For first-generation graduates from rural or historically marginalised communities, constitutional reservation and transparent merit exams made public employment a rare, predictable bridge into the formal middle class. Meanwhile, private-sector volatility and weak unemployment insurance keep risk-adjusted returns on government jobs remarkably attractive.',
      theoriesAndResearch: [
        'Devesh Kapur (2020), "Why Does the Indian State Both Fail and Succeed?", Journal of Economic Perspectives.',
        'Centre for Monitoring Indian Economy (CMIE) & Periodic Labour Force Survey (PLFS) formal-vs-informal wage data.',
      ],
      indiaAndGlobalExamples: [
        {
          region: 'India',
          title: 'Exam Hubs of Prayagraj, Mukherjee Nagar & Patna',
          detail:
            'Entire urban micro-economies of libraries, hostels, and coaching notes orbit around public recruitment calendars.',
        },
        {
          region: 'East Asia',
          title: 'South Korea’s Gongsi & China’s Guokao',
          detail:
            'India is not alone: over 3 million Chinese graduates registered for the 2025 national civil service exam ("Guokao") amid private-sector uncertainty.',
        },
      ],
      keyTakeaways: [
        'Desire for government jobs is a rational response to income volatility and thin social insurance.',
        'At entry and non-metro tiers, public employment often beats private jobs on stability and benefits.',
        'Expanding formal, secure private-sector jobs beyond Tier-1 cities is the only structural alternative.',
      ],
      pullQuote:
        'When a country lacks a broad safety net, a permanent appointment letter is not just a job—it is a family insurance policy.',
      marginNote:
        'According to PLFS data, regular salaried employment makes up roughly one-fifth of India’s total workforce, explaining the fierce premium placed on formal tenure.',
    },
    furtherReading: [
      {
        title: 'Whole Numbers and Half Truths',
        author: 'Rukmini S.',
        note: 'Data-driven look at Indian work, aspirations, and household economics.',
      },
    ],
    references: [
      { citation: 'Kapur, D. (2020). Why Does the Indian State Both Fail and Succeed? Journal of Economic Perspectives, 34(1).' },
      { citation: 'Ministry of Statistics and Programme Implementation (MoSPI), Periodic Labour Force Survey.' },
    ],
  },
  {
    id: 'art-prisoners-dilemma',
    slug: 'understanding-the-prisoners-dilemma',
    department: 'curiosity',
    originalLanguage: 'en',
    author: 'Rohan Kulkarni',
    authorRole: 'Science & Systems Editor',
    publishedDate: '2026-12-08',
    readingTimeMinutes: 6,
    featuredImage: '/assets/editorial/varanasi-street-traffic.webp',
    featuredImageAlt: 'Motion-blurred rickshaws, motorcycles, and pedestrians converging at a busy Varanasi street intersection beneath Hindi signboards',
    featuredImageCaption: 'Fig. 9 — Urban traffic in Varanasi: when every commuter rationally rushes ahead first, collective gridlock follows.',
    featuredImageCredit: 'VARANASI · JORGE ROYAN / CC BY-SA',
    editorialPlatePattern: 'dilemma',
    tags: ['game-theory', 'economics', 'cooperation', 'decision-making'],
    memeId: 'spiderman-pointing',
    title: "Understanding the Prisoner's Dilemma",
    subtitle: 'Why two completely rational people can end up choosing the worst outcome for both of them.',
    shortDescription:
      'From awkward restaurant bills to traffic jams and climate treaties—the game-theory puzzle that explains why cooperation breaks down.',
    sections: {
      topicIntro:
        'If everyone stayed in their lane during a Mumbai or Bengaluru traffic bottleneck, all commuters would reach home faster. Instead, drivers inch into the opposite lane, locking the entire junction into gridlock. Welcome to the Prisoner’s Dilemma—perhaps the most influential idea in modern economics and political science.',
      everydaySituation:
        'Two friends finish dinner and the waiter places the bill on the table. If both offer to split fairly, everyone leaves happy. If one pretends to take an urgent phone call while the other pays, the dodger eats free. If both pretend to take urgent phone calls, they sit in awkward silence pointing fingers until the waiter loses patience.',
      whatsActuallyHappening:
        'Framed in 1950 by RAND mathematicians Merrill Flood and Melvin Dresher—and named by Albert Tucker—the classic scenario places two arrested accomplices in separate rooms. If both stay silent (cooperate), each gets 1 year. If one confesses (defects) while the other stays silent, the defector walks free (0 years) and the silent partner gets 5 years. If both confess, both get 3 years. Looking strictly at individual self-interest, confessing beats staying silent no matter what the other person does—so both rationally confess and get 3 years instead of 1.',
      deeperExplanation:
        'This outcome is a Nash Equilibrium: neither player can improve their position by changing strategy alone. So how do humans ever cooperate at all? Political scientist Robert Axelrod ran famous computer tournaments in the 1980s for the *Iterated* Prisoner’s Dilemma (when players meet again and again). The surprise winner was the simplest strategy of all: "Tit for Tat"—cooperate on move one, then mirror whatever your partner did last round. Repeated interaction, reputation, trust, and clear institutions transform a one-shot trap into durable cooperation.',
      theoriesAndResearch: [
        'Albert W. Tucker (1950) — formalisation of the Prisoner’s Dilemma payoff matrix.',
        'John Nash (1950), "Equilibrium Points in N-Person Games", PNAS.',
        'Robert Axelrod (1984), The Evolution of Cooperation — Tit for Tat tournaments.',
      ],
      indiaAndGlobalExamples: [
        {
          region: 'India',
          title: 'Groundwater Extraction & Stubble Burning',
          detail:
            'Individual farmers face immediate private costs for conserving aquifers or changing harvest practices while benefits are shared collectively—a textbook multi-player Prisoner’s Dilemma solved only by aligned incentives.',
        },
        {
          region: 'Global',
          title: 'Climate Treaties & Nuclear Arms Control',
          detail:
            'Every country benefits if the world cuts carbon emissions, yet each faces temptation to free-ride on others’ sacrifices unless verification mechanisms build repeated trust.',
        },
      ],
      keyTakeaways: [
        'Individual rationality can produce collective irrationality when incentives penalise lone cooperators.',
        'One-shot games encourage defection; repeated games reward reputation and Tit-for-Tat reciprocity.',
        'Smart rules, social trust, and transparent enforcement change the payoff matrix so cooperation wins.',
      ],
      pullQuote:
        'The Prisoner’s Dilemma is not proof that humans are selfish; it is proof that poorly designed incentives punish good faith.',
      marginNote:
        'Anatol Rapoport’s 4-line "Tit for Tat" program defeated 62 far more complex algorithms in Robert Axelrod’s 1980 computer tournament.',
    },
    furtherReading: [
      {
        title: 'The Evolution of Cooperation',
        author: 'Robert Axelrod',
        note: 'Classic, readable book on how cooperation emerges among self-interested actors.',
      },
    ],
    references: [
      { citation: 'Axelrod, R. (1984). The Evolution of Cooperation. Basic Books.' },
      { citation: 'Nash, J. F. (1950). Equilibrium Points in N-Person Games. PNAS, 36(1), 48–49.' },
    ],
    translations: {
      gu: {
        language: 'gu',
        reviewedBy: 'Parthiv Desai (Gujarati Editorial Desk)',
        reviewedDate: '2026-12-09',
        title: 'પ્રિઝનર્સ ડિલેમા (કેદીની મૂંઝવણ) ને સમજીએ',
        subtitle: 'જ્યારે બે સમજદાર લોકો પોતાના ફાયદા માટે નિર્ણય લે છે, છતાં બંનેને નુકસાન કેમ થાય છે?',
        shortDescription: 'રેસ્ટોરન્ટના બિલથી લઈને ટ્રાફિક જામ અને આબોહવા કરારો સુધી—ગેમ થિયરીનો સૌથી રસપ્રદ કોયડો.',
        sections: {
          topicIntro:
            'જો ટ્રાફિક જામમાં દરેક વાહનચાલક પોતાની લેનમાં રહે તો બધા જલ્દી ઘરે પહોંચી શકે. પરંતુ દરેક જણ આગળ નીકળવા જતાં આખો રસ્તો જામ થઈ જાય છે. આ જ છે પ્રિઝનર્સ ડિલેમા.',
          everydaySituation:
            'બે મિત્રો જમવા બેઠા છે અને બિલ આવે છે. બંને મળીને ચૂકવે તો બધું સરસ, પણ બંને ફોન પર વ્યસ્ત હોવાનો ડોળ કરે તો બંને શરમજનક સ્થિતિમાં મુકાય છે.',
          whatsActuallyHappening:
            '૧૯૫૦માં ગણિતશાસ્ત્રીઓએ આ કોયડો રજૂ કર્યો હતો: અલગ રૂમમાં રહેલા બે કેદીઓ સહકાર આપે તો ઓછી સજા મળે, પરંતુ અવિશ્વાસને કારણે બંને એકબીજા વિરુદ્ધ જુબાની આપે છે અને બંનેને વધુ સજા થાય છે.',
          deeperExplanation:
            'રોબર્ટ એક્સલરોડે દર્શાવ્યું કે જ્યારે લોકો વારંવાર મળે છે ત્યારે "ટિટ ફોર ટેટ" (પહેલા સહકાર, પછી સામેવાળા જેવું વર્તન) વ્યૂહરચના વિશ્વાસ અને સહકાર જીતાડે છે.',
          theoriesAndResearch: [
            'જ્હોન નેશ (૧૯૫૦) — નેશ ઇક્વિલિબ્રિયમ.',
            'રોબર્ટ એક્સલરોડ (૧૯૮૪) — સહકારનો વિકાસ.',
          ],
          indiaAndGlobalExamples: [
            {
              region: 'ભારત',
              title: 'ભૂગર્ભજળ અને ટ્રાફિક શિસ્ત',
              detail:
                'વ્યક્તિગત સ્વાર્થ સામે સામૂહિક હિત ત્યારે જ જીતે છે જ્યારે યોગ્ય નિયમો અને પ્રોત્સાહનો હોય.',
            },
          ],
          keyTakeaways: [
            'વ્યક્તિગત તર્કસંગતતા ક્યારેક સામૂહિક નુકસાન તરફ દોરી જાય છે.',
            'વારંવારના સંબંધો અને વિશ્વાસ સહકારને શક્ય બનાવે છે.',
          ],
          pullQuote:
            'પ્રિઝનર્સ ડિલેમા એ સાબિત નથી કરતું કે માણસ સ્વાર્થી છે; તે સાબિત કરે છે કે ખોટી વ્યવસ્થા સહકારને સજા આપે છે.',
          marginNote:
            'રોબર્ટ એક્સલરોડની ૧૯૮૦ની સ્પર્ધામાં માત્ર ૪ લીટીના "ટિટ ફોર ટેટ" પ્રોગ્રામે ૬૨ જટિલ અલ્ગોરિધમને હરાવ્યા હતા.',
        },
      },
      bn: {
        language: 'bn',
        reviewedBy: 'Sohini Chatterjee (Bengali Editorial Desk)',
        reviewedDate: '2026-12-09',
        title: 'প্রিজনার্স ডিলেমা (বন্দির দ্বন্দ্ব) সহজ ভাষায়',
        subtitle: 'কেন দুজন যুক্তিবাদী মানুষ নিজেদের স্বার্থ দেখতে গিয়ে দুজনেরই ক্ষতি করে ফেলেন?',
        shortDescription: 'রেস্তোরাঁর বিল থেকে যানজট ও জলবায়ু চুক্তি—গেম থিওরির সবচেয়ে প্রভাবশালী ধাঁধা।',
        sections: {
          topicIntro:
            'যানজটে সবাই নিজের লেনে থাকলে প্রত্যেকে দ্রুত বাড়ি পৌঁছতেন। কিন্তু প্রত্যেকে আগে বেরোতে গিয়ে পুরো মোড়টাই আটকে যায়। এটাই গেম থিওরির বিখ্যাত প্রিজনার্স ডিলেমা।',
          everydaySituation:
            'দুই বন্ধু খেতে বসেছেন, টেবিলে বিল এল। দুজনে ভাগ করে দিলে শান্তি; কিন্তু দুজনেই জরুরি ফোনের ভান করলে শুরু হয় অস্বস্তিকর নীরবতা।',
          whatsActuallyHappening:
            '১৯৫০ সালে গণিতবিদরা দেখান, আলাদা ঘরে থাকা দুই বন্দি পারস্পরিক অবিশ্বাসের কারণে একে অপরের বিরুদ্ধে সাক্ষ্য দেয়—যদিও দুজনেই চুপ থাকলে কম শাস্তি হতো।',
          deeperExplanation:
            'রবার্ট অ্যাক্সেলরডের গবেষণায় দেখা যায়, মানুষ যখন বারবার একে অপরের মুখোমুখি হয়, তখন "টিট ফর ট্যাট" কৌশল পারস্পরিক আস্থা ও সহযোগিতা ফিরিয়ে আনে।',
          theoriesAndResearch: [
            'জন ন্যাশ (১৯৫০) — ন্যাশ ইকুইলিব্রিয়াম।',
            'রবার্ট অ্যাক্সেলরড (১৯৮৪) — দ্য ইভোলিউশন অফ কোঅপারেশন।',
          ],
          indiaAndGlobalExamples: [
            {
              region: 'ভারত',
              title: 'ভূগর্ভস্থ জল ব্যবহার ও যানজট',
              detail:
                'সঠিক নিয়ম ও প্রণোদনা ছাড়া ব্যক্তিগত লাভের হিসাব সামগ্রিক ক্ষতির কারণ হয়ে দাঁড়ায়।',
            },
          ],
          keyTakeaways: [
            'ব্যক্তিগত যুক্তি অনেক সময় যৌথ অযৌক্তিক ফল তৈরি করে।',
            'দীর্ঘমেয়াদি সম্পর্ক, সুনাম ও স্বচ্ছ নিয়ম সহযোগিতাকে জিতিয়ে দেয়।',
          ],
          pullQuote:
            'প্রিজনার্স ডিলেমা প্রমাণ করে না যে মানুষ স্বার্থপর; বরং দেখায় যে ত্রুটিপূর্ণ ব্যবস্থা সৎ সহযোগিতাকে শাস্তি দেয়।',
          marginNote:
            '১৯৮০ সালের টুর্নামেন্টে মাত্র চার লাইনের "টিট ফর ট্যাট" প্রোগ্রাম ৬২টি জটিল অ্যালগরিদমকে হারিয়েছিল।',
        },
      },
    },
  },
  // DEEP DIVES
  {
    id: 'deep-indian-constitution',
    slug: 'understanding-the-indian-constitution',
    department: 'politics',
    isDeepDive: true,
    originalLanguage: 'en',
    author: 'Meera Nair & Prof. Arvind Deshmukh',
    authorRole: 'Constitutional Monograph Desk',
    publishedDate: '2026-11-29',
    readingTimeMinutes: 14,
    featuredImage: '/assets/editorial/constituent-assembly-1950.webp',
    featuredImageAlt: 'Archival 1950 black-and-white photograph of the Constituent Assembly of India in session with Dr. B. R. Ambedkar seated at the drafting desk',
    featuredImageCaption: 'Fig. 10 — Archival press photograph of the Constituent Assembly of India (1950), where 299 drafters debated the republic’s founding text.',
    featuredImageCredit: 'ARCHIVE 1950 · PUBLIC DOMAIN',
    tags: ['constitution', 'basic-structure', 'rights', 'indian-politics', 'deep-dive'],
    memeId: 'expanding-brain',
    title: 'Understanding the Indian Constitution',
    subtitle: 'How 299 drafters turned a radical social-revolution blueprint into a living document—and why its Basic Structure still protects citizens.',
    shortDescription:
      'A long-form guide to Fundamental Rights, Directive Principles, the Basic Structure doctrine, and constitutional morality.',
    sections: {
      topicIntro:
        'Adopted on 26 November 1949 and brought into force on 26 January 1950, the Constitution of India was an audacious wager. Skeptics abroad predicted that universal adult franchise in a newly partitioned, deeply impoverished, multilingual country would collapse within a decade. More than seven decades later, it remains the foundational grammar of Indian public life.',
      everydaySituation:
        'When a student files a Right to Information query, a journalist challenges an arbitrary ban in a High Court, or a citizen votes without needing property or literacy qualifications, they are invoking clauses hammered out word by word in Parliament’s Central Hall between 1946 and 1949.',
      whatsActuallyHappening:
        'Rather than copying one foreign template, the Drafting Committee chaired by Dr. B. R. Ambedkar synthesized global constitutional wisdom with Indian realities: parliamentary democracy from Britain, Fundamental Rights and judicial review from the United States, Directive Principles of State Policy from Ireland, and federal distribution from Canada and the 1935 Act—all anchored to a homegrown commitment to social justice and abolition of untouchability (Article 17).',
      deeperExplanation:
        'Two pillars make the Constitution uniquely resilient. First is the productive tension between Part III (enforceable Fundamental Rights like equality under Article 14, speech under Article 19, and life and liberty under Article 21) and Part IV (Directive Principles guiding long-term economic welfare). Second is the landmark Kesavananda Bharati v. State of Kerala (1973) ruling, in which a 13-judge Supreme Court bench held by a 7–6 majority that Parliament may amend the Constitution under Article 368, but may never destroy its "Basic Structure"—including democracy, judicial independence, federalism, and secularism.',
      theoriesAndResearch: [
        'Dr. B. R. Ambedkar’s Grammar of Anarchy speech (25 November 1949) — warning that political democracy must be backed by social democracy.',
        'Kesavananda Bharati v. State of Kerala (1973) — origin of the Basic Structure doctrine.',
        'Justice K. S. Puttaswamy v. Union of India (2017) — unanimous nine-judge bench affirming Privacy as a Fundamental Right under Article 21.',
      ],
      indiaAndGlobalExamples: [
        {
          region: 'India',
          title: 'Transformative Constitutionalism',
          detail:
            'Unlike constitutions designed solely to preserve an existing elite order, India’s charter explicitly sought to transform caste, gender, and feudal hierarchies through law.',
        },
        {
          region: 'Comparative Law',
          title: 'Global Influence on South Africa & Kenya',
          detail:
            'India’s Basic Structure jurisprudence and Public Interest Litigation inspired constitutional courts across South Asia and post-apartheid South Africa.',
        },
      ],
      keyTakeaways: [
        'Universal adult franchise from Day 1 was India’s boldest democratic leap.',
        'Fundamental Rights protect individual liberty immediately; Directive Principles set socio-economic horizons.',
        'The Basic Structure doctrine prevents temporary parliamentary majorities from dismantling constitutional democracy.',
      ],
      pullQuote:
        'However good a Constitution may be, if those who are implementing it are not good, it will prove to be bad. — Dr. B. R. Ambedkar, 1949.',
      marginNote:
        'Calligrapher Prem Behari Narain Raizada hand-wrote the original English Constitution in flowing italic script over six months, refusing any fee—asking only to sign his name on every page.',
    },
    furtherReading: [
      {
        title: 'Sixteen Stormy Days: The Story of the First Amendment to the Constitution of India',
        author: 'Tripurdaman Singh',
        note: 'Engaging chronicle of early debates over free speech and property rights.',
      },
      {
        title: 'The Transformative Constitution',
        author: 'Gautam Bhatia',
        note: 'Deep exploration of Indian constitutional text as a social-emancipation document.',
      },
    ],
    references: [
      { citation: 'Constituent Assembly Debates, Vol. XI (25 November 1949).' },
      { citation: 'Kesavananda Bharati v. State of Kerala, (1973) 4 SCC 225.' },
      { citation: 'Justice K. S. Puttaswamy (Retd.) v. Union of India, (2017) 10 SCC 1.' },
    ],
    translations: {
      hi: {
        language: 'hi',
        reviewedBy: 'Ananya Verma (Hindi Editorial Desk)',
        reviewedDate: '2026-12-02',
        title: 'भारतीय संविधान को गहराई से समझना',
        subtitle: '299 संविधान निर्माताओं ने कैसे एक जीवंत लोकतांत्रिक दस्तावेज़ रचा—और "मूल संरचना" आज भी नागरिकों की रक्षा कैसे करती है।',
        shortDescription: 'मौलिक अधिकार, नीति निदेशक तत्व, मूल संरचना सिद्धांत और संवैधानिक नैतिकता का गहन अध्ययन।',
        sections: {
          topicIntro:
            '26 नवंबर 1949 को अंगीकृत और 26 जनवरी 1950 को लागू हुआ भारतीय संविधान एक साहसिक लोकतांत्रिक प्रयोग था। अनेक विदेशी समीक्षकों ने आशंका जताई थी कि विभाजन के बाद सार्वभौमिक वयस्क मताधिकार टिक नहीं पाएगा, लेकिन सात दशकों बाद भी यही संविधान भारतीय गणराज्य की रीढ़ है।',
          everydaySituation:
            'जब कोई नागरिक सूचना का अधिकार (RTI) लगाता है, उच्च न्यायालय में अपने अधिकार की रक्षा करता है, या बिना किसी संपत्ति या शैक्षणिक शर्त के मतदान करता है—तो वह संविधान सभा की 1946–1949 की बहसों का जीवंत परिणाम है।',
          whatsActuallyHappening:
            'डॉ. भीमराव अंबेडकर की अध्यक्षता वाली प्रारूप समिति ने वैश्विक लोकतांत्रिक अनुभवों को भारतीय सामाजिक यथार्थ से जोड़ा—मौलिक अधिकार, न्यायिक समीक्षा, नीति निदेशक तत्व और अनुच्छेद 17 के तहत अस्पृश्यता उन्मूलन।',
          deeperExplanation:
            '1973 के केशवानंद भारती मामले में सर्वोच्च न्यायालय की 13 न्यायाधीशों की पीठ ने स्पष्ट किया कि संसद संविधान में संशोधन कर सकती है, लेकिन उसकी "मूल संरचना"—जैसे लोकतंत्र, न्यायिक स्वतंत्रता और संघवाद—को नष्ट नहीं कर सकती।',
          theoriesAndResearch: [
            'डॉ. अंबेडकर का 25 नवंबर 1949 का ऐतिहासिक संबोधन — सामाजिक लोकतंत्र का महत्व।',
            'केशवानंद भारती बनाम केरल राज्य (1973) — मूल संरचना सिद्धांत।',
            'पुट्टास्वामी मामला (2017) — निजता का मौलिक अधिकार।',
          ],
          indiaAndGlobalExamples: [
            {
              region: 'भारत',
              title: 'परिवर्तनकारी संविधानवाद',
              detail:
                'भारतीय संविधान केवल यथास्थिति बनाए रखने का दस्तावेज़ नहीं, बल्कि सामाजिक समानता स्थापित करने का माध्यम है।',
            },
          ],
          keyTakeaways: [
            'पहले ही दिन से सार्वभौमिक वयस्क मताधिकार भारत का सबसे बड़ा लोकतांत्रिक कदम था।',
            'मूल संरचना सिद्धांत अस्थायी बहुमत को संवैधानिक लोकतंत्र मिटाने से रोकता है।',
          ],
          pullQuote:
            'संविधान चाहे कितना भी अच्छा क्यों न हो, यदि उसे लागू करने वाले लोग अच्छे न हों, तो वह बुरा साबित हो सकता है। — डॉ. बी. आर. अंबेडकर',
          marginNote:
            'मूल अंग्रेज़ी संविधान को प्रेम बिहारी नारायण रायज़ादा ने छह महीने में अपने हाथों से सुंदर इटैलिक लिपि में लिखा था।',
        },
      },
    },
  },
  {
    id: 'deep-political-ideologies',
    slug: 'the-evolution-of-political-ideologies',
    department: 'politics',
    isDeepDive: true,
    originalLanguage: 'en',
    author: 'Siddharth Menon',
    authorRole: 'History & Geopolitics Correspondent',
    publishedDate: '2026-11-10',
    readingTimeMinutes: 12,
    featuredImage: '/assets/editorial/india-gate-crowd.webp',
    featuredImageAlt: 'Citizens gathering along the sandstone promenade beneath India Gate in New Delhi',
    featuredImageCaption: 'Fig. 11 — Public gathering at India Gate, New Delhi: modern Indian politics blends welfare, markets, and constitutional debate beyond simple Left–Right lines.',
    featuredImageCredit: 'NEW DELHI · LAKSHMIKANDH / CC BY-SA',
    editorialPlatePattern: 'ideology',
    tags: ['ideology', 'political-theory', 'history', 'deep-dive'],
    memeId: 'change-my-mind',
    title: 'The evolution of political ideologies',
    subtitle: 'Why "Left" and "Right" began as seating charts in 1789 Paris—and why a single straight line can barely map modern politics.',
    shortDescription:
      'From liberalism, conservatism, and socialism to Gandhian swaraj and Ambedkarite constitutionalism.',
    sections: {
      topicIntro:
        'Scroll through any online debate and labels fly fast: Left, Right, Liberal, Conservative, Libertarian, Socialist. Most people treat these words as timeless tribes. In reality, modern political ideologies are historical toolkits invented to answer specific crises of industrialization, monarchy, empire, and inequality.',
      everydaySituation:
        'A friend supports free-market tech startups, strong environmental regulation, universal public healthcare, and traditional cultural festivals. Where exactly do they sit on a 1D Left-Right line? Nowhere neatly—because human values are multidimensional.',
      whatsActuallyHappening:
        'The terms "Left" and "Right" originated in the French National Assembly of 1789: delegates favouring revolutionary equality sat to the president’s left, while defenders of the monarchy and established institutions sat to the right. Over the 19th and 20th centuries, three classic European traditions crystallised—Liberalism (individual rights & rule of law), Conservatism (gradual continuity & inherited institutions), and Socialism (collective welfare & curbing market inequality).',
      deeperExplanation:
        'In India, imported European labels never fit cleanly. Mahatma Gandhi critiqued both industrial capitalism and centralised state socialism through *Swaraj* and trusteeship; Dr. B. R. Ambedkar argued that caste—not merely class—was India’s central axis of hierarchy, blending constitutional liberalism with radical social justice; and post-1991 Indian parties routinely mix market reforms with expansive welfare transfers. Political scientists today use multi-axis maps—separating economic policy, social-cultural attitudes, and state centralisation—to understand voters accurately.',
      theoriesAndResearch: [
        'Andrew Heywood (2021), Political Ideologies: An Introduction.',
        'Isaiah Berlin (1958), "Two Concepts of Liberty" — Negative vs. Positive freedom.',
        'Ramachandra Guha (2010), Makers of Modern India — indigenous Indian political thought.',
      ],
      indiaAndGlobalExamples: [
        {
          region: 'India',
          title: 'Welfare + Markets Consensus',
          detail:
            'Across party lines, Indian governments combine digital private enterprise with large public welfare schemes—defying textbook Western Left/Right binaries.',
        },
        {
          region: 'Global',
          title: 'The Overton Window',
          detail:
            'Ideas once dismissed as unthinkable—like women’s suffrage or central bank inflation targeting—gradually moved into mainstream consensus as societies changed.',
        },
      ],
      keyTakeaways: [
        '"Left" and "Right" began as literal seating arrangements in 1789 France.',
        'Indian political thought—from Gandhi to Ambedkar—reshaped global ideas around caste, pluralism, and decolonisation.',
        'Evaluating specific policies beats reflexively cheering or booing ideological labels.',
      ],
      pullQuote:
        'A one-dimensional political spectrum flattens living citizens into caricatures; real convictions live in multiple dimensions.',
      marginNote:
        'Joseph Overton originally sketched the "window of political possibility" in the 1990s to explain why politicians usually follow shifts in public acceptability rather than leading them.',
    },
    furtherReading: [
      {
        title: 'Makers of Modern India',
        author: 'Ramachandra Guha',
        note: 'Curated primary writings from 19 thinkers who shaped Indian political traditions.',
      },
    ],
    references: [
      { citation: 'Berlin, I. (1958). Two Concepts of Liberty. Oxford University Press.' },
      { citation: 'Heywood, A. (2021). Political Ideologies (7th ed.). Bloomsbury.' },
    ],
  },
  {
    id: 'deep-human-behaviour',
    slug: 'the-psychology-of-human-behaviour',
    department: 'mind',
    isDeepDive: true,
    originalLanguage: 'en',
    author: 'Dr. Kavita Subramanian',
    authorRole: 'Cognitive Science Columnist',
    publishedDate: '2026-11-05',
    readingTimeMinutes: 13,
    featuredImage: '/assets/editorial/chandni-chowk-bazaar-delhi.webp',
    featuredImageAlt: 'High-contrast monochrome street photograph of shoppers and vendors navigating a bustling market lane in Chandni Chowk, Old Delhi',
    featuredImageCaption: 'Fig. 12 — Monochrome street reportage in Chandni Chowk, Old Delhi: everyday decisions happen in noisy social environments, not silent laboratories.',
    featuredImageCredit: 'OLD DELHI · DEEPORAJ / CC BY-SA',
    editorialPlatePattern: 'behaviour',
    tags: ['behavioural-science', 'psychology', 'habits', 'deep-dive'],
    memeId: 'grus-plan',
    title: 'The psychology of human behaviour',
    subtitle: 'Why we procrastinate on what matters, follow social cues silently, and build habits through environment more than willpower.',
    shortDescription:
      'A synthesis of dual-process theory, behavioural economics, social conformity, and practical habit design.',
    sections: {
      topicIntro:
        'Why does someone buy a gym membership with sincere enthusiasm in January and quietly stop going by mid-February? Classical economics assumed humans were cool calculators maximizing long-term welfare. Behavioural psychology uncovered a far richer, quirkier creature—driven by mental shortcuts, status signals, loss aversion, and environmental friction.',
      everydaySituation:
        'Place a bowl of fruit on the kitchen counter and hide biscuits on the top shelf, and your diet changes overnight without a single motivational speech. Move your phone charger across the room, and bedtime scrolling drops in half.',
      whatsActuallyHappening:
        'Daniel Kahneman and Amos Tversky demonstrated that human judgment runs on two interacting modes: fast, automatic pattern recognition (System 1) and slower, effortful analytical checking (System 2). Because deliberative effort is metabolically tiring, our brains default to heuristics—anchoring, availability bias, and hyperbolic discounting (valuing a small reward right now far more than a bigger reward next month).',
      deeperExplanation:
        'Equally decisive is social context. Solomon Asch’s 1951 conformity experiments showed people will knowingly pick a visibly wrong line length rather than dissent from a unanimous room. Conversely, behavioural economist Richard Thaler showed how ethical "choice architecture"—changing defaults, simplifying forms, and making good habits frictionless—transforms outcomes in organ donation, pension savings, and public health without coercion.',
      theoriesAndResearch: [
        'Daniel Kahneman & Amos Tversky (1979), "Prospect Theory: An Analysis of Decision under Risk", Econometrica.',
        'Solomon Asch (1951), conformity and group pressure studies.',
        'Wendy Wood (2019), Good Habits, Bad Habits — why context cues outperform raw willpower.',
      ],
      indiaAndGlobalExamples: [
        {
          region: 'India',
          title: 'UPI & Frictionless Behaviour Change',
          detail:
            'India’s Unified Payments Interface succeeded not through lectures about cashless virtue, but by cutting transaction friction to three seconds and a QR scan.',
        },
        {
          region: 'Global',
          title: 'Automatic Retirement Enrolment',
          detail:
            'Switching workplace savings from opt-in to opt-out raised participation from under 50% to over 85% across multiple OECD studies.',
        },
      ],
      keyTakeaways: [
        'Loss aversion makes losing ₹1,000 hurt roughly twice as much as winning ₹1,000 feels good.',
        'Environment and friction shape daily behaviour far more reliably than bursts of motivation.',
        'Understanding social conformity helps you notice when you are agreeing just to avoid awkwardness.',
      ],
      pullQuote:
        'Willpower is an emergency brake, not an engine; sustainable behaviour is built by redesigning the road.',
      marginNote:
        'In Prospect Theory experiments, losses typically loom 2× to 2.5× larger psychologically than equivalent gains.',
    },
    furtherReading: [
      {
        title: 'Nudge: The Final Edition',
        author: 'Richard H. Thaler & Cass R. Sunstein',
        note: 'How small environmental defaults steer everyday human choices.',
      },
    ],
    references: [
      { citation: 'Kahneman, D., & Tversky, A. (1979). Prospect Theory. Econometrica, 47(2), 263–291.' },
      { citation: 'Asch, S. E. (1951). Effects of Group Pressure upon the Modification and Distortion of Judgments.' },
    ],
  },
  {
    id: 'deep-ai-society',
    slug: 'how-artificial-intelligence-is-changing-society',
    department: 'curiosity',
    cultureTopic: true,
    isDeepDive: true,
    originalLanguage: 'en',
    author: 'Rohan Kulkarni & Devika Sen',
    authorRole: 'Technology & Society Desk',
    publishedDate: '2026-12-09',
    readingTimeMinutes: 13,
    featuredImage: '/assets/editorial/bandra-worli-night-mumbai.webp',
    featuredImageAlt: 'Illuminated cable-stayed towers of the Bandra–Worli Sea Link stretching across the Mumbai coastline at night',
    featuredImageCaption: 'Fig. 13 — Mumbai’s Bandra–Worli Sea Link at night: as AI reshapes digital infrastructure and work, editorial judgement grows more vital.',
    featuredImageCredit: 'MUMBAI NIGHT · SEAN PINTO / CC BY-SA',
    tags: ['artificial-intelligence', 'future-of-work', 'media', 'india', 'deep-dive'],
    memeId: 'x-everywhere',
    title: 'How artificial intelligence is changing society',
    subtitle: 'Labour markets, Indian IT services, verification crises, and why human editorial judgement matters more than ever.',
    shortDescription:
      'Beyond utopian hype and apocalyptic panic: what AI actually changes in work, education, trust, and culture.',
    sections: {
      topicIntro:
        'Every general-purpose technology—the printing press, electrification, the personal computer—triggers two predictable camps: prophets promising effortless utopia and pessimists predicting immediate collapse. Artificial intelligence sits squarely in that historical lineage, quietly reorganising white-collar work, classrooms, healthcare triage, and digital trust.',
      everydaySituation:
        'A Bengaluru software engineer ships prototypes twice as fast with coding assistants, a rural clinic uses speech-to-text in Marathi to log patient intake, and a grandparent forwards an ultra-realistic synthetic video unsure whether it ever happened.',
      whatsActuallyHappening:
        'Economist David Autor distinguishes between tasks that machines substitute and tasks that machines complement. Generative AI collapses the cost of first-draft production—boilerplate code, translation drafts, routine summaries—while sharply raising the premium on problem framing, domain verification, accountability, and original fieldwork. For India’s massive technology and services workforce, the transition demands moving rapidly up the value chain from routine execution to architecture, product design, and domain expertise.',
      deeperExplanation:
        'Socially, the deeper rupture may be epistemic rather than purely economic: when synthetic text, audio, and video cost near zero to generate, the default reliability of digital evidence weakens. Sociologists call this the "liar’s dividend"—bad actors can dismiss real footage as AI-generated while circulating convincing fakes. Rebuilding civic trust will require cryptographic provenance standards, strong editorial institutions, and citizens trained to verify sources rather than share on impulse.',
      theoriesAndResearch: [
        'David Autor (2024), "Applying AI to Rebuild Middle Class Jobs", NBER Working Paper.',
        'Daron Acemoglu & Simon Johnson (2023), Power and Progress — technology benefits society only when institutions share gains broadly.',
        'Bobby Chesney & Danielle Citron (2019), "Deep Fakes: A Looming Challenge for Privacy, Democracy, and National Security".',
      ],
      indiaAndGlobalExamples: [
        {
          region: 'India',
          title: 'Bhashini & Voice-First Public Access',
          detail:
            'Real-time Indic speech translation can unlock government portals, legal aid, and agricultural advisories for hundreds of millions of non-English speakers.',
        },
        {
          region: 'Global Media',
          title: 'The Return of Trusted Editorial Brands',
          detail:
            'As automated slop floods search feeds, readers increasingly seek transparent publications that cite primary sources and stand behind named human editors.',
        },
      ],
      keyTakeaways: [
        'AI automates tasks faster than whole professions, shifting value toward judgement and verification.',
        'Voice-first multilingual AI could become India’s most inclusive digital bridge.',
        'In an era of infinite synthetic content, verified provenance and human accountability become priceless.',
      ],
      pullQuote:
        'When generating plausible sentences becomes free, knowing what is actually true becomes the scarcest currency on earth.',
      marginNote:
        'Acemoglu and Johnson note that the 19th-century British Industrial Revolution took over 50 years before real working-class wages rose substantially—because institutions, not machines alone, decide who benefits.',
    },
    furtherReading: [
      {
        title: 'Power and Progress: Our Thousand-Year Struggle Over Technology and Prosperity',
        author: 'Daron Acemoglu & Simon Johnson',
        note: 'Nobel laureate economic history of how societies steer technological revolutions.',
      },
    ],
    references: [
      { citation: 'Autor, D. (2024). Applying AI to Rebuild Middle Class Jobs. NBER Working Paper 32140.' },
      { citation: 'Acemoglu, D., & Johnson, S. (2023). Power and Progress. PublicAffairs.' },
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getAllTags(): string[] {
  const counts = new Map<string, number>();
  for (const article of ARTICLES) {
    for (const tag of article.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([tag]) => tag);
}
