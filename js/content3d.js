/* Catena Labs: texts and their places on the timeline.
   Everything a non-developer may want to edit lives in this file.

   The film is one dive through seven pictures: seven links of a chain ("catena" is Italian for chain).
   `f(n)` is the moment the film's frame n is on screen (24 frames a second, 0 to 920; film/film2.py makes them).
   36 the fleet, and the way between its ships · 214 under the arcade · 330 the exchange · 392 the tulips · 520 the bubble ·
   610 the cotton office · 700 the crash · 782 the break-in · 898 the fleet in digits.
   `at(id, sec)` is a moment outside the film: `sec` seconds into the part called `id`. The parts are
   hero · in (the glide down the salon and into the painting) · ch1 · ch2 · out (back into the salon, in winter) · finale · return. */
export function buildContent(at, end) {
  const f = (n) => (n <= 440 ? at('ch1', n / 24) : at('ch2', (n - 440) / 24));

  /* ---- The seven links (card, rail, overlay) ---- */
  const link = (start, stop, id, cardCaption, overlay) => ({ start, end: stop, cardCaption, thumb: `assets/paintings/${id}-thumb.webp`, overlay: { image: `assets/paintings/${id}.webp`, ...overlay } });
  const CHAPTERS = [
    link(f(40), f(200), 'fleet', '1/7, The Return to Amsterdam', {
      year: '1599', title: 'The Return to Amsterdam',
      label: ['Hendrick Cornelisz Vroom', 'Oil on canvas', 'Rijksmuseum, Amsterdam'],
      alt: 'Four large Dutch ships with flags flying, surrounded by many small boats, on green water off Amsterdam.',
      text: [
        'On 19 July 1599 four ships came home from the East Indies, and Amsterdam rowed out to meet them. Each voyage was still paid for by its own small group of merchants.',
        'In March 1602 the Dutch East India Company took over the trade, with a monopoly it went on to enforce by violence. Any resident could buy a share. When the Amsterdam book closed in August, it held 1,143 names.',
      ],
    }),
    link(f(200), f(384), 'exchange', '2/7, The Old Exchange', {
      year: 'c. 1670', title: 'The Old Exchange of Amsterdam',
      label: ['Job Berckheyde', 'Oil on canvas, 85.5 × 105.5 cm', 'Museum Boijmans Van Beuningen, Rotterdam'],
      alt: 'Merchants in black cloaks and hats talk under the arcades of a sunlit courtyard.',
      text: [
        'Hendrick de Keyser’s exchange opened in 1611. Merchants traded in its open court, and the shares of the East India Company were among the things they traded.',
        'In 1688 Joseph de la Vega described the market in Confusion of Confusions, a book of dialogues. It already covers options, futures, and buying on margin.',
      ],
    }),
    link(f(384), f(508), 'tulip', '3/7, Flora’s Wagon of Fools', {
      year: 'c. 1637', title: 'Flora’s Wagon of Fools',
      label: ['Hendrik Gerritsz Pot', 'Oil on panel, 61 × 83 cm', 'Frans Hals Museum, Haarlem'],
      alt: 'The goddess Flora, holding tulips, rides a sailing wagon with men in fools’ caps while townspeople follow.',
      text: [
        'Flora rides along the shore with an armful of tulips. Her crew wear fools’ caps, and the people of the town leave their work to follow.',
        'Bulbs changed hands on paper while they were still in the ground. In the first week of February 1637 the bids stopped. Many historians now think the damage was smaller than the legend.',
      ],
    }),
    link(f(508), f(600), 'hogarth', '4/7, The South Sea Scheme', {
      year: '1721', title: 'The South Sea Scheme',
      label: ['William Hogarth', 'Etching and engraving'],
      alt: 'A satirical print: investors ride a merry-go-round above a crowded London street.',
      text: [
        'Hogarth put London’s investors on a merry-go-round. The sign above them asks who will ride.',
        'Isaac Newton did. He sold most of his South Sea shares at a profit in the spring of 1720, then bought back in June, close to the top. A modern study puts his loss in the tens of thousands of pounds. He still died rich.',
      ],
    }),
    link(f(600), f(690), 'cotton', '5/7, A Cotton Office', {
      year: '1873', title: 'A Cotton Office in New Orleans',
      label: ['Edgar Degas', 'Oil on canvas, 73 × 92 cm', 'Musée des Beaux-Arts, Pau'],
      alt: 'Men in dark suits inspect cotton on a long table while one of them reads a newspaper.',
      text: [
        'Degas painted the office of his uncle Michel Musson, who sits in front, testing the cotton between his fingers.',
        'Steamships had needed 7 to 15 days to bring the Liverpool price across the ocean. The cable of 1866 brought it almost at once. The gap between the two markets narrowed, and more cotton was shipped.',
      ],
    }),
    link(f(690), f(784), 'crash', '6/7, Wall Street, 1929', {
      year: '1929', title: 'Black Thursday',
      label: ['Associated Press', 'Photograph, 24 October 1929', 'New York'],
      alt: 'A dense crowd in hats fills the street outside the New York Stock Exchange.',
      text: [
        'By the end of the day 12.9 million shares had changed hands, a record. The ticker could not print that fast and ran about four hours late.',
        'The people in the street knew that prices were falling. They could not know how far.',
      ],
    }),
    link(f(784), at('out'), 'code', '7/7, The Fleet in Digits', {
      year: '2026', title: 'The Fleet in Digits',
      label: ['Catena Labs', 'Software', 'Zürich'],
      alt: 'The ships of the first painting, drawn in glowing golden digits on a dark sea.',
      text: [
        'This is the painting the film began with, redrawn as 21,600 digits. The digits are random. The picture lies in how brightly each one shines.',
        'Nasdaq opened in 1971 as a system that showed prices on screens. Since then, more and more of the market has been written in software.',
      ],
    }),
  ];

  /* The moments at which each text, and the card of its picture, is on screen. */
  const ON = { fleet: [f(42), f(166)], exchange: [f(224), f(362)], tulip: [f(393), f(462)], hogarth: [f(521), f(582)], cotton: [f(611), f(672)], crash: [f(701), f(749)] };
  const CARD_RANGES = [...Object.values(ON), [f(890), at('out', 0.3)]];

  /* Rail is visible from the painting to the way out. */
  const RAIL_RANGE = [f(38), at('out', 0.4)];

  /* ---- Scenes (texts over the film) ----
     type 'title'  : small label + big title bottom left, paragraph on the right
     type 'center' : one line in the middle of the screen
     a title scene may leave out its title or its body
     width         : paragraph width in design pixels (1440 grid): 244, the width of the painting card it stands under
     phoneWidth    : its width on a phone (390 grid), where every paragraph sits in the middle of the screen
     scrim         : over the film every text sits on a soft dark scrim, 0.55 dark in its middle; a scene over bright
                     frames sets a darker one, so the paragraph keeps a contrast of 4.5:1
     <br class="wide"> in a title breaks the line on a computer only */
  const SCENES = [
    {
      id: 'hero', type: 'title', ranges: [[0, at('in', 1.6)], [at('return', 4.84), end + 1]],   // also on at the very end, so the wrap to the top changes nothing
      label: 'Catena Labs GmbH, Zürich', // the name alone: the painting speaks
    },
    {
      id: 'fleet', type: 'title', range: ON.fleet,
      label: 'Amsterdam, 1602', title: 'Sharing<br>the risk',
      body: 'A lost ship could ruin a merchant. So the Dutch East India Company sold shares to anyone who wanted one. 1,143 people in Amsterdam did.', width: 244, phoneWidth: 308, scrim: 0.85,
    },
    {
      id: 'exchange', type: 'title', range: ON.exchange,
      label: 'The Amsterdam Exchange, 1611', title: 'Naming<br>the price',
      body: 'A share could be sold on, so it needed a price. Merchants met in one courtyard to argue over it.', width: 244, phoneWidth: 308, scrim: 0.85,
    },
    {
      id: 'tulip', type: 'title', range: ON.tulip,
      label: 'Haarlem, February 1637', title: 'Promises<br>in bloom',
      body: 'Tulip bulbs were sold on paper while they were still in the ground. Then one day, at an auction in Haarlem, nobody bid.', width: 244, phoneWidth: 308, scrim: 0.85,
    },
    {
      id: 'hogarth', type: 'title', range: ON.hogarth,
      label: 'London, 1720', title: 'Genius is<br>no hedge',
      body: 'Isaac Newton sold his South Sea shares at a profit. Then he bought back in near the top, and lost a fortune.', width: 244, phoneWidth: 308, scrim: 0.92,
    },
    {
      id: 'cotton', type: 'title', range: ON.cotton,
      label: 'New Orleans, 1873', title: 'The price<br>by wire',
      body: 'News of the cotton price in Liverpool used to cross the ocean by ship, in a week or two. After the cable of 1866, it took almost no time.', width: 244, phoneWidth: 308, scrim: 0.85,
    },
    {
      id: 'crash', type: 'title', range: ON.crash,
      label: 'New York, 24 October 1929', title: 'Faster than<br>the tape',
      body: 'Almost 13 million shares were sold in a day. The ticker ran four hours late, and the crowd waited for prices that were already gone.', width: 244, phoneWidth: 308, scrim: 0.92,
    },
    { id: 'screen', type: 'center', range: [f(757), f(782)], text: 'In 1971 Nasdaq put the prices on screens.', phoneWidth: 260, scrim: 0.92 },
    { id: 'digits', type: 'center', range: [f(890), at('out', 0.5)], text: 'The same ships, written in code.', phoneWidth: 260, scrim: 0.92 },
    {
      id: 'finale', type: 'title', range: [at('out', 3.9), at('return', 0.55)],
      label: 'The seventh link', title: 'Now it runs<br>on code.',
      body: 'Risk, price, trust, news, speed: each link solved one problem and exposed the next. Today the links are algorithms and software. We build both.', width: 244, phoneWidth: 320,
      bodyRange: [at('out', 3.9), at('finale', 3.1)],   // paragraph gives way to the button
    },
  ];

  /* "Watch again" is offered in the salon in winter. Scrolling on does the same as the button. */
  const AGAIN_RANGE = [at('finale', 3.1), at('return', 0.55)];

  /* How long the button takes to play the return to the salon by day, in milliseconds. */
  const AGAIN_MS = 5200;

  /* The scroll hint reads "watch again" from the way out of the last painting until the salon by day is back. */
  const HINT_AGAIN_RANGE = [at('out', 3.9), at('return', 4.84)];

  /* The paintings may not be touched: where the cursor says so (the salon at rest, by day and in winter). */
  const TOUCH_RANGES = [[0, at('in', 1.2)], [at('out', 4.2), at('return', 0.9)], [at('return', 4.84), end + 1]];

  return { CHAPTERS, CARD_RANGES, RAIL_RANGE, SCENES, AGAIN_RANGE, AGAIN_MS, HINT_AGAIN_RANGE, TOUCH_RANGES };
}
