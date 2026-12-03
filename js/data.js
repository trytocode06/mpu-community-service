"use strict";
/* Game data: bins and items. Add or edit items here. */
/* ---- data: 4 bins ---- */
var BINS={
 blue:{label:"Paper",icon:"📄",col:"#2f7df6",dark:"#1f5fc7"},
 orange:{label:"Plastic / Aluminium",icon:"🥤",col:"#ff8a1f",dark:"#d46a08"},
 brown:{label:"Glass",icon:"🍾",col:"#8a5a2b",dark:"#654019"},
 black:{label:"Non-recyclable",icon:"🚫",col:"#2d2d35",dark:"#15151b"}
};

/* Custom crisp inline SVGs for items without a distinct emoji */
var WATER='<svg viewBox="0 0 40 64"><rect x="15" y="2" width="10" height="7" rx="2" fill="#2f7df6" stroke="#1b1f3b" stroke-width="2.5"/><path d="M14 9h12v6c6 4 8 8 8 14v28c0 3-2 5-5 5H11c-3 0-5-2-5-5V29c0-6 2-10 8-14z" fill="#bfe8ff" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><rect x="7.5" y="32" width="25" height="14" fill="#2f7df6" opacity=".55"/></svg>';
var PAPER_BAG='<svg viewBox="0 0 56 64"><path d="M18 18 C18 7 38 7 38 18" fill="none" stroke="#1b1f3b" stroke-width="4" stroke-linecap="round"/><path d="M8 18 H48 L52 58 Q52 61 48 61 H8 Q4 61 4 58 Z" fill="#d9a566" stroke="#1b1f3b" stroke-width="3.5" stroke-linejoin="round"/><path d="M14 28 H42" stroke="#b07d42" stroke-width="3" stroke-linecap="round"/></svg>';
var DETERGENT='<svg viewBox="0 0 54 64"><rect x="17" y="4" width="14" height="8" rx="2" fill="#ff8a1f" stroke="#1b1f3b" stroke-width="3"/><path d="M12 12 H36 L44 22 V56 Q44 60 40 60 H10 Q6 60 6 56 V22 Z" fill="#ffd96a" stroke="#1b1f3b" stroke-width="3.5" stroke-linejoin="round"/><path d="M36 22 H46 Q50 22 50 26 V38 Q50 42 46 42 H44" fill="none" stroke="#1b1f3b" stroke-width="3.5" stroke-linejoin="round"/><rect x="13" y="30" width="22" height="16" rx="4" fill="#2f7df6" stroke="#1b1f3b" stroke-width="2.5"/></svg>';
var AEROSOL='<svg viewBox="0 0 44 64"><rect x="18" y="4" width="8" height="6" rx="1.5" fill="#fff" stroke="#1b1f3b" stroke-width="2.5"/><path d="M12 16 Q22 8 32 16 V58 Q32 61 29 61 H15 Q12 61 12 58 Z" fill="#d3d9e6" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><rect x="12" y="26" width="20" height="18" fill="#ef4a4a" stroke="#1b1f3b" stroke-width="2.5"/></svg>';
var PLASTIC_TUB='<svg viewBox="0 0 64 52"><rect x="4" y="10" width="56" height="9" rx="4" fill="#ff8a1f" stroke="#1b1f3b" stroke-width="3"/><path d="M9 19 H55 L50 45 Q49 48 45 48 H19 Q15 48 14 45 Z" fill="#eaf6ff" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><line x1="16" y1="29" x2="48" y2="29" stroke="#8fc2ff" stroke-width="3" stroke-linecap="round"/></svg>';
var GREEN_GLASS='<svg viewBox="0 0 40 64"><rect x="16" y="3" width="8" height="7" rx="2" fill="#8a5a2b" stroke="#1b1f3b" stroke-width="2.5"/><path d="M16 10 H24 V20 C31 24 33 29 33 35 V57 Q33 61 29 61 H11 Q7 61 7 57 V35 C7 29 9 24 16 20 Z" fill="#38c85a" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><rect x="10" y="34" width="20" height="14" rx="2" fill="#fff3b0" stroke="#1b1f3b" stroke-width="2"/></svg>';
var FOAM_CUP='<svg viewBox="0 0 54 64"><rect x="7" y="8" width="40" height="8" rx="3" fill="#fff" stroke="#1b1f3b" stroke-width="3"/><path d="M11 16 H43 L38 58 Q37 61 34 61 H20 Q17 61 16 58 Z" fill="#f7f7f7" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><line x1="14" y1="28" x2="40" y2="28" stroke="#d3d9e6" stroke-width="3"/><line x1="15" y1="36" x2="39" y2="36" stroke="#d3d9e6" stroke-width="3"/></svg>';
var SAUCE_BOTTLE='<svg viewBox="0 0 42 64"><rect x="16" y="3" width="10" height="7" rx="2" fill="#ef4a4a" stroke="#1b1f3b" stroke-width="2.5"/><path d="M17 10 H25 V21 L32 32 V57 Q32 61 28 61 H14 Q10 61 10 57 V32 L17 21 Z" fill="#d93829" stroke="#1b1f3b" stroke-width="3" stroke-linejoin="round"/><rect x="13" y="35" width="16" height="15" rx="2" fill="#fff" stroke="#1b1f3b" stroke-width="2"/></svg>';

/* Core 10 items for Normal Quiz Mode */
var ITEMS=[
 {n:"Newspaper",e:"📰",b:"blue",h:"Newspapers are paper – blue bin!"},
 {n:"Cardboard box",e:"📦",b:"blue",h:"Cardboard is paper – blue bin!"},
 {n:"Water bottle",e:WATER,b:"orange",h:"Plastic bottles go in the orange bin!"},
 {n:"Drink can",e:"🥫",b:"orange",h:"Cans go in the orange bin!"},
 {n:"Shampoo bottle",e:"🧴",b:"orange",h:"Plastic bottles go in the orange bin!"},
 {n:"Glass jar",e:"🫙",b:"brown",h:"Glass jars go in the brown bin!"},
 {n:"Wine bottle",e:"🍷",b:"brown",h:"Glass bottles go in the brown bin!"},
 {n:"Drinking glass",e:"🥛",b:"brown",h:"Glass goes in the brown bin!"},
 {n:"Styrofoam box",e:"🥡",b:"black",h:"Styrofoam can’t be recycled – black bin!"},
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
 {n:"Paper carton",e:"🧃",b:"blue",d:2,h:"Clean paper cartons go in the blue bin!"},
 {n:"Book",e:"📚",b:"blue",d:2,h:"Books are paper – blue bin!"},
 {n:"Notebook",e:"📓",b:"blue",d:1,h:"Paper notebooks go in the blue bin!"},
 {n:"Egg carton",e:"🥚",b:"blue",d:2,h:"Cardboard egg cartons are paper – blue bin!"},
 {n:"Cardboard tube",e:"📜",b:"blue",d:3,h:"Cardboard tubes are paper – blue bin!"},

 /* Orange Bin — Plastic & Aluminium */
 {n:"Soda can",e:"🥤",b:"orange",d:1,h:"Aluminium soda cans go in the orange bin!"},
 {n:"Aluminium foil",e:"🌯",b:"orange",d:3,h:"Clean foil is aluminium – orange bin!"},
 {n:"Plastic container",e:PLASTIC_TUB,b:"orange",d:1,h:"Clean plastic food containers go in the orange bin!"},
 {n:"Detergent jug",e:DETERGENT,b:"orange",d:1,h:"Plastic detergent jugs go in the orange bin!"},
 {n:"Aerosol can",e:AEROSOL,b:"orange",d:2,h:"Empty aerosol cans are metal – orange bin!"},
 {n:"Yoghurt tub",e:"🥣",b:"orange",d:2,h:"Plastic tubs go in the orange bin!"},
 {n:"Plastic bag",e:"🛍️",b:"orange",d:2,h:"Clean plastic bags go in the orange bin!"},
 {n:"Metal bottle cap",e:"🔘",b:"orange",d:3,h:"Metal caps go in the orange bin!"},

 /* Brown Bin — Glass */
 {n:"Jam jar",e:"🍯",b:"brown",d:1,h:"Glass jars go in the brown bin!"},
 {n:"Glass beverage bottle",e:"🍾",b:"brown",d:1,h:"Glass beverage bottles go in the brown bin!"},
 {n:"Sauce glass bottle",e:SAUCE_BOTTLE,b:"brown",d:1,h:"Glass sauce bottles go in the brown bin!"},
 {n:"Soy sauce bottle",e:"🍶",b:"brown",d:2,h:"Glass condiment bottles go in the brown bin!"},
 {n:"Green glass bottle",e:GREEN_GLASS,b:"brown",d:1,h:"Colored glass bottles go in the brown bin!"},
 {n:"Glass medicine bottle",e:"💊",b:"brown",d:3,h:"Glass bottles go in the brown bin!"},
 {n:"Clear glass jar",e:"🏺",b:"brown",d:2,h:"Clear glass containers go in the brown bin!"},

 /* Black Bin — Non-Recyclable */
 {n:"Food scraps",e:"🍌",b:"black",d:1,h:"Food scraps can’t go in recycling bins – black bin!"},
 {n:"Greasy pizza box",e:"🍕",b:"black",d:3,h:"Grease-soaked pizza boxes can’t be recycled – black bin!"},
 {n:"Styrofoam cup",e:FOAM_CUP,b:"black",d:1,h:"Styrofoam cups can’t be recycled – black bin!"},
 {n:"Used tissue",e:"🤧",b:"black",d:2,h:"Used tissues are too soiled to recycle – black bin!"},
 {n:"Used napkin",e:"🧻",b:"black",d:2,h:"Used paper napkins can’t be recycled – black bin!"},
 {n:"Crisp packet",e:"🍟",b:"black",d:2,h:"Foil-lined chip wrappers can’t be recycled – black bin!"},
 {n:"Ceramic plate",e:"🍽️",b:"black",d:3,h:"Ceramics can’t be recycled with glass – black bin!"},
 {n:"Diaper",e:"🧷",b:"black",d:1,h:"Diapers are non-recyclable waste – black bin!"},
 {n:"Cigarette butt",e:"🚬",b:"black",d:1,h:"Cigarette butts can’t be recycled – black bin!"},
 {n:"Light bulb",e:"💡",b:"black",d:3,h:"Light bulbs aren’t recyclable glass – black bin!"},
 {n:"Shiny wrapping paper",e:"🎁",b:"black",d:3,h:"Coated wrapping paper can’t be recycled – black bin!"}
];

var POOL=ITEMS.map(function(x){return{n:x.n,e:x.e,b:x.b,h:x.h,d:DIFF[x.n]||1}}).concat(EXTRA);
/* Full varied pool for 60-Second Timed Mode */
var TIMED_ITEMS=POOL.slice();

// Fallback: an item added here without a translations.js entry shows its English name and hint in every language
POOL.forEach(function(x){I18N.ENG["item."+x.n]=I18N.ENG["item."+x.n]||x.n;I18N.ENG["hint."+x.n]=I18N.ENG["hint."+x.n]||x.h});
