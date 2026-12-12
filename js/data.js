"use strict";
/* Game data: bins and items. Add or edit items here. */
/* ---- data: 4 bins ---- */
var BINS={
 blue:{label:"Paper",icon:"📄",col:"#2f7df6",dark:"#1f5fc7"},
 orange:{label:"Plastic / Aluminium",icon:"🥤",col:"#ff8a1f",dark:"#d46a08"},
 brown:{label:"Glass",icon:"🍾",col:"#8a5a2b",dark:"#654019"},
 black:{label:"Non-recyclable",icon:"🚫",col:"#2d2d35",dark:"#15151b"}
};

/* Custom crisp inline SVGs matching the game's bold comic-toy art style */
var WATER='<svg viewBox="0 0 40 64"><rect x="15" y="2" width="10" height="7" rx="2" fill="#2f7df6" stroke="#1b1f3b" stroke-width="2.5"/><path d="M14 9h12v6c6 4 8 8 8 14v28c0 3-2 5-5 5H11c-3 0-5-2-5-5V29c0-6 2-10 8-14z" fill="#bfe8ff" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><rect x="7.5" y="31" width="25" height="14" fill="#2f7df6" opacity=".6"/><line x1="11" y1="22" x2="29" y2="22" stroke="#5cc4ff" stroke-width="2.5" stroke-linecap="round"/><line x1="11" y1="51" x2="29" y2="51" stroke="#5cc4ff" stroke-width="2.5" stroke-linecap="round"/></svg>';
var DRINK_CAN='<svg viewBox="0 0 44 64"><ellipse cx="22" cy="9" rx="14" ry="4.5" fill="#e3e8f2" stroke="#1b1f3b" stroke-width="3"/><path d="M8 9 L10 56 Q22 61 34 56 L36 9 Q22 13 8 9 Z" fill="#3da5ff" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><path d="M9 26 L35 20 L34.5 39 L9.5 45 Z" fill="#fff" opacity=".88"/><path d="M14 14 V52" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/></svg>';
var SHAMPOO='<svg viewBox="0 0 46 64"><rect x="17" y="3" width="12" height="8" rx="2.5" fill="#2f7df6" stroke="#1b1f3b" stroke-width="2.5"/><path d="M14 11 H32 L36 22 V56 Q36 61 31 61 H15 Q10 61 10 56 V22 Z" fill="#4ad9b8" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><path d="M23 26 C28 33 30 36 30 40 A7 7 0 0 1 16 40 C16 36 18 33 23 26 Z" fill="#fff" stroke="#1b1f3b" stroke-width="2.2"/></svg>';
var GLASS_JAR='<svg viewBox="0 0 48 64"><rect x="11" y="4" width="26" height="8" rx="3" fill="#c99a4a" stroke="#1b1f3b" stroke-width="3"/><path d="M13 12 H35 L38 20 V56 Q38 61 33 61 H15 Q10 61 10 56 V20 Z" fill="#d9f3ff" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><path d="M16 22 V52" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".85"/><path d="M14 18 H34" stroke="#8fc2ff" stroke-width="2.5" stroke-linecap="round"/></svg>';
var DRINKING_GLASS='<svg viewBox="0 0 48 64"><path d="M9 8 H39 L34 58 Q33.5 61 30 61 H18 Q14.5 61 14 58 Z" fill="#d4f1ff" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><ellipse cx="24" cy="8" rx="15" ry="3.5" fill="#eaf8ff" stroke="#1b1f3b" stroke-width="2.5"/><path d="M15 53 H33 L32.5 58 H15.5 Z" fill="#8fc2ff" opacity=".7"/><line x1="16" y1="16" x2="19" y2="48" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".85"/></svg>';
var FOAM_BOX='<svg viewBox="0 0 64 52"><path d="M10 18 L18 8 H46 L54 18 Z" fill="#ffffff" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><rect x="6" y="18" width="52" height="10" rx="4" fill="#f7f9fc" stroke="#1b1f3b" stroke-width="3"/><path d="M8 28 H56 L51 44 Q50 47 46 47 H18 Q14 47 13 44 Z" fill="#edf1f7" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><rect x="20" y="25" width="8" height="5" rx="1.5" fill="#fff" stroke="#1b1f3b" stroke-width="2"/><rect x="36" y="25" width="8" height="5" rx="1.5" fill="#fff" stroke="#1b1f3b" stroke-width="2"/></svg>';

var PAPER_BAG='<svg viewBox="0 0 56 64"><path d="M18 18 C18 7 38 7 38 18" fill="none" stroke="#1b1f3b" stroke-width="4" stroke-linecap="round"/><path d="M8 18 H48 L52 58 Q52 61 48 61 H8 Q4 61 4 58 Z" fill="#d9a566" stroke="#1b1f3b" stroke-width="3.5" stroke-linejoin="round"/><path d="M14 28 H42" stroke="#b07d42" stroke-width="3" stroke-linecap="round"/></svg>';
var PAPER_CARTON='<svg viewBox="0 0 48 64"><path d="M14 6 H34 L38 14 H10 Z" fill="#eaf6ff" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><path d="M10 14 L24 22 L38 14 V58 Q38 61 35 61 H13 Q10 61 10 58 Z" fill="#ffffff" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><path d="M24 22 V61" stroke="#1b1f3b" stroke-width="2.5"/><rect x="10" y="30" width="28" height="18" fill="#5cc4ff" opacity=".75"/></svg>';
var EGG_CARTON='<svg viewBox="0 0 64 50"><path d="M10 16 L16 8 H48 L54 16 Z" fill="#d8c3a5" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><rect x="6" y="16" width="52" height="9" rx="3.5" fill="#cbb292" stroke="#1b1f3b" stroke-width="3"/><path d="M8 25 H56 L52 43 Q51 45 48 45 H16 Q13 45 12 43 Z" fill="#bfa382" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><line x1="22" y1="25" x2="22" y2="44" stroke="#1b1f3b" stroke-width="2.5"/><line x1="36" y1="25" x2="36" y2="44" stroke="#1b1f3b" stroke-width="2.5"/><line x1="48" y1="25" x2="46" y2="44" stroke="#1b1f3b" stroke-width="2.5"/></svg>';
var CARDBOARD_TUBE='<svg viewBox="0 0 46 64"><path d="M10 11 V53 A13 6 0 0 0 36 53 V11 Z" fill="#c6935a" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><ellipse cx="23" cy="11" rx="13" ry="6" fill="#e0b27d" stroke="#1b1f3b" stroke-width="3"/><ellipse cx="23" cy="11" rx="8" ry="3.2" fill="#5c3d1e"/><path d="M10 26 L36 36 M10 42 L36 52" stroke="#9e6d38" stroke-width="2.2" stroke-linecap="round"/></svg>';

var SODA_CAN='<svg viewBox="0 0 44 64"><ellipse cx="22" cy="9" rx="14" ry="4.5" fill="#e3e8f2" stroke="#1b1f3b" stroke-width="3"/><path d="M8 9 L10 56 Q22 61 34 56 L36 9 Q22 13 8 9 Z" fill="#ef4a4a" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><path d="M9 28 Q22 22 35 28 V38 Q22 32 9 38 Z" fill="#fff"/><path d="M14 14 V52" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"/></svg>';
var ALUM_FOIL='<svg viewBox="0 0 64 56"><polygon points="8,14 26,8 42,13 56,7 58,34 45,48 24,45 10,49 6,30" fill="#dfe5f0" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><polyline points="16,14 24,28 18,44" fill="none" stroke="#9aa6bf" stroke-width="2.5" stroke-linecap="round"/><polyline points="38,13 32,27 42,43" fill="none" stroke="#9aa6bf" stroke-width="2.5" stroke-linecap="round"/><line x1="22" y1="18" x2="33" y2="21" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><line x1="43" y1="22" x2="51" y2="19" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>';
var PLASTIC_TUB='<svg viewBox="0 0 64 52"><rect x="4" y="10" width="56" height="9" rx="4" fill="#ff8a1f" stroke="#1b1f3b" stroke-width="3"/><path d="M9 19 H55 L50 45 Q49 48 45 48 H19 Q15 48 14 45 Z" fill="#eaf6ff" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><line x1="16" y1="29" x2="48" y2="29" stroke="#8fc2ff" stroke-width="3" stroke-linecap="round"/></svg>';
var DETERGENT='<svg viewBox="0 0 54 64"><rect x="17" y="4" width="14" height="8" rx="2" fill="#ff8a1f" stroke="#1b1f3b" stroke-width="3"/><path d="M12 12 H36 L44 22 V56 Q44 60 40 60 H10 Q6 60 6 56 V22 Z" fill="#ffd96a" stroke="#1b1f3b" stroke-width="3.5" stroke-linejoin="round"/><path d="M36 22 H46 Q50 22 50 26 V38 Q50 42 46 42 H44" fill="none" stroke="#1b1f3b" stroke-width="3.5" stroke-linejoin="round"/><rect x="13" y="30" width="22" height="16" rx="4" fill="#2f7df6" stroke="#1b1f3b" stroke-width="2.5"/></svg>';
var AEROSOL='<svg viewBox="0 0 44 64"><rect x="18" y="4" width="8" height="6" rx="1.5" fill="#fff" stroke="#1b1f3b" stroke-width="2.5"/><path d="M12 16 Q22 8 32 16 V58 Q32 61 29 61 H15 Q12 61 12 58 Z" fill="#d3d9e6" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><rect x="12" y="26" width="20" height="18" fill="#ef4a4a" stroke="#1b1f3b" stroke-width="2.5"/></svg>';
var YOGHURT_TUB='<svg viewBox="0 0 54 60"><path d="M6 12 H48 L44 18 H10 Z" fill="#ff7eb6" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><path d="M10 18 H44 L39 52 Q38.5 55 35 55 H19 Q15.5 55 15 52 Z" fill="#ffffff" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><circle cx="27" cy="35" r="7" fill="#ff7eb6"/></svg>';
var PLASTIC_BAG='<svg viewBox="0 0 56 64"><path d="M14 20 V9 Q14 5 18 5 H21 V20 M35 20 V5 H38 Q42 5 42 9 V20" fill="none" stroke="#1b1f3b" stroke-width="3.2" stroke-linejoin="round"/><path d="M10 20 H46 L50 56 Q50 60 46 60 H10 Q6 60 6 56 Z" fill="#e6f5ff" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><path d="M16 32 Q28 38 40 32 M15 44 Q28 50 41 44" fill="none" stroke="#8fc2ff" stroke-width="2.5" stroke-linecap="round"/></svg>';
var BOTTLE_CAP='<svg viewBox="0 0 56 56"><polygon points="28,4 34,8 41,7 44,13 50,16 49,23 53,29 49,35 50,42 44,45 41,51 34,50 28,54 22,50 15,51 12,45 6,42 7,35 3,29 7,23 6,16 12,13 15,7 22,8" fill="#d3d9e6" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><circle cx="28" cy="29" r="15" fill="#f5f7fc" stroke="#1b1f3b" stroke-width="2.5"/><path d="M20 22 A11 11 0 0 1 34 20" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>';

var JAM_JAR='<svg viewBox="0 0 50 64"><rect x="11" y="5" width="28" height="9" rx="3" fill="#ef4a4a" stroke="#1b1f3b" stroke-width="3"/><path d="M13 14 H37 L40 22 V56 Q40 61 35 61 H15 Q10 61 10 56 V22 Z" fill="#e84855" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><rect x="13" y="31" width="24" height="16" rx="3" fill="#fff8dc" stroke="#1b1f3b" stroke-width="2"/><circle cx="25" cy="39" r="4.5" fill="#ef4a4a"/></svg>';
var SAUCE_BOTTLE='<svg viewBox="0 0 42 64"><rect x="16" y="3" width="10" height="7" rx="2" fill="#ef4a4a" stroke="#1b1f3b" stroke-width="2.5"/><path d="M17 10 H25 V21 L32 32 V57 Q32 61 28 61 H14 Q10 61 10 57 V32 L17 21 Z" fill="#d93829" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><rect x="13" y="35" width="16" height="15" rx="2" fill="#fff" stroke="#1b1f3b" stroke-width="2"/></svg>';
var SOY_SAUCE='<svg viewBox="0 0 44 64"><path d="M17 3 H27 L29 11 H15 Z" fill="#ef4a4a" stroke="#1b1f3b" stroke-width="2.5" stroke-linejoin="round"/><path d="M18 11 H26 V22 L33 34 V57 Q33 61 29 61 H15 Q11 61 11 57 V34 L18 22 Z" fill="#4a2511" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><rect x="14" y="36" width="16" height="15" rx="2" fill="#ffc81e" stroke="#1b1f3b" stroke-width="2"/></svg>';
var GREEN_GLASS='<svg viewBox="0 0 40 64"><rect x="16" y="3" width="8" height="7" rx="2" fill="#8a5a2b" stroke="#1b1f3b" stroke-width="2.5"/><path d="M16 10 H24 V20 C31 24 33 29 33 35 V57 Q33 61 29 61 H11 Q7 61 7 57 V35 C7 29 9 24 16 20 Z" fill="#38c85a" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><rect x="10" y="34" width="20" height="14" rx="2" fill="#fff3b0" stroke="#1b1f3b" stroke-width="2"/></svg>';
var CLEAR_JAR='<svg viewBox="0 0 48 64"><rect x="12" y="6" width="24" height="6" rx="2.5" fill="#bfe8ff" stroke="#1b1f3b" stroke-width="3"/><path d="M14 12 H34 L38 20 V56 Q38 61 33 61 H15 Q10 61 10 56 V20 Z" fill="#e6f7ff" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><line x1="16" y1="22" x2="16" y2="52" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></svg>';

var FOOD_SCRAPS='<svg viewBox="0 0 64 56"><path d="M12 12 H30 Q23 28 30 44 H12 Q19 28 12 12 Z" fill="#fff3b0" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><path d="M10 12 Q21 6 32 12 Z" fill="#ef4a4a" stroke="#1b1f3b" stroke-width="2.5"/><path d="M10 44 Q21 50 32 44 Z" fill="#ef4a4a" stroke="#1b1f3b" stroke-width="2.5"/><path d="M44 14 C46 28 36 38 30 44 C38 42 46 35 48 26 C50 35 55 41 60 43 C54 34 49 25 48 14 Z" fill="#ffc81e" stroke="#1b1f3b" stroke-width="2.8" stroke-linejoin="round"/></svg>';
var PIZZA_BOX='<svg viewBox="0 0 64 56"><polygon points="14,8 56,8 50,24 8,24" fill="#e5b880" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><polygon points="8,24 50,24 56,48 14,48" fill="#d9a566" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><circle cx="32" cy="36" r="9" fill="#b87b35" opacity=".75"/><circle cx="42" cy="33" r="4" fill="#b87b35" opacity=".7"/><polygon points="24,39 36,33 34,42" fill="#ff8a1f" stroke="#1b1f3b" stroke-width="2"/></svg>';
var FOAM_CUP='<svg viewBox="0 0 54 64"><rect x="7" y="8" width="40" height="8" rx="3" fill="#fff" stroke="#1b1f3b" stroke-width="3"/><path d="M11 16 H43 L38 58 Q37 61 34 61 H20 Q17 61 16 58 Z" fill="#f7f7f7" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><line x1="14" y1="28" x2="40" y2="28" stroke="#d3d9e6" stroke-width="3"/><line x1="15" y1="36" x2="39" y2="36" stroke="#d3d9e6" stroke-width="3"/></svg>';
var USED_TISSUE='<svg viewBox="0 0 64 54"><path d="M14 34 Q8 22 20 16 Q26 6 38 12 Q52 10 54 24 Q60 36 46 44 Q32 50 20 44 Q10 44 14 34 Z" fill="#ffffff" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><path d="M22 22 Q32 28 42 20 M24 35 Q34 30 44 37" fill="none" stroke="#b8c4d9" stroke-width="2.5" stroke-linecap="round"/></svg>';
var USED_NAPKIN='<svg viewBox="0 0 60 56"><polygon points="8,26 32,8 54,28 30,48" fill="#fffdf7" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><polyline points="19,18 41,38" stroke="#d3d9e6" stroke-width="2.5" stroke-linecap="round"/><circle cx="33" cy="25" r="6" fill="#c98a4b" opacity=".65"/><circle cx="26" cy="31" r="3.5" fill="#c98a4b" opacity=".55"/></svg>';
var CERAMIC_PLATE='<svg viewBox="0 0 64 52"><ellipse cx="32" cy="28" rx="28" ry="18" fill="#ffffff" stroke="#1b1f3b" stroke-width="3"/><ellipse cx="32" cy="28" rx="18" ry="11" fill="none" stroke="#5cc4ff" stroke-width="2.5"/><polyline points="38,13 35,21 41,25" fill="none" stroke="#1b1f3b" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
var WRAPPING_PAPER='<svg viewBox="0 0 60 60"><path d="M16 12 H48 L54 48 H22 Z" fill="#ff5ca8" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><rect x="10" y="8" width="12" height="44" rx="5" fill="#ff85c0" stroke="#1b1f3b" stroke-width="3"/><ellipse cx="16" cy="10" rx="5" ry="2.5" fill="#fff3b0" stroke="#1b1f3b" stroke-width="2"/><path d="M34 20 L36 25 L41 27 L36 29 L34 34 L32 29 L27 27 L32 25 Z" fill="#ffe36a"/></svg>';

/* Core 9 items for Normal Quiz Mode */
var ITEMS=[
 {n:"Newspaper",e:"📰",b:"blue",h:"Newspapers are paper – blue bin!"},
 {n:"Cardboard box",e:"📦",b:"blue",h:"Cardboard is paper – blue bin!"},
 {n:"Water bottle",e:WATER,b:"orange",h:"Plastic bottles go in the orange bin!"},
 {n:"Drink can",e:DRINK_CAN,b:"orange",h:"Cans go in the orange bin!"},
 {n:"Shampoo bottle",e:SHAMPOO,b:"orange",h:"Plastic bottles go in the orange bin!"},
 {n:"Glass jar",e:GLASS_JAR,b:"brown",h:"Glass jars go in the brown bin!"},
 {n:"Drinking glass",e:DRINKING_GLASS,b:"brown",h:"Glass goes in the brown bin!"},
 {n:"Styrofoam box",e:FOAM_BOX,b:"black",h:"Styrofoam can’t be recycled – black bin!"},
 {n:"Battery",e:"🔋",b:"black",h:"Batteries aren’t kerbside recyclable – black bin!"}
];

var DIFF={"Drinking glass":2}; // clarity of core items: 1 clear-cut, 2 medium, 3 tricky (default 1)

/* Expanded items used in 60-Second Timed Mode AND Sort It Right */
var EXTRA=[
 /* Blue Bin — Paper */
 {n:"Office paper",e:"📄",b:"blue",d:1,h:"Office paper is recyclable paper – blue bin!"},
 {n:"Magazine",e:"📖",b:"blue",d:1,h:"Magazines are paper – blue bin!"},
 {n:"Paper bag",e:PAPER_BAG,b:"blue",d:1,h:"Clean paper bags are paper – blue bin!"},
 {n:"Envelope",e:"✉️",b:"blue",d:1,h:"Envelopes are paper – blue bin!"},
 {n:"Paper carton",e:PAPER_CARTON,b:"blue",d:2,h:"Clean paper cartons go in the blue bin!"},
 {n:"Book",e:"📚",b:"blue",d:2,h:"Books are paper – blue bin!"},
 {n:"Notebook",e:"📓",b:"blue",d:1,h:"Paper notebooks go in the blue bin!"},
 {n:"Egg carton",e:EGG_CARTON,b:"blue",d:2,h:"Cardboard egg cartons are paper – blue bin!"},
 {n:"Cardboard tube",e:CARDBOARD_TUBE,b:"blue",d:3,h:"Cardboard tubes are paper – blue bin!"},

 /* Orange Bin — Plastic & Aluminium */
 {n:"Soda can",e:SODA_CAN,b:"orange",d:1,h:"Aluminium soda cans go in the orange bin!"},
 {n:"Aluminium foil",e:ALUM_FOIL,b:"orange",d:3,h:"Clean foil is aluminium – orange bin!"},
 {n:"Plastic container",e:PLASTIC_TUB,b:"orange",d:1,h:"Clean plastic food containers go in the orange bin!"},
 {n:"Detergent jug",e:DETERGENT,b:"orange",d:1,h:"Plastic detergent jugs go in the orange bin!"},
 {n:"Aerosol can",e:AEROSOL,b:"orange",d:2,h:"Empty aerosol cans are metal – orange bin!"},
 {n:"Yoghurt tub",e:YOGHURT_TUB,b:"orange",d:2,h:"Plastic tubs go in the orange bin!"},
 {n:"Plastic bag",e:PLASTIC_BAG,b:"orange",d:2,h:"Clean plastic bags go in the orange bin!"},
 {n:"Metal bottle cap",e:BOTTLE_CAP,b:"orange",d:3,h:"Metal caps go in the orange bin!"},

 /* Brown Bin — Glass */
 {n:"Jam jar",e:JAM_JAR,b:"brown",d:1,h:"Glass jars go in the brown bin!"},
 {n:"Sauce glass bottle",e:SAUCE_BOTTLE,b:"brown",d:1,h:"Glass sauce bottles go in the brown bin!"},
 {n:"Soy sauce bottle",e:SOY_SAUCE,b:"brown",d:2,h:"Glass condiment bottles go in the brown bin!"},
 {n:"Green glass bottle",e:GREEN_GLASS,b:"brown",d:1,h:"Colored glass bottles go in the brown bin!"},
 {n:"Clear glass jar",e:CLEAR_JAR,b:"brown",d:2,h:"Clear glass containers go in the brown bin!"},

 /* Black Bin — Non-Recyclable */
 {n:"Food scraps",e:FOOD_SCRAPS,b:"black",d:1,h:"Food scraps can’t go in recycling bins – black bin!"},
 {n:"Greasy pizza box",e:PIZZA_BOX,b:"black",d:3,h:"Grease-soaked pizza boxes can’t be recycled – black bin!"},
 {n:"Styrofoam cup",e:FOAM_CUP,b:"black",d:1,h:"Styrofoam cups can’t be recycled – black bin!"},
 {n:"Used tissue",e:USED_TISSUE,b:"black",d:2,h:"Used tissues are too soiled to recycle – black bin!"},
 {n:"Used napkin",e:USED_NAPKIN,b:"black",d:2,h:"Used paper napkins can’t be recycled – black bin!"},
 {n:"Ceramic plate",e:CERAMIC_PLATE,b:"black",d:3,h:"Ceramics can’t be recycled with glass – black bin!"},
 {n:"Cigarette butt",e:"🚬",b:"black",d:1,h:"Cigarette butts can’t be recycled – black bin!"},
 {n:"Light bulb",e:"💡",b:"black",d:3,h:"Light bulbs aren’t recyclable glass – black bin!"},
 {n:"Shiny wrapping paper",e:WRAPPING_PAPER,b:"black",d:3,h:"Coated wrapping paper can’t be recycled – black bin!"}
];

var POOL=ITEMS.map(function(x){return{n:x.n,e:x.e,b:x.b,h:x.h,d:DIFF[x.n]||1}}).concat(EXTRA);
/* Full varied pool for 60-Second Timed Mode */
var TIMED_ITEMS=POOL.slice();

// Fallback: an item added here without a translations.js entry shows its English name and hint in every language
POOL.forEach(function(x){I18N.ENG["item."+x.n]=I18N.ENG["item."+x.n]||x.n;I18N.ENG["hint."+x.n]=I18N.ENG["hint."+x.n]||x.h});
