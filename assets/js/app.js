(function() {
  'use strict';

  const MODE = "mpa";
  const IMAGES = {"logo.png": "assets/images/logo.png", "prod_mix_grill.jpg": "assets/images/prod_mix_grill.jpg", "prod_kofta.jpg": "assets/images/prod_kofta.jpg", "prod_pane.jpg": "assets/images/prod_pane.jpg", "prod_bechamel.jpg": "assets/images/prod_bechamel.jpg", "prod_chicken_stock.jpg": "assets/images/prod_chicken_stock.jpg", "prod_beef_stock.jpg": "assets/images/prod_beef_stock.jpg", "prod_shawarma.jpg": "assets/images/prod_shawarma.jpg", "prod_kabsa.jpg": "assets/images/prod_kabsa.jpg", "prod_molokhia.jpg": "assets/images/prod_molokhia.jpg", "prod_mahshi.jpg": "assets/images/prod_mahshi.jpg", "prod_seven_spices.jpg": "assets/images/prod_seven_spices.jpg", "prod_fajita.jpg": "assets/images/prod_fajita.jpg", "prod_shish_taouk.jpg": "assets/images/prod_shish_taouk.jpg", "prod_burger.jpg": "assets/images/prod_burger.jpg", "popcorn_pizza.jpg": "assets/images/popcorn_pizza.jpg", "popcorn_sausage.jpg": "assets/images/popcorn_sausage.jpg", "popcorn_chili_lemon.jpg": "assets/images/popcorn_chili_lemon.jpg", "popcorn_ketchup.jpg": "assets/images/popcorn_ketchup.jpg", "hero_spices.jpg": "assets/images/hero_spices.jpg", "mix_grill_dish.jpg": "assets/images/mix_grill_dish.jpg", "crispy_pane_dish.jpg": "assets/images/crispy_pane_dish.jpg", "factory_export.jpg": "assets/images/factory_export.jpg", "egyptian_feast.jpg": "assets/images/egyptian_feast.jpg", "exh_foodafrica_01.jpg": "assets/images/exh_foodafrica_01.jpg", "exh_foodafrica_02.jpg": "assets/images/exh_foodafrica_02.jpg", "exh_foodafrica_03.jpg": "assets/images/exh_foodafrica_03.jpg", "exh_foodafrica_04.jpg": "assets/images/exh_foodafrica_04.jpg", "exh_foodafrica_05.jpg": "assets/images/exh_foodafrica_05.jpg", "exh_foodafrica_06.jpg": "assets/images/exh_foodafrica_06.jpg", "exh_foodafrica_07.jpg": "assets/images/exh_foodafrica_07.jpg", "exh_foodafrica_08.jpg": "assets/images/exh_foodafrica_08.jpg", "exh_foodafrica_09.jpg": "assets/images/exh_foodafrica_09.jpg", "exh_foodafrica_10.jpg": "assets/images/exh_foodafrica_10.jpg", "exh_foodafrica_11.jpg": "assets/images/exh_foodafrica_11.jpg", "exh_foodafrica_12.jpg": "assets/images/exh_foodafrica_12.jpg", "exh_foodafrica_13.jpg": "assets/images/exh_foodafrica_13.jpg", "exh_foodafrica_14.jpg": "assets/images/exh_foodafrica_14.jpg", "exh_foodafrica_15.jpg": "assets/images/exh_foodafrica_15.jpg", "exh_foodafrica_16.jpg": "assets/images/exh_foodafrica_16.jpg", "exh_foodafrica_17.jpg": "assets/images/exh_foodafrica_17.jpg", "exh_foodafrica_18.jpg": "assets/images/exh_foodafrica_18.jpg", "exh_foodafrica_19.jpg": "assets/images/exh_foodafrica_19.jpg", "exh_foodafrica_20.jpg": "assets/images/exh_foodafrica_20.jpg", "exh_foodafrica_21.jpg": "assets/images/exh_foodafrica_21.jpg", "exh_foodafrica_22.jpg": "assets/images/exh_foodafrica_22.jpg", "exh_tuttofood_01.jpg": "assets/images/exh_tuttofood_01.jpg", "exh_tuttofood_02.jpg": "assets/images/exh_tuttofood_02.jpg", "exh_tuttofood_03.jpg": "assets/images/exh_tuttofood_03.jpg", "exh_tuttofood_04.jpg": "assets/images/exh_tuttofood_04.jpg", "exh_tuttofood_05.jpg": "assets/images/exh_tuttofood_05.jpg", "exh_tuttofood_06.jpg": "assets/images/exh_tuttofood_06.jpg", "exh_tuttofood_07.jpg": "assets/images/exh_tuttofood_07.jpg", "exh_tuttofood_08.jpg": "assets/images/exh_tuttofood_08.jpg", "exh_tuttofood_09.jpg": "assets/images/exh_tuttofood_09.jpg", "exh_tuttofood_10.jpg": "assets/images/exh_tuttofood_10.jpg", "exh_tuttofood_11.jpg": "assets/images/exh_tuttofood_11.jpg", "exh_tuttofood_12.jpg": "assets/images/exh_tuttofood_12.jpg", "exh_tuttofood_13.jpg": "assets/images/exh_tuttofood_13.jpg", "exh_tuttofood_14.jpg": "assets/images/exh_tuttofood_14.jpg", "exh_tuttofood_15.jpg": "assets/images/exh_tuttofood_15.jpg", "exh_tuttofood_16.jpg": "assets/images/exh_tuttofood_16.jpg", "exh_tuttofood_17.jpg": "assets/images/exh_tuttofood_17.jpg", "exh_tuttofood_18.jpg": "assets/images/exh_tuttofood_18.jpg"};
  const I18N = {"ar": {"topbar_tag": "خلطات من أم الدنيا لكل الدنيا", "topbar_loc": "مدينة بدر، القاهرة • مصر", "brand_ar": "ويلز فوود", "brand_sub": "COOKING SOLUTIONS", "nav_home": "الرئيسية", "nav_about": "عن الشركة", "nav_products": "المنتجات", "nav_quality": "الجودة والسلامة", "nav_b2b": "التصدير والـ B2B", "nav_exhibitions": "المعارض", "nav_recipes": "مطبخ ويلز", "nav_contact": "تواصل معنا", "lang_toggle": "English", "hero_eyebrow": "سر الطبخ في ويلز • خلطات من أم الدنيا لكل الدنيا", "hero_h1_1": "حلول الطهي والتوابل المصرية ", "hero_h1_gold": "بمعايير عالمية", "hero_lead": "شركة ويلز فوود المصرية متخصصة في خلط وتعبئة التوابل والبهارات وإضافات الأغذية الطبيعية 100% بدون مواد حافظة — نخدم ملايين البيوت المصرية، ونورد للمطاعم والأسواق الأفريقية والعالمية بأكثر من 179 صنفاً.", "cta_products": "استكشف الكتالوج الكامل", "cta_b2b": "اطلب عرض سعر للتصدير والجملة", "trust_1": "أعشاب طبيعية 100% وخالية من المواد الحافظة", "trust_2": "عارض رسمي في Food Africa وTuttoFood", "trust_3": "تجزئة (B2C) + مطاعم وتصنيع للغير (B2B)", "hero_cap_title": "تشكيلة ويلز فوود الاحترافية", "hero_cap_sub": "من مطبخك في مصر إلى أسواق أفريقيا والعالم", "kpi_1_val": "+179", "kpi_1_lbl": "منتج وخلطة غذائية", "kpi_1_sub": "تجزئة (10–150 جم) وجملة (1.2–5 كجم)", "kpi_2_val": "491K+", "kpi_2_lbl": "متابع على فيسبوك", "kpi_2_sub": "صفحة موثّقة بنسبة توصية 98%", "kpi_3_val": "17M+", "kpi_3_lbl": "مشاهدة لحملاتنا", "kpi_3_sub": "#سر_الطبخ_في_ويلز", "kpi_4_val": "100%", "kpi_4_lbl": "أعشاب وتوابل طبيعية", "kpi_4_sub": "خالية من المواد الحافظة", "home_hero_kicker": "المنتجات الأكثر طلباً في مصر", "home_hero_title": "الخلطات البطلة التي صنعت ثقة المطبخ المصري", "home_hero_desc": "من تتبيلة المشويات التي حققت مليون مشاهدة على فيسبوك، إلى كفتة الحاتي والبانيه المقرمش والبشاميل الأكثر مبيعاً على نون وسبينس.", "channels_kicker": "حلول متكاملة لكل شريك", "channels_title": "توازن مثالي بين المطبخ المنزلي وقطاع الأعمال والتصدير", "b2c_title": "للمستهلك والمنزل (B2C)", "b2c_desc": "أكياس وعبوات عملية تختصر وقت التحضير وتضمن طعم المطاعم الفاخر في كل وجبة.", "b2c_l1": "متوفرة في سبينس مصر، نون، وكبرى السوبرماركت", "b2c_l2": "خالية من المواد الحافظة وبنكهات متوازنة 100%", "b2c_l3": "وصفات سهلة ومجربة مع الشيفات في مطبخ ويلز", "b2c_btn": "تصفح مطبخ ويلز والوصفات", "b2b_title": "للتجار والمطاعم والتصدير (B2B & Africa Export)", "b2b_desc": "عبوات اقتصادية للمطاعم والفنادق والمصانع (1.25 إلى 5 كجم) مع تصنيع للغير (Private Label) وشحن لأفريقيا والعالم.", "b2b_l1": "شحن مرن: كراتين، باليت أوروبي، وحاويات كاملة من مصر", "b2b_l2": "خدمة التصنيع والطباعة بالعلامة الخاصة (Private Label)", "b2b_l3": "ثبات تام في المذاق والجودة لسلاسل المطاعم (HoReCa)", "b2b_btn": "اطلب كتالوج التصدير وعرض السعر", "aeo_kicker": "إجابات مباشرة • SEO & AEO", "aeo_title": "كل ما تحتاج معرفته عن شركة ويلز فوود المصرية", "aeo_box_h": "ملخص تعريفي سريع عن Weal's Food", "aeo_box_p": "ويلز فوود (Weal's Food) شركة صناعات غذائية مصرية متخصصة في خلط وتعبئة التوابل والبهارات وإضافات الأغذية بمدينة بدر بالقاهرة ومدينة السادات بالمنوفية. تقدم أكثر من 179 منتجاً طبيعياً خالياً من المواد الحافظة للسوق المصري وتصدير أفريقيا (Food Africa).", "footer_about": "شركة مصرية متخصصة في عمل جميع الخلطات الخاصة بالأكلات وإضافات الأغذية بمعايير جودة عالمية للسوق المصري والأفريقي.", "footer_links_h": "روابط سريعة", "footer_products_h": "أبرز المنتجات", "footer_contact_h": "بيانات التواصل والمصانع", "footer_copy": "© 2026 شركة ويلز فوود (Weal's Food — Cooking Solutions). جميع الحقوق محفوظة. رقم التسجيل الضريبي: 400-494-582", "filter_all": "جميع المنتجات (15)", "filter_grill": "مشاوي وتتبيلات", "filter_egyptian": "خلطات مصرية وشرقية", "filter_coatings": "بانيه وبشاميل", "filter_stocks": "المرقة (دجاج ولحم)", "filter_snacks": "نكهات الفشار", "channel_all": "كل العبوات (تجزئة + جملة)", "channel_b2c": "عبوات التجزئة (B2C)", "channel_b2b": "عبوات الجملة والمطاعم (B2B)", "search_placeholder": "ابحث عن منتج (مشاوي، كفتة، محشي، ملوخية، فاهيتا...)", "btn_details": "المواصفات", "btn_quote": "طلب سعر جملة", "btn_recipe": "عرض خطوات الوصفة", "form_success": "تم استلام طلبك بنجاح! سيتواصل معك فريق مبيعات وتصدير ويلز فوود خلال 24 ساعة."}, "en": {"topbar_tag": "Blends from Egypt to the World", "topbar_loc": "Badr City, Cairo • Egypt", "brand_ar": "Weal's Food", "brand_sub": "COOKING SOLUTIONS", "nav_home": "Home", "nav_about": "About Us", "nav_products": "Products", "nav_quality": "Quality & Safety", "nav_b2b": "B2B & Africa Export", "nav_exhibitions": "Exhibitions", "nav_recipes": "Weal's Kitchen", "nav_contact": "Contact Us", "lang_toggle": "العربية", "hero_eyebrow": "The Secret of Cooking • Blends from Egypt to the World", "hero_h1_1": "Egyptian Culinary Blends & Spices ", "hero_h1_gold": "Built to Global Standards", "hero_lead": "Weal's Food is an Egyptian food manufacturer specializing in blending and packing 100% natural, preservative-free spices, marinades, stocks, and food additives — serving Egyptian households, HoReCa kitchens, and African export markets with 179+ SKUs.", "cta_products": "Explore Full Catalog", "cta_b2b": "Request Export / B2B Quote", "trust_1": "100% Natural Herbs • Preservative-Free", "trust_2": "Active Exhibitor at Food Africa & TuttoFood", "trust_3": "Retail (B2C) + HoReCa & Private Label (B2B)", "hero_cap_title": "Weal's Food Culinary Portfolio", "hero_cap_sub": "Crafted in Egypt for Africa & Global Markets", "kpi_1_val": "179+", "kpi_1_lbl": "Culinary SKUs", "kpi_1_sub": "Retail (10–150g) & HoReCa (1.2–5kg)", "kpi_2_val": "491K+", "kpi_2_lbl": "Facebook Followers", "kpi_2_sub": "Verified page • 98% recommended", "kpi_3_val": "17M+", "kpi_3_lbl": "Campaign Views", "kpi_3_sub": "#TheSecretOfCooking", "kpi_4_val": "100%", "kpi_4_lbl": "Natural Herbs & Spices", "kpi_4_sub": "Zero preservatives", "home_hero_kicker": "Egypt's Best-Selling Blends", "home_hero_title": "Hero Products Trusted Across Egyptian Kitchens", "home_hero_desc": "From our 1M-view Mix Grill seasoning to top-rated Haty Kofta, Fresh Crunch Pane, and Creamy Béchamel across Spinneys Egypt and Noon.", "channels_kicker": "Built for Every Partner", "channels_title": "Balanced Excellence for Home Kitchens & Commercial Export", "b2c_title": "For Consumers & Homes (B2C)", "b2c_desc": "Precision-portioned sachets and tubs that simplify prep and guarantee authentic restaurant flavor in every meal.", "b2c_l1": "Available at Spinneys Egypt, Noon, and leading supermarkets", "b2c_l2": "100% natural herbs with zero preservatives", "b2c_l3": "Chef-tested Egyptian & international recipes", "b2c_btn": "Browse Weal's Kitchen Recipes", "b2b_title": "For Importers, HoReCa & Export (B2B & Africa)", "b2b_desc": "Commercial 1.25kg–5kg packs for restaurants and food processors, plus Private Label (OEM) and Africa-wide export logistics.", "b2b_l1": "Flexible shipping: Cartons, Euro-Pallets & Full Containers", "b2b_l2": "Turnkey Private Label printing & custom spice blending", "b2b_l3": "Consistent batch-to-batch flavor for restaurant chains", "b2b_btn": "Request Export Catalog & RFQ", "aeo_kicker": "Direct Answers • SEO & AEO", "aeo_title": "Everything You Need to Know About Weal's Food Egypt", "aeo_box_h": "Quick Company Fact Sheet", "aeo_box_p": "Weal's Food is an Egyptian food manufacturing company specializing in spice blending, marinades, stocks, coatings, and snack seasonings, with facilities in Badr City (Cairo) and Sadat City (Monufia). Its 179+ preservative-free SKUs serve Egyptian retail, HoReCa, Private Label, and Africa export.", "footer_about": "Egyptian manufacturer specializing in culinary spice mixes, stocks, coatings, and food additives for Egypt, Africa, and global markets.", "footer_links_h": "Quick Links", "footer_products_h": "Featured Products", "footer_contact_h": "Contacts & Facilities", "footer_copy": "© 2026 Weal's Food (Cooking Solutions). All rights reserved. Egypt Tax Reg: 400-494-582", "filter_all": "All Products (15)", "filter_grill": "Grill & Marinades", "filter_egyptian": "Egyptian & Oriental", "filter_coatings": "Pane & Béchamel", "filter_stocks": "Stocks (Chicken & Beef)", "filter_snacks": "Popcorn Flavors", "channel_all": "All Pack Sizes (B2C + B2B)", "channel_b2c": "Retail Packs (B2C)", "channel_b2b": "Wholesale & HoReCa (B2B)", "search_placeholder": "Search products (Grill, Kofta, Mahshi, Molokhia, Fajita...)", "btn_details": "Specs", "btn_quote": "Request B2B Quote", "btn_recipe": "View Recipe Steps", "form_success": "Thank you! Your inquiry has been received. Weal's Food sales & export team will respond within 24 hours."}};
  const PRODUCTS = [{"id": "mix-grill", "category": "grill", "channel": ["b2c", "b2b"], "hero": true, "badge_ar": "الأشهر • 1M+ مشاهدة", "badge_en": "Hero • 1M+ Reel Views", "name_ar": "تتبيلة المشويات (Mix Grill)", "name_en": "Weal's Mix Grill Seasoning", "img": "prod_mix_grill.jpg", "retail_ar": "كيس 50 جم • خالي من المواد الحافظة", "retail_en": "50g Retail Sachet • Preservative-Free", "b2b_ar": "عبوة 1.5 كجم • كرتونة 4 قطع (32.5×32.5×17 سم)", "b2b_en": "1.5kg Jar • Carton of 4 pcs (32.5×32.5×17 cm)", "desc_ar": "تتبيلة المشاوي الأشهر من ويلز فوود للحوم والدواجن، تمنحك طعم الشواء الأصلي بأعشاب وتوابل طبيعية 100%.", "desc_en": "Weal's signature aromatic charcoal-grill blend for beef and poultry, crafted from 100% natural herbs and spices.", "usage_ar": "تُضاف مباشرة على اللحوم أو الدجاج قبل الشواء بـ 30 دقيقة.", "usage_en": "Rub directly onto beef or chicken 30 minutes before grilling."}, {"id": "kofta-haty", "category": "grill", "channel": ["b2c", "b2b"], "hero": true, "badge_ar": "تقييم 5.0★ على نون", "badge_en": "Top Rated 5.0★ on Noon", "name_ar": "تتبيلة كفتة الحاتي (Kofta Mix)", "name_en": "Weal's El-Haty Kofta Mix", "img": "prod_kofta.jpg", "retail_ar": "كيس 50 جم • عبوة 100 جم (تكفي لعمل 1 كجم كفتة لكل 50 جم)", "retail_en": "50g Sachet • 100g Tub (#19 Powdered Spices on Noon)", "b2b_ar": "عبوات مطاعم 1.25 كجم – 1.5 كجم", "b2b_en": "1.25kg – 1.5kg HoReCa Tubs", "desc_ar": "سر كفتة وطرب الحاتي المصرية المتماسكة برائحة الفحم والتوابل الشرقية المتوازنة بدون مواد حافظة.", "desc_en": "Authentic Egyptian Haty Kofta spice blend engineered for juicy texture and balanced oriental aroma.", "usage_ar": "تُخلط 50 جم لكل كيلو لحم مفروم مع بصل مبشور وتُشوى.", "usage_en": "Mix 50g per 1kg minced beef with grated onion and grill."}, {"id": "fresh-crunch-pane", "category": "coatings", "channel": ["b2c", "b2b"], "hero": true, "badge_ar": "الأسرع نفاداً على نون وسبينس", "badge_en": "Selling Out Fast • Noon & Spinneys", "name_ar": "خلطة البانيه المقرمش (Fresh Crunch)", "name_en": "Fresh Crunch Original Pane Mix", "img": "prod_pane.jpg", "retail_ar": "كيس 85 جم (حجم أكبر) • متوفر أصلي وحار", "retail_en": "85g Jumbo Sachet • Original & Spicy", "b2b_ar": "عبوات بروست وبريدينج 1.2 كجم و4 كجم للمطاعم", "b2b_en": "1.2kg & 4kg Broast/Breading HoReCa Packs", "desc_ar": "طبقة قرمشة ذهبية ثابتة للدجاج واللحوم والخضروات، متماسكة ولا تشرب الزيت لتجهيز البانيه في دقائق.", "desc_en": "Golden extra-crispy coating for chicken, meats, and vegetables with crisp bite and minimal oil absorption.", "usage_ar": "تُغلف شرائح الدجاج مباشرة وتُقلى في زيت ساخن حتى اللون الذهبي.", "usage_en": "Coat chicken cutlets evenly and fry until crisp and golden."}, {"id": "bechamel", "category": "coatings", "channel": ["b2c", "b2b"], "hero": true, "badge_ar": "تقييم 4.8★–5.0★", "badge_en": "Rated 4.8★–5.0★", "name_ar": "صوص البشاميل بالكريمة (Creamy Béchamel)", "name_en": "Creamy Béchamel Sauce Mix", "img": "prod_bechamel.jpg", "retail_ar": "كيس 60 جم • طبيعي 100%", "retail_en": "60g Retail Sachet • 100% Natural", "b2b_ar": "متوفر للتوريد بالتعاقد للكميات والمطاعم", "b2b_en": "Available for bulk HoReCa contract supply", "desc_ar": "قوام بشاميل ناعم وكريمي بدون تكتلات لتحضير المكرونة بالبشاميل واللازانيا بطعم غني وسريع.", "desc_en": "Smooth, lump-free creamy béchamel sauce mix for classic Egyptian pasta bake and lasagna.", "usage_ar": "يُذاب محتوى الكيس في لتر حليب بارد ويُقلب على نار متوسطة حتى يثقل.", "usage_en": "Whisk sachet into 1L cold milk over medium heat until thick."}, {"id": "chicken-stock", "category": "stocks", "channel": ["b2c", "b2b"], "hero": false, "badge_ar": "تجزئة ومطاعم حتى 5 كجم", "badge_en": "Retail & 5kg HoReCa", "name_ar": "مرقة الدجاج (Chicken Bouillon)", "name_en": "Weal's Chicken Bouillon Stock", "img": "prod_chicken_stock.jpg", "retail_ar": "عبوة 100 جم و150 جم فورية الذوبان", "retail_en": "100g & 150g Instant-Dissolve Tub", "b2b_ar": "عبوات 2 كجم و5 كجم • كرتونة 4 قطع (20.5 كجم)", "b2b_en": "2kg & 5kg Buckets • Carton of 4 pcs (20.5kg)", "desc_ar": "مرقة دجاج غنية بتوابل وأعشاب طبيعية خالية من المواد الحافظة لتعزيز نكهة الشوربات والأرز والطواجن.", "desc_en": "Rich preservative-free chicken bouillon powder crafted to deepen flavor in soups, rice, and stews.", "usage_ar": "ملعقة صغيرة لكل لتر ماء مغلي أو تُضاف مباشرة أثناء الطهي.", "usage_en": "Dissolve 1 tsp per liter of hot water or season directly."}, {"id": "beef-stock", "category": "stocks", "channel": ["b2c", "b2b"], "hero": false, "badge_ar": "نكهة اللحم الغنية", "badge_en": "Rich Savory Beef Stock", "name_ar": "مرقة اللحم البقري (Beef Stock)", "name_en": "Weal's Beef Stock", "img": "prod_beef_stock.jpg", "retail_ar": "عبوة تجزئة محكمة الغلق", "retail_en": "Sealed Retail Container", "b2b_ar": "عبوات مطاعم ومصانع 2 كجم و5 كجم", "b2b_en": "2kg & 5kg Commercial HoReCa Buckets", "desc_ar": "مرقة لحم بقري مركزة تمنح الطواجن والصلصات والشوربات عمقاً شهياً وثباتاً في المذاق للمنازل والمطابخ المركزية.", "desc_en": "Concentrated savory beef stock powder delivering rich depth to stews, sauces, and central-kitchen recipes.", "usage_ar": "تُضاف مباشرة للشوربات أو الصلصات أو الأرز أثناء الطهي.", "usage_en": "Stir directly into broths, gravies, or braised dishes."}, {"id": "shawarma", "category": "grill", "channel": ["b2c", "b2b"], "hero": false, "badge_ar": "طعم شاورما المطاعم", "badge_en": "Authentic Street-Style", "name_ar": "تتبيلة الشاورما السوري (Shawarma Marinade)", "name_en": "Syrian Shawarma Marinade", "img": "prod_shawarma.jpg", "retail_ar": "كيس 50 جم", "retail_en": "50g Retail Sachet", "b2b_ar": "عبوات مطاعم 4 كجم للشاورما", "b2b_en": "4kg Commercial Restaurant Packs", "desc_ar": "توليفة الشاورما السوري الأصلية بتوابل طبيعية 100% تمنحك طعم مطاعم الشاورما في بيتك أو مطعمك.", "desc_en": "Authentic Syrian shawarma spice profile engineered for consistent restaurant-grade taste.", "usage_ar": "تُخلط مع الزبادي والزيت وتُتبل بها شرائح الدجاج أو اللحم.", "usage_en": "Blend with yogurt and oil to marinate sliced chicken or beef."}, {"id": "kabsa", "category": "egyptian", "channel": ["b2c", "b2b"], "hero": false, "badge_ar": "أرز بسمتي وكبسة", "badge_en": "Gulf & Oriental Rice", "name_ar": "خلطة أرز الكبسة (Kabsa Rice)", "name_en": "Kabsa & Basmati Rice Mix", "img": "prod_kabsa.jpg", "retail_ar": "عبوة 100 جم • كيس 40 جم", "retail_en": "100g Tub • 40g Retail Sachet", "b2b_ar": "عبوات جملة ومطاعم 2 كجم و5 كجم", "b2b_en": "2kg & 5kg Bulk Packs", "desc_ar": "مزيج عطري متوازن من الهيل والكركم والقرفة والبهارات الطبيعية لأرز كبسة وبسمتي بلون ذهبي ورائحة فاخرة.", "desc_en": "Fragrant blend of cardamom, turmeric, cinnamon, and natural spices for golden aromatic Kabsa rice.", "usage_ar": "تُضاف مع مرق الأرز أثناء الطهي للحصول على لون وطعم مثالي.", "usage_en": "Stir into cooking broth with basmati rice for rich golden aroma."}, {"id": "molokhia", "category": "egyptian", "channel": ["b2c", "b2b"], "hero": false, "badge_ar": "تقييم 4.6★ على نون", "badge_en": "Rated 4.6★ on Noon", "name_ar": "خلطة الملوخية (Molokhia Mix)", "name_en": "Egyptian Molokhia Mix", "img": "prod_molokhia.jpg", "retail_ar": "كيس 40 جم • خالي من المواد الحافظة", "retail_en": "40g Retail Sachet • Preservative-Free", "b2b_ar": "عبوة مطاعم 1.5 كجم", "b2b_en": "1.5kg Foodservice Tub", "desc_ar": "توابل الملوخية المصرية الأصيلة بالكزبرة والثوم والأعشاب الطبيعية لضبط الطشة والمذاق البيتي من أول مرة.", "desc_en": "Classic Egyptian Molokhia seasoning with balanced coriander, garlic, and natural herbs.", "usage_ar": "تُضاف مباشرة للملوخية أو لطشة الثوم بالسمن.", "usage_en": "Add directly to simmering Molokhia or garlic-ghee ta'sheya."}, {"id": "mahshi", "category": "egyptian", "channel": ["b2c", "b2b"], "hero": false, "badge_ar": "تراث المطبخ المصري", "badge_en": "Egyptian Classic", "name_ar": "خلطة المحشي (Mahshi Mix)", "name_en": "Egyptian Mahshi Mix", "img": "prod_mahshi.jpg", "retail_ar": "كيس 40 جم", "retail_en": "40g Retail Sachet", "b2b_ar": "عبوة مطاعم 1.5 كجم", "b2b_en": "1.5kg Foodservice Tub", "desc_ar": "خلطة بهارات وأعشاب طبيعية مخصصة لتسبيكة وأرز المحشي بجميع أنواعه بنكهة مصرية أصيلة ومتوازنة.", "desc_en": "Traditional Egyptian herb-and-spice blend tailored for stuffed vegetables (Mahshi) rice fillings.", "usage_ar": "تُضاف مباشرة لخلطة الأرز والصلصة والخضرة قبل الحشو.", "usage_en": "Mix directly into Mahshi rice, tomato sauce, and fresh herbs."}, {"id": "seven-spices", "category": "egyptian", "channel": ["b2c", "b2b"], "hero": false, "badge_ar": "أساس كل مطبخ", "badge_en": "Kitchen Essential", "name_ar": "خلطة السبع بهارات (Seven Spices)", "name_en": "Weal's Seven Spices Blend", "img": "prod_seven_spices.jpg", "retail_ar": "عبوة 100 جم • كيس 11 جم", "retail_en": "100g Tub • 11g Sachet", "b2b_ar": "عبوات مطاعم وجملة حسب الطلب", "b2b_en": "Commercial Bulk Packs Available", "desc_ar": "مزيج شرقي فاخر يجمع سبعة توابل طبيعية منتقاة لتتبيل اللحوم والدواجن والأرز والصلصات والطواجن اليومية.", "desc_en": "Premium Middle Eastern blend of seven select natural spices for meats, poultry, rice, and daily stews.", "usage_ar": "تُضاف حسب الرغبة لمختلف الوصفات الشرقية واليومية.", "usage_en": "Season meats, sauces, and rice dishes to taste."}, {"id": "fajita", "category": "grill", "channel": ["b2c", "b2b"], "hero": false, "badge_ar": "تقييم 5.0★ على نون", "badge_en": "Rated 5.0★ on Noon", "name_ar": "توابل الفاهيتا المكسيكية (Mexican Fajitas)", "name_en": "Mexican Fajitas Seasoning", "img": "prod_fajita.jpg", "retail_ar": "كيس 50 جم", "retail_en": "50g Retail Sachet", "b2b_ar": "عبوات مطاعم 1.5 كجم", "b2b_en": "1.5kg Restaurant Tub", "desc_ar": "تتبيلة فاهيتا مكسيكية غنية بالتوابل المدخنة والأعشاب الطبيعية لتجهيز شرائح الدجاج واللحم مع الفلفل الألوان.", "desc_en": "Zesty Mexican-style fajita blend crafted for sizzling chicken or beef strips with bell peppers.", "usage_ar": "تُتبل شرائح الدجاج أو اللحم مع الزيت وتُشوح على نار عالية.", "usage_en": "Toss sliced chicken or beef with oil and sear on high heat."}, {"id": "shish-taouk", "category": "grill", "channel": ["b2c", "b2b"], "hero": false, "badge_ar": "تتبيلة مشاوي دجاج", "badge_en": "Charcoal Poultry Classic", "name_ar": "تتبيلة شيش طاووق (Shish Taouk)", "name_en": "Weal's Shish Taouk Marinade", "img": "prod_shish_taouk.jpg", "retail_ar": "كيس 50 جم • خالي من المواد الحافظة", "retail_en": "50g Retail Sachet • Preservative-Free", "b2b_ar": "عبوة مطاعم 1.5 كجم", "b2b_en": "1.5kg Restaurant Container", "desc_ar": "تتبيلة شيش طاووق متوازنة تمنح مكعبات الدجاج طراوة ولوناً شهياً وطعم المشويات الشامية والمصرية.", "desc_en": "Balanced Shish Taouk spice marinade delivering tender, flavorful grilled chicken skewers.", "usage_ar": "تُخلط مع الزبادي والزيت وتُتبل مكعبات الدجاج قبل الشواء.", "usage_en": "Combine with yogurt and oil, marinate chicken cubes, and grill."}, {"id": "burger", "category": "grill", "channel": ["b2c", "b2b"], "hero": false, "badge_ar": "تقييم 5.0★ على نون", "badge_en": "Rated 5.0★ on Noon", "name_ar": "خلطة البرجر (Burger Mix)", "name_en": "Weal's Burger Mix", "img": "prod_burger.jpg", "retail_ar": "كيس 50 جم", "retail_en": "50g Retail Sachet", "b2b_ar": "عبوات مطاعم ومصانع برجر 1.5 كجم", "b2b_en": "1.5kg Burger-Chain Bulk Packs", "desc_ar": "تتبيلة برجر احترافية تضبط قوام وطعم اللحم المفروم بنكهة المطاعم الأمريكية دون الحاجة لإضافات أخرى.", "desc_en": "Gourmet burger seasoning that delivers juicy, savory restaurant-style patties effortlessly.", "usage_ar": "يُخلط الكيس مع اللحم المفروم ويُشكل أقراصاً ويُشوى على الجريل.", "usage_en": "Blend sachet into ground beef, form patties, and sear."}, {"id": "popcorn", "category": "snacks", "channel": ["b2c", "b2b"], "hero": false, "badge_ar": "4 نكهات تفاعلية • تصدير وجملة", "badge_en": "4 Flavors Slider • Export & Bulk", "name_ar": "نكهات الفشار والوجبات الخفيفة (Popcorn Flavors)", "name_en": "Popcorn & Snack Seasonings", "img": "popcorn_pizza.jpg", "slides": [{"img": "popcorn_pizza.jpg", "label_ar": "طعم البيتزا", "label_en": "Pizza Flavor"}, {"img": "popcorn_sausage.jpg", "label_ar": "طعم السجق", "label_en": "Sausage Flavor"}, {"img": "popcorn_chili_lemon.jpg", "label_ar": "شطة وليمون", "label_en": "Chilli & Lemon"}, {"img": "popcorn_ketchup.jpg", "label_ar": "طعم الكاتشب", "label_en": "Ketchup Flavor"}], "retail_ar": "أكياس 10 جم وعبوات تجزئة • بدّل بين النكهات من الأعلى", "retail_en": "10g Sachets & Retail Tubs • Switch flavors above", "b2b_ar": "عبوات مصانع وسينمات 1.5 كجم و4 كجم • كرتونة 12 علبة (27×25×17 سم)", "b2b_en": "1.5kg & 4kg Snack-Factory Bulk • 12 Boxes/Carton (27×25×17 cm)", "desc_ar": "نكهات رش فورية للفشار والبطاطس والمقبلات بأعشاب وتوابل طبيعية 100% خالية من المواد الحافظة (بيتزا، سجق، شطة وليمون، كاتشب).", "desc_en": "Instant shake-on seasonings for popcorn, chips, and snacks crafted from 100% natural herbs with zero preservatives (Pizza, Sausage, Chilli & Lemon, Ketchup).", "usage_ar": "رش ورجّ مباشرة على الفشار أو البطاطس الساخنة.", "usage_en": "Sprinkle and toss directly over warm popcorn or fries."}];
  const RECIPES = [{"id": "rec-grill", "time_ar": "35 دقيقة", "time_en": "35 mins", "servings_ar": "4–6 أفراد", "servings_en": "4–6 servings", "product_ar": "تتبيلة المشويات 50 جم", "product_en": "Weal's Mix Grill 50g", "title_ar": "مشاوي الحاتي المشكلة على الفحم أو الجريل", "title_en": "Authentic Egyptian Mixed Grill Platter", "img": "mix_grill_dish.jpg", "summary_ar": "سر تتبيلة المشاوي الطرية المتبلة بعمق بدون أي بهارات إضافية.", "summary_en": "Deeply aromatic charcoal-style beef and chicken skewers with one balanced sachet.", "ingredients_ar": ["1 كجم لحم أو دجاج مقطع للشواء", "كيس تتبيلة مشاوي ويلز (50 جم)", "3 ملاعق كبيرة زيت زيتون أو ذرة", "عصير ليمونة وبصلة مبشورة"], "ingredients_en": ["1kg beef or chicken cubes", "1 sachet Weal's Mix Grill (50g)", "3 tbsp vegetable or olive oil", "Juice of 1 lemon + 1 grated onion"], "steps_ar": ["اخلط تتبيلة مشاوي ويلز مع الزيت وعصير الليمون وماء البصل جيداً.", "تبّل القطع واتركها من 30 دقيقة إلى ساعتين في الثلاجة.", "اشوِ القطع على فحم متوهج أو جريل ساخن مع التقليب حتى النضج وتُقدم مع الطحينة والبقدونس."], "steps_en": ["Whisk Weal's Mix Grill with oil, lemon juice, and onion juice.", "Marinate meat or chicken for 30 minutes to 2 hours chilled.", "Grill over hot charcoal or griddle until charred and juicy; serve with tahini and parsley."]}, {"id": "rec-pane", "time_ar": "20 دقيقة", "time_en": "20 mins", "servings_ar": "4 أفراد", "servings_en": "4 servings", "product_ar": "خلطة البانيه المقرمش 85 جم", "product_en": "Fresh Crunch Pane Mix 85g", "title_ar": "دجاج بانيه ذهبي مقرمش (Fresh Crunch)", "title_en": "Golden Extra-Crispy Chicken Pane", "img": "crispy_pane_dish.jpg", "summary_ar": "قرمشة ذهبية متماسكة بدون بيض إضافي أو تتبيلات معقدة.", "summary_en": "Crisp golden crust that holds firmly without complex multi-bowl prep.", "ingredients_ar": ["500 جم شرائح صدور دجاج بانيه", "كيس خلطة بانيه ويلز فريش كرانش (85 جم)", "ملعقتان حليب أو ماء بارد", "زيت للقلي"], "ingredients_en": ["500g chicken breast cutlets", "1 sachet Weal's Fresh Crunch Pane (85g)", "2 tbsp cold milk or water", "Oil for frying"], "steps_ar": ["اغمس شرائح الدجاج سريعاً في الحليب البارد ثم غلّفها بالكامل بخلطة بانيه ويلز مع الضغط الخفيف.", "اترك الشرائح ترتاح 5 دقائق لتثبيت الطبقة المقرمشة.", "اقلِ في زيت متوسط الحرارة حتى تكتسب لوناً ذهبياً مقرمشاً وقدّمها مع شرائح الليمون."], "steps_en": ["Dip cutlets briefly in cold milk, then press firmly into Weal's Fresh Crunch Pane Mix.", "Rest coated cutlets for 5 minutes so the crust binds cleanly.", "Fry in medium-hot oil until golden brown and serve with lemon wedges."]}, {"id": "rec-bechamel", "time_ar": "45 دقيقة", "time_en": "45 mins", "servings_ar": "6 أفراد", "servings_en": "6 servings", "product_ar": "صوص البشاميل بالكريمة 60 جم", "product_en": "Creamy Béchamel Mix 60g", "title_ar": "صينية مكرونة بالبشاميل الكريمي الذهبي", "title_en": "Classic Egyptian Creamy Pasta Béchamel", "img": "egyptian_feast.jpg", "summary_ar": "بشاميل غني وناعم بدون تكتلات يجهز في 7 دقائق فقط.", "summary_en": "Velvety, lump-free béchamel baked to a golden crust in minutes.", "ingredients_ar": ["400 جم مكرونة قلم مسلوقة", "350 جم لحم معصج", "كيس بشاميل ويلز بالكريمة (60 جم)", "1 لتر حليب بارد + ملعقة زبدة"], "ingredients_en": ["400g boiled penne pasta", "350g spiced minced beef", "1 sachet Weal's Béchamel Mix (60g)", "1L cold milk + 1 tbsp butter"], "steps_ar": ["أذب كيس بشاميل ويلز في لتر الحليب البارد ثم ارفعه على نار متوسطة مع التقليب المستمر.", "أضف الزبدة عندما يبدأ القوام في التماسك ليصبح كريمياً ناعماً.", "رص طبقات المكرونة واللحم المعصج وغطِّ الوجه بالبشاميل، ثم اخبزها على 200°م حتى تحمر."], "steps_en": ["Whisk Weal's Béchamel Mix into 1L cold milk and heat over medium flame, stirring continuously.", "Fold in butter once velvety thick.", "Layer pasta and seasoned beef, top with béchamel, and bake at 200°C until golden."]}];
  const FAQS = [{"q_ar": "ما هي شركة ويلز فوود (Weal's Food) وما أبرز منتجاتها؟", "q_en": "What is Weal's Food and what are its main products?", "a_ar": "ويلز فوود هي شركة مصرية رائدة في خلط وتعبئة التوابل والبهارات وإضافات الأغذية تحت شعار «خلطات من أم الدنيا لكل الدنيا». تضم أكثر من 179 صنفاً تشمل تتبيلة المشويات، كفتة الحاتي، البانيه المقرمش، صوص البشاميل، الشاورما السوري، أرز الكبسة، الملوخية، المحشي، السبع بهارات، الفاهيتا، الشيش طاووق، البرجر، مرقة الدجاج، مرقة اللحم البقري، ونكهات الفشار.", "a_en": "Weal's Food is a leading Egyptian manufacturer specializing in blending and packing culinary spice mixes, stocks, coatings, and food additives. Its 179+ SKU portfolio includes Mix Grill, Haty Kofta, Fresh Crunch Pane, Creamy Béchamel, Syrian Shawarma, Kabsa Rice, Molokhia, Mahshi, Seven Spices, Mexican Fajitas, Shish Taouk, Burger Mix, Chicken & Beef Stocks, and Popcorn Seasonings."}, {"q_ar": "أين تقع مصانع ومقر شركة ويلز فوود في مصر؟", "q_en": "Where are Weal's Food manufacturing facilities located in Egypt?", "a_ar": "يقع مقر ومنشأة الشركة في مدينة بدر بالقاهرة (قطعة 9 الحرفية ب، منطقة الـ 800 فدان الصناعية، طريق الروبيكي، رمز بريدي 11829)، بالإضافة إلى منشأة صناعية مسجلة في مدينة السادات بمحافظة المنوفية (منطقة المطورين الصناعية، القطعة 177).", "a_en": "Weal's Food operates its Cairo headquarters and facility in Badr City (Plot 9, Crafts Zone B, 800 Feddan Industrial Area, El-Roubiki Rd, Cairo 11829), alongside an industrial facility in Sadat City, Monufia (Industrial Developers Zone, Plot 177)."}, {"q_ar": "هل منتجات ويلز فوود خالية من المواد الحافظة؟", "q_en": "Are Weal's Food spice mixes preservative-free?", "a_ar": "نعم، تعتمد خلطات وتتبيلات ويلز فوود على أعشاب وتوابل طبيعية 100% وخالية من المواد الحافظة، مع تغليف محكم يحافظ على الزيوت العطرية والنكهة الطازجة طوال فترة الصلاحية.", "a_en": "Yes. Weal's Food blends are crafted from 100% natural herbs and spices with zero preservatives, sealed in barrier packaging to lock in essential oils and freshness."}, {"q_ar": "هل توفر ويلز فوود التصدير لدول أفريقيا وخدمة التصنيع للغير (Private Label)؟", "q_en": "Does Weal's Food export to Africa and offer Private Label (OEM) manufacturing?", "a_ar": "نعم، تشارك الشركة بفاعلية في معرض Food Africa بالقاهرة ومعارض دولية مثل TuttoFood، وتصدر منتجاتها من مصر إلى الأسواق الأفريقية والعالمية بكافة خيارات الشحن (كرتون، باليت أوروبي، حاويات)، كما توفر خدمة الطباعة والتصنيع للعلامات التجارية الخاصة (Private Label) للكميات الكبيرة.", "a_en": "Yes. An active exhibitor at Food Africa (Cairo) and TuttoFood, Weal's Food exports from Egypt across Africa and global markets via carton, Euro-pallet, and full-container shipping, and provides full Private Label (OEM) manufacturing for bulk orders."}, {"q_ar": "كيف يمكنني شراء منتجات ويلز فوود في مصر أو طلب عرض سعر للجملة والمطاعم؟", "q_en": "Where can consumers buy Weal's Food in Egypt, and how do B2B buyers request quotes?", "a_ar": "تتوفر عبوات التجزئة في كبرى السلاسل والمتاجر الإلكترونية في مصر مثل سبينس (Spinneys) ونون (Noon) والسوبرماركت. أما تجار الجملة والمطاعم (HoReCa) والمستوردون فيمكنهم طلب عرض سعر مباشرة عبر صفحة التصدير والجملة أو التواصل عبر واتساب +20 10 06821800 أو هاتف +20 10 00104616.", "a_en": "Retail sachets are available across major Egyptian chains and e-commerce platforms including Spinneys Egypt and Noon. Wholesale, HoReCa, and export buyers can submit an instant RFQ on the B2B & Export page or reach sales via WhatsApp (+20 10 06821800) or phone (+20 10 00104616)."}];
  const EXHIBITIONS = [{"id": "fa_01", "event": "foodafrica", "img": "exh_foodafrica_01.jpg", "event_ar": "Food Africa — القاهرة", "event_en": "Food Africa — Cairo", "caption_ar": "مشاركة شركة ويلز فوود في معرض Food Africa الدولي بالقاهرة — لقطة 1", "caption_en": "Weal's Food booth & participation at Food Africa Cairo — Photo 1", "home": true, "b2b": true}, {"id": "fa_02", "event": "foodafrica", "img": "exh_foodafrica_02.jpg", "event_ar": "Food Africa — القاهرة", "event_en": "Food Africa — Cairo", "caption_ar": "مشاركة شركة ويلز فوود في معرض Food Africa الدولي بالقاهرة — لقطة 2", "caption_en": "Weal's Food booth & participation at Food Africa Cairo — Photo 2", "home": false, "b2b": false}, {"id": "fa_03", "event": "foodafrica", "img": "exh_foodafrica_03.jpg", "event_ar": "Food Africa — القاهرة", "event_en": "Food Africa — Cairo", "caption_ar": "مشاركة شركة ويلز فوود في معرض Food Africa الدولي بالقاهرة — لقطة 3", "caption_en": "Weal's Food booth & participation at Food Africa Cairo — Photo 3", "home": false, "b2b": false}, {"id": "fa_04", "event": "foodafrica", "img": "exh_foodafrica_04.jpg", "event_ar": "Food Africa — القاهرة", "event_en": "Food Africa — Cairo", "caption_ar": "مشاركة شركة ويلز فوود في معرض Food Africa الدولي بالقاهرة — لقطة 4", "caption_en": "Weal's Food booth & participation at Food Africa Cairo — Photo 4", "home": false, "b2b": false}, {"id": "fa_05", "event": "foodafrica", "img": "exh_foodafrica_05.jpg", "event_ar": "Food Africa — القاهرة", "event_en": "Food Africa — Cairo", "caption_ar": "مشاركة شركة ويلز فوود في معرض Food Africa الدولي بالقاهرة — لقطة 5", "caption_en": "Weal's Food booth & participation at Food Africa Cairo — Photo 5", "home": true, "b2b": false}, {"id": "fa_06", "event": "foodafrica", "img": "exh_foodafrica_06.jpg", "event_ar": "Food Africa — القاهرة", "event_en": "Food Africa — Cairo", "caption_ar": "مشاركة شركة ويلز فوود في معرض Food Africa الدولي بالقاهرة — لقطة 6", "caption_en": "Weal's Food booth & participation at Food Africa Cairo — Photo 6", "home": false, "b2b": false}, {"id": "fa_07", "event": "foodafrica", "img": "exh_foodafrica_07.jpg", "event_ar": "Food Africa — القاهرة", "event_en": "Food Africa — Cairo", "caption_ar": "مشاركة شركة ويلز فوود في معرض Food Africa الدولي بالقاهرة — لقطة 7", "caption_en": "Weal's Food booth & participation at Food Africa Cairo — Photo 7", "home": false, "b2b": false}, {"id": "fa_08", "event": "foodafrica", "img": "exh_foodafrica_08.jpg", "event_ar": "Food Africa — القاهرة", "event_en": "Food Africa — Cairo", "caption_ar": "مشاركة شركة ويلز فوود في معرض Food Africa الدولي بالقاهرة — لقطة 8", "caption_en": "Weal's Food booth & participation at Food Africa Cairo — Photo 8", "home": false, "b2b": false}, {"id": "fa_09", "event": "foodafrica", "img": "exh_foodafrica_09.jpg", "event_ar": "Food Africa — القاهرة", "event_en": "Food Africa — Cairo", "caption_ar": "مشاركة شركة ويلز فوود في معرض Food Africa الدولي بالقاهرة — لقطة 9", "caption_en": "Weal's Food booth & participation at Food Africa Cairo — Photo 9", "home": false, "b2b": false}, {"id": "fa_10", "event": "foodafrica", "img": "exh_foodafrica_10.jpg", "event_ar": "Food Africa — القاهرة", "event_en": "Food Africa — Cairo", "caption_ar": "مشاركة شركة ويلز فوود في معرض Food Africa الدولي بالقاهرة — لقطة 10", "caption_en": "Weal's Food booth & participation at Food Africa Cairo — Photo 10", "home": true, "b2b": true}, {"id": "fa_11", "event": "foodafrica", "img": "exh_foodafrica_11.jpg", "event_ar": "Food Africa — القاهرة", "event_en": "Food Africa — Cairo", "caption_ar": "مشاركة شركة ويلز فوود في معرض Food Africa الدولي بالقاهرة — لقطة 11", "caption_en": "Weal's Food booth & participation at Food Africa Cairo — Photo 11", "home": false, "b2b": false}, {"id": "fa_12", "event": "foodafrica", "img": "exh_foodafrica_12.jpg", "event_ar": "Food Africa — القاهرة", "event_en": "Food Africa — Cairo", "caption_ar": "مشاركة شركة ويلز فوود في معرض Food Africa الدولي بالقاهرة — لقطة 12", "caption_en": "Weal's Food booth & participation at Food Africa Cairo — Photo 12", "home": false, "b2b": false}, {"id": "fa_13", "event": "foodafrica", "img": "exh_foodafrica_13.jpg", "event_ar": "Food Africa — القاهرة", "event_en": "Food Africa — Cairo", "caption_ar": "مشاركة شركة ويلز فوود في معرض Food Africa الدولي بالقاهرة — لقطة 13", "caption_en": "Weal's Food booth & participation at Food Africa Cairo — Photo 13", "home": false, "b2b": false}, {"id": "fa_14", "event": "foodafrica", "img": "exh_foodafrica_14.jpg", "event_ar": "Food Africa — القاهرة", "event_en": "Food Africa — Cairo", "caption_ar": "مشاركة شركة ويلز فوود في معرض Food Africa الدولي بالقاهرة — لقطة 14", "caption_en": "Weal's Food booth & participation at Food Africa Cairo — Photo 14", "home": false, "b2b": false}, {"id": "fa_15", "event": "foodafrica", "img": "exh_foodafrica_15.jpg", "event_ar": "Food Africa — القاهرة", "event_en": "Food Africa — Cairo", "caption_ar": "مشاركة شركة ويلز فوود في معرض Food Africa الدولي بالقاهرة — لقطة 15", "caption_en": "Weal's Food booth & participation at Food Africa Cairo — Photo 15", "home": false, "b2b": false}, {"id": "fa_16", "event": "foodafrica", "img": "exh_foodafrica_16.jpg", "event_ar": "Food Africa — القاهرة", "event_en": "Food Africa — Cairo", "caption_ar": "مشاركة شركة ويلز فوود في معرض Food Africa الدولي بالقاهرة — لقطة 16", "caption_en": "Weal's Food booth & participation at Food Africa Cairo — Photo 16", "home": false, "b2b": false}, {"id": "fa_17", "event": "foodafrica", "img": "exh_foodafrica_17.jpg", "event_ar": "Food Africa — القاهرة", "event_en": "Food Africa — Cairo", "caption_ar": "مشاركة شركة ويلز فوود في معرض Food Africa الدولي بالقاهرة — لقطة 17", "caption_en": "Weal's Food booth & participation at Food Africa Cairo — Photo 17", "home": false, "b2b": false}, {"id": "fa_18", "event": "foodafrica", "img": "exh_foodafrica_18.jpg", "event_ar": "Food Africa — القاهرة", "event_en": "Food Africa — Cairo", "caption_ar": "مشاركة شركة ويلز فوود في معرض Food Africa الدولي بالقاهرة — لقطة 18", "caption_en": "Weal's Food booth & participation at Food Africa Cairo — Photo 18", "home": false, "b2b": false}, {"id": "fa_19", "event": "foodafrica", "img": "exh_foodafrica_19.jpg", "event_ar": "Food Africa — القاهرة", "event_en": "Food Africa — Cairo", "caption_ar": "مشاركة شركة ويلز فوود في معرض Food Africa الدولي بالقاهرة — لقطة 19", "caption_en": "Weal's Food booth & participation at Food Africa Cairo — Photo 19", "home": false, "b2b": false}, {"id": "fa_20", "event": "foodafrica", "img": "exh_foodafrica_20.jpg", "event_ar": "Food Africa — القاهرة", "event_en": "Food Africa — Cairo", "caption_ar": "مشاركة شركة ويلز فوود في معرض Food Africa الدولي بالقاهرة — لقطة 20", "caption_en": "Weal's Food booth & participation at Food Africa Cairo — Photo 20", "home": false, "b2b": false}, {"id": "fa_21", "event": "foodafrica", "img": "exh_foodafrica_21.jpg", "event_ar": "Food Africa — القاهرة", "event_en": "Food Africa — Cairo", "caption_ar": "مشاركة شركة ويلز فوود في معرض Food Africa الدولي بالقاهرة — لقطة 21", "caption_en": "Weal's Food booth & participation at Food Africa Cairo — Photo 21", "home": false, "b2b": false}, {"id": "fa_22", "event": "foodafrica", "img": "exh_foodafrica_22.jpg", "event_ar": "Food Africa — القاهرة", "event_en": "Food Africa — Cairo", "caption_ar": "مشاركة شركة ويلز فوود في معرض Food Africa الدولي بالقاهرة — لقطة 22", "caption_en": "Weal's Food booth & participation at Food Africa Cairo — Photo 22", "home": false, "b2b": false}, {"id": "tf_01", "event": "tuttofood", "img": "exh_tuttofood_01.jpg", "event_ar": "TUTTOFOOD — ميلانو", "event_en": "TUTTOFOOD — Milan", "caption_ar": "حضور شركة ويلز فوود في معرض TUTTOFOOD الدولي للأغذية بميلانو — لقطة 1", "caption_en": "Weal's Food international showcase at TUTTOFOOD Milan — Photo 1", "home": true, "b2b": true}, {"id": "tf_02", "event": "tuttofood", "img": "exh_tuttofood_02.jpg", "event_ar": "TUTTOFOOD — ميلانو", "event_en": "TUTTOFOOD — Milan", "caption_ar": "حضور شركة ويلز فوود في معرض TUTTOFOOD الدولي للأغذية بميلانو — لقطة 2", "caption_en": "Weal's Food international showcase at TUTTOFOOD Milan — Photo 2", "home": false, "b2b": false}, {"id": "tf_03", "event": "tuttofood", "img": "exh_tuttofood_03.jpg", "event_ar": "TUTTOFOOD — ميلانو", "event_en": "TUTTOFOOD — Milan", "caption_ar": "حضور شركة ويلز فوود في معرض TUTTOFOOD الدولي للأغذية بميلانو — لقطة 3", "caption_en": "Weal's Food international showcase at TUTTOFOOD Milan — Photo 3", "home": false, "b2b": false}, {"id": "tf_04", "event": "tuttofood", "img": "exh_tuttofood_04.jpg", "event_ar": "TUTTOFOOD — ميلانو", "event_en": "TUTTOFOOD — Milan", "caption_ar": "حضور شركة ويلز فوود في معرض TUTTOFOOD الدولي للأغذية بميلانو — لقطة 4", "caption_en": "Weal's Food international showcase at TUTTOFOOD Milan — Photo 4", "home": true, "b2b": false}, {"id": "tf_05", "event": "tuttofood", "img": "exh_tuttofood_05.jpg", "event_ar": "TUTTOFOOD — ميلانو", "event_en": "TUTTOFOOD — Milan", "caption_ar": "حضور شركة ويلز فوود في معرض TUTTOFOOD الدولي للأغذية بميلانو — لقطة 5", "caption_en": "Weal's Food international showcase at TUTTOFOOD Milan — Photo 5", "home": false, "b2b": false}, {"id": "tf_06", "event": "tuttofood", "img": "exh_tuttofood_06.jpg", "event_ar": "TUTTOFOOD — ميلانو", "event_en": "TUTTOFOOD — Milan", "caption_ar": "حضور شركة ويلز فوود في معرض TUTTOFOOD الدولي للأغذية بميلانو — لقطة 6", "caption_en": "Weal's Food international showcase at TUTTOFOOD Milan — Photo 6", "home": false, "b2b": false}, {"id": "tf_07", "event": "tuttofood", "img": "exh_tuttofood_07.jpg", "event_ar": "TUTTOFOOD — ميلانو", "event_en": "TUTTOFOOD — Milan", "caption_ar": "حضور شركة ويلز فوود في معرض TUTTOFOOD الدولي للأغذية بميلانو — لقطة 7", "caption_en": "Weal's Food international showcase at TUTTOFOOD Milan — Photo 7", "home": false, "b2b": false}, {"id": "tf_08", "event": "tuttofood", "img": "exh_tuttofood_08.jpg", "event_ar": "TUTTOFOOD — ميلانو", "event_en": "TUTTOFOOD — Milan", "caption_ar": "حضور شركة ويلز فوود في معرض TUTTOFOOD الدولي للأغذية بميلانو — لقطة 8", "caption_en": "Weal's Food international showcase at TUTTOFOOD Milan — Photo 8", "home": false, "b2b": false}, {"id": "tf_09", "event": "tuttofood", "img": "exh_tuttofood_09.jpg", "event_ar": "TUTTOFOOD — ميلانو", "event_en": "TUTTOFOOD — Milan", "caption_ar": "حضور شركة ويلز فوود في معرض TUTTOFOOD الدولي للأغذية بميلانو — لقطة 9", "caption_en": "Weal's Food international showcase at TUTTOFOOD Milan — Photo 9", "home": true, "b2b": true}, {"id": "tf_10", "event": "tuttofood", "img": "exh_tuttofood_10.jpg", "event_ar": "TUTTOFOOD — ميلانو", "event_en": "TUTTOFOOD — Milan", "caption_ar": "حضور شركة ويلز فوود في معرض TUTTOFOOD الدولي للأغذية بميلانو — لقطة 10", "caption_en": "Weal's Food international showcase at TUTTOFOOD Milan — Photo 10", "home": false, "b2b": false}, {"id": "tf_11", "event": "tuttofood", "img": "exh_tuttofood_11.jpg", "event_ar": "TUTTOFOOD — ميلانو", "event_en": "TUTTOFOOD — Milan", "caption_ar": "حضور شركة ويلز فوود في معرض TUTTOFOOD الدولي للأغذية بميلانو — لقطة 11", "caption_en": "Weal's Food international showcase at TUTTOFOOD Milan — Photo 11", "home": false, "b2b": false}, {"id": "tf_12", "event": "tuttofood", "img": "exh_tuttofood_12.jpg", "event_ar": "TUTTOFOOD — ميلانو", "event_en": "TUTTOFOOD — Milan", "caption_ar": "حضور شركة ويلز فوود في معرض TUTTOFOOD الدولي للأغذية بميلانو — لقطة 12", "caption_en": "Weal's Food international showcase at TUTTOFOOD Milan — Photo 12", "home": false, "b2b": false}, {"id": "tf_13", "event": "tuttofood", "img": "exh_tuttofood_13.jpg", "event_ar": "TUTTOFOOD — ميلانو", "event_en": "TUTTOFOOD — Milan", "caption_ar": "حضور شركة ويلز فوود في معرض TUTTOFOOD الدولي للأغذية بميلانو — لقطة 13", "caption_en": "Weal's Food international showcase at TUTTOFOOD Milan — Photo 13", "home": false, "b2b": false}, {"id": "tf_14", "event": "tuttofood", "img": "exh_tuttofood_14.jpg", "event_ar": "TUTTOFOOD — ميلانو", "event_en": "TUTTOFOOD — Milan", "caption_ar": "حضور شركة ويلز فوود في معرض TUTTOFOOD الدولي للأغذية بميلانو — لقطة 14", "caption_en": "Weal's Food international showcase at TUTTOFOOD Milan — Photo 14", "home": false, "b2b": false}, {"id": "tf_15", "event": "tuttofood", "img": "exh_tuttofood_15.jpg", "event_ar": "TUTTOFOOD — ميلانو", "event_en": "TUTTOFOOD — Milan", "caption_ar": "حضور شركة ويلز فوود في معرض TUTTOFOOD الدولي للأغذية بميلانو — لقطة 15", "caption_en": "Weal's Food international showcase at TUTTOFOOD Milan — Photo 15", "home": false, "b2b": false}, {"id": "tf_16", "event": "tuttofood", "img": "exh_tuttofood_16.jpg", "event_ar": "TUTTOFOOD — ميلانو", "event_en": "TUTTOFOOD — Milan", "caption_ar": "حضور شركة ويلز فوود في معرض TUTTOFOOD الدولي للأغذية بميلانو — لقطة 16", "caption_en": "Weal's Food international showcase at TUTTOFOOD Milan — Photo 16", "home": false, "b2b": false}, {"id": "tf_17", "event": "tuttofood", "img": "exh_tuttofood_17.jpg", "event_ar": "TUTTOFOOD — ميلانو", "event_en": "TUTTOFOOD — Milan", "caption_ar": "حضور شركة ويلز فوود في معرض TUTTOFOOD الدولي للأغذية بميلانو — لقطة 17", "caption_en": "Weal's Food international showcase at TUTTOFOOD Milan — Photo 17", "home": false, "b2b": false}, {"id": "tf_18", "event": "tuttofood", "img": "exh_tuttofood_18.jpg", "event_ar": "TUTTOFOOD — ميلانو", "event_en": "TUTTOFOOD — Milan", "caption_ar": "حضور شركة ويلز فوود في معرض TUTTOFOOD الدولي للأغذية بميلانو — لقطة 18", "caption_en": "Weal's Food international showcase at TUTTOFOOD Milan — Photo 18", "home": false, "b2b": false}];
  function getImg(key) { return IMAGES[key] || key; }

  const state = { lang: 'ar', route: 'home', category: 'all', channel: 'all', query: '', slideIdx: { popcorn: 0 }, exhFilter: 'all', lbList: [], lbIdx: 0 };
  let lastFocusedEl = null;
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const urlLang = urlParams.get('lang');
    if (urlLang === 'en' || urlLang === 'ar') {
      state.lang = urlLang;
      localStorage.setItem('weals_lang', urlLang);
    } else {
      const savedLang = localStorage.getItem('weals_lang');
      if (savedLang === 'en' || savedLang === 'ar') state.lang = savedLang;
    }
    const urlCat = urlParams.get('cat');
    if (urlCat && ['all', 'grill', 'egyptian', 'coatings', 'stocks', 'snacks'].includes(urlCat)) {
      state.category = urlCat;
    }
  } catch (e) {}

  function t(key) { return (I18N[state.lang] && I18N[state.lang][key]) || key; }

  function showToast(message) {
    const el = document.getElementById('appToast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(window.__wealsToastTimer);
    window.__wealsToastTimer = setTimeout(() => el.classList.remove('show'), 4200);
  }

  function syncBodyScrollLock() {
    const modalOpen = document.getElementById('appModal')?.classList.contains('open');
    const lbOpen = document.getElementById('exhLightbox')?.classList.contains('open');
    document.body.classList.toggle('no-scroll', Boolean(modalOpen || lbOpen));
  }

  function getFocusable(container) {
    if (!container) return [];
    return Array.from(container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
      .filter((el) => el.offsetParent !== null);
  }

  function openModal(title, html) {
    const modal = document.getElementById('appModal');
    const titleEl = document.getElementById('modalTitle');
    const bodyEl = document.getElementById('modalBody');
    if (!modal || !titleEl || !bodyEl) return;
    lastFocusedEl = document.activeElement;
    titleEl.textContent = title;
    bodyEl.innerHTML = html;
    modal.classList.add('open');
    syncBodyScrollLock();
    const closeBtn = document.getElementById('modalClose');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    const modal = document.getElementById('appModal');
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open');
    syncBodyScrollLock();
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  function closeMobileMenu() {
    const nav = document.getElementById('mainNav');
    const toggle = document.getElementById('menuToggle');
    if (nav) nav.classList.remove('open');
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = '☰';
    }
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    const langLabel = document.getElementById('langLabel');
    if (langLabel) langLabel.textContent = t('lang_toggle');

    const prevBtn = document.getElementById('exhLbPrev');
    const nextBtn = document.getElementById('exhLbNext');
    if (prevBtn) prevBtn.textContent = state.lang === 'ar' ? '›' : '‹';
    if (nextBtn) nextBtn.textContent = state.lang === 'ar' ? '‹' : '›';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (I18N[state.lang] && I18N[state.lang][key]) el.textContent = I18N[state.lang][key];
    });

    document.querySelectorAll('[data-ar][data-en]').forEach((el) => {
      el.textContent = el.getAttribute(state.lang === 'ar' ? 'data-ar' : 'data-en');
    });

    const searchInput = document.getElementById('productSearch');
    if (searchInput) searchInput.placeholder = t('search_placeholder');

    document.querySelectorAll('[data-ph-ar][data-ph-en]').forEach((el) => {
      el.placeholder = el.getAttribute(state.lang === 'ar' ? 'data-ph-ar' : 'data-ph-en');
    });

    renderHeroProducts();
    renderCatalog();
    renderRecipes();
    renderRecipeProductOptions();
    renderPendingRecipes();
    renderExhibitions();
    renderFaqs();
  }

  function sliderMarkup(p, context) {
    const isAr = state.lang === 'ar';
    const idx = (state.slideIdx[p.id] || 0) % p.slides.length;
    const cur = p.slides[idx];
    const label = isAr ? cur.label_ar : cur.label_en;
    const pills = p.slides.map((s, i) => `
      <button type="button" class="slider-pill ${i === idx ? 'active' : ''}" data-slide-prod="${p.id}" data-slide-idx="${i}" data-slide-ctx="${context}">${isAr ? s.label_ar : s.label_en}</button>
    `).join('');
    return `
      <div class="card-slider" data-slider-box="${p.id}-${context}">
        <div class="slider-stage">
          <button type="button" class="slider-btn prev" data-slide-prod="${p.id}" data-slide-dir="-1" data-slide-ctx="${context}" aria-label="${isAr ? 'النكهة السابقة' : 'Previous flavor'}">${isAr ? '›' : '‹'}</button>
          <img src="${getImg(cur.img)}" alt="${label}" loading="lazy" style="${context === 'modal' ? 'max-height:280px;width:auto;' : ''}">
          <button type="button" class="slider-btn next" data-slide-prod="${p.id}" data-slide-dir="1" data-slide-ctx="${context}" aria-label="${isAr ? 'النكهة التالية' : 'Next flavor'}">${isAr ? '‹' : '›'}</button>
        </div>
        <div class="slider-pills">${pills}</div>
      </div>`;
  }

  function productCardHTML(p) {
    const isAr = state.lang === 'ar';
    const name = isAr ? p.name_ar : p.name_en;
    const badge = isAr ? p.badge_ar : p.badge_en;
    const desc = isAr ? p.desc_ar : p.desc_en;
    const retail = isAr ? p.retail_ar : p.retail_en;
    const media = (p.slides && p.slides.length)
      ? sliderMarkup(p, 'card')
      : `<div class="card-media product-studio"><img src="${getImg(p.img)}" alt="${name}" loading="lazy"></div>`;
    return `
      <article class="card" id="prod-${p.id}">
        ${media}
        <div class="card-body">
          <div class="badge-row">
            <span class="badge badge-gold">${badge}</span>
            <span class="badge badge-herb">${isAr ? 'طبيعي 100%' : '100% Natural'}</span>
          </div>
          <h3 style="margin:0 0 0.45rem;font-size:1.05rem;color:var(--navy-900);">${name}</h3>
          <p style="margin:0 0 0.75rem;font-size:0.89rem;color:var(--ink-700);">${desc}</p>
          <div class="product-meta"><span>${retail}</span></div>
          <div class="product-actions">
            <button type="button" class="btn btn-sm btn-outline-navy" data-product-detail="${p.id}">${t('btn_details')}</button>
            <button type="button" class="btn btn-sm btn-gold" data-product-rfq="${p.id}">${t('btn_quote')}</button>
          </div>
        </div>
      </article>`;
  }

  function renderHeroProducts() {
    const grid = document.getElementById('heroProductsGrid');
    if (!grid) return;
    grid.innerHTML = PRODUCTS.filter((p) => p.hero).map(productCardHTML).join('');
  }

  function renderCatalog() {
    const grid = document.getElementById('catalogGrid');
    if (!grid) return;
    const q = state.query.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const catOk = state.category === 'all' || p.category === state.category;
      const chOk = state.channel === 'all' || p.channel.includes(state.channel);
      const qOk = !q || (p.name_ar + ' ' + p.name_en + ' ' + p.desc_ar + ' ' + p.desc_en).toLowerCase().includes(q);
      return catOk && chOk && qOk;
    });
    const countEl = document.getElementById('catalogCount');
    if (countEl) {
      countEl.textContent = state.lang === 'ar'
        ? `عرض ${list.length} من أصل ${PRODUCTS.length} منتج منفصل`
        : `Showing ${list.length} of ${PRODUCTS.length} individual products`;
    }
    if (!list.length) {
      grid.innerHTML = `<div class="aeo-answer-box" style="grid-column:1/-1;"><p>${state.lang === 'ar' ? 'لا توجد منتجات مطابقة لبحثك حالياً — جرّب تصنيفاً آخر.' : 'No matching products found — try another filter.'}</p></div>`;
      return;
    }
    grid.innerHTML = list.map(productCardHTML).join('');
  }

  function renderRecipes() {
    const grid = document.getElementById('recipesGrid');
    if (!grid) return;
    const isAr = state.lang === 'ar';
    grid.innerHTML = RECIPES.map((r) => `
      <article class="card">
        <div class="card-media"><img src="${getImg(r.img)}" alt="${isAr ? r.title_ar : r.title_en}" loading="lazy"></div>
        <div class="card-body">
          <div class="badge-row">
            <span class="badge badge-crimson">${isAr ? r.product_ar : r.product_en}</span>
            <span class="badge badge-navy">${isAr ? r.time_ar : r.time_en}</span>
          </div>
          <h3 style="margin:0 0 0.45rem;color:var(--navy-900);">${isAr ? r.title_ar : r.title_en}</h3>
          <p style="margin:0 0 1rem;color:var(--ink-700);font-size:0.92rem;">${isAr ? r.summary_ar : r.summary_en}</p>
          <div style="margin-top:auto;"><button type="button" class="btn btn-sm btn-crimson" data-recipe-id="${r.id}">${t('btn_recipe')}</button></div>
        </div>
      </article>
    `).join('');
  }

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  let pendingPhotoDataUrl = '';

  function loadPendingRecipes() {
    try {
      const raw = localStorage.getItem('weals_pending_recipes');
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function savePendingRecipes(list) {
    try { localStorage.setItem('weals_pending_recipes', JSON.stringify(list)); } catch (e) {}
  }

  function renderRecipeProductOptions() {
    const select = document.getElementById('recProduct');
    if (!select) return;
    const prev = select.value;
    const isAr = state.lang === 'ar';
    const placeholderOpt = `<option value="">${isAr ? "— اختر منتج ويلز المستخدم —" : "— Select Weal's Product Used —"}</option>`;
    const opts = PRODUCTS.map((p) => `<option value="${p.id}">${isAr ? p.name_ar : p.name_en}</option>`).join('');
    select.innerHTML = placeholderOpt + opts;
    if (prev) select.value = prev;
  }

  function renderPendingRecipes() {
    const box = document.getElementById('pendingRecipesBox');
    const listEl = document.getElementById('pendingRecipesList');
    if (!box || !listEl) return;
    const items = loadPendingRecipes();
    if (!items.length) {
      box.style.display = 'none';
      listEl.innerHTML = '';
      return;
    }
    const isAr = state.lang === 'ar';
    box.style.display = 'block';
    listEl.innerHTML = items.map((item) => {
      const prod = PRODUCTS.find((p) => p.id === item.productId);
      const prodLabel = prod ? (isAr ? prod.name_ar : prod.name_en) : item.productLabel;
      const thumbSrc = item.photo || (prod && prod.slides && prod.slides.length ? getImg(prod.slides[0].img) : (prod ? getImg(prod.img) : getImg('logo.png')));
      return `
        <div class="pending-recipe-item">
          <img class="pending-recipe-thumb" src="${thumbSrc}" alt="${escapeHtml(item.title)}">
          <div class="pending-recipe-info">
            <div style="display:flex;align-items:center;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.2rem;">
              <span class="badge badge-gold">${isAr ? 'قيد المراجعة' : 'Pending Review'}</span>
              <span class="badge badge-navy">${escapeHtml(prodLabel)}</span>
            </div>
            <h4 class="pending-recipe-title">${escapeHtml(item.title)}</h4>
            <p class="pending-recipe-meta">${isAr ? 'بواسطة:' : 'By:'} ${escapeHtml(item.author)}${item.city ? ' • ' + escapeHtml(item.city) : ''}</p>
          </div>
          <button type="button" class="btn btn-sm btn-outline-navy" data-pending-recipe-id="${item.id}">${isAr ? 'معاينة' : 'Preview'}</button>
        </div>`;
    }).join('');
  }

  function openPendingRecipeDetail(id) {
    const item = loadPendingRecipes().find((r) => r.id === id);
    if (!item) return;
    const isAr = state.lang === 'ar';
    const prod = PRODUCTS.find((p) => p.id === item.productId);
    const prodLabel = prod ? (isAr ? prod.name_ar : prod.name_en) : item.productLabel;
    const ings = item.ingredients.split('\n').map((s) => s.trim()).filter(Boolean).map((s) => `<li>${escapeHtml(s)}</li>`).join('');
    const steps = item.steps.split('\n').map((s) => s.trim()).filter(Boolean).map((s) => `<li>${escapeHtml(s)}</li>`).join('');
    const photoHtml = item.photo
      ? `<img src="${item.photo}" alt="${escapeHtml(item.title)}" style="width:100%;max-height:260px;object-fit:cover;border-radius:12px;margin-bottom:1rem;">`
      : '';
    const metaBits = [
      item.time ? `${escapeHtml(item.time)} ${isAr ? 'دقيقة' : 'mins'}` : '',
      item.servings ? `${escapeHtml(item.servings)} ${isAr ? 'أفراد' : 'servings'}` : ''
    ].filter(Boolean).join(' • ');
    const html = `
      ${photoHtml}
      <div class="badge-row" style="margin-bottom:0.85rem;">
        <span class="badge badge-gold">${isAr ? 'حالة الطلب: قيد المراجعة (تجريبي)' : 'Status: Pending Review (Demo)'}</span>
        <span class="badge badge-crimson">${escapeHtml(prodLabel)}</span>
        ${metaBits ? `<span class="badge badge-navy">${metaBits}</span>` : ''}
      </div>
      <p style="margin:0 0 0.9rem;font-size:0.9rem;color:var(--ink-500);">${isAr ? 'مقدمة من:' : 'Submitted by:'} <strong>${escapeHtml(item.author)}</strong>${item.city ? ' — ' + escapeHtml(item.city) : ''}</p>
      <h4 style="margin:0 0 0.4rem;color:var(--navy-900);">${isAr ? 'المكونات' : 'Ingredients'}</h4>
      <ul style="margin:0 0 1rem;padding-inline-start:1.25rem;">${ings}</ul>
      <h4 style="margin:0 0 0.4rem;color:var(--navy-900);">${isAr ? 'خطوات التحضير' : 'Preparation Steps'}</h4>
      <ol style="margin:0;padding-inline-start:1.25rem;display:grid;gap:0.4rem;">${steps}</ol>`;
    openModal(item.title, html);
  }

  function exhCardHTML(item) {
    const isAr = state.lang === 'ar';
    const badge = isAr ? item.event_ar : item.event_en;
    const cap = isAr ? item.caption_ar : item.caption_en;
    const pillCls = item.event === 'tuttofood' ? 'exh-pill tutto' : 'exh-pill';
    return `
      <button type="button" class="exh-card" data-exh-open="${item.id}" aria-label="${escapeHtml(cap)}">
        <img src="${getImg(item.img)}" alt="${escapeHtml(cap)}" loading="lazy">
        <div class="exh-card-overlay">
          <span class="${pillCls}">${escapeHtml(badge)}</span>
          <span class="exh-zoom-hint" aria-hidden="true">⤢</span>
        </div>
      </button>`;
  }

  function renderExhibitions() {
    const isAr = state.lang === 'ar';
    const homeGrid = document.getElementById('homeExhGrid');
    if (homeGrid) {
      homeGrid.innerHTML = EXHIBITIONS.filter((x) => x.home).map(exhCardHTML).join('');
    }
    const b2bGrid = document.getElementById('b2bExhGrid');
    if (b2bGrid) {
      b2bGrid.innerHTML = EXHIBITIONS.filter((x) => x.b2b).map(exhCardHTML).join('');
    }
    const fullGrid = document.getElementById('exhibitionsGrid');
    if (fullGrid) {
      const list = state.exhFilter === 'all'
        ? EXHIBITIONS
        : EXHIBITIONS.filter((x) => x.event === state.exhFilter);
      fullGrid.innerHTML = list.map(exhCardHTML).join('');
      const countEl = document.getElementById('exhCount');
      if (countEl) {
        countEl.textContent = isAr
          ? `عرض ${list.length} من أصل ${EXHIBITIONS.length} صورة`
          : `Showing ${list.length} of ${EXHIBITIONS.length} photos`;
      }
    }
  }

  function updateLightboxView() {
    const lb = document.getElementById('exhLightbox');
    if (!lb || !state.lbList.length) return;
    const item = state.lbList[state.lbIdx];
    const isAr = state.lang === 'ar';
    const imgEl = document.getElementById('exhLbImg');
    const badgeEl = document.getElementById('exhLbBadge');
    const textEl = document.getElementById('exhLbText');
    const cntEl = document.getElementById('exhLbCounter');
    if (imgEl) { imgEl.src = getImg(item.img); imgEl.alt = isAr ? item.caption_ar : item.caption_en; }
    if (badgeEl) {
      badgeEl.textContent = isAr ? item.event_ar : item.event_en;
      badgeEl.className = item.event === 'tuttofood' ? 'exh-pill tutto' : 'exh-pill';
    }
    if (textEl) textEl.textContent = isAr ? item.caption_ar : item.caption_en;
    if (cntEl) cntEl.textContent = `(${state.lbIdx + 1} / ${state.lbList.length})`;
  }

  function openLightbox(photoId) {
    const onExhPage = Boolean(document.getElementById('exhibitionsGrid')) || state.route === 'exhibitions';
    const pool = (onExhPage && state.exhFilter !== 'all')
      ? EXHIBITIONS.filter((x) => x.event === state.exhFilter)
      : EXHIBITIONS;
    const idx = pool.findIndex((x) => x.id === photoId);
    state.lbList = idx >= 0 ? pool : EXHIBITIONS;
    state.lbIdx = idx >= 0 ? idx : Math.max(0, EXHIBITIONS.findIndex((x) => x.id === photoId));
    lastFocusedEl = document.activeElement;
    updateLightboxView();
    const lb = document.getElementById('exhLightbox');
    if (lb) {
      lb.classList.add('open');
      syncBodyScrollLock();
      const closeBtn = document.getElementById('exhLbClose');
      if (closeBtn) closeBtn.focus();
    }
  }

  function closeLightbox() {
    const lb = document.getElementById('exhLightbox');
    if (!lb || !lb.classList.contains('open')) return;
    lb.classList.remove('open');
    syncBodyScrollLock();
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  function stepLightbox(dir) {
    if (!state.lbList.length) return;
    state.lbIdx = (state.lbIdx + dir + state.lbList.length) % state.lbList.length;
    updateLightboxView();
  }

  function renderFaqs() {
    const container = document.getElementById('homeFaqList');
    if (!container) return;
    const isAr = state.lang === 'ar';
    container.innerHTML = FAQS.map((item, idx) => `
      <div class="faq-item ${idx === 0 ? 'open' : ''}">
        <button type="button" class="faq-question" aria-expanded="${idx === 0 ? 'true' : 'false'}">
          <span>${isAr ? item.q_ar : item.q_en}</span>
          <span class="faq-icon">+</span>
        </button>
        <div class="faq-answer">${isAr ? item.a_ar : item.a_en}</div>
      </div>
    `).join('');
  }

  function switchRoute(route) {
    if (MODE !== 'spa') return;
    const valid = ['home', 'about', 'products', 'quality', 'b2b-export', 'exhibitions', 'recipes', 'contact'];
    const target = valid.includes(route) ? route : 'home';
    state.route = target;
    document.querySelectorAll('.spa-page').forEach((sec) => sec.classList.toggle('active-page', sec.id === 'page-' + target));
    document.querySelectorAll('.main-nav .nav-link').forEach((btn) => btn.classList.toggle('active', btn.getAttribute('data-route') === target));
    const nav = document.getElementById('mainNav');
    if (nav) nav.classList.remove('open');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openProductDetail(id) {
    const p = PRODUCTS.find((item) => item.id === id);
    if (!p) return;
    const isAr = state.lang === 'ar';
    const html = `
      ${(p.slides && p.slides.length)
        ? `<div style="border:1px solid #EFECE4;border-radius:12px;overflow:hidden;margin-bottom:1rem;">${sliderMarkup(p, 'modal')}</div>`
        : `<div style="background:#FFFFFF;border:1px solid #EFECE4;border-radius:12px;padding:1rem;margin-bottom:1rem;display:flex;justify-content:center;"><img src="${getImg(p.img)}" alt="${isAr ? p.name_ar : p.name_en}" style="max-height:290px;width:auto;object-fit:contain;"></div>`}
      <p style="margin:0 0 1rem;color:var(--ink-700);">${isAr ? p.desc_ar : p.desc_en}</p>
      <div style="background:var(--cream-50);padding:1rem;border-radius:10px;border:1px solid var(--border-light);display:grid;gap:0.5rem;font-size:0.92rem;">
        <div><strong>${isAr ? 'عبوة التجزئة (B2C):' : 'Retail Pack (B2C):'}</strong> ${isAr ? p.retail_ar : p.retail_en}</div>
        <div><strong>${isAr ? 'عبوة الجملة والتصدير (B2B):' : 'Wholesale / Export (B2B):'}</strong> ${isAr ? p.b2b_ar : p.b2b_en}</div>
        <div><strong>${isAr ? 'طريقة الاستخدام:' : 'Usage:'}</strong> ${isAr ? p.usage_ar : p.usage_en}</div>
      </div>
      <div style="margin-top:1.15rem;display:flex;gap:0.65rem;flex-wrap:wrap;">
        <button type="button" class="btn btn-gold" data-product-rfq="${p.id}">${t('btn_quote')}</button>
        <a class="btn btn-outline-navy" href="https://wa.me/201006821800" target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </div>`;
    openModal(isAr ? p.name_ar : p.name_en, html);
  }

  function openRecipeDetail(id) {
    const r = RECIPES.find((item) => item.id === id);
    if (!r) return;
    const isAr = state.lang === 'ar';
    const ings = (isAr ? r.ingredients_ar : r.ingredients_en).map((i) => `<li>${i}</li>`).join('');
    const steps = (isAr ? r.steps_ar : r.steps_en).map((s) => `<li>${s}</li>`).join('');
    const html = `
      <img src="${getImg(r.img)}" alt="${isAr ? r.title_ar : r.title_en}" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:12px;margin-bottom:1rem;">
      <div class="badge-row" style="margin-bottom:0.85rem;">
        <span class="badge badge-crimson">${isAr ? r.product_ar : r.product_en}</span>
        <span class="badge badge-gold">${isAr ? r.time_ar : r.time_en} • ${isAr ? r.servings_ar : r.servings_en}</span>
      </div>
      <h4 style="margin:0 0 0.4rem;color:var(--navy-900);">${isAr ? 'المكونات' : 'Ingredients'}</h4>
      <ul style="margin:0 0 1rem;padding-inline-start:1.25rem;">${ings}</ul>
      <h4 style="margin:0 0 0.4rem;color:var(--navy-900);">${isAr ? 'خطوات التحضير' : 'Preparation Steps'}</h4>
      <ol style="margin:0;padding-inline-start:1.25rem;display:grid;gap:0.4rem;">${steps}</ol>`;
    openModal(isAr ? r.title_ar : r.title_en, html);
  }

  function formatProductRfqText(p, flavorIdx) {
    if (!p) return '';
    let label = state.lang === 'ar' ? p.name_ar : p.name_en;
    if (p.slides && p.slides.length) {
      const idx = typeof flavorIdx === 'number' && !Number.isNaN(flavorIdx)
        ? flavorIdx % p.slides.length
        : (state.slideIdx[p.id] || 0) % p.slides.length;
      const s = p.slides[idx];
      label += ' — ' + (state.lang === 'ar' ? s.label_ar : s.label_en);
    }
    return (state.lang === 'ar' ? 'طلب عرض سعر جملة/تصدير للمنتج: ' : 'Export/Wholesale RFQ for: ') + label;
  }

  function jumpToRfq(productId) {
    const p = PRODUCTS.find((item) => item.id === productId);
    closeModal();
    if (MODE === 'spa') {
      switchRoute('b2b-export');
      const details = document.getElementById('rfqDetails');
      if (details && p) {
        details.value = formatProductRfqText(p);
        details.focus();
      }
    } else {
      const params = new URLSearchParams();
      if (p) {
        params.set('product', p.id);
        if (p.slides && p.slides.length) {
          params.set('flavor', String((state.slideIdx[p.id] || 0) % p.slides.length));
        }
      }
      const query = params.toString();
      window.location.href = 'b2b-export.html' + (query ? '?' + query : '') + '#rfqForm';
    }
  }

  function prefillRfqFromQuery() {
    const details = document.getElementById('rfqDetails');
    if (!details || details.value.trim()) return;
    try {
      const params = new URLSearchParams(window.location.search);
      const pid = params.get('product');
      if (!pid) return;
      const p = PRODUCTS.find((item) => item.id === pid);
      if (!p) return;
      const fParam = params.get('flavor');
      const flavorIdx = fParam !== null ? parseInt(fParam, 10) : undefined;
      details.value = formatProductRfqText(p, flavorIdx);
    } catch (e) {}
  }

  document.addEventListener('click', (e) => {
    const routeBtn = e.target.closest('[data-route]');
    if (routeBtn && MODE === 'spa') { e.preventDefault(); switchRoute(routeBtn.getAttribute('data-route')); return; }
    const catBtn = e.target.closest('[data-cat]');
    if (catBtn) {
      state.category = catBtn.getAttribute('data-cat');
      document.querySelectorAll('#categoryFilters .filter-btn').forEach((b) => b.classList.remove('active'));
      catBtn.classList.add('active');
      renderCatalog();
      return;
    }
    const slideBtn = e.target.closest('[data-slide-prod]');
    if (slideBtn) {
      const pid = slideBtn.getAttribute('data-slide-prod');
      const p = PRODUCTS.find((item) => item.id === pid);
      if (p && p.slides && p.slides.length) {
        const cur = state.slideIdx[pid] || 0;
        const dirAttr = slideBtn.getAttribute('data-slide-dir');
        const idxAttr = slideBtn.getAttribute('data-slide-idx');
        const nextIdx = idxAttr !== null
          ? parseInt(idxAttr, 10)
          : (cur + parseInt(dirAttr || '1', 10) + p.slides.length) % p.slides.length;
        state.slideIdx[pid] = nextIdx;
        const cardBox = document.querySelector(`[data-slider-box="${pid}-card"]`);
        if (cardBox) cardBox.outerHTML = sliderMarkup(p, 'card');
        const modalBox = document.querySelector(`[data-slider-box="${pid}-modal"]`);
        if (modalBox) modalBox.outerHTML = sliderMarkup(p, 'modal');
      }
      return;
    }
    const detailBtn = e.target.closest('[data-product-detail]');
    if (detailBtn) { openProductDetail(detailBtn.getAttribute('data-product-detail')); return; }
    const rfqBtn = e.target.closest('[data-product-rfq]');
    if (rfqBtn) { jumpToRfq(rfqBtn.getAttribute('data-product-rfq')); return; }
    const recBtn = e.target.closest('[data-recipe-id]');
    if (recBtn) { openRecipeDetail(recBtn.getAttribute('data-recipe-id')); return; }
    const pendingRecBtn = e.target.closest('[data-pending-recipe-id]');
    if (pendingRecBtn) { openPendingRecipeDetail(pendingRecBtn.getAttribute('data-pending-recipe-id')); return; }
    const faqBtn = e.target.closest('.faq-question');
    if (faqBtn) {
      const item = faqBtn.closest('.faq-item');
      const isOpen = item.classList.toggle('open');
      faqBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      return;
    }
    const exhFilterBtn = e.target.closest('[data-exh-filter]');
    if (exhFilterBtn) {
      state.exhFilter = exhFilterBtn.getAttribute('data-exh-filter');
      document.querySelectorAll('#exhFilters .filter-btn').forEach((b) => b.classList.remove('active'));
      exhFilterBtn.classList.add('active');
      renderExhibitions();
      return;
    }
    const exhOpenBtn = e.target.closest('[data-exh-open]');
    if (exhOpenBtn) { openLightbox(exhOpenBtn.getAttribute('data-exh-open')); return; }
    if (e.target.id === 'exhLbPrev') { stepLightbox(-1); return; }
    if (e.target.id === 'exhLbNext') { stepLightbox(1); return; }
    if (e.target.id === 'exhLbClose' || e.target.id === 'exhLightbox') { closeLightbox(); return; }
    if (e.target.id === 'modalClose' || e.target.id === 'appModal') { closeModal(); return; }
    const navEl = document.getElementById('mainNav');
    if (navEl && navEl.classList.contains('open')) {
      if (e.target.closest('.main-nav .nav-link') || !e.target.closest('.site-header')) {
        closeMobileMenu();
      }
    }
  });

  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      state.lang = state.lang === 'ar' ? 'en' : 'ar';
      try { localStorage.setItem('weals_lang', state.lang); } catch (e) {}
      applyLanguage();
    });
  }
  const menuToggle = document.getElementById('menuToggle');
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const nav = document.getElementById('mainNav');
      if (!nav) return;
      const open = nav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuToggle.textContent = open ? '✕' : '☰';
    });
  }
  const channelFilter = document.getElementById('channelFilter');
  if (channelFilter) channelFilter.addEventListener('change', (e) => { state.channel = e.target.value; renderCatalog(); });
  const productSearch = document.getElementById('productSearch');
  if (productSearch) productSearch.addEventListener('input', (e) => { state.query = e.target.value; renderCatalog(); });

  function clearFieldError(input) {
    input.classList.remove('is-invalid');
    input.removeAttribute('aria-invalid');
    const group = input.closest('.form-group');
    const err = group && group.querySelector('.field-error');
    if (err) err.remove();
  }

  function validateFormWithErrors(form) {
    const isAr = state.lang === 'ar';
    form.querySelectorAll('.field-error').forEach((el) => el.remove());
    form.querySelectorAll('.is-invalid').forEach((el) => {
      el.classList.remove('is-invalid');
      el.removeAttribute('aria-invalid');
    });
    const invalidFields = Array.from(form.querySelectorAll(':invalid'));
    if (!invalidFields.length) return true;
    invalidFields.forEach((field) => {
      field.classList.add('is-invalid');
      field.setAttribute('aria-invalid', 'true');
      const group = field.closest('.form-group');
      if (group) {
        const msg = document.createElement('span');
        msg.className = 'field-error';
        msg.setAttribute('role', 'alert');
        msg.textContent = field.type === 'checkbox'
          ? (isAr ? 'يرجى الموافقة للمتابعة.' : 'Please check this box to continue.')
          : (isAr ? 'هذا الحقل مطلوب.' : 'This field is required.');
        group.appendChild(msg);
      }
    });
    invalidFields[0].focus();
    return false;
  }

  document.addEventListener('input', (e) => {
    if (e.target.matches && e.target.matches('.form-control.is-invalid, input.is-invalid')) {
      if (e.target.checkValidity()) clearFieldError(e.target);
    }
  });
  document.addEventListener('change', (e) => {
    if (e.target.matches && e.target.matches('.form-control.is-invalid, input.is-invalid')) {
      if (e.target.checkValidity()) clearFieldError(e.target);
    }
  });

  function buildWhatsAppLink(lines) {
    return 'https://wa.me/201006821800?text=' + encodeURIComponent(lines.filter(Boolean).join('\n'));
  }

  ['rfqForm', 'contactForm'].forEach((formId) => {
    const form = document.getElementById(formId);
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const isAr = state.lang === 'ar';
      if (!validateFormWithErrors(form)) {
        showToast(isAr ? 'يرجى استكمال الحقول المطلوبة المظللة باللون الأحمر.' : 'Please complete the highlighted required fields.');
        return;
      }
      const lines = formId === 'rfqForm'
        ? [
            isAr ? 'طلب عرض سعر B2B / تصدير (Weal\'s Food):' : 'B2B / Export RFQ (Weal\'s Food):',
            `${isAr ? 'الاسم والشركة:' : 'Name & Company:'} ${document.getElementById('rfqName')?.value.trim() || ''}`,
            `${isAr ? 'الدولة:' : 'Country:'} ${document.getElementById('rfqCountry')?.value.trim() || ''}`,
            `${isAr ? 'الهاتف:' : 'Phone:'} ${document.getElementById('rfqPhone')?.value.trim() || ''}`,
            `${isAr ? 'نوع الطلب:' : 'Type:'} ${document.getElementById('rfqType')?.selectedOptions[0]?.textContent.trim() || ''}`,
            `${isAr ? 'التفاصيل:' : 'Details:'} ${document.getElementById('rfqDetails')?.value.trim() || ''}`
          ]
        : [
            isAr ? 'رسالة تواصل عبر موقع ويلز فوود:' : 'Website Contact Message (Weal\'s Food):',
            `${isAr ? 'الاسم:' : 'Name:'} ${document.getElementById('cName')?.value.trim() || ''}`,
            `${isAr ? 'الهاتف:' : 'Phone:'} ${document.getElementById('cPhone')?.value.trim() || ''}`,
            `${isAr ? 'الموضوع:' : 'Subject:'} ${document.getElementById('cTopic')?.selectedOptions[0]?.textContent.trim() || ''}`,
            `${isAr ? 'الرسالة:' : 'Message:'} ${document.getElementById('cMsg')?.value.trim() || ''}`
          ];
      const waHref = buildWhatsAppLink(lines);
      const confirmBox = document.getElementById(formId === 'rfqForm' ? 'rfqConfirmBox' : 'contactConfirmBox');
      if (confirmBox) {
        confirmBox.innerHTML = `
          <p style="margin:0 0 0.65rem;font-weight:700;font-size:0.9rem;">${escapeHtml(t('form_success'))}</p>
          <a class="btn btn-sm btn-navy" href="${waHref}" target="_blank" rel="noopener noreferrer">${isAr ? 'إرسال فوري عبر واتساب المبيعات' : 'Send Instantly via Sales WhatsApp'}</a>`;
        confirmBox.classList.add('show');
      }
      form.reset();
      showToast(t('form_success'));
    });
  });

  const recPhotoInput = document.getElementById('recPhoto');
  if (recPhotoInput) {
    recPhotoInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      const preview = document.getElementById('recPhotoPreview');
      const thumb = document.getElementById('recPhotoThumb');
      const nameEl = document.getElementById('recPhotoName');
      if (!file) {
        pendingPhotoDataUrl = '';
        if (preview) preview.classList.remove('show');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        pendingPhotoDataUrl = typeof reader.result === 'string' ? reader.result : '';
        if (thumb) thumb.src = pendingPhotoDataUrl;
        if (nameEl) nameEl.textContent = file.name;
        if (preview) preview.classList.add('show');
      };
      reader.readAsDataURL(file);
    });
  }

  const clearPendingBtn = document.getElementById('clearPendingRecipes');
  if (clearPendingBtn) {
    clearPendingBtn.addEventListener('click', () => {
      savePendingRecipes([]);
      renderPendingRecipes();
      showToast(state.lang === 'ar' ? 'تم مسح قائمة المعاينة التجريبية.' : 'Demo preview list cleared.');
    });
  }

  const recipeForm = document.getElementById('recipeSubmitForm');
  if (recipeForm) {
    recipeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateFormWithErrors(recipeForm)) {
        showToast(state.lang === 'ar' ? 'يرجى استكمال الحقول المطلوبة والموافقة على المراجعة أولاً.' : 'Please complete all required fields and accept the review consent.');
        return;
      }
      const prodSelect = document.getElementById('recProduct');
      const prodId = prodSelect ? prodSelect.value : '';
      const prodObj = PRODUCTS.find((p) => p.id === prodId);
      const entry = {
        id: 'sub_' + Date.now(),
        author: document.getElementById('recAuthor').value.trim(),
        city: document.getElementById('recCity').value.trim(),
        contact: document.getElementById('recContact').value.trim(),
        title: document.getElementById('recTitle').value.trim(),
        productId: prodId,
        productLabel: prodObj ? prodObj.name_ar : prodId,
        time: document.getElementById('recTime').value.trim(),
        servings: document.getElementById('recServings').value.trim(),
        ingredients: document.getElementById('recIngredients').value.trim(),
        steps: document.getElementById('recSteps').value.trim(),
        photo: pendingPhotoDataUrl
      };
      const list = loadPendingRecipes();
      list.unshift(entry);
      savePendingRecipes(list.slice(0, 6));
      recipeForm.reset();
      pendingPhotoDataUrl = '';
      const preview = document.getElementById('recPhotoPreview');
      if (preview) preview.classList.remove('show');
      renderPendingRecipes();
      showToast(state.lang === 'ar'
        ? 'تم إرسال وصفتك بنجاح للمراجعة! ستظهر في قائمة «قيد المراجعة» (معاينة تجريبية).'
        : 'Recipe submitted for review! Added to your Pending Review preview list (demo).');
    });
  }

  document.addEventListener('keydown', (e) => {
    const lb = document.getElementById('exhLightbox');
    if (lb && lb.classList.contains('open')) {
      if (e.key === 'Escape') { closeLightbox(); return; }
      const isRtl = document.documentElement.dir === 'rtl';
      if (e.key === 'ArrowLeft') { stepLightbox(isRtl ? 1 : -1); return; }
      if (e.key === 'ArrowRight') { stepLightbox(isRtl ? -1 : 1); return; }
      if (e.key === 'Tab') {
        const focusables = getFocusable(lb);
        if (focusables.length) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      }
      return;
    }
    const modal = document.getElementById('appModal');
    if (modal && modal.classList.contains('open')) {
      if (e.key === 'Escape') { closeModal(); return; }
      if (e.key === 'Tab') {
        const focusables = getFocusable(modal);
        if (focusables.length) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      }
      return;
    }
    if (e.key === 'Escape') {
      closeMobileMenu();
    }
  });

  if (state.category !== 'all') {
    document.querySelectorAll('#categoryFilters .filter-btn').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-cat') === state.category);
    });
  }

  applyLanguage();
  prefillRfqFromQuery();
  if (MODE === 'spa') {
    const initialHash = (window.location.hash || '#home').replace('#', '');
    switchRoute(initialHash);
  }
})();
