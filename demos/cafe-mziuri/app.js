/* ==========================================================================
   CAFE MZIURI — INTERACTIVE MOTION, 3D CRAFT & HOSPITALITY ENGINE
   Lenis Smooth Scroll | Three.js Sunlit Canopy | Lerped 3D Tilt | EN / ქარ
   ========================================================================== */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  let currentLang = "en";
  let activeCategory = "brunch";
  let activeMood = "morning";
  let activeChapter = 0;
  let lenisInstance = null;

  /* ------------------------------------------------------------------------
     1. BILINGUAL DICTIONARY (EN / ქარ)
     ------------------------------------------------------------------------ */
  const I18N = {
    en: {
      brandName: "Cafe Mziuri",
      brandSub: "Mziuri Park · Vake",
      navStory: "Story",
      navMenu: "Menu",
      navMission: "Social Mission",
      navGallery: "Gallery",
      navVisit: "Visit",
      btnReserve: "Reserve a Table",
      heroLine1: "A sunlit table in the",
      heroLine2: "heart of Vere Valley.",
      heroLead: "An inclusive social cafe and seasonal kitchen inside Mziuri Park — where morning espresso, accessible design, and community culture gather beneath the trees.",
      heroCtaPrimary: "Explore the Menu",
      heroCtaSecondary: "Directions & Hours",
      heroRatingLabel: "Mziuri Park Favorite",
      heroCardEyebrow: "Social Enterprise · Est. 2016",
      heroCardCopy: "Universal-design pavilion with Braille menus, wheelchair-friendly terrace, and 100% Meat-Free Mondays.",
      factAccessible: "Wheelchair Accessible",
      factBraille: "Braille Menu",
      factPet: "Pet & Kid Friendly",
      scrollCue: "Scroll",
      storyEyebrow: "01 / Our Story · Vere Valley",
      storyHeadline: "Born from Nodar Dumbadze's dream of a sunny city.",
      chap1Title: "1982 · The Sunny City Vision",
      chap1Body: "Writer Nodar Dumbadze imagined Mziuri Park as a magical, joyful city for children and neighbors in Vere Valley. After turbulent years in the 1990s, the iconic pavilion was reborn in 2016 as a living social enterprise.",
      chap2Title: "Universal Design & Braille Menus",
      chap2Body: "Built so every neighbor belongs equally: step-free pathways, wheelchair-accessible tables, tactile Braille menus, infant-care facilities, and open cultural programming for all abilities.",
      chap3Title: "Architecture & Chef Misho's Kitchen",
      chap3Body: "Behind Irakli Maskharashvili's gabled glass pavilion and Vano Chelidze's warm wood interior, Chef Misho Avsajanishvili crafts crisp, health-forward Georgian-inspired plates and seasonal bakes.",
      chap4Title: "Every Cup Gives Back to the Park",
      chap4Body: "Cafe Mziuri reinvests its surplus into Mziuri Park's greenery, emerging artists, environmental workshops, and civic initiatives — turning an afternoon espresso into lasting community care.",
      cap0: "1982 Archive · Original Vere Valley Pavilion",
      cap1: "Tactile Braille Menu · Universal Hospitality",
      cap2: "Chef Misho Avsajanishvili · Culinary Direction",
      cap3: "Twilight in Mziuri · Community & Culture",
      menuEyebrow: "02 / Seasonal Kitchen & Coffee",
      menuTitle: "Honest ingredients, seasonal warmth.",
      brailleNote: "Braille & Plant-Based Menus Available",
      menuDisclaimer: "Sample seasonal menu inspired by Chef Misho's kitchen · Every Monday is 100% Meat-Free.",
      conciergePrompt: "Choose your park mood for a curated pairing:",
      moodMorning: "Morning Sun",
      moodBrunch: "Slow Brunch",
      moodPlant: "Meat-Free Monday",
      moodWork: "Quiet Laptop Hour",
      pairingTotal: "Pairing Total",
      tabBrunch: "All-Day Brunch",
      tabBowls: "Bowls & Mains",
      tabMonday: "Meat-Free Monday",
      tabCoffee: "Coffee & Botanicals",
      missionEyebrow: "03 / Inclusive Hospitality",
      missionTitle: "Designed for everyone who walks, rolls, or wanders through the park.",
      missionLead: "Cafe Mziuri proves that warmth and social responsibility belong at the same table. From step-free ramps and sensory-considerate seating to zero-meat Mondays and youth art nights, hospitality here is an open invitation.",
      archCredit: "Architecture: Irakli Maskharashvili · Interior: Vano Chelidze",
      pillar1Title: "Accessible From Gate to Table",
      pillar1Body: "Level terrace access, wheelchair-calibrated tables, baby-changing facilities, and tactile Braille menus in Georgian and English.",
      pillar2Title: "Meat-Free Monday Partner",
      pillar2Body: "Every Monday the entire kitchen shifts to inventive vegetarian and vegan plates — honoring ecological stewardship without sacrificing comfort.",
      pillar3Title: "Cultural & Civic Stage",
      pillar3Body: "Open-air film screenings, acoustic evenings, children's edutainment, and space hosted free for environmental and human-rights initiatives.",
      galleryEyebrow: "04 / Lookbook · Light & Canopy",
      galleryTitle: "Mornings under plane trees, evenings under string lights.",
      galleryHint: "Click any frame to open the fullscreen editorial lightbox.",
      galCap0: "The Park Terrace · Daytime Shade",
      galCap1: "Morning Espresso & Wildflowers",
      galCap2: "Glass Window Bar · Laptop Corner",
      galCap3: "Smoked Salmon & Caper Tartine",
      galCap4: "Garden Bowl & Herb Kefir",
      galCap5: "Golden Hour Into Twilight · Open Until 22:00",
      visitEyebrow: "05 / Visit & Reserve",
      visitTitle: "Find us down the park path off Chavchavadze.",
      labelAddress: "Address",
      valAddress: "23 Ilia Chavchavadze Ave, Mziuri Park, Vake, Tbilisi 0179",
      labelHours: "Opening Hours",
      valHours: "Monday – Sunday · 10:00 – 22:00",
      labelPhone: "Phone",
      labelEmail: "Email",
      btnCopy: "Copy",
      btnReserveTerrace: "Reserve a Terrace Table",
      btnOpenMaps: "Open in Google Maps",
      mapCaption: "Step-free entrance accessible via the Vere Valley path from Chavchavadze Ave & Mziuri Park upper stairs.",
      footerTag: "Social Enterprise · Mziuri Park, Tbilisi",
      mobCall: "Call",
      mobDirections: "Directions",
      mobReserve: "Reserve",
      modalEyebrow: "Table & Terrace Inquiry",
      modalTitle: "Save your spot in the park",
      fieldDate: "Date",
      fieldTime: "Time",
      fieldGuests: "Party Size",
      fieldSeating: "Seating & Access",
      optGuests2: "2 Guests",
      optGuests4: "4 Guests",
      optGuests6: "6 Guests",
      optGuests8: "8+ Community Table",
      optSeatTerrace: "Sunlit Terrace",
      optSeatWheelchair: "Wheelchair-Accessible Table",
      optSeatWindow: "Quiet Indoor Window",
      optSeatBraille: "Braille Menu Requested",
      fieldName: "Your Name",
      btnConfirmReq: "Prepare Reservation",
      btnCallConfirm: "Call +995 577 68 75 75",
      btnEmailConfirm: "Send via Email",
      copiedToast: "Copied to clipboard",
      openNow: "Open Now · Until 22:00",
      opensAt: "Closed · Opens at 10:00"
    },
    ka: {
      brandName: "კაფე მზიური",
      brandSub: "მზიურის პარკი · ვაკე",
      navStory: "ისტორია",
      navMenu: "მენიუ",
      navMission: "სოციალური მისია",
      navGallery: "გალერეა",
      navVisit: "კონტაქტი",
      btnReserve: "მაგიდის დაჯავშნა",
      heroLine1: "მზიანი მაგიდა",
      heroLine2: "ვერეს ხეობის გულში.",
      heroLead: "ინკლუზიური სოციალური კაფე და სეზონური სამზარეულო მზიურის პარკში — სადაც დილის ესპრესო, უნივერსალური დიზაინი და საზოგადოებრივი კულტურა ხეების ჩრდილში ერთიანდება.",
      heroCtaPrimary: "მენიუს ნახვა",
      heroCtaSecondary: "მისამართი და საათები",
      heroRatingLabel: "პარკის საყვარელი ადგილი",
      heroCardEyebrow: "სოციალური საწარმო · 2016 წლიდან",
      heroCardCopy: "უნივერსალური დიზაინის პავილიონი ბრაილის მენიუთი, ეტლისთვის ადაპტირებული ტერასით და უხორცო ორშაბათებით.",
      factAccessible: "ადაპტირებული სივრცე",
      factBraille: "ბრაილის მენიუ",
      factPet: "შინაური ცხოველებით დაშვებულია",
      scrollCue: "ჩამოსქროლე",
      storyEyebrow: "01 / ჩვენი ისტორია · ვერეს ხეობა",
      storyHeadline: "ნოდარ დუმბაძის მზიანი ქალაქის ოცნებიდან დაბადებული.",
      chap1Title: "1982 · მზიანი ქალაქის იდეა",
      chap1Body: "მწერალ ნოდარ დუმბაძის ოცნება იყო თბილისში ბავშვებისა და მეზობლებისთვის ზღაპრული, ღია ქალაქის შექმნა. 2016 წელს კი პავილიონი თანამედროვე სოციალურ საწარმოდ დაიბადა.",
      chap2Title: "უნივერსალური დიზაინი და ბრაილის მენიუ",
      chap2Body: "შექმნილია თანასწორი მასპინძლობისთვის: უბარიერო მისასვლელი, ადაპტირებული მაგიდები, ბრაილის შრიფტით დაბეჭდილი მენიუ, ჩვილის მოვლის ოთახი და ღია კულტურული სივრცე.",
      chap3Title: "არქიტექტურა და მიშო ავსაჯანიშვილის სამზარეულო",
      chap3Body: "ირაკლი მასხარაშვილის არქიტექტურასა და ვანო ჭელიძის თბილ ინტერიერში შეფ მიშო ავსაჯანიშვილი ჯანსაღ, სეზონურ და თანამედროვე კერძებს ქმნის.",
      chap4Title: "ყოველი ფინჯანი პარკს უბრუნდება",
      chap4Body: "კაფეს მოგება სრულად ხმარდება მზიურის პარკის მოვლას, დამწყებ ხელოვანებს, ეკოლოგიურ ვორქშოფებსა და სამოქალაქო განათლების პროექტებს.",
      cap0: "1982 წლის არქივი · ვერეს ხეობის პავილიონი",
      cap1: "ბრაილის მენიუ · უნივერსალური მასპინძლობა",
      cap2: "შეფ მიშო ავსაჯანიშვილი · კულინარიული მიმართულება",
      cap3: "საღამო მზიურში · საზოგადოება და კულტურა",
      menuEyebrow: "02 / სეზონური სამზარეულო და ყავა",
      menuTitle: "ჯანსაღი ინგრედიენტები, სეზონური გემოები.",
      brailleNote: "ხელმისაწვდომია ბრაილისა და ვეგანური მენიუები",
      menuDisclaimer: "შეფ მიშოს სეზონური სამზარეულოს ნიმუში · ყოველი ორშაბათი 100%-ით უხორცოა.",
      conciergePrompt: "აირჩიე პარკის განწყობა შერჩეული წყვილისთვის:",
      moodMorning: "დილის მზე",
      moodBrunch: "ნელი ბრანჩი",
      moodPlant: "უხორცო ორშაბათი",
      moodWork: "ლეპტოპით მუშაობა",
      pairingTotal: "ჯამური ფასი",
      tabBrunch: "ბრანჩი მთელი დღე",
      tabBowls: "ბოულები და ძირითადი",
      tabMonday: "უხორცო ორშაბათი",
      tabCoffee: "ყავა და ლიმონათები",
      missionEyebrow: "03 / ინკლუზიური მასპინძლობა",
      missionTitle: "სივრცე ყველასთვის, ვინც პარკში სეირნობს ან ისვენებს.",
      missionLead: "კაფე მზიური აერთიანებს გემრიელ სამზარეულოს და სოციალურ პასუხისმგებლობას — უბარიერო პანდუსებიდან უხორცო ორშაბათებამდე და უსასყიდლო სამოქალაქო ღონისძიებებამდე.",
      archCredit: "არქიტექტურა: ირაკლი მასხარაშვილი · ინტერიერი: ვანო ჭელიძე",
      pillar1Title: "ხელმისაწვდომობა ჭიშკრიდან მაგიდამდე",
      pillar1Body: "უბარიერო ტერასა, ეტლისთვის მორგებული მაგიდები, საბავშვო სივრცე და ბრაილის მენიუ ქართულ და ინგლისურ ენებზე.",
      pillar2Title: "Meat-Free Monday-ს პარტნიორი",
      pillar2Body: "ყოველ ორშაბათს სამზარეულო სრულად ვეგეტარიანულ და ვეგანურ კერძებზე გადადის გარემოსა და ჯანმრთელობის დასაცავად.",
      pillar3Title: "კულტურისა და იდეების სცენა",
      pillar3Body: "ღია კინოჩვენებები, აკუსტიკური საღამოები, საბავშვო შემეცნებითი შეხვედრები და სივრცე სოციალური ინიციატივებისთვის.",
      galleryEyebrow: "04 / ფოტოალბომი · შუქი და ჩრდილი",
      galleryTitle: "დილა ჭადრების ქვეშ, საღამო თბილ ნათურებში.",
      galleryHint: "დააჭირე ნებისმიერ ფოტოს სრულეკრანიანი ნახვისთვის.",
      galCap0: "პარკის ტერასა · დღის ჩრდილი",
      galCap1: "დილის ესპრესო და მინდვრის ყვავილები",
      galCap2: "ფანჯრის ბარი · მყუდრო სამუშაო კუთხე",
      galCap3: "შებოლილი ორაგულის ტარტინი",
      galCap4: "მწვანე ბოული და ბალახეული კეფირი",
      galCap5: "ოქროს საათი და ბინდი · ღიაა 22:00-მდე",
      visitEyebrow: "05 / ვიზიტი და ჯავშანი",
      visitTitle: "გვიპოვე ჭავჭავაძიდან მზიურის ბილიკზე.",
      labelAddress: "მისამართი",
      valAddress: "ილია ჭავჭავაძის გამზ. 23, მზიურის პარკი, ვაკე, თბილისი",
      labelHours: "სამუშაო საათები",
      valHours: "ორშაბათი – კვირა · 10:00 – 22:00",
      labelPhone: "ტელეფონი",
      labelEmail: "ელფოსტა",
      btnCopy: "კოპირება",
      btnReserveTerrace: "ტერასის დაჯავშნა",
      btnOpenMaps: "Google Maps-ში გახსნა",
      mapCaption: "უბარიერო მისასვლელი ვერეს ხეობის ბილიკიდან (ჭავჭავაძის 23) და პარკის კიბეებიდან.",
      footerTag: "სოციალური საწარმო · მზიურის პარკი, თბილისი",
      mobCall: "დარეკვა",
      mobDirections: "რუკა",
      mobReserve: "ჯავშანი",
      modalEyebrow: "მაგიდის დაჯავშნა",
      modalTitle: "შეინახე ადგილი პარკში",
      fieldDate: "თარიღი",
      fieldTime: "დრო",
      fieldGuests: "სტუმრების რაოდენობა",
      fieldSeating: "ადგილი და წვდომა",
      optGuests2: "2 სტუმარი",
      optGuests4: "4 სტუმარი",
      optGuests6: "6 სტუმარი",
      optGuests8: "8+ დიდი მაგიდა",
      optSeatTerrace: "მზიანი ტერასა",
      optSeatWheelchair: "ეტლისთვის ადაპტირებული მაგიდა",
      optSeatWindow: "მშვიდი ფანჯრის მაგიდა",
      optSeatBraille: "ბრაილის მენიუ",
      fieldName: "თქვენი სახელი",
      btnConfirmReq: "ჯავშნის მომზადება",
      btnCallConfirm: "დარეკვა +995 577 68 75 75",
      btnEmailConfirm: "ელფოსტით გაგზავნა",
      copiedToast: "დაკოპირდა",
      openNow: "ახლა ღიაა · 22:00-მდე",
      opensAt: "დაკეტილია · იღება 10:00-ზე"
    }
  };

  /* ------------------------------------------------------------------------
     2. CURATED MENU & CONCIERGE DATA (BILINGUAL + REAL PHOTOS)
     ------------------------------------------------------------------------ */
  const MENU_DATA = {
    brunch: [
      {
        id: "tartine-egg",
        img: "assets/brunch-plate.jpg",
        price: "19 ₾",
        badge: { en: "House Favorite", ka: "რჩეული კერძი" },
        name: { en: "Vere Valley Poached Egg Tartine", ka: "ვერეს ხეობის პაშოტ-ტარტინი" },
        desc: {
          en: "Toasted artisan sourdough with whipped herbed ricotta, roasted cherry tomatoes, Kakhetian walnuts, and fresh tarragon.",
          ka: "ხრაშუნა პური, მწვანილიანი რიკოტა, შემწვარი ჩერი პომიდორი, კახური ნიგოზი და ცოცხალი ტარხუნა."
        }
      },
      {
        id: "salmon-tartine",
        img: "assets/dish-salmon-tartine.png",
        price: "24 ₾",
        badge: { en: "Chef Misho Pick", ka: "შეფის არჩევანი" },
        name: { en: "Cured Salmon & Caper Berry Sourdough", ka: "ორაგულის და კაპერსის ტარტინი" },
        desc: {
          en: "House-whipped cream cheese, crisp cucumber ribbons, cold-smoked salmon, micro-amaranth, and citrus herb oil.",
          ka: "კრემ-ყველი, კიტრის სლაისები, შებოლილი ორაგული, მიკრომწვანილი და ციტრუსის ზეთი."
        }
      },
      {
        id: "seeded-panini",
        img: "assets/dish-egg-panini.png",
        price: "16 ₾",
        badge: { en: "Vegetarian Option", ka: "ვეგეტარიანული" },
        name: { en: "Multigrain Seeded Brioche & Herb Panini", ka: "მარცვლეულის სენდვიჩი და პანინი" },
        desc: {
          en: "Warm pressed panini or flax-seeded multigrain baguette layered with soft-boiled farm egg, avocado spread, and garden tomato.",
          ka: "მრავალმარცვლოვანი ბაგეტი ფერმის კვერცხით, ავოკადოს კრემით და ბაღის პომიდვრით."
        }
      }
    ],
    bowls: [
      {
        id: "garden-bowl",
        img: "assets/dish-garden-bowl.png",
        price: "18 ₾",
        badge: { en: "Light & Crisp", ka: "ჯანსაღი" },
        name: { en: "Mziuri Green Bowl & Herb Kefir", ka: "მზიურის მწვანე ბოული და კეფირი" },
        desc: {
          en: "Diced crisp cucumber, early apple, cherry tomato, garden pesto quenelle, and chilled parsley-mint kefir carafe.",
          ka: "კიტრი, ვაშლი, ჩერი პომიდორი, რეჰანის პესტო და გაგრილებული მწვანილის კეფირი."
        }
      },
      {
        id: "walnut-pumpkin",
        img: "assets/brunch-plate.jpg",
        price: "17 ₾",
        badge: { en: "Seasonal", ka: "სეზონური" },
        name: { en: "Roasted Squash & Nadughi Salad", ka: "გამომცხვარი გოგრისა და ნადუღის სალათი" },
        desc: {
          en: "Caramelized Kakhetian pumpkin over mixed park greens with mint nadughi, toasted pumpkin seeds, and pomegranate glaze.",
          ka: "კარამელიზებული გოგრა პარკის მწვანილზე, პიტნიანი ნადუღი, გოგრის თესლი და ბროწეულის სოუსი."
        }
      },
      {
        id: "tarragon-chicken",
        img: "assets/dish-egg-panini.png",
        price: "22 ₾",
        badge: { en: "Warm Kitchen", ka: "ცხელი კერძი" },
        name: { en: "Grilled Herb Chicken Brioche", ka: "შემწვარი ქათმისა და ტარხუნის ბრიოში" },
        desc: {
          en: "Tender marinated fillet, grilled crisp lettuce, heirloom tomato, and light yogurt-tarragon dressing on toasted brioche.",
          ka: "მარინირებული ქათმის ფილე, ხრაშუნა სალათის ფოთოლი, პომიდორი და იოგურტ-ტარხუნის სოუსი."
        }
      }
    ],
    monday: [
      {
        id: "vegan-bowl",
        img: "assets/dish-garden-bowl.png",
        price: "17 ₾",
        badge: { en: "100% Plant-Based", ka: "100% ვეგანური" },
        name: { en: "Monday Greens & Sunflower Pesto Bowl", ka: "ორშაბათის მწვანე ბოული და პესტო" },
        desc: {
          en: "Served every Meat-Free Monday: crisp market vegetables, basil-sunflower seed pesto, lemon dressing, and warm seeded bread.",
          ka: "ყოველ უხორცო ორშაბათს: სეზონური ბოსტნეული, რეჰანისა და მზესუმზირის პესტო, თბილი პური."
        }
      },
      {
        id: "herb-avocado-toast",
        img: "assets/dish-egg-panini.png",
        price: "16 ₾",
        badge: { en: "Meat-Free Monday", ka: "უხორცო ორშაბათი" },
        name: { en: "Smashed Avocado & Roasted Tomato Toast", ka: "ავოკადოს და ჩერი პომიდვრის ტოსტი" },
        desc: {
          en: "Multigrain toast layered with lime-mashed avocado, marinated cucumber ribbons, toasted sesame, and Georgian coriander.",
          ka: "მარცვლეულის პური ავოკადოთი, დამარინადებული კიტრით, სეზამით და ახალი ქინძით."
        }
      },
      {
        id: "lentil-veloute",
        img: "assets/brunch-plate.jpg",
        price: "15 ₾",
        badge: { en: "Vegan Warmth", ka: "თბილი წვნიანი" },
        name: { en: "Smoked Paprika Red Lentil Veloute", ka: "წითელი ოსპის კრემ-სუპი" },
        desc: {
          en: "Silky slow-simmered red lentil soup finished with cold-pressed olive oil, sourdough croutons, and fresh lemon.",
          ka: "ნაზი წითელი ოსპის წვნიანი ზეითუნის ზეთით, ხრაშუნა კრუტონებით და ლიმონით."
        }
      }
    ],
    coffee: [
      {
        id: "double-espresso",
        img: "assets/dish-espresso.png",
        price: "8 ₾",
        badge: { en: "Morning Ritual", ka: "დილის რიტუალი" },
        name: { en: "Mziuri House Espresso / Flat White", ka: "მზიურის ესპრესო / ფლეტ უაიტი" },
        desc: {
          en: "Velvety double-shot espresso with notes of roasted hazelnut and dark cocoa; oat or almond milk available on request.",
          ka: "ორმაგი ესპრესო თხილისა და მუქი კაკაოს ნოტებით; ხელმისაწვდომია შვრიისა და ნუშის რძეც."
        }
      },
      {
        id: "tarragon-lemonade",
        img: "assets/brunch-plate.jpg",
        price: "11 ₾",
        badge: { en: "Park Signature", ka: "საფირმო სასმელი" },
        name: { en: "House Tarragon & Citrus Lemonade", ka: "სახლის ტარხუნისა და ციტრუსის ლიმონათი" },
        desc: {
          en: "Hand-muddled fresh Georgian tarragon, garden mint, pressed lemon juice, and sparkling mountain water over crystal ice.",
          ka: "ცოცხალი ქართული ტარხუნა, ბაღის პიტნა, ლიმონის წვენი და მთის გაზიანი წყალი."
        }
      },
      {
        id: "matcha-kefir",
        img: "assets/dish-garden-bowl.png",
        price: "13 ₾",
        badge: { en: "Botanical", ka: "ბოტანიკური" },
        name: { en: "Chilled Mint-Cucumber Kefir or Matcha Latte", ka: "პიტნისა და კიტრის კეფირი / მატჩა ლატე" },
        desc: {
          en: "Refreshing herbaceous park cooler or ceremonial Uji matcha whisked warm or iced for sunny terrace afternoons.",
          ka: "გამაგრილებელი მწვანილის სასმელი ან ნაზი იაპონური მატჩა ლატე ცხლად ან ყინულით."
        }
      }
    ]
  };

  const MOOD_PAIRINGS = {
    morning: {
      img: "assets/dish-espresso.png",
      total: "27 ₾",
      tag: { en: "CURATED PAIRING · MORNING SUN", ka: "შერჩეული წყვილი · დილის მზე" },
      combo: { en: "House Flat White + Vere Valley Poached Egg Tartine", ka: "ფლეტ უაიტი + ვერეს ხეობის პაშოტ-ტარტინი" },
      note: {
        en: "Crisp morning light on the accessible terrace with roasted hazelnut crema and garden tarragon notes.",
        ka: "დილის რბილი მზე ადაპტირებულ ტერასაზე, თხილის არომატის ყავით და ცოცხალი ტარხუნით."
      }
    },
    brunch: {
      img: "assets/dish-salmon-tartine.png",
      total: "35 ₾",
      tag: { en: "CURATED PAIRING · SLOW BRUNCH", ka: "შერჩეული წყვილი · ნელი ბრანჩი" },
      combo: { en: "Cured Salmon Sourdough + House Tarragon Lemonade", ka: "ორაგულის ტარტინი + ტარხუნის ლიმონათი" },
      note: {
        en: "An unhurried park lunch under the plane trees with bright citrus fizz and caper-berry sourdough.",
        ka: "მშვიდი სადილი ჭადრების ჩრდილში ციტრუსის ცოცხალი ლიმონათით და ორაგულის ტარტინით."
      }
    },
    plant: {
      img: "assets/dish-garden-bowl.png",
      total: "28 ₾",
      tag: { en: "CURATED PAIRING · MEAT-FREE MONDAY", ka: "შერჩეული წყვილი · უხორცო ორშაბათი" },
      combo: { en: "Monday Greens & Pesto Bowl + Mint-Citrus Cooler", ka: "მწვანე ბოული პესტოთი + პიტნის გამაგრილებელი" },
      note: {
        en: "100% plant-forward comfort crafted for Cafe Mziuri's weekly Meat-Free Monday ecological pledge.",
        ka: "100%-ით მცენარეული არჩევანი კაფე მზიურის ყოველკვირეული უხორცო ორშაბათის ტრადიციიდან."
      }
    },
    work: {
      img: "assets/interior-windows.webp",
      total: "24 ₾",
      tag: { en: "CURATED PAIRING · QUIET WINDOW BAR", ka: "შერჩეული წყვილი · ფანჯრის ბარი" },
      combo: { en: "Oat Matcha Latte + Multigrain Seeded Tartine", ka: "შვრიის მატჩა ლატე + მარცვლეულის ტარტინი" },
      note: {
        en: "Settle into Vano Chelidze's sunlit window bar with steady Wi-Fi, calm park views, and gentle acoustic warmth.",
        ka: "მოკალათდი მზიან ფანჯრის ბართან სწრაფი Wi-Fi-ით და მწვანე პარკის ხედით."
      }
    }
  };

  const GALLERY_ITEMS = [
    { src: "assets/patio-greenery.webp", capKey: "galCap0" },
    { src: "assets/dish-espresso.png", capKey: "galCap1" },
    { src: "assets/interior-windows.webp", capKey: "galCap2" },
    { src: "assets/dish-salmon-tartine.png", capKey: "galCap3" },
    { src: "assets/dish-garden-bowl.png", capKey: "galCap4" },
    { src: "assets/courtyard-twilight.jpg", capKey: "galCap5" }
  ];

  /* ------------------------------------------------------------------------
     3. PRELOADER CURTAIN
     ------------------------------------------------------------------------ */
  function initCurtain() {
    const curtain = document.getElementById("curtain");
    if (!curtain || prefersReducedMotion) {
      document.body.classList.add("is-ready");
      return;
    }
    window.setTimeout(() => {
      curtain.classList.add("is-done");
      document.body.classList.add("is-ready");
    }, 680);
  }

  /* ------------------------------------------------------------------------
     4. LIVE TBILISI (UTC+4) OPEN-NOW CALCULATOR
     ------------------------------------------------------------------------ */
  function updateLiveStatus() {
    const now = new Date();
    const tbilisiString = now.toLocaleString("en-US", { timeZone: "Asia/Tbilisi", hour12: false });
    const parts = tbilisiString.split(", ")[1]?.split(":") || ["12", "00"];
    const hour = parseInt(parts[0], 10);
    const minute = parseInt(parts[1], 10);
    const totalMins = hour * 60 + minute;
    const isOpen = totalMins >= 10 * 60 && totalMins < 22 * 60;

    const text = isOpen ? I18N[currentLang].openNow : I18N[currentLang].opensAt;
    document.querySelectorAll("[data-live-status]").forEach((el) => {
      el.textContent = text;
    });
    document.querySelectorAll(".live-pill").forEach((pill) => {
      pill.classList.toggle("is-closed", !isOpen);
    });
  }

  /* ------------------------------------------------------------------------
     5. BILINGUAL SWITCHER (EN / ქარ)
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (I18N[lang][key]) {
        el.textContent = I18N[lang][key];
      }
    });

    document.querySelectorAll("[data-lang-opt]").forEach((opt) => {
      opt.classList.toggle("is-active", opt.getAttribute("data-lang-opt") === lang);
    });

    updateLiveStatus();
    renderMenuCategory(activeCategory, false);
    renderMoodPairing(activeMood, false);
  }

  function initLanguageToggle() {
    const toggle = document.getElementById("langToggle");
    if (!toggle) return;
    toggle.addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "ka" : "en");
    });
  }

  /* ------------------------------------------------------------------------
     6. THREE.JS WEBGL SUNLIT CANOPY MOTES (+ 2D CANVAS FALLBACK)
     ------------------------------------------------------------------------ */
  function initHeroAtmosphere() {
    const canvas = document.getElementById("heroWebgl");
    if (!canvas || prefersReducedMotion) return;

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    if (hasFinePointer) {
      window.addEventListener("pointermove", (e) => {
        pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
        pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
      }, { passive: true });
    }

    if (window.THREE) {
      try {
        const renderer = new window.THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "low-power" });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
        const scene = new window.THREE.Scene();
        const camera = new window.THREE.PerspectiveCamera(55, canvas.clientWidth / Math.max(1, canvas.clientHeight), 0.1, 100);
        camera.position.z = 12;

        const count = 48;
        const positions = new Float32Array(count * 3);
        const speeds = new Float32Array(count);
        for (let i = 0; i < count; i++) {
          positions[i * 3] = (Math.random() - 0.5) * 20;
          positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
          positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
          speeds[i] = 0.35 + Math.random() * 0.65;
        }

        const geo = new window.THREE.BufferGeometry();
        geo.setAttribute("position", new window.THREE.BufferAttribute(positions, 3));

        // Soft circular golden bokeh sprite texture
        const sprite = document.createElement("canvas");
        sprite.width = 64;
        sprite.height = 64;
        const sctx = sprite.getContext("2d");
        const grad = sctx.createRadialGradient(32, 32, 2, 32, 32, 32);
        grad.addColorStop(0, "rgba(255, 224, 152, 0.9)");
        grad.addColorStop(0.45, "rgba(230, 181, 86, 0.38)");
        grad.addColorStop(1, "rgba(230, 181, 86, 0)");
        sctx.fillStyle = grad;
        sctx.fillRect(0, 0, 64, 64);

        const mat = new window.THREE.PointsMaterial({
          size: 0.62,
          map: new window.THREE.CanvasTexture(sprite),
          transparent: true,
          depthWrite: false,
          blending: window.THREE.AdditiveBlending,
          opacity: 0.72
        });

        const points = new window.THREE.Points(geo, mat);
        scene.add(points);

        const resize = () => {
          const w = canvas.parentElement?.clientWidth || window.innerWidth;
          const h = canvas.parentElement?.clientHeight || window.innerHeight;
          renderer.setSize(w, h, false);
          camera.aspect = w / Math.max(1, h);
          camera.updateProjectionMatrix();
        };
        resize();
        window.addEventListener("resize", resize);

        let t = 0;
        const tick = () => {
          t += 0.008;
          pointer.x += (pointer.tx - pointer.x) * 0.04;
          pointer.y += (pointer.ty - pointer.y) * 0.04;

          const posAttr = geo.getAttribute("position");
          for (let i = 0; i < count; i++) {
            let y = posAttr.getY(i) + 0.006 * speeds[i];
            let x = posAttr.getX(i) + Math.sin(t + i) * 0.003;
            if (y > 6.5) y = -6.5;
            posAttr.setXY(i, x, y);
          }
          posAttr.needsUpdate = true;

          points.rotation.y = pointer.x * 0.08;
          points.rotation.x = -pointer.y * 0.05;
          renderer.render(scene, camera);
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        return;
      } catch (_) {
        // Fall through cleanly to 2D canvas motes
      }
    }

    // 2D Canvas Golden Light Motes Fallback
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const motes = Array.from({ length: 34 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 2 + Math.random() * 5,
      vy: 0.0003 + Math.random() * 0.0006,
      phase: Math.random() * Math.PI * 2
    }));

    const resize2d = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };
    resize2d();
    window.addEventListener("resize", resize2d);

    const draw2d = (time) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      motes.forEach((m) => {
        m.y -= m.vy;
        if (m.y < -0.05) m.y = 1.05;
        const px = (m.x + Math.sin(time * 0.0008 + m.phase) * 0.015) * canvas.width;
        const py = m.y * canvas.height;
        const g = ctx.createRadialGradient(px, py, 0, px, py, m.r * 3);
        g.addColorStop(0, "rgba(246, 217, 146, 0.36)");
        g.addColorStop(1, "rgba(246, 217, 146, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, m.r * 3, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(draw2d);
    };
    requestAnimationFrame(draw2d);
  }

  /* ------------------------------------------------------------------------
     7. LENIS SMOOTH SCROLL, PARALLAX, STORYTELLING & VELOCITY MARQUEE
     ------------------------------------------------------------------------ */
  function setStoryChapter(index) {
    if (index === activeChapter) return;
    activeChapter = index;

    document.querySelectorAll(".story-chapter").forEach((ch, idx) => {
      ch.classList.toggle("is-active", idx === index);
    });
    document.querySelectorAll(".story-frame").forEach((fr, idx) => {
      fr.classList.toggle("is-active", idx === index);
    });
    const rail = document.getElementById("storyRailFill");
    if (rail) {
      rail.style.width = `${((index + 1) / 4) * 100}%`;
    }
  }

  function initScrollChoreography() {
    const header = document.getElementById("siteHeader");
    const scrollFill = document.getElementById("scrollRailFill");
    const heroParallax = document.getElementById("heroParallax");
    const storyTrack = document.getElementById("storyTrack");
    const marqueeTrack = document.getElementById("marqueeTrack");

    // Allow clicking story chapters directly (especially great on mobile & desktop)
    document.querySelectorAll(".story-chapter").forEach((el) => {
      el.addEventListener("click", () => {
        const idx = parseInt(el.getAttribute("data-chapter") || "0", 10);
        setStoryChapter(idx);
      });
    });

    if (window.Lenis && !prefersReducedMotion) {
      try {
        lenisInstance = new window.Lenis({
          duration: 1.15,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true
        });
      } catch (_) {
        lenisInstance = null;
      }
    }

    // Anchor Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const targetId = anchor.getAttribute("href");
        if (!targetId || targetId === "#") return;
        const target = document.querySelector(targetId);
        if (!target) return;
        e.preventDefault();
        closeMobileDrawer();
        if (lenisInstance) {
          lenisInstance.scrollTo(target, { offset: -20 });
        } else {
          target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
        }
      });
    });

    let lastY = window.scrollY;
    let velocity = 0;
    let marqueeOffset = 0;

    const frame = (time) => {
      if (lenisInstance) lenisInstance.raf(time);

      const y = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, y / maxScroll));

      if (scrollFill) {
        scrollFill.style.width = `${progress * 100}%`;
      }
      if (header) {
        header.classList.toggle("is-scrolled", y > 40);
      }
      if (heroParallax && !prefersReducedMotion && y < window.innerHeight * 1.2) {
        heroParallax.style.transform = `translate3d(0, ${y * 0.16}px, 0) scale(${1 + y * 0.00012})`;
      }

      // Pinned Story Progress on Desktop (>1024px)
      if (storyTrack && window.innerWidth > 1024) {
        const rect = storyTrack.getBoundingClientRect();
        const trackSpan = Math.max(1, storyTrack.offsetHeight - window.innerHeight);
        const p = Math.min(1, Math.max(0, -rect.top / trackSpan));
        const nextChap = Math.min(3, Math.floor(p * 3.99));
        setStoryChapter(nextChap);
      }

      // Velocity-Reactive Marquee
      if (marqueeTrack && !prefersReducedMotion) {
        const dy = y - lastY;
        lastY = y;
        velocity += (dy - velocity) * 0.14;
        const halfWidth = marqueeTrack.scrollWidth / 2 || 1000;
        marqueeOffset = (marqueeOffset - (0.75 + Math.abs(velocity) * 0.18)) % halfWidth;
        const skew = Math.max(-2.5, Math.min(2.5, velocity * 0.08));
        marqueeTrack.style.transform = `translate3d(${marqueeOffset}px, 0, 0) skewX(${skew}deg)`;
      }

      requestAnimationFrame(frame);
    };

    requestAnimationFrame(frame);
  }

  /* ------------------------------------------------------------------------
     8. LERPED 3D TILT, MAGNETIC BUTTONS & SPRING CURSOR (FINE POINTERS)
     ------------------------------------------------------------------------ */
  function init3DCraftAndCursor() {
    if (!hasFinePointer || prefersReducedMotion) return;

    // 3D Perspective Tilt + Specular Glare
    document.querySelectorAll(".tilt-3d").forEach((card) => {
      let rx = 0, ry = 0, trx = 0, try_ = 0;
      let hovering = false;

      const animateTilt = () => {
        rx += (trx - rx) * 0.12;
        ry += (try_ - ry) * 0.12;
        card.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
        if (hovering || Math.abs(rx) > 0.05 || Math.abs(ry) > 0.05) {
          requestAnimationFrame(animateTilt);
        } else {
          card.style.transform = "";
        }
      };

      card.addEventListener("pointerenter", () => {
        hovering = true;
        requestAnimationFrame(animateTilt);
      });

      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        trx = (0.5 - py) * 9;
        try_ = (px - 0.5) * 9;
        card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      });

      card.addEventListener("pointerleave", () => {
        hovering = false;
        trx = 0;
        try_ = 0;
      });
    });

    // Magnetic Buttons
    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - r.left) / r.width - 0.5) * 14;
        const dy = ((e.clientY - r.top) / r.height - 0.5) * 10;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });

    // Spring Custom Cursor
    const cursor = document.getElementById("customCursor");
    const cursorLabel = document.getElementById("cursorLabel");
    if (!cursor || !cursorLabel) return;

    let cx = -100, cy = -100, tx = -100, ty = -100;
    window.addEventListener("pointermove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
      cursor.classList.add("is-visible");
    }, { passive: true });

    document.addEventListener("pointerleave", () => cursor.classList.remove("is-visible"));

    document.querySelectorAll("[data-cursor]").forEach((el) => {
      el.addEventListener("pointerenter", () => {
        cursorLabel.textContent = el.getAttribute("data-cursor") || "";
        cursor.classList.add("is-pill");
      });
      el.addEventListener("pointerleave", () => {
        cursor.classList.remove("is-pill");
      });
    });

    const tickCursor = () => {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      cursor.style.left = `${cx}px`;
      cursor.style.top = `${cy}px`;
      requestAnimationFrame(tickCursor);
    };
    requestAnimationFrame(tickCursor);
  }

  /* ------------------------------------------------------------------------
     9. INTERACTIVE PAIRING CONCIERGE & MENU SPOTLIGHT
     ------------------------------------------------------------------------ */
  function renderMoodPairing(moodKey, animate = true) {
    activeMood = moodKey;
    const data = MOOD_PAIRINGS[moodKey];
    if (!data) return;

    document.querySelectorAll(".mood-pill").forEach((pill) => {
      pill.classList.toggle("is-active", pill.getAttribute("data-mood") === moodKey);
    });

    const box = document.getElementById("conciergeResult");
    const apply = () => {
      document.getElementById("conciergeImg").src = data.img;
      document.getElementById("conciergeTag").textContent = data.tag[currentLang];
      document.getElementById("conciergeCombo").textContent = data.combo[currentLang];
      document.getElementById("conciergeNote").textContent = data.note[currentLang];
      document.getElementById("conciergeTotal").textContent = data.total;
      box?.classList.remove("is-updating");
    };

    if (animate && box && !prefersReducedMotion) {
      box.classList.add("is-updating");
      window.setTimeout(apply, 140);
    } else {
      apply();
    }
  }

  function updateSpotlight(item, catKey) {
    const imgEl = document.getElementById("spotlightImg");
    const badgeEl = document.getElementById("spotlightBadge");
    const catEl = document.getElementById("spotlightCat");
    const priceEl = document.getElementById("spotlightPrice");
    const titleEl = document.getElementById("spotlightTitle");
    const descEl = document.getElementById("spotlightDesc");
    if (!imgEl) return;

    imgEl.src = item.img;
    imgEl.alt = item.name[currentLang];
    badgeEl.textContent = item.badge[currentLang];
    const tabMap = {
      brunch: "tabBrunch",
      bowls: "tabBowls",
      monday: "tabMonday",
      coffee: "tabCoffee"
    };
    catEl.textContent = I18N[currentLang][tabMap[catKey]];
    priceEl.textContent = item.price;
    titleEl.textContent = item.name[currentLang];
    descEl.textContent = item.desc[currentLang];
  }

  function renderMenuCategory(catKey, animate = true) {
    activeCategory = catKey;
    const items = MENU_DATA[catKey] || [];
    const listEl = document.getElementById("menuList");
    if (!listEl) return;

    document.querySelectorAll(".menu-tab").forEach((tab) => {
      const isMatch = tab.getAttribute("data-cat") === catKey;
      tab.classList.toggle("is-active", isMatch);
      tab.setAttribute("aria-selected", String(isMatch));
    });

    const draw = () => {
      listEl.innerHTML = "";
      items.forEach((item, idx) => {
        const row = document.createElement("div");
        row.className = `menu-row${idx === 0 ? " is-active" : ""}`;
        row.tabIndex = 0;

        const nameWrap = document.createElement("div");
        nameWrap.className = "menu-row__name";
        nameWrap.textContent = item.name[currentLang];

        const badge = document.createElement("span");
        badge.className = "menu-row__badge";
        badge.textContent = item.badge[currentLang];
        nameWrap.appendChild(badge);

        const desc = document.createElement("p");
        desc.className = "menu-row__desc";
        desc.textContent = item.desc[currentLang];

        const price = document.createElement("span");
        price.className = "menu-row__price";
        price.textContent = item.price;

        row.append(nameWrap, desc, price);

        const activate = () => {
          listEl.querySelectorAll(".menu-row").forEach((r) => r.classList.remove("is-active"));
          row.classList.add("is-active");
          updateSpotlight(item, catKey);
        };
        row.addEventListener("pointerenter", activate);
        row.addEventListener("focus", activate);
        row.addEventListener("click", activate);
        listEl.appendChild(row);
      });

      if (items[0]) updateSpotlight(items[0], catKey);
      listEl.classList.remove("is-fading");
    };

    if (animate && !prefersReducedMotion) {
      listEl.classList.add("is-fading");
      window.setTimeout(draw, 140);
    } else {
      draw();
    }
  }

  function initMenuAndConcierge() {
    document.querySelectorAll(".mood-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderMoodPairing(btn.getAttribute("data-mood") || "morning");
      });
    });

    document.querySelectorAll(".menu-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        renderMenuCategory(tab.getAttribute("data-cat") || "brunch");
      });
    });

    renderMoodPairing("morning", false);
    renderMenuCategory("brunch", false);
  }

  /* ------------------------------------------------------------------------
     10. SCROLL REVEALS, COPY TOAST, LIGHTBOX, RESERVATION MODAL & MOBILE DRAWER
     ------------------------------------------------------------------------ */
  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-visible");
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
  }

  function initRevealObserver() {
    const els = document.querySelectorAll(".reveal-up");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    els.forEach((el) => io.observe(el));
  }

  function closeMobileDrawer() {
    const drawer = document.getElementById("mobileDrawer");
    const burger = document.getElementById("menuBurger");
    if (!drawer || !burger) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    burger.setAttribute("aria-expanded", "false");
  }

  function initUtilities() {
    // Copy buttons
    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const val = btn.getAttribute("data-copy") || "";
        try {
          await navigator.clipboard.writeText(val);
        } catch (_) {}
        showToast(`${I18N[currentLang].copiedToast}: ${val}`);
      });
    });

    // Mobile drawer
    const burger = document.getElementById("menuBurger");
    const drawer = document.getElementById("mobileDrawer");
    if (burger && drawer) {
      burger.addEventListener("click", () => {
        const opening = !drawer.classList.contains("is-open");
        drawer.classList.toggle("is-open", opening);
        drawer.setAttribute("aria-hidden", String(!opening));
        burger.setAttribute("aria-expanded", String(opening));
      });
    }

    // Lightbox
    const lightbox = document.getElementById("lightbox");
    const lbImg = document.getElementById("lightboxImg");
    const lbCap = document.getElementById("lightboxCaption");
    let lbIndex = 0;

    const showLightbox = (idx) => {
      lbIndex = (idx + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
      const item = GALLERY_ITEMS[lbIndex];
      lbImg.src = item.src;
      lbCap.textContent = I18N[currentLang][item.capKey];
      lbImg.alt = lbCap.textContent;
      if (!lightbox.open) lightbox.showModal();
    };

    document.querySelectorAll("[data-lightbox]").forEach((card) => {
      const open = () => showLightbox(parseInt(card.getAttribute("data-lightbox") || "0", 10));
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });

    document.getElementById("lightboxClose")?.addEventListener("click", () => lightbox.close());
    document.getElementById("lightboxPrev")?.addEventListener("click", () => showLightbox(lbIndex - 1));
    document.getElementById("lightboxNext")?.addEventListener("click", () => showLightbox(lbIndex + 1));
    lightbox?.addEventListener("click", (e) => {
      if (e.target === lightbox) lightbox.close();
    });
    window.addEventListener("keydown", (e) => {
      if (!lightbox?.open) return;
      if (e.key === "ArrowLeft") showLightbox(lbIndex - 1);
      if (e.key === "ArrowRight") showLightbox(lbIndex + 1);
    });

    // Reservation Dialog
    const dialog = document.getElementById("reserveDialog");
    const form = document.getElementById("reserveForm");
    const confirmBox = document.getElementById("reserveConfirm");
    const summaryEl = document.getElementById("reserveSummary");
    const emailLink = document.getElementById("reserveEmailLink");
    const dateInput = document.getElementById("resDate");

    if (dateInput) {
      dateInput.value = new Date().toISOString().split("T")[0];
    }

    const openReserve = () => {
      if (form && confirmBox) {
        form.hidden = false;
        confirmBox.hidden = true;
      }
      dialog?.showModal();
    };

    ["openReserveHeader", "openReserveVisit", "openReserveMobile"].forEach((id) => {
      document.getElementById(id)?.addEventListener("click", openReserve);
    });
    document.getElementById("closeReserveDialog")?.addEventListener("click", () => dialog?.close());
    dialog?.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("resName")?.value.trim() || "Guest";
      const date = document.getElementById("resDate")?.value || "";
      const time = document.getElementById("resTime")?.value || "";
      const guests = document.getElementById("resGuests")?.value || "";
      const seating = document.getElementById("resSeating")?.value || "";

      const summary = currentLang === "ka"
        ? `მადლობა, ${name}! მოთხოვნა მომზადდა: ${date}, ${time} · ${guests} (${seating}). გთხოვთ დაადასტუროთ ზარით ან ელფოსტით.`
        : `Thank you, ${name}! Your request for ${guests} on ${date} at ${time} (${seating}) is ready. Confirm instantly by phone or email below.`;

      summaryEl.textContent = summary;
      const subject = encodeURIComponent(`Cafe Mziuri Reservation — ${date} ${time} (${guests})`);
      const body = encodeURIComponent(`Name: ${name}\nDate: ${date}\nTime: ${time}\nGuests: ${guests}\nPreference: ${seating}`);
      emailLink.href = `mailto:cafemziuri@gmail.com?subject=${subject}&body=${body}`;

      form.hidden = true;
      confirmBox.hidden = false;
    });
  }

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initCurtain();
    updateLiveStatus();
    initLanguageToggle();
    initHeroAtmosphere();
    initScrollChoreography();
    init3DCraftAndCursor();
    initMenuAndConcierge();
    initRevealObserver();
    initUtilities();
  });
})();
