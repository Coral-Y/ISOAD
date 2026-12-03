// Speakers data + image directory
const IMG_DIR = "images/speakers/";

const speakers = [
  {
    name: "Prof. Kunlin JIN",
    role: "Acknowledgment",
    title: "Professor, University of North Texas Health Science Center · Founding Editor-in-Chief, Aging and Disease",
    img: "kunlin-jin.png"
  },
  {
    name: "Prof. Xue BAI",
    role: "Keynote Speaker",
    title: "Associate Dean, Faculty of Health and Social Sciences · Professor, Department of Applied Social Sciences",
    img: "xue-bai.jpg"
  },
  {
    name: "Prof. Dean W. Felsher",
    role: "Keynote Speaker",
    title: "Professor of Medicine (Oncology) and of Pathology, Stanford University",
    img: "dean-felsher.png"
  },
  {
    name: "Dr. Eric CHEN",
    role: "Keynote Speaker",
    title: "Senior Application Scientist, Insilico Medicine",
    img: "eric-chen.png"
  },
  {
    name: "Dr. Christine HUANG",
    role: "Keynote Speaker",
    title: "Technology Transfer Director of Hong Kong Quantum AI Lab (HKU, InnoHK)",
    img: "christine-huang.png"
  },
  {
    name: "Prof. Zhihong JIANG",
    role: "Keynote Speaker",
    title: "Vice President, Macau University of Science and Technology · Director, State Key Laboratory for Quality Research in Chinese Medicines",
    img: "jiang-zhihong.png"
  },
  {
    name: "Prof. Yang LIU",
    role: "Keynote Speaker",
    title: "Co-Director of Research Institute of Federated Learning · Associate Professor, President Young Scholar, PolyU",
    img: "liu-yang.png"
  },
  {
    name: "Prof. Lin YANG",
    role: "Keynote Speaker",
    title: "Professor, The Hong Kong Polytechnic University",
    img: "lin-yang.png"
  },
  {
    name: "Prof. Alexey Moskalev",
    role: "Keynote Speaker",
    title: "Professor and Corresponding Member, the Russian Academy of Sciences",
    img: "alexey-moskalev.png"
  },
  {
    name: "Prof. Guoyuan YANG",
    role: "Keynote Speaker",
    title: "K. C. Wong Chair Professor, Shanghai Jiao Tong University · Founding Associate Dean, Med-X Research Institute · Director, Institute of Rehabilitation",
    img: "guoyuan-yang.png"
  },
  {
    name: "Dr. Max Unfried",
    role: "Keynote Speaker",
    title: "Research Fellow, National University of Singapore (NUS)",
    img: "max-unfried.jpg"
  },
  // {
  //   name: "Ms. Lona SHIU",
  //   role: "Keynote Speaker",
  //   title: "Head of Wellness, PURE Group",
  //   img: "lona-shiu.png"
  // },
  {
    name: "Prof. David SHUM",
    role: "Keynote Speaker",
    title: "Professor, The Hong Kong Polytechnic University",
    img: "david-shum.png"
  },
  {
    name: "Dr. Matthew NGAN",
    role: "Longevity & Lifestyle Medicine Training",
    title: "Founder and Chairman, iRad Medical Diagnostic Centre",
    img: "matthew-ngan.png"
  },
  {
    name: "Prof. Qiang YANG",
    role: "Keynote Speaker",
    title: "Director, PolyU Academy for Artificial Intelligence · Fellow of Royal Society of Canada · Fellow of Canadian Academy of Engineering",
    img: "yang-qiang.png"
  },
  {
    name: "Prof. Yongping ZHENG",
    role: "Keynote Speaker",
    title: "Henry G. Leong Professor in Biomedical Engineering · Director, Research Institute for Smart Ageing · Director, Jockey Club Smart Ageing Hub",
    img: "yongping-zheng.png"
  },
  {
    name: "Prof. Jiankang ZHU",
    role: "Keynote Speaker",
    title: "President, Macau University of Science and Technology · Member, U.S. National Academy of Sciences",
    img: "zhu-jiankang.png"
  },
  {
    name: "Prof. Weimo ZHU",
    role: "Keynote Speaker",
    title: "Fellow of the National Academy of Kinesiology · Professor Emeritus, University of Illinois Urbana-Champaign",
    img: "weimo-zhu.png"
  },
  {
    name: "Prof. Evelyne Yehudit Bischof",
    role: "Longevity & Lifestyle Medicine Training",
    title: "Professor, Shanghai University of Medicine and Health Sciences, China · Visiting Professor, Tel Aviv University School of Medicine, Israel",
    img: "evelyne-bischof.png"
  },
  {
    name: "Prof. Xue FENG",
    role: "Keynote Speaker",
    title: "Executive Deputy Director, Center for Healthy Lifestyle Medicine, NCCD · Vice-Chair and Secretary-General, Expert Committee on Lifestyle Medicine, NCCD",
    img: "xue-feng.png"
  },
  {
    name: "Prof. Steve Horvath",
    role: "Longevity & Lifestyle Medicine Training",
    title: "Professor, University of California, Los Angeles (UCLA) · Principal Investigator, Altos Labs San Diego Institute of Science",
    img: "steve-horvath.png"
  },
  {
    name: "Dr. Edwin Lau",
    role: "Longevity & Lifestyle Medicine Training",
    title: "Chief Medical Executive (Clinics), Parkway Medical Services",
    img: "edwin-lau.png"
  },
  {
    name: "Dr. Pallavi Asthana",
    role: "Keynote Speaker",
    title: "Research Assistant Professor, Prof. Wong Xavier's Lab, CMTR, HKBU",
    img: "pallavi-asthana.png"
  },
  // {
  //   name: "Mr. Barry WANG",
  //   role: "Keynote Speaker",
  //   title: "Director of Technology, Quantum Life",
  //   img: "barry-wang.png"
  // },
  {
    name: "Ms. Delia Leung",
    role: "Longevity & Lifestyle Medicine Training",
    title: "Co-founder of Mindful Movement",
    img: "delia-leung.png"
  },
  {
    name: "Prof. Yuxuan LYU",
    role: "Longevity & Lifestyle Medicine Training",
    title: "Associate Research Professor, Southern University of Science and Technology · Researcher, Faculty of Medicine, Macau University of Science and Technology",
    img: "lv-yuxuan.png"
  },
  {
    name: "Dr. Kenneth Mao",
    role: "Longevity & Lifestyle Medicine Training",
    title: "Specialist at Union Reproductive Medicine Centre · Fellow of the Royal College of Obstetricians and Gynaecologists",
    img: "kenneth-mao.png"
  },
  {
    name: "Ms. Iva Ng",
    role: "Longevity & Lifestyle Medicine Training",
    title: "Founder, ING Bespoke · VP Business Growth, APAC, Acclaro Medical",
    img: "iva-ng.jpg"
  },
  {
    name: "Dr. Wanviput Sanphasitvong",
    role: "Longevity & Lifestyle Medicine Training",
    title: "Business Development Director, Vitallife Scientific Wellness Center, Bumrungrad International Hospital · CEO, LifestyleTech Solution Co., Ltd.",
    img: "wanviput-sanphasitvong.jpg"
  },
  // {
  //   name: "Mr. Bohuai WU",
  //   role: "Longevity & Lifestyle Medicine Training",
  //   title: "Product Lead, Quantum Life",
  //   img: "bohuai-wu.png"
  // },
];

// Ticket / payment data
// link: Stripe Payment Link URL (leave empty until created)
// deadline: optional ISO date-time; ticket becomes unavailable after it
// Layout: the first 2 tickets form the first row, the rest the second row
const CURRENCY = "US$";

const tickets = [
  {
    name: "Early Registration Discount",
    price: 300,
    deadline: "2026-10-31T23:59:59+08:00",
    note: "Access to both days, December 4–5 · Available until October 31, 2026",
    link: "https://buy.stripe.com/bJe7sLfv9gW76iF7nI8og05"
  },
  {
    name: "Full Conference Registration for Faculty",
    price: 600,
    note: "Access to both days, December 4–5",
    link: "https://buy.stripe.com/aFaeVdciXaxJ5eBgYi8og04"
  },
  {
    name: "Non-Presenter Registration",
    price: 250,
    note: "For family members or accompanying persons",
    link: "https://buy.stripe.com/3cIbJ13Mr0X936t23o8og00"
  },
  {
    name: "One-Day Registration",
    price: 350,
    note: "Access to one conference day",
    link: "https://buy.stripe.com/9B64gz5Uz9tF0Yl8rM8og03"
  },
  {
    name: "Student/Postdoc Registration",
    price: 300,
    note: "For full-time students and postdoctoral researchers",
    link: "https://buy.stripe.com/5kQ28r5Uz49lcH39vQ8og02"
  }
];

// Program data
// Day -> periods -> items. Item types:
//   "block":    { type, tag, title, meta, talks }
//   "break":    { type, time, title }
//   "parallel": { type, note, tracks: [{ label, title, meta, sections: [{ title, meta, talks }] }] }
// Talk: { time, title, tag, note, speaker: { name, country, bio }, isBreak }
const TBA = "Speaker and topic to be announced";

const program = [
  {
    id: "day1",
    label: "Day 1 · Fri, Dec 4",
    periods: [
      {
        name: "Morning",
        items: [
          {
            type: "block",
            talks: [
              { time: "09:00–09:10", tag: "Ceremony", title: "Opening Speech", speaker: { name: "Prof. Christopher Chao", bio: "Senior Vice President, PolyU" } },
              { time: "09:10–09:20", tag: "Ceremony", title: "Welcome Address", speaker: { name: "Prof. Qiang YANG", bio: "Honorary Chair, Conference Committee" } },
              { time: "09:20–09:30", tag: "Ceremony", title: "Group Photo", speaker: { name: "Distinguished Guests & Keynote Speakers" } },
              { time: "09:30–09:35", tag: "Ceremony", title: "Welcome Address", speaker: { name: "Prof. Kunlin JIN", bio: "Founder & CEO, ISOAD" } },
              { time: "09:35–09:40", tag: "Ceremony", title: "Welcome Address", speaker: { name: "Dr. Christine HUANG", bio: "Co-Chair, Conference Committee" } },
              { time: "09:40–09:45", tag: "Ceremony", title: "Welcome Address", speaker: { name: "Prof. Yang LIU", bio: "Co-Chair, Conference Committee" } },
              { time: "09:45–10:15", title: "☕ Morning Break", speaker: { name: "All Participants" }, isBreak: true }
            ]
          },
          {
            type: "parallel",
            note: "Sessions run concurrently across the two venues.",
            tracks: [
              {
                label: "Keynote Speech Venue",
                title: "Chiang Chen Studio Theatre",
                meta: "10:15–11:45",
                sections: [
                  {
                    talks: [
                      { time: "10:15–10:45", title: "Reversing Cancer, Unlocking Longevity through AI Multiomics", speaker: { name: "Prof. Dean W. Felsher", bio: "Stanford University" } },
                      { time: "10:45–11:15", title: "Healthy Longevity Medicine: A View from Russia", speaker: { name: "Prof. Alexey Moskalev", bio: "Russian Academy of Sciences" } },
                      { time: "11:15–11:45", title: "tRNA Epitranscriptional Modifications in Disease Diagnosis and Treatment", speaker: { name: "Prof. Zhihong JIANG", bio: "Macau University of Science and Technology" } }
                    ]
                  }
                ]
              },
              {
                label: "Training & Presentation Venue",
                title: "Lecture Room (GH201)",
                meta: "10:15–12:30",
                sections: [
                  {
                    talks: [
                      { time: "10:15–11:00", title: "Healthspan Medicine in Clinical Practice and Education", speaker: { name: "Prof. Evelyne Yehudit Bischof", bio: "Healthy Longevity Medicine Society" } },
                      { time: "11:00–11:15", title: "Epigenetic clocks: recent progress and their use as endpoints in clinical trials", speaker: { name: "Prof. Steve Horvath (Online)", bio: "UCLA" } },
                      { time: "11:30–12:00", title: "What Is the Difference Among Biomarkers of Aging?", speaker: { name: "Dr. Edwin Lau", bio: "Gleneagles Hospital Hong Kong" } },
                      { time: "12:00–12:30", title: "Reproductive Health and Longevity", speaker: { name: "Dr. Kenneth Mao", bio: "Union Reproductive Medicine Centre" } }
                    ]
                  }
                ]
              }
            ]
          },
          { type: "break", time: "12:30–14:00", title: "🍽 Lunch Break" }
        ]
      },
      {
        name: "Afternoon",
        items: [
          {
            type: "parallel",
            note: "Sessions run concurrently across the two venues.",
            tracks: [
              {
                label: "Keynote Speech Venue",
                title: "AI in Lifestyle",
                meta: "14:00–18:10 · Chairs: Prof. Xue FENG & Prof. David SHUM · Chiang Chen Studio Theatre",
                sections: [
                  {
                    talks: [
                      { time: "14:00–15:00", title: "Beyond Lifespan: Physical Activity, Fitness and Healthy Ageing in the AI Era", speaker: { name: "Prof. Weimo ZHU", bio: "University of Illinois Urbana-Champaign" } },
                      { time: "15:05–15:35", title: "Lifestyle Medicine: Redrawing the Boundaries of Medicine for the Future", speaker: { name: "Prof. Xue FENG", bio: "National Center for Cardiovascular Diseases (NCCD)" } },
                      { time: "15:35–15:55", title: "☕ Afternoon Break", speaker: { name: "All Participants" }, isBreak: true },
                      { time: "15:55–16:25", title: "Keynote Speech 7", speaker: { name: "Prof. Jiankang ZHU", bio: "Macau University of Science and Technology" } },
                      { time: "16:30–17:00", title: "Federated Learning and Large Language Models", speaker: { name: "Prof. Qiang YANG", bio: "PolyU Academy for Artificial Intelligence" } },
                      { time: "17:00–17:20", title: "Advancing Healthy and Active Ageing: From Longitudinal Evidence to Innovative, Policy-Shaping Interventions.", speaker: { name: "Prof. Xue BAI", bio: "Faculty of Health and Social Sciences, PolyU" } },
                      { time: "17:20–17:40", title: "Development of an AI Agent for Diabetes Self-Management in Primary Health Care", speaker: { name: "Prof. Lin YANG", bio: "The Hong Kong Polytechnic University" } },
                      { time: "17:45–18:05", title: "Smart*HAPPI Ageing: Healthy, Active, Positive, Prepared and Independent", speaker: { name: "Prof. Yongping ZHENG", bio: "The Hong Kong Polytechnic University" } },
                      { time: "18:05–18:10", tag: "Closing", title: "Closing Remarks", speaker: { name: "Prof. David SHUM", bio: "The Hong Kong Polytechnic University" } }
                    ]
                  }
                ]
              },
              {
                label: "Training & Presentation Venue",
                title: "Lecture Room (GH201)",
                meta: "14:00–17:05",
                sections: [
                  {
                    talks: [
                      { time: "14:00–14:30", title: "Drug Repurposing, Nutrition, and Scientific Progress", speaker: { name: "Prof. Yuxuan LYU", bio: "Southern University of Science and Technology" } },
                      { time: "14:30–15:00", title: "MRI Applications in Health Screening", speaker: { name: "Dr. Matthew NGAN", bio: "iRad Medical Diagnostic Centre" } },
                      { time: "15:00–15:30", title: "Longevity Medicine in Practice", speaker: { name: "Dr. Wanviput Sanphasitvong", bio: "Vitallife, Bumrungrad International Hospital" } },
                      { time: "15:30–15:50", title: "☕ Afternoon Break", speaker: { name: "All Participants" }, isBreak: true },
                      { time: "15:50–16:20", title: "From Multi-Omics Reports to Clinical Decisions: Grounded AI in Longevity Medicine", speaker: { name: "Mr. Bohuai WU", bio: "Quantum Life" } },
                      { time: "16:20–17:05", title: "What Is Longevity Coaching and Communication?", speaker: { name: "Ms. Iva Ng", bio: "Asia Longevity Professional Association" } },
                      { time: "17:05–17:50", tag: "Panel Discussion", title: "The Future of Longevity Medicine", note: "<strong>Ms. Lona SHIU</strong> — PURE Group · <strong>Ms. Delia Leung</strong> — Mindful Movement · <strong>Dr. Edwin Lau</strong> — Gleneagles Hospital Hong Kong" }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
    ]
  },
  {
    id: "day2",
    label: "Day 2 · Sat, Dec 5",
    periods: [
      {
        name: "Morning",
        items: [
          {
            type: "parallel",
            note: "Sessions run concurrently across the two venues.",
            tracks: [
              {
                label: "Keynote Speech Venue",
                title: "Chiang Chen Studio Theatre",
                meta: "09:00–11:50",
                sections: [
                  {
                    talks: [
                      { time: "09:00–09:30", title: "Keynote Speech 1", speaker: { name: "Prof. Guoyuan YANG", bio: "Shanghai Jiao Tong University" } },
                      { time: "09:30–10:00", title: "Decoding Ageing: Connecting Proteolysis, the Gut Microbiota and Brain–Body Health", speaker: { name: "Dr. Pallavi Asthana", bio: "CMTR, HKBU" } },
                      { time: "10:00–10:30", title: "Keynote Speech 3", speaker: { name: "Dr. Christine HUANG", bio: "Hong Kong Quantum AI Lab (HKU, InnoHK)" } },
                      { time: "10:30–10:50", title: "☕ Morning Break", speaker: { name: "All Participants" }, isBreak: true },
                      { time: "10:50–11:20", title: "Frontier AI for Drug Discovery And Longevity", speaker: { name: "Dr. Eric CHEN", bio: "Insilico Medicine" } },
                      { time: "11:20–11:50", title: "Lipids in Aging and Disease: From Biomarkers to Drug Targets to Extend Maximum Lifespan", speaker: { name: "Dr. Max Unfried", bio: "National University of Singapore" } }
                    ]
                  }
                ]
              },
              {
                label: "Training & Presentation Venue",
                title: "Oral Presentation",
                meta: "09:00–11:20 · Lecture Room (GH201)",
                sections: [
                  {
                    talks: [
                      { time: "09:00–09:20", title: "Sex Matters: Revisiting the Obesity Paradox in Cognitive Impairment in Rural China", speaker: { name: "Junjie HAO", bio: "Zhengzhou University College of Public Health" } },
                      { time: "09:20–09:40", title: "Imaging-Based Phenotyping and Lifestyle Factors Associated with Aging and Mortality in Fatty Liver Disease", speaker: { name: "Yanqiu HUANG", bio: "The First Affiliated Hospital of Nanjing Medical University" } },
                      { time: "09:40–10:00", title: "MRI-informed subtyping identifies distinct muscle-adiposity patterns and prospective clinical risks in probable sarcopenia", speaker: { name: "Baitao LIU", bio: "Department of Orthopedic Surgery, Peking Union Medical College Hospital, Peking Union Medical College and Chinese Academy of Medical Sciences" } },
                      { time: "10:00–10:20", title: "☕ Morning Break", speaker: { name: "All Participants" }, isBreak: true },
                      { time: "10:20–10:40", title: "Association of Plasma Angiopoietin-like Protein 2 With Incident Disability Among Older Adults", speaker: { name: "Wenjing ZHAO", bio: "Southern University of Science and Technology" } },
                      { time: "10:40–11:00", title: "Theoretical Mechanisms and Empirical Research on Digital and Data-Driven Exercise Interventions for People with Diabetes in the Community", speaker: { name: "Jing CHUO", bio: "Taiyuan University of Technology" } },
                      { time: "11:00–11:20", title: "Tai Chi Intervention on Sleep Disorders in Older Adults with Different Metabolic Phenotypes: A Mediating Mechanism", speaker: { name: "Xiaoqin ZHAO", bio: "College of Physical Education and Health Engineering, Taiyuan University of Technology" } }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        name: "Afternoon",
        items: [
          {
            type: "parallel",
            tracks: [
              {
                label: "Keynote Speech Venue",
                title: "Chiang Chen Studio Theatre",
                meta: "14:00–17:10",
                sections: [
                  {
                    talks: [
                      { time: "14:00–14:30", title: "Keynote Speech 6", speaker: { name: "Prof. Yuxuan LYU", bio: "Southern University of Science and Technology" } },
                      { time: "14:30–15:00", title: "Keynote Speech 7", speaker: { name: "Prof. Yang LIU", bio: "The Hong Kong Polytechnic University" } },
                      { time: "15:00–15:30", title: "Predicting Biological Trajectories Across Scales", speaker: { name: "Mr. Barry WANG", bio: "Quantum Life" } },
                      { time: "15:30–15:50", title: "☕ Afternoon Break", speaker: { name: "All Participants" }, isBreak: true },
                      { time: "15:50–16:30", tag: "Panel Discussion", title: "Application of AI for Science & Health", note: "<strong>Dr. Max UNFRIED</strong> — National University of Singapore · <strong>Dr. Eric CHEN</strong> — Insilico Medicine · <strong>Prof. Yang LIU</strong> — PolyU · <strong>Mr. Barry WANG</strong> — Quantum Life" },
                      { time: "16:30–17:00", tag: "Award", title: "Best Poster Award" },
                      { time: "17:00–17:10", tag: "Closing", title: "Closing Remark" }
                    ]
                  }
                ]
              },
              {
                label: "Training & Presentation Venue",
                title: "Oral Presentation",
                meta: "14:00–15:00 · Lecture Room (GH201)",
                sections: [
                  {
                    talks: [
                      { time: "14:00–14:20", title: "The Multidimensional Genetic and Spatiocellular Architecture of Bone–Cardiovascular Aging", speaker: { name: "Yunqiao ZHOU", bio: "Dongzhimen Hospital, Beijing University of Chinese Medicine" } },
                      { time: "14:20–14:40", title: "CXCL8-associated monocytes reveal metabolic remodeling beyond physiological aging in postmenopausal osteoporosis", speaker: { name: "Xiaopei YANG", bio: "Chinese PLA General Hospital" } },
                      { time: "14:40–15:00", title: "HFD-induced lipid uptake in adipose tissue macrophages drives bone loss through histone acetylation-mediated SRGN transcription", speaker: { name: "Keyu MENG", bio: "The Hong Kong Polytechnic University" } }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];
