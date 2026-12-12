import type { SezioneMenu } from "./tipi";

/**
 * Menu di La Cantera, trascritto da assets/menu/MENU_PRANZO.pdf e MENU_CENA.pdf.
 * Refusi dei PDF corretti: hummus, crostini, salmon toast, rosmarino.
 * I dolci vengono dalla carta "mès que un bar" (video del locale), confermata dal
 * committente il 12/12/2026: prezzo unico 6,00.
 */
export const menu: SezioneMenu[] = [
  {
    titolo: "da condividere",
    id: "da-condividere",
    piatti: [
      { nome: "hummus tiepido di cannellini, broccoli, radicchio tardivo, olive e cipolla in agrodolce con crackers all’origano fatti in casa", prezzo: "11.00" },
      { nome: "cartoccio di falafel con patate fritte e salsa di mandorle", prezzo: "12.00" },
      { nome: "zucca delica arrosto, finferli e salsina allo shiro miso", prezzo: "11.00" },
      { nome: "crocchetta di bollito con maionese alla senape e la nostra giardiniera", prezzo: "11.00" },
    ],
  },
  {
    titolo: "i crostini",
    id: "i-crostini",
    servizio: "c",
    disegno: "tavolata",
    piatti: [
      { nome: "stracciatella, culatello e fichi caramellati", prezzo: "8.00" },
      { nome: "crema di zucca e formaggio di fossa", prezzo: "8.00" },
      { nome: "mousse di squacquerone e marmellata di cipolla", prezzo: "8.00" },
      { nome: "patate, scamorza e salsiccia", prezzo: "8.00" },
      { nome: "girotondo di crostini misti", prezzo: "18.00" },
    ],
  },
  {
    titolo: "le insalate",
    id: "le-insalate",
    servizio: "p",
    nota: "a richiesta cipolla in agrodolce",
    disegno: "tavolata",
    piatti: [
      { nome: "la mediterranea: gentilina, datterini, mozzarella, tonno, uovo sodo e olive taggiasche", prezzo: "11.00" },
      { nome: "la greca: gentilina, datterini, cetrioli, feta, olive taggiasche e origano", prezzo: "12.00" },
    ],
  },
  {
    titolo: "le paste",
    id: "le-paste",
    piatti: [
      { nome: "tagliatelle tirate a mano al ragù", prezzo: "11.00" },
      { nome: "strozzapreti al pesto di cavolo nero e mandorle, con chips al sesamo", prezzo: "12.00" },
      { nome: "monfettino risottato con crema di zucca, fonduta di morozzo e speck croccante", prezzo: "13.00" },
      { nome: "bottoni di pasta all’uovo ripieni di burrata affumicata, con pioppini al profumo di timo", prezzo: "14.00" },
      { nome: "cappelletti in brodo di carne", prezzo: "13.00", servizio: "p" },
      { nome: "pasta in brodo di carne del giorno", prezzo: "11.00", servizio: "p" },
    ],
  },
  {
    titolo: "i secondi",
    id: "i-secondi",
    piatti: [
      { nome: "tagliata di black angus con misticanza e patate arrosto", prezzo: "20.00" },
      { nome: "guancia di vitello brasata al sangiovese, con purè di patate ed erbette saltate", prezzo: "20.00" },
      { nome: "tentacolo di polpo alla piastra con crema di topinambur, le sue chips, salsa alla paprika e mela verde", prezzo: "20.00" },
      { nome: "roast beef con misticanza, salsa alla senape e patate arrosto", prezzo: "13.50", servizio: "p" },
    ],
  },
  {
    titolo: "dall’orto",
    id: "dall-orto",
    piatti: [
      { nome: "patate arrosto alle erbe aromatiche con salsa yogurt", prezzo: "5.50" },
      { nome: "bietole e cicorie saltate in padella", prezzo: "5.50" },
      { nome: "padellina di verdure", prezzo: "5.50" },
    ],
  },
  {
    titolo: "i classici",
    id: "i-classici",
    piatti: [
      { nome: "pollo al curry indiano con riso basmati e julienne di verdure", prezzo: "14.50" },
      { nome: "curry thai con riso basmati, zuppa di latte di cocco, verdure, gamberi o ceci", prezzo: "14.50" },
      { nome: "lenticchie verdi speziate con spinacino, riso basmati, scorza di lime e piada sfogliata", prezzo: "14.00" },
      { nome: "williamsburger: 250 g di manzo, cheddar, insalata, pomodoro, bacon e uovo all’occhio di bue, con patate arrosto", prezzo: "14.00" },
      { nome: "salmon toast con philadelphia, avocado, salmone affumicato e misticanza", prezzo: "13.00", servizio: "p" },
    ],
  },
];

/** I dolci, in formazione come nella carta "mès que un bar". Ordine = posizioni in campo. */
export const dolci: SezioneMenu = {
  titolo: "i dolci",
  id: "i-dolci",
  nota: "6,00 ciascuno",
  piatti: [
    { nome: "cremoso alla gianduia, crumble al muscovado, lamponi e pralinato di arachidi", prezzo: "6.00", maglia: 9 },
    { nome: "mascarpone con scaglie di cioccolato", prezzo: "6.00", maglia: 11 },
    { nome: "torta caprese al cioccolato e ciuffo di mascarpone", prezzo: "6.00", maglia: 8 },
    { nome: "crema catalana", prezzo: "6.00", maglia: 10, capitano: true },
    { nome: "gelato al fiordilatte con amarene e noci caramellate", prezzo: "6.00", maglia: 6 },
  ],
};

export const pane: SezioneMenu = {
  titolo: "il pane",
  id: "il-pane",
  nota: "tutti i giorni trovate le paste fatte in casa e i lievitati artigianali della nostra cucina",
  piatti: [
    { nome: "grissinini al sesamo nero" },
    { nome: "pane di semola con lievito madre" },
    { nome: "focaccia ai sette cereali con sale maldon, timo e rosmarino, 72 ore di lievitazione" },
  ],
};
