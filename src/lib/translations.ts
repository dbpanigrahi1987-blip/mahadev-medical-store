export const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      products: 'Products',
      services: 'Services',
      prescription: 'Upload Prescription',
      orderMedicine: 'Order Medicine',
      reviews: 'Reviews',
      blog: 'Health Blog',
      faq: 'FAQ',
      contact: 'Contact',
      admin: 'Admin',
    },
    hero: {
      headline: 'Trusted Healthcare Partner in Boisar',
      subheading: 'Genuine Medicines, Fast Delivery & Expert Pharmacist Support',
      callNow: 'Call Now',
      whatsapp: 'WhatsApp',
      uploadPrescription: 'Upload Prescription',
      orderMedicine: 'Order Medicine',
    },
    stats: {
      experience: '10+ Years Experience',
      customers: '1000+ Happy Customers',
      medicines: '5000+ Medicines Available',
      genuine: '100% Genuine Medicines',
    },
    categories: {
      prescription: 'Prescription Medicines',
      otc: 'OTC Medicines',
      diabetes: 'Diabetes Care',
      baby: 'Baby Care',
      cosmetics: 'Cosmetics',
      beauty: 'Beauty Products',
      healthcare: 'Healthcare Products',
      personalCare: 'Personal Care',
      dailyEssentials: 'Daily Essentials',
    },
    footer: {
      quickLinks: 'Quick Links',
      contact: 'Contact',
      workingHours: 'Working Hours',
      morning: 'Morning: 8:00 AM - 1:30 PM',
      evening: 'Evening: 4:30 PM - 10:30 PM',
      openEveryDay: 'Open Every Day',
      address: 'Near Ice Cream Factory, Adarsh Nagar, Boisar - 401501, Maharashtra, India',
      phone: '+91 9699450143',
      email: 'mahadevmedical2025@gmail.com',
      copyright: '© 2025 Mahadev Medical Store. All rights reserved.',
    },
  },
  hi: {
    nav: {
      home: 'होम',
      about: 'परिचय',
      products: 'उत्पाद',
      services: 'सेवाएं',
      prescription: 'प्रिस्क्रिप्शन अपलोड करें',
      orderMedicine: 'दवा ऑर्डर करें',
      reviews: 'समीक्षाएं',
      blog: 'स्वास्थ्य ब्लॉग',
      faq: 'सामान्य प्रश्न',
      contact: 'संपर्क',
      admin: 'व्यवस्थापक',
    },
    hero: {
      headline: 'बोईसर में विश्वसनीय स्वास्थ्य सेवा साथी',
      subheading: 'वास्तविक दवाएं, तेज डिलीवरी और विशेषज्ञ फार्मासिस्ट समर्थन',
      callNow: 'अभी कॉल करें',
      whatsapp: 'व्हाट्सएप',
      uploadPrescription: 'प्रिस्क्रिप्शन अपलोड करें',
      orderMedicine: 'दवा ऑर्डर करें',
    },
    stats: {
      experience: '10+ वर्षों का अनुभव',
      customers: '1000+ खुश ग्राहक',
      medicines: '5000+ दवाएं उपलब्ध',
      genuine: '100% असली दवाएं',
    },
  },
  mr: {
    nav: {
      home: 'होम',
      about: 'आमच्या बद्दल',
      products: 'उत्पादने',
      services: 'सेवा',
      prescription: 'प्रिस्क्रिप्शन अपलोड करा',
      orderMedicine: 'औषध ऑर्डर करा',
      reviews: 'पुनरावलोकन',
      blog: 'आरोग्य ब्लॉग',
      faq: 'सामान्य प्रश्न',
      contact: 'संपर्क',
      admin: 'व्यवस्थापक',
    },
    hero: {
      headline: 'बोईसरमध्ये विश्वसनीय आरोग्य सेवा भागीदार',
      subheading: 'खरी औषधे, जलद डिलिव्हरी आणि तज्ञ फार्मासिस्ट समर्थन',
      callNow: 'आता कॉल करा',
      whatsapp: 'व्हाट्सअँप',
      uploadPrescription: 'प्रिस्क्रिप्शन अपलोड करा',
      orderMedicine: 'औषध ऑर्डर करा',
    },
    stats: {
      experience: '10+ वर्षांचा अनुभव',
      customers: '1000+ आनंदी ग्राहक',
      medicines: '5000+ औषधे उपलब्ध',
      genuine: '100% खरी औषधे',
    },
  },
}

export function getTranslation(lang: 'en' | 'hi' | 'mr', key: string): string {
  const keys = key.split('.')
  let value: any = translations[lang]

  for (const k of keys) {
    value = value?.[k]
  }

  return value || key
}