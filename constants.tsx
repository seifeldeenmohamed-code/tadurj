
import { Book, Level, Dhikr, Lecture, QuizQuestion } from './types';

const getEmbedUrl = (url: string) => {
  let id = '';
  const cleanUrl = url.trim();
  if (cleanUrl.includes('youtu.be/')) {
    id = cleanUrl.split('youtu.be/')[1]?.split('?')[0];
  } else if (cleanUrl.includes('watch?v=')) {
    id = cleanUrl.split('watch?v=')[1]?.split('&')[0];
  } else {
    id = cleanUrl;
  }
  return `https://www.youtube.com/embed/${id}`;
};

// Default Quiz for generic lectures
const getDefaultQuiz = (title: string): QuizQuestion[] => [
  {
    question: `ما هو الهدف الرئيسي من دراسة ${title}؟`,
    options: ["طلب العلم النافع", "التسلية", "مضيعة الوقت", "الشهرة"],
    correctIndex: 0,
    explanation: "طلب العلم الشرعي هو عبادة يتقرب بها العبد إلى الله."
  },
  {
    question: "هل يعتبر الإخلاص شرطاً في قبول العمل؟",
    options: ["نعم", "لا", "أحياناً", "لا علاقة له"],
    correctIndex: 0,
    explanation: "العمل لا يقبل إلا بالإخلاص لله والمتابعة للنبي صلى الله عليه وسلم."
  }
];

const createLectures = (bookId: string, ids: string[], bookTitle: string): Lecture[] => 
  ids.map((id, index) => ({
    id: `${bookId}-lec-${index + 1}`,
    title: `المحاضرة ${index + 1}`,
    videoUrl: getEmbedUrl(id),
    summary: `تتناول هذه المحاضرة مقدمات هامة في ${bookTitle}. ركز المحاضر على توضيح المفاهيم الأساسية وربط العلم بالعمل، مع شرح الأدلة من الكتاب والسنة. النقاط الرئيسية تشمل أهمية العلم في حياة المسلم، وكيفية تطبيق هذه الدروس في الواقع اليومي.`,
    quiz: getDefaultQuiz(`${bookTitle} - المحاضرة ${index + 1}`)
  }));

export const CURRICULUM: Book[] = [
  // --- المرحلة التمهيدية ---
  { 
    id: 'intro-1', title: 'الأصول الثلاثة', category: 'العقيدة', level: Level.Intro, 
    lectures: createLectures('intro-1', ['UzYYYHyv1XQ', 'dtQLSv2pAvA', 'O-Pe1DZ20K0', 'zTi5bqx6EBY', 'aaVVaolnKSQ', '5X8eKs2Q1PM', 'Hs3ddhsZ68k', 'VyYi5O9GFwY', 't9TQMHNDZPM', 'lhaOqoSESNE'], 'الأصول الثلاثة'),
    description: 'معرفة العبد ربه ودينه ونبيه ﷺ.' 
  },
  { 
    id: 'intro-2', title: 'أصول الإيمان', category: 'العقيدة', level: Level.Intro, 
    lectures: createLectures('intro-2', ['VR1xbVL2Pnw', 'TH_1ruHG15s', '1UFm01zaYyg', '2e9g16KOT-I', '2i370FWNVZM', '_pRxEx3NyC4', 'DeK1rOhYA54', '9BbflE2CWIQ', 'Pg509qUbfRU', 'yfLAMcpYSOc', 'CoAU8fq3vss', 'lwKWWGk98PA', 'AatBs1hu14o', '9QZx6VY70W4', 'Pxe72o53Fgg', 'FHyEdGIGWhg', 'wNy5bQ2Y26o', 'GyMAeoscjFg', 'VWBvD2trYYk', 'ZOvvg3TwZDE', '2VYM7c9oemI', 'xzCIj5Bb-eo', 'TEAeN8N0tUs', 'mjq5rtPBINM', 'xr6SJWvf2PI', 'M_Hv4ULs-fA', 'zF3AN_S6278'], 'أصول الإيمان'),
    description: 'شرح أركان الإيمان الستة.' 
  },
  { 
    id: 'intro-3', title: 'عمدة الفقه', category: 'الفقه', level: Level.Intro, 
    lectures: createLectures('intro-3', ['3bvh2q-CdGc', 'Cd92y7SabRk', '-lH3MGEEb0c', 'Tai4j1U9-A4', 'tcSjZHXKNe4', 'mjCx3t0hcrQ', 'f4rE5trfdmk', '4gdgtIqZwEU', 'VG89_4bBZRM', 'tPzZF3gBRTw', 'hTYFF9lI7bY', '7iFYw6fDzJM', 'qo4nZAWC4XU', 'LEXutMyOhOg', 'QJtrjRgXDYI', 'a0AJZ2Dar5k', 'aBLZDbv3f40', 'XtGpk-nDmis', 'J8VoZBM8R30', 'H60C_gFj-KA', 'CioQYv-nDxk', 'mgpAch9zevQ', 'xvUkQTbl5Ao', 'XZ7boZHbTzI', 'aXj3QzXlEKg', 'qx4uDvJBhYg', 'BMG_NQYetrA', 'PRkObUgCyns', 'G3slKoosMAM', 'It9rZTLxhPU'], 'عمدة الفقه'),
    description: 'مبادئ الفقه في العبادات والمعاملات.' 
  },
  { 
    id: 'intro-4', title: 'الأربعون النووية', category: 'الحديث', level: Level.Intro, 
    lectures: createLectures('intro-4', ['I4uZxRTgJIY', '9u1MNMVn25o', '4ohLB6OiOJU', '5mG4qMJqqw4', 'TWJSgk8nE_4', 'PfQPoLU_OCU', 'tqq4zMdssAw', 'IwtgNvhVF-c', 'G3roLahMctM', 'ua6SUbmBojg', '0s8v8YOSxDs', 'h7p0Y_i671Y', '79agv_qQXHk', 'WEYS9PGaed4', '53gYyv_KHwc', 'LxtD-yNTFa4'], 'الأربعون النووية'),
    description: 'جوامع كلم النبي ﷺ وقواعد الدين.' 
  },
  { 
    id: 'intro-5', title: 'أسماء الله الحسنى', category: 'التزكية', level: Level.Intro, 
    lectures: createLectures('intro-5', ['mpRmpItsdb0', '5sjL952H53E', 'K85yLj3NjMU', 'mgt_QYL8O9U', '-4Ffhz38BVs', 'Jbp057li7PA', 'lm7wm3kN1RQ', 'e1AGMM2a18k', '1NpDbSYIx1w', 'b_E1bsE3S2U', 'UIdhhiXkR7s', 'rL9HsVg3BZg', '3LJu7YptuFo', '3ktM-rt8jVM', 'X7EyDE8EWh4', 'jo1yj_dtjno', 'poNJe2qOpKU', '9mYJSkwupxs', 'V_nfg1lNd_g', 'hWmnJeZRI6o', 'R_F2OxmSrZU', 'hFDjA8m7QQw', 'Ry9fXkAUW74', 'mcwOAlPbxgk', 'rodFPc1FtgY', 'asel-9VCQBs', '-SlZozbfwbg', '7J6vf8OKpcY', 'XnmWN2Q3Q4c'], 'أسماء الله الحسنى'),
    description: 'التعرف على الله من خلال أسمائه وصفاته.' 
  },
  { 
    id: 'intro-6', title: 'حلية طالب العلم', category: 'الآداب', level: Level.Intro, 
    lectures: createLectures('intro-6', ['dUaznl5xUvc', 'LP2eHtACl-s', 'DDQhZOk72UQ', 'yp1g5lAKFDA', 'ubY5gEhWO1k', 'r1BUPaegs7A', 'FowjpVRp2ME', 'Mtbteu8fY6E', 'BxXqYWJxCmI', 'plCyVeUwRPw', 'OF433CzyCmM', 'SnAmoeu8WxA'], 'حلية طالب العلم'),
    description: 'أدب الطلب وأخلاق حامل العلم.' 
  },
  { 
    id: 'intro-7', title: 'الناجون من عصر التفاهة', category: 'الآداب', level: Level.Intro, 
    lectures: createLectures('intro-7', ['ZzFW7OE1K9Q', 'm-yv5r1wFrg', 'QPtG-6ngPAo', 'kSm5_EqTo-w', 'tB4xOZ0Ju2w', 'zHSqehHnqQM', '5pfGsoCBxlM'], 'الناجون من عصر التفاهة'),
    description: 'توجيهات فكرية وإيمانية للثبات.' 
  },
  // --- المرحلة التأهيلية ---
  { 
    id: 'qual-1', title: 'كتاب التوحيد', category: 'العقيدة', level: Level.Qualifying, 
    lectures: createLectures('qual-1', ['s9XSx5-O5GY', 'vExjAixL23E', 'L7Ls9HA0EwE', 'a5BzQd6wJ3U', 'B17REqWEDBI', 'gVeE-fZO5fA', 'QmVeAHL5Qh4', 'EN2NlR78agI', 'YufOy5Huc20', '9pgh50Ds_g0', 'iJ3JwkWDiJM', 'Ay_vazz2aV8', 'dI06f5eddvw', 'dTfMQVVKRtI', 'H-Ztfqmec40', 'wdK5S4km_io', 'QTwuQX6kkxA', 'aDlplSDlAok', 'tqTxf3uSAFU', '82ex5oD5mhs', 'UQelnNuoU4w', 'SIpNXPcfwLg', 'loPwJzy3MaY', 'GmtKybjyxQM', 'q9iCz2i-TFc', '838lbhDuZdI', '3qj1wzPOjOU', '0WgmUMD0l1s', 'tFM8wRTu084', '8BXaoE87pnM', '1It3ngAQ9a0', 'DebKwVtYXCo', 'VQa5KcB5gtQ', 's8QVeAwM3j0', 'PqnTmu36vL8', 'qLzkwM9U5dc', 'LcNEuhHsmxU', 'tGRmZ0ABcbA', 'yS7HZN8qarQ', 'Ix7FpPhzw_E', 'sAfQS2S2ENg', 'YyqV9XN1ocY', 'zigtPOkXkb0', 'TMBz-LUCOCM', 'iyekZVhThCI', 'xpsvHGQJRmc', 'C2lVcqgt7OE', 'soCgUwP0Ot4', 'NghfKZh9fQc', 'ryJ1TFKsvig', 'vNw4WRisBdU', '5QecOVCiIuY', 'VPs0GfyX3h4', 'FgqND-xouzE'], 'كتاب التوحيد'),
    description: 'تحقيق توحيد العبادة لله وحده.' 
  },
  { 
    id: 'qual-2', title: 'الفقه الميسر', category: 'الفقه', level: Level.Qualifying, 
    lectures: createLectures('qual-2', ['FdXl6jjCxP4', 'QjNxtAGUJio', 'Y1-fpaSZl54', 'DM_SWIiDD4E', 'Y_ZsDrHmves', 'lYR2bs_60pY', 'heMSVcPu9-A', 'M_4SBZodQ_o', 'dH6iAWN7xzE', 'W1VflF7YyKU', 'K4IS3T6U9sQ', 'wj8PzrDjaCQ', 'WfKibTjH0fk', 'ljj6NZA_iUw', 'njiYrAcV-90', 'FIz-3mKLAj8', 'H8mlg7wTd5Y', 'yq_6e7tjgww', '3rCqkOCSmss', 'E-edxN9jpJI', 'tOEL8jgV7q0', 'MJAz8ZEYIYM', 'W_P2WBrYoYg', '_GTZB3vFP2o', 'Si_2QZVkUPM', 'lXc64p86hgk', 'crqUshUklhI', 'ZI8Q2cxozzw', 'nJUkjE1KXi0', 'L417QIwdBDQ', 'aJNopBvAzs0', 'aXP5Jgiu6io', 'xF4HoTwVvlM', 'WbLRfmgPuUQ', 'Bp9QomOKtSk', 'mh6YqAuZp8Y', 'KxL8xpFNSRg', 'jPdcGDlkpMs', 'UuTMmAkJfDI', 'XVpZLmsJ_WE', 'NgawaKud3aU', 'yScbvZMkISM', '6PAlMj_Y86M', 'BSmaqZhAQiY', 'tRSA9Foh7F0', 'GrOSV9GBvBg', 'CmKUGg7baEI', '23e1iXLTC6Q', 'OSS9veuXxIU', 'ii1jcPkc0JU', 'BWb1xHa3Se8', 'eXK6rUKNFc4', '2fq3XyAyEeM', '0D_mwdGBYwk', 'LKgXOmanR-c', 'ImDNZubzkNM', 'qILb6B9iaBA', 'Bm5Pv2ETJg8', 'szz2RcFtUfw', 'm-NkDgEbvM4', '5reTXLq2vBc', 'WTaoZsgNqj8', 'dG6Y6T2-kYs', 'CJqfTFOd4yw', 'C0xi8-rZ6GA', '6oart4gHWBE', 'ag-LwwMV_SA', 'iSsDzSOo-_8', '6W7_DmpJvrU', 'gpDAmCkRhe4', 'ELUrTQTg69c', 'S3ob3czMgO0', 'y_sAbJdK5oc', 'Gt53m32_gH4', 'Vo6vMhKyBKg', 'dex0M5IzTN4', 'eJl2ucW-LG8'], 'الفقه الميسر'),
    description: 'الفقه في ضوء الكتاب والسنة.' 
  },
  { 
    id: 'qual-3', title: 'رياض الصالحين', category: 'الحديث', level: Level.Qualifying, 
    lectures: createLectures('qual-3', ['hGsjEiDgK5Q', 'sdItZjKJYQI', 'tVsfrix6uhk', '9cSr8INi8FI', 'q2bG7zt7i5k', 'RoNkJNDlNx0', '_afxPfPWGMw', '3ERyA4IOpz8', 'Msv8MaI0JXE', 'jmDvexb3jbg', 'o2VEkEFahCc', 'tGIiC5uuuXE', '9gjVHaF0Xo0', 'i8BfDtgDA8Y', 'Aw_2zcr-i-M', '3qXk0n5Gpq8', 'NbwvHKMhacE', '9V9NGYrr7GI', 'UAIBXHZDQHk', 'yGqHIRWFqo4', 'fo1pOsDt1Yc', 'rj6SSz1APPw', 'Al-3eM5qRRE', 'fEirDPrDkuU', 'cy2Yq_VDvFA', '3u4t-Pyls-A', 'y2LhIKAcpJo', 'krlmHedukDg', 'imJ2KCGBGAg', 'o9bNO2JQbf4', 'I-yX9pLCqtI', '6SX0Ubfn00c', 'M-InT48xA-E', 'rUe-U9X_ycU', 't3ip2EUh5PA', 'N9l_yTo0i1I', 'qylGCLCJE5A', '9mA0x5snTYo', 'pn6SaKZc76I', 'f-D9NQ797is', 'yM4eorrrGMw', 'CT-_XN5FMlo', 'J-3RmJJoKbc', 'j0UXLXNxrE8', 'Bbwb6P4CHj8', 'RWi9FkRlDyA', '2h-Vc7c21NQ', 'DHEErCfD9Fk', 'LuWJzAHkm04', 'ClQ-c2LaEgQ', 'Np1mA6sIlQk', 'MN5A5sSuPS0', 'NPPwKwC9d1U', 'tUUnyk3HidQ', 'yRgNCxsgvi4', 'tPEakbFRyGQ', 'E3IxvKkRa40', 'ItnemgpF5SQ', 'xP6jzkOXdIs', 'nA__xGbod4g'], 'رياض الصالحين'),
    description: 'تهذيب النفوس بحديث النبي ﷺ.' 
  },
  { 
    id: 'qual-4', title: 'السيرة النبوية', category: 'التزكية', level: Level.Qualifying, 
    lectures: createLectures('qual-4', ['DH0vF7DsiE8', 'Ys2W-xsyw2M', '0nCBMsZvxdw', '0ay8j32yS0U', 'KkMt_SM9gYY', 'giE6Mt-IYm4', 'HkX6Ppo9S6w', 'aFDR9wpUXXE', '9xt4XUgOzZ0', 'VN3y6HZp9Nc', '2eDmPFZbHSU', '_5VpSC-lM7g', 't0xXsBy2jaM', 'IwenOooQzEA', 'gLriOZ-UILE', '-eXPo4U4bG4', 'swLse-J5YD0', 'E5Ay-oD-h88', '4A_rvW2bU-4', 'Pgmcs5YTh4o', 'BQ8HnykBMP0', '78MJ1J5WZWw', 'bXjF-AXdjhc', 'vLoKkhc-xLM', '7cbMkMC2alA', 'YG2Z_-0724M', 'xtOBq8kI3dA', 'mrxgVkvN210', 'xHWZ6YDCxJo', 'S6bklCmgQ0M', 'aNoTrnYOyH8', 'zj7n0kg2Cg0', 'S2gVTGxUJLk', 'ChmackiZy3k', 'h4pA45MU2gU', 'nLFx5D4A6Lw', 'KB1-8r-mX34', '0z8Uq4n4vuo', 'zLBlXuxZtvo', 'oindBIOIR1w', 'h3357d3bsis', '6EzMZYpxJAs', 'uz4YPgwQZ9M', '-rZF4cI2Ob4', 'GIzC5upfxco', 'FEemgQccTJg', 'ZyXN3ql0_wo', 'fLZtbhm5k7M', 'xGQ9aPYLswE', 'DN426_mw8ag', 'jO0KQ_1_UmU'], 'السيرة النبوية'),
    description: 'حياة النبي ﷺ والدروس المستفادة.' 
  },
  { 
    id: 'qual-5', title: 'صور من حياة الصحابة', category: 'السير', level: Level.Qualifying, 
    lectures: createLectures('qual-5', ['dGvSnQUYu0s', 't8DiUHes4ZE', '5b2lUQDjIFA', 'fCp1Qrmn4hg', 'keLrLIvD1gs', 'uXQT6-wd0uU', 'wnd6WEfQZBQ', 'Q3qz_D4gg-Q', '3oJXq4uO_i0', 'euPb1LYOgOw', 'wseYa_fSd-A', 'lhAvxxs233U', 'NudwW9IG078', 'FebD_rKXKDk', 'vMzkQKrr_zU', 'QP68mK6sAII', 'COMREgvZpoY', 'gpd9KXHzatM', '1l3tHgJaKG4', '2ugzLvOviZU', 'EOqS6NsOzhs', 'mUWgti0wCME', 'PuUsKse3pe0', 'YoRKBKyIUBI', 'DQVLTsIZ-Z4', 'UDbMgjBDKKE', 'wilrtJHRpYA', 'ANTjIpYbUII', 'P8UT0VEJLDI', '49rFbjBD9qM', 'bEvyMzyUrYo', 'ZMAru_80GXY', 'MdpQBdWRBVA', 'PBqaqD1pKlE', 'ido1QHUZwtc', 'lG3lmOk8BAE', 'CXZmftmRSoI', 'EIlGdyuxEJ8', '_7ebDAgMKE4', 'gBkuwTH8F5Y', '47zTq1ypm0I', 'zYTVvGFlBVw', 'gfzByxlRx6k', 'jfCply7NZ0w', 'q34USWpsGZ4', 'iq9Y8E9GfcI', 'VrBTWuwATQQ', 'KOUsM7yl9kk', 'HYRrlSM36JE', 'rHgrrFaXmY0', 'HQb8SQt4Xbw', '5jrSO0zD6AQ', '1onmjKBx3lk', 'lLd6tREg8Jk', 'OjfYV7KDuTM', 'GetmuF3CeXA', 'O9eIgx1dUwE', 'w_2S8KvYgqI', 'kunZdVH_Cvw', 'QRVJVLMucb0', '_B9FywVkonM', 'QAvCInOSfk8', 'n_9ajQKI0_c', 'qy4bMR4ckQI', 'D7SXumHoT5g', 'pih_5TqYSIk', 'cNtODi61fvg', 'bx4tBJoD-Po', 'fr1uVOEYepo', 'A7iMIt6Mhuo', 'ieFqJJYnvGM', 'WLlos8WqYdg', 'nxwVQRBmv4I', 'k_dBJBr9E-M', 'wiBPwmbKrEM', 'rs2dhlyfJcU', 'JCvw5adpPUE', 'EpAXq9ADl_w', 'jPWdVKV5MI0', 'xZhstRfeyAg', 'f3qDKLDZFY0', 'F6Um1f-oZWA', 'a3wjdorgHRc', 'd9SXtWkGtKI', 'StU5CprGHEo', 'AGuGyxiTee8', 'cHowF4q-H-E', 'x7f0enJPSfk', 'FLL73cxErrk', '6okf3h1zQdQ', 'WhXe0y0qmh0', '4G26Cad6Occ', 'U-sCNHnyb3A', 'amgmM3c-bq4', '19rtMFNtGIg', '0t3EVIOZz34', 'LyJ6DmZnIHY', 'cxEBjDziLAc', '6e3GE_KOeQw', 'cpFPKnpk1TM', 'QVkuHHxCPCA', 'NtvbZQ12e2c', 'hPxj4d5jWlA', 'Hycwyy_kvbI', 'hqmwo9S5fXE', 'QZDalGk6QuE', 'WYPqj1ucctI', '6sghyKSxbI8'], 'صور من حياة الصحابة'),
    description: 'سير وبطولات الصحابة الكرام.' 
  },
  { 
    id: 'qual-6', title: 'صور من حياة التابعين', category: 'السير', level: Level.Qualifying, 
    lectures: createLectures('qual-6', ['8peJ8mpNZaw', 'QRAwJufYhjw', 'fvSjG2eouGs', 'pLo2VGbmFuE', 'TKgPNtvzFEY', 'nGCnwg-YXoA', 'UikRwyHFA-E', '-Oe_FqY7oCw', 'RLDj0NvfYi8', '5QpAoKx7W1E', 'VMJTE0ugX3o', 'nsc5GggcipU', '-PTKdsTe3oM', 'o8GejipJxwY', 'wQI8JbVvWn4', 'J2p2Nzs3hYE', 'W4Xas9Crv_A', 'E6WdQZ6woII', 'rIFEDM0MS_M', 'yW7MnDc8bwU', 'CncrlY4Iqso', 'B8CfkZ-lvCg', 'rko7LsMH9vg', 'MX6AQEFh3Iw', 'h8ENn0Xop_A', 'zhfPDps5yS4', 'uIj-v1_3aH4', 'bBUk6SMc_qQ', 'TpZFX4rZxCs', 'Q-XamKPly2g', '-vEicbMiTfc', 'b05QjwIw2J8', 'gDRzNUU5Ljw', '6CXw71F2ZlY', '2XNKQYziUzQ', 'glsdlzlCjRY', 'ScUdZ5f1L4M'], 'صور من حياة التابعين'),
    description: 'سير التابعين رحمهم الله.' 
  },
  // --- المرحلة المتقدمة ---
  { 
    id: 'adv-1', title: 'العقيدة الواسطية', category: 'العقيدة', level: Level.Advanced, 
    lectures: createLectures('adv-1', ['KDpgxg0gea0', 'SVyPU8g2BXg', 'ERO8Y-QUkXg', 'JumzE96OzV0', '3ajuWa-Fg5g', 'Egm8lFVh9qM', 'qLE0TFP_-t4', 'kIH6zSzLDfQ', 'KGOGNNFz3Zk', 'NhZYhUAHq6A', 'S8YUxnT_eiM', 'Uy3x2_5qJ5g', 'DoRmBn9dza0', 'wAIEAcp2-to', 'pWODaFxldog', 'kolfbOrlRZY', 'VuhN5wbxonE', '5xZrHsPmuB8', 'bSTzpOaO6lQ', 'p77VZMn01a4', 'gpIs1FW44yA', 'tDTqWR0YNGE', 'wZIOuLmYWsE', '5D9o5yPllG4', '99q8tx--B8U', 'gCmvM2cqYHk', 'bInev4KwV1k', 'vgzujPZR9pY', 'qQ6ILJFzmyc', 'UDRkQ4bNz_Q', 'rNKtUjsieHg', 'pm3dtdQxZtU'], 'العقيدة الواسطية'),
    description: 'دراسة أصول أهل السنة.' 
  },
  { 
    id: 'adv-2', title: 'العقيدة الطحاوية', category: 'العقيدة', level: Level.Advanced, 
    lectures: createLectures('adv-2', ['vwal7KUZkyQ', 'heZ1Ekbn4X8', 'CuRyUTFwC6I', 'iYQxVGSMi-0', 'zFe1kctqCgc', 'Pk1LocujZK4', 'qiEmQw1vFDY', '7n4k09v_20s', 'aJR-0PxZQeY', 'n5ARz2L6QPI', 'ITvDuKkEb54', 'ObEo4s-0Y8Y', 'H3dEeuIw24I', '3gXZbKMPhMg', '0c7e1o0wMcQ', 'GPMwGCtFXlw', 'w_KICpAJy-k', '59NQvHa3maw', 'bq-E9n-C5sc', '9iQdLAtIgZQ', 'TpLSokP69Ag', '0cU4aT7T3ds', 'utdtI-lj49A', 'U-ypl8Lnlpk', '5onElrso8xk', 'bUIEy9I7ELM', '0mSNH0FfXk0', 'QDpJbp3STWY', 'Za4PZQ4l648', 'YYdGZsBdRyI', 'E8WwFXPFdNY', 'XZV53qVbS5c', 'o1w9zv3ZEUA', 'd_7g2Nd09zc', 'wT7oqSIy9HM', 'bSTffGc9Y78', 't2XKW7kiqZU', 'J2zoYqf3ejs', 'q9TwH36Xllo', 'zM7UbjhQoNQ', 'bR4oCzImxF0', 'qe6VEMjxRz4', 'tNSc5Wp2LhA', 'IB-Y_cXGXrI', 'ITnJ3Yv702Q', 'nwQ4VsXyCMM', 'dqEewUbgoOA', 'NPC2ClLM0U0', 'Fh1EFpBX2-0', '540H8EuMm0E', 'aB0F_G_Z6-s', '-F_puVzPhlA', 'Ak1k5fXfXGg', 'D2zMC6mpf3M', 'NURz4xiQxt0', '9NA1bU1YZhU', 'L_qBym2Evb4'], 'العقيدة الطحاوية'),
    description: 'شرح متن الطحاوية في أصول الدين.' 
  },
  { 
    id: 'adv-3', title: 'منار السبيل', category: 'الفقه', level: Level.Advanced, 
    lectures: createLectures('adv-3', ['MCOP4OyzZ30', '1weSfqXfDSw', 'k0xtak5z7a4', 'WcMXSHnmKxs', 'OE-oCRTg9cM', 'raf6vI7v7jY', 'bVMRcztYYu8', 'NEorjoGGhXM', 'aRzwL61hhW0', 'QMnLM58GnMU', 'Aqt4SroHQ38', 'Arp4avCI34k', 'OJEgVjxp-Uc', 'e87rWEShnu0', 'W5eCzBfYAT4', 'Cw8PjoTml_0', 'vkIKQOjotdE', 'DjCdNbYvJVQ', '3G-Tdnv_1iI', 'jVLp5NE3CtI', 'IuVda01VO5A', 'm_eH6pIrc6E', 'ucvhR3aDH_4', 'pGzEDmqcou0', 'Cgn9b-cVWR8', 'wpV_6PSV_gY', 'YqbwPm4DZto', 'Y71-yPBd0Xk', '9FzbUqEQhoI', 'NKe8RZchZL0', 'jDbHmtC8GOk', 'Stu_LuxGWD8', '44lTT1p3gmY', '7bUq5Z6d_4c', 'Xen0f4k-_74', 'V5_6mOr5Nzk', 'HkPiCbyoUUk', 'CRlM5jYMZYw', '_2FdwbXcgK0', 'fz2Vdoq1D38', 'k21HaCe-nFo', 'VEb4P7x_x-o', 'fw02kjV1tLA', 'vivG7qOZBHk', 'eYIVPgubI-Y', 'p2a23J2vrAo', 'qW8xjg2H8Xc', 'YLEFjF5YMtI', 'nNTaQDqPv4M', '18NjT56gtYk', '8ff64AvqDSc', 'uuHDrM6yA0c', '3QpCLVWd4Ow', '61mkiNeP-uM', 'jxJPpVeWzWQ', 'CdOWEBgdB5Y', 'asdY9wZPQn0', '8J1OkjpY2c4', 'O1dmK_jukgI', '0E6uf4kWrYs', 'RLI7cqx29ug', 'RyhujIR16X0', 'CJRKVxAOKzk', 'rAhEIbqZYxI', 'BcwO1TmqVxQ', 'BC9abpUCVFA', 'cXEQ9sIRups', 'CVgt11vs7c8', '-0zeJwGNKmk', '0W27o-ziNuU', 'xvayM_kqwx8', 'YFfuNDJJf9c', 'NFcPWs1F3TY', 'JDoiCmRLquE', 'YsQd9FB6SNs', 'mLtX3watGy4', 'FwQmBZPk_ZU', '0gewE6tZbVM', 'H3rzdRw7DqE', 'MyoruC0OoQs', '4bfB891IZhk', 'PlRRcb7eN5k', 'IpnzlInKvqA', 'C2-a9-PKK-A', 'StImHuudzms', 'YxzcFWizTxg', 'uI1_F3-fJt8', 'p1xNMTr1PDM', 'tCLEvzWAqs4', 'fMxHX25lE6g', '0cj5_-cgzRk', 'qCtXk4W2YhQ', 'plgKLZZobX8', 'FS0yc6nn7Ic', 'M6pclwSREUA', 'uqD2knIBJ5o', 'fBjZXfdmy8A', 'ArJXBO8XFdw', 'fCw5lhHZ4gQ', 'L2kmoBV7x18', 'xzq5GvzJ-ZY', '3AiP1FAyLPs', 'ofBoU-4HUD8', 'RfAGNM3F5NY', '5EGe8PvXkuM', 'nmzDTqxyUTs'], 'منار السبيل'),
    description: 'الفقه الحنبلي المقارن.' 
  },
  { 
    id: 'adv-4', title: 'مختصر صحيح البخاري', category: 'الحديث', level: Level.Advanced, 
    lectures: createLectures('adv-4', ['_BjMiBCPw4g', '2joevqLx8sk', 'vJ_dlMnyjWU', '1tMvudpQ460', 'ZjL49P3K530', '1FLvWke5Vhw', 'xrcvsFiF770', 'xegxGgry5eY', 'Xw359fmpbgE', 'fECU7SqKhYs', '9v0BfGiSuOc', '8Tya6WQM2lM', 'pkv1eYyx6r4', 'z_ILJIXlI9k', 'hmFfWQs-ID4', 'T3sRg8Urp4g', '2SiywSScXkU', 'ry1pyoCJbec', 'kPXwxrb13_U', 'NX23-ze510A', 'YWcK5eKW4PA', 'KaVHCBvCWRo', 'reub9O6jQbk', 'U8etD7T4OC4', 'Pdb5AFweV_M', '1CpikMKvF-k', 'NY43Mc68sN0', 'UNdf_g5EwSI', 'G7tpZEwv784', 'oIukH_hEd08', 'N12XnmRFEh8', 't7wi0UXW7Vk', 'aRWqACFXnAY', 'ZjVLyF1uxtM', 'D1xHPf4lfSM', '7qf5CrbRAoc', 'dEODwBrXcVg', '5KxJhJBxcfM', 'bqDvg3f6px4', 'SnXl6HIoKys', 'uEXRUvIvfX4', 'b5gT6oBmdFU', '7HACzoNXGYE', 'dxL918qwmyo', 'Qf9xmQtjY0', 'QlHf6Ng4mG0', 'mF548YmuSTI', 'rlUnkuj2iYc', 'maySaRFBW_o', 'zOkpcw9dXU8', 'sHzLR8EhPE0', 'YBZ7gO5NPHk', 'fA69zLPaa74', 'ioXlLUhLiMM', 'Q7MZ6k5fK7I', 'cW8ep0dYu7w', '1LMTouvB5uk', 'I8jXQbiwmqs', '0lElEm12y9E', 'Utvmd3wT5Kw', 'lwPiBOjbz-c', 'yfn7LuDxlEw', '9swfqCdjGgs', 'WVForh7hYRc', 'FDujgCe67ys', 'N-IgTEtNd_A', 'k7yveJ4CgxE', '12CYrW_D5_c', 'nDiUb2A0RR4', 'uy8c86uDXl4', '7KLq0EsGxhs', '--xRFoJXEY4'], 'مختصر صحيح البخاري'),
    description: 'دراسة السنة النبوية المطهرة.' 
  },
  { 
    id: 'adv-5', title: 'الداء والدواء', category: 'التزكية', level: Level.Advanced, 
    lectures: createLectures('adv-5', ['4WknYA9zcNY', 'TpgokChqa8Y', 'Tcm6r_RwdSE', 'Tf2Qkt8LxxY', 'T6fq_FnfufA', 'lUm87adLucI', '4oKWzrlP_lk', 'awLoljImWxM', 'XtAQ91yq5cA', '1QkDJjVz2Jw', 'G7tYFiN8mc4', 'sKADbvo7WuE', 'EK9_-0Cdfwk', 'OEW400fgTac', 'ztt5JMzfDFA', 'JDVGTFc2vPQ', 'EWSiNOfxlUE'], 'الداء والدواء'),
    description: 'كتاب ابن القيم في طب القلوب.' 
  },
  { 
    id: 'adv-6', title: 'مدارج السالكين', category: 'التزكية', level: Level.Advanced, 
    lectures: createLectures('adv-6', ['ElqQ2pLLtB8', '1LENuf6HL8U', 'pzc-YSli31U', '8uy2HZ-tQnE', 'KL6IvCq4oQE', 'LE5C1jf7nsw', 'vTf38UjJwJk', 'mAng4aX1S70', '8V3PvojWogc', 'p8RPb23nA1A', '1PDsZmIaOyA', 'jlFQMHQ9rq8', 'XKztKGoAFPo', 'WsgjRo5Gf94', 'M0uQEMk_HYU', 'tRiWG5u5MAs', 'k4n2r_2-WAw', 'AMMX-lWWzsE', 'n2pV-Flpqkg', 'e0Fuin64q0A', '63mIADbG1BY', 'OvgCk5ioVdo', 'iUqfma9RsL4', 'S9V1fzRHdFI', 'tJSDItFggEQ', 'zgpzbrWy5Rw'], 'مدارج السالكين'),
    description: 'تهذيب النفس في المقامات.' 
  },
  { 
    id: 'adv-7', title: 'سير أعلام النبلاء', category: 'السير', level: Level.Advanced, 
    lectures: createLectures('adv-7', ['oVBVawlR3XA', 'pGP81VEj-Zc', 'tufNLEX6tRg', 'I3Qi51G1O78', 'TmeqaU2y58Y', 'SF2gscgw9Rc', '6v7hTtOpIEc', 'HxRZmem8cNA', '8JnDtml_zYU', 'FEUwlhnHtn0', 'jYjI30i-Ia8', 'vanvaRtpAow', '3azNoRKBEws', 'KbaZxXYJEh4', 'JvgUU_j1TMo', 'MWfnDV4UeCo', 'FT75ckgNEis', 'SaqW4QNIZ04', 'IG2qC8FIa7w', 'WKWxOJwphNk', 'xLmsv4Q30fE', 'mqiXBCo48VU', 'VY14GNvzn8o', 'k9fOFwz61OQ', 'xY2bsvUBI-0', 'o3heNRycIAw', 'aX4IGLRYjn0', 'VLsDnA4Kt8o', 'r7sW9H3WGAQ', 'FbFnBHUg1So', 'nu0VDo-Aa14', '3X7xZJP76Ws', 'uGEzCesGEHk', 'GarSvHh1a5w', 'E2nXEv04AhI', 'QiLxlJlYgEQ', 'mxyfcib-vGY', '6UZfO2dHDFo', 'O5Wt24TFm8s', '7nt64Mt8jqE', '2zyTA3Cpuv8', 'OcUWshi9_4s', 'SDQXbfDgAOY', 'pr33Tmhkp5I', 'eHEfx-2JMoc', '_XfsduONKMY', '5SXIFrtFfJM', 'nrxXE22ZtRo', 'vFONVpfm0ig', 'YVHErQVTX38', 'kEuMpSMk3sU', '2M-mIQ5T5Lg', 'RaDgvo07wfE', 'nGc_Knwabb4', 'jhidCZ26opc', '8DdoGVMqYz8', 'zlgSRCVbY2c', 'rma100iZAHw', '_kAl19K6ORM', 'bgn-7d5tvwY', 'fcItVyXgxII', 'E25-Dj8W_Os', 'V9d8i-W9z3s', 'HyHiBKSFkMA', 'QiVmZ-wZwSw', 'hCI1zExjpq0', '9OmIe9tKeUg', 'ZEwb0ZSkUSk', 'R7PNaftLjHo', '6K3RT68PIPg', 'pU7Al7p5ROM', '3DNGSx6k9sM', 'takCdhfCgLA', '6uNXQXPmnhA', '6Zjxb1iC9c0', 'jLolHJcTBGc', '_LWsETHYXjs', 'dLCZeXEZS7c', 'l2MHuPzu_zA', 'IGknhXoKu9A', '9rPLAaC7yYw', 'kAyHYS36sdY', 'jaNzDvZqMCk', 'PqOi8IOjt-c', '4d__0Zj_MMg', '1gG13-STXTk', 'tgUFonOllJQ', 'A_vXsqKVhy4', '_5vPhqVkwho', 'B94egdSSKFw', 'JlN-iCZeiiU', 'gn1ta_fmiOE', 'yOr8Ncy2Rlw', 'jIKz7QVZZF4', 'WMFXX7dkkTM', 'tdQ-ywa-IX4', 'hdBWK9JjShg', 'vNhw_-aRQNs', 'suxcDoq57jg', 'AE4hSSvhIJs', 'B3fZo5mymEY', 'WsPg4aNhOjQ', 'Qgpz1PsS9DE', '4N5YtwC2IWI', 'E9ukHCM6G1M', 'f7631lpiKRg', 'x14_1WugLws', 'pGHd9ebb7lI', 'CUH1iUtZdxo', 'irfM6lyX3Bw', 'vSsf0Wj5v8U', 'p_GupvPny_s', 'bwpD9ZmAmS8', 'pQPWGyAJxhc', '4l8TEzxD4Xw', 's2o6KE7hXlw', 'ydBK_q6TefM', 'fWK3Nyf8iK0', 'JzpC3JtEkxE', 'A1hvgUB5WMw', 'j2NDaMTjsjU', 'sGQ8h479clo', 'MxdI6VdylHo', 'KtMqs2IaJbE', '0UKKI0cuF6w', 'Ovn2c4dywRk', 'QwRoXEzJ3zg', 'FAozvbKZ3NY', 'DodeMqbmgRM', '3VHWxRSSquM', 'y4m8vGH-qgI', 'u2U_FQCg4rw', 'oLi1IIEPSjw', 'jvXvv2p5FcY', 'RclVWAtp-gc', 'c6YE8EKM5z4', 'STrcvzcEsHo', 'rCr2eyZ10IU', '7LjDZm9li5M', 'MKl5epYuxmM', 'fMfXc9-C7pc', 'yQmmn9-z98U', 'J0JUY0bqctQ', 'U9eu4B5O_w0', 'hrgSTxzF_Y0', 'SP0uAeIkvM0', 'N1CNnFbMxX4', 'WoZgGYVO6fo', 'giaVqter0E0', 'llWnMGM8yqM', 'boazXgulaGE', 'gOMmSdqlsLM', 'Qm0P8Vz5Hkg', 'tlMyYSdFhXA', '5-FF8NUHv_s', 'xujODAF-F5I', 'GKge4YurUuM', 'JAbONz8rMFQ', 'r0cdwakQF9s', '_WdsaaBMxMY', 'xVScHfWaHnY', 'eXj11h_1y3g', '38rhRZdU69Y', '8oiXz_XfILk', 'dwmFg2EvGw8', 'LJjVeOjNrR0', 'h06HR1UNxTA', 'QJ8nZH9123A', '55Cyp1GrXiM', 'F-wFaET5qfs', 'A_sOie6yCNk', 'Ytq4v3XrHdI', 'jr-SHTc-L-U', '7r4HODcFZ8I', 'm-Rqo2LymGs', 'ChV9IZb4yv4', 'JRuN5Dlmcl4', 'Wble5u8VbjA', 'pIrNtFhUwlE', '-nLLD4i4hyg', 'f-xTsP1akms', 'oIETTukPzkY', 'lFR0N1VnBMk', 'XP6tMRsP5ho', 'yfXRCyL4l2I', '8DBbXyqMig0', '5Otihs5Hq78', 'NLYYYk7DliQ', 'UNHu_-UmP7s', 'O3ZYSHsqhto', 'N4me3iLRe4E', 'IrykRKyCuks', 'kGEMoiQ0X2M', 'MlpXc84KGrU', 'UP6sh8d5cXU', 'OtKp-k_N0-U', 'XifI9eTd6L4', 'ONsxgb8liro', 'CX0JZoZCdME', 'EGc-Wu59FZ8', 'A1gLgpnypIU', 'iR7h3Yrzsgg', 'Pc7-BgFKhLI', '1wZEOA6Z3vk', 'Mz_c6WnYVWU', 'jqZr4aj3M4w', 'BOjbmRkOrg4', 'AjZHy5xBwlQ', 'ko232DgCYsA', '2-bGPRuihKs', 'rgE2hSBtNZU', 'o0xtmvhzqwk', '2ONS8UuLvhg', 'JFnvyYXn9zo', 'yJeKCE9bxxM', 'njbqp-As7g8', '-_6J1jst4QY', 'dUYMNGcnvPY', '51DHGcfJJOA', '-ho69iq530s', 'Q-v07lF4jts', 'u_8KafxtRj4', 'r16fsH-mWqc', 'XBYh4sbLkwI', '-MeSv-psTaY', 'HNrSbrh0o_E', 'Zy_-uffyO1M', '9rjun52mIs4', 'ax5OBfFviuM', 'jwszZ7pwz6Q', 'oI1zc_T2-FA', 'uhLOXuDv954', '1z8ASJwgUtg', 'AHV_JhTI39M', 'fnmQTZl5Xow', 'N9AR0X7Bres', 'iDY03s9hUN0', 'P_M9lWiOAvE', 'Yo8MwrDCCXA', '-Na7DwCBi_k', '7mz3ENX_qnE', 'BWaF1fSs6vs', 'jiTf2r8LeJU', 'RTld_sq0feM', 'm0JaX7IFQ7g', 'MScfGjN0f2k', 'fF4hPGrOZQ0', 'cW3_mbudKJs', '5nu50mlVp8M', 'txJpV611kL4', 'nDIGtFyehgs', 'HXiN6K4zJlI', '7FhXJchbb_4', 'mMP0qpgOLLM', 'TaQu9zGBiGc', 'f9IfW_ZSwOU', 'o0CHjhD-qv4', 'LXePy1J9k4U', '3W8eennIOKs', 'AhAcOwgIcQg', 'pakNc8XCapc', 'P7YQyPganoI', 'bG1QJEJ9YBM', '1DU-ihOxr-M', 'rsTEpMYdiiQ', 'oZx4ozjEPD8', 'ESDktfX1-gk', 'dN-liJZ0mPc', 'HOdTTZln65k', 'M30FVy2tXQY', 'cLY9r86c7w0', 'uG8-cQvi3L4', 'EXa5hbign2Y', 'hrkV6QkWz3E', '6GuC-k8BlnQ', 'ObsZSiHhq2w', 'fXYwT3lQqA4', 'kc9ThzrVBXc', 'Gmu1OSvH2Ww', 'k_1eRadfphU', 'nSjvFrzYvVg', '75y95Lh8H0Y', 'wmPkuxH-4fM', '30Ea-2t5NIU', 'vQA0TEKJ3C4', '731gaWPr1vg', 'adDD6PboAkU', 'zhx7kx68HTU', '8JOZ23nYff0', 'X0wtzLatc4s', 'aKIxZDARWYA', '5HVmQem9Ny0', 'RehnqXzY1xc', 'VSCHjkGMkLg', 'dwzL7G7Ob1E', 'bvwjyHF47pU', 'De20Atv8SQA', 's-oFmvn9JyE', 'FG87XM0ZZVg', 'BxskHlocjdE', 'v7qSdn2OVLk', 'bsbk0DusORs', 'qeN6MzkcqQ8', 'rvZbUKIMt3w', 'HscozsQTMIw', 'N4i50vCkQgY', 'jLVPTlhviH4', 'wmek5dkSgRE', '4sbMqIFBuAw', 'N2Eu_kuiJSE', 'pQPy_BQUz7o', 'lunlKj2P0P8', '8yd1S_IdKMQ', 'txQi_M6bEGw', '3OrECBYf2kg', 'w4rCFTOdQaI', 'GXiVk9sl7jg', 'XuSFZY4a9tU', 'a9HIzm41gCI', 'XeBIU3ErV8U', 'mjof3jdfiNY', '108qGcqyWUk', '8zrKK3WaE1Y', 'owKPfbBJcp8', 'w8GXhTbUSYk', 'jqkDveVbDSQ', 'Xy--6ANUQOI', 'dIg4WCKVOoc', '_X4elPI_Jas', 'R9s1Of7Fl7w', 'QOYqXz8e41I', '6FkPwtlC1dk', '43bv3iJn_mM', 'UsTwL48Ey1Q', 'TsLw46frkUU', 'htFVqtcU-Z8', 'PFmigs_egp0', 'Yswsihhm58Y', 'irie1mPA_Vg', 'LSMyXJuTygQ', 'XG3XfymnqFY', 'JUGQHfbjYcU', 'SssaTla6FzM', 'ZCabeR11i2A', 'n2YsZ6lQla4', 'EouhDOvl-rI', 'wgCdibAzCO0', 'TZz4PCXZd_Q', '6yabu1sjmjY', 'HIekPpXww_I', 'Od-pvozdFqw', '8BCRgu6Wki0', '8Y4AqqKAdw', '_B-D9i5OLK0', 'Cgim9ikTHyc', 'eQSdNm3zbdQ', '6sbci2KkP8M', 'Ix2EsFbTZIg', 'eDvddgIp8So', 'l_tBD43FPcA', 'hIa7xz806EI', 'mTIX45e9QGQ', 'isntwBdNkDE', 'lemPYMq-Lf4', 'hc7xXubKxMo', 'CUVrPVEPGR0', 'c-5LV3yP4kM', 'Q46owdcsPmk', 'KLUEHp6SKE8', '_oD-WJM4w3U', 'pg-RT4YfNcs', 'Kpt37amOAaQ', 'W81NyGryvmA', 'fUaMKM5zuF0', '93dj0ke8Dxk', 'Mh09YjbNgtk', 'vJpywpNC7cc', '_Ulexq8WP6Y', 'byO5Gc9W3E8', 'vhZsWCP1gqU', 'NweAm5RKK0I', 'IsMd9oNijv8', '_6zYzuXqq4E', 'eqt7TV5H3Qk', 'WdRgLxXPjzA', '3Lz3-gzmXQ8', 'fSA_wGS0hZI', '_1ljFSjkRws', 'hnTJKo9aeUI', '1LCQTj-Yl5c', 'rzkOEn66eDA', 'PRqTwYrNhdk', 'uNUHHtVegTw', 'L5wZaMdoLbM', '3WJ7J4ba9oE', 'ga58ANhAgYg', 'iIO6jbSQWKA', 'Uor75swt-LQ', 'oaM7GtW8iiw', 'eIjlwf1AL_4', 'y61PzZ2t034', '0By6wIJYgkw', 'eCZDTS6L_2g'], 'سير أعلام النبلاء'),
    description: 'تراجم أئمة الهدى وأعلام النبلاء.' 
  }
];

export const PRAYERS = ['الفجر', 'الظهر', 'العصر', 'المغرب', 'العشاء'];

export const MORNING_ADHKAR: Dhikr[] = [
  { id: 'm0', text: 'آية الكرسي: اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ', count: 1, maxCount: 1, description: 'من قالها حين يصبح أجير من الجن حتى يمسي' },
  { id: 'm_ikhlas', text: 'سورة الإخلاص', count: 3, maxCount: 3, description: 'تكفيك من كل شيء' },
  { id: 'm_falaq', text: 'سورة الفلق', count: 3, maxCount: 3 },
  { id: 'm_nas', text: 'سورة الناس', count: 3, maxCount: 3 },
  { id: 'm1', text: 'أَصْبَحْنَا وَأَصْبَحَ المُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ المُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ', count: 1, maxCount: 1 },
  { id: 'm2', text: 'اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ', count: 1, maxCount: 1 },
  { id: 'm_sayyid', text: 'سيد الاستغفار: اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ', count: 1, maxCount: 1, description: 'من قالها موقناً بها حين يصبح فمات من يومه دخل الجنة' },
  { id: 'm3', text: 'اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ', count: 3, maxCount: 3 },
  { id: 'm_afiyah', text: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي', count: 1, maxCount: 1 },
  { id: 'm4', text: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ', count: 3, maxCount: 3 },
  { id: 'm5', text: 'حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ', count: 7, maxCount: 7, description: 'كفاه الله ما أهمه' },
  { id: 'm6', text: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ', count: 3, maxCount: 3, description: 'لم يضره شيء' },
  { id: 'm7', text: 'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسلامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا', count: 3, maxCount: 3, description: 'كان حقاً على الله أن يرضيه' },
  { id: 'm8', text: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ', count: 3, maxCount: 3 },
  { id: 'm9', text: 'أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ', count: 1, maxCount: 1 },
  { id: 'm10', text: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ', count: 3, maxCount: 3 },
  { id: 'm_lailaha100', text: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ', count: 100, maxCount: 100, description: 'كانت له عدل عشر رقاب، وكتبت له مائة حسنة، ومحيت عنه مائة سيئة' },
  { id: 'm11', text: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا', count: 1, maxCount: 1 },
  { id: 'm12', text: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ', count: 100, maxCount: 100 },
  { id: 'm13', text: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ', count: 10, maxCount: 10, description: 'أدركته شفاعتي' },
  { id: 'm14', text: 'سُبْحَانَ اللهِ وَبِحَمْدِهِ', count: 100, maxCount: 100, description: 'حطت خطاياه وإن كانت مثل زبد البحر' }
];

export const EVENING_ADHKAR: Dhikr[] = [
  { id: 'e0', text: 'آية الكرسي: اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...', count: 1, maxCount: 1, description: 'من قالها حين يمسي أجير من الجن حتى يصبح' },
  { id: 'e_ikhlas', text: 'سورة الإخلاص', count: 3, maxCount: 3 },
  { id: 'e_falaq', text: 'سورة الفلق', count: 3, maxCount: 3 },
  { id: 'e_nas', text: 'سورة الناس', count: 3, maxCount: 3 },
  { id: 'e1', text: 'أَمْسَيْنَا وَأَمْسَى المُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ المُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ', count: 1, maxCount: 1 },
  { id: 'e2', text: 'اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ', count: 1, maxCount: 1 },
  { id: 'e_sayyid', text: 'سيد الاستغفار: اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أنت، خَلَقْتَنِي وَأَنَا عَبْدُكَ...', count: 1, maxCount: 1, description: 'من قالها موقناً بها حين يمسي فمات من ليلته دخل الجنة' },
  { id: 'e3', text: 'اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ', count: 1, maxCount: 1 },
  { id: 'e_afiyah', text: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ...', count: 1, maxCount: 1 },
  { id: 'e4', text: 'اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ', count: 1, maxCount: 1 },
  { id: 'e5', text: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ', count: 3, maxCount: 3 },
  { id: 'e6', text: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ', count: 3, maxCount: 3 },
  { id: 'e7', text: 'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا', count: 3, maxCount: 3 },
  { id: 'e8', text: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ', count: 1, maxCount: 1 },
  { id: 'e9', text: 'أَمْسَيْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ', count: 1, maxCount: 1 },
  { id: 'e_lailaha100', text: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ', count: 100, maxCount: 100 },
  { id: 'e10', text: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ', count: 100, maxCount: 100 },
  { id: 'e11', text: 'سُبْحَانَ اللهِ وَبِحَمْدِهِ', count: 100, maxCount: 100 }
];

export const SURAHS = [
  "الفاتحة", "البقرة", "آل عمران", "النساء", "المائدة", "الأنعام", "الأعراف", "الأنفال", "التوبة", "يونس", "هود", "يوسف", "الرعد", "إبراهيم", "الحجر", "النحل", "الإسراء", "الكهف", "مريم", "طه", "الأنبياء", "الحج", "المؤمنون", "النور", "الفرقان", "الشعراء", "النمل", "القصص", "العنكبوت", "الروم", "لقمان", "السجدة", "الأحزاب", "سبأ", "فاطر", "يس", "الصافات", "ص", "الزمر", "غافر", "فصلت", "الشورى", "الزخرف", "الدخان", "الجاثية", "الأحقاف", "محمد", "الفتح", "الحجرات", "ق", "الذاريات", "الطور", "النجم", "القمر", "الرحمن", "الواقعة", "الحديد", "المجادلة", "الحشر", "الممتحنة", "الصف", "الجمعة", "المنافقون", "التغابن", "الطلاق", "التحريم", "الملك", "القلم", "الحاقة", "المعارج", "نوح", "الجن", "المزمل", "المدثر", "القيامة", "الإنسان", "المرسلات", "النبأ", "النازعات", "عبس", "التكوير", "الانفطار", "المطففين", "الانشقاق", "البروج", "الطارق", "الأعلى", "الغاشية", "الفجر", "البلد", "الشمس", "الليل", "الضحى", "الشرح", "التين", "العلق", "القدر", "البينة", "الزلزلة", "العاديات", "القارعة", "التكاثر", "العصر", "الهمزة", "الفيل", "قريش", "الماعون", "الكوثر", "الكافرون", "النصر", "المسد", "الإخلاص", "الفلق", "الناس"
];

export const COLORS = { emerald: '#10b981', amber: '#f59e0b', blue: '#3b82f6', violet: '#8b5cf6' };
