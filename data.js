/*
 * 猫生指南 · 核心数据（v2.0 · 搜索优先）
 * 结构：meta / references / stages / categories / library / 急救与禁忌
 * 购物攻略在 data-shop.js（window.CAT_SHOPPING）。
 *
 * 内容整理自公开兽医指南与学术文献，仅供一般参考，不能替代执业兽医诊断与治疗。
 * 每条内容通过 refs 关联到 references 中的来源；新增内容时请同步补充出处。
 */
window.CAT_DATA = {
  meta: {
    version: '2.0.0',
    updated: '2026-12-18',
    disclaimer:
      '内容仅供一般养护参考，不能替代执业兽医的诊断和治疗。猫咪出现不适请及时就医。'
  },

  /* ============ 参考来源（指南、文献、标准与权威机构） ============ */
  references: [
    {
      id: 'r-life-2021',
      label: '2021 AAHA/AAFP 猫生命阶段指南',
      detail: 'Quimby J, Gowland S, Carney HC, et al. 2021 AAHA/AAFP Feline Life Stage Guidelines. J Feline Med Surg. 2021;23(3):211–233（同时刊于 JAAHA 2021;57(2):51–72）. doi:10.1177/1098612X21993657',
      url: 'https://doi.org/10.1177/1098612X21993657'
    },
    {
      id: 'r-vax-2020',
      label: '2020 AAHA/AAFP 猫疫苗接种指南',
      detail: 'Stone AES, Brummet GO, Carozza EM, et al. 2020 AAHA/AAFP Feline Vaccination Guidelines. J Feline Med Surg. 2020;22(9):813–830. doi:10.1177/1098612X20941784',
      url: 'https://doi.org/10.1177/1098612X20941784'
    },
    {
      id: 'r-senior-2021',
      label: '2021 AAFP 老年猫照护指南',
      detail: 'Ray M, Carney HC, Boynton B, et al. 2021 AAFP Feline Senior Care Guidelines. J Feline Med Surg. 2021;23(7):613–638. doi:10.1177/1098612X211021538',
      url: 'https://doi.org/10.1177/1098612X211021538'
    },
    {
      id: 'r-env-2013',
      label: 'AAFP/ISFM 猫环境需求指南',
      detail: 'Ellis SLH, Rodan I, Carney HC, et al. AAFP and ISFM Feline Environmental Needs Guidelines. J Feline Med Surg. 2013;15(3):219–230. doi:10.1177/1098612X13477537',
      url: 'https://doi.org/10.1177/1098612X13477537'
    },
    {
      id: 'r-behavior-2015',
      label: '2015 AAHA 犬猫行为管理指南',
      detail: 'Hammerle M, Horst C, Levine E, et al. 2015 AAHA Canine and Feline Behavior Management Guidelines. J Am Anim Hosp Assoc. 2015;51(4):205–221. doi:10.5326/JAAHA-MS-6527',
      url: 'https://doi.org/10.5326/JAAHA-MS-6527'
    },
    {
      id: 'r-intercat-2024',
      label: '2024 AAFP 多猫紧张指南',
      detail: 'Rodan I, Ramos D, Carney H, et al. 2024 AAFP intercat tension guidelines: recognition, prevention and management. J Feline Med Surg. 2024;26(7). doi:10.1177/1098612X241263465',
      url: 'https://doi.org/10.1177/1098612X241263465'
    },
    {
      id: 'r-catfriendly-2022',
      label: '2022 ISFM/AAFP 猫友好医院环境指南',
      detail: '2022 ISFM/AAFP Cat Friendly Veterinary Environment Guidelines. J Feline Med Surg. 2022;24(11):1133–1163. doi:10.1177/1098612X221128763',
      url: 'https://doi.org/10.1177/1098612X221128763'
    },
    {
      id: 'r-handling-2011',
      label: 'AAFP/ISFM 猫友好操作指南',
      detail: 'Rodan I, et al. AAFP and ISFM Feline-Friendly Handling Guidelines. J Feline Med Surg. 2011;13(5):364–375. doi:10.1016/j.jfms.2011.03.012',
      url: 'https://doi.org/10.1016/j.jfms.2011.03.012'
    },
    {
      id: 'r-ckd-2016',
      label: 'ISFM 猫慢性肾病共识指南',
      detail: 'Sparkes AH, Caney S, Chalhoub S, et al. ISFM Consensus Guidelines on the Diagnosis and Management of Feline Chronic Kidney Disease. J Feline Med Surg. 2016;18(3):219–239. doi:10.1177/1098612X16631234',
      url: 'https://doi.org/10.1177/1098612X16631234'
    },
    {
      id: 'r-iris',
      label: 'IRIS 慢性肾病分期与治疗建议',
      detail:
        'International Renal Interest Society. IRIS Guidelines：IRIS Staging of CKD（2026 修订版）与 IRIS Treatment Recommendations for CKD in Cats（2026 修订版）.',
      url: 'https://www.iris-kidney.com/iris-guidelines-1'
    },
    {
      id: 'r-dental-2020',
      label: 'WSAVA 全球口腔指南',
      detail: 'Niemiec B, Gawor J, Nemec A, et al. World Small Animal Veterinary Association Global Dental Guidelines. J Small Anim Pract. 2020;61(7):395–403. doi:10.1111/jsap.13113',
      url: 'https://doi.org/10.1111/jsap.13113'
    },
    {
      id: 'r-catnip-1962',
      label: '猫薄荷反应的遗传学研究',
      detail: 'Todd NB. Inheritance of the catnip response in domestic cats. J Hered. 1962;53(2):54–56. doi:10.1093/oxfordjournals.jhered.a107121',
      url: 'https://doi.org/10.1093/oxfordjournals.jhered.a107121'
    },
    {
      id: 'r-treats-2025',
      label: '10% 零食建议的营养学研究（2025）',
      detail: 'Príncipe LdA, Marchi PH, Amaral AR, et al. Assessment of the Nutritional Impact of the 10% Snack Recommendation in Pet Diets. Vet Sci. 2025;12(3):282. doi:10.3390/vetsci12030282',
      url: 'https://doi.org/10.3390/vetsci12030282'
    },
    {
      id: 'r-uo-2022',
      label: '猫尿道梗阻临床研究（2022）',
      detail:
        'Sampaio KdO, Silva-Junior VA, Sousa-Filho RP, et al. Neutering is not associated with early-onset urethral obstruction in cats. J Feline Med Surg. 2022;24(12):e611–e617. doi:10.1177/1098612X221128781（84 只尿道梗阻公猫的临床与病理研究；记录的主要症状包括排尿困难、血尿、尿频）',
      url: 'https://doi.org/10.1177/1098612X221128781'
    },
    {
      id: 'r-wsava-treats',
      label: 'WSAVA 猫咪零食喂养指南',
      detail: 'World Small Animal Veterinary Association. Feeding treats to your cat（宠物主指南，2025）. 零食应低于每日热量 10%，并提供按体重换算的每日零食热量上限。',
      url: 'https://wsava.org/wp-content/uploads/2025/11/WSAVA_GuidetoTreats_Cats_251107.pdf'
    },
    {
      id: 'r-wsava-nutrition',
      label: 'WSAVA 全球营养指南',
      detail: 'World Small Animal Veterinary Association. Global Nutrition Guidelines & Toolkit（含猫体况评分、营养评估与选粮指南）.',
      url: 'https://wsava.org/global-guidelines/global-nutrition-guidelines/'
    },
    {
      id: 'r-aafco',
      label: 'AAFCO 猫粮营养轮廓',
      detail: 'Association of American Feed Control Officials. AAFCO Cat Food Nutrient Profiles（干物质基础：成猫粗蛋白 ≥26%、幼猫及繁殖期 ≥30%，粗脂肪 ≥9%，牛磺酸膨化粮 ≥0.10%、罐头 ≥0.20%）.',
      url: 'https://www.aafco.org/'
    },
    {
      id: 'r-gb-2014',
      label: 'GB/T 31217-2014《全价宠物食品 猫粮》',
      detail: '中华人民共和国国家标准：GB/T 31217-2014 全价宠物食品 猫粮（国家质量监督检验检疫总局、国家标准化管理委员会发布）.'
    },
    {
      id: 'r-moa-2018',
      label: '农业农村部《宠物饲料标签规定》',
      detail: '农业农村部公告第 20 号附件《宠物饲料标签规定》（2018 年 6 月 1 日起施行）：要求标示通用名称（全价宠物食品/宠物零食等）、适用动物种类和生命阶段、原料组成、产品成分分析保证值、生产许可/进口登记信息等.',
      url: 'https://www.moa.gov.cn/ztzl/sqxzjcgs/xzjcbz/202506/t20250630_6475269.htm'
    },
    {
      id: 'r-aaha-bcs',
      label: '2021 AAHA 犬猫 BCS 与体重关系表（Table 2）',
      detail:
        'American Animal Hospital Association. Summary of BCS Scales and Their Relationship with BF and BW（2021 AAHA Nutrition and Weight Management Guidelines, Table 2）：9 分制 BCS 4–5 理想；BCS 6/7/8/9 分别约超出理想体重 10%/20%/30%/40%.',
      url: 'https://www.aaha.org/globalassets/02-guidelines/2021-nutrition-and-weight-management/resourcepdfs/nutritiongl_table2.pdf'
    },
    {
      id: 'r-aaha-weightloss',
      label: 'AAHA 猫安全减重指南（Feline Fitness，2024）',
      detail:
        'American Animal Health Association. Feline Fitness: How to Help Your Cat Lose Weight. 2024. 指出猫每周减重不应超过体重的 1%–2%，减重过快可诱发肝脂肪变性（hepatic lipidosis），减重计划应先由兽医评估并定期复核.',
      url: 'https://www.aaha.org/?p=26576'
    },
    {
      id: 'r-merck-neonatal',
      label: 'Merck Veterinary Manual：新生犬猫环境温度表',
      detail:
        'Merck Veterinary Manual. Environmental Warmth Required for Neonatal Dogs and Cats（第 1 周 28.9–31.7℃；第 2–3 周约 26.7℃；第 4 周 20.6–23.9℃；第 5 周约 20.6℃）.',
      url: 'https://www.merckvetmanual.com/multimedia/table/environmental-warmth-required-for-neonatal-dogs-and-cats'
    },
    {
      id: 'r-pdsa-kittens',
      label: 'PDSA 新生幼猫人工喂养指南（Hand Rearing Kittens）',
      detail:
        'People\'s Dispensary for Sick Animals. Hand Rearing Kittens（PetWise Pet Health Hub）：出生后 7–10 天环境温度 29–32℃，随后 4–6 周逐渐降至室温；0–2 周约每 2 小时喂一次（含夜间），3 周每 3 小时，4 周起引入湿软幼猫粮，6–7 周完成断奶.',
      url: 'https://www.pdsa.org.uk/media/10728/phh_cat_o_hand-rearing-kittens.pdf'
    },
    {
      id: 'r-merck-water',
      label: 'Merck Veterinary Manual：小动物营养需要（饮水量）',
      detail:
        'Merck Veterinary Manual. Nutritional Requirements of Small Animals（在适宜温度环境下，多数哺乳动物每日总水分需要约 44–66 ml/kg；湿粮约含 60–87% 以上水分，干粮约 3–11%）.',
      url: 'https://www.merckvetmanual.com/management-and-nutrition/nutrition-small-animals/nutritional-requirements-of-small-animals'
    },
    {
      id: 'r-aspca-foods',
      label: 'ASPCA：对宠物有害的人类食物清单',
      detail:
        'ASPCA Animal Poison Control. People Foods to Avoid Feeding Your Pets（含酒精、生面团、巧克力/咖啡因、葡萄干、洋葱大蒜、木糖醇、高盐食物、生肉生蛋等；猫对洋葱大蒜更敏感）.',
      url: 'https://www.aspca.org/pet-care/aspca-poison-control/people-foods-avoid-feeding-your-pets'
    },
    {
      id: 'r-aspca-plants',
      label: 'ASPCA：对宠物有毒与无毒植物数据库',
      detail:
        'ASPCA Animal Poison Control. Toxic and Non-Toxic Plants（可按猫/犬与植物名称查询毒性；百合对猫可致严重肾损伤）.',
      url: 'https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants'
    },
    {
      id: 'r-aspca-oils',
      label: 'ASPCA：宠物周围使用精油的安全提示',
      detail:
        'ASPCA. The Essentials of Essential Oils Around Pets（浓缩精油可经皮肤、口腔吸收，可能引起步态不稳、精神沉郁、低体温、呕吐腹泻；不建议直接涂抹于宠物，扩香应放在宠物无法接触的区域）.',
      url: 'https://www.aspca.org/news/essentials-essential-oils-around-pets'
    },
    {
      id: 'r-siberian-allergen',
      label: '西伯利亚猫 Fel d 1 过敏原基因多态性研究（2017）',
      detail:
        'Sartore S, Landoni E, Maione S, et al. Polymorphism Analysis of Ch1 and Ch2 Genes in the Siberian Cat. Vet Sci. 2017;4(4):63. doi:10.3390/vetsci4040063（西伯利亚猫被部分繁育者认为致敏性较低；该研究分析其 Fel d 1 基因多态性，指出是否与更低致敏性相关仍需进一步研究）.',
      url: 'https://doi.org/10.3390/vetsci4040063'
    },
    /* ---------- 具体文章页：Merck 猫主人专栏 / Cornell 猫科健康专题 ---------- */
    {
      id: 'r-m-vomiting',
      label: 'Merck 猫呕吐',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Vomiting in Cats（猫呕吐：短期与长期呕吐的处理、毛球）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/digestive-disorders-of-cats/vomiting-in-cats'
    },
    {
      id: 'r-m-stomach',
      label: 'Merck 猫胃肠疾病',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Disorders of the Stomach and Intestines in Cats（猫胃肠疾病：呕吐、腹泻、便秘等）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/digestive-disorders-of-cats/disorders-of-the-stomach-and-intestines-in-cats'
    },
    {
      id: 'r-m-esophagus',
      label: 'Merck 猫食管疾病',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Disorders of the Esophagus in Cats（猫食管疾病：反流与呕吐的区别）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/digestive-disorders-of-cats/disorders-of-the-esophagus-in-cats'
    },
    {
      id: 'r-m-urinary-emerg',
      label: 'Merck 猫泌尿急症',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Urinary Emergencies in Cats（猫泌尿急症：尿闭等）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/kidney-and-urinary-tract-disorders-of-cats/urinary-emergencies-in-cats'
    },
    {
      id: 'r-m-urination',
      label: 'Merck 猫排尿问题',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Urination Problems in Cats（猫排尿问题：频尿、血尿、乱尿）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/kidney-and-urinary-tract-disorders-of-cats/urination-problems-in-cats'
    },
    {
      id: 'r-m-cystitis',
      label: 'Merck 猫无菌性膀胱炎',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Sterile Cystitis in Cats（猫无菌性/自发性膀胱炎）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/kidney-and-urinary-tract-disorders-of-cats/sterile-cystitis-in-cats'
    },
    {
      id: 'r-m-ckd',
      label: 'Merck 猫慢性肾病',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Chronic Kidney Disease in Cats（猫慢性肾病）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/kidney-and-urinary-tract-disorders-of-cats/chronic-kidney-disease-in-cats'
    },
    {
      id: 'r-m-thyroid',
      label: 'Merck 猫甲状腺疾病',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Disorders of the Thyroid Gland in Cats（猫甲状腺疾病：甲亢）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/hormonal-disorders-of-cats/disorders-of-the-thyroid-gland-in-cats'
    },
    {
      id: 'r-m-pancreas',
      label: 'Merck 猫胰腺疾病',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Disorders of the Pancreas in Cats（猫胰腺疾病，含糖尿病）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/hormonal-disorders-of-cats/disorders-of-the-pancreas-in-cats'
    },
    {
      id: 'r-m-resp-complex',
      label: 'Merck 猫呼吸道疾病综合征',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Feline Respiratory Disease Complex（猫疱疹/杯状病毒性鼻气管炎）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/lung-and-airway-disorders-of-cats/feline-respiratory-disease-complex-feline-viral-rhinotracheitis-feline-calicivirus'
    },
    {
      id: 'r-m-rhinitis',
      label: 'Merck 猫鼻炎与鼻窦炎',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Rhinitis and Sinusitis in Cats（猫鼻炎与鼻窦炎）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/lung-and-airway-disorders-of-cats/rhinitis-and-sinusitis-in-cats'
    },
    {
      id: 'r-m-conjunctiva',
      label: 'Merck 猫结膜疾病',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Disorders of the Conjunctiva in Cats（猫结膜疾病：结膜炎、眼分泌物）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/eye-disorders-of-cats/disorders-of-the-conjunctiva-in-cats'
    },
    {
      id: 'r-m-chlamydia',
      label: 'Merck 猫衣原体结膜炎',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Chlamydial Conjunctivitis in Cats（猫衣原体结膜炎）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/eye-disorders-of-cats/chlamydial-conjunctivitis-in-cats-feline-pneumonitis'
    },
    {
      id: 'r-m-ringworm',
      label: 'Merck 猫皮肤癣菌病',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Ringworm (Dermatophytosis) in Cats（猫癣：诊断与治疗）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/skin-disorders-of-cats/ringworm-dermatophytosis-in-cats'
    },
    {
      id: 'r-m-alopecia',
      label: 'Merck 猫脱毛',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Hair Loss (Alopecia) in Cats（猫脱毛的原因与评估）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/skin-disorders-of-cats/hair-loss-alopecia-in-cats'
    },
    {
      id: 'r-m-pruritus',
      label: 'Merck 猫瘙痒',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Itching (Pruritus) in Cats（猫瘙痒：原因与检查）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/skin-disorders-of-cats/itching-pruritus-in-cats'
    },
    {
      id: 'r-m-allergies',
      label: 'Merck 猫过敏',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Allergies of Cats（猫过敏：跳蚤、食物与环境过敏）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/skin-disorders-of-cats/allergies-of-cats'
    },
    {
      id: 'r-m-eosinophilic',
      label: 'Merck 猫嗜酸性肉芽肿',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Eosinophilic Granuloma Complex in Cats（猫嗜酸性粒细胞肉芽肿复合体）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/skin-disorders-of-cats/eosinophilic-granuloma-complex-in-cats'
    },
    {
      id: 'r-m-fleas',
      label: 'Merck 猫跳蚤',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Fleas of Cats（猫跳蚤感染与控制）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/skin-disorders-of-cats/fleas-of-cats'
    },
    {
      id: 'r-m-mites',
      label: 'Merck 猫螨虫感染',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Mite Infestation (Mange, Acariasis, Scabies) of Cats（猫螨虫感染，含耳螨）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/skin-disorders-of-cats/mite-infestation-mange-acariasis-scabies-of-cats'
    },
    {
      id: 'r-m-otitis',
      label: 'Merck 猫外耳炎',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Otitis Externa (External Ear Infection) in Cats（猫外耳炎）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/ear-disorders-of-cats/otitis-externa-external-ear-infection-in-cats'
    },
    {
      id: 'r-m-outer-ear',
      label: 'Merck 猫外耳疾病',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Disorders of the Outer Ear in Cats（猫外耳疾病）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/ear-disorders-of-cats/disorders-of-the-outer-ear-in-cats'
    },
    {
      id: 'r-m-pyoderma',
      label: 'Merck 猫脓皮病与黑下巴',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Pyoderma in Dogs and Cats（猫脓皮病；文中指出猫下巴痤疮是常见诱因）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/integumentary-system/pyoderma/pyoderma-in-dogs-and-cats'
    },
    {
      id: 'r-m-dental',
      label: 'Merck 猫牙科疾病',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Dental Disorders of Cats（猫牙科疾病：牙周病、牙结石、口臭）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/digestive-disorders-of-cats/dental-disorders-of-cats'
    },
    {
      id: 'r-m-mouth',
      label: 'Merck 猫口腔疾病',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Disorders of the Mouth in Cats（猫口腔疾病：口炎、口腔疼痛）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/digestive-disorders-of-cats/disorders-of-the-mouth-in-cats'
    },
    {
      id: 'r-m-behavior',
      label: 'Merck 猫行为问题',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Behavior Problems in Cats（猫行为问题：乱尿、攻击、异食、过度理毛等）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/behavior-of-cats/behavior-problems-in-cats'
    },
    {
      id: 'r-m-social',
      label: 'Merck 猫社交行为',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Normal Social Behavior in Cats（猫的正常社交行为）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/behavior-of-cats/normal-social-behavior-in-cats'
    },
    {
      id: 'r-m-behavior-treat',
      label: 'Merck 行为问题治疗',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Treatment of Behavior Problems in Cats（行为问题治疗：环境丰容、行为矫正）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/behavior-of-cats/treatment-of-behavior-problems-in-cats'
    },
    {
      id: 'r-m-home',
      label: 'Merck 猫的居家环境',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Providing a Home for a Cat（为猫提供居家环境与丰富化）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/selecting-and-providing-a-home-for-a-cat/providing-a-home-for-a-cat'
    },
    {
      id: 'r-m-litter',
      label: 'Merck 猫砂盆设置',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Providing a Litter Box for a Cat（猫砂盆的数量、位置与清洁）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/selecting-and-providing-a-home-for-a-cat/providing-a-litter-box-for-a-cat'
    },
    {
      id: 'r-m-nutrition',
      label: 'Merck 猫营养与喂养',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Proper Nutrition for Cats（猫的营养与喂养）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/selecting-and-providing-a-home-for-a-cat/proper-nutrition-for-cats'
    },
    {
      id: 'r-m-routine',
      label: 'Merck 猫日常保健',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Routine Health Care of Cats（猫的日常保健：疫苗、驱虫、体检）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/caring-for-cats/routine-health-care-of-cats'
    },
    {
      id: 'r-m-kitten',
      label: 'Merck 幼猫照护',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Kitten Care（幼猫照护）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/caring-for-cats/kitten-care'
    },
    {
      id: 'r-m-parasites',
      label: 'Merck 猫寄生虫',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Parasites in Cats（猫寄生虫与驱虫）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/caring-for-cats/parasites-in-cats'
    },
    {
      id: 'r-m-gi-parasites',
      label: 'Merck 猫胃肠道寄生虫',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Gastrointestinal Parasites of Cats（猫胃肠道寄生虫）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/digestive-disorders-of-cats/gastrointestinal-parasites-of-cats'
    },
    {
      id: 'r-m-neuro',
      label: 'Merck 猫神经系统疾病',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Nervous System Disorders and Effects of Injuries in Cats（猫神经系统疾病与外伤，含抽搐）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/brain-spinal-cord-and-nerve-disorders-of-cats/nervous-system-disorders-and-effects-of-injuries-in-cats'
    },
    {
      id: 'r-m-neuro-treat',
      label: 'Merck 猫神经系统治疗',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Principles of Therapy of the Nervous System in Cats（猫神经系统疾病治疗原则）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/brain-spinal-cord-and-nerve-disorders-of-cats/principles-of-therapy-of-the-nervous-system-in-cats'
    },
    {
      id: 'r-m-medicine',
      label: 'Merck 给猫喂药',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Giving Medicine to a Cat（给猫喂药的正确方法）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/cat-owners/caring-for-cats/giving-medicine-to-a-cat'
    },
    {
      id: 'r-m-gi-obstruction',
      label: 'Merck 猫胃肠梗阻与线性异物',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Gastrointestinal Obstruction in Small Animals（猫线性异物：不可从口腔拉拽）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/digestive-system/surgical-problems-of-the-gastrointestinal-tract-in-small-animals/gastrointestinal-obstruction-in-small-animals'
    },
    {
      id: 'r-m-poisoning',
      label: 'Merck 中毒的一般处理',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: General Treatment of Poisoning（中毒的一般处理与催吐禁忌）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/special-pet-topics/poisoning/general-treatment-of-poisoning'
    },
    {
      id: 'r-m-summer',
      label: 'Merck 夏季宠物防暑',
      detail:
        'Merck Veterinary Manual（默沙东兽医手册）· Cat Owners: Protecting Pets During Hot Summer Months（中暑识别、安全降温、不可冰水浸泡）. Merck & Co., Inc. 在线版，2026-12 核对可访问。',
      url: 'https://www.merckvetmanual.com/news/editorial/2025/05/28/17/27/protecting-pets-during-hot-summer-months'
    },
    {
      id: 'r-c-vomiting',
      label: 'Cornell 猫呕吐',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Vomiting（猫呕吐）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/vomiting'
    },
    {
      id: 'r-c-diarrhea',
      label: 'Cornell 猫腹泻',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Diarrhea（猫腹泻）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/diarrhea'
    },
    {
      id: 'r-c-constipation',
      label: 'Cornell 猫便秘',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Constipation（猫便秘）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/constipation'
    },
    {
      id: 'r-c-anorexia',
      label: 'Cornell 猫厌食',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Anorexia（猫厌食/食欲丧失）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/anorexia'
    },
    {
      id: 'r-c-hairballs',
      label: 'Cornell 猫毛球',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: The Danger of Hairballs（毛球的危害）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/danger-hairballs'
    },
    {
      id: 'r-c-flutd',
      label: 'Cornell 猫下泌尿道疾病',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Feline Lower Urinary Tract Disease（猫下泌尿道疾病 FLUTD）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/feline-lower-urinary-tract-disease'
    },
    {
      id: 'r-c-stones',
      label: 'Cornell 猫泌尿结石',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Bladder and Kidney Stones（猫膀胱与肾结石）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/bladder-and-kidney-stones'
    },
    {
      id: 'r-c-ckd',
      label: 'Cornell 猫慢性肾病',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Chronic Kidney Disease（猫慢性肾病）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/chronic-kidney-disease'
    },
    {
      id: 'r-c-hypertension',
      label: 'Cornell 猫高血压',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Hypertension（猫高血压）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/hypertension'
    },
    {
      id: 'r-c-house-soiling',
      label: 'Cornell 猫随地排泄',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Feline Behavior Problems: House Soiling（猫乱尿/随地排泄）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/feline-behavior-problems-house-soiling'
    },
    {
      id: 'r-c-aggression',
      label: 'Cornell 猫攻击行为',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Feline Behavior Problems: Aggression（猫攻击行为）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/feline-behavior-problems-aggression'
    },
    {
      id: 'r-c-destructive',
      label: 'Cornell 猫破坏性行为',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Feline Behavior Problems: Destructive Behavior（抓挠、啃咬织物等破坏性行为）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/feline-behavior-problems-destructive-behavior'
    },
    {
      id: 'r-c-licking',
      label: 'Cornell 猫过度舔毛',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Cats that Lick Too Much（过度舔毛）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/cats-lick-too-much'
    },
    {
      id: 'r-c-fleas',
      label: 'Cornell 猫跳蚤',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Fleas（猫跳蚤）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/fleas'
    },
    {
      id: 'r-c-flea-allergy',
      label: 'Cornell 猫跳蚤过敏',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Flea Allergy（跳蚤过敏性皮炎）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/flea-allergy'
    },
    {
      id: 'r-c-dental',
      label: 'Cornell 猫牙科疾病',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Feline Dental Disease（猫牙科疾病）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/feline-dental-disease'
    },
    {
      id: 'r-c-bad-breath',
      label: 'Cornell 猫口臭',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Bad Breath: Sign of Illness?（口臭：疾病的信号）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/bad-breath-sign-illness'
    },
    {
      id: 'r-c-gingivostomatitis',
      label: 'Cornell 猫口炎',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Gingivostomatitis（猫牙龈口炎）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/gingivostomatitis'
    },
    {
      id: 'r-c-feeding',
      label: 'Cornell 如何喂猫',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Feeding Your Cat（猫的喂养基础）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/feeding-your-cat'
    },
    {
      id: 'r-c-feeding-freq',
      label: 'Cornell 喂食频率',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: How Often Should You Feed Your Cat?（喂食频率）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/how-often-should-you-feed-your-cat'
    },
    {
      id: 'r-c-obesity',
      label: 'Cornell 猫肥胖',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Obesity（猫肥胖）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/obesity'
    },
    {
      id: 'r-c-obese-care',
      label: 'Cornell 肥胖猫照护',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Ask Elizabeth: Care of Obese Cats（肥胖猫的照护与减重）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/ask-elizabeth-care-obese-cats'
    },
    {
      id: 'r-c-vaccines',
      label: 'Cornell 猫疫苗',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Feline Vaccines: Benefits and Risks（猫疫苗的获益与风险）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/feline-vaccines-benefits-and-risks'
    },
    {
      id: 'r-c-spay-neuter',
      label: 'Cornell 绝育',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Spaying and Neutering（猫绝育）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/spaying-and-neutering'
    },
    {
      id: 'r-c-ear-mites',
      label: 'Cornell 猫耳螨',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Ear Mites: Tiny Critters Can Pose Major Threat（猫耳螨）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/ear-mites-tiny-critters-can-pose-major-threat'
    },
    {
      id: 'r-c-ear-disorders',
      label: 'Cornell 猫耳部疾病',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Feline Ear Disorders（猫耳部疾病）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/feline-ear-disorders'
    },
    {
      id: 'r-c-hazards',
      label: 'Cornell 常见居家危险',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Common Cat Hazards（猫的常见居家危险）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/common-cat-hazards'
    },
    {
      id: 'r-c-poisons',
      label: 'Cornell 猫中毒',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Poisons（猫中毒）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/poisons'
    },
    {
      id: 'r-c-new-cat',
      label: 'Cornell 新猫照护',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Choosing and Caring for Your New Cat（选猫与新猫照护）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/choosing-and-caring-your-new-cat'
    },
    {
      id: 'r-c-cognitive',
      label: 'Cornell 认知功能障碍',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Cognitive Dysfunction（猫认知功能障碍）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/cognitive-dysfunction'
    },
    {
      id: 'r-c-senior',
      label: 'Cornell 老年猫特殊需求',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: The Special Needs of the Senior Cat（老年猫的特殊需求）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/special-needs-senior-cat'
    },
    {
      id: 'r-c-slowing',
      label: 'Cornell 猫变老信号',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Is Your Cat Slowing Down?（猫变老的信号）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/your-cat-slowing-down'
    },
    {
      id: 'r-c-neuro',
      label: 'Cornell 猫神经系统疾病',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Neurological Disorders（猫神经系统疾病，含抽搐）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/neurological-disorders'
    },
    {
      id: 'r-c-gi-parasites',
      label: 'Cornell 猫胃肠道寄生虫',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Gastrointestinal Parasites of Cats（猫胃肠道寄生虫）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/gastrointestinal-parasites-cats'
    },
    {
      id: 'r-c-hcm',
      label: 'Cornell 猫肥厚型心肌病',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Hypertrophic Cardiomyopathy（猫肥厚型心肌病）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/hypertrophic-cardiomyopathy'
    },
    {
      id: 'r-c-diabetes',
      label: 'Cornell 猫糖尿病',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Feline Diabetes（猫糖尿病）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/feline-diabetes'
    },
    {
      id: 'r-c-hyperthyroid',
      label: 'Cornell 猫甲亢',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Hyperthyroidism in Cats（猫甲状腺功能亢进）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/hyperthyroidism-cats'
    },
    {
      id: 'r-c-conjunctivitis',
      label: 'Cornell 猫结膜炎',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Conjunctivitis（猫结膜炎）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/conjunctivitis'
    },
    {
      id: 'r-c-skin',
      label: 'Cornell 猫皮肤疾病',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Feline Skin Diseases（猫皮肤疾病，含黑下巴/猫痤疮）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/feline-skin-diseases'
    },
    {
      id: 'r-c-ringworm',
      label: 'Cornell 猫癣',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Ringworm: A Serious but Readily Treatable Affliction（猫癣）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/ringworm-serious-readily-treatable-affliction'
    },
    {
      id: 'r-c-respiratory',
      label: 'Cornell 猫呼吸道感染',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Respiratory Infections（猫呼吸道感染）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/respiratory-infections'
    },
    {
      id: 'r-c-heat',
      label: 'Cornell 猫热安全',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Feline Heat Safety（猫的中暑预防与热安全）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/feline-heat-safety'
    },
    {
      id: 'r-c-hydration',
      label: 'Cornell 猫饮水与补水',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Hydration（猫的饮水与补水）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/hydration'
    },
    {
      id: 'r-c-disaster',
      label: 'Cornell 灾害与应急预案',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Disaster Preparedness（猫的灾害应急预案）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/disaster-preparedness'
    },
    {
      id: 'r-c-toys',
      label: 'Cornell 安全玩具',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Safe Toys and Gifts（猫的安全玩具）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/safe-toys-and-gifts'
    },
    {
      id: 'r-c-hepatic-lipidosis',
      label: 'Cornell 猫肝脂肪沉积',
      detail:
        'Cornell Feline Health Center（康奈尔猫科健康中心）· Feline Health Topics: Hepatic Lipidosis（猫脂肪肝：长时间不进食的风险）. Cornell University College of Veterinary Medicine. 在线版，2026-12 核对可访问。',
      url: 'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/hepatic-lipidosis'
    },
    {
      id: 'r-vnuk-2004',
      label: '猫高层坠落综合征 119 例（2004）',
      detail:
        'Vnuk D, Pirkić B, Matičić D, et al. Feline high-rise syndrome: 119 cases (1998–2001). J Feline Med Surg. 2004;6(5):305–312. doi:10.1016/j.jfms.2003.07.001（猫从高处坠落的损伤类型与预后）.',
      url: 'https://doi.org/10.1016/j.jfms.2003.07.001'
    }
  ],

  /* ============ 生命周期阶段（年龄边界对齐 2021 AAHA/AAFP 指南） ============ */
  stages: [
    {
      id: 'newborn',
      name: '奶猫期',
      en: 'Newborn',
      range: '0–2 个月',
      min: 0,
      max: 2,
      aa: '幼猫期 Kitten',
      refs: ['r-vax-2020', 'r-pdsa-kittens', 'r-merck-neonatal', 'r-wsava-nutrition'],
      tagline: '最脆弱的前八周，保暖和喂奶决定一切。',
      intro:
        '出生到断奶前，小猫的体温调节、排便和免疫力都依赖照顾者。这个阶段变化以天计算，体重是最直观的健康指标。',
      sections: [
        {
          icon: 'bowl',
          title: '喂养',
          items: [
            '0–4 周以母乳或幼猫专用羊奶粉为主：0–2 周约每 2 小时喂一次（含夜间），3 周后可每 3–4 小时，按体重与奶粉包装说明调整；不要喂牛奶，乳糖不耐会引发腹泻。',
            '冲奶温度约 38℃（温热不烫手），现配现喂；没喝完的奶不要留到下一顿。',
            '4 周龄起用羊奶把幼猫奶糕或慕斯罐泡软、逐步引入离乳食物，6–7 周逐步完成断奶。',
            '喂完竖抱轻拍排气，观察肚子：微微圆润正常，胀得发硬要减少单次喂量。'
          ]
        },
        {
          icon: 'heart',
          title: '保暖与卫生',
          items: [
            '3 周龄前无法自主调温：第一周环境保持 29–32℃，第 2–3 周约 27℃，第 4 周起逐步接近室温（约 21–24℃）。用加热垫加毛巾，并留出可以爬开的凉区。',
            '每 2–3 小时看一眼：蜷成团发抖、耳朵和脚掌冰凉是受凉信号。',
            '3–4 周龄前不会自己排便，每次喂奶后用温湿棉签轻擦肛门，刺激排尿排便。',
            '疫苗完成前尽量不洗澡，脏了用温热湿巾局部擦净并及时吹干。'
          ]
        },
        {
          icon: 'medical',
          title: '健康与疫苗',
          items: [
            '从第 1 周起每天同一时间称体重：正常应逐日增加，连续 2 天不增或下降要尽快就医。',
            '2 周龄起可咨询兽医开始首次体内驱虫，选幼猫可用规格，之后按兽医计划进行。',
            '6–8 周龄接种第一针核心疫苗（猫三联，预防猫瘟、猫鼻支、猫杯状）。',
            '拒奶、腹泻、呕吐、体温偏低、精神沉郁：幼猫脱水极快，当天就要就医，不要拖到第二天。'
          ]
        },
        {
          icon: 'paw',
          title: '行为与环境',
          items: [
            '准备一个安静、避光的纸箱或产窝，放在远离风口和嘈杂的地方。',
            '3 周龄后可以短时间、温柔地抚摸和托抱，让小猫逐渐习惯人的气味和触碰。',
            '不要让它接触未免疫的大猫或外面的动物；入户的鞋底也可能带病毒，猫瘟病毒在环境中能存活很久。'
          ]
        }
      ],
      checklist: [
        { id: 'nb-1', text: '备好保温设施（加热垫 + 毛巾）与幼猫羊奶粉、奶瓶' },
        { id: 'nb-2', text: '0–2 周约每 2 小时喂奶（含夜间），3 周后每 3–4 小时，喂完刺激排便' },
        { id: 'nb-3', text: '每天固定时间称重并记录' },
        { id: 'nb-4', text: '2 周龄进行首次体内驱虫' },
        { id: 'nb-5', text: '6–8 周龄接种第一针猫三联' },
        { id: 'nb-6', text: '4 周龄起引入离乳食物，6–7 周逐步完成断奶，学会用猫砂盆' }
      ]
    },
    {
      id: 'immune',
      name: '免疫期',
      en: 'Vaccination',
      range: '2–4 个月',
      min: 2,
      max: 4,
      aa: '幼猫期 Kitten',
      refs: ['r-vax-2020', 'r-life-2021', 'r-behavior-2015', 'r-wsava-nutrition'],
      tagline: '疫苗连打三针，也是社会化的黄金窗口。',
      intro:
        '这段时期的重点只有两件：把核心疫苗打齐，把该见的世界见够。2–7 周龄是社会化的黄金期，4 月龄后接受新事物的速度会明显下降。',
      sections: [
        {
          icon: 'bowl',
          title: '喂养',
          items: [
            '吃幼猫专用粮：高蛋白、高热量，每天 3–4 顿，按包装建议量喂，不用刻意限量。',
            '换粮用 7 天过渡法：新旧粮从 1:3 逐步过渡到 3:1，让肠道慢慢适应。',
            '不喂生肉、生蛋和人类饭菜；水碗每天换水，远离猫砂盆和食盆。',
            '零食从 3 月龄后再少量给，不超过每天总热量的 10%。'
          ]
        },
        {
          icon: 'medical',
          title: '医疗与疫苗',
          items: [
            '核心疫苗每 3–4 周加强一针，最后一针不早于 16 周龄；常见安排为 2、3、4 月龄各一针，具体听兽医。',
            '体内驱虫每月一次；体外驱虫按体重选幼猫规格，通常从 2 月龄起每月一次，室内猫也要做。',
            '猫白血病（FeLV）疫苗和狂犬疫苗属于非核心或法规疫苗，是否接种、何时接种，和兽医按生活方式与当地法规确认。',
            '接种后 24–48 小时可能嗜睡、食欲下降，一般会自行恢复；若出现脸部肿胀、呕吐、呼吸急促，立即回医院。'
          ]
        },
        {
          icon: 'paw',
          title: '行为与训练',
          items: [
            '猫砂盆选无盖、长度约为猫身 1.5 倍的款式，每天至少铲 1–2 次，放在安静不被打扰的位置。',
            '猫咪乱尿先排查泌尿问题和砂盆问题，不要责罚，惩罚只会让它更焦虑。',
            '用逗猫棒和玩具陪玩，别用手直接逗猫，否则会养成咬手的习惯。',
            '准备猫抓板或抓柱，放在睡醒处和沙发旁；定期剪指甲，只剪透明尖端，避开粉色血线。'
          ]
        },
        {
          icon: 'shield',
          title: '居家安全',
          items: [
            '封好窗和阳台：用金刚网纱窗或限位器，别依赖普通纱窗，猫能从看起来很窄的缝隙钻出去。',
            '收好线绳、发圈、塑料袋、小玩具和药品；百合、绿萝、万年青等常见植物对猫有毒，移出活动区。',
            '3 月龄后开始爬高：检查书架和柜子是否稳固，热水壶、电线和插座做好防护。',
            '不要把猫独自留在车里或阳台，高处坠落和应激中暑都很常见。'
          ]
        }
      ],
      checklist: [
        { id: 'imm-1', text: '按 3–4 周间隔完成三针猫三联（最后一针 ≥16 周龄）' },
        { id: 'imm-2', text: '每月体内外驱虫，记录体重' },
        { id: 'imm-3', text: '完成猫砂盆训练，每天至少铲一次' },
        { id: 'imm-4', text: '封窗、收线、排查有毒植物' },
        { id: 'imm-5', text: '每天 2–3 次陪玩，每次 10 分钟以上' },
        { id: 'imm-6', text: '和兽医确认 FeLV 与狂犬疫苗是否需要接种' }
      ]
    },
    {
      id: 'teething',
      name: '换牙期',
      en: 'Teething',
      range: '4–6 个月',
      min: 4,
      max: 6,
      aa: '幼猫期 Kitten',
      refs: ['r-life-2021', 'r-vax-2020', 'r-dental-2020', 'r-behavior-2015'],
      tagline: '乳牙换成恒牙，绝育也提上日程。',
      intro:
        '4 月龄起乳牙逐渐脱落、恒牙长出，6 月龄左右 30 颗恒牙基本出齐。牙龈红肿、爱咬东西、偶尔食欲下降属于常见现象，同时这一阶段也迎来绝育的常见窗口。',
      sections: [
        {
          icon: 'medical',
          title: '医疗与绝育',
          items: [
            '全部核心疫苗通常在 16 周龄前后完成，可和兽医讨论是否做抗体检测。',
            '绝育常见窗口是 4–6 月龄：降低母猫乳腺肿瘤、子宫蓄脓风险，减少发情嚎叫和公猫喷尿；术前禁食禁水时间严格遵医嘱。',
            '新到家或来源不明的猫，建议排查猫白血病（FeLV）和猫免疫缺陷病毒（FIV）。',
            '和兽医确认 6 月龄加强针；记录疫苗品牌与批号，方便日后查询。'
          ]
        },
        {
          icon: 'bowl',
          title: '换牙期喂养',
          items: [
            '换牙时牙龈敏感，可把干粮用温水或羊奶泡软，或拌一点湿粮，保证进食量。',
            '不要喂骨头、硬壳和太硬的咬胶，避免牙齿崩裂。',
            '每天 2–3 顿按时喂，换牙期食欲波动 1–2 天属正常，超过 24 小时不吃要就医。',
            '持续口臭、流涎、牙龈出血或单侧脸肿，需要检查口腔。'
          ]
        },
        {
          icon: 'paw',
          title: '行为',
          items: [
            '准备耐咬的猫玩具（麻绳、橡胶玩具、猫抓板），把咬东西的精力引到玩具上。',
            '开始出现磨爪、爬高、扑咬等本能行为：猫爬架和抓柱要放在显眼的位置，用正向奖励替代呵斥。',
            '5–6 月龄性成熟前后可能骑跨、嚎叫，属于激素驱动行为，绝育后多数会缓解。',
            '继续社会化：接触不同的人、外出包和航空箱，让看兽医不再是惊吓。'
          ]
        },
        {
          icon: 'shield',
          title: '安全',
          items: [
            '爱咬线：收好耳机线、充电线，必要时用理线管。',
            '注意小物件：发圈、瓶盖、针线、药片，误吞可能造成肠梗阻，需要手术。'
          ]
        }
      ],
      checklist: [
        { id: 'tth-1', text: '确认核心疫苗全部完成，记录批号' },
        { id: 'tth-2', text: '预约绝育评估（常见 5–6 月龄）' },
        { id: 'tth-3', text: '提供耐咬玩具，观察换牙情况' },
        { id: 'tth-4', text: '开始适应刷牙（猫牙刷 + 宠物牙膏）' },
        { id: 'tth-5', text: '收好线缆与小物件' }
      ]
    },
    {
      id: 'teen',
      name: '青春期',
      en: 'Adolescence',
      range: '6–12 个月',
      min: 6,
      max: 12,
      aa: '幼猫期 Kitten',
      refs: ['r-life-2021', 'r-vax-2020', 'r-behavior-2015', 'r-wsava-nutrition'],
      tagline: '体型接近成年，精力旺盛，规矩要立住。',
      intro:
        '6 月龄后猫咪体型已接近成年，但心理上仍处于青少年期：精力旺、好奇心强、爱测试边界。绝育、行为习惯和口腔护理都在这一年定型。',
      sections: [
        {
          icon: 'medical',
          title: '医疗',
          items: [
            '完成绝育手术并按医嘱护理：戴伊丽莎白圈 7–10 天，头几天减少跳高，观察伤口是否红肿渗液。',
            '6 月龄加强针和 1 岁首年加强，按兽医安排；之后低风险成猫的核心疫苗通常每 3 年补强一次。',
            '体外驱虫每月一次、体内每 3 个月一次，可在 1 岁时和兽医复盘成年的驱虫方案。',
            '换牙完成后检查一次口腔；牙结石、牙龈红肿要尽早处理。'
          ]
        },
        {
          icon: 'bowl',
          title: '喂养',
          items: [
            '6 月龄后可逐步换成青年猫或全期猫粮，每天 2–3 顿定时定量。',
            '绝育后能量需求会下降、更容易发胖，喂量需按体况评分相应下调。',
            '每周称一次体重，对照体况评分调整喂量；零食算进总热量。'
          ]
        },
        {
          icon: 'paw',
          title: '行为',
          items: [
            '凌晨跑酷：睡前 30–60 分钟认真陪玩，结束后喂一顿宵夜，模拟“捕猎—进食—理毛—睡觉”的节律。',
            '扑咬手脚、啃线是精力过剩的表现：增加互动和垂直空间（猫爬架、窗边跳台），而不是关笼子。',
            '固定作息和规则，全家一致；正向奖励有效，体罚和吼叫只会增加恐惧和攻击。',
            '收好缝衣线、耳机线、窗帘拉绳，线状异物是猫最常见的急诊手术原因之一。'
          ]
        },
        {
          icon: 'droplet',
          title: '口腔与护理',
          items: [
            '每天或至少每周 3 次刷牙：先用指套或纱布蘸牙膏适应，再换猫牙刷。',
            '人用牙膏含氟，不能给猫用；要用宠物专用酶牙膏。',
            '每周梳毛 2–3 次，换毛季每天梳；定期剪指甲。'
          ]
        }
      ],
      checklist: [
        { id: 'teen-1', text: '完成绝育并按医嘱护理伤口' },
        { id: 'teen-2', text: '1 岁首年疫苗加强' },
        { id: 'teen-3', text: '调整为成猫喂量，每周称重' },
        { id: 'teen-4', text: '建立刷牙习惯（每周 ≥3 次）' },
        { id: 'teen-5', text: '睡前陪玩 + 定时喂食，改善夜嚎' },
        { id: 'teen-6', text: '收好线状异物与窗帘绳' }
      ]
    },
    {
      id: 'adult',
      name: '青年成猫',
      en: 'Young Adult',
      range: '1–7 岁',
      min: 12,
      max: 84,
      aa: '青年成猫 Young Adult（1–6 岁）',
      refs: ['r-life-2021', 'r-wsava-nutrition', 'r-vax-2020', 'r-dental-2020', 'r-uo-2022'],
      tagline: '身体最好的几年，把体检、体重和牙齿守住。',
      intro:
        '1 岁以后进入漫长而稳定的成年期，目标不是“多做什么”，而是把几件小事变成习惯：每年体检、控制体重、坚持刷牙、保证饮水。多数健康问题都在这个阶段埋下伏笔。',
      sections: [
        {
          icon: 'medical',
          title: '年度健康管理',
          items: [
            '每年至少 1 次体检：称重、体况评分、口腔、心肺听诊、腹部触诊；5–7 岁起可加做血常规、生化与尿检。',
            '核心疫苗每 1–3 年加强（多数低风险猫为每 3 年，依疫苗类型与生活方式由兽医决定）。',
            '驱虫按风险：体外每 1–3 个月、体内每 3–6 个月；喂生肉、多猫家庭或外出的猫更频繁。',
            '发现频繁进猫砂盆、尿少、血尿、嚎叫，尤其公猫，立即就医，尿闭 24 小时内可致命。'
          ]
        },
        {
          icon: 'bowl',
          title: '饮食与饮水',
          items: [
            '选成年猫粮，定时定量；按体况评分（BCS 4–5/9）而不是包装上的“建议量”微调。',
            '猫天生饮水少：多放几个水碗、用流动饮水机、湿粮加水，都能增加饮水量。',
            '每天至少一顿湿粮（如能接受）有助补水；零食不超过每天总热量的 10%。',
            '不要长期只喂单一品种的鱼罐头，注意牛磺酸与维生素均衡。'
          ]
        },
        {
          icon: 'paw',
          title: '环境与运动',
          items: [
            '每天 2 次、每次 10–15 分钟主动陪玩；玩具轮换，保持新鲜感。',
            '提供垂直空间：猫爬架、窗边鸟瞰点、纸箱和藏身洞。',
            '砂盆数量 = 猫的数量 + 1，每猫至少 2 个，位置分散、远离食盆。'
          ]
        },
        {
          icon: 'droplet',
          title: '口腔与日常护理',
          items: [
            '每天刷牙是最有效的牙齿保健；至少每周 3 次，配合年度口腔检查。',
            '口臭、流涎、拒食、只吃软粮，可能是牙痛；牙结石严重时需要麻醉洗牙。',
            '每周称重，梳毛时顺手摸一遍身体：有无肿块、掉毛、皮肤异常。'
          ]
        }
      ],
      checklist: [
        { id: 'adult-1', text: '预约年度体检（5 岁起加做血检、尿检）' },
        { id: 'adult-2', text: '确认疫苗与驱虫的加强时间' },
        { id: 'adult-3', text: '每周称重并记录体况评分' },
        { id: 'adult-4', text: '每天刷牙或至少每周 3 次' },
        { id: 'adult-5', text: '增加饮水（多水碗 / 饮水机 / 湿粮）' },
        { id: 'adult-6', text: '每天 2 次、每次 10 分钟陪玩' }
      ]
    },
    {
      id: 'mature',
      name: '成熟期',
      en: 'Mature Adult',
      range: '7–10 岁',
      min: 84,
      max: 120,
      aa: '成熟成猫 Mature Adult（7–10 岁）',
      refs: ['r-senior-2021', 'r-ckd-2016', 'r-iris', 'r-hcm-2020', 'r-dental-2020'],
      tagline: '开始半年一检，让猫老得慢一点、舒服一点。',
      intro:
        '7 岁起，猫进入成熟期，身体修复能力下降，慢性病开始有机会冒头。这一阶段最重要的是“早发现”：很多肾病、甲亢、关节炎在明显症状出现前，都藏在体检数据里。',
      sections: [
        {
          icon: 'medical',
          title: '体检与监测',
          items: [
            '每半年一次体检，每年至少一次血常规、生化、尿检；血压测量和甲状腺 T4 按兽医建议加做。',
            '重点排查：慢性肾病、甲亢、高血压、糖尿病、牙周病、关节炎、肿瘤。',
            '在家观察：多饮多尿、体重下降（食欲正常却变瘦）、毛发粗糙、口臭、躲藏、跳高犹豫、夜间嚎叫。',
            '就诊时带上最近半年的体重记录和饮水量变化，对诊断很有帮助。'
          ]
        },
        {
          icon: 'bowl',
          title: '饮食',
          items: [
            '7 岁以上可考虑老年猫粮：低磷、优质易消化蛋白、添加 Omega-3；肾病等处方粮必须由兽医开。',
            '少食多餐，湿粮为主或加餐，保证水分；不要自行补钙或乱喂保健品。',
            '至少每两周称重；体重持续下降（如 1 个月内下降超过 5%）应尽早就诊。'
          ]
        },
        {
          icon: 'shield',
          title: '舒适环境',
          items: [
            '减少跳跃落差：猫爬架加台阶或斜坡，常跳的窗台、柜顶放宠物梯。',
            '猫砂盆换低入口、大尺寸，放在容易到达的位置；多放几个水碗和软垫。',
            '注意保暖：老猫对冷更敏感，冬天准备加厚猫窝或低温档加热垫。'
          ]
        },
        {
          icon: 'heart',
          title: '关节与肌肉',
          items: [
            '关节炎常见但猫很会隐藏：梳毛时检查四肢屈伸、跳跃高度、是否抗拒被抱。',
            '保持适度互动，用逗猫棒低强度陪玩维持肌肉量；不要因为“老了”就让它整天躺着。',
            '指甲、梳毛和口腔检查照旧；高龄猫更需要定期剪指甲，防止倒刺勾住。'
          ]
        }
      ],
      checklist: [
        { id: 'mat-1', text: '安排半年一次体检，包含血检、尿检' },
        { id: 'mat-2', text: '测量血压，必要时查甲状腺 T4' },
        { id: 'mat-3', text: '每两周称重并记录' },
        { id: 'mat-4', text: '给猫爬架和猫砂盆做适老改造' },
        { id: 'mat-5', text: '观察饮水量、排尿量和跳跃意愿' }
      ]
    },
    {
      id: 'senior',
      name: '老年期',
      en: 'Senior',
      range: '10 岁以上',
      min: 120,
      max: 9999,
      aa: '老年猫 Senior（10 岁以上）',
      refs: ['r-senior-2021', 'r-ckd-2016', 'r-iris', 'r-dental-2020', 'r-wsava-nutrition'],
      tagline: '过得舒服，比活得久更重要。',
      intro:
        '10 岁以上的猫进入老年期（AAFP 老年猫指南将 10 岁以上统一称为 senior），慢性肾病、甲亢、高血压和认知障碍更常见。照护重点从“治病”更多地转向“维持生活质量”：让吃饭、睡觉、排泄和行动都尽量轻松。',
      sections: [
        {
          icon: 'medical',
          title: '健康监测',
          items: [
            '每 3–6 个月复查一次，含血常规、生化、尿检、甲状腺 T4；心脏听诊异常时加做心超，血压定期测量。',
            '老年猫约三到四成存在不同程度的慢性肾病；早发现、早做处方粮和磷管理，能显著延长高质量生存期。',
            '记录每日食欲、饮水、尿量、排便和活动量；任何持续 2–3 天的变化都值得联系兽医。',
            '疼痛管理不要拖：关节炎、口腔疼痛会直接导致厌食和体重下降。'
          ]
        },
        {
          icon: 'bowl',
          title: '饮食',
          items: [
            '少食多餐，湿粮或流质为主；选易消化、高生物利用度的蛋白；肾病、甲亢、糖尿病饮食严格遵医嘱。',
            '食物加温到接近体温能提升食欲；进食困难可抬高食盆，或换浅口碗。',
            '每 2 周称重，体重下降要尽快排查原因（肾病、甲亢、口炎、肿瘤等）。'
          ]
        },
        {
          icon: 'paw',
          title: '行为与认知',
          items: [
            '认知障碍（猫痴呆）：夜间嚎叫、迷路、乱尿、盯着墙发呆、互动减少。规律作息、益智喂食、增加日间活动有助于延缓，可在兽医指导下尝试营养或药物干预。',
            '保持社交和愉快的互动；老猫听力视力下降，靠近时轻声说话，不要从背后突然抱起。',
            '给每个房间留夜灯和固定动线，家具尽量不挪动，减少焦虑。'
          ]
        },
        {
          icon: 'shield',
          title: '适老环境',
          items: [
            '低边大号猫砂盆、每层楼至少一个；软垫、防滑垫、宠物楼梯、加厚猫窝。',
            '水碗多放几处，远离猫砂盆；冬季保暖，夏季通风避暑。',
            '定期做“生活质量评估”：食欲、饮水、活动、社交、疼痛、卫生状态，和兽医一起复盘。'
          ]
        }
      ],
      checklist: [
        { id: 'sen-1', text: '每 3–6 个月复查血检、尿检和血压' },
        { id: 'sen-2', text: '每 2 周称重并记录' },
        { id: 'sen-3', text: '布置防滑垫、宠物楼梯和低边猫砂盆' },
        { id: 'sen-4', text: '多放水碗，湿粮加温、少食多餐' },
        { id: 'sen-5', text: '记录每日食欲、饮水、排尿和活动' },
        { id: 'sen-6', text: '评估夜间行为与认知变化' }
      ]
    }
  ],

  /* ============ 知识库分类 ============ */
  categories: [
    { id: 'digestive', name: '消化与饮食', icon: 'bowl' },
    { id: 'urinary', name: '泌尿与排泄', icon: 'droplet' },
    { id: 'respiratory', name: '呼吸与五官', icon: 'wind' },
    { id: 'skin', name: '皮肤与毛发', icon: 'sparkles' },
    { id: 'oral', name: '口腔与牙齿', icon: 'tooth' },
    { id: 'behavior', name: '行为与情绪', icon: 'paw' },
    { id: 'daily', name: '日常与照护', icon: 'home' },
    { id: 'emergency', name: '急症与外伤', icon: 'alert' }
  ],

  /* ============ 统一知识库：symptom = 状况处理，care = 养育方法 ============ */
  library: [
    /* ---------- 消化与饮食 ---------- */
    {
      id: 'vomiting',
      kind: 'symptom',
      cat: 'digestive',
      title: '猫呕吐了怎么办',
      aliases: ['猫吐', '猫吐了', '吐了', '呕吐', '吐黄水', '吐白沫', '吐粮', '吐食物', '吐毛', '呕吐怎么办'],
      tags: ['呕吐', '吐黄水', '吐白沫', '毛球', '吃太快', '换粮', '肠胃'],
      summary: '先看吐了什么、吐了几次、精神食欲如何；偶尔一次且精神好可先观察，反复呕吐或伴其他症状要就医。',
      steps: [
        '先别急着喂：成年猫可暂时停食 6–12 小时（不要超过 24 小时），期间少量多次给水；幼猫、超重猫或体弱猫不要长时间禁食。',
        '观察内容物：未消化猫粮多为吃太快或换粮；毛球呈条状；黄绿色胆汁或白沫提示胃内已空或胃肠刺激；带血、咖啡渣样要立刻就医。',
        '检查家里有没有被啃咬的线绳、玩具碎片、植物、人用药物——怀疑误吞异物或毒物时，不要自行催吐。',
        '恢复进食时先给少量易消化的湿粮或泡软粮，少食多餐；换粮按 7–10 天过渡。'
      ],
      vet: [
        '24 小时内反复呕吐（幼猫 12 小时），或呕吐持续超过 24 小时。',
        '精神沉郁、拒食、腹泻、腹痛（弓背、拒绝抱腹）、脱水（皮肤回弹慢、牙龈干）。',
        '呕吐物带血或咖啡渣样、腹部胀大、疑似误食；公猫呕吐且排尿困难。'
      ],
      prevent: [
        '少食多餐，用慢食盆缓解“狼吞虎咽后吐粮”；每天梳毛减少毛球；收好线绳和异物。'
      ],
      refs: ['r-m-vomiting', 'r-c-vomiting', 'r-m-esophagus', 'r-c-hepatic-lipidosis']
    },
    {
      id: 'diarrhea',
      kind: 'symptom',
      cat: 'digestive',
      title: '软便、拉肚子怎么办',
      aliases: ['拉稀', '拉稀了', '软便', '腹泻', '拉肚子', '便便不成形', '便血', '肠胃炎'],
      tags: ['软便', '拉稀', '腹泻', '换粮', '寄生虫', '便血', '益生菌'],
      summary: '偶尔软便但精神食欲好，可先调整饮食、补水观察；幼猫、血便或持续腹泻需尽快就医。',
      steps: [
        '看粪便形态与颜色：糊状多为消化不良或换粮；水样、黏液、带血、发黑（柏油样）意义不同，拍照记录。',
        '回想最近 48 小时：是否换粮、吃多、吃零食、偷吃、换环境、受凉、驱虫中断。',
        '少量多餐，给易消化的湿粮或泡软粮，保证饮水；可短期用宠物益生菌，但证据有限，不能替代治疗。',
        '暂停新零食和乳制品；换粮严格按 7–10 天过渡。'
      ],
      vet: [
        '幼猫、老年猫或未免疫猫腹泻；便中带血、黑便、果冻样黏液；伴呕吐、发热、不吃、精神差、脱水。',
        '腹泻超过 24–48 小时不缓解，或体重下降、反复发作；粪便中可见虫体或疑似寄生虫。'
      ],
      prevent: [
        '按时驱虫和接种疫苗；不喂生肉生水、勤洗水碗；换粮过渡；多猫家庭发现腹泻先隔离。'
      ],
      refs: ['r-c-diarrhea', 'r-m-gi-parasites', 'r-m-stomach', 'r-c-gi-parasites']
    },
    {
      id: 'constipation',
      kind: 'symptom',
      cat: 'digestive',
      title: '便秘、排不出便怎么办',
      aliases: ['便秘', '拉不出', '拉不出来', '大便干', '几天没拉', '排便困难', '拉屎'],
      tags: ['便秘', '毛球', '饮水', '猫砂', '巨结肠', '排便'],
      summary: '先确认是真便秘还是尿闭：轻度便秘可从补水与毛球管理入手，超过 2–3 天或伴呕吐要就医。',
      steps: [
        '翻开猫砂检查有没有尿团：公猫频繁蹲盆却无尿是急诊，不是便秘。',
        '增加水分：湿粮、加水、多放水碗；每天梳毛，毛球多时按说明使用化毛膏或猫草。',
        '清除如厕压力：砂盆数量够不够、是否干净、位置是否安静、有没有换砂料。',
        '不要自行使用人用开塞露、灌肠剂或矿物油灌肠——成分和剂量都不适合猫，操作不当会造成损伤。'
      ],
      vet: [
        '超过 2–3 天没有排便，或频繁进砂盆用力却无便；伴呕吐、拒食、腹胀、精神差、便中带血。',
        '反复便秘、粪便干硬如石，需排查巨结肠、脱水、关节疼痛（老年猫蹲不下去）等。'
      ],
      prevent: [
        '保证饮水与湿粮；每天梳毛；砂盆每天铲；肥胖和老年猫注意活动量与如厕便利。'
      ],
      refs: ['r-c-constipation', 'r-m-stomach', 'r-m-litter']
    },
    {
      id: 'not-eating',
      kind: 'symptom',
      cat: 'digestive',
      title: '猫不吃东西、食欲下降怎么办',
      aliases: ['不吃饭', '不吃东西', '猫不吃', '不吃', '厌食', '食欲差', '挑食', '绝食', '没胃口'],
      tags: ['不吃', '厌食', '挑食', '脂肪肝', '牙痛', '应激', '食欲'],
      summary: '先分清“挑食”还是“厌食”：前者愿意吃零食，后者连平时最爱的也拒绝，往往提示疾病。',
      steps: [
        '只在碗边挑拣、但零食照吃：更可能是挑食、食物不新鲜或环境压力；闻一下就走、舔嘴流涎、被毛变差：更像疼痛或生病。',
        '检查口腔（牙龈红肿、溃疡、牙结石）、食物是否变质、水是否新鲜、环境是否刚变化（新家具、新猫、装修）。',
        '可用温水把湿粮加热到接近体温提味；把食盆移到安静处；不要长期用猫条或零食“哄吃”。',
        '记录每天实际吃了多少、体重变化和排便排尿，就诊时给兽医看。'
      ],
      vet: [
        '成年猫连续 24 小时、幼猫 12 小时完全不进食；或食欲明显下降持续 2–3 天。',
        '伴呕吐、腹泻、精神差、躲藏、黄疸、流涎、体重下降；超重猫长时间不食易发生脂肪肝，要更早就医。'
      ],
      prevent: [
        '规律喂食、固定食盆位置；每天观察进食量，每周称重；定期口腔检查和体检。'
      ],
      refs: ['r-c-anorexia', 'r-c-hepatic-lipidosis', 'r-m-dental']
    },
    {
      id: 'hairball',
      kind: 'symptom',
      cat: 'digestive',
      title: '吐毛球、干呕怎么办',
      aliases: ['毛球', '吐毛', '吐毛球', '干呕', '吐不出来', '毛球症'],
      tags: ['毛球', '梳毛', '化毛膏', '猫草', '干呕', '换毛'],
      summary: '偶尔吐毛球（每月 1–2 次以内）常见但不算“正常”；频繁发生需要处理毛球来源并排查皮肤病或胃肠问题。',
      steps: [
        '先区分吐毛球还是咳嗽：吐毛球常伴干呕、吐出条状毛团；咳嗽是伸长脖子“咔咔”干咳，更像呼吸道问题。',
        '每天梳毛、换毛季加量；猫草或按说明使用化毛产品，但不要长期天天用。',
        '增加饮水与湿粮，促进肠道蠕动；收好线绳、塑料等异物来源。'
      ],
      vet: [
        '每月吐毛球超过 1–2 次、连续干呕、食欲下降、便秘或体重下降；呕吐物带血或持续一天以上。',
        '频繁咳嗽、干呕被误认为毛球时，需要检查呼吸道或胃肠道疾病。'
      ],
      prevent: [
        '勤梳毛、增加饮水、定期驱虫与体检；长毛猫每天梳理。'
      ],
      refs: ['r-c-hairballs', 'r-m-vomiting']
    },

    /* ---------- 泌尿与排泄 ---------- */
    {
      id: 'urinary-blockage',
      kind: 'symptom',
      cat: 'urinary',
      title: '尿闭：公猫尿不出来（急症）',
      emergency: true,
      aliases: ['尿闭', '尿不出', '尿不出来', '尿道堵塞', '尿道梗阻', '只滴尿', '尿血', '排尿困难', '蹲猫砂盆', '一直蹲猫砂盆'],
      tags: ['尿闭', '公猫', '急诊', '尿血', '排尿困难', '尿道梗阻', '膀胱'],
      summary: '公猫频繁蹲猫砂盆却尿不出、只滴尿或嚎叫，是可能在一两天内致命的急症——立刻去有急诊的宠物医院，不要在家观察。',
      steps: [
        '立刻去医院，不要等“明天再看看”：即使只过了一两小时，也应让兽医评估能否排尿并稳定电解质。',
        '识别信号：频繁进出猫砂盆、蹲很久只滴几滴、血尿、嚎叫、舔生殖器、腹痛、拒食或呕吐。',
        '途中保持安静与保暖，用航空箱；不要按压腹部，也不要尝试自己导尿或喂药。',
        '即使曾看到它排出一点尿或症状暂时缓解，也要就医——膀胱可能仍在过度膨胀，梗阻可能反复。'
      ],
      vet: [
        '任何公猫疑似尿闭都要立即急诊；超过 24–48 小时不解除可致急性肾衰、高钾血症、心律失常甚至死亡。',
        '精神沉郁、呕吐、休克、心律异常提示严重电解质紊乱，需要紧急处理。'
      ],
      prevent: [
        '湿粮为主、多放水碗或饮水机；减少应激（环境丰容、多猫资源分散）；保持猫砂盆清洁；控制体重。'
      ],
      refs: ['r-m-urinary-emerg', 'r-c-flutd', 'r-c-stones', 'r-uo-2022']
    },
    {
      id: 'flutd',
      kind: 'symptom',
      cat: 'urinary',
      title: '尿频、血尿、频繁蹲猫砂盆（能尿出）',
      aliases: ['尿频', '血尿', '膀胱炎', '自发性膀胱炎', '滴尿', '尿少', '频繁蹲猫砂盆', '尿痛', '泌尿'],
      tags: ['尿频', '血尿', '膀胱炎', 'FIC', '应激', '尿检', '下泌尿道'],
      summary: '先排除尿闭：能尿但频繁少量、血尿、排尿费力，常见于猫下泌尿道疾病（如自发性膀胱炎），需要就医确诊并减少应激。',
      steps: [
        '先判断是否为尿闭：能正常尿出尿团可暂缓；若一滴也尿不出、只滴血或嚎叫，立即急诊。',
        '记录尿团大小与数量、饮水量并拍照；观察是否频繁舔尿道口、躲藏、嚎叫。',
        '减少明显应激源：新猫、搬家、装修、猫砂盆脏；增加湿粮与饮水，多放水碗。',
        '保持砂盆数量（猫数 + 1）、尺寸与清洁；不要因为“乱尿”而责罚。'
      ],
      vet: [
        '公猫尿不出或只滴尿：急诊；血尿持续超过 1–2 天、排尿疼痛、尿频加重、伴呕吐、不吃或精神差。',
        '反复发作的下泌尿道症状需要尿检、影像学检查，必要时遵医嘱使用处方粮或药物。'
      ],
      prevent: [
        '湿粮加多饮水；环境丰容与减压（遵循五项环境需求）；保持理想体重；定期体检与尿检。'
      ],
      refs: ['r-m-cystitis', 'r-c-flutd', 'r-m-urination', 'r-env-2013']
    },
    {
      id: 'polydipsia',
      kind: 'symptom',
      cat: 'urinary',
      title: '多饮多尿、尿团突然变大',
      aliases: ['多饮多尿', '喝水多', '尿多', '尿团大', '口渴', '喝很多水', '尿很多'],
      tags: ['多饮多尿', '肾病', '糖尿病', '甲亢', '体检', '老年猫', '尿团'],
      summary: '饮水量和尿团明显增多不是“爱喝水”，可能与慢性肾病、糖尿病、甲亢或高血压有关，应尽快检查。',
      steps: [
        '记录：每天大概喝多少水（看水碗刻度或用量杯）、尿团大小与数量、食欲和体重变化。',
        '回顾是否换了高盐零食、湿粮喂量变化、天气炎热或运动量增加——这些也会增加饮水。',
        '不要限水！除非兽医明确要求，保证随时有干净饮水。'
      ],
      vet: [
        '7 岁以上或持续多饮多尿数天：做血常规、生化、尿检、甲状腺 T4 和血压；尿失禁、夜尿也要查原因。',
        '伴体重下降、食欲异常、呕吐、口臭、被毛变差、后肢无力等应尽快就诊。'
      ],
      prevent: [
        '7 岁后每年体检（老年猫每半年）；每周称重；关注饮水量与尿团的日常变化。'
      ],
      refs: ['r-c-ckd', 'r-c-diabetes', 'r-c-hyperthyroid', 'r-m-thyroid', 'r-ckd-2016', 'r-iris', 'r-m-pancreas', 'r-c-hypertension']
    },
    {
      id: 'inappropriate-urination',
      kind: 'symptom',
      cat: 'urinary',
      title: '乱尿、不在猫砂盆里尿怎么办',
      aliases: ['乱尿', '乱尿尿', '尿床', '不在猫砂盆尿', '喷尿', '标记', '随便尿', '沙发上尿'],
      tags: ['乱尿', '猫砂盆', '应激', '多猫', '尿路感染', '绝育', '喷尿'],
      summary: '乱尿不是“报复”：先排查泌尿疾病，再看猫砂盆、环境与情绪；公猫喷尿常与激素和领地压力有关。',
      steps: [
        '第一步排除疾病：尿频、血尿、嚎叫、舔尿道口→先就医；未绝育公猫喷尿可考虑绝育评估。',
        '检查砂盆：数量 = 猫数 + 1、长度 ≥ 猫身 1.5 倍、无盖、每天铲 1–2 次、砂料稳定、位置安静。',
        '排查变化：搬家、新成员、新猫、窗外流浪猫、家具挪动、清洁剂气味；多猫家庭增加分散资源。',
        '用生物酶清洁剂彻底去味（普通清洁剂去不掉尿酸味），不要把猫按在尿渍处说教或责罚。'
      ],
      vet: [
        '伴尿频、血尿、排尿困难、嚎叫、不吃；或行为干预 2–4 周无效，需进一步检查（尿检、影像、疼痛评估）与行为学指导。'
      ],
      prevent: [
        '环境丰容与稳定作息；适龄绝育；提供足够砂盆和抓板；多猫家庭注意资源分散。'
      ],
      refs: ['r-c-house-soiling', 'r-m-litter', 'r-m-urination', 'r-intercat-2024']
    },

    /* ---------- 呼吸与五官 ---------- */
    {
      id: 'sneezing',
      kind: 'symptom',
      cat: 'respiratory',
      title: '打喷嚏、流鼻涕、鼻塞',
      aliases: ['打喷嚏', '猫打喷嚏', '流鼻涕', '猫鼻支', '鼻塞', '感冒', '上呼吸道感染', '猫感冒'],
      tags: ['打喷嚏', '流鼻涕', '猫鼻支', '鼻塞', '疱疹病毒', '杯状病毒', '上呼吸道'],
      summary: '多数是病毒性上呼吸道感染（猫鼻支、杯状病毒等），像“猫感冒”。保暖、保证进食，出现脓涕或张口呼吸要就医。',
      steps: [
        '观察精神食欲与鼻涕：清亮水样涕、偶尔打喷嚏、精神好可先加强护理；黄绿色脓涕或眼屎增多提示继发感染。',
        '保暖、避开冷风；在充满蒸汽的浴室里待 10 分钟左右（有人看护、避免烫伤）或使用加湿器缓解鼻塞。',
        '用温热湿棉片擦鼻眼；鼻塞闻不到食物味时，把湿粮加热到接近体温，放在它常待的地方。',
        '多猫家庭隔离病猫，分开食盆水碗和毛巾；人接触后洗手。不要喂人用感冒药，很多成分对猫有毒。'
      ],
      vet: [
        '幼猫、老年猫或免疫差；脓性眼鼻分泌物、眼睑肿胀睁不开、张口呼吸、明显精神差或超过 24 小时不吃；伴口腔溃疡、流涎，或持续打喷嚏超过 1 周。'
      ],
      prevent: [
        '核心疫苗（猫三联）按程序接种，能减轻症状；减少应激与拥挤；新猫入家先隔离观察；勤洗水碗、保持通风。'
      ],
      refs: ['r-m-resp-complex', 'r-c-respiratory', 'r-m-rhinitis', 'r-vax-2020']
    },
    {
      id: 'eye-discharge',
      kind: 'symptom',
      cat: 'respiratory',
      title: '眼屎多、眼睛红肿流泪',
      aliases: ['眼屎', '眼屎多', '流泪', '眼睛红', '结膜炎', '睁不开眼', '眼肿', '眯眼', '猫眼'],
      tags: ['眼屎', '流泪', '结膜炎', '角膜', '疱疹病毒', '眼睛'],
      summary: '少量干眼屎常见；突然流泪、红肿、眯眼、黄绿脓性分泌物或只有一只眼难受，可能与感染、疱疹病毒、异物或外伤有关。',
      steps: [
        '用生理盐水浸湿棉片，由内向外轻轻擦拭眼周；不要用纸巾干擦，也不要直接对眼球滴药。',
        '戴上伊丽莎白圈防止抓挠；多猫家庭隔离，毛巾、水碗分开。',
        '不要自行使用含激素或人用抗生素的眼药水，可能加重角膜溃疡或病毒感染。'
      ],
      vet: [
        '眯眼、睁不开、流泪不止、角膜发白混浊、脓性分泌物、眼睑红肿、伴打喷嚏；眼球突出、明显疼痛或外伤后立即就医。'
      ],
      prevent: [
        '减少粉尘与烟雾刺激；定期接种核心疫苗；新猫隔离；剪短指甲减少抓伤。'
      ],
      refs: ['r-m-conjunctiva', 'r-c-conjunctivitis', 'r-m-chlamydia']
    },

    /* ---------- 皮肤与毛发 ---------- */
    {
      id: 'ringworm',
      kind: 'symptom',
      cat: 'skin',
      title: '猫癣：圆形掉毛伴皮屑',
      aliases: ['猫癣', '癣', '掉毛圆斑', '皮屑', '真菌感染', '金钱癣', '猫藓', '秃了一块'],
      tags: ['猫癣', '真菌', '掉毛', '皮屑', '人畜共患', '隔离', '犬小孢子菌'],
      summary: '猫癣是皮肤真菌感染（常见为犬小孢子菌），典型为圆形脱毛伴皮屑，可传染其他动物和人。需兽医确诊后规范用药并清洁环境。',
      steps: [
        '疑似先隔离：单独房间、专用梳子和毛巾；接触后洗手；不要与儿童、老人或免疫低下者密切接触。',
        '戴伊丽莎白圈防舔；剪短病灶周围毛发，清理掉落的毛和皮屑，卧具与织物高温清洗。',
        '确诊靠兽医：伍德灯只是筛查（只有部分菌株发光），真菌培养或 PCR 才可靠；不要自行涂人用脚气药膏或口服抗真菌药。',
        '治疗通常是“口服药 + 外用洗剂/喷剂 + 环境清洁”联合，疗程常需 6–10 周并复查，不要见好就停药。'
      ],
      vet: [
        '病灶扩散、多发、反复；多猫家庭或猫皮肤破损；免疫低下猫。口服抗真菌药期间需要兽医监测肝功能。'
      ],
      prevent: [
        '新猫入家先隔离体检；保持环境干燥、定期吸尘和清洗卧具；营养均衡、减少应激以维持免疫力。'
      ],
      refs: ['r-m-ringworm', 'r-c-ringworm', 'r-c-skin']
    },
    {
      id: 'black-chin',
      kind: 'symptom',
      cat: 'skin',
      title: '黑下巴（猫痤疮）',
      aliases: ['黑下巴', '猫痤疮', '下巴黑', '毛囊炎', '下巴黑点', '黑头'],
      tags: ['黑下巴', '痤疮', '食盆', '陶瓷碗', '毛囊', '下巴'],
      summary: '下巴出现黑色小颗粒（像“黑头”），多数是轻度猫痤疮，与食盆清洁、皮脂分泌和压力有关；明显红肿脓包需就医。',
      steps: [
        '换用陶瓷、不锈钢或玻璃食盆水碗，每天清洗；塑料碗容易藏油污和细菌。',
        '用温热湿棉片或宠物专用清洁湿巾轻敷后擦净，不要用力挤“黑头”，也不要用手抠。',
        '吃完湿粮及时擦嘴；减少油腻零食。'
      ],
      vet: [
        '下巴红肿、脓包、破溃、明显疼痛、下颌肿胀或不吃东西；扩散到嘴唇、四肢或久治不愈，需要兽医用药。'
      ],
      prevent: [
        '每日洗碗、保持食盆清洁；选择浅口宽碗减少下巴摩擦；维持健康体重与低压力环境。'
      ],
      refs: ['r-m-pyoderma', 'r-c-skin']
    },
    {
      id: 'ear-mites',
      kind: 'symptom',
      cat: 'skin',
      title: '耳螨：频繁甩头、挠耳朵',
      aliases: ['耳螨', '甩头', '挠耳朵', '耳朵黑', '耳垢', '耳痒', '耳炎', '耳朵痒'],
      tags: ['耳螨', '甩头', '挠耳', '耳垢', '耳镜', '驱虫', '耳道'],
      summary: '耳朵里像咖啡渣样的黑褐色分泌物、频繁甩头挠耳，常见于耳螨，但也可能是细菌或酵母菌性耳炎——用药前先确诊。',
      steps: [
        '不要用棉签深掏耳道，也不要用酒精、双氧水等刺激液体冲洗；外耳可见的污垢可用宠物洗耳液或湿棉片轻擦。',
        '多猫、多宠家庭同时检查与治疗；清洗卧具、吸尘，按兽医建议同时做体外驱虫。',
        '耳螨治疗需按疗程复查（不同药物疗程不同），症状消失不代表虫体清除。'
      ],
      vet: [
        '耳道红肿、异味、流脓、歪头、疼痛抗拒触碰、听力下降或平衡异常；只挠一只耳且有肿块或异物；幼猫、老年猫或糖尿病猫。'
      ],
      prevent: [
        '按程序做体外驱虫；保持耳朵干燥（洗澡后擦干耳周）；新猫入家检查耳道。'
      ],
      refs: ['r-m-mites', 'r-m-otitis', 'r-c-ear-mites', 'r-c-ear-disorders', 'r-m-outer-ear']
    },
    {
      id: 'over-grooming',
      kind: 'symptom',
      cat: 'skin',
      title: '过度舔毛、局部掉毛',
      aliases: ['舔毛', '过度舔毛', '秃了一块', '掉毛', '斑秃', '舔秃', '精神性脱毛', '掉毛多'],
      tags: ['掉毛', '过度舔毛', '应激', '跳蚤', '过敏', '疼痛', '秃斑'],
      summary: '猫每天理毛正常，但出现秃斑、皮肤破损或只舔某一处，可能是瘙痒（跳蚤、过敏、真菌）、疼痛或应激焦虑。',
      steps: [
        '检查皮毛：是否有跳蚤或跳蚤粪便（湿纸巾擦后变红）、皮屑、红疹、结痂或断毛。',
        '回想变化：搬家、新成员、作息改变、猫砂或食物更换、新家具或噪声；多猫冲突也会诱发应激性舔毛。',
        '增加环境丰容与陪玩，提供可躲藏处；可使用猫用信息素辅助；不要责罚。',
        '先做体外驱虫；腹部、大腿内侧对称性秃毛要排查过敏或内分泌问题。'
      ],
      vet: [
        '出现明显秃斑、皮肤破溃出血、舔到不能停、腹部大面积脱毛、伴随食欲或行为改变；应激源解除后 2–4 周无改善。'
      ],
      prevent: [
        '按时驱虫；环境稳定与丰容；多猫家庭分散资源；定期梳毛时检查皮肤。'
      ],
      refs: ['r-c-licking', 'r-m-alopecia', 'r-m-pruritus', 'r-m-allergies', 'r-m-eosinophilic']
    },
    {
      id: 'flea',
      kind: 'symptom',
      cat: 'skin',
      title: '跳蚤、跳蚤过敏',
      aliases: ['跳蚤', '跳蚤粪便', '小黑点', '痒', '挠痒', '跳蚤过敏', '身上有虫'],
      tags: ['跳蚤', '体外驱虫', '瘙痒', '小黑点', '粟粒性皮炎', '寄生虫'],
      summary: '发现跳蚤或“湿纸巾变红”的黑点，要给所有猫狗同时驱虫并处理环境；只治一只猫或只用一次药容易反复。',
      steps: [
        '自检：用湿纸巾擦拭毛发上的小黑点，变红褐色说明是跳蚤粪便（含血）。',
        '所有猫狗按体重使用猫用体外驱虫药，不要用狗药；按说明书每月或按产品周期重复，至少持续 3 个月。',
        '环境处理：吸尘地毯、沙发缝隙、床垫，高温清洗卧具；吸尘后立刻丢弃集尘袋。',
        '跳蚤过多时可用环境杀虫剂，但使用前移走猫和食盆，干透通风后再放回。'
      ],
      vet: [
        '幼猫或贫血（牙龈苍白）、反复抓挠导致皮肤破损或脱毛、跳蚤唾液过敏（背部粟粒样小疙瘩）；持续瘙痒需排查食物或环境过敏。'
      ],
      prevent: [
        '全年按月体外驱虫，室内猫也要；新猫入家先检查；减少接触流浪动物。'
      ],
      refs: ['r-m-fleas', 'r-c-fleas', 'r-c-flea-allergy', 'r-m-allergies']
    },

    /* ---------- 口腔与牙齿 ---------- */
    {
      id: 'bad-breath',
      kind: 'symptom',
      cat: 'oral',
      title: '口臭、牙结石、牙龈红肿',
      aliases: ['口臭', '嘴臭', '牙结石', '牙周病', '牙龈红肿', '牙黄', '刷牙', '牙垢'],
      tags: ['口臭', '牙结石', '牙周病', '刷牙', '洗牙', '牙龈炎'],
      summary: '口臭通常不是“上火”，而是牙周病、牙结石或口腔炎症的信号；严重牙周病还会影响心脏、肾脏等器官。',
      steps: [
        '翻开嘴唇看牙龈：正常为粉红色；红肿、边缘出血、黄褐色牙结石、牙齿松动都需要处理。',
        '开始刷牙：纱布或指套蘸宠物牙膏适应 → 猫牙刷；每天一次最理想，至少每周 3 次。人用牙膏含氟，不能用。',
        '不要用“磨牙棒、洁牙零食”替代刷牙，效果有限且热量要算进每日总量。'
      ],
      vet: [
        '口臭明显、流涎、只吃软粮或拒食、甩头、单侧脸肿、掉牙、牙龈出血；牙结石建议麻醉下检查洗牙（术前需血检）。'
      ],
      prevent: [
        '从小养成刷牙习惯；定期口腔检查；老年猫和扁脸品种更需关注。'
      ],
      refs: ['r-m-dental', 'r-c-dental', 'r-c-bad-breath', 'r-dental-2020']
    },
    {
      id: 'stomatitis',
      kind: 'symptom',
      cat: 'oral',
      title: '口炎、流口水、口腔疼痛拒食',
      aliases: ['口炎', '口腔溃疡', '流口水', '流涎', '拒食', '牙龈红', '张嘴疼', '猫口炎'],
      tags: ['口炎', '流涎', '拒食', '口腔溃疡', '杯状病毒', '牙痛'],
      summary: '流涎、口臭、拒食、牙龈大面积红肿溃疡，可能是猫口炎或杯状病毒等口腔疾病，疼痛明显，需要兽医评估。',
      steps: [
        '给软食：湿粮加水打泥或泡软粮，食物加热到接近体温；把食盆抬高方便进食。',
        '检查口腔可见牙龈红肿、溃疡、出血；戴伊丽莎白圈防止抓嘴；多猫家庭隔离（杯状病毒可传播）。',
        '不要自行喂人用止痛药、抗生素或激素，猫对许多人类药物敏感或有毒性。'
      ],
      vet: [
        '持续流涎、口臭、拒食超过 24 小时、体重下降、明显疼痛或脸部肿胀；确诊需口腔检查，可能需病因排查（病毒、肾病、免疫问题）与拔牙评估。'
      ],
      prevent: [
        '按时接种核心疫苗（杯状病毒）；尽早养成刷牙习惯；定期口腔检查。'
      ],
      refs: ['r-m-mouth', 'r-c-gingivostomatitis', 'r-vax-2020']
    },

    /* ---------- 行为与情绪 ---------- */
    {
      id: 'stress',
      kind: 'symptom',
      cat: 'behavior',
      title: '应激：躲起来、不吃、紧张',
      aliases: ['应激', '躲起来', '躲藏', '害怕', '搬家', '新猫到家', '紧张', '焦虑', '猫应激'],
      tags: ['应激', '躲藏', '搬家', '新环境', '费洛蒙', '航空箱', '情绪'],
      summary: '猫面对变化会先躲藏、少动或少吃。给它安全空间和选择权，比强行抱出来安慰更有效。',
      steps: [
        '准备一个安静小房间：纸箱或躲藏处、猫砂盆、水、熟悉的毯子；让猫自己决定出来的时机，不强行拖出。',
        '保持作息与气味稳定：旧毯子或玩具、固定喂食时间；可提前使用猫用信息素（费洛蒙）喷雾或插电扩散器。',
        '航空箱平时就放在家里当窝，方便看兽医或搬家；搬家后家具尽量先放原位，逐步探索。',
        '多猫家庭隔离新猫，逐步交换气味和隔门喂食，不要直接放在一起。'
      ],
      vet: [
        '躲藏超过 24 小时、不吃不喝超过 24 小时、连续不排尿、呕吐腹泻、呼吸急促；或出现自残性舔毛、攻击等行为且持续恶化。'
      ],
      prevent: [
        '环境稳定与可预测：安全区、多套资源、游戏狩猎、正向互动、尊重感官（五项环境需求）。'
      ],
      refs: ['r-env-2013', 'r-m-behavior', 'r-m-behavior-treat', 'r-m-home']
    },
    {
      id: 'intercat',
      kind: 'symptom',
      cat: 'behavior',
      title: '多猫冲突：打架、互哈气、躲着别的猫',
      aliases: ['打架', '多猫', '互哈', '哈气', '追打', '新猫', '不合', '多猫冲突', '躲着别的猫'],
      tags: ['多猫', '冲突', '打架', '哈气', '新猫引入', '资源', '紧张'],
      summary: '多猫家庭的紧张常被忽视：盯视、堵路、抢砂盆都是信号。关键是把水、粮、砂盆、抓板、休息点分散充足。',
      steps: [
        '资源分散：食盆、水碗、猫砂盆（总数 = 猫数 + 1）、猫抓板、猫爬架、躲藏处分散摆放；每只猫都有绕行路线。',
        '增加垂直空间与视线遮挡：猫爬架、跳台、纸箱；不要用关禁闭惩罚。',
        '新猫引入：先隔离 1–2 周，交换气味（互换毯子），隔门喂食，再短时间隔栏见面，无紧张再延长。',
        '冲突时用响声或纸板隔开而不是用手拉；给每只猫单独的正向互动时间。'
      ],
      vet: [
        '出现伤口、某只猫不敢进食或如厕、乱尿、过度舔毛、躲藏超过 24 小时或不吃；行为持续恶化请咨询兽医或行为学专家。'
      ],
      prevent: [
        '资源充足分散、规范的引入程序、环境丰容、适龄绝育；多猫家庭也要每天分别陪玩。'
      ],
      refs: ['r-intercat-2024', 'r-m-social', 'r-c-aggression', 'r-m-behavior']
    },
    {
      id: 'biting-hands',
      kind: 'symptom',
      cat: 'behavior',
      title: '猫咬人、扑咬手脚',
      aliases: ['咬人', '咬手', '扑脚', '抓人', '攻击', '咬脚踝', '猫咬'],
      tags: ['咬手', '扑咬', '玩耍性攻击', '转移玩具', '陪玩', '攻击'],
      summary: '扑咬手脚多与“把手当猎物”和精力过剩有关；用逗猫棒替代手、被咬时停止互动，比打骂更有效。',
      steps: [
        '停止用手脚逗猫；被咬时不要猛抽（更像猎物逃跑），保持不动、发出短促“嘶”声或直接离开房间，让互动立刻结束。',
        '每天 2 次、每次 10–15 分钟用逗猫棒陪玩，让它完成“追踪—扑—抓—吃零食”的狩猎序列。',
        '夜间精力旺的猫在睡前陪玩并喂食；白天放益智漏食玩具或藏食游戏。',
        '给猫可咬的替代品（耐咬玩具、麻绳）；不要体罚或弹鼻头，会增加恐惧和攻击。'
      ],
      vet: [
        '突然出现攻击、攻击强度大导致出血、只针对某位家庭成员、伴嘶吼或耳朵后压等恐惧信号，需行为学评估并排除疼痛或疾病；被人或猫咬伤出血按需就医处理伤口。'
      ],
      prevent: [
        '幼猫期不养成咬手习惯；丰富环境；多猫或多宠家庭避免让猫处于“逃跑无门”的位置。'
      ],
      refs: ['r-c-aggression', 'r-m-behavior', 'r-m-behavior-treat', 'r-env-2013']
    },
    {
      id: 'night-activity',
      kind: 'symptom',
      cat: 'behavior',
      title: '半夜嚎叫、凌晨跑酷',
      aliases: ['半夜叫', '夜嚎', '半夜嚎叫', '跑酷', '凌晨吵', '叫春', '晚上闹', '半夜吵'],
      tags: ['夜嚎', '跑酷', '陪玩', '喂食', '老年猫', '甲亢', '发情'],
      summary: '年轻猫多是晨昏作息与精力过剩，可以用“睡前陪玩 + 定时喂食”调整；老年猫突然夜间嚎叫要先排查疾病。',
      steps: [
        '睡前 30–60 分钟：高强度陪玩逗猫棒 → 给出一顿正餐或较大零食 → 猫更容易进入理毛、睡觉节律。',
        '固定喂食时间；清晨可用自动喂食器安排一小餐；卧室门可关上并忽略叫声，不要起床陪玩“奖励”它。',
        '白天增加互动和隐藏零食、益智玩具，让猫白天不那么无聊。',
        '未绝育猫的嚎叫可能是发情，绝育后可减少。'
      ],
      vet: [
        '老年猫（尤其 10 岁以上）新出现夜间嚎叫、迷路、乱尿、盯着墙发呆：排查甲亢、高血压、肾病、认知障碍、疼痛、视力听力下降。'
      ],
      prevent: [
        '规律作息与狩猎式陪玩；7 岁后定期体检；白天玩具轮换。'
      ],
      refs: ['r-c-cognitive', 'r-c-senior', 'r-c-slowing', 'r-m-behavior']
    },
    {
      id: 'pica',
      kind: 'symptom',
      cat: 'behavior',
      title: '异食：吞线、啃塑料、吃异物',
      aliases: ['吃异物', '吞线', '啃塑料', '吃头发', '吃纸巾', '啃电线', '异食癖', '乱吃东西'],
      tags: ['异食', '线状异物', '肠梗阻', '塑料', '急诊', '线绳'],
      summary: '啃线、吃塑料袋或发圈不是“调皮”，吞下后可能造成肠梗阻或“线锯伤”，是猫急诊手术的常见原因。',
      steps: [
        '立即收好：缝衣线、耳机线、充电线、窗帘绳、毛线、发圈、塑料袋、小玩具、瓶盖、干燥剂。',
        '提供替代：每天陪玩、漏食玩具、适量猫草；排查饥饿、无聊等诱因。',
        '只看到猫在啃还没吞下：轻声打断并拿替代玩具；不要拉拽嘴里或喉咙的线头。',
        '怀疑已吞线：干呕、流涎、拒食、呕吐、拉不出，立即就医；不要喂泻药或自行催吐。'
      ],
      vet: [
        '疑似吞入线状、尖锐或塑料异物，反复干呕、呕吐、拒食、腹痛或便秘：立即急诊，可能需要 X 光、超声和手术。'
      ],
      prevent: [
        '环境收纳（尤其幼猫）；单独房间收好线绳；增加丰容与陪玩；多猫家庭注意小物件。'
      ],
      refs: ['r-c-destructive', 'r-m-behavior', 'r-m-gi-obstruction', 'r-m-behavior-treat']
    },
    {
      id: 'care-scratch',
      kind: 'care',
      cat: 'behavior',
      title: '猫爱抓沙发怎么办',
      aliases: ['抓沙发', '磨爪', '抓家具', '猫抓板', '乱抓'],
      tags: ['抓挠', '猫抓板', '剪指甲', '行为', '家具'],
      summary: '抓挠是磨爪、伸展和标记领地的正常需求；提供更合适的抓板，比事后责罚有效。',
      steps: [
        '抓挠是正常行为，不是“记仇”。在猫睡醒处、沙发旁和入口放猫抓板或剑麻柱。',
        '抓板要够稳（推荐立式或斜面，长度 ≥ 猫身长）；撒一点猫薄荷或把零食藏上面引导使用。',
        '在它抓对地方时立刻奖励；抓沙发时用响声转移注意，再抱到抓板处。',
        '每 2 周剪一次前爪，减少破坏力，也保护家人不被抓伤。'
      ],
      refs: ['r-c-destructive', 'r-m-home', 'r-m-behavior-treat']
    },
    {
      id: 'care-play',
      kind: 'care',
      cat: 'behavior',
      title: '陪猫玩，也是有方法的',
      aliases: ['陪玩', '逗猫棒', '怎么陪猫玩', '玩具', '狩猎'],
      tags: ['逗猫棒', '陪玩', '狩猎', '玩具', '丰容'],
      summary: '每天 2 次、每次 10–15 分钟主动陪玩，模拟“追踪—扑—抓—吃”，比一次玩很久更有效。',
      steps: [
        '每天 2 次、每次 10–15 分钟，比一次玩 1 小时更有效。',
        '模拟狩猎顺序：追踪 → 扑 → 抓 → 吃到；用逗猫棒当“猎物”，让它成功抓到几次，最后给一口零食收尾。',
        '不要用手脚当玩具；玩完把逗猫棒收起来，保持新鲜感。',
        '玩具轮换：每周只留 3–4 个在外面，其余收起来轮换。',
        '老年猫和关节不好的猫改玩低强度地面游戏，不要强迫跳高。'
      ],
      refs: ['r-env-2013', 'r-m-behavior-treat', 'r-m-home', 'r-c-toys']
    },
    {
      id: 'care-body',
      kind: 'care',
      cat: 'behavior',
      title: '读懂猫的身体语言',
      aliases: ['肢体语言', '身体语言', '呼噜', '尾巴', '慢眨眼', '猫语', '踩奶'],
      tags: ['肢体语言', '尾巴', '呼噜', '慢眨眼', '应激', '情绪'],
      summary: '尾巴、耳朵、瞳孔和姿势都在说话；看懂这些信号，能更早发现紧张、疼痛和“请别抱我”。',
      steps: [
        '尾巴竖直、尾尖轻勾：友好打招呼；尾巴炸毛或夹紧：害怕或紧张。',
        '耳朵向后压、瞳孔放大、身体压低：紧张或恐惧，给它退路，不要强行抱。',
        '呼噜不一定代表舒服，也可能出现在疼痛或紧张时；要结合呼吸、姿势和食欲判断。',
        '慢眨眼是“信任信号”，可以回以慢眨眼；翻肚皮表示信任，但不一定邀请你摸肚子。',
        '被抱时蹬腿、尾巴乱甩、耳朵变平，是“放下我”的明确信号，尊重它。'
      ],
      refs: ['r-handling-2011', 'r-m-social', 'r-env-2013', 'r-c-aggression']
    },

    /* ---------- 日常与照护 ---------- */
    {
      id: 'care-water',
      kind: 'care',
      cat: 'daily',
      title: '让猫多喝水',
      aliases: ['喝水', '多喝水', '饮水', '不爱喝水', '补水', '水碗'],
      tags: ['饮水', '泌尿', '肾病', '湿粮', '水碗', '饮水机'],
      summary: '猫天生不爱喝水，而饮水不足与泌尿结石、慢性肾病相关；多放水碗、用流动饮水机、湿粮加水都能帮它多喝几口。',
      steps: [
        '水碗多放几处，远离猫砂盆和食盆；每天换水、每天洗碗，猫对水的味道很敏感。',
        '流动饮水机、宽口浅碗都能提高饮水量；在湿粮里加 1–2 勺温水是简单有效的办法。',
        '观察尿团大小和数量：尿团突然变大变多（多饮多尿）或变少，都要留意。'
      ],
      refs: ['r-c-hydration', 'r-merck-water', 'r-c-ckd']
    },
    {
      id: 'care-amount',
      kind: 'care',
      cat: 'daily',
      title: '每天喂多少才合适',
      aliases: ['喂多少', '喂食量', '吃多少', '热量', '体况评分', 'BCS', '零食热量'],
      tags: ['热量', '体重', '体况评分', '零食', '绝育', '喂食量'],
      summary: '按体重、体况和是否绝育来定喂量，包装上的建议量只是起点；每周称重，用体况评分微调。',
      steps: [
        '成猫按体重和体况调整；绝育后能量需求低于未绝育猫，喂量要相应下调。包装建议量只是起点，不是标准。',
        '体况评分（BCS 9 分制）：理想为 4–5 分，俯视有腰线、侧面有腹褶，肋骨轻摸能感觉到但不明显。',
        '幼猫按包装建议量喂，每天 3–4 顿；6 月龄后逐渐过渡到成猫喂量。',
        '零食不超过每日总热量的 10%，所有零食、猫条、喂药用的食物都要计入。',
        '每周固定时间称重，连续两周明显上升或下降就调整喂量。'
      ],
      refs: ['r-c-feeding', 'r-c-feeding-freq', 'r-m-nutrition', 'r-c-obesity', 'r-treats-2025', 'r-aaha-bcs']
    },
    {
      id: 'care-vaccine',
      kind: 'care',
      cat: 'daily',
      title: '猫咪疫苗时间表',
      aliases: ['疫苗', '打疫苗', '猫三联', '猫瘟', '狂犬', 'FeLV', '猫白血病疫苗', '首针'],
      tags: ['疫苗', '猫三联', '猫瘟', '狂犬', 'FeLV', '加强针'],
      summary: '核心疫苗预防猫瘟、猫鼻支和猫杯状；幼猫 6–8 周龄起首针、间隔 3–4 周直到 16 周龄以上，成猫按风险每 1–3 年加强。',
      steps: [
        '核心疫苗（猫三联）预防猫瘟（FPV）、猫鼻支（FHV-1）和猫杯状（FCV）；狂犬疫苗按当地法规接种。',
        '2020 AAHA/AAFP 指南将 1 岁以下幼猫的猫白血病（FeLV）也列为核心疫苗；1 岁以上是否接种，按外出、多猫等暴露风险由兽医评估。',
        '幼猫 6–8 周龄起首针，每 3–4 周加强一针，直到 16 周龄以上（常见为 2、3、4 月龄三针）；6 月龄或 1 岁加强，之后低风险成猫核心疫苗每 3 年补强一次，具体听兽医。',
        '接种后 24–48 小时观察：嗜睡、食欲下降常见；脸肿、呕吐、呼吸急促属于急性过敏，需立即就医。',
        '可向兽医咨询无佐剂疫苗，有助于降低注射部位肉瘤（FISS）风险。'
      ],
      refs: ['r-vax-2020', 'r-c-vaccines', 'r-m-routine']
    },
    {
      id: 'care-deworm',
      kind: 'care',
      cat: 'daily',
      title: '驱虫怎么做',
      aliases: ['驱虫', '体内驱虫', '体外驱虫', '跳蚤', '蜱虫', '虫子', '打虫'],
      tags: ['驱虫', '跳蚤', '体内', '体外', '寄生虫', '心丝虫'],
      summary: '即使不出门，虫卵也可能随鞋底、衣物带回家；幼猫按月驱，成猫按生活方式每 1–3 个月体外、每 3–6 个月体内。',
      steps: [
        '幼猫：2 周龄起可在兽医指导下首次驱虫；体内每月一次到 6 月龄。',
        '体外驱虫：2 月龄起（严格按说明书和体重）每月一次，室内猫也不要省，虫卵可随鞋底、衣物带回家。',
        '成猫：体外每 1–3 个月、体内每 3–6 个月；喂生肉、多猫或半放养的猫频率更高。',
        '猫和狗的驱虫药不能混用，部分成分对猫有毒；用药前确认体重和适用月龄。',
        '每月固定一天给药，记在日历上或待办里，避免遗忘。'
      ],
      refs: ['r-m-gi-parasites', 'r-c-gi-parasites', 'r-m-parasites', 'r-m-routine']
    },
    {
      id: 'care-neuter',
      kind: 'care',
      cat: 'daily',
      title: '绝育：时机与好处',
      aliases: ['绝育', '阉割', '去势', '结扎', '发情', '手术'],
      tags: ['绝育', '手术', '发情', '喷尿', '子宫蓄脓'],
      summary: '绝育常见窗口是 4–6 月龄；可降低母猫乳腺肿瘤、子宫蓄脓风险，减少公猫喷尿与游荡。绝育后要相应减少喂量。',
      steps: [
        '常见窗口：4–6 月龄、体重达标、完成基础免疫后；具体由兽医评估。',
        '母猫绝育可大幅降低乳腺肿瘤风险和子宫蓄脓；公猫可减少喷尿、游荡和打架行为。',
        '术前需禁食禁水（时长遵医嘱），术后戴伊丽莎白圈、减少跳高、观察伤口。',
        '绝育后代谢会下降，食量要相应减少并增加活动，否则容易发胖。'
      ],
      refs: ['r-c-spay-neuter', 'r-m-routine', 'r-life-2021']
    },
    {
      id: 'care-ckd',
      kind: 'care',
      cat: 'daily',
      title: '慢性肾病：早发现是关键',
      aliases: ['慢性肾病', '肾病', '肾衰', 'CKD', '多饮多尿', '肌酐', 'SDMA', '尿检'],
      tags: ['肾病', '老年猫', '多饮多尿', '体检', 'IRIS', '处方粮'],
      summary: '慢性肾病是老年猫最常见的慢性病之一，早期几乎没有症状；7 岁后每年查血肌酐、SDMA、尿比重与血压是关键。',
      steps: [
        '慢性肾病（CKD）是老年猫最常见的慢性病之一，早期几乎没有明显症状。',
        '7 岁后每年体检加做血肌酐、SDMA、尿比重和尿蛋白；血压也要测。',
        '居家信号：多饮多尿、体重下降、食欲下降、口臭（尿味）、毛发粗糙、呕吐。',
        '早期通过处方粮、磷控制、补水和血压管理，可以明显延长高质量生存期；不要自行喂低蛋白或保健品。'
      ],
      refs: ['r-c-ckd', 'r-m-ckd', 'r-ckd-2016', 'r-iris']
    },
    {
      id: 'care-dental',
      kind: 'care',
      cat: 'daily',
      title: '牙齿：被忽视的头号问题',
      aliases: ['牙齿', '刷牙', '牙结石', '口臭', '洗牙', '牙周病', '口腔'],
      tags: ['刷牙', '牙结石', '口臭', '洗牙', '牙周病', '口腔'],
      summary: '牙周病是猫最常见的疾病之一，多数 3 岁以上猫存在不同程度的牙龈炎或牙结石；每天刷牙是最有效的预防。',
      steps: [
        '牙周病是猫最常见的疾病之一，多数 3 岁以上猫存在不同程度的牙龈炎或牙结石。',
        '细菌入血可影响心脏、肾脏和肝脏，牙痛还会导致拒食和体重下降。',
        '每天刷牙最有效；先用纱布或指套让猫适应，再用猫牙刷和宠物酶牙膏（人用牙膏含氟，不能用）。',
        '口臭、流涎、只吃软粮、单侧脸肿要检查口腔；洗牙需要麻醉，术前要做血液检查。'
      ],
      refs: ['r-c-dental', 'r-m-dental', 'r-dental-2020']
    },
    {
      id: 'care-weight',
      kind: 'care',
      cat: 'daily',
      title: '体重与体况：每周看一眼',
      aliases: ['体重', '肥胖', '减肥', '体况评分', 'BCS', '太胖', '太瘦'],
      tags: ['体重', '肥胖', '体况评分', '减肥', '糖尿病'],
      summary: '用体况评分（BCS 1–9）而不是单看体重：理想 4–5 分，俯视有腰线、侧面有腹褶，肋骨能摸到但看不见。',
      steps: [
        '评估用体况评分（BCS 1–9）：理想 4–5 分，俯视可见腰线，侧面有腹褶，肋骨能摸到但看不见。',
        '肥胖与糖尿病、关节炎、脂肪肝和寿命缩短相关；过瘦则要排查甲亢、肾病、口腔疾病。',
        '每周固定时间称重（如周日早上），记录在手机备忘录里；短期内（如 1 个月内）体重明显下降或上升要重视。',
        '绝育后、7 岁后是两个容易发胖的节点，要主动调整喂量并增加互动。'
      ],
      refs: ['r-c-obesity', 'r-c-obese-care', 'r-wsava-bcs', 'r-aaha-bcs']
    },
    {
      id: 'care-newcat',
      kind: 'care',
      cat: 'daily',
      title: '新猫到家第一周',
      aliases: ['新猫', '接猫', '刚到家', '新猫到家', '隔离', '新猫入家'],
      tags: ['新猫', '体检', '隔离', '应激', '引入'],
      summary: '先体检排查传染病，再给一个小房间和躲藏处；家里有猫时先隔离 1–2 周，逐步交换气味和见面。',
      steps: [
        '先去医院做基础体检，排查猫瘟、猫白血病（FeLV）、猫免疫缺陷病毒（FIV）以及耳螨、跳蚤。',
        '家中若有其他猫，新猫先隔离 1–2 周，观察健康状况后再逐步见面（交换气味、隔门喂食、隔栏短时见面）。',
        '到家先给一个小房间和躲藏处，不要强行抱出来；不吃不喝超过 24 小时要联系兽医。',
        '向原主人或救助人索取疫苗和驱虫记录；不清楚就按兽医建议重新制定计划。'
      ],
      refs: ['r-c-new-cat', 'r-intercat-2024', 'r-m-routine', 'r-c-hazards', 'r-m-kitten']
    },
    {
      id: 'care-window',
      kind: 'care',
      cat: 'daily',
      title: '封窗与防坠落',
      aliases: ['封窗', '坠楼', '阳台', '纱窗', '安全', '防坠落', '高楼'],
      tags: ['封窗', '坠楼', '阳台', '安全', '金刚网'],
      summary: '高楼坠落是室内猫最常见的急诊之一；用金刚网纱窗、限位器或安全网封好窗和阳台，窗边别放可借力的家具。',
      steps: [
        '高楼坠落伤是室内猫最常见的急诊原因之一，窗外飞过的鸟就能让它冲动起跳。',
        '用金刚网纱窗或限位器限制开窗，普通软纱窗一抓就破；阳台用安全网封闭。',
        '窗边不要放猫爬架、凳子、桌子和晾衣架等可以借力的物品。',
        '不建议散养：车祸、中毒、打架和传染病风险都高，平均寿命明显更短。'
      ],
      refs: ['r-c-hazards', 'r-vnuk-2004', 'r-m-home']
    },
    {
      id: 'care-hazards',
      kind: 'care',
      cat: 'daily',
      title: '居家危险品清单',
      aliases: ['危险品', '居家安全', '线头', '塑料袋', '洗衣机', '消毒液', '安全'],
      tags: ['线状异物', '小物件', '清洁剂', '洗衣机', '安全', '家'],
      summary: '线绳、小物件、清洁剂、百合、开放式洗衣机与烘干机，是家里最常见的几类风险；逐个排查比事后补救省心。',
      steps: [
        '线状异物：缝衣线、耳机线、窗帘绳、毛线。猫舌头有倒刺，吞下去只能往喉咙里走，多半需要手术，别当玩具。',
        '小物件：发圈、塑料袋、瓶盖、药片、纽扣电池，误吞都可能肠梗阻或化学烧伤。',
        '化学物品：清洁剂、消毒液、防冻液、杀虫剂、精油和香薰，放在猫碰不到的柜子里。',
        '电器：洗衣机、烘干机启动前先检查里面有没有猫；取暖器、电热毯要防低温烫伤。',
        '厨房：灶台、热汤、油锅；开门时注意猫溜出去。'
      ],
      refs: ['r-c-hazards', 'r-c-poisons', 'r-aspca-foods', 'r-aspca-plants', 'r-aspca-oils']
    },
    {
      id: 'care-vetvisit',
      kind: 'care',
      cat: 'daily',
      title: '带猫看病：准备与减压',
      aliases: ['看兽医', '去医院', '就诊', '航空箱', '猫包', '体检准备'],
      tags: ['就诊', '航空箱', '应激', '体检', '猫友好'],
      summary: '提前预约、拍好症状视频、用航空箱并提前脱敏，能显著降低就诊应激；出发前不要解开航空箱。',
      steps: [
        '提前预约并说明症状；拍下呕吐物、粪便或行为视频，比口头描述更有用。',
        '带上疫苗本、既往病历和最近的用药；如需禁食禁水，严格遵医嘱。',
        '用航空箱，提前用布盖住一半，减少途中惊吓；车里不要打开箱子。平时把航空箱当窝放在家里，让猫熟悉。',
        '就诊时告诉医生：食欲、饮水、排尿、排便、体重变化和精神状态。',
        '回家后观察应激表现，提供安静环境和熟悉气味的物品。'
      ],
      refs: ['r-catfriendly-2022', 'r-handling-2011', 'r-m-medicine']
    },
    {
      id: 'care-alone',
      kind: 'care',
      cat: 'daily',
      title: '独自在家与出远门',
      aliases: ['独自在家', '出差', '出远门', '寄养', '自动喂食器', '摄像头', '旅游'],
      tags: ['出差', '自动喂食器', '寄养', '摄像头', '独处'],
      summary: '24 小时内可备足水粮与砂盆；1–3 天加自动喂食器、饮水机和摄像头并请人隔天查看；3 天以上请人上门或寄养。',
      steps: [
        '24 小时以内：备足水、干粮或自动喂食器、至少 2 个砂盆，关好危险房间，留摄像头更方便。',
        '1–3 天：自动喂食器 + 饮水机 + 摄像头，并请朋友隔天上门查看一次，确认水粮、砂盆和状态。',
        '3 天以上：寄养或请人上门喂养，留好兽医电话、疫苗本和用药说明，不要托付给没有养猫经验的人散养。',
        '任何时候都要保证猫在室内、门窗锁好、电源安全；回家后先观察食欲、饮水和排泄是否正常。'
      ],
      refs: ['r-c-disaster', 'r-m-home', 'r-env-2013']
    },
    {
      id: 'care-bath',
      kind: 'care',
      cat: 'daily',
      title: '猫需要洗澡吗',
      aliases: ['洗澡', '猫洗澡', '洗猫', '清洁', '香波'],
      tags: ['洗澡', '清洁', '幼猫', '香波', '吹干'],
      summary: '室内健康的短毛猫通常不需要频繁洗澡，数月一次或更久即可；疫苗未完成、刚到家、生病、术后和幼猫不建议洗澡。',
      steps: [
        '猫每天花大量时间理毛，室内健康的短毛猫通常不需要频繁洗澡，数月一次或更久即可。',
        '必须洗时：室内保暖、用宠物香波、快速洗快速干、彻底吹干（尤其腹部和腋下），避免受凉。',
        '疫苗未完成、刚到家、生病、术后、老年猫和幼猫不建议洗澡，脏了局部清洁即可。',
        '跳蚤、打翻油污、沾染排泄物等特殊情况才需要重点清洗；人用洗发水和沐浴露不适合猫。'
      ],
      refs: ['r-c-skin', 'r-c-licking', 'r-m-routine']
    },
    {
      id: 'care-nailfur',
      kind: 'care',
      cat: 'daily',
      title: '剪指甲与梳毛',
      aliases: ['剪指甲', '指甲', '梳毛', '掉毛', '毛球', '换毛', '打结'],
      tags: ['剪指甲', '梳毛', '毛球', '换毛', '掉毛'],
      summary: '每 2 周剪一次前爪、只剪透明尖端避开粉红血线；换毛季每天梳毛，能减少毛球和打结。',
      steps: [
        '每 2 周剪一次前爪，后爪可 3–4 周；只剪透明尖端，避开粉色血线；先轻捏肉垫让指甲伸出。',
        '用宠物专用指甲刀；不确定就只剪一点点，或请宠物店、兽医代劳。',
        '换毛季每天梳毛，其他季节每周 2–3 次；短毛猫用针梳或橡胶梳，长毛猫用排梳，防打结和毛球。',
        '频繁吐毛球（每月超过 1–2 次）要重视，可考虑化毛膏、猫草或毛球管理粮，并排查其他原因。',
        '每天梳毛时顺便检查皮肤、耳朵、眼睛和有无肿块。'
      ],
      refs: ['r-c-destructive', 'r-c-skin', 'r-c-hairballs']
    },
    {
      id: 'care-litter',
      kind: 'care',
      cat: 'daily',
      title: '猫砂盆清洁',
      aliases: ['猫砂盆', '铲屎', '猫砂', '砂盆', '猫厕所', '清理猫砂'],
      tags: ['猫砂盆', '铲屎', '猫砂', '清洁', '砂盆数量'],
      summary: '每天至少铲 1–2 次，每 2–4 周彻底清洗；砂盆数量 = 猫数 + 1、尺寸够大、位置安静，是减少乱尿的基础。',
      steps: [
        '每天至少铲 1–2 次，最好随铲随清；每 2–4 周倒掉旧砂、温水清洗砂盆并彻底晾干。',
        '避免用带浓烈香味或强刺激的清洁剂，残留气味会让猫拒用；用无香温和的清洁剂即可。',
        '砂深 5–8 厘米，方便掩埋；粉尘大的砂料对猫和人的呼吸道都可能造成不适。',
        '砂盆不要放在洗衣机旁、过道或紧挨食盆；突然换砂料会引发乱尿，最好新旧混合过渡。'
      ],
      refs: ['r-c-house-soiling', 'r-m-litter', 'r-intercat-2024']
    },

    /* ---------- 急症与外伤 ---------- */
    {
      id: 'poisoning',
      kind: 'symptom',
      cat: 'emergency',
      emergency: true,
      title: '误食、中毒怎么办',
      aliases: ['中毒', '误食', '吃了洋葱', '吃了巧克力', '舔了药', '喝消毒液', '吃了百合', '吃了葡萄', '吃老鼠药'],
      tags: ['中毒', '误食', '催吐', '急诊', '异物', '毒物'],
      summary: '不要自行催吐或喂“解毒偏方”——先移开毒物、记下名称和量，带上包装立刻去最近的 24 小时宠物医院。',
      steps: [
        '移开毒物和猫，检查口腔有无残留并轻轻清理（不要用手指深掏）；皮肤或毛发沾到用温水冲洗，避免让猫继续舔。',
        '记下：什么物质、多少量、什么时候、现在有什么症状；保留包装或成分表，拍下呕吐物和现场。',
        '不要自行催吐、灌牛奶、食用油或盐水，也不要喂人药；腐蚀性物质、尖锐物和挥发物催吐会造成二次伤害。',
        '联系最近的 24 小时宠物医院并立即出发；带上包装、疫苗本；路上保持安静、保暖、航空箱通风。'
      ],
      vet: [
        '任何疑似误食有毒食物（洋葱、葡萄、巧克力、木糖醇、百合、酒精）、人用药物、清洁剂、防冻液、鼠药、纽扣电池——即使暂时无症状也要就医，部分中毒有 1–3 天潜伏期。'
      ],
      prevent: [
        '食物与药品放入猫打不开的柜子；百合等有毒植物不进门；清洁剂、防冻液不放在猫能接触处；查看「急救」页的完整禁忌清单。'
      ],
      refs: ['r-m-poisoning', 'r-aspca-foods', 'r-aspca-plants', 'r-c-poisons']
    },
    {
      id: 'heatstroke',
      kind: 'symptom',
      cat: 'emergency',
      emergency: true,
      title: '中暑：张口呼吸、体温升高',
      aliases: ['中暑', '太热', '热到了', '喘', '张嘴呼吸', '体温高', '夏天'],
      tags: ['中暑', '急救', '降温', '夏天', '车内', '张口呼吸'],
      summary: '猫中暑会张口呼吸、体温升高、精神萎靡甚至倒下，是需要立即降温并送医的急症。',
      steps: [
        '立刻移到空调房或阴凉通风处，保持安静。',
        '用常温或微温水打湿毛巾擦拭身体，重点腋下、腹股沟、爪垫；用电扇辅助通风。不要用冰水或酒精擦身（易致寒战和中毒）。',
        '猫清醒时给少量常温水；失去意识时不要强行喂水。',
        '一边降温一边立即送医——表面恢复也需要检查内脏与电解质。'
      ],
      vet: [
        '所有疑似中暑：张口呼吸、喘气急促、口吐白沫、牙龈鲜红或发紫、抽搐、昏迷、体温超过 40℃。'
      ],
      prevent: [
        '绝不要把猫留在停放的车内；封闭阳台和朝南房间注意通风遮阳；夏天备足饮水与凉垫。'
      ],
      refs: ['r-c-heat', 'r-m-summer', 'r-c-hazards']
    },
    {
      id: 'fall',
      kind: 'symptom',
      cat: 'emergency',
      emergency: true,
      title: '高处坠落、摔伤',
      aliases: ['坠楼', '掉下楼', '跳窗', '摔伤', '高楼综合征', '从高处摔下', '掉下去'],
      tags: ['坠楼', '外伤', '急诊', '封窗', '内伤', '气胸'],
      summary: '高处坠落的猫可能外表能走，但常有肺部挫伤、气胸、骨折或内出血——无论看起来如何，都应尽快检查。',
      steps: [
        '轻轻把猫放进航空箱，保持安静、保暖，不要挤压或强行托抱；尽量用硬板或毛巾托住。',
        '检查有没有口鼻出血、张口呼吸、牙龈苍白、瞳孔大小不一、走路不稳或肢体变形。',
        '有出血用干净纱布轻压止血；不要喂水喂食，不要自行给止痛药。',
        '立即去有急诊的医院；告诉医生坠落高度、着地表面与时间。'
      ],
      vet: [
        '所有高处坠落（即使只是 1–2 楼或台阶）：可能存在延迟出现的气胸、内出血、膈疝或下颌骨折。'
      ],
      prevent: [
        '金刚网纱窗或限位器、阳台封闭；窗边移走猫爬架、桌椅等借力物；开窗时也保持纱窗关好。'
      ],
      refs: ['r-vnuk-2004', 'r-c-hazards', 'r-m-home']
    },
    {
      id: 'seizure',
      kind: 'symptom',
      cat: 'emergency',
      emergency: true,
      title: '抽搐、癫痫发作',
      aliases: ['抽搐', '抽筋', '癫痫', '倒地', '口吐白沫', '翻白眼', '发抖'],
      tags: ['抽搐', '癫痫', '急诊', '中毒', '低血糖', '脑'],
      summary: '抽搐时先保证安全、记录时长并录像，不要往嘴里塞东西；首次发作、持续超过 2–3 分钟或反复发作要立即就医。',
      steps: [
        '移开周围尖锐物和家具；在桌、床等高处时轻轻托到铺了垫子的地面，拉上窗帘减少刺激。',
        '不要按住身体，不要往嘴里塞勺子或手指，也不要喂水喂药；录下视频（时长和表现对诊断很重要）。',
        '发作停止后保持环境安静昏暗，陪在旁边；记录开始时间、持续时长和发作前后表现。',
        '发作期间或之后可能出现大小便失禁，属常见现象，事后清理即可。'
      ],
      vet: [
        '首次抽搐；单次超过 2–3 分钟或 24 小时内反复发作；发作后长时间意识不清、呼吸困难或受伤；幼猫或老年猫新发抽搐；疑似误食或外伤。常见原因包括癫痫、中毒、低血糖、肝病、低钙等。'
      ],
      prevent: [
        '收好毒物与人类药物；按医嘱给癫痫猫用药并复查；定期血检。'
      ],
      refs: ['r-m-neuro', 'r-m-neuro-treat', 'r-c-neuro']
    }
  ],

  /* ============ 有毒食物与危险物品 ============ */
  toxicGroups: [
    { id: 'food', name: '食物' },
    { id: 'plant', name: '植物' },
    { id: 'other', name: '药物与其他' }
  ],
  toxics: [
    { group: 'food', name: '洋葱、大葱、韭菜、大蒜（含汤汁）', level: 'high', note: '破坏红细胞，可致溶血性贫血；猫比犬更敏感，熟食汤汁和调味料里的也算。', refs: ['r-aspca-foods', 'r-c-poisons'] },
    { group: 'food', name: '巧克力、可可粉、咖啡、浓茶、能量饮料', level: 'high', note: '可可碱与咖啡因会引起心律异常、抽搐；黑巧克力毒性最高。', refs: ['r-aspca-foods', 'r-c-poisons'] },
    { group: 'food', name: '葡萄、葡萄干', level: 'high', note: '在犬可致急性肾损伤，机制可能与酒石酸有关；猫的病例资料有限，但同样建议完全避免。', refs: ['r-aspca-foods', 'r-c-poisons'] },
    { group: 'food', name: '木糖醇（无糖口香糖、糖果、部分烘焙食品）', level: 'high', note: '在犬可致明显低血糖与肝损伤；猫的敏感性资料有限，但仍应避免含木糖醇的食品。', refs: ['r-aspca-foods', 'r-c-poisons'] },
    { group: 'food', name: '酒精、含酒精饮料', level: 'high', note: '乙醇中毒导致低血糖、体温下降、中枢抑制，一滴都别给。', refs: ['r-aspca-foods'] },
    { group: 'food', name: '生面团', level: 'high', note: '在胃里发酵产气导致胃扩张，同时产生酒精。', refs: ['r-aspca-foods'] },
    { group: 'food', name: '澳洲坚果（夏威夷果）', level: 'mid', note: '主要见于犬：呕吐、虚弱、体温升高；猫的资料有限，仍应避免。', refs: ['r-aspca-foods'] },
    { group: 'food', name: '生肉、生蛋、未经巴氏消毒的奶', level: 'mid', note: '沙门氏菌、大肠杆菌风险；长期生蛋清还会导致生物素缺乏。', refs: ['r-aspca-foods'] },
    { group: 'food', name: '牛奶及含奶制品', level: 'watch', note: '多数猫乳糖不耐，易腹泻；不是中毒，但应避免。', refs: ['r-aspca-foods'] },
    { group: 'food', name: '大量动物肝脏、长期只喂金枪鱼罐头', level: 'watch', note: '维生素 A 中毒；长期单一鱼罐头可能维生素 E 缺乏。', refs: ['r-m-nutrition', 'r-c-feeding'] },
    { group: 'food', name: '人类饭菜、高盐零食', level: 'watch', note: '盐、油和调味料负担大，咸食过量会钠中毒。', refs: ['r-aspca-foods'] },
    { group: 'food', name: '狗粮', level: 'watch', note: '猫需要牛磺酸，长期吃狗粮会缺乏；狗粮的维生素 A 也可能过量。', refs: ['r-wsava-nutrition', 'r-aafco'] },
    { group: 'plant', name: '百合（所有品种，含花粉和花瓶水）', level: 'high', note: '全株剧毒，可致急性肾衰，致死剂量极低，家里不要养。', refs: ['r-aspca-plants', 'r-c-poisons'] },
    { group: 'plant', name: '杜鹃花、夹竹桃、水仙、郁金香', level: 'high', note: '含强心苷或石蒜碱等，可引起心律失常、呕吐、腹泻。', refs: ['r-aspca-plants', 'r-c-poisons'] },
    { group: 'plant', name: '绿萝、万年青、龟背竹、滴水观音', level: 'mid', note: '草酸钙针晶刺激口腔，导致口腔灼痛、流涎、吞咽困难。', refs: ['r-aspca-plants', 'r-c-poisons'] },
    { group: 'plant', name: '常春藤、芦荟、发财树', level: 'mid', note: '误食可致呕吐、腹泻等胃肠不适。', refs: ['r-aspca-plants', 'r-c-poisons'] },
    { group: 'other', name: '人用药物（对乙酰氨基酚、布洛芬、阿司匹林、感冒药）', level: 'high', note: '对乙酰氨基酚极小剂量即可致猫急性肝损伤和溶血，任何人类药物都不要自行喂。', refs: ['r-m-poisoning', 'r-c-poisons'] },
    { group: 'other', name: '防冻液（乙二醇）', level: 'high', note: '少量即可致急性肾衰；有甜味，猫可能会舔食。', refs: ['r-m-poisoning', 'r-c-poisons'] },
    { group: 'other', name: '杀虫剂、老鼠药、蟑螂药', level: 'high', note: '抗凝血类鼠药可致内出血，症状可能延迟数天；家中尽量不用。', refs: ['r-m-poisoning', 'r-c-poisons'] },
    { group: 'other', name: '精油、香薰、茶树精油', level: 'high', note: '猫肝脏代谢某些精油成分的能力有限，茶树、桉树、薄荷、柑橘类等精油及香薰应避免接触与舔食；涂了精油的手不要让它舔。', refs: ['r-aspca-oils', 'r-m-poisoning'] },
    { group: 'other', name: '尼古丁（香烟、电子烟液、烟头）', level: 'high', note: '误食可致抽搐、心律失常；烟草和烟灰都不要让猫接触。', refs: ['r-m-poisoning', 'r-c-poisons'] },
    { group: 'other', name: '纽扣电池、干电池', level: 'high', note: '腐蚀消化道，纽扣电池是急症，误吞立刻就医。', refs: ['r-m-poisoning', 'r-c-poisons'] },
    { group: 'other', name: '清洁剂、漂白水、消毒液、洗衣凝珠', level: 'mid', note: '腐蚀或刺激消化道；地面消毒后要干透、冲洗干净再让猫活动。', refs: ['r-m-poisoning', 'r-c-poisons'] }
  ],

  /* ============ 必须立刻就医的信号 ============ */
  redFlags: [
    { title: '公猫蹲猫砂盆却尿不出', desc: '频繁进出、只滴出几滴甚至血尿、嚎叫：尿闭 24 小时可致命，立刻急诊。', refs: ['r-m-urinary-emerg', 'r-uo-2022', 'r-c-flutd'] },
    { title: '误食毒物', desc: '洋葱、葡萄、巧克力、木糖醇、百合、人用药物、清洁剂等，带上包装立刻就医。', refs: ['r-aspca-foods', 'r-aspca-plants', 'r-c-poisons', 'r-m-poisoning'] },
    { title: '呼吸困难', desc: '张口呼吸、呼吸急促、牙龈发紫或发白、无法趴卧，可能是心衰、肺水肿或胸腔问题。', refs: ['r-c-hcm', 'r-hcm-2020', 'r-c-respiratory'] },
    { title: '抽搐或突然倒地', desc: '抽搐、意识丧失、步态不稳撞墙，保持安静防止摔伤，立即送医。', refs: ['r-m-neuro', 'r-c-neuro'] },
    { title: '高处坠落或外伤', desc: '从窗台、柜顶或楼上掉落，被门夹、车祸、出血，即使表面没事也要检查内伤。', refs: ['r-vnuk-2004', 'r-c-hazards', 'r-m-neuro'] },
    { title: '反复呕吐或腹泻', desc: '持续超过 24 小时（幼猫 12 小时），或呕吐物带血、呈黄绿色胆汁。', refs: ['r-c-vomiting', 'r-c-diarrhea', 'r-m-vomiting'] },
    { title: '超过 24 小时不吃不喝', desc: '幼猫 12 小时；伴随躲藏、精神沉郁，可能很快脱水，甚至引发脂肪肝。', refs: ['r-c-anorexia', 'r-c-hepatic-lipidosis'] },
    { title: '腹部急剧胀大、碰腹抗拒', desc: '可能见于胃扩张、胰腺炎、腹水，常伴干呕、休克。', refs: ['r-m-stomach', 'r-m-pancreas'] },
    { title: '误吞线绳或异物', desc: '干呕、流涎、拒食、拉不出。不要拉线头，立刻就医。', refs: ['r-m-gi-obstruction', 'r-c-destructive'] },
    { title: '急性过敏', desc: '脸肿、眼睑肿、荨麻疹、呕吐，常见于疫苗或昆虫叮咬后，立即回医院。', refs: ['r-vax-2020', 'r-c-vaccines', 'r-m-allergies'] },
    { title: '体温异常', desc: '肛温高于 40℃ 或低于 37.5℃，耳爪冰凉、发抖或张口喘气。', refs: ['r-c-heat', 'r-m-summer'] },
    { title: '幼猫眼鼻脓性分泌物', desc: '打喷嚏、眼鼻有脓性分泌物、不吃不动，警惕猫鼻支或肺炎。', refs: ['r-m-resp-complex', 'r-c-respiratory', 'r-vax-2020'] }
  ],
  emergencySteps: [
    { title: '保持冷静，先移开危险源', text: '把猫与毒物、电线、高处边缘隔开；受惊的猫可能抓咬，用毛巾包裹或直接放进航空箱。', refs: ['r-handling-2011', 'r-catfriendly-2022'] },
    { title: '不要自行催吐或解毒', text: '不要喂牛奶、食用油、盐水，也不要按网上偏方喂药；是否催吐、如何解毒必须由兽医决定，部分毒物催吐反而造成二次伤害。', refs: ['r-m-poisoning', 'r-aspca-foods', 'r-aspca-plants'] },
    { title: '记下关键信息', text: '误食物名称、数量、时间，保留包装；拍下呕吐物、排泄物或伤口照片；记下猫的体重和出现症状的时间。', refs: ['r-m-poisoning', 'r-c-poisons'] },
    { title: '立刻联系最近的 24 小时宠物医院', text: '打电话说明情况，按对方指示处理；路途中保持航空箱通风、安静、保暖。', refs: ['r-catfriendly-2022', 'r-m-poisoning'] },
    { title: '带上这些去医院', text: '疫苗本、既往病历、正在用的药物、误食物包装，以及押金或支付方式。', refs: ['r-catfriendly-2022', 'r-m-routine'] },
    { title: '误食越早处理越好', text: '很多中毒有 1–3 天潜伏期（如肾损伤、洋葱溶血），没有立即症状也要就医，不要“再观察一晚”。', refs: ['r-m-poisoning', 'r-aspca-foods', 'r-aspca-plants'] }
  ],
  emergencyNote:
    '如出现任一红旗信号，请立刻前往有急诊的宠物医院，不要等到第二天。途中保持猫安静、保温，不要自行喂药或催吐。',
  emergencyRefs: ['r-aspca-foods', 'r-aspca-plants', 'r-m-poisoning', 'r-handling-2011', 'r-c-poisons']

};
