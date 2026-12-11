(function (global) {
    'use strict';

    var CATEGORIES = [
        { id: 'kuchen', name: 'Kuchen & Torten', color: '#C85A32', icon: 'cake' },
        { id: 'blech', name: 'Blechkuchen', color: '#B86B35', icon: 'sheet' },
        { id: 'plaetzchen', name: 'Plätzchen & Kekse', color: '#C98A2C', icon: 'cookie' },
        { id: 'hefe', name: 'Hefeteig & Gebäck', color: '#B96444', icon: 'swirl' },
        { id: 'brot', name: 'Brot & Brötchen', color: '#8C5A3C', icon: 'bread' },
        { id: 'muffins', name: 'Muffins & Cupcakes', color: '#B55B6E', icon: 'muffin' },
        { id: 'herzhaft', name: 'Herzhaftes', color: '#5B7B5E', icon: 'savory' },
        { id: 'dessert', name: 'Desserts & Cremes', color: '#7D6085', icon: 'dessert' }
    ];

    var FORM_PRESETS = [
        { id: 'round-18', label: 'Springform Ø 18 cm', type: 'round', diameter: 18 },
        { id: 'round-20', label: 'Springform Ø 20 cm', type: 'round', diameter: 20 },
        { id: 'round-24', label: 'Springform Ø 24 cm', type: 'round', diameter: 24 },
        { id: 'round-26', label: 'Springform Ø 26 cm', type: 'round', diameter: 26 },
        { id: 'round-28', label: 'Springform Ø 28 cm', type: 'round', diameter: 28 },
        { id: 'loaf-25', label: 'Kastenform 25 cm', type: 'loaf', length: 25, width: 11 },
        { id: 'loaf-30', label: 'Kastenform 30 cm', type: 'loaf', length: 30, width: 11 },
        { id: 'rect-small', label: 'Auflaufform 20×30 cm', type: 'rect', width: 20, length: 30 },
        { id: 'rect-med', label: 'Auflaufform 24×34 cm', type: 'rect', width: 24, length: 34 },
        { id: 'rect-sheet', label: 'Backblech 30×40 cm', type: 'rect', width: 30, length: 40 },
        { id: 'muffin-12', label: 'Muffinform (12 Stück)', type: 'servings', count: 12, unitLabel: 'Muffins' },
        { id: 'servings', label: 'Stück / Portionen', type: 'servings', count: 12, unitLabel: 'Stück' }
    ];

    var MEASUREMENT_INGREDIENTS = [
        { id: 'mehl405', name: 'Weizenmehl (Type 405)', gPerTl: 3.5, gPerEl: 10, gPerCup: 125, gPerMl: 0.53, pkgG: null },
        { id: 'mehl550', name: 'Weizenmehl (Type 550 / Dinkel)', gPerTl: 4, gPerEl: 12, gPerCup: 130, gPerMl: 0.55, pkgG: null },
        { id: 'zucker', name: 'Zucker (fein / Kristallzucker)', gPerTl: 5, gPerEl: 15, gPerCup: 200, gPerMl: 0.85, pkgG: null },
        { id: 'puderzucker', name: 'Puderzucker', gPerTl: 3, gPerEl: 10, gPerCup: 120, gPerMl: 0.51, pkgG: 250 },
        { id: 'braunerzucker', name: 'Brauner Zucker (fest gepackt)', gPerTl: 5, gPerEl: 14, gPerCup: 210, gPerMl: 0.89, pkgG: null },
        { id: 'butter', name: 'Butter (weich / geschmolzen)', gPerTl: 5, gPerEl: 14, gPerCup: 227, gPerMl: 0.96, pkgG: 250 },
        { id: 'kakao', name: 'Backkakao (ungesüßt)', gPerTl: 3, gPerEl: 8, gPerCup: 90, gPerMl: 0.38, pkgG: null },
        { id: 'staerke', name: 'Speisestärke', gPerTl: 3.5, gPerEl: 10, gPerCup: 120, gPerMl: 0.51, pkgG: null },
        { id: 'haferflocken', name: 'Haferflocken (zart)', gPerTl: 3, gPerEl: 9, gPerCup: 90, gPerMl: 0.38, pkgG: 500 },
        { id: 'mandeln', name: 'Gemahlene Mandeln / Haselnüsse', gPerTl: 3.5, gPerEl: 10, gPerCup: 105, gPerMl: 0.44, pkgG: 200 },
        { id: 'milch', name: 'Milch / Buttermilch / Sahne', gPerTl: 5, gPerEl: 15, gPerCup: 240, gPerMl: 1.03, pkgG: null },
        { id: 'oel', name: 'Speiseöl (Raps / Sonnenblume)', gPerTl: 4.5, gPerEl: 13.5, gPerCup: 215, gPerMl: 0.91, pkgG: null },
        { id: 'honig', name: 'Honig / Ahornsirup', gPerTl: 7, gPerEl: 21, gPerCup: 340, gPerMl: 1.42, pkgG: null },
        { id: 'salz', name: 'Salz (fein)', gPerTl: 6, gPerEl: 18, gPerCup: 290, gPerMl: 1.22, pkgG: null },
        { id: 'backpulver', name: 'Backpulver', gPerTl: 4, gPerEl: 12, gPerCup: 190, gPerMl: 0.8, pkgG: 16 },
        { id: 'vanillezucker', name: 'Vanillezucker', gPerTl: 4, gPerEl: 12, gPerCup: 190, gPerMl: 0.8, pkgG: 8 },
        { id: 'zimt', name: 'Zimt (gemahlen)', gPerTl: 2.5, gPerEl: 8, gPerCup: 125, gPerMl: 0.53, pkgG: null },
        { id: 'quark', name: 'Speisequark / Joghurt', gPerTl: 5.5, gPerEl: 16, gPerCup: 245, gPerMl: 1.04, pkgG: 250 }
    ];

    var SUBSTITUTIONS = [
        {
            missing: '1 Ei (zum Backen)',
            category: 'Bindung & Lockerheit',
            alternatives: [
                '60 g Apfelmus (ideal für saftige Rührkuchen & Muffins)',
                '½ sehr reife, zerdrückte Banane (passt zu Schoko- & Nusskuchen)',
                '1 EL geschrotete Leinsamen oder Chiasamen + 3 EL warmes Wasser (10 Min. quellen lassen)',
                '60 g Naturjoghurt oder Quark (für Rührteig)'
            ],
            tip: 'Für reinen Eischnee (z. B. Biskuit oder Baiser) stattdessen 3 EL Aquafaba (Kichererbsenwasser) steif schlagen.'
        },
        {
            missing: 'Buttermilch (250 ml)',
            category: 'Milchprodukte',
            alternatives: [
                '240 ml Milch + 1 EL Zitronensaft oder Apfelessig (10 Min. stehen lassen)',
                '150 g Naturjoghurt + 100 ml Milch glatt rühren',
                '250 ml Kefir (1:1 ersetzbar)'
            ],
            tip: 'Die leichte Säure reagiert super mit Natron und macht Kuchen besonders fluffig.'
        },
        {
            missing: '1 Pck. Backpulver (16 g)',
            category: 'Triebmittel',
            alternatives: [
                '1 gestrichener TL Natron + 1 EL Zitronensaft oder Essig (oder 150 g Joghurt/Buttermilch im Teig)',
                '2 TL Weinsteinbackpulver (1:1 wie normales Backpulver)'
            ],
            tip: 'Teig mit Natron sofort backen, da die Triebkraft direkt beim Mischen mit Säure startet.'
        },
        {
            missing: '1 TL Natron',
            category: 'Triebmittel',
            alternatives: [
                '3 TL Backpulver (dafür ggf. eine kleine Prise Salz im Rezept weglassen)'
            ],
            tip: 'Backpulver enthält bereits Säure und treibt etwas milder als reines Natron.'
        },
        {
            missing: 'Frischhefe ↔ Trockenhefe',
            category: 'Hefe & Teig',
            alternatives: [
                '1 Würfel Frischhefe (42 g) = 2 Päckchen Trockenhefe (14 g)',
                '½ Würfel Frischhefe (21 g) = 1 Päckchen Trockenhefe (7 g)',
                'Faustregel: Gramm Frischhefe ÷ 3 = Gramm Trockenhefe'
            ],
            tip: 'Trockenhefe direkt mit dem Mehl vermischen (kein Vorteig nötig) und dem Teig ca. 10–15 Min. länger Ruhe gönnen.'
        },
        {
            missing: 'Butter (100 g)',
            category: 'Fette',
            alternatives: [
                '80 ml neutrales Speiseöl (z. B. Raps- oder Sonnenblumenöl – perfekt für saftige Rührkuchen!)',
                '100 g gute Backmargarine (1:1 für Mürbeteig und Streusel)',
                '100 g weiches Kokosöl (gibt eine dezente Note)'
            ],
            tip: 'Für knusprige Plätzchen & Mürbeteig bleibt feste Butter/Margarine besser als flüssiges Öl.'
        },
        {
            missing: 'Crème fraîche (200 g)',
            category: 'Milchprodukte',
            alternatives: [
                '200 g Schmand (1:1, hitzebeständig)',
                '150 g Mascarpone + 50 g Naturjoghurt',
                '200 g griechischer Joghurt (10 % Fett, für kalte Cremes)'
            ],
            tip: 'Saure Sahne hat weniger Fett und kann bei großer Hitze ausflocken – dort lieber 1 TL Stärke einrühren.'
        },
        {
            missing: 'Sahnesteif (1 Pck.)',
            category: 'Cremes & Sahne',
            alternatives: [
                '1 TL Speisestärke + 1 TL Puderzucker (gut mischen und beim Schlagen einrieseln)',
                '1 EL Mascarpone pro 200 ml Sahne mit aufschlagen'
            ],
            tip: 'Schüssel, Rührbesen und Sahne vorher richtig gut kühlen – dann wird sie auch ohne Hilfsmittel sehr stabil.'
        },
        {
            missing: 'Vanillezucker (1 Pck.)',
            category: 'Aromen & Zucker',
            alternatives: [
                '½ TL Vanillepaste oder 1 TL Vanilleextrakt + 1 EL normalen Zucker',
                'Mark aus ½ Vanilleschote + 1 EL Zucker'
            ],
            tip: 'Ausgekratzte Vanilleschoten einfach in ein Schraubglas mit normalem Zucker stecken – nach 2 Wochen hast du eigenen Vanillezucker!'
        },
        {
            missing: 'Speisestärke (1 EL)',
            category: 'Bindung & Lockerheit',
            alternatives: [
                '1 EL Vanille- oder Sahnepuddingpulver (passt wunderbar in Kuchen & Obstbeläge!)',
                '1½ EL Weizenmehl (zum Andicken von Fruchtfüllungen)'
            ],
            tip: 'Puddingpulver besteht fast komplett aus Stärke + Aroma – hervorragend für Käsekuchen und Biskuit.'
        },
        {
            missing: 'Puderzucker',
            category: 'Aromen & Zucker',
            alternatives: [
                'Normalen Kristallzucker 30 Sekunden im Hochleistungsmixer oder einer sauberen Kaffeemühle fein mahlen'
            ],
            tip: 'Für Zuckerguss bei Bedarf 1 kleine Prise Speisestärke untermischen.'
        },
        {
            missing: 'Schmand (200 g)',
            category: 'Milchprodukte',
            alternatives: [
                '200 g Crème fraîche',
                '150 g Quark (40 %) + 50 ml Sahne glatt rühren'
            ],
            tip: 'Funktioniert sowohl für Käsekuchen als auch für herzhafte Zwiebelkuchen.'
        },
        {
            missing: 'Schlagsahne (200 ml, im Teig)',
            category: 'Milchprodukte',
            alternatives: [
                '150 ml Vollmilch + 50 g geschmolzene Butter (für Rührteig oder Saucen)',
                '200 ml gekühlte Vollfett-Kokosmilch (auch aufschlagbar!)'
            ],
            tip: 'Zum Aufschlagen funktioniert Milch+Butter nicht – dafür braucht es echte Sahne oder gut gekühlte Kokoscreme.'
        },
        {
            missing: 'Zitronensaft (1 EL)',
            category: 'Aromen & Zucker',
            alternatives: [
                '1 EL Limettensaft oder Orangensaft',
                '½ EL heller Apfelessig (für Teige mit Natron – schmeckt man nach dem Backen nicht!)'
            ],
            tip: 'Für intensives Zitronenaroma ist vor allem der feine Schalenabrieb einer Bio-Zitrone entscheidend.'
        }
    ];

    var COMMON_PANTRY_GROUPS = [
        {
            title: 'Immer im Haus (Grundvorrat)',
            items: ['Mehl', 'Zucker', 'Puderzucker', 'Brauner Zucker', 'Vanillezucker', 'Salz', 'Backpulver', 'Natron', 'Speisestärke', 'Zimt', 'Backkakao', 'Speiseöl', 'Honig']
        },
        {
            title: 'Kühlregal & Eier',
            items: ['Eier', 'Butter', 'Milch', 'Sahne', 'Quark', 'Frischkäse', 'Schmand', 'Joghurt', 'Buttermilch', 'Frischhefe']
        },
        {
            title: 'Obst & Frisches',
            items: ['Äpfel', 'Zitronen', 'Kirschen', 'Beeren', 'Bananen', 'Birnen', 'Pflaumen', 'Rhabarber', 'Orangen']
        },
        {
            title: 'Nüsse, Schoko & Extras',
            items: ['Trockenhefe', 'Gemahlene Mandeln', 'Haselnüsse', 'Walnüsse', 'Zartbitterschokolade', 'Vollmilchschokolade', 'Haferflocken', 'Rosinen', 'Marmelade', 'Puddingpulver']
        }
    ];

    var DEFAULT_STAPLES = ['Mehl', 'Zucker', 'Vanillezucker', 'Salz', 'Backpulver', 'Speiseöl', 'Zimt'];

    function createInitialState() {
        return {
            version: 1,
            initialized: true,
            settings: {
                theme: 'light',
                roundGrams: false,
                timerSound: true,
                printCompact: false
            },
            collections: [],
            pantry: {
                staples: DEFAULT_STAPLES.slice(),
                available: []
            },
            shoppingList: [],
            recipes: [],
            syncMeta: {
                deletedRecipes: {},
                deletedCollections: {},
                deletedShopping: {}
            }
        };
    }

    global.BackbuchSeed = {
        CATEGORIES: CATEGORIES,
        FORM_PRESETS: FORM_PRESETS,
        MEASUREMENT_INGREDIENTS: MEASUREMENT_INGREDIENTS,
        SUBSTITUTIONS: SUBSTITUTIONS,
        COMMON_PANTRY_GROUPS: COMMON_PANTRY_GROUPS,
        DEFAULT_STAPLES: DEFAULT_STAPLES,
        createInitialState: createInitialState
    };
})(window);
