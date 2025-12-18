"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type Language = "en" | "hi" | "te" | "ta"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    home: "Home",
    about: "About Us",
    mission: "Mission",
    impact: "Impact",
    help: "Help / Guidelines",
    login: "Login / Register",
    logout: "Logout",
    dashboard: "Dashboard",
    registerAnimal: "Register New Animal",
    scanRfid: "Scan RFID Tag",
    askVet: "Ask Vet Assistant",
    totalAnimals: "Total Animals",
    healthy: "Healthy",
    atRisk: "At Risk",
    critical: "Critical",
    welcome: "Welcome",
    tollFree: "Toll-Free Helpline",
    govt: "Government of India",
    dept: "Department of Animal Husbandry & Dairying",
    systemName: "National Livestock Health Monitoring System",
    systemNameHindi: "पशुधन स्वास्थ्य निगरानी प्रणाली",
    selectLanguage: "Select Language",
    english: "English",
    hindi: "हिंदी (Hindi)",
    telugu: "తెలుగు (Telugu)",
    tamil: "தமிழ் (Tamil)",

    // Login & Register
    farmerLogin: "Farmer Login",
    accessRecords: "Access your livestock health records",
    mobileNumber: "Mobile Number / Farmer ID",
    enterMobile: "Enter 10-digit mobile number",
    password: "Password",
    enterPassword: "Enter your password",
    loginToDashboard: "Login to Dashboard",
    newFarmer: "New farmer?",
    registerHere: "Register Here",
    technicalAssistance: "For technical assistance, please contact the helpline at",
    allRightsReserved: "All Rights Reserved",

    farmerRegistration: "Farmer Registration",
    createAccount: "Create your account to access the monitoring system",
    backToLogin: "Back to Login",
    fullName: "Full Name",
    enterFullName: "Enter your full name",
    village: "Village",
    enterVillage: "Enter your village name",
    district: "District",
    enterDistrict: "Enter your district",
    state: "State",
    enterState: "Enter your state",
    createPassword: "Create a password",
    confirmPassword: "Confirm Password",
    reEnterPassword: "Re-enter password",
    createAccountBtn: "Create Account",
    termsConditions:
      "By registering, you agree to the terms and conditions of the National Livestock Health Monitoring System",

    // Dashboard
    farmerDashboard: "Farmer Dashboard",
    quickActions: "Quick Actions",
    todaysAlerts: "Today's Alerts",
    recentActivity: "Recent Activity",
    myAnimals: "My Animals",
    viewAll: "View All",

    // Home Page
    heroTitle: "Digital Health Records for Every Animal",
    heroSubtitle: "Early disease detection • Better treatment • Safer livestock",
    getStarted: "Get Started Today",
    liveUpdates: "LIVE UPDATES",
    realImpact: "Real Impact Stories",
    impactSubtitle: "How RFID technology is saving livestock across India",
    whyUse: "Why Use This System?",
    benefitsSubtitle: "Benefits for farmers, veterinarians, and officials",
    futureEnhancements: "Future Enhancements",
    roadmapSubtitle: "What's coming next in livestock health monitoring",
    faq: "Frequently Asked Questions",
    faqSubtitle: "Common questions about the livestock health system",

    // Success Stories
    successStory1Title: "Early Disease Detection Saved 20 Cattle",
    successStory1Text:
      "Ramesh Kumar from Maharashtra detected FMD early through RFID scanning and saved his entire herd. The system alerted him 3 days before visible symptoms appeared.",
    successStory1Location: "Satara, Maharashtra",

    successStory2Title: "Vaccination Compliance Increased by 85%",
    successStory2Text:
      "Digital reminders helped Lakshmi Devi ensure all her buffaloes received timely vaccinations, reducing disease outbreaks and increasing milk production by 30%.",
    successStory2Location: "Guntur, Andhra Pradesh",

    successStory3Title: "Livestock Insurance Claims Simplified",
    successStory3Text:
      "Suresh Patil received insurance claim within 7 days using verified health records from the system, compared to the usual 45-60 days processing time.",
    successStory3Location: "Belgaum, Karnataka",

    successStory4Title: "Reduced Veterinary Visit Costs by 60%",
    successStory4Text:
      "With AI-powered health monitoring, Manjula avoided unnecessary vet visits and got timely alerts only when intervention was truly needed.",
    successStory4Location: "Wayanad, Kerala",

    // Footer
    contactUs: "Contact Us",
    helpline: "Toll-Free Helpline",
    emailSupport: "Email Support",
    headOffice: "Head Office",
    quickLinks: "Quick Links",
    privacyPolicy: "Privacy Policy",
    termsConditionsLink: "Terms & Conditions",
    faqs: "FAQs",
    accessibility: "Accessibility Statement",
    sitemap: "Sitemap",
    raiseQuery: "Raise a Query",
    queryDescription: "Have questions or need assistance? Submit your query and our team will respond within 24 hours.",
    submitQuery: "Submit Query",
    bestViewed: "Best viewed in Chrome, Firefox, Safari, and Microsoft Edge browsers",
    govtInitiative:
      "This is a Government of India initiative. Content owned, updated, and maintained by the Department of Animal Husbandry & Dairying. Technical support provided by National Informatics Centre (NIC).",
  },
  hi: {
    home: "होम",
    about: "हमारे बारे में",
    mission: "मिशन",
    impact: "प्रभाव",
    help: "मदद / दिशानिर्देश",
    login: "लॉगिन / रजिस्टर",
    logout: "लॉगआउट",
    dashboard: "डैशबोर्ड",
    registerAnimal: "नया जानवर पंजीकृत करें",
    scanRfid: "RFID स्कैन करें",
    askVet: "पशु चिकित्सक से पूछें",
    totalAnimals: "कुल जानवर",
    healthy: "स्वस्थ",
    atRisk: "जोखिम में",
    critical: "गंभीर",
    welcome: "स्वागत है",
    tollFree: "टोल-फ्री हेल्पलाइन",
    govt: "भारत सरकार",
    dept: "पशुपालन और डेयरी विभाग",
    systemName: "राष्ट्रीय पशुधन स्वास्थ्य निगरानी प्रणाली",
    systemNameHindi: "पशुधन स्वास्थ्य निगरानी प्रणाली",
    selectLanguage: "भाषा चुनें",
    english: "English",
    hindi: "हिंदी (Hindi)",
    telugu: "తెలుగు (Telugu)",
    tamil: "தமிழ் (Tamil)",

    farmerLogin: "किसान लॉगिन",
    accessRecords: "अपने पशुधन स्वास्थ्य रिकॉर्ड तक पहुंचें",
    mobileNumber: "मोबाइल नंबर / किसान आईडी",
    enterMobile: "10 अंकों का मोबाइल नंबर दर्ज करें",
    password: "पासवर्ड",
    enterPassword: "अपना पासवर्ड दर्ज करें",
    loginToDashboard: "डैशबोर्ड में लॉगिन करें",
    newFarmer: "नए किसान?",
    registerHere: "यहां रजिस्टर करें",
    technicalAssistance: "तकनीकी सहायता के लिए, कृपया हेल्पलाइन पर संपर्क करें",
    allRightsReserved: "सर्वाधिकार सुरक्षित",

    farmerRegistration: "किसान पंजीकरण",
    createAccount: "निगरानी प्रणाली तक पहुंचने के लिए अपना खाता बनाएं",
    backToLogin: "लॉगिन पर वापस जाएं",
    fullName: "पूरा नाम",
    enterFullName: "अपना पूरा नाम दर्ज करें",
    village: "गांव",
    enterVillage: "अपने गांव का नाम दर्ज करें",
    district: "जिला",
    enterDistrict: "अपना जिला दर्ज करें",
    state: "राज्य",
    enterState: "अपना राज्य दर्ज करें",
    createPassword: "पासवर्ड बनाएं",
    confirmPassword: "पासवर्ड की पुष्टि करें",
    reEnterPassword: "पासवर्ड फिर से दर्ज करें",
    createAccountBtn: "खाता बनाएं",
    termsConditions: "पंजीकरण करके, आप राष्ट्रीय पशुधन स्वास्थ्य निगरानी प्रणाली के नियमों और शर्तों से सहमत हैं",

    farmerDashboard: "किसान डैशबोर्ड",
    quickActions: "त्वरित कार्य",
    todaysAlerts: "आज की चेतावनी",
    recentActivity: "हाल की गतिविधि",
    myAnimals: "मेरे जानवर",
    viewAll: "सभी देखें",

    heroTitle: "प्रत्येक जानवर के लिए डिजिटल स्वास्थ्य रिकॉर्ड",
    heroSubtitle: "प्रारंभिक रोग का पता लगाना • बेहतर उपचार • सुरक्षित पशुधन",
    getStarted: "आज ही शुरू करें",
    liveUpdates: "लाइव अपडेट",
    realImpact: "वास्तविक प्रभाव की कहानियां",
    impactSubtitle: "RFID तकनीक कैसे भारत भर में पशुधन को बचा रही है",
    whyUse: "इस प्रणाली का उपयोग क्यों करें?",
    benefitsSubtitle: "किसानों, पशु चिकित्सकों और अधिकारियों के लिए लाभ",
    futureEnhancements: "भविष्य के सुधार",
    roadmapSubtitle: "पशुधन स्वास्थ्य निगरानी में आगे क्या आ रहा है",
    faq: "अक्सर पूछे जाने वाले प्रश्न",
    faqSubtitle: "पशुधन स्वास्थ्य प्रणाली के बारे में सामान्य प्रश्न",

    // Success Stories
    successStory1Title: "प्रारंभिक रोग का पता लगाने से 20 मवेशी बचे",
    successStory1Text:
      "महाराष्ट्र के रमेश कुमार ने RFID स्कैनिंग के माध्यम से FMD का जल्दी पता लगाया और अपने पूरे झुंड को बचाया। सिस्टम ने दृश्य लक्षण प्रकट होने से 3 दिन पहले उन्हें सचेत किया।",
    successStory1Location: "सतारा, महाराष्ट्र",

    successStory2Title: "टीकाकरण अनुपालन में 85% की वृद्धि",
    successStory2Text:
      "डिजिटल रिमाइंडर ने लक्ष्मी देवी को यह सुनिश्चित करने में मदद की कि उनकी सभी भैंसों को समय पर टीकाकरण मिले, जिससे रोग का प्रकोप कम हुआ और दूध उत्पादन में 30% की वृद्धि हुई।",
    successStory2Location: "गुंटूर, आंध्र प्रदेश",

    successStory3Title: "पशुधन बीमा दावे सरल हुए",
    successStory3Text:
      "सुरेश पाटिल को सिस्टम से सत्यापित स्वास्थ्य रिकॉर्ड का उपयोग करके 7 दिनों के भीतर बीमा दावा मिला, जो आमतौर पर 45-60 दिनों की प्रक्रिया की तुलना में बहुत तेज है।",
    successStory3Location: "बेलगाम, कर्नाटक",

    successStory4Title: "पशु चिकित्सक यात्रा लागत में 60% की कमी",
    successStory4Text:
      "AI-संचालित स्वास्थ्य निगरानी के साथ, मंजुला ने अनावश्यक पशु चिकित्सक यात्राओं से बचा और केवल तभी समय पर अलर्ट प्राप्त किया जब हस्तक्षेप वास्तव में आवश्यक था।",
    successStory4Location: "वायनाड, केरल",

    contactUs: "हमसे संपर्क करें",
    helpline: "टोल-फ्री हेल्पलाइन",
    emailSupport: "ईमेल सहायता",
    headOffice: "मुख्य कार्यालय",
    quickLinks: "त्वरित लिंक",
    privacyPolicy: "गोपनीयता नीति",
    termsConditionsLink: "नियम और शर्तें",
    faqs: "अक्सर पूछे जाने वाले प्रश्न",
    accessibility: "पहुंच वक्तव्य",
    sitemap: "साइटमैप",
    raiseQuery: "प्रश्न उठाएं",
    queryDescription: "प्रश्न या सहायता चाहिए? अपना प्रश्न सबमिट करें और हमारी टीम 24 घंटों के भीतर जवाब देगी।",
    submitQuery: "प्रश्न सबमिट करें",
    bestViewed: "Chrome, Firefox, Safari, और Microsoft Edge ब्राउज़रों में सबसे अच्छा देखा गया",
    govtInitiative:
      "यह भारत सरकार की पहल है। सामग्री का स्वामित्व, अपडेट और रखरखाव पशुपालन और डेयरी विभाग द्वारा किया जाता है। राष्ट्रीय सूचना विज्ञान केंद्र (NIC) द्वारा तकनीकी सहायता प्रदान की गई।",
  },
  te: {
    home: "హోమ్",
    about: "మా గురించి",
    mission: "మిషన్",
    impact: "ప్రభావం",
    help: "సహాయం / మార్గదర్శకాలు",
    login: "లాగిన్ / రిజిస్టర్",
    logout: "లాగ్అవుట్",
    dashboard: "డాష్‌బోర్డ్",
    registerAnimal: "కొత్త జంతువును నమోదు చేయండి",
    scanRfid: "RFID స్కాన్ చేయండి",
    askVet: "పశువైద్యుడిని అడగండి",
    totalAnimals: "మొత్తం జంతువులు",
    healthy: "ఆరోగ్యకరమైన",
    atRisk: "ప్రమాదంలో",
    critical: "క్లిష్టమైన",
    welcome: "స్వాగతం",
    tollFree: "టోల్-ఫ్రీ హెల్ప్‌లైన్",
    govt: "భారత ప్రభుత్వం",
    dept: "పశుసంవర్ధక మరియు పాల் తురை",
    systemName: "జాతీయ పశువుల ఆరోగ్య పర్యవేక్షణ వ్యవస్థ",
    systemNameHindi: "पशुधन स्वास्थ्य निगरानी प्रणाली",
    selectLanguage: "భాషను ఎంచుకోండి",
    english: "English",
    hindi: "हिंदी (Hindi)",
    telugu: "తెలుగు (Telugu)",
    tamil: "தమి் (Tamil)",

    farmerLogin: "రైతు లాగిన్",
    accessRecords: "మీ పశువుల ఆరోగ్య రికార్డులను యాక్సెస్ చేయండి",
    mobileNumber: "మొబైల్ నంబర్ / రైతు ID",
    enterMobile: "10-అంకెల మొబైల్ నంబర్‌ను నమోదు చేయండి",
    password: "పాస్‌వర్డ్",
    enterPassword: "మీ పాస్‌వర్డ్‌ను నమోదు చేయండి",
    loginToDashboard: "డాష్‌బోర్డ్‌కు లాగిన్ అవ్వండి",
    newFarmer: "కొత్త రైతు?",
    registerHere: "ఇక్కడ రిజిస్టర్ చేయండి",
    technicalAssistance: "సాంకేతిక సహాయం కోసం, దయచేసి హెల్ప్‌లైన్‌ను సంప్రదించండి",
    allRightsReserved: "అన్ని హక్కులు రిజర్వ్ చేయబడ్డాయి",

    farmerRegistration: "రైతు నమోదు",
    createAccount: "పర్యవేక్షణ వ్యవస్థను యాక్సెస్ చేయడానికి మీ ఖాతాను సృష్టించండి",
    backToLogin: "లాగిన్‌కు తిరిగి వెళ్ళండి",
    fullName: "పూర్తి పేరు",
    enterFullName: "మీ పూర్తి పేరును నమోదు చేయండి",
    village: "గ్రామం",
    enterVillage: "మీ గ్రామం పేరును నమోదు చేయండి",
    district: "జిల్లా",
    enterDistrict: "మీ జిల్లాను నమోదు చేయండి",
    state: "రాష్ట్రం",
    enterState: "మీ రాష్ట్రాన్ని నమోదు చేయండి",
    createPassword: "పాస్‌వర్డ్ సృష్టించండి",
    confirmPassword: "పాస్‌వర్డ్ నిర్ధారించండి",
    reEnterPassword: "పాస్‌వర్డ్‌ను మళ్లీ నమోదు చేయండి",
    createAccountBtn: "ఖాతా సృష్టించండి",
    termsConditions: "నమోదు చేయడం ద్వారా, మీరు జాతీయ పశువుల ఆరోగ్య పర్యవేక్షణ వ్యవస్థ యొక్క నిబంధనలు మరియు షరతులకు అంగీకరిస్తున్నారు",

    farmerDashboard: "రైతు డాష్‌బోర్డ్",
    quickActions: "త్వరిత చర్యలు",
    todaysAlerts: "నేటి హెచ్చరికలు",
    recentActivity: "ఇటీవలి కార్యాచరణ",
    myAnimals: "నా జంతువులు",
    viewAll: "అన్నీ చూడండి",

    heroTitle: "ప్రతి జంతువుకు డిజిటల్ ఆరోగ్య రికార్డులు",
    heroSubtitle: "ప్రారంభ వ్యాధి గుర్తింపు • మెరుగైన చికిత్స • సురక్షితమైన పశువులు",
    getStarted: "ఈ రోజే ప్రారంభించండి",
    liveUpdates: "లైవ్ అప్‌డేట్స్",
    realImpact: "నిజమైన ప్రభావ కథలు",
    impactSubtitle: "RFID సాంకేతికత భారతదేశం అంతటా పశువులను ఎలా కాపాడుతోంది",
    whyUse: "ఈ వ్యవస్థను ఎందుకు ఉపయోగించాలి?",
    benefitsSubtitle: "రైతులు, పశువైద్యులు మరియు అధికారులకు ప్రయోజనాలు",
    futureEnhancements: "భవిష్యత్ మెరుగుదలలు",
    roadmapSubtitle: "పశువుల ఆరోగ్య పర్యవేక్షణలో తదుపరిది ఏమిటి",
    faq: "తరచుగా అడిగే ప్రశ్నలు",
    faqSubtitle: "పశువుల ఆరోగ్య వ్యవస్థ పற்றிய பొతువான కேల்விகள்",

    // Success Stories
    successStory1Title: "ప్రారంభ వ్యాధి గుర్తింపు 20 పశువులను కాపాడింది",
    successStory1Text:
      "మహారాష్ట్రకు చెందిన రమేష్ కుమార్ RFID స్కానింగ్ ద్వారా FMD ను త్వరగా గుర్తించి తన మొత్తం మందను కాపాడాడు. కనిపించే లక్షణాలు కనిపించడానికి 3 రోజుల ముందు సిస్టమ్ అతనికి హెచ్చరించింది।",
    successStory1Location: "సతారా, మహారాష్ట్ర",

    successStory2Title: "టీకా సమ్మతి 85% పెరిగింది",
    successStory2Text:
      "డిజిటల్ రిమైండర్లు లక్ష్మి దేవికి తన అన్ని గేదెలకు సకాలంలో టీకాలు అందేలా చేయడానికి సహాయపడ్డాయి, వ్యాధి వ్యాప్తిని తగ్గించి పాల ఉత్పత్తిని 30% పెంచాయి।",
    successStory2Location: "గుంటూరు, ఆంధ్ర ప్రదేశ్",

    successStory3Title: "పశువుల బీమా క్లెయిమ్‌లు సులభతరం చేయబడ్డాయి",
    successStory3Text:
      "సురేష్ పాటిల్ సిస్టమ్ నుండి ధృవీకరించబడిన ఆరోగ్య రికార్డులను ఉపయోగించి 7 రోజులలో బీమా క్లెయిమ్ పొందారు, సాధారణ 45-60 రోజుల ప్రాసెసింగ్ సమయంతో పోలిస్తే చాలా వేగంగా।",
    successStory3Location: "బెలగాం, కర్ణాటక",

    successStory4Title: "పశువైద్య సందర్శన ఖర్చులను 60% తగ్గించారు",
    successStory4Text:
      "AI-ఆధారిత ఆరోగ్య పర్యవేక్షణతో, మంజుల అనవసరమైన పశువైద్య సందర్శనలను నివారించారు మరియు జోక్యం నిజంగా అవసరమైనప్పుడు మాత్రమే సకాలంలో హెచ్చరికలు పొందారు।",
    successStory4Location: "వయనాడ్, కేరళ",

    contactUs: "మమ్మల్ని సంప్రదించండి",
    helpline: "టోల్-ஃప్రీ హెల్ప్‌లైన్",
    emailSupport: "ఇమెయిల్ మద్దతు",
    headOffice: "ప్రధాన కార్యాలయం",
    quickLinks: "త్వరిత ఇணைப்புகள்",
    privacyPolicy: "గోప్యతా విధానం",
    termsConditionsLink: "వிதిముறైకள் & షరతులు",
    faqs: "తరచుగా అడిగే ప్రశ్నలు",
    accessibility: "ప్రాప్యత ప్రకటన",
    sitemap: "సైట్‌మ్యాప్",
    raiseQuery: "ప్రశ్న లేవనెత్తండి",
    queryDescription: "ప్రశ్నలు అల்லது ఉతவి తேవையா? ఉங்கள் ప్రశ్నను చమ్మిట్ చేయండి, ఎங்கள் குழு 24 மணி நேరத்திற்குள் பதிலளிக்கும்.",
    submitQuery: "ప్రశ్నను చమ్మిట్ చేయండి",
    bestViewed: "Chrome, Firefox, Safari, மற்றும் Microsoft Edge ఉలாவிகளில் சிறப்பாகக் காணலாம்",
    govtInitiative:
      "இది భారత ప్రభుత్వ చొరవ. పశుసంవర్ధక మరియు పాల் துறையால் உள்ளடக்கம் சொந்தமானது, புதுப்பிக்கப்பட்டது மற்றும் பராமரிக்கப்படுகிறது. தேசிய தகவல் மையத்தால் (NIC) தொழில்நுட்ப ஆதரவு வழங்கப்படுகிறது.",
  },
  ta: {
    home: "முகப்பு",
    about: "எங்களை பற்றி",
    mission: "நோக்கம்",
    impact: "தாக்கம்",
    help: "உதவி / வழிகாட்டுதல்கள்",
    login: "உள்நுழைவு / பதிவு",
    logout: "வெளியேறு",
    dashboard: "டாஷ்போர்டு",
    registerAnimal: "புதிய விலங்கை பதிவு செய்",
    scanRfid: "RFID ஸ்கேன்",
    askVet: "கால்நடை மருத்துவரிடம் கேளுங்கள்",
    totalAnimals: "மொத்த விலங்குகள்",
    healthy: "ஆரோக்கியமான",
    atRisk: "ஆபத்தில்",
    critical: "முக்கியமான",
    welcome: "வரவேற்பு",
    tollFree: "டோல்-ஃப்ரீ ஹெல்ப்லைன்",
    govt: "இந்திய அரசு",
    dept: "கால்நடை வளர்ப்பு மற்றும் பால் துறை",
    systemName: "தேசிய கால்நடை சுகாதார கண்காணிப்பு அமைப்பு",
    systemNameHindi: "पशुधन स्वास्थ्य निगरानी प्रणाली",
    selectLanguage: "மொழியைத் தேர்ந்தெடுக்கவும்",
    english: "English",
    hindi: "हिंदी (Hindi)",
    telugu: "తెలుగు (Telugu)",
    tamil: "தமிழ் (Tamil)",

    farmerLogin: "விவசாயி உள்நுழைவு",
    accessRecords: "உங்கள் கால்நடை சுகாதார பதிவுகளை அணுகவும்",
    mobileNumber: "மொபைல் எண் / விவசாயி ID",
    enterMobile: "10-இலக்க மொபைல் எண்ணை உள்ளிடவும்",
    password: "கடவுச்சொல்",
    enterPassword: "உங்கள் கடவுச்சொல்லை உள்ளிடவும்",
    loginToDashboard: "டாஷ்போர்டில் உள்நுழைக",
    newFarmer: "புதிய விவசாயி?",
    registerHere: "இங்கே பதிவு செய்யவும்",
    technicalAssistance: "தொழில்நுட்ப உதவிக்கு, தயவுசெய்து ஹெல்ப்லைனை தொடர்பு கொள்ளவும்",
    allRightsReserved: "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை",

    farmerRegistration: "விவசாயி பதிவு",
    createAccount: "கண்காணிப்பு அமைப்பை அணுக உங்கள் கணக்கை உருவாக்கவும்",
    backToLogin: "உள்நுழைவுக்கு திரும்பு",
    fullName: "முழு பெயர்",
    enterFullName: "உங்கள் முழு பெயரை உள்ளிடவும்",
    village: "கிராமம்",
    enterVillage: "உங்கள் கிராமத்தின் பெயரை உள்ளிடவும்",
    district: "மாவட்டம்",
    enterDistrict: "உங்கள் மாவட்டத்தை உள்ளிடவும்",
    state: "மாநிலம்",
    enterState: "உங்கள் மாநிலத்தை உள்ளிடவும்",
    createPassword: "கடவுச்சொல்லை உருவாக்கவும்",
    confirmPassword: "கடவுச்சொல்லை உறுதிப்படுத்தவும்",
    reEnterPassword: "கடவுச்சொல்லை மீண்டும் உள்ளிடவும்",
    createAccountBtn: "கணக்கை உருவாக்கு",
    termsConditions: "பதிவு செய்வதன் மூலம், தேசிய கால்நடை சுகாதார கண்காணிப்பு அமைப்பின் விதிமுறைகள் மற்றும் நிபந்தனைகளை ஒப்புக்கொள்கிறீர்கள்",

    farmerDashboard: "விவசாயி டாஷ்போர்டு",
    quickActions: "விரைவான செயல்கள்",
    todaysAlerts: "இன்றைய எச்சரிக்கைகள்",
    recentActivity: "சமீபத்திய செயல்பாடு",
    myAnimals: "என் விலங்குகள்",
    viewAll: "அனைத்தையும் காண்க",

    heroTitle: "ஒவ்வொரு விலங்குக்கும் டிஜிட்டல் சுகாதார பதிவுகள்",
    heroSubtitle: "ஆரம்ப நோய் கண்டறிதல் • சிறந்த சிகிச்சை • பாதுகாப்பான கால்நடை",
    getStarted: "இன்றே தொடங்குங்கள்",
    liveUpdates: "நேரடி புதுப்பிப்புகள்",
    realImpact: "உண்மையான தாக்கக் கதைகள்",
    impactSubtitle: "RFID தொழில்நுட்பம் இந்தியா முழுவதும் கால்நடைகளை எவ்வாறு காப்பாற்றுகிறது",
    whyUse: "இந்த அமைப்பை ஏன் பயன்படுத்த வேண்டும்?",
    benefitsSubtitle: "விவசாயிகள், கால்நடை மருத்துவர்கள் மற்றும் அதிகாரிகளுக்கான பலன்கள்",
    futureEnhancements: "எதிர்கால மேம்பாடுகள்",
    roadmapSubtitle: "கால்நடை சுகாதார கண்காணிப்பில் அடுத்து என்ன வருகிறது",
    faq: "அடிக்கடி கேட்கப்படும் கேள்விகள்",
    faqSubtitle: "கால்நடை சுகாதார அமைப்பு பற்றிய பொதுவான கேள்விகள்",

    // Success Stories
    successStory1Title: "ஆరம்ப நோய் கண்டறிதல் 20 கால்நடைகளை காப்பாற்றியது",
    successStory1Text:
      "மகாராஷ்டிராவின் ரமேஷ் குமார் RFID ஸ்கேனிங் மூலம் FMD ஐ ஆரம்பத்திலேயே கண்டறிந்து தனது முழு மந்தையையும் காப்பாற்றினார். கண்ணுக்குத் தெரியும் அறிகுறிகள் தோன்றுவதற்கு 3 நாட்களுக்கு முன்பே அமைப்பு அவரை எச்சரித்தது।",
    successStory1Location: "சதாரா, மகாராஷ்டிரா",

    successStory2Title: "தடுப்பூசி இணக்கம் 85% அதிகரித்தது",
    successStory2Text:
      "டிஜிட்டல் நினைவூட்டல்கள் லட்சுமி தேவிக்கு அவரது அனைத்து எருமைகளும் சரியான நேரத்தில் தடுப்பூசி பெறுவதை உறுதி செய்ய உதவியது, நோய் வெடிப்புகளைக் குறைத்து பால் உற்பத்தியை 30% அதிகரித்தது।",
    successStory2Location: "குந்தூர், ஆந்திரப் பிரதேசம்",

    successStory3Title: "கால்நடை காப்பீடு உரிமைகோரல்கள் எளிதாக்கப்பட்டன",
    successStory3Text:
      "சுரேஷ் பாட்டீல் அமைப்பிலிருந்து சரிபார்க்கப்பட்ட சுகாதார பதிவுகளைப் பயன்படுத்தி 7 நாட்களுக்குள் காப்பீடு உரிமைகோரலைப் பெற்றார், வழக்கமான 45-60 நாட்கள் செயலாக்க நேரத்துடன் ஒப்பிடும்போது மிக வேகமாக।",
    successStory3Location: "பெல்காம், கர்நாடகா",

    successStory4Title: "கால்நடை மருத்துவ வருகை செலவுகளை 60% குறைத்தது",
    successStory4Text:
      "AI-இயங்கும் சுகாதார கண்காணிப்புடன், மஞ்சுளா தேவையற்ற கால்நடை மருத்துவ வருகைகளைத் தவிர்த்து, தலையீடு உண்மையில் தேவைப்படும்போது மட்டுமே சரியான நேரத்தில் எச்சரிக்கைகளைப் பெற்றார்।",
    successStory4Location: "வயநாடு, கேரளா",

    contactUs: "Contact Us",
    helpline: "Toll-Free Helpline",
    emailSupport: "Email Support",
    headOffice: "Head Office",
    quickLinks: "Quick Links",
    privacyPolicy: "Privacy Policy",
    termsConditionsLink: "Terms & Conditions",
    faqs: "FAQs",
    accessibility: "Accessibility Statement",
    sitemap: "Sitemap",
    raiseQuery: "Raise a Query",
    queryDescription: "Have questions or need assistance? Submit your query and our team will respond within 24 hours.",
    submitQuery: "Submit Query",
    bestViewed: "Best viewed in Chrome, Firefox, Safari, and Microsoft Edge browsers",
    govtInitiative:
      "This is a Government of India initiative. Content owned, updated, and maintained by the Department of Animal Husbandry & Dairying. Technical support provided by National Informatics Centre (NIC).",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem("language") as Language
    if (saved && ["en", "hi", "te", "ta"].includes(saved)) {
      setLanguageState(saved)
    }
    setMounted(true)
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem("language", lang)
    window.dispatchEvent(new Event("languagechange"))
  }

  const t = (key: string) => {
    return translations[language][key] || key
  }

  if (!mounted) {
    return null
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider")
  }
  return context
}
