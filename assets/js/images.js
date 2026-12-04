/* ============================================================
   IMAGE PATHS -- Edit all your image paths here in one place.
   The page will automatically apply them everywhere they appear.

   HOW TO USE:
   - Fill in the path next to each name, e.g:
       'Parnell': 'https://assets.modded-evolve.com/images/thumbnails/thumb_parnell.png'
   - Leave as '' to keep the placeholder
   - Paths are relative to mod-site.html
   ============================================================ */
const PORTRAIT_TWEAKS = {
  // scale = zoom, tx = shift left(-)/right(+) in px, ty = shift up(-)/down(+) in px
  Markov: { scale: 1.3, tx: 0 },
  Parnell: { scale: 1.2, tx: 20 },
  Lennox: { scale: 1.1, tx: 0 },
  "Blitz Markov": { scale: 1.3, tx: 0 },
  Maggie: { scale: 1.25, tx: -15 },
  Abe: { scale: 1.4, tx: -15 },
  Crow: { scale: 1.1, tx: 0 },
  Jack: { scale: 1.1, tx: 0 },
  Val: { scale: 1.5, tx: 0 },
  Lazarus: { scale: 0.85, tx: 0 },
  Slim: { scale: 1.3, tx: 0 },
  Emet: { scale: 1.3, tx: 0 },
  Bucket: { scale: 1.2, tx: 0 },
  Cabot: { scale: 1.45, tx: 0 },
  Hank: { scale: 1.0, tx: 0 },
  "Tech Sgt. Hank": { scale: 1.2, tx: 0 },
  Griffin: { scale: 0.9, tx: 0 },
  "Rogue Val": { scale: 0.95, tx: 0 },
  Goliath: { scale: 1.3, tx: 15 },
  "Meteor Goliath": { scale: 1.09, tx: -10 },
  Wraith: { scale: 1.08, tx: -6, ty: -15 },
  Gorgon: { scale: 1.0, tx: -10 },
  Torvald: { scale: 1.4, tx: 0 },
  "Elder Kraken": { scale: 1.4, tx: 30 },
};

/* Per-card portrait placement on the Characters page: s = scale, x/y = shift in % of the image size.
   Edited in the browser with ?portrait=1 (tools/serve.py saves it here). */
/* CARD_PORTRAIT_TWEAKS START */
const CARD_PORTRAIT_TWEAKS = {};
/* CARD_PORTRAIT_TWEAKS END */
/* CARD_ICON_TWEAKS START */
const CARD_ICON_TWEAKS = {};
/* CARD_ICON_TWEAKS END */
/* Per-skin placement of the big portrait: key is "<Card> -- <Skin>", s = scale, x/y = shift in % of the image.
   Edited in the browser with ?skinpos=1 (tools/serve.py saves it here). */
/* CARD_SKIN_TWEAKS START */
const CARD_SKIN_TWEAKS = {
  "Abe -- Arctic Camo (weapon)": { s: 1.0, x: 15.62, y: 5.19 },
  "Abe -- Blood Eagle (weapon)": { s: 1.0, x: 15.62, y: 5.37 },
  "Abe -- Bushman (weapon)": { s: 1.0, x: 15.42, y: 5.56 },
  "Abe -- Elite (weapon)": { s: 1.0, x: 15.42, y: 5.37 },
  "Abe -- Infinity (weapon)": { s: 1.0, x: 15.62, y: 5.56 },
  "Abe -- Man Eater (weapon)": { s: 1.0, x: 15.62, y: 5.56 },
  "Abe -- Monarch (weapon)": { s: 1.0, x: 15.62, y: 5.56 },
  "Abe -- Night Hunter (weapon)": { s: 1.0, x: 15.62, y: 5.37 },
  "Abe -- Plaid (weapon)": { s: 1.0, x: 15.42, y: 5.37 },
  "Abe -- Predator (weapon)": { s: 1.0, x: 15.62, y: 5.56 },
  "Abe -- Union Jack (weapon)": { s: 1.0, x: 15.62, y: 5.56 },
  "Abe -- Valkyrie (weapon)": { s: 1.0, x: 15.62, y: 5.56 },
  "Abe -- Victory (weapon)": { s: 1.0, x: 15.62, y: 5.56 },
  "Battle Cabot -- Arctic Camo (weapon)": { s: 1.0, x: 15.21, y: 5.74 },
  "Battle Cabot -- Elite (weapon)": { s: 1.0, x: 14.79, y: 5.56 },
  "Battle Cabot -- Infinity (weapon)": { s: 1.0, x: 14.79, y: 5.56 },
  "Battle Cabot -- Leviathan (weapon)": { s: 1.0, x: 14.79, y: 5.56 },
  "Battle Cabot -- Night Hunter (weapon)": { s: 1.0, x: 14.79, y: 5.56 },
  "Battle Cabot -- Nordita (weapon)": { s: 1.0, x: 14.79, y: 5.56 },
  "Battle Cabot -- Predator (weapon)": { s: 1.0, x: 14.58, y: 5.74 },
  "Battle Cabot -- Tempest (weapon)": { s: 1.0, x: 14.79, y: 5.56 },
  "Battle Cabot -- Union Jack (weapon)": { s: 1.0, x: 14.79, y: 5.56 },
  "Battle Cabot -- Victory (weapon)": { s: 1.0, x: 14.79, y: 5.56 },
  "Behemoth -- Amethyst (weapon)": { s: 0.812, x: -0.15, y: 0.12 },
  "Behemoth -- Blood Rock (weapon)": { s: 0.837, x: 1.02, y: 1.56 },
  "Behemoth -- Elite (weapon)": { s: 0.816, x: 0.04, y: 0.23 },
  "Behemoth -- Glacial (weapon)": { s: 0.814, x: 0.07, y: 0.16 },
  "Behemoth -- Gold (weapon)": { s: 0.818, x: 0.26, y: 0.35 },
  "Behemoth -- Jade (weapon)": { s: 0.816, x: -0.22, y: 0.23 },
  "Behemoth -- Moonstone (weapon)": { s: 0.814, x: 0.11, y: 0.16 },
  "Behemoth -- Prime (weapon)": { s: 0.811, x: 0.11, y: 0.16 },
  "Behemoth -- Sandstone (weapon)": { s: 0.816, x: 0.04, y: 0.23 },
  "Blitz Markov -- Arctic Camo (weapon)": { s: 1.0, x: 14.17, y: 4.63 },
  "Blitz Markov -- Dragonscale (weapon)": { s: 1.0, x: 14.17, y: 4.07 },
  "Blitz Markov -- Elite (weapon)": { s: 1.0, x: 14.38, y: 4.63 },
  "Blitz Markov -- Exterminator (weapon)": { s: 1.0, x: 13.75, y: 4.07 },
  "Blitz Markov -- Infinity (weapon)": { s: 1.0, x: 14.17, y: 4.07 },
  "Blitz Markov -- Monarch (weapon)": { s: 1.0, x: 14.17, y: 4.44 },
  "Blitz Markov -- Night Hunter (weapon)": { s: 1.0, x: 13.96, y: 4.07 },
  "Blitz Markov -- Predator (weapon)": { s: 1.0, x: 14.17, y: 4.26 },
  "Blitz Markov -- Ragnarok (weapon)": { s: 1.0, x: 14.17, y: 4.63 },
  "Blitz Markov -- Sword (weapon)": { s: 1.0, x: 14.17, y: 4.44 },
  "Blitz Markov -- Union Jack (weapon)": { s: 1.0, x: 14.38, y: 4.07 },
  "Blitz Markov -- Victory (weapon)": { s: 1.0, x: 13.96, y: 4.07 },
  "Bucket -- Arctic Camo (weapon)": { s: 1.0, x: 14.38, y: 5.74 },
  "Bucket -- Bucketfall (weapon)": { s: 1.0, x: 14.38, y: 5.74 },
  "Bucket -- Elite (weapon)": { s: 1.0, x: 14.17, y: 5.93 },
  "Bucket -- Infinity (weapon)": { s: 1.0, x: 14.17, y: 5.74 },
  "Bucket -- Leviathan (weapon)": { s: 1.0, x: 14.17, y: 5.93 },
  "Bucket -- Night Hunter (weapon)": { s: 1.0, x: 14.17, y: 5.74 },
  "Bucket -- Nordita (weapon)": { s: 1.0, x: 14.38, y: 5.37 },
  "Bucket -- Predator (weapon)": { s: 1.0, x: 14.38, y: 5.74 },
  "Bucket -- Tempest (weapon)": { s: 1.0, x: 14.38, y: 5.74 },
  "Bucket -- Union Jack (weapon)": { s: 1.0, x: 14.17, y: 5.74 },
  "Bucket -- Victory (weapon)": { s: 1.0, x: 14.38, y: 5.74 },
  "Cabot -- Arctic Camo (weapon)": { s: 1.0, x: 15.21, y: 5.74 },
  "Cabot -- Elite (weapon)": { s: 1.0, x: 14.79, y: 5.56 },
  "Cabot -- Infinity (weapon)": { s: 1.0, x: 14.79, y: 5.56 },
  "Cabot -- Leviathan (weapon)": { s: 1.0, x: 14.79, y: 5.56 },
  "Cabot -- Night Hunter (weapon)": { s: 1.0, x: 14.79, y: 5.56 },
  "Cabot -- Nordita (weapon)": { s: 1.0, x: 14.79, y: 5.56 },
  "Cabot -- Predator (weapon)": { s: 1.0, x: 14.58, y: 5.74 },
  "Cabot -- Tempest (weapon)": { s: 1.0, x: 14.79, y: 5.56 },
  "Cabot -- Union Jack (weapon)": { s: 1.0, x: 14.79, y: 5.56 },
  "Cabot -- Victory (weapon)": { s: 1.0, x: 14.79, y: 5.56 },
  "Caira -- Arctic Camo (weapon)": { s: 1.0, x: 14.38, y: 3.89 },
  "Caira -- Elite (weapon)": { s: 1.0, x: 14.38, y: 3.89 },
  "Caira -- Infinity (weapon)": { s: 1.0, x: 14.38, y: 3.89 },
  "Caira -- Monarch (weapon)": { s: 1.0, x: 14.17, y: 3.89 },
  "Caira -- Night Hunter (weapon)": { s: 1.0, x: 14.38, y: 3.7 },
  "Caira -- Phoenix (weapon)": { s: 1.0, x: 14.17, y: 3.89 },
  "Caira -- Predator (weapon)": { s: 1.0, x: 14.38, y: 3.89 },
  "Caira -- Savior (weapon)": { s: 1.0, x: 14.38, y: 3.89 },
  "Caira -- Union Jack (weapon)": { s: 1.0, x: 14.38, y: 3.89 },
  "Caira -- Valkyrie (weapon)": { s: 1.0, x: 14.38, y: 4.07 },
  "Caira -- Victory (weapon)": { s: 1.0, x: 14.38, y: 3.89 },
  "Crow -- Arctic (weapon)": { s: 1.0, x: 15.21, y: 6.85 },
  "Crow -- Blood Eagle (weapon)": { s: 0.883, x: 5.15, y: -6.05 },
  "Crow -- Elite (weapon)": { s: 1.0, x: 15.21, y: 5.93 },
  "Crow -- Gold (weapon)": { s: 1.0, x: 15.21, y: 5.93 },
  "Crow -- Predator (weapon)": { s: 1.0, x: 15.21, y: 6.11 },
  "Crow -- Union Jack (weapon)": { s: 1.0, x: 15.21, y: 5.93 },
  "Elder Kraken -- Elite (weapon)": { s: 0.811, x: -0.0, y: 0.07 },
  "Elder Kraken -- Prime (weapon)": { s: 0.812, x: -0.0, y: 0.18 },
  "Electro Griffin -- Arctic Camo (weapon)": { s: 1.0, x: 15.0, y: 4.44 },
  "Electro Griffin -- Blood Eagle (weapon)": { s: 1.0, x: 15.0, y: 4.44 },
  "Electro Griffin -- Bushman (weapon)": { s: 1.0, x: 15.0, y: 4.44 },
  "Electro Griffin -- Elite (weapon)": { s: 1.0, x: 15.0, y: 4.26 },
  "Electro Griffin -- Infinity (weapon)": { s: 1.0, x: 14.79, y: 4.26 },
  "Electro Griffin -- Man Eater (weapon)": { s: 1.0, x: 15.0, y: 4.63 },
  "Electro Griffin -- Monarch (weapon)": { s: 1.0, x: 14.79, y: 4.26 },
  "Electro Griffin -- Night Hunter (weapon)": { s: 1.0, x: 14.79, y: 4.26 },
  "Electro Griffin -- Predator (weapon)": { s: 1.0, x: 14.79, y: 4.07 },
  "Electro Griffin -- Toy (weapon)": { s: 1.0, x: 14.79, y: 4.26 },
  "Electro Griffin -- Union Jack (weapon)": { s: 1.0, x: 14.79, y: 4.26 },
  "Electro Griffin -- Valkyrie (weapon)": { s: 1.0, x: 14.79, y: 4.07 },
  "Electro Griffin -- Victory (weapon)": { s: 1.0, x: 14.79, y: 4.26 },
  "Electro Griffin -- Wood (weapon)": { s: 1.0, x: 14.79, y: 4.26 },
  "Emet -- Elite (weapon)": { s: 1.0, x: 12.5, y: 6.11 },
  "Emet -- Gold (weapon)": { s: 1.0, x: 12.5, y: 6.85 },
  "Emet -- Valkyrie (weapon)": { s: 1.0, x: 12.5, y: 6.11 },
  "Emet -- Victory (weapon)": { s: 1.0, x: 12.5, y: 6.11 },
  "Glacial Behemoth -- Elite (weapon)": { s: 0.811, x: 0.31, y: 0.11 },
  "Glacial Behemoth -- Prime (weapon)": { s: 0.811, x: 0.31, y: 0.11 },
  "Goliath -- Bog (weapon)": { s: 0.815, x: 0.08, y: -0.08 },
  "Goliath -- Carnivore (weapon)": { s: 0.814, x: 0.12, y: -0.15 },
  "Goliath -- Clownfish (weapon)": { s: 0.815, x: 0.12, y: -0.12 },
  "Goliath -- Cosmic (weapon)": { s: 0.815, x: 0.08, y: 0.27 },
  "Goliath -- Digital Camo (weapon)": { s: 0.815, x: 0.08, y: 0.27 },
  "Goliath -- Elite (weapon)": { s: 0.81, x: -0.0, y: -0.0 },
  "Goliath -- Frostbite (weapon)": { s: 0.816, x: 0.12, y: 0.12 },
  "Goliath -- Magma (weapon)": { s: 0.813, x: -0.0, y: 0.12 },
  "Goliath -- Platinum (weapon)": { s: 0.813, x: 0.04, y: 0.04 },
  "Goliath -- Poison Frog (weapon)": { s: 0.815, x: 0.08, y: 0.19 },
  "Goliath -- Prime (weapon)": { s: 0.815, x: 0.08, y: -0.08 },
  "Goliath -- Red Panda (weapon)": { s: 0.819, x: -0.83, y: 0.12 },
  "Goliath -- Savage (weapon)": { s: 0.814, x: 0.04, y: -0.15 },
  "Goliath -- Taurus (weapon)": { s: 0.814, x: 0.04, y: 0.04 },
  "Goliath -- Tiger (weapon)": { s: 0.813, x: 0.04, y: 0.19 },
  "Goliath -- Turtle Rock Gold (weapon)": { s: 0.813, x: 0.04, y: -0.15 },
  "Goliath -- Voodoo (weapon)": { s: 0.811, x: -0.08, y: 0.04 },
  "Goliath -- Wendigo (weapon)": { s: 0.811, x: 0.08, y: 0.04 },
  "Goliath -- White Tiger (weapon)": { s: 0.813, x: -0.0, y: -0.04 },
  "Gorgon -- Elite (weapon)": { s: 0.813, x: 0.26, y: 0.15 },
  "Gorgon -- Gold (weapon)": { s: 0.812, x: 0.03, y: 0.19 },
  "Gorgon -- Prime (weapon)": { s: 0.811, x: -0.0, y: 0.22 },
  "Gorgon -- Scarab (weapon)": { s: 0.815, x: 0.16, y: 0.23 },
  "Gorgon -- Scarlet (weapon)": { s: 0.813, x: -0.42, y: 0.15 },
  "Gorgon -- Voodoo (weapon)": { s: 0.811, x: 0.03, y: 0.07 },
  "Gorgon -- Zola (weapon)": { s: 0.816, x: 0.2, y: 0.3 },
  "Griffin -- Arctic Camo (weapon)": { s: 1.0, x: 15.0, y: 4.44 },
  "Griffin -- Blood Eagle (weapon)": { s: 1.0, x: 15.0, y: 4.44 },
  "Griffin -- Bushman (weapon)": { s: 1.0, x: 15.0, y: 4.44 },
  "Griffin -- Elite (weapon)": { s: 1.0, x: 15.0, y: 4.26 },
  "Griffin -- Infinity (weapon)": { s: 1.0, x: 14.79, y: 4.26 },
  "Griffin -- Man Eater (weapon)": { s: 1.0, x: 15.0, y: 4.63 },
  "Griffin -- Monarch (weapon)": { s: 1.0, x: 14.79, y: 4.26 },
  "Griffin -- Night Hunter (weapon)": { s: 1.0, x: 14.79, y: 4.26 },
  "Griffin -- Predator (weapon)": { s: 1.0, x: 14.79, y: 4.07 },
  "Griffin -- Toy (weapon)": { s: 1.0, x: 14.79, y: 4.26 },
  "Griffin -- Union Jack (weapon)": { s: 1.0, x: 14.79, y: 4.26 },
  "Griffin -- Valkyrie (weapon)": { s: 1.0, x: 14.79, y: 4.07 },
  "Griffin -- Victory (weapon)": { s: 1.0, x: 14.79, y: 4.26 },
  "Griffin -- Wood (weapon)": { s: 1.0, x: 14.79, y: 4.26 },
  "Hank -- Arctic Camo (weapon)": { s: 1.0, x: 15.42, y: 5.37 },
  "Hank -- Elite (weapon)": { s: 1.0, x: 15.62, y: 5.19 },
  "Hank -- Exterminator (weapon)": { s: 1.0, x: 15.42, y: 5.0 },
  "Hank -- Infinity (weapon)": { s: 1.0, x: 15.62, y: 5.19 },
  "Hank -- Leviathan (weapon)": { s: 1.0, x: 15.62, y: 5.19 },
  "Hank -- Night Hunter (weapon)": { s: 1.0, x: 15.62, y: 5.19 },
  "Hank -- Nordita (weapon)": { s: 1.0, x: 15.62, y: 5.19 },
  "Hank -- Predator (weapon)": { s: 1.0, x: 15.62, y: 5.19 },
  "Hank -- Tempest (weapon)": { s: 1.0, x: 15.62, y: 5.19 },
  "Hank -- Union Jack (weapon)": { s: 1.0, x: 15.62, y: 5.19 },
  "Hank -- Victory (weapon)": { s: 1.0, x: 15.62, y: 5.19 },
  "Hyde -- Arctic Camo (weapon)": { s: 1.0, x: 13.33, y: 4.81 },
  "Hyde -- Dragonscale (weapon)": { s: 1.0, x: 13.12, y: 4.63 },
  "Hyde -- Elite (weapon)": { s: 1.0, x: 13.12, y: 4.63 },
  "Hyde -- Infinity (weapon)": { s: 1.0, x: 13.33, y: 4.63 },
  "Hyde -- Monarch (weapon)": { s: 1.0, x: 13.33, y: 4.81 },
  "Hyde -- Night Hunter (weapon)": { s: 1.0, x: 13.33, y: 4.63 },
  "Hyde -- Predator (weapon)": { s: 1.0, x: 13.33, y: 4.63 },
  "Hyde -- Ragnarok (weapon)": { s: 1.0, x: 13.12, y: 4.63 },
  "Hyde -- Sword (weapon)": { s: 1.0, x: 13.33, y: 4.81 },
  "Hyde -- Union Jack (weapon)": { s: 1.0, x: 13.33, y: 4.63 },
  "Hyde -- Victory (weapon)": { s: 1.0, x: 13.33, y: 4.63 },
  "Jack -- Elite (weapon)": { s: 1.0, x: 12.92, y: 6.48 },
  "Jack -- Union Jack (weapon)": { s: 1.0, x: 12.92, y: 6.3 },
  "Jack -- Victory (weapon)": { s: 1.0, x: 12.92, y: 6.3 },
  "Kala -- Elite (weapon)": { s: 1.0, x: 15.21, y: 5.0 },
  "Kala -- Gold (weapon)": { s: 1.0, x: 15.21, y: 5.0 },
  "Kala -- Jellyfish (weapon)": { s: 1.0, x: 15.21, y: 5.19 },
  "Kala -- Victory (weapon)": { s: 1.0, x: 15.21, y: 5.19 },
  "Kraken -- Bog (weapon)": { s: 0.811, x: 0.13, y: 0.07 },
  "Kraken -- Calypso (weapon)": { s: 0.808, x: -0.0, y: 0.18 },
  "Kraken -- Carnivore (weapon)": { s: 0.808, x: -0.0, y: 0.11 },
  "Kraken -- Cosmic (weapon)": { s: 0.808, x: -0.0, y: 0.11 },
  "Kraken -- Elite (weapon)": { s: 0.808, x: -0.0, y: 0.07 },
  "Kraken -- Frostbite (weapon)": { s: 0.811, x: 0.13, y: 0.07 },
  "Kraken -- Gold (weapon)": { s: 0.811, x: 0.13, y: 0.15 },
  "Kraken -- Magma (weapon)": { s: 0.808, x: -0.0, y: -0.0 },
  "Kraken -- Neptune (weapon)": { s: 0.808, x: -0.0, y: 0.18 },
  "Kraken -- Prime (weapon)": { s: 0.808, x: -0.0, y: 0.25 },
  "Kraken -- Savage (weapon)": { s: 0.811, x: 0.13, y: -0.04 },
  "Kraken -- Voodoo (weapon)": { s: 0.808, x: -0.0, y: -0.15 },
  "Kraken -- Wendigo (weapon)": { s: 0.811, x: 0.13, y: 0.07 },
  "Lazarus -- Arctic Camo (weapon)": { s: 1.0, x: 15.83, y: 3.89 },
  "Lazarus -- Elite (weapon)": { s: 1.0, x: 15.42, y: 3.89 },
  "Lazarus -- Infinity (weapon)": { s: 1.0, x: 15.42, y: 3.33 },
  "Lazarus -- Night Hunter (weapon)": { s: 1.0, x: 15.21, y: 3.89 },
  "Lazarus -- Phoenix (weapon)": { s: 1.0, x: 15.62, y: 3.33 },
  "Lazarus -- Predator (weapon)": { s: 1.0, x: 15.62, y: 3.33 },
  "Lazarus -- Savior (weapon)": { s: 1.0, x: 15.62, y: 3.89 },
  "Lazarus -- Union Jack (weapon)": { s: 1.0, x: 15.42, y: 3.52 },
  "Lazarus -- Valkyrie (weapon)": { s: 1.0, x: 15.62, y: 4.07 },
  "Lazarus -- Victory (weapon)": { s: 1.0, x: 15.42, y: 3.52 },
  "Lennox -- Elite (weapon)": { s: 1.0, x: 15.83, y: 5.93 },
  "Lennox -- Gold (weapon)": { s: 1.0, x: 15.83, y: 6.11 },
  "Lennox -- Union Jack (weapon)": { s: 1.0, x: 15.83, y: 5.93 },
  "Lennox -- Victory (weapon)": { s: 1.0, x: 15.83, y: 6.11 },
  "Maggie -- Arctic Camo (weapon)": { s: 1.0, x: 8.54, y: -1.85 },
  "Maggie -- Blood Eagle (weapon)": { s: 1.0, x: 8.54, y: -1.85 },
  "Maggie -- Bushman (weapon)": { s: 1.0, x: 8.54, y: -1.85 },
  "Maggie -- Elite (weapon)": { s: 1.0, x: 8.75, y: -1.85 },
  "Maggie -- Exterminator (weapon)": { s: 1.0, x: 8.54, y: -1.85 },
  "Maggie -- Infinity (weapon)": { s: 1.0, x: 8.75, y: -2.04 },
  "Maggie -- Man Eater (weapon)": { s: 1.0, x: 8.75, y: -2.04 },
  "Maggie -- Night Hunter (weapon)": { s: 1.0, x: 8.75, y: -2.04 },
  "Maggie -- Predator (weapon)": { s: 1.0, x: 8.75, y: -2.04 },
  "Maggie -- Union Jack (weapon)": { s: 1.0, x: 8.75, y: -2.04 },
  "Maggie -- Victory (weapon)": { s: 1.0, x: 8.54, y: -2.04 },
  "Markov -- Arctic Camo (weapon)": { s: 1.0, x: 14.17, y: 4.63 },
  "Markov -- Dragonscale (weapon)": { s: 1.0, x: 14.17, y: 4.07 },
  "Markov -- Elite (weapon)": { s: 1.0, x: 14.38, y: 4.63 },
  "Markov -- Exterminator (weapon)": { s: 1.0, x: 13.75, y: 4.07 },
  "Markov -- Infinity (weapon)": { s: 1.0, x: 14.17, y: 4.07 },
  "Markov -- Monarch (weapon)": { s: 1.0, x: 14.17, y: 4.44 },
  "Markov -- Night Hunter (weapon)": { s: 1.0, x: 13.96, y: 4.07 },
  "Markov -- Predator (weapon)": { s: 1.0, x: 14.17, y: 4.26 },
  "Markov -- Ragnarok (weapon)": { s: 1.0, x: 14.17, y: 4.63 },
  "Markov -- Sword (weapon)": { s: 1.0, x: 14.17, y: 4.44 },
  "Markov -- Union Jack (weapon)": { s: 1.0, x: 14.38, y: 4.07 },
  "Markov -- Victory (weapon)": { s: 1.0, x: 13.96, y: 4.07 },
  "Meteor Goliath -- Elite (weapon)": { s: 0.811, x: 0.04, y: -0.08 },
  "Meteor Goliath -- Prime (weapon)": { s: 0.81, x: -0.15, y: -0.0 },
  "Paladin Parnell -- Arctic Camo (weapon)": { s: 1.0, x: 15.62, y: 2.96 },
  "Paladin Parnell -- Dragonscale (weapon)": { s: 1.0, x: 15.62, y: 3.89 },
  "Paladin Parnell -- Elite (weapon)": { s: 0.892, x: 12.64, y: -5.62 },
  "Paladin Parnell -- Infinity (weapon)": { s: 1.0, x: 15.62, y: 3.7 },
  "Paladin Parnell -- Monarch (weapon)": { s: 0.892, x: 12.64, y: -5.62 },
  "Paladin Parnell -- Night Hunter (weapon)": { s: 1.0, x: 15.62, y: 3.33 },
  "Paladin Parnell -- Predator (weapon)": { s: 1.0, x: 15.62, y: 3.15 },
  "Paladin Parnell -- Ragnarok (weapon)": { s: 1.0, x: 16.04, y: 2.96 },
  "Paladin Parnell -- Sword (weapon)": { s: 1.0, x: 15.62, y: 2.96 },
  "Paladin Parnell -- Titan (weapon)": { s: 0.892, x: 12.64, y: -5.62 },
  "Paladin Parnell -- Union Jack (weapon)": { s: 1.0, x: 15.62, y: 3.15 },
  "Paladin Parnell -- Valkyrie (weapon)": { s: 0.892, x: 12.64, y: -5.62 },
  "Paladin Parnell -- Victory (weapon)": { s: 1.0, x: 15.62, y: 3.33 },
  "Parnell -- Arctic Camo (weapon)": { s: 1.0, x: 15.62, y: 2.96 },
  "Parnell -- Dragonscale (weapon)": { s: 1.0, x: 15.62, y: 3.89 },
  "Parnell -- Elite (weapon)": { s: 1.0, x: 15.62, y: 2.96 },
  "Parnell -- Infinity (weapon)": { s: 1.0, x: 15.62, y: 3.7 },
  "Parnell -- Monarch (weapon)": { s: 1.0, x: 15.83, y: 3.7 },
  "Parnell -- Night Hunter (weapon)": { s: 1.0, x: 15.62, y: 3.33 },
  "Parnell -- Predator (weapon)": { s: 1.0, x: 15.62, y: 3.15 },
  "Parnell -- Ragnarok (weapon)": { s: 1.0, x: 16.04, y: 2.96 },
  "Parnell -- Sword (weapon)": { s: 1.0, x: 15.62, y: 2.96 },
  "Parnell -- Titan (weapon)": { s: 1.0, x: 15.62, y: 3.15 },
  "Parnell -- Union Jack (weapon)": { s: 1.0, x: 15.62, y: 3.15 },
  "Parnell -- Valkyrie (weapon)": { s: 1.0, x: 15.62, y: 3.15 },
  "Parnell -- Victory (weapon)": { s: 1.0, x: 15.62, y: 3.33 },
  "Quantum Caira -- Arctic Camo (weapon)": { s: 1.0, x: 14.38, y: 3.89 },
  "Quantum Caira -- Elite (weapon)": { s: 1.0, x: 14.38, y: 3.89 },
  "Quantum Caira -- Infinity (weapon)": { s: 1.0, x: 14.38, y: 3.89 },
  "Quantum Caira -- Monarch (weapon)": { s: 0.87, x: 8.7, y: -4.51 },
  "Quantum Caira -- Night Hunter (weapon)": { s: 1.0, x: 14.38, y: 3.7 },
  "Quantum Caira -- Phoenix (weapon)": { s: 1.0, x: 14.17, y: 3.89 },
  "Quantum Caira -- Predator (weapon)": { s: 1.0, x: 14.38, y: 3.89 },
  "Quantum Caira -- Savior (weapon)": { s: 1.0, x: 14.38, y: 3.89 },
  "Quantum Caira -- Union Jack (weapon)": { s: 1.0, x: 14.38, y: 3.89 },
  "Quantum Caira -- Valkyrie (weapon)": { s: 0.87, x: 8.52, y: -4.51 },
  "Quantum Caira -- Victory (weapon)": { s: 1.0, x: 14.38, y: 3.89 },
  "Renegade Abe -- Arctic Camo (weapon)": { s: 1.0, x: 15.62, y: 5.19 },
  "Renegade Abe -- Blood Eagle (weapon)": { s: 1.0, x: 15.62, y: 5.37 },
  "Renegade Abe -- Bushman (weapon)": { s: 1.0, x: 15.42, y: 5.56 },
  "Renegade Abe -- Elite (weapon)": { s: 1.0, x: 15.42, y: 5.37 },
  "Renegade Abe -- Infinity (weapon)": { s: 1.0, x: 15.62, y: 5.56 },
  "Renegade Abe -- Man Eater (weapon)": { s: 1.0, x: 15.62, y: 5.56 },
  "Renegade Abe -- Monarch (weapon)": { s: 0.896, x: 14.38, y: -5.81 },
  "Renegade Abe -- Night Hunter (weapon)": { s: 1.0, x: 15.62, y: 5.37 },
  "Renegade Abe -- Plaid (weapon)": { s: 1.0, x: 15.42, y: 5.37 },
  "Renegade Abe -- Predator (weapon)": { s: 1.0, x: 15.62, y: 5.56 },
  "Renegade Abe -- Union Jack (weapon)": { s: 1.0, x: 15.62, y: 5.56 },
  "Renegade Abe -- Valkyrie (weapon)": { s: 0.896, x: 14.75, y: -5.81 },
  "Renegade Abe -- Victory (weapon)": { s: 1.0, x: 15.62, y: 5.56 },
  "Rogue Val -- Arctic Camo (weapon)": { s: 1.0, x: 13.54, y: 5.93 },
  "Rogue Val -- Elite (weapon)": { s: 1.0, x: 13.75, y: 5.74 },
  "Rogue Val -- Exterminator (weapon)": { s: 1.0, x: 13.13, y: 5.93 },
  "Rogue Val -- Infinity (weapon)": { s: 1.0, x: 13.33, y: 6.11 },
  "Rogue Val -- Night Hunter (weapon)": { s: 1.0, x: 13.33, y: 5.93 },
  "Rogue Val -- Phoenix (weapon)": { s: 1.0, x: 13.33, y: 5.93 },
  "Rogue Val -- Predator (weapon)": { s: 1.0, x: 13.33, y: 5.93 },
  "Rogue Val -- Savior (weapon)": { s: 1.0, x: 13.54, y: 5.93 },
  "Rogue Val -- Union Jack (weapon)": { s: 1.0, x: 13.33, y: 5.93 },
  "Rogue Val -- Valkyrie (weapon)": { s: 1.0, x: 13.75, y: 5.93 },
  "Rogue Val -- Victory (weapon)": { s: 1.0, x: 13.33, y: 5.93 },
  "Slim -- Arctic (weapon)": { s: 1.0, x: 12.71, y: 5.37 },
  "Slim -- Elite (weapon)": { s: 1.0, x: 12.71, y: 5.37 },
  "Slim -- Predator (weapon)": { s: 1.0, x: 12.71, y: 5.37 },
  "Slim -- Union Jack (weapon)": { s: 1.0, x: 12.92, y: 5.37 },
  "Slim -- Valkyrie (weapon)": { s: 1.0, x: 12.71, y: 5.37 },
  "Sunny -- Arctic (weapon)": { s: 1.0, x: 13.33, y: 6.67 },
  "Sunny -- Elite (weapon)": { s: 1.0, x: 13.33, y: 6.67 },
  "Sunny -- Predator (weapon)": { s: 1.0, x: 13.33, y: 6.67 },
  "Sunny -- Union Jack (weapon)": { s: 1.0, x: 13.33, y: 6.48 },
  "Tech Sergeant Hank -- Arctic Camo (weapon)": { s: 1.0, x: 15.42, y: 5.37 },
  "Tech Sergeant Hank -- Elite (weapon)": { s: 1.0, x: 15.62, y: 5.19 },
  "Tech Sergeant Hank -- Exterminator (weapon)": { s: 1.0, x: 15.42, y: 5.0 },
  "Tech Sergeant Hank -- Infinity (weapon)": { s: 1.0, x: 15.62, y: 5.19 },
  "Tech Sergeant Hank -- Leviathan (weapon)": { s: 1.0, x: 15.62, y: 5.19 },
  "Tech Sergeant Hank -- Night Hunter (weapon)": { s: 1.0, x: 15.62, y: 5.19 },
  "Tech Sergeant Hank -- Nordita (weapon)": { s: 1.0, x: 15.62, y: 5.19 },
  "Tech Sergeant Hank -- Predator (weapon)": { s: 1.0, x: 15.62, y: 5.19 },
  "Tech Sergeant Hank -- Tempest (weapon)": { s: 1.0, x: 15.62, y: 5.19 },
  "Tech Sergeant Hank -- Union Jack (weapon)": { s: 1.0, x: 15.62, y: 5.19 },
  "Tech Sergeant Hank -- Victory (weapon)": { s: 1.0, x: 15.62, y: 5.19 },
  "Torvald -- Arctic (weapon)": { s: 1.0, x: 17.29, y: 5.56 },
  "Torvald -- Elite (weapon)": { s: 1.0, x: 17.08, y: 5.56 },
  "Torvald -- Predator (weapon)": { s: 1.0, x: 17.08, y: 5.56 },
  "Torvald -- Ragnarok (weapon)": { s: 1.0, x: 17.29, y: 5.56 },
  "Torvald -- Union Jack (weapon)": { s: 1.0, x: 17.29, y: 5.56 },
  "Val -- Arctic Camo (weapon)": { s: 1.0, x: 13.54, y: 5.93 },
  "Val -- Elite (weapon)": { s: 1.0, x: 13.75, y: 5.74 },
  "Val -- Exterminator (weapon)": { s: 1.0, x: 13.13, y: 5.93 },
  "Val -- Infinity (weapon)": { s: 1.0, x: 13.33, y: 6.11 },
  "Val -- Night Hunter (weapon)": { s: 1.0, x: 13.33, y: 5.93 },
  "Val -- Phoenix (weapon)": { s: 1.0, x: 13.33, y: 5.93 },
  "Val -- Predator (weapon)": { s: 1.0, x: 13.33, y: 5.93 },
  "Val -- Savior (weapon)": { s: 1.0, x: 13.54, y: 5.93 },
  "Val -- Union Jack (weapon)": { s: 1.0, x: 13.33, y: 5.93 },
  "Val -- Valkyrie (weapon)": { s: 1.0, x: 13.75, y: 5.93 },
  "Val -- Victory (weapon)": { s: 1.0, x: 13.33, y: 5.93 },
  "Wasteland Maggie -- Arctic Camo (weapon)": { s: 1.0, x: 8.54, y: -1.85 },
  "Wasteland Maggie -- Blood Eagle (weapon)": { s: 1.0, x: 8.54, y: -1.85 },
  "Wasteland Maggie -- Bushman (weapon)": { s: 1.0, x: 8.54, y: -1.85 },
  "Wasteland Maggie -- Elite (weapon)": { s: 1.0, x: 8.75, y: -1.85 },
  "Wasteland Maggie -- Exterminator (weapon)": { s: 1.0, x: 8.54, y: -1.85 },
  "Wasteland Maggie -- Infinity (weapon)": { s: 1.0, x: 8.75, y: -2.04 },
  "Wasteland Maggie -- Man Eater (weapon)": { s: 1.0, x: 8.75, y: -2.04 },
  "Wasteland Maggie -- Night Hunter (weapon)": { s: 1.0, x: 8.75, y: -2.04 },
  "Wasteland Maggie -- Predator (weapon)": { s: 1.0, x: 8.75, y: -2.04 },
  "Wasteland Maggie -- Union Jack (weapon)": { s: 1.0, x: 8.75, y: -2.04 },
  "Wasteland Maggie -- Victory (weapon)": { s: 1.0, x: 8.54, y: -2.04 },
  "Wraith -- Bog (weapon)": { s: 0.81, x: -0.0, y: 0.06 },
  "Wraith -- Carnivore (weapon)": { s: 0.812, x: -0.15, y: 0.06 },
  "Wraith -- Clownfish (weapon)": { s: 0.81, x: -0.15, y: -0.0 },
  "Wraith -- Cosmic (weapon)": { s: 0.813, x: -0.15, y: 0.1 },
  "Wraith -- Elite (weapon)": { s: 0.812, x: 0.08, y: 0.13 },
  "Wraith -- Frostbite (weapon)": { s: 0.812, x: 0.11, y: 0.06 },
  "Wraith -- Gold (weapon)": { s: 0.81, x: 0.11, y: -0.0 },
  "Wraith -- Harvest (weapon)": { s: 0.81, x: -0.04, y: -0.0 },
  "Wraith -- Hornet (weapon)": { s: 0.815, x: -0.04, y: 0.22 },
  "Wraith -- Jellyfish (weapon)": { s: 0.812, x: -0.11, y: 0.06 },
  "Wraith -- Magma (weapon)": { s: 0.811, x: 0.04, y: -0.03 },
  "Wraith -- Orca (weapon)": { s: 0.813, x: -0.04, y: 0.1 },
  "Wraith -- Prime (weapon)": { s: 0.81, x: -0.0, y: 0.22 },
  "Wraith -- Savage (weapon)": { s: 0.81, x: -0.0, y: 0.06 },
  "Wraith -- Tropical (weapon)": { s: 0.813, x: -0.15, y: 0.16 },
  "Wraith -- Voodoo (weapon)": { s: 0.811, x: 0.04, y: -0.03 },
  "Wraith -- Wendigo (weapon)": { s: 0.811, x: -0.15, y: 0.03 },
};
/* CARD_SKIN_TWEAKS END */
try {
  window.CARD_SKIN_TWEAKS = CARD_SKIN_TWEAKS;
} catch (e) {} /* the ?skinpos=1 editor edits this same object */

const IMAGES = {
  /* Class icons -- shown on filter buttons and sub-section headers */
  icons: {
    monster:
      "https://assets.modded-evolve.com/images/ui/lcdbackgroundmonster.png" /* e.g. 'https://assets.modded-evolve.com/images/icons/monster.png' */,
    assault:
      "https://assets.modded-evolve.com/images/ui/lcdbackgroundassault.png",
    medic: "https://assets.modded-evolve.com/images/ui/lcdbackgroundmedic.png",
    support:
      "https://assets.modded-evolve.com/images/ui/lcdbackgroundsupport.png",
    trapper:
      "https://assets.modded-evolve.com/images/ui/lcdbackgroundtracker.png",
    general: "https://assets.modded-evolve.com/images/icons/generalicon.png",
  },

  /* Head portraits -- small landscape crop shown in patch history headers */
  heads: {
    /* Assault */
    Markov:
      "https://assets.modded-evolve.com/images/thumbnails/thumb_markov.png",
    "Blitz Markov":
      "https://assets.modded-evolve.com/images/thumbnails/thumb_markovblitz.png",
    Hyde: "https://assets.modded-evolve.com/images/thumbnails/thumb_hyde.png",
    "Renegade Abe":
      "https://assets.modded-evolve.com/images/thumbnails/thumb_aberenegade.png",
    Parnell:
      "https://assets.modded-evolve.com/images/thumbnails/thumb_parnell.png",
    Torvald:
      "https://assets.modded-evolve.com/images/thumbnails/thumb_torvald.png",
    Lennox:
      "https://assets.modded-evolve.com/images/thumbnails/thumb_lennox.png",
    /* Medic */
    Val: "https://assets.modded-evolve.com/images/thumbnails/thumb_val.png",
    "Rogue Val":
      "https://assets.modded-evolve.com/images/thumbnails/thumb_valrogue.png",
    Lazarus:
      "https://assets.modded-evolve.com/images/thumbnails/thumb_lazarus.png",
    Caira: "https://assets.modded-evolve.com/images/thumbnails/thumb_caira.png",
    "Quantum Caira":
      "https://assets.modded-evolve.com/images/thumbnails/thumb_cairalowgrav.png",
    Slim: "https://assets.modded-evolve.com/images/thumbnails/thumb_slim.png",
    Emet: "https://assets.modded-evolve.com/images/thumbnails/thumb_emet.png",
    "Paladin Parnell":
      "https://assets.modded-evolve.com/images/thumbnails/thumb_parnelltank.png",
    /* Support */
    Hank: "https://assets.modded-evolve.com/images/thumbnails/thumb_hank.png",
    "Tech Sergeant Hank":
      "https://assets.modded-evolve.com/images/thumbnails/thumb_hanksgt.png",
    "Tech Sgt. Hank":
      "https://assets.modded-evolve.com/images/thumbnails/thumb_hanksgt.png",
    Bucket:
      "https://assets.modded-evolve.com/images/thumbnails/thumb_bucket.png",
    Cabot: "https://assets.modded-evolve.com/images/thumbnails/thumb_cabot.png",
    "Battle Cabot":
      "https://assets.modded-evolve.com/images/thumbnails/thumb_cabotbattle.png",
    Sunny: "https://assets.modded-evolve.com/images/thumbnails/thumb_sunny.png",
    Kala: "https://assets.modded-evolve.com/images/thumbnails/thumb_tech.png",
    /* Trapper */
    Maggie:
      "https://assets.modded-evolve.com/images/thumbnails/thumb_maggie.png",
    "Wasteland Maggie":
      "https://assets.modded-evolve.com/images/thumbnails/thumb_maggiewasteland.png",
    Griffin:
      "https://assets.modded-evolve.com/images/thumbnails/thumb_griffin.png",
    "Electro Griffin":
      "https://assets.modded-evolve.com/images/thumbnails/thumb_griffinelectro.png",
    Abe: "https://assets.modded-evolve.com/images/thumbnails/thumb_abe.png",
    Crow: "https://assets.modded-evolve.com/images/thumbnails/thumb_crow.png",
    Jack: "https://assets.modded-evolve.com/images/thumbnails/thumb_jackal.png",
    /* Monsters */
    Goliath:
      "https://assets.modded-evolve.com/images/thumbnails/thumb_mnstr_goliatha.png",
    "Meteor Goliath":
      "https://assets.modded-evolve.com/images/thumbnails/thumb_mnstr_goliathmeteor.png",
    Kraken:
      "https://assets.modded-evolve.com/images/thumbnails/thumb_mnstr_groundera.png",
    "Elder Kraken":
      "https://assets.modded-evolve.com/images/thumbnails/thumb_mnstr_krakenelder.png",
    Wraith:
      "https://assets.modded-evolve.com/images/thumbnails/thumb_mnstr_teleportera.png",
    Behemoth:
      "https://assets.modded-evolve.com/images/thumbnails/thumb_mnstr_rocky.png",
    "Glacial Behemoth":
      "https://assets.modded-evolve.com/images/thumbnails/thumb_mnstr_rockybobcicle.png",
    Gorgon:
      "https://assets.modded-evolve.com/images/thumbnails/thumb_mnstr_lurker.png",
  },

  /* Full body portraits -- shown on the Characters page */
  portraits: {
    Markov:
      "https://assets.modded-evolve.com/images/full_body_portraits/markov.png",
    "Blitz Markov":
      "https://assets.modded-evolve.com/images/full_body_portraits/markovblitz.png",
    Hyde: "https://assets.modded-evolve.com/images/full_body_portraits/hyde.png",
    Parnell:
      "https://assets.modded-evolve.com/images/full_body_portraits/parnell.png" /* already set */,
    Torvald:
      "https://assets.modded-evolve.com/images/full_body_portraits/torvald.png",
    Lennox:
      "https://assets.modded-evolve.com/images/full_body_portraits/lennox.png",
    Val: "https://assets.modded-evolve.com/images/full_body_portraits/val.png",
    "Rogue Val":
      "https://assets.modded-evolve.com/images/full_body_portraits/valrogue.png",
    Lazarus:
      "https://assets.modded-evolve.com/images/full_body_portraits/lazarus.png",
    Caira:
      "https://assets.modded-evolve.com/images/full_body_portraits/caira.png",
    "Quantum Caira":
      "https://assets.modded-evolve.com/images/full_body_portraits/cairaquantum.png",
    Slim: "https://assets.modded-evolve.com/images/full_body_portraits/slim.png",
    Emet: "https://assets.modded-evolve.com/images/full_body_portraits/emet.png",
    "Paladin Parnell":
      "https://assets.modded-evolve.com/images/full_body_portraits/parnelltank.png",
    Hank: "https://assets.modded-evolve.com/images/full_body_portraits/hank.png",
    "Tech Sergeant Hank":
      "https://assets.modded-evolve.com/images/full_body_portraits/hanksgt.png",
    Bucket:
      "https://assets.modded-evolve.com/images/full_body_portraits/bucket.png",
    Cabot:
      "https://assets.modded-evolve.com/images/full_body_portraits/cabot.png",
    Sunny:
      "https://assets.modded-evolve.com/images/full_body_portraits/sunny.png",
    Kala: "https://assets.modded-evolve.com/images/full_body_portraits/kala.png",
    Maggie:
      "https://assets.modded-evolve.com/images/full_body_portraits/maggiedaisy.png",
    "Wasteland Maggie":
      "https://assets.modded-evolve.com/images/full_body_portraits/maggiewastelanddaisy.png",
    Griffin:
      "https://assets.modded-evolve.com/images/full_body_portraits/griffin.png",
    "Electro Griffin":
      "https://assets.modded-evolve.com/images/full_body_portraits/griffinelectro.png",
    Abe: "https://assets.modded-evolve.com/images/full_body_portraits/abe.png",
    Crow: "https://assets.modded-evolve.com/images/full_body_portraits/crow.png",
    Jack: "https://assets.modded-evolve.com/images/full_body_portraits/jack.png",
    Goliath:
      "https://assets.modded-evolve.com/images/full_body_portraits/goliath.png",
    "Meteor Goliath":
      "https://assets.modded-evolve.com/images/full_body_portraits/goliathmeteor.png",
    Kraken:
      "https://assets.modded-evolve.com/images/full_body_portraits/kraken.png",
    "Elder Kraken":
      "https://assets.modded-evolve.com/images/full_body_portraits/krakenelder.png",
    Wraith:
      "https://assets.modded-evolve.com/images/full_body_portraits/wraith.png",
    Behemoth:
      "https://assets.modded-evolve.com/images/full_body_portraits/behemoth.png",
    "Glacial Behemoth":
      "https://assets.modded-evolve.com/images/full_body_portraits/rockybobcicle.png",
    Gorgon:
      "https://assets.modded-evolve.com/images/full_body_portraits/gorgon.png",
    "Renegade Abe":
      "https://assets.modded-evolve.com/images/full_body_portraits/aberenegade.png",
    "Battle Cabot":
      "https://assets.modded-evolve.com/images/full_body_portraits/cabotbattle.png",
  },

  /* -- SKINS ------------------------------------------------------
   Format per character: [ {name:'SkinName', thumb:'path/thumb.png', portrait:'path/bg.png'}, ... ]
   'thumb' is the small carousel image, 'portrait' is the full body swap
   The first entry should always be the Default skin
  */
  skins: {
    Goliath: [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_mnstr_goliatha.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Clownfish",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/goliath_clownfish_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/goliath_clownfish_bg.png",
      },
      {
        name: "Carnivore",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/goliath_corpse_eater_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/goliath_corpse_eater_bg.png",
      },
      {
        name: "Taurus",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/goliath_cow_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/goliath_cow_bg.png",
      },
      {
        name: "Digital Camo",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/goliath_digi_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/goliath_digi_bg.png",
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/goliath_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/goliath_elite_bg.png",
      },
      {
        name: "Frostbite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/goliath_frostbite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/goliath_frostbite_bg.png",
      },
      {
        name: "Turtle Rock Gold",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/goliath_gold_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/goliath_gold_bg.png",
      },
      {
        name: "Magma",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/goliath_magma_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/goliath_magma_bg.png",
      },
      {
        name: "Platinum",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/goliath_platinum_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/goliath_platinum_bg.png",
      },
      {
        name: "Prime",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/goliath_prime_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/goliath_prime_bg.png",
      },
      {
        name: "Red Panda",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/goliath_redpanda_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/goliath_redpanda_bg.png",
      },
      {
        name: "Savage",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/goliath_savage_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/goliath_savage_bg.png",
      },
      {
        name: "Cosmic",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/goliath_starburst_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/goliath_starburst_bg.png",
      },
      {
        name: "Bog",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/goliath_swamp_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/goliath_swamp_bg.png",
      },
      {
        name: "Tiger",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/goliath_tiger_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/goliath_tiger_bg.png",
      },
      {
        name: "Poison Frog",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/goliath_treefrog_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/goliath_treefrog_bg.png",
      },
      {
        name: "Voodoo",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/goliath_tribal_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/goliath_tribal_bg.png",
      },
      {
        name: "Wendigo",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/goliath_wendigo_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/goliath_wendigo_bg.png",
      },
      {
        name: "White Tiger",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/goliath_whitetiger_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/goliath_whitetiger_bg.png",
      },
    ],
    "Meteor Goliath": [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_mnstr_goliathmeteor.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/goliathmeteor_elite_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/goliathmeteor_elite_bg.png",
      },
      {
        name: "Prime",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/goliathmeteor_prime_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/goliathmeteor_prime_bg.png",
      },
    ],
    Kraken: [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_mnstr_groundera.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Calypso",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/kraken_bermuda_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/kraken_bermuda_bg.png",
      },
      {
        name: "Carnivore",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/kraken_corpse_eater_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/kraken_corpse_eater_bg.png",
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/kraken_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/kraken_elite_bg.png",
      },
      {
        name: "Frostbite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/kraken_frostbite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/kraken_frostbite_bg.png",
      },
      {
        name: "Gold",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/kraken_gold_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/kraken_gold_bg.png",
      },
      {
        name: "Man O' War",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/kraken_jellyfish_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/kraken_jellyfish_bg.png",
      },
      {
        name: "Magma",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/kraken_magma_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/kraken_magma_bg.png",
      },
      {
        name: "Prime",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/kraken_prime_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/kraken_prime_bg.png",
      },
      {
        name: "Neptune",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/kraken_regal_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/kraken_regal_bg.png",
      },
      {
        name: "Savage",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/kraken_savage_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/kraken_savage_bg.png",
      },
      {
        name: "Cosmic",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/kraken_starburst_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/kraken_starburst_bg.png",
      },
      {
        name: "Bog",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/kraken_swamp_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/kraken_swamp_bg.png",
      },
      {
        name: "Voodoo",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/kraken_tribal_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/kraken_tribal_bg.png",
      },
      {
        name: "Wendigo",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/kraken_wendigo_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/kraken_wendigo_bg.png",
      },
    ],
    "Elder Kraken": [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_mnstr_krakenelder.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/krakenelder_elite_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/krakenelder_elite_bg.png",
      },
      {
        name: "Prime",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/krakenelder_prime_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/krakenelder_prime_bg.png",
      },
    ],
    Wraith: [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_mnstr_teleportera.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Clownfish",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/wraith_clownfish_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/wraith_clownfish_bg.png",
      },
      {
        name: "Carnivore",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/wraith_corpse_eater_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/wraith_corpse_eater_bg.png",
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/wraith_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/wraith_elite_bg.png",
      },
      {
        name: "Frostbite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/wraith_frostbite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/wraith_frostbite_bg.png",
      },
      {
        name: "Gold",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/wraith_gold_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/wraith_gold_bg.png",
      },
      {
        name: "Hornet",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/wraith_hornet_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/wraith_hornet_bg.png",
      },
      {
        name: "Harvest",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/wraith_jackolantern_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/wraith_jackolantern_bg.png",
      },
      {
        name: "Jellyfish",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/wraith_jellyfish_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/wraith_jellyfish_bg.png",
      },
      {
        name: "Magma",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/wraith_magma_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/wraith_magma_bg.png",
      },
      {
        name: "Orca",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/wraith_orca_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/wraith_orca_bg.png",
      },
      {
        name: "Tropical",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/wraith_peacock_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/wraith_peacock_bg.png",
      },
      {
        name: "Prime",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/wraith_prime_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/wraith_prime_bg.png",
      },
      {
        name: "Savage",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/wraith_savage_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/wraith_savage_bg.png",
      },
      {
        name: "Cosmic",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/wraith_starburst_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/wraith_starburst_bg.png",
      },
      {
        name: "Bog",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/wraith_swamp_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/wraith_swamp_bg.png",
      },
      {
        name: "Voodoo",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/wraith_tribal_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/wraith_tribal_bg.png",
      },
      {
        name: "Wendigo",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/wraith_wendigo_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/wraith_wendigo_bg.png",
      },
    ],
    "Glacial Behemoth": [
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_mnstr_rockybobcicle.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/rockybobcicle_elite_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/rockybobcicle_elite_bg.png",
      },
      {
        name: "Prime",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/rockybobcicle_prime_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/rockybobcicle_prime_bg.png",
      },
    ],
    Behemoth: [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_mnstr_rocky.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Amethyst",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/behemoth_amethyst_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/behemoth_amethyst_bg.png",
      },
      {
        name: "Blood Rock",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/behemoth_bloodrock_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/behemoth_bloodrock_bg.png",
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/behemoth_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/behemoth_elite_bg.png",
      },
      {
        name: "Glacial",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/behemoth_glacial_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/behemoth_glacial_bg.png",
      },
      {
        name: "Gold",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/behemoth_gold_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/behemoth_gold_bg.png",
      },
      {
        name: "Jade",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/behemoth_jade_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/behemoth_jade_bg.png",
      },
      {
        name: "Moonstone",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/behemoth_moonstone_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/behemoth_moonstone_bg.png",
      },
      {
        name: "Prime",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/behemoth_prime_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/behemoth_prime_bg.png",
      },
      {
        name: "Sandstone",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/behemoth_sandstone_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/behemoth_sandstone_bg.png",
      },
    ],
    Gorgon: [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_mnstr_lurker.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/lurker_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lurker_elite_bg.png",
      },
      {
        name: "Gold",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lurker_gold_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lurker_gold_bg.png",
      },
      {
        name: "Zola",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/lurker_gorgonzola_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lurker_gorgonzola_bg.png",
      },
      {
        name: "Scarlet",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/lurker_ladybug_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lurker_ladybug_bg.png",
      },
      {
        name: "Prime",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lurker_prime_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lurker_prime_bg.png",
      },
      {
        name: "Scarab",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/lurker_scarab_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lurker_scarab_bg.png",
      },
      {
        name: "Voodoo",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lurker_tribal_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lurker_tribal_bg.png",
      },
    ],
    Markov: [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_markov.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markov_elite_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_elite_body.png",
        body: true,
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markov_valkyrie_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_valkyrie_body.png",
        body: true,
      },
      {
        name: "Man Eater",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markov_maneater_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_maneater_body.png",
        body: true,
      },
      {
        name: "Blood Eagle",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markov_bloodeagle_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_bloodeagle_body.png",
        body: true,
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markov_monarch_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_monarch_body.png",
        body: true,
      },
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_default_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_default_bg.png",
        isDefault: true,
        noZoom: true,
      },
      {
        name: "Arctic Camo",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markov_arctic_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_arctic_bg.png",
      },
      {
        name: "Dragonscale",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markov_dragonscale_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_dragonscale_bg.png",
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markov_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_elite_bg.png",
      },
      {
        name: "Exterminator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markov_exterminator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_exterminator_bg.png",
      },
      {
        name: "Infinity",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markov_infinity_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_infinity_bg.png",
      },
      {
        name: "Night Hunter",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markov_nighthunter_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_nighthunter_bg.png",
      },
      {
        name: "Predator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markov_predator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_predator_bg.png",
      },
      {
        name: "Ragnarok",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markov_ragnarok_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_ragnarok_bg.png",
      },
      {
        name: "Sword",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markov_sword_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_sword_bg.png",
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markov_titan_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_titan_bg.png",
      },
      {
        name: "Union Jack",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markov_unionjack_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_unionjack_bg.png",
      },
      {
        name: "Victory",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markov_victory_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_victory_bg.png",
      },
    ],
    "Blitz Markov": [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_markovblitz.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markovblitz_elite_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markovblitz_elite_body.png",
        body: true,
      },
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_blitz_default_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_blitz_default_bg.png",
        isDefault: true,
        noZoom: true,
      },
      {
        name: "Arctic Camo",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markov_arctic_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_arctic_bg.png",
      },
      {
        name: "Dragonscale",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markov_dragonscale_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_dragonscale_bg.png",
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markov_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_elite_bg.png",
      },
      {
        name: "Exterminator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markov_exterminator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_exterminator_bg.png",
      },
      {
        name: "Infinity",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markov_infinity_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_infinity_bg.png",
      },
      {
        name: "Night Hunter",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markov_nighthunter_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_nighthunter_bg.png",
      },
      {
        name: "Predator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markov_predator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_predator_bg.png",
      },
      {
        name: "Ragnarok",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markov_ragnarok_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_ragnarok_bg.png",
      },
      {
        name: "Sword",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markov_sword_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_sword_bg.png",
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markov_titan_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_titan_bg.png",
      },
      {
        name: "Union Jack",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markov_unionjack_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_unionjack_bg.png",
      },
      {
        name: "Victory",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/markov_victory_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/markov_victory_bg.png",
      },
    ],
    Hyde: [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_hyde.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hyde_elite_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hyde_elite_body.png",
        body: true,
      },
      {
        name: "Blood Eagle",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hyde_bloodeagle_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hyde_bloodeagle_body.png",
        body: true,
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hyde_valkyrie_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hyde_valkyrie_body.png",
        body: true,
      },
      {
        name: "Man Eater",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hyde_maneater_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hyde_maneater_body.png",
        body: true,
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hyde_monarch_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hyde_monarch_body.png",
        body: true,
      },
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hyde_default_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hyde_default_bg.png",
        isDefault: true,
        noZoom: true,
      },
      {
        name: "Arctic Camo",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hyde_arctic_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hyde_arctic_bg.png",
      },
      {
        name: "Dragonscale",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hyde_dragonscale_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hyde_dragonscale_bg.png",
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hyde_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hyde_elite_bg.png",
      },
      {
        name: "Infinity",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hyde_infinity_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hyde_infinity_bg.png",
      },
      {
        name: "Night Hunter",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hyde_nighthunter_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hyde_nighthunter_bg.png",
      },
      {
        name: "Predator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hyde_predator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hyde_predator_bg.png",
      },
      {
        name: "Ragnarok",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hyde_ragnarok_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hyde_ragnarok_bg.png",
      },
      {
        name: "Sword",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hyde_sword_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hyde_sword_bg.png",
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hyde_titan_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hyde_titan_bg.png",
      },
      {
        name: "Union Jack",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hyde_unionjack_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hyde_unionjack_bg.png",
      },
      {
        name: "Victory",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hyde_victory_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hyde_victory_bg.png",
      },
    ],
    Parnell: [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_parnell.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnell_elite_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnell_elite_body.png",
        body: true,
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnell_valkyrie_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnell_valkyrie_body.png",
        body: true,
      },
      {
        name: "Man Eater",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnell_maneater_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnell_maneater_body.png",
        body: true,
      },
      {
        name: "Blood Eagle",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnell_bloodeagle_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnell_bloodeagle_body.png",
        body: true,
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnell_monarch_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnell_monarch_body.png",
        body: true,
      },
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnell_default_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnell_default_bg.png",
        isDefault: true,
        noZoom: true,
      },
      {
        name: "Arctic Camo",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnell_arctic_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnell_arctic_bg.png",
      },
      {
        name: "Dragonscale",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnell_dragonscale_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnell_dragonscale_bg.png",
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnell_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnell_elite_bg.png",
      },
      {
        name: "Infinity",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnell_infinity_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnell_infinity_bg.png",
      },
      {
        name: "Night Hunter",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnell_nighthunter_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnell_nighthunter_bg.png",
      },
      {
        name: "Predator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnell_predator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnell_predator_bg.png",
      },
      {
        name: "Ragnarok",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnell_ragnarok_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnell_ragnarok_bg.png",
      },
      {
        name: "Sword",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnell_sword_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnell_sword_bg.png",
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnell_titan_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnell_titan_bg.png",
      },
      {
        name: "Union Jack",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnell_unionjack_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnell_unionjack_bg.png",
      },
      {
        name: "Victory",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnell_victory_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnell_victory_bg.png",
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnell_valkyrie_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnell_valkyrie_bg.png",
      },
      {
        name: "Titan",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnell_monarch_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnell_monarch_bg.png",
      },
    ],
    Torvald: [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_torvald.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/torvald_elite_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/torvald_elite_body.png",
        body: true,
      },
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/torvald_default_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/torvald_default_bg.png",
        isDefault: true,
        noZoom: true,
      },
      {
        name: "Arctic",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/torvald_arctic_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/torvald_arctic_bg.png",
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/torvald_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/torvald_elite_bg.png",
      },
      {
        name: "Predator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/torvald_predator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/torvald_predator_bg.png",
      },
      {
        name: "Ragnarok",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/torvald_ragnarok_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/torvald_ragnarok_bg.png",
      },
      {
        name: "Union Jack",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/torvald_unionjack_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/torvald_unionjack_bg.png",
      },
    ],
    Lennox: [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_lennox.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/lennox_elite_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lennox_elite_body.png",
        body: true,
      },
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lennox_default_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lennox_default_bg.png",
        isDefault: true,
        noZoom: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/lennox_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lennox_elite_bg.png",
      },
      {
        name: "Union Jack",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/lennox_unionjack_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lennox_unionjack_bg.png",
      },
      {
        name: "Victory",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/lennox_victory_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lennox_victory_bg.png",
      },
      {
        name: "Gold",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/lennox_trsgold_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lennox_trsgold_bg.png",
      },
    ],
    Val: [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_val.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/val_elite_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_elite_body.png",
        body: true,
      },
      {
        name: "Blood Eagle",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/val_bloodeagle_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_bloodeagle_body.png",
        body: true,
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/val_valkyrie_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_valkyrie_body.png",
        body: true,
      },
      {
        name: "Man Eater",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/val_maneater_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_maneater_body.png",
        body: true,
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/val_monarch_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_monarch_body.png",
        body: true,
      },
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_default_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_default_bg.png",
        isDefault: true,
        noZoom: true,
      },
      {
        name: "Arctic Camo",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/val_arctic_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_arctic_bg.png",
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/val_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_elite_bg.png",
      },
      {
        name: "Exterminator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/val_exterminator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_exterminator_bg.png",
      },
      {
        name: "Infinity",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/val_infinity_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_infinity_bg.png",
      },
      {
        name: "Night Hunter",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/val_nighthunter_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_nighthunter_bg.png",
      },
      {
        name: "Phoenix",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/val_phoenix_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_phoenix_bg.png",
      },
      {
        name: "Predator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/val_predator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_predator_bg.png",
      },
      {
        name: "Savior",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/val_savior_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_savior_bg.png",
      },
      {
        name: "Union Jack",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/val_unionjack_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_unionjack_bg.png",
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/val_valkyrie_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_valkyrie_bg.png",
      },
      {
        name: "Victory",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/val_victory_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_victory_bg.png",
      },
    ],
    "Rogue Val": [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_valrogue.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/valrogue_elite_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/valrogue_elite_body.png",
        body: true,
      },
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_rogue_default_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_rogue_default_bg.png",
        isDefault: true,
        noZoom: true,
      },
      {
        name: "Arctic Camo",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/val_arctic_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_arctic_bg.png",
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/val_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_elite_bg.png",
      },
      {
        name: "Exterminator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/val_exterminator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_exterminator_bg.png",
      },
      {
        name: "Infinity",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/val_infinity_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_infinity_bg.png",
      },
      {
        name: "Night Hunter",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/val_nighthunter_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_nighthunter_bg.png",
      },
      {
        name: "Phoenix",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/val_phoenix_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_phoenix_bg.png",
      },
      {
        name: "Predator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/val_predator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_predator_bg.png",
      },
      {
        name: "Savior",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/val_savior_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_savior_bg.png",
      },
      {
        name: "Union Jack",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/val_unionjack_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_unionjack_bg.png",
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/val_valkyrie_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_valkyrie_bg.png",
      },
      {
        name: "Victory",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/val_victory_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/val_victory_bg.png",
      },
    ],
    Lazarus: [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_lazarus.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/lazarus_elite_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lazarus_elite_body.png",
        body: true,
      },
      {
        name: "Blood Eagle",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/lazarus_bloodeagle_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lazarus_bloodeagle_body.png",
        body: true,
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/lazarus_valkyrie_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lazarus_valkyrie_body.png",
        body: true,
      },
      {
        name: "Man Eater",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/lazarus_maneater_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lazarus_maneater_body.png",
        body: true,
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/lazarus_monarch_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lazarus_monarch_body.png",
        body: true,
      },
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lazarus_default_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lazarus_default_bg.png",
        isDefault: true,
        noZoom: true,
      },
      {
        name: "Arctic Camo",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/lazarus_arctic_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lazarus_arctic_bg.png",
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/lazarus_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lazarus_elite_bg.png",
      },
      {
        name: "Infinity",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/lazarus_infinity_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lazarus_infinity_bg.png",
      },
      {
        name: "Night Hunter",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/lazarus_nighthunter_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lazarus_nighthunter_bg.png",
      },
      {
        name: "Phoenix",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/lazarus_phoenix_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lazarus_phoenix_bg.png",
      },
      {
        name: "Predator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/lazarus_predator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lazarus_predator_bg.png",
      },
      {
        name: "Savior",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/lazarus_savior_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lazarus_savior_bg.png",
      },
      {
        name: "Union Jack",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/lazarus_unionjack_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lazarus_unionjack_bg.png",
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/lazarus_valkyrie_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lazarus_valkyrie_bg.png",
      },
      {
        name: "Victory",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/lazarus_victory_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/lazarus_victory_bg.png",
      },
    ],
    "Quantum Caira": [
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_cairalowgrav.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cairalowgrav_elite_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cairalowgrav_elite_body.png",
        body: true,
      },
      {
        name: "Blood Eagle",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cairalowgrav_bloodeagle_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cairalowgrav_bloodeagle_body.png",
        body: true,
      },
      {
        name: "Man Eater",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cairalowgrav_maneater_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cairalowgrav_maneater_body.png",
        body: true,
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cairalowgrav_monarch_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cairalowgrav_monarch_body.png",
        body: true,
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cairalowgrav_valkyrie_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cairalowgrav_valkyrie_body.png",
        body: true,
      },
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cairalowgrav_default_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cairalowgrav_default_bg.png",
        isDefault: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/caira_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/caira_elite_bg.png",
      },
      {
        name: "Savior",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/caira_savior_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/caira_savior_bg.png",
      },
      {
        name: "Arctic Camo",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/caira_arctic_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/caira_arctic_bg.png",
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cairalowgrav_valkyrie_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cairalowgrav_valkyrie_bg.png",
      },
      {
        name: "Predator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/caira_predator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/caira_predator_bg.png",
      },
      {
        name: "Phoenix",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/caira_phoenix_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/caira_phoenix_bg.png",
      },
      {
        name: "Night Hunter",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/caira_nighthunter_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/caira_nighthunter_bg.png",
      },
      {
        name: "Victory",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/caira_victory_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/caira_victory_bg.png",
      },
      {
        name: "Infinity",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/caira_infinity_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/caira_infinity_bg.png",
      },
      {
        name: "Union Jack",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/caira_unionjack_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/caira_unionjack_bg.png",
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cairalowgrav_monarch_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cairalowgrav_monarch_bg.png",
      },
    ],
    Caira: [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_caira.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/caira_elite_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/caira_elite_body.png",
        body: true,
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/caira_valkyrie_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/caira_valkyrie_body.png",
        body: true,
      },
      {
        name: "Man Eater",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/caira_maneater_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/caira_maneater_body.png",
        body: true,
      },
      {
        name: "Blood Eagle",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/caira_bloodeagle_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/caira_bloodeagle_body.png",
        body: true,
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/caira_monarch_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/caira_monarch_body.png",
        body: true,
      },
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/caira_default_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/caira_default_bg.png",
        isDefault: true,
        noZoom: true,
      },
      {
        name: "Arctic Camo",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/caira_arctic_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/caira_arctic_bg.png",
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/caira_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/caira_elite_bg.png",
      },
      {
        name: "Infinity",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/caira_infinity_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/caira_infinity_bg.png",
      },
      {
        name: "Night Hunter",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/caira_nighthunter_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/caira_nighthunter_bg.png",
      },
      {
        name: "Phoenix",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/caira_phoenix_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/caira_phoenix_bg.png",
      },
      {
        name: "Predator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/caira_predator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/caira_predator_bg.png",
      },
      {
        name: "Savior",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/caira_savior_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/caira_savior_bg.png",
      },
      {
        name: "Union Jack",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/caira_unionjack_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/caira_unionjack_bg.png",
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/caira_valkyrie_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/caira_valkyrie_bg.png",
      },
      {
        name: "Victory",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/caira_victory_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/caira_victory_bg.png",
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/caira_monarch_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/caira_monarch_bg.png",
      },
    ],
    Slim: [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_slim.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/slim_elite_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/slim_elite_body.png",
        body: true,
      },
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/slim_default_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/slim_default_bg.png",
        isDefault: true,
        noZoom: true,
      },
      {
        name: "Arctic",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/slim_arctic_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/slim_arctic_bg.png",
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/slim_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/slim_elite_bg.png",
      },
      {
        name: "Predator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/slim_predator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/slim_predator_bg.png",
      },
      {
        name: "Union Jack",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/slim_unionjack_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/slim_unionjack_bg.png",
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/slim_valkyrie_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/slim_valkyrie_bg.png",
      },
    ],
    "Paladin Parnell": [
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_parnelltank.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnelltank_elite_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnelltank_elite_body.png",
        body: true,
      },
      {
        name: "Blood Eagle",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnelltank_bloodeagle_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnelltank_bloodeagle_body.png",
        body: true,
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnelltank_monarch_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnelltank_monarch_body.png",
        body: true,
      },
      {
        name: "Man Eater",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnelltank_maneater_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnelltank_maneater_body.png",
        body: true,
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnelltank_valkyrie_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnelltank_valkyrie_body.png",
        body: true,
      },
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnelltank_default_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnelltank_default_bg.png",
        isDefault: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnelltank_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnelltank_elite_bg.png",
      },
      {
        name: "Sword",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnell_sword_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnell_sword_bg.png",
      },
      {
        name: "Ragnarok",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnell_ragnarok_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnell_ragnarok_bg.png",
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnelltank_titan_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnelltank_titan_bg.png",
      },
      {
        name: "Arctic Camo",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnell_arctic_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnell_arctic_bg.png",
      },
      {
        name: "Predator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnell_predator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnell_predator_bg.png",
      },
      {
        name: "Night Hunter",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnelltank_nighthunter_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnelltank_nighthunter_bg.png",
      },
      {
        name: "Victory",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnell_victory_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnell_victory_bg.png",
      },
      {
        name: "Infinity",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnell_infinity_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnell_infinity_bg.png",
      },
      {
        name: "Dragonscale",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnell_dragonscale_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnell_dragonscale_bg.png",
      },
      {
        name: "Union Jack",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnell_unionjack_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnell_unionjack_bg.png",
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnelltank_valkyrie_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnelltank_valkyrie_bg.png",
      },
      {
        name: "Titan",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/parnelltank_monarch_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/parnelltank_monarch_bg.png",
      },
    ],
    Emet: [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_emet.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/emet_elite_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/emet_elite_body.png",
        body: true,
      },
      {
        name: "St. Paddy",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/emet_stpaddy_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/emet_stpaddy_body.png",
        body: true,
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/emet_monarch_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/emet_monarch_body.png",
        body: true,
      },
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/emet_default_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/emet_default_bg.png",
        isDefault: true,
        noZoom: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/emet_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/emet_elite_bg.png",
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/emet_valkyrie_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/emet_valkyrie_bg.png",
      },
      {
        name: "Victory",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/emet_victory_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/emet_victory_bg.png",
      },
      {
        name: "Gold",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/emet_trsgold_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/emet_trsgold_bg.png",
      },
    ],
    Hank: [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_hank.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hank_elite_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_elite_body.png",
        body: true,
      },
      {
        name: "Blood Eagle",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hank_bloodeagle_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_bloodeagle_body.png",
        body: true,
      },
      {
        name: "Man Eater",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hank_maneater_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_maneater_body.png",
        body: true,
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hank_monarch_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_monarch_body.png",
        body: true,
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hank_valkyrie_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_valkyrie_body.png",
        body: true,
      },
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_default_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_default_bg.png",
        isDefault: true,
        noZoom: true,
      },
      {
        name: "Arctic Camo",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hank_arctic_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_arctic_bg.png",
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hank_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_elite_bg.png",
      },
      {
        name: "Exterminator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hank_exterminator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_exterminator_bg.png",
      },
      {
        name: "Infinity",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hank_infinity_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_infinity_bg.png",
      },
      {
        name: "Leviathan",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hank_leviathan_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_leviathan_bg.png",
      },
      {
        name: "Night Hunter",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hank_nighthunter_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_nighthunter_bg.png",
      },
      {
        name: "Nordita",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hank_nordita_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_nordita_bg.png",
      },
      {
        name: "Predator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hank_predator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_predator_bg.png",
      },
      {
        name: "Tempest",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hank_stormbringer_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_stormbringer_bg.png",
      },
      {
        name: "Union Jack",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hank_unionjack_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_unionjack_bg.png",
      },
      {
        name: "Victory",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hank_victory_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_victory_bg.png",
      },
    ],
    "Tech Sergeant Hank": [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_hanksgt.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hanksgt_elite_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hanksgt_elite_body.png",
        body: true,
      },
      {
        name: "Blood Eagle",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hanksgt_bloodeagle_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hanksgt_bloodeagle_body.png",
        body: true,
      },
      {
        name: "Man Eater",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hanksgt_maneater_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hanksgt_maneater_body.png",
        body: true,
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hanksgt_monarch_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hanksgt_monarch_body.png",
        body: true,
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hanksgt_valkyrie_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hanksgt_valkyrie_body.png",
        body: true,
      },
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_sgt_default_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_sgt_default_bg.png",
        isDefault: true,
        noZoom: true,
      },
      {
        name: "Arctic Camo",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hank_arctic_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_arctic_bg.png",
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hank_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_elite_bg.png",
      },
      {
        name: "Exterminator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hank_exterminator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_exterminator_bg.png",
      },
      {
        name: "Infinity",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hank_infinity_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_infinity_bg.png",
      },
      {
        name: "Leviathan",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hank_leviathan_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_leviathan_bg.png",
      },
      {
        name: "Night Hunter",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hank_nighthunter_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_nighthunter_bg.png",
      },
      {
        name: "Nordita",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hank_nordita_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_nordita_bg.png",
      },
      {
        name: "Predator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hank_predator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_predator_bg.png",
      },
      {
        name: "Tempest",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hank_stormbringer_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_stormbringer_bg.png",
      },
      {
        name: "Union Jack",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hank_unionjack_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_unionjack_bg.png",
      },
      {
        name: "Victory",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/hank_victory_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/hank_victory_bg.png",
      },
    ],
    Bucket: [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_bucket.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/bucket_elite_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/bucket_elite_body.png",
        body: true,
      },
      {
        name: "Blood Eagle",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/bucket_bloodeagle_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/bucket_bloodeagle_body.png",
        body: true,
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/bucket_valkyrie_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/bucket_valkyrie_body.png",
        body: true,
      },
      {
        name: "Man Eater",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/bucket_maneater_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/bucket_maneater_body.png",
        body: true,
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/bucket_monarch_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/bucket_monarch_body.png",
        body: true,
      },
      {
        name: "St. Paddy",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/bucket_stpaddy_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/bucket_stpaddy_body.png",
        body: true,
      },
      {
        name: "Bucketfall",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/bucket_bucketfall_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/bucket_bucketfall_body.png",
        body: true,
      },
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/bucket_default_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/bucket_default_bg.png",
        isDefault: true,
        noZoom: true,
      },
      {
        name: "Arctic Camo",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/bucket_arctic_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/bucket_arctic_bg.png",
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/bucket_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/bucket_elite_bg.png",
      },
      {
        name: "Infinity",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/bucket_infinity_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/bucket_infinity_bg.png",
      },
      {
        name: "Leviathan",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/bucket_leviathan_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/bucket_leviathan_bg.png",
      },
      {
        name: "Night Hunter",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/bucket_nighthunter_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/bucket_nighthunter_bg.png",
      },
      {
        name: "Nordita",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/bucket_nordita_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/bucket_nordita_bg.png",
      },
      {
        name: "Predator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/bucket_predator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/bucket_predator_bg.png",
      },
      {
        name: "Tempest",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/bucket_stormbringer_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/bucket_stormbringer_bg.png",
      },
      {
        name: "Union Jack",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/bucket_unionjack_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/bucket_unionjack_bg.png",
      },
      {
        name: "Victory",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/bucket_victory_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/bucket_victory_bg.png",
      },
      {
        name: "Bucketfall",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/bucket_bucketfall_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/bucket_bucketfall_bg.png",
      },
    ],
    Cabot: [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_cabot.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cabot_elite_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabot_elite_body.png",
        body: true,
      },
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabot_default_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabot_default_bg.png",
        isDefault: true,
        noZoom: true,
      },
      {
        name: "Arctic Camo",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cabot_arctic_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabot_arctic_bg.png",
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cabot_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabot_elite_bg.png",
      },
      {
        name: "Infinity",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cabot_infinity_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabot_infinity_bg.png",
      },
      {
        name: "Leviathan",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cabot_leviathan_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabot_leviathan_bg.png",
      },
      {
        name: "Night Hunter",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cabot_nighthunter_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabot_nighthunter_bg.png",
      },
      {
        name: "Nordita",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cabot_nordita_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabot_nordita_bg.png",
      },
      {
        name: "Predator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cabot_predator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabot_predator_bg.png",
      },
      {
        name: "Tempest",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cabot_stormbringer_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabot_stormbringer_bg.png",
      },
      {
        name: "Union Jack",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cabot_unionjack_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabot_unionjack_bg.png",
      },
      {
        name: "Victory",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cabot_victory_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabot_victory_bg.png",
      },
    ],
    "Battle Cabot": [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_cabotbattle.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cabotbattle_elite_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabotbattle_elite_body.png",
        body: true,
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cabotbattle_valkyrie_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabotbattle_valkyrie_body.png",
        body: true,
      },
      {
        name: "Man Eater",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cabotbattle_maneater_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabotbattle_maneater_body.png",
        body: true,
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cabotbattle_monarch_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabotbattle_monarch_body.png",
        body: true,
      },
      {
        name: "Blood Eagle",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cabotbattle_bloodeagle_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabotbattle_bloodeagle_body.png",
        body: true,
      },
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabotbattle_default_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabotbattle_default_bg.png",
        isDefault: true,
      },
      {
        name: "Arctic Camo",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cabot_arctic_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabot_arctic_bg.png",
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cabot_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabot_elite_bg.png",
      },
      {
        name: "Infinity",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cabot_infinity_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabot_infinity_bg.png",
      },
      {
        name: "Leviathan",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cabot_leviathan_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabot_leviathan_bg.png",
      },
      {
        name: "Night Hunter",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cabot_nighthunter_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabot_nighthunter_bg.png",
      },
      {
        name: "Nordita",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cabot_nordita_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabot_nordita_bg.png",
      },
      {
        name: "Predator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cabot_predator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabot_predator_bg.png",
      },
      {
        name: "Tempest",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cabot_stormbringer_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabot_stormbringer_bg.png",
      },
      {
        name: "Union Jack",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cabot_unionjack_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabot_unionjack_bg.png",
      },
      {
        name: "Victory",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/cabot_victory_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/cabot_victory_bg.png",
      },
    ],
    Sunny: [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_sunny.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/sunny_elite_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/sunny_elite_body.png",
        body: true,
      },
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/sunny_default_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/sunny_default_bg.png",
        isDefault: true,
        noZoom: true,
      },
      {
        name: "Arctic",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/sunny_arctic_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/sunny_arctic_bg.png",
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/sunny_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/sunny_elite_bg.png",
      },
      {
        name: "Predator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/sunny_predator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/sunny_predator_bg.png",
      },
      {
        name: "Union Jack",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/sunny_unionjack_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/sunny_unionjack_bg.png",
      },
    ],
    Kala: [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_tech.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/tech_elite_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/tech_elite_body.png",
        body: true,
      },
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/tech_default_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/tech_default_bg.png",
        isDefault: true,
        noZoom: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/tech_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/tech_elite_bg.png",
      },
      {
        name: "Jellyfish",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/tech_jellyfish_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/tech_jellyfish_bg.png",
      },
      {
        name: "Gold",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/tech_trsgold_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/tech_trsgold_bg.png",
      },
      {
        name: "Victory",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/tech_victory_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/tech_victory_bg.png",
      },
    ],
    Maggie: [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_maggie.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/maggie_elite_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_elite_body.png",
        body: true,
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/maggie_valkyrie_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_valkyrie_body.png",
        body: true,
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/maggie_monarch_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_monarch_body.png",
        body: true,
      },
      {
        name: "Man Eater",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/maggie_maneater_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_maneater_body.png",
        body: true,
      },
      {
        name: "Blood Eagle",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/maggie_bloodeagle_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_bloodeagle_body.png",
        body: true,
      },
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_default_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_default_bg.png",
        isDefault: true,
        noZoom: true,
      },
      {
        name: "Arctic Camo",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/maggie_arctic_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_arctic_bg.png",
      },
      {
        name: "Blood Eagle",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/maggie_bloodeagle_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_bloodeagle_bg.png",
      },
      {
        name: "Bushman",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/maggie_bushman_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_bushman_bg.png",
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/maggie_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_elite_bg.png",
      },
      {
        name: "Exterminator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/maggie_exterminator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_exterminator_bg.png",
      },
      {
        name: "Infinity",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/maggie_infinity_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_infinity_bg.png",
      },
      {
        name: "Man Eater",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/maggie_maneater_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_maneater_bg.png",
      },
      {
        name: "Night Hunter",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/maggie_nighthunter_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_nighthunter_bg.png",
      },
      {
        name: "Predator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/maggie_predator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_predator_bg.png",
      },
      {
        name: "Union Jack",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/maggie_unionjack_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_unionjack_bg.png",
      },
      {
        name: "Victory",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/maggie_victory_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_victory_bg.png",
      },
    ],
    "Wasteland Maggie": [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_maggiewasteland.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/maggiesavage_elite_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggiesavage_elite_body.png",
        body: true,
      },
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_wasteland_default_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_wasteland_default_bg.png",
        isDefault: true,
        noZoom: true,
      },
      {
        name: "Arctic Camo",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/maggie_arctic_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_arctic_bg.png",
      },
      {
        name: "Blood Eagle",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/maggie_bloodeagle_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_bloodeagle_bg.png",
      },
      {
        name: "Bushman",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/maggie_bushman_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_bushman_bg.png",
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/maggie_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_elite_bg.png",
      },
      {
        name: "Exterminator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/maggie_exterminator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_exterminator_bg.png",
      },
      {
        name: "Infinity",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/maggie_infinity_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_infinity_bg.png",
      },
      {
        name: "Man Eater",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/maggie_maneater_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_maneater_bg.png",
      },
      {
        name: "Night Hunter",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/maggie_nighthunter_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_nighthunter_bg.png",
      },
      {
        name: "Predator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/maggie_predator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_predator_bg.png",
      },
      {
        name: "Union Jack",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/maggie_unionjack_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_unionjack_bg.png",
      },
      {
        name: "Victory",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/maggie_victory_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/maggie_victory_bg.png",
      },
    ],
    "Electro Griffin": [
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_griffinelectro.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffinelectro_elite_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffinelectro_elite_body.png",
        body: true,
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffinelectro_monarch_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffinelectro_monarch_body.png",
        body: true,
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffinelectro_valkyrie_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffinelectro_valkyrie_body.png",
        body: true,
      },
      {
        name: "Man Eater",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffinelectro_maneater_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffinelectro_maneater_body.png",
        body: true,
      },
      {
        name: "Blood Eagle",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffinelectro_bloodeagle_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffinelectro_bloodeagle_body.png",
        body: true,
      },
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffinelectro_default_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffinelectro_default_bg.png",
        isDefault: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_elite_bg.png",
      },
      {
        name: "Bushman",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_bushman_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_bushman_bg.png",
      },
      {
        name: "Blood Eagle",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_bloodeagle_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_bloodeagle_bg.png",
      },
      {
        name: "Arctic Camo",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_arctic_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_arctic_bg.png",
      },
      {
        name: "Predator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_predator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_predator_bg.png",
      },
      {
        name: "Man Eater",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_dragon_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_dragon_bg.png",
      },
      {
        name: "Night Hunter",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_nighthunter_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_nighthunter_bg.png",
      },
      {
        name: "Victory",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_victory_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_victory_bg.png",
      },
      {
        name: "Infinity",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_infinity_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_infinity_bg.png",
      },
      {
        name: "Union Jack",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_unionjack_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_unionjack_bg.png",
      },
      {
        name: "Toy",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_toy_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_toy_bg.png",
      },
      {
        name: "Wood",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_wood_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_wood_bg.png",
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_monarch_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_monarch_bg.png",
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_valkyrie_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_valkyrie_bg.png",
      },
    ],
    Griffin: [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_griffin.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_elite_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_elite_body.png",
        body: true,
      },
      {
        name: "Blood Eagle",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_bloodeagle_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_bloodeagle_body.png",
        body: true,
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_valkyrie_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_valkyrie_body.png",
        body: true,
      },
      {
        name: "Man Eater",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_maneater_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_maneater_body.png",
        body: true,
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_monarch_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_monarch_body.png",
        body: true,
      },
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_default_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_default_bg.png",
        isDefault: true,
        noZoom: true,
      },
      {
        name: "Arctic Camo",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_arctic_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_arctic_bg.png",
      },
      {
        name: "Blood Eagle",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_bloodeagle_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_bloodeagle_bg.png",
      },
      {
        name: "Bushman",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_bushman_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_bushman_bg.png",
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_elite_bg.png",
      },
      {
        name: "Infinity",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_infinity_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_infinity_bg.png",
      },
      {
        name: "Man Eater",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_maneater_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_maneater_bg.png",
      },
      {
        name: "Night Hunter",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_nighthunter_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_nighthunter_bg.png",
      },
      {
        name: "Predator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_predator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_predator_bg.png",
      },
      {
        name: "Union Jack",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_unionjack_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_unionjack_bg.png",
      },
      {
        name: "Victory",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_victory_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_victory_bg.png",
      },
      {
        name: "Toy",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_toy_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_toy_bg.png",
      },
      {
        name: "Wood",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_wood_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_wood_bg.png",
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_monarch_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_monarch_bg.png",
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/griffin_valkyrie_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/griffin_valkyrie_bg.png",
      },
    ],
    Abe: [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_abe.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/abe_elite_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_elite_body.png",
        body: true,
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/abe_monarch_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_monarch_body.png",
        body: true,
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/abe_valkyrie_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_valkyrie_body.png",
        body: true,
      },
      {
        name: "Man Eater",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/abe_maneater_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_maneater_body.png",
        body: true,
      },
      {
        name: "Blood Eagle",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/abe_bloodeagle_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_bloodeagle_body.png",
        body: true,
      },
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_default_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_default_bg.png",
        isDefault: true,
        noZoom: true,
      },
      {
        name: "Arctic Camo",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/abe_arctic_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_arctic_bg.png",
      },
      {
        name: "Blood Eagle",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/abe_bloodeagle_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_bloodeagle_bg.png",
      },
      {
        name: "Bushman",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/abe_bushman_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_bushman_bg.png",
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/abe_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_elite_bg.png",
      },
      {
        name: "Infinity",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/abe_infinity_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_infinity_bg.png",
      },
      {
        name: "Man Eater",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/abe_maneater_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_maneater_bg.png",
      },
      {
        name: "Night Hunter",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/abe_nighthunter_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_nighthunter_bg.png",
      },
      {
        name: "Plaid",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/abe_plaid_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_plaid_bg.png",
      },
      {
        name: "Predator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/abe_predator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_predator_bg.png",
      },
      {
        name: "Union Jack",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/abe_unionjack_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_unionjack_bg.png",
      },
      {
        name: "Victory",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/abe_victory_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_victory_bg.png",
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/abe_monarch_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_monarch_bg.png",
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/abe_valkyrie_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_valkyrie_bg.png",
      },
    ],
    "Renegade Abe": [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_aberenegade.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/aberenegade_elite_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/aberenegade_elite_body.png",
        body: true,
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/aberenegade_monarch_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/aberenegade_monarch_body.png",
        body: true,
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/aberenegade_valkyrie_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/aberenegade_valkyrie_body.png",
        body: true,
      },
      {
        name: "Man Eater",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/aberenegade_maneater_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/aberenegade_maneater_body.png",
        body: true,
      },
      {
        name: "Blood Eagle",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/aberenegade_bloodeagle_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/aberenegade_bloodeagle_body.png",
        body: true,
      },
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/aberenegade_default_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/aberenegade_default_bg.png",
        isDefault: true,
      },
      {
        name: "Arctic Camo",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/abe_arctic_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_arctic_bg.png",
      },
      {
        name: "Blood Eagle",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/abe_bloodeagle_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_bloodeagle_bg.png",
      },
      {
        name: "Bushman",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/abe_bushman_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_bushman_bg.png",
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/abe_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_elite_bg.png",
      },
      {
        name: "Infinity",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/abe_infinity_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_infinity_bg.png",
      },
      {
        name: "Man Eater",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/abe_maneater_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_maneater_bg.png",
      },
      {
        name: "Night Hunter",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/aberenegade_nighthunter_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/aberenegade_nighthunter_bg.png",
      },
      {
        name: "Plaid",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/abe_plaid_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_plaid_bg.png",
      },
      {
        name: "Predator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/abe_predator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_predator_bg.png",
      },
      {
        name: "Union Jack",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/abe_unionjack_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_unionjack_bg.png",
      },
      {
        name: "Victory",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/abe_victory_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/abe_victory_bg.png",
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/aberenegade_monarch_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/aberenegade_monarch_bg.png",
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/aberenegade_valkyrie_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/aberenegade_valkyrie_bg.png",
      },
    ],
    Crow: [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_crow.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/crow_elite_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/crow_elite_body.png",
        body: true,
      },
      {
        name: "Valkyrie",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/crow_valkyrie_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/crow_valkyrie_body.png",
        body: true,
      },
      {
        name: "Man Eater",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/crow_maneater_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/crow_maneater_body.png",
        body: true,
      },
      {
        name: "Blood Eagle",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/crow_bloodeagle_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/crow_bloodeagle_body.png",
        body: true,
      },
      {
        name: "Monarch",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/crow_monarch_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/crow_monarch_body.png",
        body: true,
      },
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/crow_default_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/crow_default_bg.png",
        isDefault: true,
        noZoom: true,
      },
      {
        name: "Arctic",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/crow_arctic_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/crow_arctic_bg.png",
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/crow_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/crow_elite_bg.png",
      },
      {
        name: "Predator",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/crow_predator_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/crow_predator_bg.png",
      },
      {
        name: "Union Jack",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/crow_unionjack_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/crow_unionjack_bg.png",
      },
      {
        name: "Gold",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/crow_trsgold_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/crow_trsgold_bg.png",
      },
    ],
    Jack: [
      {
        name: "Headshot",
        thumb:
          "https://assets.modded-evolve.com/images/thumbnails/thumb_jackal.png",
        portrait: "",
        isHeadshot: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/scrap_elite_body_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/scrap_elite_body.png",
        body: true,
      },
      {
        name: "Default",
        thumb:
          "https://assets.modded-evolve.com/images/skins/backgrounds/scrap_default_bg.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/scrap_default_bg.png",
        isDefault: true,
      },
      {
        name: "Elite",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/scrap_elite_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/scrap_elite_bg.png",
      },
      {
        name: "Union Jack",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/scrap_unionjack_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/scrap_unionjack_bg.png",
      },
      {
        name: "Victory",
        thumb:
          "https://assets.modded-evolve.com/images/skins/thumbnails/scrap_victory_thumb.png",
        portrait:
          "https://assets.modded-evolve.com/images/skins/backgrounds/scrap_victory_bg.png",
      },
    ],
  },

  /* Weapon / ability images -- shown on the Characters page item columns */
  /* Format: 'Character Name -- Item Name': 'path' */
  items: {
    /* -- ASSAULT -- */
    "Markov -- Lightning Gun":
      "https://assets.modded-evolve.com/images/icons/markovlightningun.png",
    "Markov -- Assault Rifle":
      "https://assets.modded-evolve.com/images/icons/markovassaultrifle.png",
    "Markov -- Arc Mines":
      "https://assets.modded-evolve.com/images/icons/markovarcmines.png",
    "Markov -- Defense Matrix":
      "https://assets.modded-evolve.com/images/icons/allassaultclassabilitystage2.jpg",

    "Blitz Markov -- Tesla Gun":
      "https://assets.modded-evolve.com/images/icons/markovlightningun.png",
    "Blitz Markov -- Assault Rifle":
      "https://assets.modded-evolve.com/images/icons/markovassaultrifle.png",
    "Blitz Markov -- Tesla Mine":
      "https://assets.modded-evolve.com/images/icons/markovarcmines.png",
    "Blitz Markov -- Defense Matrix":
      "https://assets.modded-evolve.com/images/icons/allassaultclassabilitystage2.jpg",

    "Hyde -- Flamethrower":
      "https://assets.modded-evolve.com/images/icons/hydeflamethrower.png",
    "Hyde -- Minigun":
      "https://assets.modded-evolve.com/images/icons/hydeminigun.png",
    "Hyde -- Toxic Grenades":
      "https://assets.modded-evolve.com/images/icons/hydetoxicgrenade.png",
    "Hyde -- Defense Matrix":
      "https://assets.modded-evolve.com/images/icons/allassaultclassabilitystage2.jpg",

    "Parnell -- Combat Shotgun":
      "https://assets.modded-evolve.com/images/icons/parnellshotgun.png",
    "Parnell -- Multifire Rocket Launcher":
      "https://assets.modded-evolve.com/images/icons/parnellrocketlauncher.png",
    "Parnell -- Super Soldier":
      "https://assets.modded-evolve.com/images/icons/parnellsupersoldier.png",
    "Parnell -- Defense Matrix":
      "https://assets.modded-evolve.com/images/icons/allassaultclassabilitystage2.jpg",

    "Torvald -- Autofire Shotgun":
      "https://assets.modded-evolve.com/images/icons/torvaldautofireshotgun.png",
    "Torvald -- Mortar Cannon":
      "https://assets.modded-evolve.com/images/icons/torvaldmortar.png",
    "Torvald -- Shrapnel Grenade":
      "https://assets.modded-evolve.com/images/icons/torvaldshrapnel.png",
    "Torvald -- Defense Matrix":
      "https://assets.modded-evolve.com/images/icons/allassaultclassabilitystage2.jpg",

    "Lennox -- Plasma Lance":
      "https://assets.modded-evolve.com/images/icons/lennoxplasmalance.png",
    "Lennox -- Autocannon":
      "https://assets.modded-evolve.com/images/icons/lennoxautocannon.png",
    "Lennox -- Thunder Strike":
      "https://assets.modded-evolve.com/images/icons/lennoxthunderstrike.png",
    "Lennox -- Defense Matrix":
      "https://assets.modded-evolve.com/images/icons/allassaultclassabilitystage2.jpg",

    /* -- MEDIC -- */
    "Val -- Armor-Piercing Sniper Rifle":
      "https://assets.modded-evolve.com/images/icons/valarmorpiercingsniperrifle.png",
    "Val -- MedGun":
      "https://assets.modded-evolve.com/images/icons/valmedgun.png",
    "Val -- Tranquilizer Gun":
      "https://assets.modded-evolve.com/images/icons/valtranqgun.png",
    "Val -- Healing Burst":
      "https://assets.modded-evolve.com/images/icons/allmedichealingburstexceptforeemet.png",

    "Rogue Val -- Sniper Rifle":
      "https://assets.modded-evolve.com/images/icons/valarmorpiercingsniperrifle.png",
    "Rogue Val -- Chain MedGun":
      "https://assets.modded-evolve.com/images/icons/roguevalchainmedgun.png",
    "Rogue Val -- Poison Dart Gun":
      "https://assets.modded-evolve.com/images/icons/roguevalposiondartgun.png",
    "Rogue Val -- Healing Field":
      "https://assets.modded-evolve.com/images/icons/roguevalhealingfield.png",

    "Lazarus -- Silenced Sniper Rifle":
      "https://assets.modded-evolve.com/images/icons/lazarussilencedsniperrifle.png",
    "Lazarus -- Lazarus Device":
      "https://assets.modded-evolve.com/images/icons/lazarusdevice.png",
    "Lazarus -- Personal Cloak":
      "https://assets.modded-evolve.com/images/icons/supportclassabilityandlazaruspersonalcloak.png",
    "Lazarus -- Healing Burst":
      "https://assets.modded-evolve.com/images/icons/allmedichealingburstexceptforeemet.png",

    "Caira -- Napalm Grenade Launcher":
      "https://assets.modded-evolve.com/images/icons/cairanapalmgrenadelauncher.png",
    "Caira -- Healing Grenade Launcher":
      "https://assets.modded-evolve.com/images/icons/cairahealinggrenadelauncher.png",
    "Caira -- Acceleration Field":
      "https://assets.modded-evolve.com/images/icons/cairaadrenalinefield.png",
    "Caira -- Healing Burst":
      "https://assets.modded-evolve.com/images/icons/allmedichealingburstexceptforeemet.png",
    "Quantum Caira -- Proton Field":
      "https://assets.modded-evolve.com/images/icons/quantumcairaprotonfield.jpg",
    "Quantum Caira -- Regeneration Field":
      "https://assets.modded-evolve.com/images/icons/quantumcairaregenerationfield.jpg",
    "Quantum Caira -- Neutron Barrier":
      "https://assets.modded-evolve.com/images/icons/quantumcairaneutronbarrier.jpg",
    "Quantum Caira -- Generyst II Field":
      "https://assets.modded-evolve.com/images/icons/quantumcairagenerystiifield.jpg",

    "Slim -- Leech Gun":
      "https://assets.modded-evolve.com/images/icons/slimleechgun.png",
    "Slim -- Mutated Adrenal Gland":
      "https://assets.modded-evolve.com/images/icons/slimmutatedadrenalgland.jpg",
    "Slim -- Healing Drone":
      "https://assets.modded-evolve.com/images/icons/slimhealingdrone.png",
    "Slim -- Heal Burst":
      "https://assets.modded-evolve.com/images/icons/allmedichealingburstexceptforeemet.png",

    "Emet -- Replay Cannon":
      "https://assets.modded-evolve.com/images/icons/emetreplaycannon.png",
    "Emet -- Healing Buoy":
      "https://assets.modded-evolve.com/images/icons/emethealingtotem.png",
    "Emet -- Boost Buoy":
      "https://assets.modded-evolve.com/images/icons/emetspecialability.png",
    "Emet -- Healing Burst":
      "https://assets.modded-evolve.com/images/icons/emethealingburst.png",
    "Paladin Parnell -- Mutagen Shotgun":
      "https://assets.modded-evolve.com/images/icons/paladinparnellmutagenshotgun.jpg",
    "Paladin Parnell -- Generyst Rockets":
      "https://assets.modded-evolve.com/images/icons/paladinparnellgenerystrockets.jpg",
    "Paladin Parnell -- Righteous Fury":
      "https://assets.modded-evolve.com/images/icons/paladinparnellrighteousfury.jpg",
    "Paladin Parnell -- Heal Burst":
      "https://assets.modded-evolve.com/images/icons/allmedichealingburstexceptforeemet.png",

    /* -- SUPPORT -- */
    "Hank -- Laser Cutter":
      "https://assets.modded-evolve.com/images/icons/hanklasercutter.png",
    "Hank -- Shield Projector":
      "https://assets.modded-evolve.com/images/icons/hankshieldprojector.png",
    "Hank -- Orbital Barrage":
      "https://assets.modded-evolve.com/images/icons/hankoribitalbarrage.png",
    "Hank -- Shield Burst":
      "https://assets.modded-evolve.com/images/icons/allsupportshieldburstexceptbattlecabot.jpg",

    "Tech Sergeant Hank -- Laser Cannon":
      "https://assets.modded-evolve.com/images/icons/hanklasercutter.png",
    "Tech Sergeant Hank -- Shield Charger":
      "https://assets.modded-evolve.com/images/icons/hankshieldprojector.png",
    "Tech Sergeant Hank -- Orbital Drill":
      "https://assets.modded-evolve.com/images/icons/techhanklaser.png",
    "Tech Sergeant Hank -- Shield Burst":
      "https://assets.modded-evolve.com/images/icons/allsupportshieldburstexceptbattlecabot.jpg",

    "Bucket -- Guided Missile Launcher":
      "https://assets.modded-evolve.com/images/icons/bucketmissilelauncher.png",
    "Bucket -- Sentry Guns":
      "https://assets.modded-evolve.com/images/icons/bucketsentrygun.png",
    "Bucket -- Mechanized Recharge":
      "https://assets.modded-evolve.com/images/icons/bucketmechanizedrecharge.jpg",
    "Bucket -- Shield Burst":
      "https://assets.modded-evolve.com/images/icons/allsupportshieldburstexceptbattlecabot.jpg",

    "Cabot -- Rail Cannon":
      "https://assets.modded-evolve.com/images/icons/cabotraingun.png",
    "Cabot -- Damage Amplifier":
      "https://assets.modded-evolve.com/images/icons/cabotdamageamplifier.png",
    "Cabot -- Dust Tagging":
      "https://assets.modded-evolve.com/images/icons/cabotdusttag.png",
    "Cabot -- Shield Burst":
      "https://assets.modded-evolve.com/images/icons/allsupportshieldburstexceptbattlecabot.jpg",
    "Battle Cabot -- Photon Cannon":
      "https://assets.modded-evolve.com/images/icons/battlecabotprimary.jpg",
    "Battle Cabot -- Orbital Concealment":
      "https://assets.modded-evolve.com/images/icons/battlecabotsolarblast.jpg",
    "Battle Cabot -- Projected Shield Burst":
      "https://assets.modded-evolve.com/images/icons/battlecabotprojectedshieldburst.jpg",
    "Battle Cabot -- Solar Blast":
      "https://assets.modded-evolve.com/images/icons/battlecabotsecondary.jpg",

    "Sunny -- Mininuke Grenade Launcher":
      "https://assets.modded-evolve.com/images/icons/sunnymininukegrenadelauncher.png",
    "Sunny -- Jetpack Booster":
      "https://assets.modded-evolve.com/images/icons/sunnyjetpackbooster.png",
    "Sunny -- Shield Drone":
      "https://assets.modded-evolve.com/images/icons/sunnyshielddrone.png",
    "Sunny -- Shield Burst":
      "https://assets.modded-evolve.com/images/icons/allsupportshieldburstexceptbattlecabot.jpg",

    "Kala -- Siren Missiles":
      "https://assets.modded-evolve.com/images/icons/kalasirenmissile.png",
    "Kala -- Armor Reducer":
      "https://assets.modded-evolve.com/images/icons/kalaarmorreducer.png",
    "Kala -- Teleport Pads":
      "https://assets.modded-evolve.com/images/icons/kalateleporterpad.png",
    "Kala -- Shield Burst":
      "https://assets.modded-evolve.com/images/icons/allsupportshieldburstexceptbattlecabot.jpg",

    /* -- TRAPPER -- */
    "Maggie -- Machine Pistol":
      "https://assets.modded-evolve.com/images/icons/maggiesmgprimary.png",
    "Maggie -- Harpoon Traps":
      "https://assets.modded-evolve.com/images/icons/maggieharpoongun.png",
    "Maggie -- Pet Trapjaw":
      "https://assets.modded-evolve.com/images/icons/maggiepettrapjaw.png",
    "Maggie -- Planet Scanner":
      "https://assets.modded-evolve.com/images/icons/trapperplanetscanner.jpg",

    "Wasteland Maggie -- Burst Pistol":
      "https://assets.modded-evolve.com/images/icons/maggiesmgprimary.png",
    "Wasteland Maggie -- Flame Snare":
      "https://assets.modded-evolve.com/images/icons/wastelandmaggieharpoon.png",
    "Wasteland Maggie -- Combat Trapjaw":
      "https://assets.modded-evolve.com/images/icons/wastelandmaggiepettrapjaw.png",
    "Wasteland Maggie -- Planet Scanner":
      "https://assets.modded-evolve.com/images/icons/trapperplanetscanner.jpg",

    "Griffin -- Gauss SMG":
      "https://assets.modded-evolve.com/images/icons/griffinprimarysmg.png",
    "Griffin -- Harpoon Gun":
      "https://assets.modded-evolve.com/images/icons/griffinharpoongun.png",
    "Griffin -- Sound Spikes":
      "https://assets.modded-evolve.com/images/icons/griffinsoundspike.png",
    "Griffin -- Planet Scanner":
      "https://assets.modded-evolve.com/images/icons/trapperplanetscanner.jpg",
    "Electro Griffin -- The Laser Storm":
      "https://assets.modded-evolve.com/images/icons/electrogriffinthelaserstorm.jpg",
    "Electro Griffin -- The Final Lockdown":
      "https://assets.modded-evolve.com/images/icons/electrogriffinthefinallockdown.jpg",
    "Electro Griffin -- Sound Spikes":
      "https://assets.modded-evolve.com/images/icons/electrogriffinsoundspikes.jpg",
    "Electro Griffin -- Planet Scanner":
      "https://assets.modded-evolve.com/images/icons/electrogriffinplanetscanner.jpg",

    "Abe -- Custom Shotgun":
      "https://assets.modded-evolve.com/images/icons/abecustomshotgun.png",
    "Abe -- Stasis Grenades":
      "https://assets.modded-evolve.com/images/icons/abestasisgrenade.png",
    "Abe -- Tracking Dart Pistol":
      "https://assets.modded-evolve.com/images/icons/abetrackingdartgun.png",
    "Abe -- Planet Scanner":
      "https://assets.modded-evolve.com/images/icons/trapperplanetscanner.jpg",
    "Renegade Abe -- Lesser Defense Matrix":
      "https://assets.modded-evolve.com/images/icons/allassaultclassabilitystage2.jpg",

    "Crow -- Kinetic Long Rifle":
      "https://assets.modded-evolve.com/images/icons/crowkeniticlongrifle.png",
    "Crow -- Stasis Gun":
      "https://assets.modded-evolve.com/images/icons/crowstasisgun.png",
    "Crow -- Pet Batray":
      "https://assets.modded-evolve.com/images/icons/crowpetbatray.png",
    "Crow -- Planet Scanner":
      "https://assets.modded-evolve.com/images/icons/trapperplanetscanner.jpg",

    "Jack -- Dual Pistols":
      "https://assets.modded-evolve.com/images/icons/jackdualpistols.png",
    "Jack -- Repulsor":
      "https://assets.modded-evolve.com/images/icons/jackrepulser.png",
    "Jack -- Survey Satellite":
      "https://assets.modded-evolve.com/images/icons/jacksurveysattilite.png",
    "Jack -- Planet Scanner":
      "https://assets.modded-evolve.com/images/icons/trapperplanetscanner.jpg",

    /* -- MONSTER -- */
    "Goliath -- Rock Throw":
      "https://assets.modded-evolve.com/images/icons/goliathrockthrow.png",
    "Goliath -- Leap Smash":
      "https://assets.modded-evolve.com/images/icons/goliathleapsmash.png",
    "Goliath -- Fire Breath":
      "https://assets.modded-evolve.com/images/icons/goliathflamebreath.png",
    "Goliath -- Charge":
      "https://assets.modded-evolve.com/images/icons/goliathcharge.png",

    "Meteor Goliath -- Rock Throw":
      "https://assets.modded-evolve.com/images/icons/meteorgoliathrockthrow.png",
    "Meteor Goliath -- Leap Smash":
      "https://assets.modded-evolve.com/images/icons/meteorgoliathleapsmash.png",
    "Meteor Goliath -- Flame Blast":
      "https://assets.modded-evolve.com/images/icons/meteorgoliathflameblast.png",
    "Meteor Goliath -- Charge":
      "https://assets.modded-evolve.com/images/icons/meteorgoliathcharge.png",

    "Kraken -- Lightning Strike":
      "https://assets.modded-evolve.com/images/icons/krakenlightningstrike.png",
    "Kraken -- Banshee Mines":
      "https://assets.modded-evolve.com/images/icons/krakenbansheemine.png",
    "Kraken -- Vortex":
      "https://assets.modded-evolve.com/images/icons/krakenvortex.png",
    "Kraken -- Aftershock":
      "https://assets.modded-evolve.com/images/icons/krakenaftershock.png",

    "Elder Kraken -- Lightning Strike":
      "https://assets.modded-evolve.com/images/icons/krakenlightningstrike.png",
    "Elder Kraken -- Banshee Missile":
      "https://assets.modded-evolve.com/images/icons/elderkrakenbansheemissile.png",
    "Elder Kraken -- Chain Lightning":
      "https://assets.modded-evolve.com/images/icons/elderkrakenchainlightning.png",
    "Elder Kraken -- Death Spiral":
      "https://assets.modded-evolve.com/images/icons/elderkrakendeathspiral.png",

    "Wraith -- Warp Blast":
      "https://assets.modded-evolve.com/images/icons/wraithwarpblast.png",
    "Wraith -- Abduction":
      "https://assets.modded-evolve.com/images/icons/wraithabduction.png",
    "Wraith -- Phantom":
      "https://assets.modded-evolve.com/images/icons/wraithdecoy.png",
    "Wraith -- Supernova":
      "https://assets.modded-evolve.com/images/icons/wraithsupernova.png",

    "Behemoth -- Lava Bomb":
      "https://assets.modded-evolve.com/images/icons/behemothlavabomb.png",
    "Behemoth -- Tongue Grab":
      "https://assets.modded-evolve.com/images/icons/behemothtonguegrab.png",
    "Behemoth -- Fissure":
      "https://assets.modded-evolve.com/images/icons/behemothfissure.png",
    "Behemoth -- Rock Wall":
      "https://assets.modded-evolve.com/images/icons/behemothrockwall.png",
    "Glacial Behemoth -- Killing Frost":
      "https://assets.modded-evolve.com/images/icons/glacialbehemothkillingfrost.png",
    "Glacial Behemoth -- Ice Spear":
      "https://assets.modded-evolve.com/images/icons/glacialbehemothicespear.png",
    "Glacial Behemoth -- Frozen Monolith":
      "https://assets.modded-evolve.com/images/icons/glacialbehemothfrozenmonolith.png",
    "Glacial Behemoth -- Deep Freeze":
      "https://assets.modded-evolve.com/images/icons/glacialbehemothdeepfreeze.png",

    "Gorgon -- Web Snare":
      "https://assets.modded-evolve.com/images/icons/gorgonwebsnare.png",
    "Gorgon -- Spider Trap":
      "https://assets.modded-evolve.com/images/icons/gorgonspidertrap.png",
    "Gorgon -- Acid Spit":
      "https://assets.modded-evolve.com/images/icons/gorgonacidspit.png",
    "Gorgon -- Mimic":
      "https://assets.modded-evolve.com/images/icons/gorgonmimic.png",
  },
};

/* ============================================================
   AUTO-SWAP -- applies IMAGES paths to the page on load.
   No need to edit below this line.
   ============================================================ */
/* Portrait placement on the Characters page (see CARD_PORTRAIT_TWEAKS) */
function applyCardPortraitTweak(card) {
  const name = card.dataset.name,
    img = card.querySelector(".char-portrait-col img");
  if (!img) return;
  const tw = CARD_PORTRAIT_TWEAKS[name] || { s: 1, x: 0, y: 0 };
  img.style.transform =
    "translate(" +
    (tw.x || 0) +
    "%, " +
    (tw.y || 0) +
    "%) scale(" +
    (tw.s || 1) +
    ")" +
    (name === "Elder Kraken" ? " translateX(35px)" : "");
  img.style.transformOrigin = "center center";
}
function applyImages() {
  /* 1. Class icons on filter buttons (characters page) */
  document.querySelectorAll(".filter-btn[data-cls]").forEach((btn) => {
    const cls = btn.dataset.cls;
    const path = IMAGES.icons[cls];
    if (!path) return;
    const icon = btn.querySelector(".class-icon");
    if (icon && icon.dataset.imagePath !== path) {
      icon.dataset.imagePath = path;
      icon.innerHTML = `<img loading="lazy" decoding="async" src="${path}" alt="${cls}" style="width:20px;height:20px;object-fit:contain;display:block;">`;
    }
  });

  /* 2. sub-class-icon injection removed — ability icons baked into HTML */

  /* 3. Class icons above character names on Characters page */
  document.querySelectorAll(".char-card").forEach((card) => {
    const cls = card.dataset.class;
    const path = IMAGES.icons[cls];
    const placeholder = card.querySelector(".char-class-icon-placeholder");
    if (!placeholder) return;
    if (path) {
      const img = document.createElement("img");
      img.loading = "lazy";
      img.decoding = "async";
      img.src = path;
      img.alt = cls;
      img.className = "char-class-icon";
      placeholder.replaceWith(img);
    }
  });

  /* 4. Head portraits on patch history sub-section headers */
  document.querySelectorAll(".sub-entry").forEach((entry) => {
    const label = entry.querySelector(".sub-label");
    if (!label) return;
    const name = label.textContent.trim();
    const path = IMAGES.heads[name];
    if (!path) return;
    const portrait = entry.querySelector(".sub-portrait");
    if (portrait && portrait.dataset.imagePath !== path) {
      portrait.dataset.imagePath = path;
      portrait.innerHTML = `<img loading="lazy" decoding="async" src="${path}" alt="${name}" style="width:90px;height:50px;object-fit:cover;object-position:top center;border-radius:4px;display:block;">`;
    }
  });

  /* 5. Full body portraits on Characters page */
  document.querySelectorAll(".char-card").forEach((card) => {
    const name = card.dataset.name;
    if (!name) return;
    const path = IMAGES.portraits[name];
    if (!path) return;
    const col = card.querySelector(".char-portrait-col");
    if (!col) return;
    const existing = col.querySelector("img");
    if (existing) {
      if (existing.getAttribute("src") !== path) existing.src = path;
    } else {
      col.innerHTML = `<img loading="lazy" decoding="async" src="${path}" alt="${name}" style="max-width:100%;max-height:100%;width:auto;height:100%;object-fit:contain;object-position:center center;display:block;${name === "Elder Kraken" ? "transform:translateX(35px);" : ""}">`;
    }
    applyCardPortraitTweak(card);
  });

  /* 6b. Full body portraits on Patch History page — sync src from IMAGES.portraits */
  document
    .querySelectorAll("#history .sub-portrait-col img.fullbody")
    .forEach((img) => {
      const name = img.getAttribute("alt");
      if (!name) return;
      const id = Object.keys(VL_NAMES).find((k) => VL_NAMES[k] === name);
      if (id && VL_PORTRAITS[id]) {
        if (img.getAttribute("src") !== VL_PORTRAITS[id])
          img.src = VL_PORTRAITS[id];
      } else {
        const path = IMAGES.portraits[name];
        if (path && img.getAttribute("src") !== path) img.src = path;
      }
      const tw = PH_PORTRAIT_TWEAKS[name] || { s: 1.0, x: 0, y: 0 };
      img.style.transform =
        "translate(" +
        (tw.x || 0) +
        "%, " +
        (tw.y || 0) +
        "%) scale(" +
        (tw.s || 1.0) +
        ")" +
        (name === "Elder Kraken" ? " translateX(35px)" : "");
      img.style.transformOrigin = "center center";
    });

  /* 6. Weapon/ability images on Characters page */
  document.querySelectorAll(".char-card").forEach((card) => {
    const charName = card.dataset.name;
    if (!charName) return;
    card.querySelectorAll(".char-item-col").forEach((col) => {
      const itemName = col.querySelector(".item-name");
      if (!itemName) return;
      const key = `${charName} -- ${itemName.textContent.trim()}`;
      const path = IMAGES.items[key];
      if (!path) return;
      const existing = col.querySelector("img");
      if (existing) {
        if (existing.getAttribute("src") !== path) existing.src = path;
        applyCardIconTweak(existing, key);
      }
    });
  });
}
/* Weapon/ability icon placement (see CARD_ICON_TWEAKS; key = 'Character -- Item') */
function applyCardIconTweak(img, key) {
  const tw = CARD_ICON_TWEAKS[key] || { s: 1, x: 0, y: 0 };
  img.style.transform =
    "translate(" +
    (tw.x || 0) +
    "%, " +
    (tw.y || 0) +
    "%) scale(" +
    (tw.s || 1) +
    ")";
  img.style.transformOrigin = "center center";
}

// Character imagery is populated on the first Characters visit.
// Character selection also calls applyImages(), which now skips unchanged URLs.
// No page-wide MutationObserver or homepage-time character rendering is needed.
