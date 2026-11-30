/** Farewells follow the language of the existing page, not a single language assigned to a state. */
export const footerFarewells: Record<string, { text: string; lang: string; dir: 'ltr' | 'rtl' }> = {
  mai: { text: 'फेर भेंट हएत', lang: 'mai', dir: 'ltr' },
  hi: { text: 'फिर मिलेंगे', lang: 'hi', dir: 'ltr' },
  ur: { text: 'پھر ملیں گے', lang: 'ur', dir: 'rtl' },
  bn: { text: 'আবার দেখা হবে', lang: 'bn', dir: 'ltr' },
  as: { text: 'আকৌ লগ পাম', lang: 'as', dir: 'ltr' },
  gu: { text: 'ફરી મળીશું', lang: 'gu', dir: 'ltr' },
  mr: { text: 'पुन्हा भेटूया', lang: 'mr', dir: 'ltr' },
  pa: { text: 'ਫਿਰ ਮਿਲਾਂਗੇ', lang: 'pa', dir: 'ltr' },
  ta: { text: 'மீண்டும் சந்திப்போம்', lang: 'ta', dir: 'ltr' },
  te: { text: 'మళ్లీ కలుద్దాం', lang: 'te', dir: 'ltr' },
  kn: { text: 'ಮತ್ತೆ ಭೇಟಿಯಾಗೋಣ', lang: 'kn', dir: 'ltr' },
  ml: { text: 'വീണ്ടും കാണാം', lang: 'ml', dir: 'ltr' },
  or: { text: 'ପୁଣି ଦେଖା ହେବ', lang: 'or', dir: 'ltr' },
  // Goa's local guide uses this established Roman-script Konkani farewell.
  kok: { text: 'Borem tor, mellum ia', lang: 'kok-Latn', dir: 'ltr' },
  en: { text: 'Until we meet again', lang: 'en', dir: 'ltr' },
};
