// Deal data for DealHound, Black Friday 2026.
// Every price was read from the named deal source on 28 Nov 2026 (~22:00 WIB).
// Discount % is computed from sale/usual and matches the source's numbers.
// Store links go to the store home page: the roundups we read do not expose
// individual product URLs, so no product deep-link is invented. Each deal
// carries a Source link to the exact article where the price was read.
export const CHECKED_LABEL = "28 Nov 2026, 22:00 WIB";

export const STORES = {
  Amazon: { url: "https://www.amazon.com/" },
  Walmart: { url: "https://www.walmart.com/" },
  "Best Buy": { url: "https://www.bestbuy.com/" },
  Target: { url: "https://www.target.com/" },
  Newegg: { url: "https://www.newegg.com/" },
  eBay: { url: "https://www.ebay.com/" },
};

export const SOURCES = {
  shortcut: { name: "The Shortcut", url: "https://www.theshortcut.com/p/black-friday-deals" },
  benzinga: { name: "Benzinga", url: "https://www.tradingview.com/news/benzinga:4abf2922c094b:0-black-friday-2026-tech-deals-airpods-pro-3-for-149-65-inch-tvs-for-228-and-laptops-under-450-at-major-retailers/" },
  finchannel: { name: "FINCHANNEL", url: "https://finchannel.com/best-black-friday-deals-2026-at-amazon-walmart-ebay-and-more/143251/fashion/2026/11/" },
  popsci: { name: "PopSci", url: "https://www.popsci.com/gear/amazon-black-friday-deals-2026/" },
  inksight: { name: "inksight", url: "https://inksight.us/black-friday-kitchen-deals/" },
  ssbcrack: { name: "SSBCrack", url: "https://news.ssbcrack.com/amazons-black-friday-deals-are-already-live-with-major-discounts-on-apple-dyson-ninja-and-more/" },
  buzzfeed: { name: "BuzzFeed", url: "https://www.buzzfeed.com/maitlandquitmeyer/black-friday-deals-2026?origin=arbfbcw" },
  shark: { name: "FreebieShark", url: "https://www.freebieshark.com/2026/11/freebiesharks-favorite-black-friday-deals-so-far-9.html" },
};

// signal: NEW LOW | STRONG DEAL | ROUTINE | INFLATED
// group: cross-store comparison key (same product at several stores)
export const DEALS = [
  { id: "app3-amz", name: "Apple AirPods Pro 3", category: "Audio", store: "Amazon", sale: 149.00, usual: 249.00, signal: "NEW LOW", evidence: "Lowest price yet; same $149 at 4 stores.", source: "shortcut", group: "airpods-pro-3" },
  { id: "app3-wmt", name: "Apple AirPods Pro 3", category: "Audio", store: "Walmart", sale: 149.00, usual: 249.00, signal: "NEW LOW", evidence: "Lowest price yet; same $149 at 4 stores.", source: "shortcut", group: "airpods-pro-3" },
  { id: "app3-tgt", name: "Apple AirPods Pro 3", category: "Audio", store: "Target", sale: 149.99, usual: 249.99, signal: "NEW LOW", evidence: "Lowest price yet; same $149 at 4 stores.", source: "shortcut", group: "airpods-pro-3" },
  { id: "app3-bby", name: "Apple AirPods Pro 3", category: "Audio", store: "Best Buy", sale: 149.00, usual: 249.00, signal: "NEW LOW", evidence: "Lowest price yet; same $149 at 4 stores.", source: "shortcut", group: "airpods-pro-3" },
  { id: "xm5-bby", name: "Sony WH-1000XM5 noise-canceling headphones", category: "Audio", store: "Best Buy", sale: 169.99, usual: 398.00, signal: "STRONG DEAL", evidence: "$229 off flagship noise-canceling headphones.", source: "shortcut", group: null },
  { id: "xm6-amz", name: "Sony WH-1000XM6 noise-canceling headphones", category: "Audio", store: "Amazon", sale: 348.00, usual: 459.99, signal: "NEW LOW", evidence: "Brand-new best price ever.", source: "buzzfeed", group: null },
  { id: "bose-tgt", name: "Bose QuietComfort Headphones", category: "Audio", store: "Target", sale: 169.99, usual: 359.99, signal: "STRONG DEAL", evidence: "$190 off; an earlier 18 Nov check had them at $199 in selected colors.", source: "benzinga", group: null },
  { id: "beatspro-wmt", name: "Beats Studio Pro wireless over-ear headphones", category: "Audio", store: "Walmart", sale: 99.00, usual: 299.00, signal: "STRONG DEAL", evidence: "$200 off; deepest percentage cut in audio.", source: "shortcut", group: null },
  { id: "his98-bby", name: "Hisense 98-inch QD5 4K Fire TV (2026)", category: "TVs", store: "Best Buy", sale: 799.99, usual: 2499.99, signal: "STRONG DEAL", evidence: "Doorbuster; discount vs the retailer's $2,499.99 list. Ends 28 Nov, limited quantities.", source: "shortcut", group: null },
  { id: "lgc6-bby", name: "LG 65-inch C6 OLED TV", category: "TVs", store: "Best Buy", sale: 1399.99, usual: 2699.99, signal: "STRONG DEAL", evidence: "$1,300 off an OLED; discount vs the retailer's list.", source: "shortcut", group: null },
  { id: "tcl65-bby", name: "TCL 65-inch S4CF 4K TV with Fire TV", category: "TVs", store: "Best Buy", sale: 229.99, usual: 469.99, signal: "STRONG DEAL", evidence: "$240 off; 4K with Fire TV built in.", source: "finchannel", group: null },
  { id: "his65-wmt", name: "Hisense 65-inch H5R1 4K Roku TV", category: "TVs", store: "Walmart", sale: 228.00, usual: 398.00, signal: "STRONG DEAL", evidence: "$170 off a 65-inch 4K set.", source: "benzinga", group: null },
  { id: "onn43-wmt", name: "onn 43-inch 1080p Smart TV", category: "TVs", store: "Walmart", sale: 89.00, usual: 178.00, signal: "STRONG DEAL", evidence: "Half price; the cheapest big-screen TV here.", source: "shortcut", group: null },
  { id: "s26u-amz", name: "Samsung Galaxy S26 Ultra 256GB", category: "Phones", store: "Amazon", sale: 949.99, usual: 1399.99, signal: "STRONG DEAL", evidence: "$450 off the flagship phone.", source: "shortcut", group: null },
  { id: "s26fe-bby", name: "Samsung Galaxy S26 FE", category: "Phones", store: "Best Buy", sale: 499.99, usual: 699.99, signal: "STRONG DEAL", evidence: "$200 off.", source: "benzinga", group: null },
  { id: "omni-bby", name: "HP OmniBook 5 14-inch OLED touchscreen laptop", category: "Computers", store: "Best Buy", sale: 449.99, usual: 799.99, signal: "STRONG DEAL", evidence: "$350 off an OLED laptop.", source: "benzinga", group: null },
  { id: "mba-bby", name: "Apple MacBook Air 13-inch (M5)", category: "Computers", store: "Best Buy", sale: 1049.00, usual: 1299.00, signal: "ROUTINE", evidence: "$250 off, but $1,049 was already the early-sale price.", source: "benzinga", group: null },
  { id: "neo-amz", name: "Apple MacBook Neo 256GB", category: "Computers", store: "Amazon", sale: 599.99, usual: 699.99, signal: "ROUTINE", evidence: "Only $100 off; Target lists the same laptop at $649.99.", source: "benzinga", group: "macbook-neo" },
  { id: "neo-tgt", name: "Apple MacBook Neo 256GB", category: "Computers", store: "Target", sale: 649.99, usual: 699.99, signal: "ROUTINE", evidence: "Same laptop is $599.99 at Amazon — $50 more here.", source: "shortcut", group: "macbook-neo" },
  { id: "ipad-tgt", name: "Apple iPad (A16)", category: "Computers", store: "Target", sale: 379.99, usual: 449.99, signal: "ROUTINE", evidence: "$70 off; modest for an iPad.", source: "shortcut", group: null },
  { id: "kpw-amz", name: "Amazon Kindle Paperwhite", category: "Computers", store: "Amazon", sale: 129.99, usual: 199.99, signal: "STRONG DEAL", evidence: "$70 off; the same price at Target.", source: "benzinga", group: null },
  { id: "kc-amz", name: "Amazon Kindle Colorsoft (2024)", category: "Computers", store: "Amazon", sale: 169.99, usual: 289.99, signal: "STRONG DEAL", evidence: "$120 off the color e-reader.", source: "finchannel", group: null },
  { id: "z890-new", name: "Gigabyte Z890 Aorus Master motherboard", category: "Computers", store: "Newegg", sale: 289.99, usual: 499.99, signal: "STRONG DEAL", evidence: "$210 off a high-end board.", source: "benzinga", group: null },
  { id: "sw2-wmt", name: "Nintendo Switch 2 + Mario Kart World bundle", category: "Gaming", store: "Walmart", sale: 499.00, usual: 549.99, signal: "ROUTINE", evidence: "Only $50 off the bundle; the deal is mostly availability.", source: "shortcut", group: "switch2-bundle" },
  { id: "sw2-tgt", name: "Nintendo Switch 2 + Mario Kart World bundle", category: "Gaming", store: "Target", sale: 499.99, usual: 549.99, signal: "ROUTINE", evidence: "Same bundle, $0.99 more than Walmart.", source: "shortcut", group: "switch2-bundle" },
  { id: "nba2k-tgt", name: "NBA 2K27 (PlayStation 5)", category: "Gaming", store: "Target", sale: 29.99, usual: 67.99, signal: "STRONG DEAL", evidence: "$38 off a new release.", source: "benzinga", group: null },
  { id: "fts-amz", name: "Amazon Fire TV Stick 4K", category: "Smart Home", store: "Amazon", sale: 19.99, usual: 59.99, signal: "NEW LOW", evidence: "Lowest price; $40 off.", source: "shortcut", group: null },
  { id: "echo-amz", name: "Amazon Echo Studio", category: "Smart Home", store: "Amazon", sale: 159.99, usual: 219.99, signal: "STRONG DEAL", evidence: "$60 off.", source: "shortcut", group: null },
  { id: "ninjaaf-amz", name: "Ninja Air Fryer XL", category: "Kitchen", store: "Amazon", sale: 89.99, usual: 179.99, signal: "STRONG DEAL", evidence: "Half price.", source: "popsci", group: null },
  { id: "ninjaflip-amz", name: "Ninja Flip Toaster Oven and Air Fryer (SP151)", category: "Kitchen", store: "Amazon", sale: 140.00, usual: 249.99, signal: "STRONG DEAL", evidence: "$110 off; matches the lowest price this year.", source: "inksight", group: null },
  { id: "kaart-amz", name: "KitchenAid Artisan 5-quart Tilt-Head Stand Mixer", category: "Kitchen", store: "Amazon", sale: 349.00, usual: 499.99, signal: "STRONG DEAL", evidence: "$151 off the classic mixer.", source: "popsci", group: null },
  { id: "kacls-amz", name: "KitchenAid Classic 4.5-quart Tilt-Head Stand Mixer", category: "Kitchen", store: "Amazon", sale: 279.99, usual: 399.99, signal: "STRONG DEAL", evidence: "$120 off.", source: "popsci", group: null },
  { id: "keurig-amz", name: "Keurig K-Duo Hot and Iced Coffee Maker", category: "Kitchen", store: "Amazon", sale: 130.00, usual: 219.99, signal: "STRONG DEAL", evidence: "$90 off.", source: "inksight", group: null },
  { id: "breville-amz", name: "Breville Barista Express espresso machine", category: "Kitchen", store: "Amazon", sale: 494.95, usual: 699.95, signal: "STRONG DEAL", evidence: "$205 off.", source: "popsci", group: null },
  { id: "ipot-amz", name: "Instant Pot Duo 6 Qt 7-in-1", category: "Kitchen", store: "Amazon", sale: 59.99, usual: 109.99, signal: "STRONG DEAL", evidence: "$50 off.", source: "shark", group: null },
  { id: "vitamix-amz", name: "Vitamix Propel 750 blender", category: "Kitchen", store: "Amazon", sale: 359.95, usual: 629.95, signal: "NEW LOW", evidence: "Lowest price of the year; $5 better than either Prime Day deal.", source: "buzzfeed", group: null },
  { id: "v9-amz", name: "Dyson V9 Motorbar cordless vacuum", category: "Vacuums", store: "Amazon", sale: 269.99, usual: 599.99, signal: "NEW LOW", evidence: "Lowest price since launch; Dyson's own store lists about the same.", source: "popsci", group: "dyson-v9" },
  { id: "v9-tgt", name: "Dyson V9 Motorbar cordless vacuum", category: "Vacuums", store: "Target", sale: 269.99, usual: 599.99, signal: "NEW LOW", evidence: "Same $269.99 as Amazon.", source: "finchannel", group: "dyson-v9" },
  { id: "sharkpd-amz", name: "Shark PowerDetect NeverTouch robot vacuum and mop", category: "Vacuums", store: "Amazon", sale: 349.99, usual: 899.99, signal: "STRONG DEAL", evidence: "$550 off.", source: "popsci", group: null },
  { id: "sharknav-amz", name: "Shark Navigator Lift-Away upright vacuum", category: "Vacuums", store: "Amazon", sale: 169.99, usual: 299.99, signal: "STRONG DEAL", evidence: "$130 off.", source: "popsci", group: null },
  { id: "sharkai-amz", name: "Shark AI Ultra robot vacuum, self-empty base", category: "Vacuums", store: "Amazon", sale: 259.99, usual: 549.99, signal: "STRONG DEAL", evidence: "$290 off.", source: "inksight", group: null },
  { id: "roomba-amz", name: "iRobot Roomba Max 875 robot vacuum and mop", category: "Vacuums", store: "Amazon", sale: 799.00, usual: 1199.99, signal: "STRONG DEAL", evidence: "$401 off the flagship Roomba.", source: "popsci", group: null },
  { id: "lego-sw-amz", name: "LEGO Star Wars Imperial Lambda-Class Shuttle", category: "Toys", store: "Amazon", sale: 97.99, usual: 139.99, signal: "STRONG DEAL", evidence: "$42 off.", source: "shark", group: null },
  { id: "lego-bb-amz", name: "LEGO Icons Transformers Bumblebee", category: "Toys", store: "Amazon", sale: 62.99, usual: 89.99, signal: "STRONG DEAL", evidence: "$27 off.", source: "shark", group: null },
  { id: "lego-th-amz", name: "LEGO Harry Potter Thestral Family", category: "Toys", store: "Amazon", sale: 41.99, usual: 69.99, signal: "STRONG DEAL", evidence: "$28 off.", source: "shark", group: null },
  { id: "airwrap-amz", name: "Dyson Airwrap i.d. multi-styler", category: "Beauty", store: "Amazon", sale: 499.99, usual: 709.99, signal: "STRONG DEAL", evidence: "$210 off.", source: "popsci", group: null },
  { id: "flexstyle-amz", name: "Shark FlexStyle air styler", category: "Beauty", store: "Amazon", sale: 229.99, usual: 369.99, signal: "STRONG DEAL", evidence: "$140 off.", source: "popsci", group: null },
  { id: "crocs-ebay", name: "Crocs Classic Confetti clogs (adult)", category: "Fashion", store: "eBay", sale: 22.00, usual: 54.99, signal: "STRONG DEAL", evidence: "Official Crocs storefront on eBay; $33 off.", source: "finchannel", group: null },
];

export function discountPct(deal) {
  return Math.round(((deal.usual - deal.sale) / deal.usual) * 100);
}

export function savedAmount(deal) {
  return deal.usual - deal.sale;
}

export function money(n) {
  const parts = n.toFixed(2).replace(/\.00$/, "").split(".");
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return "$" + parts.join(".");
}
