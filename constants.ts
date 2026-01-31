import {
  TrailPoint,
  BlogPost,
  LocalProduct,
  LocalBusiness,
  MountainPeak,
  Guide,
  MediaVideo,
  CulturalInsight,
  Accommodation,
  BiodiversityItem,
} from './types';

export const ROUTE_KATHMANDU_SILICHUNG: TrailPoint[] = [
  {
    day: 1,
    location: 'Kathmandu to Chakhewa',
    locationNe: 'काठमाडौंबाट चखेवा',
    elevation: 2351,
    distance: 0,
    description:
      'Start your journey with a direct drive from Kathmandu to Chakhewa, the gateway to the Mundum Trail.',
    descriptionNe:
      'काठमाडौंबाट सिधै चखेवा सम्मको सवारीबाट यात्रा सुरु हुन्छ, जुन मुन्धुम ट्रेलको प्रवेशद्वार हो।',
    image: '/images/kathmandu_golden_peak.png',
    highlights: ['Direct Entry', 'Gateway', 'Scenic Drive'],
    highlightsNe: ['सिधा प्रवेश', 'प्रवेशद्वार', 'मनमोहक सवारी'],
  },
  {
    day: 2,
    location: 'Chakhewa',
    locationNe: 'चखेवा',
    elevation: 2752,
    distance: 14,
    description:
      'Arrive at Chakhewa, the gateway to the ridges, where the true trail begins.',
    descriptionNe:
      'चखेवा पुग्दै, पर्वतमालाको प्रवेशद्वार जहाँबाट वास्तविक ट्रेल सुरु हुन्छ।',
    image: '/images/chakhewa_view.jpg',
    highlights: ['Everest Views', 'Alpine Meadows', 'Traditional Herders'],
    highlightsNe: ['सगरमाथा दृश्य', 'हिमाली मैदान', 'परम्परागत गोठालाहरू'],
  },
  {
    day: 3,
    location: 'Dhodre',
    locationNe: 'धोध्रे',
    elevation: 2752,
    distance: 21,
    description:
      'Traverse the rolling ridges to reach the beautiful village of Dhodre.',
    descriptionNe: 'मनोरम धोध्रे गाउँ पुग्नका लागि पहाडी चुचुराहरू पार गर्दै।',
    image: '/images/dhodre_village.jpg',
    highlights: ['Village Stay', 'Ridge Walking', 'Local Culture'],
    highlightsNe: ['पवित्र पोखरी', 'बादल वन', 'किरात सम्पदा'],
  },
  {
    day: 4,
    location: 'Maiyung',
    locationNe: 'मैयुङ',
    elevation: 3426,
    distance: 15,
    description:
      'The expansive meadows of Maiyung, known for grazing horses and panoramic mountain views.',
    descriptionNe:
      'मैयुङका विशाल घाँसे मैदानहरू, जहाँ चरिरहेका घोडाहरू र मनोरम हिमाली दृश्य देख्न सकिन्छ।',
    image: '/images/maiyung_camping.jpg',
    highlights: ['Grazing Horses', 'Vast Meadows', 'Mountain Panorama'],
    highlightsNe: ['उच्च चरन क्षेत्र', 'औषधीय जडीबुटी', 'विशाल क्षितिज'],
  },
  {
    day: 5,
    location: 'Rawadhap',
    locationNe: 'रवादप',
    elevation: 3426,
    distance: 12,
    description:
      'The highest sleeping point. Expansive meadows known for indigenous herbs and rare wildlife sightings.',
    descriptionNe:
      'सबैभन्दा उच्च सुत्ने बिन्दु। स्थानीय जडीबुटी र दुर्लभ वन्यजन्तुका लागि परिचित विशाल घाँसे मैदान।',
    image: '/images/rawadhap_peak.png',
    highlights: ['High Pastures', 'Medicinal Herbs', 'Vast Horizons'],
    highlightsNe: ['प्राचीन भन्ज्याङ', 'व्यापारिक इतिहास', 'बाक्लो जंगल'],
  },
  {
    day: 6,
    location: 'Salpa Pokhari',
    locationNe: 'साल्पा पोखरी',
    elevation: 3414,
    distance: 8,
    description:
      'The sacred Salpa Pokhari, a divine lake where four districts meet. A place of pilgrimage and immense spiritual energy.',
    descriptionNe:
      'पवित्र साल्पा पोखरी, एक दिव्य ताल जहाँ चार जिल्लाहरू जोडिन्छन्। तीर्थयात्रा र अपार आध्यात्मिक ऊर्जाको स्थल।',
    image: '/images/salpa_pokhari.jpg',
    highlights: ['Sacred Lake', 'Pilgrimage Site', 'Spiritual Energy'],
    highlightsNe: ['विश्वको छानो', 'आध्यात्मिक शिखर', 'चुचुरोको मनोरम दृश्य'],
  },
  {
    day: 7,
    location: 'Silichung Peak',
    locationNe: 'सिलिचुङ चुचुरो',
    elevation: 4155,
    distance: 4,
    description:
      "The spiritual pinnacle. Silichung Peak offers a breathtaking 360-degree view of the world's highest mountains.",
    descriptionNe:
      'आध्यात्मिक शिखर। सिलिचुङ चुचुरोले विश्वका सर्वोच्च हिमालहरूको ३६० डिग्री दृश्य प्रदान गर्दछ।',
    image: '/images/silichung_peak.jpg',
    highlights: ["World's Roof", 'Spiritual Summit', 'Peak Panorama'],
    highlightsNe: ['विश्वको छानो', 'आध्यात्मिक शिखर', 'चुचुरोको मनोरम दृश्य'],
  },
];

export const ROUTE_TAWABHANJYANG_SILICHUNG: TrailPoint[] = [
  {
    day: 1,
    location: 'Tawabhanjyang',
    locationNe: 'तावाभञ्याङ',
    elevation: 2500,
    distance: 0,
    description:
      'The journey to the actual starting point of Mundum Trail at Tawabhanjyang.',
    descriptionNe:
      'मुन्धुम ट्रेलको वास्तविक सुरुवाती बिन्दु तावाभञ्याङ सम्मको यात्रा।',
    image: '/images/tawabhanjyang_pond.jpg',
    highlights: ['Original Start', 'Bhojpur Boundary', 'Scenic Drive'],
    highlightsNe: ['वास्तविक सुरुवात', 'भोजपुर सीमा', 'मनमोहक सवारी'],
  },
  {
    day: 2,
    location: 'Temke',
    locationNe: 'टेम्के',
    elevation: 3010,
    distance: 12,
    description: 'Trek to the majestic Temke Peak, offering panoramic views.',
    descriptionNe: 'मनोरम दृश्यहरूका साथ भव्य टेम्के शिखरसम्मको पदयात्रा।',
    image: '/images/temke_tower.png',
    highlights: ['Temke Peak', 'Panoramic Views', 'High Ridge'],
    highlightsNe: ['टेम्के शिखर', 'मनोरम दृश्य', 'उच्च पर्वतमाला'],
  },
  {
    day: 3,
    location: 'Chakhewa',
    locationNe: 'चखेवा',
    elevation: 2351,
    distance: 14,
    description:
      'Descend from the heights of Temke to the transit point of Chakhewa.',
    descriptionNe: 'टेम्केको उचाइबाट चखेवाको ट्रान्जिट बिन्दुसम्मको यात्रा।',
    image: '/images/chakhewa_view.jpg',
    highlights: ['Cultural Transit', 'Rhododendron Trails', 'Village Views'],
    highlightsNe: ['सांस्कृतिक ट्रान्जिट', 'गुराँस मार्ग', 'गाउँको दृश्य'],
  },
  {
    day: 4,
    location: 'Dhodre',
    locationNe: 'धोध्रे',
    elevation: 2752,
    distance: 21,
    description:
      'Continue the journey from Chakhewa to the scenic ridges of Dhodre.',
    descriptionNe:
      'चखेवाबाट धोध्रेको मनोरम पहाडी चुचुराहरूतर्फको यात्रा जारी राख्दै।',
    image: '/images/dhodre_village.jpg',
    highlights: ['Ridge Views', 'Village Life', 'Mountain Air'],
    highlightsNe: ['हिमाली मैदान', 'सगरमाथा दृश्य', 'उच्च पर्वतमाला'],
  },
  {
    day: 5,
    location: 'Maiyung (Hanspokhari)',
    locationNe: 'मैयुङ (हंसपोखरी)',
    elevation: 3122,
    distance: 10,
    description:
      'Reaching the sacred Hanspokhari, a site of deep significance.',
    descriptionNe: 'पवित्र हंसपोखरी पुग्दै, एक गहिरो महत्वको स्थल।',
    image: '/images/hanspokhari_lake.jpg',
    highlights: ['Sacred Lake', 'Kirat Heritage', 'Cloud Forest'],
    highlightsNe: ['पवित्र पोखरी', 'किरात सम्पदा', 'बादल वन'],
  },
  {
    day: 6,
    location: 'Maiyung',
    locationNe: 'मैयुङ',
    elevation: 3426,
    distance: 15,
    description:
      'Experience the highland pastures of Maiyung with wild horses and crystal clear views.',
    descriptionNe:
      'मैयुङका उच्च चरन क्षेत्रहरूको अनुभव, जहाँ जङ्गली घोडाहरू र छर्लङ्ग दृश्यहरू देख्न सकिन्छ।',
    image: '/images/maiyung_camping.jpg',
    highlights: ['Wild Horses', 'Cloud Lines', 'Mountain Air'],
    highlightsNe: ['उच्च चरन क्षेत्र', 'औषधीय जडीबुटी', 'विशाल क्षितिज'],
  },
  {
    day: 7,
    location: 'Rawadhap',
    locationNe: 'रवादप',
    elevation: 3426,
    distance: 12,
    description:
      'Passing through the ancient trade route towards the high plateau of Rawadhap.',
    descriptionNe: 'रवादपको उच्च पठार तर्फ प्राचीन व्यापारिक मार्ग हुँदै।',
    image: '/images/rawadhap_peak.png',
    highlights: ['Ancient Pass', 'Trade History', 'Dense Forests'],
    highlightsNe: ['प्राचीन भन्ज्याङ', 'व्यापारिक इतिहास', 'बाक्लो जंगल'],
  },
  {
    day: 8,
    location: 'Salpa Pokhari',
    locationNe: 'साल्पा पोखरी',
    elevation: 3414,
    distance: 8,
    description:
      'The emerald waters of Salpa Pokhari, where nature and spirituality blend. The last transition before the final summit.',
    descriptionNe:
      'साल्पा पोखरीको हरियो पानी, जहाँ प्रकृति र आध्यात्मिकता मिसिन्छन्। अन्तिम शिखर आरोहण अघिको अन्तिम ट्रान्जिट।',
    image: '/images/salpa_pokhari.jpg',
    highlights: ['Emerald Lake', 'Sacred Waters', 'Final Base'],
    highlightsNe: ['कलेजी ताल', 'पवित्र पानी', 'अन्तिम आधार'],
  },
  {
    day: 9,
    location: 'Silichung Peak',
    locationNe: 'सिलिचुङ चुचुरो',
    elevation: 4155,
    distance: 4,
    description:
      "The spiritual pinnacle. Silichung Peak offers a breathtaking 360-degree view of the world's highest mountains.",
    descriptionNe:
      'आध्यात्मिक शिखर। सिलिचुङ चुचुरोले विश्वका सर्वोच्च हिमालहरूको ३६० डिग्री दृश्य प्रदान गर्दछ।',
    image: '/images/silichung_peak.jpg',
    highlights: ["World's Roof", 'Spiritual Summit', 'Peak Panorama'],
    highlightsNe: ['विश्वको छानो', 'आध्यात्मिक शिखर', 'चुचुरोको मनोरम दृश्य'],
  },
];

export const MUNDUM_TRAIL_DATA: TrailPoint[] = ROUTE_TAWABHANJYANG_SILICHUNG;

export const LOCAL_PRODUCTS: LocalProduct[] = [
  {
    name: 'Bhojpure Rudraksha',
    nameNe: 'भोजपुरे रुद्राक्ष',
    category: 'Sacred Beads',
    categoryNe: 'पवित्र माला',
    description:
      'Bhojpur is world-famous for the highest quality Rudraksha beads, used in spiritual practices and highly valued globally.',
    descriptionNe:
      'भोजपुर उच्च गुणस्तरको रुद्राक्षका लागि विश्वप्रसिद्ध छ, जुन आध्यात्मिक अभ्यासमा प्रयोग गरिन्छ।',
    image: '/images/rudraksha_bhojpur.jpg',
  },
  {
    name: 'Yarsagumba (Cordyceps)',
    nameNe: 'यार्सागुम्बा',
    category: 'Medicinal Herb',
    categoryNe: 'औषधीय जडीबुटी',
    description:
      "The 'Himalayan Gold', a rare fungus-caterpillar fusion prized for its medicinal properties, found in the high pastures of Mundum.",
    descriptionNe:
      'मुन्धुमको उच्च खर्कमा पाइने दुर्लभ र बहुमूल्य औषधीय जडीबुटी।',
    image: '/images/yarsagumba_natural.png',
  },
  {
    name: 'Bhojpure Khukuri',
    nameNe: 'भोजपुरे खुकुरी',
    category: 'Traditional Craft',
    categoryNe: 'परम्परागत शिल्प',
    description:
      'The legendary Gurkha knife, hand-forged by local maestros in Bhojpur. Known for its distinct balance and superior craftsmanship.',
    descriptionNe:
      'भोजपुरका स्थानीय कालिगढहरूद्वारा हातले बनाइएको पौराणिक गोर्खा चक्कु, जुन यसको सन्तुलन र शिल्पका लागि चिनिन्छ।',
    image: '/images/khukuri_bhojpur.png',
  },
  {
    name: 'Kirat Allo Fabric',
    nameNe: 'किरात अल्लो कपडा',
    category: 'Natural Fiber',
    categoryNe: 'प्राकृतिक रेशा',
    description:
      'Hand-woven fabric made from Himalayan giant nettle (Allo). Durable, sustainable, and deeply rooted in Kirat weaving traditions.',
    descriptionNe:
      'हिमाली अल्लोबाट हातले बुनिएको कपडा। दिगो र किरात बुनाइ परम्परामा आधारित।',
    image: '/images/allo_fabric.png',
  },
  {
    name: 'Wild Himalayan Honey',
    nameNe: 'जङ्गली हिमाली मह',
    category: 'Organic Food',
    categoryNe: 'जैविक खाना',
    description:
      'Pure, medicinal honey harvested from the high-altitude cliffs of the Mundum Trail. Known for its unique flavor and healing properties.',
    descriptionNe: 'मुन्धुम ट्रेलको उच्च पहाडी भिरबाट संकलन गरिएको शुद्ध मह।',
    image: '/images/himalayan_honey.jpg',
  },
  {
    name: 'Highland Organic Tea',
    nameNe: 'हिमाली प्राङ्गारिक चिया',
    category: 'Beverage',
    categoryNe: 'पेय पदार्थ',
    description:
      'Exquisite tea leaves grown in the mist-covered gardens of the Kirat ridges, offering a delicate and aromatic experience.',
    descriptionNe:
      'किरात पर्वतमालाको कुहिरोले ढाकिएका बगैंचाहरूमा उब्जाउ गरिएको उत्कृष्ट चिया।',
    image: '/images/himalayan_tea.jpg',
  },
];

export const ACCOMMODATIONS: Accommodation[] = [
  {
    id: '1',
    name: 'Diktel Grand Hotel',
    nameNe: 'दिक्तेल ग्रान्ड होटल',
    type: 'hotel',
    location: 'Diktel Bazaar',
    locationNe: 'दिक्तेल बजार',
    description:
      'A modern hotel offering premium comfort and local hospitality at the gateway of the Mundum Trail.',
    descriptionNe:
      'मुन्धुम ट्रेलको प्रवेशद्वारमा प्रिमियम आराम र स्थानीय आतिथ्य प्रदान गर्ने एक आधुनिक होटल।',
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop',
    priceRange: '$30 - $60',
    priceRangeNe: 'रु ४,००० - रु ८,०००',
    amenities: ['Hot Shower', 'WiFi', 'Local Cuisine', 'Attached Bath'],
    amenitiesNe: ['तातो पानी', 'वाइफाइ', 'स्थानीय खाना', 'संलग्न स्नानघर'],
    gallery: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=2070&auto=format&fit=crop',
    ],
    detailedDescription:
      'Diktel Grand Hotel is the premier hospitality destination in Diktel Bazaar. Offering a mix of modern amenities and traditional Kirat warmth, it serves as the perfect base for your Mundum Trail adventure. Our rooms are designed for maximum comfort after a long day of travel, and our restaurant serves the finest local and international cuisine.',
    detailedDescriptionNe:
      'दिक्तेल ग्रान्ड होटल दिक्तेल बजारको प्रमुख आतिथ्य गन्तव्य हो। आधुनिक सुविधाहरू र परम्परागत किरात न्यानोपनको मिश्रण प्रदान गर्दै, यसले तपाईंको मुन्धुम ट्रेल साहसिक कार्यको लागि उत्तम आधारको रूपमा काम गर्दछ। हाम्रा कोठाहरू लामो यात्रा पछि अधिकतम आरामको लागि डिजाइन गरिएका छन्, र हाम्रो रेस्टुरेन्टले उत्कृष्ट स्थानीय र अन्तर्राष्ट्रिय खानाहरू पस्कन्छ।',
    coordinates: { lat: 27.2144, lng: 86.7894 },
  },
  {
    id: '2',
    name: 'Maiyung Community Homestay',
    nameNe: 'मैयुङ सामुदायिक होमस्टे',
    type: 'homestay',
    location: 'Hanspokhari area',
    locationNe: 'हंसपोखरी क्षेत्र',
    description:
      'Experience authentic Kirat lifestyle by staying with local families. Enjoy traditional meals and warm hospitality.',
    descriptionNe:
      'स्थानीय परिवारहरूसँग बसेर वास्तविक किरात जीवनशैलीको अनुभव गर्नुहोस्। परम्परागत खाना र न्यानो आतिथ्यको आनन्द लिनुहोस्।',
    image:
      'https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?q=80&w=2070&auto=format&fit=crop',
    priceRange: '$15 - $25',
    priceRangeNe: 'रु २,००० - रु ३,५००',
    amenities: ['Organic Food', 'Cultural Night', 'Guide Services'],
    amenitiesNe: ['प्राङ्गारिक खाना', 'सांस्कृतिक साँझ', 'गाइड सेवा'],
    gallery: [
      'https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2070&auto=format&fit=crop',
    ],
    detailedDescription:
      'Nestled near the sacred Hanspokhari, this community homestay offers an unparalleled opportunity to live with a Kirat family. Participate in daily farm activities, learn traditional cooking, and listen to ancient legends by the fireside. Every stay directly supports the local community and preserves our cultural heritage.',
    detailedDescriptionNe:
      'पवित्र हंसपोखरी नजिकै अवस्थित, यो सामुदायिक होमस्टेले किरात परिवारसँग बस्ने अनुपम अवसर प्रदान गर्दछ। दैनिक कृषि गतिविधिहरूमा भाग लिनुहोस्, परम्परागत खाना पकाउन सिक्नुहोस्, र आगोको छेउमा बसेर प्राचीन लोककथाहरू सुन्नुहोस्। हरेक बसाईले सिधै स्थानीय समुदायलाई सहयोग पुर्याउँछ र हाम्रो सांस्कृतिक सम्पदालाई संरक्षण गर्दछ।',
    coordinates: { lat: 27.2589, lng: 86.8924 },
  },
  {
    id: '3',
    name: 'Rawadhap Gothstay',
    nameNe: 'रवादप गोठस्टे',
    type: 'gothstay',
    location: 'Rawadhap High Pastures',
    locationNe: 'रवादप उच्च खर्क',
    description:
      "A rugged and authentic mountain experience staying in traditional sheepherders' huts (Goths) under the stars.",
    descriptionNe:
      'ताराहरूमुनि परम्परागत भेडीगोठहरूमा बसेर वास्तविक हिमाली अनुभव लिनुहोस्।',
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop',
    priceRange: '$10 - $15',
    priceRangeNe: 'रु १,२०० - रु २,०००',
    amenities: ['Sleeping Bags', 'Campfire', 'Star Gazing', 'Authentic Herbs'],
    amenitiesNe: [
      'स्लिपिङ ब्याग',
      'क्याम्प फायर',
      'तारा अवलोकन',
      'स्थानीय जडीबुटी',
    ],
    gallery: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1444464666168-49d633b86747?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=2070&auto=format&fit=crop',
    ],
    detailedDescription:
      'For the true adventurer, the Rawadhap Gothstay provides an authentic experience of the high-altitude herder life. Stay in "Goths"—traditional stone and wood huts used by shepherds for centuries. Experience the vast silence of the Himalayas, witness ancient herding practices, and view the milky way with incredible clarity.',
    detailedDescriptionNe:
      'वास्तविक साहसीहरूका लागि, रवादप गोठस्टेले उच्च उचाइको गोठाला जीवनको वास्तविक अनुभव प्रदान गर्दछ। शताब्दीयौंदेखि गोठालाहरूले प्रयोग गर्ने परम्परागत ढुङ्गा र काठका झुपडीहरू "गोठ" मा बस्नुहोस्। हिमालयको विशाल मौनताको अनुभव गर्नुहोस्, प्राचीन गोठाला अभ्यासहरूको साक्षी बन्नुहोस्, र अविश्वसनीय स्पष्टताका साथ आकाशगङ्गा अवलोकन गर्नुहोस्।',
    coordinates: { lat: 27.3122, lng: 86.9455 },
  },
];

export const LOCAL_BUSINESSES: LocalBusiness[] = [
  {
    type: 'Community Tea Houses',
    typeNe: 'सामुदायिक चिया घरहरू',
    desc: 'Family-run lodges offering warm hearths and traditional meals along the ridge.',
    descNe:
      'परिवारद्वारा संचालित लजहरू जसले पहाडमा न्यानो र परम्परागत खाना प्रदान गर्दछ।',
    perks: ['Authentic Food', 'Local Stories', 'Sustainable Tourism'],
    perksNe: ['मौलिक खाना', 'स्थानीय कथाहरू', 'दिगो पर्यटन'],
  },
];

export const MOUNTAIN_PEAKS: MountainPeak[] = [
  {
    name: 'Mt. Everest',
    nameNe: 'सगरमाथा',
    elevation: 8848,
    image: '/images/mt_everest_peak.jpg',
    viewpoint: 'Silichung Peak',
    viewpointNe: 'सिलिचुङ चुचुरो',
    bestTime: 'Sunrise (Golden Peak)',
    bestTimeNe: 'सूर्योदय (सुनौलो चुचुरो)',
    description:
      "The world's highest peak, dominating the northern skyline as a massive pyramid of snow and ice.",
    descriptionNe:
      'विश्वको सर्वोच्च शिखर, जुन हिउँ र बरफको विशाल पिरामिडको रूपमा उत्तरी क्षितिजमा देखिन्छ।',
    pos: { x: 45, y: 30 },
  },
  {
    name: 'Mt. Makalu',
    nameNe: 'मकालु',
    elevation: 8485,
    image: '/images/mt_makalu_peak.jpg',
    viewpoint: 'Maiyung Danda',
    viewpointNe: 'मैयुङ डाँडा',
    bestTime: 'Crystal Clear Mornings',
    bestTimeNe: 'सफा बिहान',
    description:
      'Distinctive for its pyramid shape, Makalu is the fifth highest mountain in the world.',
    descriptionNe:
      'यसको पिरामिड आकारका लागि विशिष्ट, मकालु विश्वको पाँचौं अग्लो हिमाल हो।',
    pos: { x: 60, y: 35 },
  },
  {
    name: 'Mt. Kanchenjunga',
    nameNe: 'कञ्चनजङ्घा',
    elevation: 8586,
    image: '/images/mt_kanchenjunga_peak.jpg',
    viewpoint: 'Temke Danda',
    viewpointNe: 'टेम्के डाँडा',
    bestTime: 'Late Autumn',
    bestTimeNe: 'ढिलो शरद ऋतु',
    description:
      "The 'Five Treasures of Snow', Kanchenjunga is a massive massif rising on the eastern border.",
    descriptionNe:
      'हिउँका पाँच खजाना, कञ्चनजङ्घा पूर्वी सीमामा अवस्थित एक विशाल पर्वतमाला हो।',
    pos: { x: 80, y: 40 },
  },
];

export const TREKKING_VISITOR_STATS = {
  yearlyAverage: 1450,
  growthPotential: 320,
  totalRevenueProjected: '4.2M',
  monthly: [
    { month: 'Jan', count: 45 },
    { month: 'Feb', count: 52 },
    { month: 'Mar', count: 180 },
    { month: 'Apr', count: 240 },
    { month: 'May', count: 120 },
    { month: 'Jun', count: 30 },
    { month: 'Jul', count: 25 },
    { month: 'Aug', count: 40 },
    { month: 'Sep', count: 210 },
    { month: 'Oct', count: 320 },
    { month: 'Nov', count: 160 },
    { month: 'Dec', count: 65 },
  ],
  demographics: [
    { name: 'Domestic', value: 65, color: '#d97706' },
    { name: 'International', value: 25, color: '#10b981' },
    { name: 'Regional', value: 10, color: '#3b82f6' },
  ],
};

export const MEDIA_GALLERY = [
  {
    type: 'video',
    thumbnail: '/images/hero_summit.jpg',
    title: 'The Mist of Mundum',
    titleNe: 'मुन्धुमको कुहिरो',
    location: 'Silichung',
    locationNe: 'सिलिचुङ',
  },
  {
    type: 'photo',
    thumbnail: '/images/hanspokhari_mystic.jpg',
    title: 'The Mystic Hanspokhari',
    titleNe: 'रहस्यमयी हंसपोखरी',
    location: 'Hanspokhari',
    locationNe: 'हंसपोखरी',
  },
  {
    type: 'photo',
    thumbnail: '/images/gallery_23.jpg',
    title: 'Kirat Rituals',
    titleNe: 'किरात अनुष्ठान',
    location: 'Chakhewa',
    locationNe: 'चखेवा',
  },
  {
    type: 'photo',
    thumbnail: '/images/salpapokhari.jpg',
    title: 'Sacred Salpapokhari',
    titleNe: 'पवित्र साल्पापोखरी',
    location: 'Salpa Pass',
    locationNe: 'साल्पा भन्ज्याङ',
  },
  {
    type: 'photo',
    thumbnail: '/images/mountain_horses.jpg',
    title: 'Highland Horses',
    titleNe: 'हिमाली घोडाहरू',
    location: 'Mundum Trail',
    locationNe: 'मुन्धुम ट्रेल',
  },
  {
    type: 'photo',
    thumbnail: '/images/mundum_trail_sign.png',
    title: 'The Gateway to Mundum',
    titleNe: 'मुन्धुम ट्रेलको प्रवेशद्वार',
    location: 'Trailhead',
    locationNe: 'ट्रेलको सुरुवात',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Silent Rituals of Silichung',
    titleNe: 'सिलिचुङका मौन अनुष्ठानहरू',
    excerpt:
      'Exploring the deep spiritual connection between the Kirat people and their sacred peaks.',
    excerptNe:
      'किरात समुदाय र उनीहरूका पवित्र शिखरहरू बीचको गहिरो आध्यात्मिक सम्बन्धको खोजी।',
    date: 'March 15, 2024',
    dateNe: 'चैत १, २०८०',
    author: 'Pasang Rai',
    authorNe: 'पासाङ राई',
    category: 'Culture',
    categoryNe: 'संस्कृति',
    image: '/images/gallery_11.jpg',
    slug: 'silent-rituals-silichung',
  },
  {
    id: '2',
    title: 'Conservation on the Ridge',
    titleNe: 'पर्वतमालामा संरक्षण',
    excerpt:
      'How community-led tourism is preserving the rare biodiversity of the Mundum Trail.',
    excerptNe:
      'सामुदायिक नेतृत्वको पर्यटनले कसरी मुन्धुम ट्रेलको दुर्लभ जैविक विविधतालाई संरक्षण गरिरहेको छ।',
    date: 'April 02, 2024',
    dateNe: 'चैत २०, २०८०',
    author: 'Sunita Limbu',
    authorNe: 'सुनीता लिम्बु',
    category: 'Conservation',
    categoryNe: 'संरक्षण',
    image: '/images/gallery_2.png',
    slug: 'conservation-ridge',
  },
  {
    id: '3',
    title: 'The Ancient Routes of Kirat',
    titleNe: 'किरातका प्राचीन मार्गहरू',
    excerpt:
      'Tracing the historical migration paths of the Kirat ancestors through the high mountain passes.',
    excerptNe:
      'उच्च पर्वतीय भन्ज्याङहरू मार्फत किराती पुर्खाहरूको ऐतिहासिक बसाइँसराइ मार्गहरूको पहिचान।',
    date: 'May 10, 2024',
    dateNe: 'वैशाख २८, २०८१',
    author: 'Dhiren Rai',
    authorNe: 'धीरेन राई',
    category: 'History',
    categoryNe: 'इतिहास',
    image: '/images/gallery_17.jpg',
    slug: 'ancient-kirat-routes',
  },
  {
    id: '4',
    title: 'Medicinal Herbs of Salpa Pass',
    titleNe: 'साल्पा भन्ज्याङका जडिबुटीहरू',
    excerpt:
      'The traditional knowledge of local healers and the hidden botanical treasures of the high ridges.',
    excerptNe:
      'स्थानीय धामीहरूको परम्परागत ज्ञान र उच्च पर्वतमालाका लुकेका वनस्पति खजानाहरू।',
    date: 'June 05, 2024',
    dateNe: 'जेठ २३, २०८१',
    author: 'Maya Khaling',
    authorNe: 'माया खालिङ',
    category: 'Nature',
    categoryNe: 'प्रकृति',
    image: '/images/gallery_5.png',
    slug: 'medicinal-herbs-salpa',
  },
  {
    id: '5',
    title: 'The Soul of Sakela',
    titleNe: 'साकेलाको आत्मा',
    excerpt:
      'Witnessing the vibrant spring festival where the community dances in rhythm with nature.',
    excerptNe:
      'जीवन्त वसन्त उत्सवको अनुभव जहाँ समुदायले प्रकृतिसँग लय मिलाएर नृत्य गर्छन्।',
    date: 'May 22, 2024',
    dateNe: 'जेठ ९, २०८१',
    author: 'Ramesh Rai',
    authorNe: 'रमेश राई',
    category: 'Festival',
    categoryNe: 'चाडपर्व',
    image: '/images/gallery_23.jpg',
    slug: 'soul-of-sakela',
  },
];

export const GUIDES: Guide[] = [
  {
    id: '1',
    name: 'Suman Rai',
    nameNe: 'सुमन राई',
    specialty: 'High Altitude & Legends',
    specialtyNe: 'उच्च उचाइ र लोककथाहरू',
    experience: '12 Years',
    experienceNe: '१२ वर्ष',
    languages: ['English', 'Nepali', 'Kirat'],
    languagesNe: ['अंग्रेजी', 'नेपाली', 'किरात'],
    image:
      'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=2080&auto=format&fit=crop',
    bio: 'Born and raised in the shadow of Silichung, Suman knows every stone and story of the Mundum Trail.',
    bioNe:
      'सिलिचुङको फेदमा हुर्किएका सुमनलाई मुन्धुम ट्रेलको प्रत्येक ढुङ्गा र कथाको बारेमा थाहा छ।',
    rating: 4.9,
    reviews: 124,
  },
  {
    id: '2',
    name: 'Lhakpa Sherpa',
    nameNe: 'ल्हाक्पा शेर्पा',
    specialty: 'Technical Climbing & Safety',
    specialtyNe: 'प्राविधिक आरोहण र सुरक्षा',
    experience: '8 Years',
    experienceNe: '८ वर्ष',
    languages: ['English', 'Nepali', 'Sherpa'],
    languagesNe: ['अंग्रेजी', 'नेपाली', 'शेर्पा'],
    image:
      'https://images.unsplash.com/photo-1548142813-c348350df52b?q=80&w=2070&auto=format&fit=crop',
    bio: 'A certified mountain guide focused on safety and technical excellence during high-altitude treks.',
    bioNe:
      'उच्च उचाइको पदयात्रामा सुरक्षा र प्राविधिक उत्कृष्टतामा ध्यान केन्द्रित गर्ने प्रमाणित पहाडी गाइड।',
    rating: 4.8,
    reviews: 98,
  },
];

export const GALLERY_IMAGES = [
  {
    url: '/images/hero_summit.jpg',
    category: 'landscapes',
    caption: 'The rolling hills of Mundum Trail',
    captionNe: 'मुन्धुम ट्रेलका पहाडहरू',
  },
  {
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop',
    category: 'culture',
    caption: 'Sacred rituals at Hanspokhari',
    captionNe: 'हंसपोखरीमा पवित्र अनुष्ठान',
  },
  {
    url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=2070&auto=format&fit=crop',
    category: 'people',
    caption: 'Local Kirat elder',
    captionNe: 'स्थानीय किरात पुर्खा',
  },
  {
    url: 'https://images.unsplash.com/photo-1585016495481-91613a3ab1bc?q=80&w=2071&auto=format&fit=crop',
    category: 'wildlife',
    caption: 'Rare high-altitude birds',
    captionNe: 'दुर्लभ उच्च उचाइका चराहरू',
  },
  {
    url: '/images/gallery_1.jpg',
    category: 'landscapes',
    caption: 'Mundum Trail Landscape',
    captionNe: 'मुन्धुम ट्रेल भूदृश्य',
  },
  {
    url: '/images/gallery_2.png',
    category: 'landscapes',
    caption: 'Scenic View',
    captionNe: 'मनोरम दृश्य',
  },
  {
    url: '/images/gallery_3.jpg',
    category: 'landscapes',
    caption: 'Trail Highlights',
    captionNe: 'ट्रेलको विशेषताहरू',
  },
  {
    url: '/images/gallery_4.jpg',
    category: 'nature',
    caption: 'Nature at its Best',
    captionNe: 'प्रकृति उत्कृष्ट रूपमा',
  },
  {
    url: '/images/gallery_5.png',
    category: 'nature',
    caption: 'Serene Environment',
    captionNe: 'शान्त वातावरण',
  },
  {
    url: '/images/gallery_6.jpg',
    category: 'culture',
    caption: 'Sacred Site',
    captionNe: 'पवित्र स्थल',
  },
  {
    url: '/images/gallery_7.jpg',
    category: 'landscapes',
    caption: 'High Altitude Lake',
    captionNe: 'उच्च पर्वतीय ताल',
  },
  {
    url: '/images/gallery_8.jpg',
    category: 'landscapes',
    caption: 'Mountain Ridge View',
    captionNe: 'पहाडी धरातल',
  },
  {
    url: '/images/gallery_9.jpg',
    category: 'landscapes',
    caption: 'Grazing Horses',
    captionNe: 'खर्कमा घोडा',
  },
  {
    url: '/images/gallery_10.jpg',
    category: 'culture',
    caption: 'Traditional Settlement',
    captionNe: 'परम्परागत बस्ती',
  },
  {
    url: '/images/gallery_11.jpg',
    category: 'culture',
    caption: 'Kirat Statues',
    captionNe: 'किरात मूर्तिहरू',
  },
  {
    url: '/images/gallery_12.jpg',
    category: 'culture',
    caption: 'Trail Station',
    captionNe: 'ट्रेल स्टेशन',
  },
  {
    url: '/images/gallery_13.jpg',
    category: 'landscapes',
    caption: 'Alpine Pastures',
    captionNe: 'हिमाली चरन',
  },
  {
    url: '/images/gallery_14.jpg',
    category: 'landscapes',
    caption: 'Summit Path',
    captionNe: 'शिखर मार्ग',
  },
  {
    url: '/images/gallery_15.jpg',
    category: 'landscapes',
    caption: 'Above the Clouds',
    captionNe: 'बादल माथि',
  },
  {
    url: '/images/mt_everest.jpg',
    category: 'landscapes',
    caption: 'Mt Everest',
    captionNe: 'सगरमाथा',
  },
  {
    url: '/images/gallery_17.jpg',
    category: 'landscapes',
    caption: 'Welcome to Mundum Trail',
    captionNe: 'मुन्धुम ट्रेलमा स्वागत छ',
  },
  {
    url: '/images/gallery_18.jpg',
    category: 'landscapes',
    caption: 'Pack Animals on the Trail',
    captionNe: 'ट्रेलमा भारी बोक्ने जनावरहरू',
  },
  {
    url: '/images/gallery_19.jpg',
    category: 'landscapes',
    caption: 'High Ridge Path',
    captionNe: 'उच्च पहाडी मार्ग',
  },
  {
    url: '/images/gallery_20.jpg',
    category: 'landscapes',
    caption: 'Stone Steps through Forest',
    captionNe: 'जंगलमा ढुङ्गाको सिँढी',
  },
  {
    url: '/images/gallery_21.jpg',
    category: 'landscapes',
    caption: 'Silichung Summit View',
    captionNe: 'सिलिचुङ चुचुरो दृश्य',
  },
  {
    url: '/images/gallery_22.jpg',
    category: 'culture',
    caption: 'Silichung Landmark',
    captionNe: 'सिलिचुङ चिन्ह',
  },
  {
    url: '/images/gallery_23.jpg',
    category: 'culture',
    caption: 'Religious Offering at Peak',
    captionNe: 'शिखरमा धार्मिक अर्पण',
  },
  {
    url: '/images/gallery_24.jpg',
    category: 'landscapes',
    caption: 'Misty Lake Morning',
    captionNe: 'कुहिरो लागेको तालको बिहानी',
  },
  {
    url: '/images/gallery_25.jpg',
    category: 'landscapes',
    caption: 'Mountainscape Horizon',
    captionNe: 'पहाडी क्षितिज',
  },
  {
    url: '/images/gallery_26.jpg',
    category: 'culture',
    caption: 'Sacred Peak Offerings',
    captionNe: 'पवित्र शिखर अर्पण',
  },
  {
    url: '/images/gallery_27.jpg',
    category: 'landscapes',
    caption: 'Misty Mountain Pond',
    captionNe: 'कुहिरो लागेको पहाडी पोखरी',
  },
  {
    url: '/images/gallery_28.jpg',
    category: 'landscapes',
    caption: 'Pack Horse on Trail',
    captionNe: 'ट्रेलमा भारी बोक्ने घोडा',
  },
  {
    url: '/images/gallery_29.jpg',
    category: 'landscapes',
    caption: 'Vista Above Clouds',
    captionNe: 'बादल माथिको दृश्य',
  },
  {
    url: '/images/gallery_30.jpg',
    category: 'culture',
    caption: 'Sacred Statues at Summit',
    captionNe: 'शिखरका पवित्र मूर्तिहरू',
  },
];

export const PERMIT_INFO = [
  {
    title: 'TIMS Card',
    titleNe: 'टिम्स कार्ड',
    description:
      "Trekkers' Information Management System card is mandatory for all trekkers in Nepal.",
    descriptionNe: 'नेपालका सबै पदयात्रीहरूका लागि टिम्स कार्ड अनिवार्य छ।',
    cost: 'NRs. 2000 per person',
    costNe: 'रु २,००० प्रति व्यक्ति',
    docs: ['Passport Copy', 'Passport Photos', 'Insurance Details'],
    docsNe: ['राहदानीको प्रतिलिपि', 'राहदानी साइजको फोटो', 'बीमा विवरण'],
  },
  {
    title: 'Mundum Trail Local Permit',
    titleNe: 'मुन्धुम ट्रेल स्थानीय अनुमति',
    description:
      'A local entry permit issued by the Rural Municipality to support trail maintenance and development.',
    descriptionNe:
      'गाउँपालिकाद्वारा ट्रेल मर्मत र विकासमा सहयोग पुर्याउन जारी गरिएको स्थानीय प्रवेश अनुमति।',
    cost: 'NRs. 1000 per person',
    costNe: 'रु १,००० प्रति व्यक्ति',
    docs: ['Valid ID Token'],
    docsNe: ['वैध परिचय टोकन'],
  },
];

export const TRAIL_BIODIVERSITY: BiodiversityItem[] = [
  {
    id: '1',
    name: 'Red Panda',
    nameNe: 'रातो हाब्रे',
    scientificName: 'Ailurus fulgens',
    type: 'fauna',
    description:
      'A shy and enigmatic creature of the high-altitude bamboo forests. The Mundum Trail provides one of the last remaining pristine habitats for this endangered species.',
    descriptionNe:
      'उच्च उचाइका बाँसका जंगलहरूमा पाइने एक लजालु र रहस्यमयी प्राणी। मुन्धुम ट्रेलले यस संकटापन्न प्रजातिको लागि अन्तिम बाँकी रहेका वासस्थानहरू मध्ये एक प्रदान गर्दछ।',
    image: '/images/red_panda.png',
    habitat: 'Bamboo thickets above 2800m',
    habitatNe: '२८०० मिटर माथिका बाँसका झाडीहरू',
  },
  {
    id: '2',
    name: 'Himalayan Monal',
    nameNe: 'डाँफे',
    scientificName: 'Lophophorus impejanus',
    type: 'fauna',
    description:
      'The national bird of Nepal, known for its iridescent plumage. They are frequently seen near the ridges of Silichung and Maiyung.',
    descriptionNe:
      'नेपालको राष्ट्रिय चरा, जुन यसको रङ्गीचङ्गी प्वाँखका लागि चिनिन्छ। सिलिचुङ र मैयुङका पर्वतमालाहरू नजिकै यिनीहरूलाई बारम्बार देखिन्छ।',
    image: '/images/himalayan_monal.jpg',
    habitat: 'Open coniferous forests & alpine meadows',
    habitatNe: 'खुला कोणधारी वन र हिमाली मैदानहरू',
  },
  {
    id: '3',
    name: 'Rhododendron',
    nameNe: 'लालीगुराँस',
    scientificName: 'Rhododendron arboreum',
    type: 'flora',
    description:
      'The vibrant national flower of Nepal. During spring, the forests between Chakhewa and Dhotre transform into a sea of crimson.',
    descriptionNe:
      'नेपालको जीवन्त राष्ट्रिय फूल। वसन्त ऋतुमा, चखेवा र धोत्रे बीचका जंगलहरू रातो रङको समुद्रमा परिणत हुन्छन्।',
    image: '/images/rhododendron.jpg',
    habitat: 'Subtropical to alpine forests',
    habitatNe: 'उपोष्णकटिबंधीय देखि हिमाली वनहरू',
  },
  {
    id: '4',
    name: 'Sunpati',
    nameNe: 'सुनपाती',
    scientificName: 'Rhododendron anthopogon',
    type: 'flora',
    description:
      'A sacred high-altitude shrub used for incense and traditional medicine. Its aromatic fragrance defines the air of the Mundum ridges.',
    descriptionNe:
      'एक पवित्र उच्च-उचाईको झाडी जुन धुप र परम्परागत औषधिको लागि प्रयोग गरिन्छ। यसको सुगन्धले मुन्धुम पर्वतमालाको हावालाई परिभाषित गर्दछ।',
    image:
      'https://images.unsplash.com/photo-1585016495481-91613a3ab1bc?q=80&w=2071&auto=format&fit=crop',
    habitat: 'Alpine shrubs and rocky slopes',
    habitatNe: 'हिमाली झाडी र चट्टानी भिरालो',
  },
];

export const MUNDUM_MEDIA: MediaVideo[] = [
  {
    id: '1',
    type: 'documentary',
    featured: true,
    title: 'The Soul of the Mundum',
    titleNe: 'मुन्धुमको आत्मा',
    description:
      'A cinematic journey into the heart of Kirat civilization and the sacred landscapes of Eastern Nepal.',
    descriptionNe:
      'किरात सभ्यता र पूर्वी नेपालको पवित्र भूदृश्यको मुटुमा एक सिनेमाई यात्रा।',
    thumbnail: '/images/hero_summit.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    duration: '15:20',
    creator: {
      name: 'Himalayan Stories',
      channelUrl: 'https://youtube.com',
      avatar:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
    },
  },
  {
    id: '2',
    type: 'vlog',
    title: 'Solo Trekking Mundum Trail',
    titleNe: 'मुन्धुम ट्रेलमा एक्लो पदयात्रा',
    description:
      "10 days of isolation, beauty, and local hospitality. See the trail from a trekker's perspective.",
    descriptionNe:
      '१० दिनको एक्लोपन, सुन्दरता र स्थानीय आतिथ्य। एक पदयात्रीको दृष्टिकोणबाट ट्रेल हेर्नुहोस्।',
    thumbnail:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    duration: '12:45',
    creator: {
      name: 'Trek With Suman',
      channelUrl: 'https://youtube.com',
      avatar:
        'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=200&auto=format&fit=crop',
    },
  },
  {
    id: '3',
    type: 'movie',
    title: 'Echoes of the High Ridge',
    titleNe: 'उच्च पर्वतमालाको प्रतिध्वनि',
    description:
      'An award-winning short film exploring the oral traditions and myths of the Mundum Trail.',
    descriptionNe:
      'मुन्धुम ट्रेलका मौखिक परम्परा र मिथकहरू अन्वेषण गर्ने एक पुरस्कार विजेता छोटो चलचित्र।',
    thumbnail:
      'https://images.unsplash.com/photo-1454496522485-0a63b02741d7?q=80&w=2070&auto=format&fit=crop',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    duration: '24:10',
    creator: {
      name: 'Kirat Arts Collective',
      channelUrl: 'https://youtube.com',
      avatar:
        'https://images.unsplash.com/photo-1548142813-c348350df52b?q=80&w=200&auto=format&fit=crop',
    },
  },
  {
    id: '4',
    type: 'short',
    title: 'Sunrise at Silichung',
    titleNe: 'सिलिचुङमा सूर्योदय',
    description:
      "Experience the magic of the sun hitting the world's highest peaks in 60 seconds.",
    descriptionNe:
      'विश्वका सर्वोच्च शिखरहरूमा सूर्यको प्रकाश परेको जादुई क्षण ६० सेकेन्डमा अनुभव गर्नुहोस्।',
    thumbnail:
      'https://images.unsplash.com/photo-1585016495481-91613a3ab1bc?q=80&w=2071&auto=format&fit=crop',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    duration: '0:59',
    creator: {
      name: 'Mountain Shorts',
      channelUrl: 'https://youtube.com',
      avatar:
        'https://images.unsplash.com/photo-1548142813-c348350df52b?q=80&w=200&auto=format&fit=crop',
    },
  },
];

export const TRANSLATIONS = {
  en: {
    heroTag: 'Kirat Civilization • Sacred Peaks • Ancient Wisdom',
    heroTitle: 'Mundum Trail',
    heroSub: '“Walking Through Nature, Culture & Ancient Wisdom”',
    startTrek: 'START THE VIRTUAL TREK',
    origin: 'Origin',
    journey: 'Journey',
    panoramas: 'Panoramas',
    lore: 'Lore',
    media: 'Media',
    stats: 'Stats',
    askElder: 'Ask Elder',
    blog: 'Blog',
    bookTrek: 'BOOK TREK',
    discoverHeritage: 'DISCOVER HERITAGE',
    viewDetails: 'VIEW DETAILS',
    technicalSpecs: 'Technical Specs',
    itinerary: 'Itinerary',
    gearList: 'Gear List',
    permits: 'Permits',
    sustainingRidge: 'Sustaining the Ridge',
    mountainProsperity: 'Mountain Prosperity',
    localEconomySub: 'Connecting you with Kirat artisans and farmers.',
    learnMore: 'LEARN MORE',
    meetOurGuides: 'Meet Our Expert Guides',
    guidesSubtitle:
      'The guardians of the Mundum Trail, ready to lead your journey.',
    bookGuide: 'BOOK GUIDE',
    expYears: 'Years Experience',
    specialtyLabel: 'Specialty',
    mediaTitle: 'Media Expedition',
    mediaSubtitle:
      'Watch vlogs, documentaries, and cinematic stories from the Kirat heartlands.',
    createdBy: 'Created by',
    visitChannel: 'Visit Channel',
    allVideos: 'All Media',
    vlogs: 'Vlogs',
    documentaries: 'Documentaries',
    movies: 'Movies & Short Films',
    shorts: 'Shorts',
    galleryTitle: 'Visual Sanctuary',
    gallerySub:
      'A collection of moments captured across the sacred ridges of the Mundum.',
    permitsTitle: 'Permit & Logistics',
    permitsSub: 'Essential documents and requirements for your expedition.',
    all: 'All',
    landscapes: 'Landscapes',
    culture: 'Culture',
    people: 'People',
    wildlife: 'Wildlife',
    requiredDocs: 'Required Documents',
    howToApply: 'How to Apply',
    applicationSteps: [
      'Contact a certified local agency',
      'Provide passport and insurance documents',
      'Pay the permit fees at Diktel or Chakhewa',
      'Keep your permits accessible during the trek',
    ],
    inquiryTitle: 'Inquiry & Booking',
    inquirySub:
      'Reach out to our local team for customized treks, guide bookings, or cultural inquiries.',
    fullName: 'Full Name',
    emailAddress: 'Email Address',
    inquiryType: 'Type of Inquiry',
    trekBooking: 'Trek Booking',
    guideHire: 'Guide Hire',
    productInquiry: 'Product Inquiry',
    generalQuestion: 'General Question',
    message: 'Message',
    sendInquiry: 'SEND INQUIRY',
    sending: 'Sending...',
    successTitle: 'Inquiry Sent',
    successMsg:
      'Thank you for your interest. Our local team will get back to you within 24 hours.',
    backToHome: 'Back to Home',
    staysTitle: 'Mountain Shelters',
    staysSub:
      'Choose your experience: from premium hotels to authentic community homestays and rugged gothstays.',
    hotels: 'Hotels',
    homestays: 'Homestays',
    gothstays: 'Gothstays',
    priceFrom: 'From',
    locationLabel: 'Location',
    amenitiesLabel: 'Amenities',
    bookStay: 'BOOK STAY',
    natureTitle: 'Nature Explorer',
    natureSub:
      'Discover the living treasures of the Mundum Trail—from rare endangered mammals to sacred highland herbs.',
    habitatLabel: 'Habitat',
    fauna: 'Wild Animals',
    flora: 'Sacred Plants',
    productCategory: 'Category',
    allProducts: 'All Products',
    backToBaseCamp: 'BACK TO BASE CAMP',
    suggestedQuestionsTitle: 'Try asking:',
    suggestedQuestions: [
      'Tell me about Kirat culture.',
      'What are the sacred peaks?',
      'How do I prepare for the trek?',
      'Tell me about the Silichung peak.',
    ],
    journalTitle: 'Trail Journals',
    journalSub:
      'New stories, conservation efforts, and trekking advice from the heart of the Kirat ridges.',
  },
  ne: {
    heroTag: 'किरात सभ्यता • पवित्र शिखर • प्राचीन ज्ञान',
    heroTitle: 'मुन्धुम ट्रेल',
    heroSub: '“प्रकृति, संस्कृति र प्राचीन ज्ञानको पदयात्रा”',
    startTrek: 'भर्चुअल पदयात्रा सुरु गर्नुहोस्',
    origin: 'उत्पत्ति',
    journey: 'यात्रा',
    panoramas: 'दृश्यहरू',
    lore: 'कथा',
    media: 'मिडिया',
    stats: 'तथ्याङ्क',
    askElder: 'पुर्खा सोध्नुहोस्',
    blog: 'ब्लग',
    bookTrek: 'यात्रा बुक गर्नुहोस्',
    discoverHeritage: 'सम्पदा अन्वेषण',
    viewDetails: 'विवरण हेर्नुहोस्',
    technicalSpecs: 'प्राविधिक विवरण',
    itinerary: 'कार्यतालिका',
    gearList: 'सामानको सूची',
    permits: 'अनुमतिपत्र',
    sustainingRidge: 'पहाडको संरक्षण',
    mountainProsperity: 'पहाडी समृद्धि',
    localEconomySub: 'तपाईंलाई किरात कालिगढ र कृषकहरूसँग जोड्दै।',
    learnMore: 'थप जान्नुहोस्',
    meetOurGuides: 'हाम्रा विशेषज्ञ गाइडहरूलाई भेट्नुहोस्',
    guidesSubtitle:
      'मुन्धुम ट्रेलका संरक्षकहरू, तपाईंको यात्राको नेतृत्व गर्न तयार छन्।',
    bookGuide: 'गाइड बुक गर्नुहोस्',
    expYears: 'वर्षको अनुभव',
    specialtyLabel: 'विशेषज्ञता',
    mediaTitle: 'मिडिया अभियान',
    mediaSubtitle:
      'किरात केन्द्र-थलोबाट भ्लग, वृत्तचित्र र सिनेमाई कथाहरू हेर्नुहोस्।',
    createdBy: 'निर्माता',
    visitChannel: 'च्यानल हेर्नुहोस्',
    allVideos: 'सबै मिडिया',
    vlogs: 'भ्लगहरू',
    documentaries: 'वृत्तचित्रहरू',
    movies: 'चलचित्र र छोटो फिल्म',
    shorts: 'सर्टहरू',
    galleryTitle: 'दृश्य मन्दिर',
    gallerySub: 'मुन्धुमका पवित्र पर्वतमालाहरूमा खिचिएका क्षणहरूको संग्रह।',
    permitsTitle: 'अनुमति र व्यवस्थापन',
    permitsSub: 'तपाईंको अभियानको लागि आवश्यक कागजातहरू र आवश्यकताहरू।',
    all: 'सबै',
    landscapes: 'भूदृश्य',
    culture: 'संस्कृति',
    people: 'मानिसहरू',
    wildlife: 'वन्यजन्तु',
    requiredDocs: 'आवश्यक कागजातहरू',
    howToApply: 'कसरी आवेदन दिने',
    applicationSteps: [
      'प्रमाणित स्थानीय एजेन्सीसँग सम्पर्क गर्नुहोस्',
      'राहदानी र बीमा कागजातहरू उपलब्ध गराउनुहोस्',
      'दिक्तेल वा चखेवामा अनुमति शुल्क बुझाउनुहोस्',
      'पदयात्राको समयमा आफ्नो अनुमतिपत्र साथमा राख्नुहोस्',
    ],
    inquiryTitle: 'सोधपुछ र बुकिङ',
    inquirySub:
      'अनुकूलित पदयात्रा, गाइड बुकिङ, वा सांस्कृतिक सोधपुछको लागि हाम्रो स्थानीय टोलीलाई सम्पर्क गर्नुहोस्।',
    fullName: 'पूरा नाम',
    emailAddress: 'इमेल ठेगाना',
    inquiryType: 'सोधपुछको प्रकार',
    trekBooking: 'यात्रा बुकिङ',
    guideHire: 'गाइड भाडामा',
    productInquiry: 'उत्पादन सोधपुछ',
    generalQuestion: 'सामान्य प्रश्न',
    message: 'सन्देश',
    sendInquiry: 'पठाउनुहोस्',
    sending: 'पठाउँदै...',
    successTitle: 'सोधपुछ पठाइयो',
    successMsg:
      'तपाईंको चासोको लागि धन्यवाद। हाम्रो स्थानीय टोलीले २४ घण्टा भित्र तपाईंलाई सम्पर्क गर्नेछ।',
    backToHome: 'गृह पृष्ठमा जानुहोस्',
    staysTitle: 'हिमाली आश्रयस्थल',
    staysSub:
      'आफ्नो अनुभव रोज्नुहोस्: प्रिमियम होटलदेखि वास्तविक सामुदायिक होमस्टे र गोठस्टे सम्म।',
    hotels: 'होटलहरू',
    homestays: 'होमस्टेहरू',
    gothstays: 'गोठस्टेहरू',
    priceFrom: 'देखि',
    locationLabel: 'स्थान',
    amenitiesLabel: 'सुविधाहरू',
    bookStay: 'बुकिङ गर्नुहोस्',
    natureTitle: 'प्रकृति अन्वेषक',
    natureSub:
      'मुन्धुम ट्रेलका जीवित खजानाहरू पत्ता लगाउनुहोस्—दुर्लभ संकटापन्न स्तनधारी प्राणीदेखि पवित्र हिमाली जडीबुटीसम्म।',
    habitatLabel: 'वासस्थान',
    fauna: 'जङ्गली जनावरहरू',
    flora: 'पवित्र वनस्पतिहरू',
    productCategory: 'वर्ग',
    allProducts: 'सबै उत्पादनहरू',
    backToBaseCamp: 'मुख्य पृष्ठमा फर्कनुहोस्',
    suggestedQuestionsTitle: 'यो सोध्नुहोस्:',
    suggestedQuestions: [
      'किरात संस्कृतिको बारेमा बताउनुहोस्।',
      'पवित्र शिखरहरू के के हुन्?',
      'यात्राको लागि कसरी तयारी गर्ने?',
      'सिलिचुङ चुचुरोको बारेमा बताउनुहोस्।',
    ],
    journalTitle: 'ट्रेल समाचार',
    journalSub:
      'मुन्धुम ट्रेलबाट नयाँ कथाहरू, संरक्षण प्रयासहरू र पदयात्रा सल्लाहहरू।',
  },
};
