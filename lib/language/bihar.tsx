import 'server-only';
import { biharDetailsHindi } from './bihar-details';
import { HomeText } from '@/components/language/HomeCopy';
import { navigationHindi } from './navigation';
import { homepageHindi } from './homepage';

/** Bihar overview only: craft, product and journal detail pages have their own checklist entries. */
export const biharHindi: Readonly<Record<string, string>> = {
  "Living crafts": "जीवंत शिल्प",
  "The painted story": "चित्रों की कहानी",
  "The making": "बनाने की प्रक्रिया",
  "Beyond the courtyard": "आँगन से आगे",
  "Bihar · The Mithila chapter": "बिहार · मिथिला का अध्याय",
  "Mithila,": "मिथिला,",
  "in every line.": "हर रेखा में।",
  "Discover Bihar through its paintings, textiles and handmade traditions. Choose a craft, find its district and follow what interests you.": "बिहार की चित्रकला, वस्त्रों और हस्तशिल्प परंपराओं को जानें। अपनी पसंद का शिल्प चुनें, उसके जिले को पहचानें और उसकी कहानी से जुड़ें।",
  "Explore the crafts": "शिल्प देखें",
  "From the journal": "कला-पत्रिका से",
  "Rooted in Bihar. Made to be remembered.": "बिहार से जुड़ा। यादों में बसने वाला।",
  "Choose a craft. Discover its place.": "शिल्प चुनें। उसकी धरती को जानें।",
  "Many crafts. One living landscape.": "अनेक शिल्प। एक जीवंत धरती।",
  "Browse collections by craft and district, from Mithila painting to Bhagalpur silk.": "मिथिला चित्रकला से भागलपुर के रेशम तक, शिल्प और जिले के अनुसार संग्रह देखें।",
  "· Bihar": "· बिहार",
  "View collection": "संग्रह देखें",
  "From the Mithila journal": "मिथिला की कला-पत्रिका से",
  "The home was the first canvas.": "घर ही पहला चित्रफलक था।",
  "Choose a story to understand the art, its history and the details within it.": "कला, उसके इतिहास और बारीकियों को समझने के लिए कोई कहानी चुनें।",
  "Read article": "लेख पढ़ें",
  "Look a little closer": "ज़रा पास से देखें",
  "The beauty is in the making.": "सुंदरता बनाने की प्रक्रिया में है।",
  "Follow the material to understand the tools and techniques behind each craft.": "हर शिल्प की सामग्री, औज़ारों और तकनीकों को जानें।",
  "See the process": "प्रक्रिया देखें",
  "Discover Bihar · Places & journeys": "बिहार को जानें · स्थान और यात्राएँ",
  "Beyond the painted courtyard.": "चित्रित आँगन से आगे।",
  "Stay a little longer. Discover sacred landmarks, ancient learning and the hills beyond Bihar’s craft villages.": "कुछ समय और ठहरें। बिहार के शिल्प गाँवों से आगे पवित्र स्थलों, प्राचीन ज्ञान केंद्रों और पहाड़ियों को जानें।",
  ", Bihar": ", बिहार",
  "Explore": "जानें",
  "More places to discover": "घूमने की और जगहें",
  "Plan your journey with Bihar Tourism": "बिहार पर्यटन के साथ यात्रा की योजना बनाएँ",
  "Every line keeps": "हर रेखा सँजोती है",
  "a story alive.": "एक जीवंत कहानी।",
  "Find a craft that speaks to you, then discover the place behind it.": "अपने मन को छूने वाला शिल्प चुनें और उससे जुड़े स्थान को जानें।",
  "Browse the collections": "संग्रह देखें",
  "Discover another region": "दूसरे क्षेत्र को जानें",
  "Madhubani": "मधुबनी",
  "Darbhanga": "दरभंगा",
  "Muzaffarpur": "मुज़फ़्फ़रपुर",
  "Bhagalpur": "भागलपुर",
  "Patna": "पटना",
  "Gaya": "गया",
  "Madhubani Painting": "मधुबनी चित्रकला",
  "Sikki Grass Craft": "सिक्की घास शिल्प",
  "Sujani Embroidery": "सुजनी कढ़ाई",
  "Manjusha Art": "मंजूषा कला",
  "Tikuli Art": "टिकुली कला",
  "Bhagalpuri Tussar Silk": "भागलपुरी तसर रेशम",
  "Lac Bangles": "लाख की चूड़ियाँ",
  "Patharkatti Stone Craft": "पत्थरकट्टी पाषाण शिल्प",
  "Mithila Makhana": "मिथिला मखाना",
  "The wall came first": "पहले दीवार थी",
  "A drought that travelled": "सूखे से शुरू हुआ सफ़र",
  "Four hands, four styles": "चार हाथ, चार शैलियाँ",
  "What the pigments were": "रंग कहाँ से आते थे",
  "Mithila painting was never made to be sold.": "मिथिला चित्रकला की शुरुआत बिक्री के लिए नहीं हुई थी।",
  "In the 1960s a long drought pushed Mithila households toward any income they could find.": "1960 के दशक के लंबे सूखे ने मिथिला के परिवारों को आमदनी के नए साधन खोजने पर विवश किया।",
  "Mithila is not one style.": "मिथिला की चित्रकला किसी एक शैली तक सीमित नहीं है।",
  "The old palette came from the kitchen and the field: lamp-black soot for the outline, turmeric for yellow, kusum flower for red, indigo for blue, bel leaf for green, all bound with babul gum.": "पुराने रंग रसोई और खेतों से आते थे: रेखाओं के लिए दीये की कालिख, पीले के लिए हल्दी, लाल के लिए कुसुम के फूल, नीले के लिए नील और हरे के लिए बेल के पत्ते। इन्हें बबूल के गोंद से बाँधा जाता था।",
  "Rajgir": "राजगीर",
  "Nalanda": "नालंदा",
  "Bodh Gaya": "बोधगया",
  "Hills & sacred landscapes": "पहाड़ियाँ और पवित्र स्थल",
  "A place of awakening": "ज्ञान प्राप्ति की धरती",
  "Centuries of learning": "सदियों की ज्ञान परंपरा",
  "Discover the hilltop Vishwa Shanti Stupa and the Buddhist heritage of this ancient capital.": "पहाड़ी पर स्थित विश्व शांति स्तूप और इस प्राचीन राजधानी की बौद्ध विरासत को जानें।",
  "Spend time around the Mahabodhi Temple, the UNESCO-listed sanctuary associated with the Buddha’s enlightenment.": "बुद्ध के ज्ञान प्राप्ति स्थल से जुड़े यूनेस्को की सूची में शामिल महाबोधि मंदिर परिसर में समय बिताएँ।",
  "Follow Bihar’s long tradition of learning through the brick courtyards and remains of Nalanda Mahavihara.": "नालंदा महाविहार के ईंटों के आँगनों और अवशेषों के बीच बिहार की लंबी ज्ञान परंपरा को समझें।",
  "Vishwa Shanti Stupa · Venuvana · Griddhakuta": "विश्व शांति स्तूप · वेणुवन · गृद्धकूट",
  "Mahabodhi Temple · Bodhi Tree · Monasteries": "महाबोधि मंदिर · बोधिवृक्ष · मठ",
  "Mahavihara ruins · Archaeological heritage": "महाविहार के अवशेष · पुरातात्विक विरासत",
  "Vaishali": "वैशाली",
  "Kesaria Stupa": "केसरिया स्तूप",
  "Barabar Caves": "बराबर की गुफाएँ",
  "Jitwarpur & Ranti villages": "जितवारपुर और राँटी गाँव",
  "Vikramshila": "विक्रमशिला",
  "Patna riverfront": "पटना का नदी तट",
  "Punaura Dham, Sitamarhi": "पुनौरा धाम, सीतामढ़ी",
  "Editorial illustration of a painter at work in a Mithila-inspired courtyard": "मिथिला से प्रेरित आँगन में चित्र बनाती कलाकार का चित्रण",
  "Madhubani-inspired editorial illustration of paired fish, lotus flowers and patterned borders": "मधुबनी से प्रेरित दो मछलियों, कमल के फूलों और अलंकृत किनारों का चित्रण",
  "Editorial illustration of a golden coiled-grass basket with a fitted lid and red patterns": "सुनहरी घास से बनी ढक्कन वाली टोकरी और लाल अलंकरणों का चित्रण",
  "Illustrative Sujani-inspired stitched cloth with narrative embroidery": "कहानियों की कढ़ाई वाले सुजनी से प्रेरित वस्त्र का चित्रण",
  "Manjusha-inspired illustrative panel with angular figures, serpentine lines and pink, yellow and green colour": "मंजूषा से प्रेरित कोणीय आकृतियों, घुमावदार रेखाओं और गुलाबी, पीले व हरे रंगों वाला चित्रफलक",
  "Illustrative lacquered Tikuli-style round panels with fine bird and lotus designs": "लाख की परत वाले टिकुली शैली के गोल फलकों पर पक्षियों और कमल के बारीक रूपांकनों का चित्रण",
  "Illustrative golden Tussar-style cloth with a red woven border": "लाल बुनी किनारी वाले सुनहरे तसर शैली के वस्त्र का चित्रण",
  "Illustrative red lac bangles with small gold and mirror-like details": "सुनहरे और शीशे जैसे छोटे अलंकरणों वाली लाल लाख की चूड़ियों का चित्रण",
  "Illustrative black stone bowl and oil lamp inspired by Patharkatti carving": "पत्थरकट्टी नक्काशी से प्रेरित काले पत्थर के कटोरे और दीये का चित्रण",
  "Illustrative woven bowl filled with white popped makhana": "सफ़ेद फूले मखानों से भरे बुने पात्र का चित्रण"
};
export function hindi(source: string): string {
  const translated = biharHindi[source] ?? biharDetailsHindi[source] ?? navigationHindi[source] ?? homepageHindi[source];
  if (!translated && /[A-Za-z]/.test(source)) throw new Error(`Missing Bihar Hindi translation: ${source}`);
  return translated ?? source;
}
export function copy(source: string) { return <HomeText english={source} hindi={hindi(source)} />; }
export function copyList(items: string[], separator = ' · ') {
  return <HomeText english={items.join(separator)} hindi={items.map(hindi).join(separator)} />;
}

export function sentence(source: string, values: Record<string, string>) {
  const fill = (text: string, translated: boolean) => Object.entries(values).reduce((result, [key, value]) => result.replaceAll(`{${key}}`, translated ? hindi(value) : value), text);
  return <HomeText english={fill(source, false)} hindi={fill(hindi(source), true)} />;
}
