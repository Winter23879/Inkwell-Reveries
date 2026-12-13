export const CHARACTER_ROSTER = {
  maya: {
    id: 'maya',
    name: 'Sameeksha Verma',
    color: '#38bdf8',
    expressions: ['tired', 'teasing', 'warm', 'smiling', 'laughing', 'frozen', 'sympathetic', 'crying', 'injured_icu'],
  },
  raj: {
    id: 'raj',
    name: 'Deepak Verma (Dad)',
    color: '#f59e0b',
    expressions: ['scraping', 'proud', 'warm', 'smiling', 'worried', 'crying'],
  },
  leo: {
    id: 'leo',
    name: 'Siddharth "Sid" Verma',
    color: '#34d399',
    expressions: ['rushing', 'teasing', 'worried', 'crying'],
  },
  mom: {
    id: 'mom',
    name: 'Sunita Verma (Mom)',
    color: '#f472b6',
    expressions: ['calm', 'smiling', 'warm', 'worried', 'crying'],
  },
  priya: {
    id: 'priya',
    name: 'Priya',
    color: '#a78bfa',
    expressions: ['waving', 'stressed', 'hopeful', 'beaming'],
  },
  aarav: {
    id: 'aarav',
    name: 'Aarav',
    color: '#60a5fa',
    expressions: ['tired', 'dry', 'relieved', 'nostalgic'],
  },
  verma: {
    id: 'verma',
    name: 'Prof. Verma',
    color: '#94a3b8',
    expressions: ['stern', 'grudging'],
  },
};

export const SCENE_BACKGROUNDS = [
  { id: 'bedroom', label: 'Sameeksha’s Bedroom (Dawn)' },
  { id: 'kitchen', label: 'Morning Kitchen (Home)' },
  { id: 'studio', label: '3rd-Floor Architecture Studio' },
  { id: 'cafeteria', label: 'Campus Cafeteria' },
  { id: 'icu', label: 'St. Jude’s General Hospital (ICU)' },
  { id: 'hospital_corridor', label: 'St. Jude’s Hospital Corridor' },
  { id: 'cremation_ground', label: 'Cremation Ground (Riverbank)' },
  { id: 'bank_office', label: 'Bank Branch Office' },
];

export const INITIAL_CHAPTERS = [
  {
    id: 'ch1',
    number: '01',
    title: 'Chapter 1',
    subtitle: 'Monsoon Dawn, Burnt Toast & Cardamom Tea',
    publishedAt: '14 Oct 2026',
    lines: [
      // --- SCENE 0: SAMEEKSHA'S BEDROOM (MONSOON DAWN) ---
      {
        id: 'b1',
        bg: 'bedroom',
        weather: 'cloudy',
        bgm: 'auto',
        sfx: 'thunder',
        speaker: null,
        stageChars: [],
        text: 'Sameeksha knew it would rain before she opened her eyes.',
      },
      {
        id: 'b2',
        bg: 'bedroom',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: null,
        stageChars: [{ charId: 'maya', expression: 'tired', position: 'center' }],
        text: 'The room was cooler than usual, with wet-earth air coming in through the balcony louvers. Pale dawn light lay across the posters and floor plans taped to her wall while the ceiling fan turned overhead.',
      },
      {
        id: 'b3',
        bg: 'bedroom',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: null,
        stageChars: [{ charId: 'maya', expression: 'tired', position: 'center' }],
        text: 'Her drafting board was on the floor beside the bed, under crumpled tracing paper, three mechanical pencils, and a mug of coffee gone cold around two in the morning. Her neck hurt from the elevation sheets. The alarm had not gone off yet.',
      },
      {
        id: 'b4',
        bg: 'bedroom',
        weather: 'cloudy',
        bgm: 'auto',
        sfx: 'saucepan',
        speaker: null,
        stageChars: [{ charId: 'maya', expression: 'warm', position: 'center' }],
        text: 'From downstairs came the clatter of a steel saucepan, then her father\'s off-key humming.',
      },
      {
        id: 'b5',
        bg: 'bedroom',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: null,
        stageChars: [{ charId: 'maya', expression: 'smiling', position: 'center' }],
        text: 'Sameeksha pressed her face into the pillow, smiled, and threw off the blanket.',
      },

      // --- SCENE 1: MORNING KITCHEN ---
      {
        id: 'l1',
        bg: 'kitchen',
        weather: 'cloudy',
        bgm: 'auto',
        sfx: 'whoosh',
        speaker: null,
        stageChars: [{ charId: 'raj', expression: 'scraping', position: 'right' }],
        text: 'By the time she came down in an oversized sweatshirt, hair tied in a loose knot, the kitchen smelled of cardamom tea and burnt toast.',
      },
      {
        id: 'l2',
        bg: 'kitchen',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: null,
        stageChars: [
          { charId: 'maya', expression: 'tired', position: 'left' },
          { charId: 'raj', expression: 'scraping', position: 'right' },
        ],
        text: 'Her father stood at the sink, scraping a blackened slice of bread with a butter knife. His shirt was half-tucked. His reading glasses sat low on his nose.',
      },
      {
        id: 'l3',
        bg: 'kitchen',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'maya',
        stageChars: [
          { charId: 'maya', expression: 'teasing', position: 'left' },
          { charId: 'raj', expression: 'scraping', position: 'right' },
        ],
        text: '"You know," Sameeksha said, voice rough with sleep, "normal people throw the toast out."',
      },
      {
        id: 'l4',
        bg: 'kitchen',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'raj',
        stageChars: [
          { charId: 'maya', expression: 'teasing', position: 'left' },
          { charId: 'raj', expression: 'proud', position: 'right' },
        ],
        text: 'He did not look around. "Waste. No resilience in your generation. Scrape the carbon off, add butter, and it becomes rustic."',
      },
      {
        id: 'l5',
        bg: 'kitchen',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'maya',
        stageChars: [
          { charId: 'maya', expression: 'teasing', position: 'left' },
          { charId: 'raj', expression: 'proud', position: 'right' },
        ],
        text: '"Dad. It\'s smoking."',
      },
      {
        id: 'l6',
        bg: 'kitchen',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'raj',
        stageChars: [
          { charId: 'maya', expression: 'tired', position: 'left' },
          { charId: 'raj', expression: 'warm', position: 'right' },
        ],
        text: '"That\'s steam." He turned, set the plate on the counter like a waiter, and saw her face. "Morning, beta. You slept? I passed your room at two. Light was still on."',
      },
      {
        id: 'l7',
        bg: 'kitchen',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'maya',
        stageChars: [
          { charId: 'maya', expression: 'tired', position: 'left' },
          { charId: 'raj', expression: 'warm', position: 'right' },
        ],
        text: 'Sameeksha rubbed her eye and took an apple slice from the board. "Jury next week. My elevations still look wrong."',
      },
      {
        id: 'l8',
        bg: 'kitchen',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'raj',
        stageChars: [
          { charId: 'maya', expression: 'smiling', position: 'left' },
          { charId: 'raj', expression: 'smiling', position: 'right' },
        ],
        text: '"Wrong, but with effort," he said. "That counts."',
      },
      {
        id: 'l9',
        bg: 'kitchen',
        weather: 'cloudy',
        bgm: 'auto',
        sfx: 'pop',
        speaker: null,
        stageChars: [
          { charId: 'maya', expression: 'smiling', position: 'left' },
          { charId: 'leo', expression: 'rushing', position: 'center' },
          { charId: 'raj', expression: 'warm', position: 'right' },
        ],
        text: 'Footsteps came down the stairs. Siddharth slid into the kitchen with one sneaker untied and his backpack hanging off one shoulder. He looked at the toast, then at Sameeksha.',
      },
      {
        id: 'l10',
        bg: 'kitchen',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'leo',
        stageChars: [
          { charId: 'maya', expression: 'teasing', position: 'left' },
          { charId: 'leo', expression: 'teasing', position: 'center' },
          { charId: 'raj', expression: 'warm', position: 'right' },
        ],
        text: '"Morning, Dad," Sid said, grabbing an apple. "Early lab."',
      },
      {
        id: 'l11',
        bg: 'kitchen',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'raj',
        stageChars: [
          { charId: 'maya', expression: 'laughing', position: 'left' },
          { charId: 'leo', expression: 'rushing', position: 'center' },
          { charId: 'raj', expression: 'warm', position: 'right' },
        ],
        text: '"Sit for five minutes—"',
      },
      {
        id: 'l12',
        bg: 'kitchen',
        weather: 'cloudy',
        bgm: 'auto',
        sfx: 'whoosh',
        speaker: 'leo',
        stageChars: [
          { charId: 'maya', expression: 'laughing', position: 'left' },
          { charId: 'leo', expression: 'teasing', position: 'center' },
          { charId: 'raj', expression: 'smiling', position: 'right' },
        ],
        text: '"Love you, bye!" Sid was already at the door. He stuck his tongue out at Sameeksha and disappeared.',
      },
      {
        id: 'l13',
        bg: 'kitchen',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'raj',
        stageChars: [
          { charId: 'maya', expression: 'warm', position: 'left' },
          { charId: 'raj', expression: 'smiling', position: 'right' },
        ],
        text: '"Traitors," he muttered, pouring tea into two chipped mugs.',
      },
      {
        id: 'l14',
        bg: 'kitchen',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'mom',
        stageChars: [
          { charId: 'maya', expression: 'warm', position: 'left' },
          { charId: 'mom', expression: 'calm', position: 'center' },
          { charId: 'raj', expression: 'smiling', position: 'right' },
        ],
        text: '"Let him go, Deepak," Sunita said, coming in with a cardigan over her arm. She kissed the top of Sameeksha\'s head, then fixed the crooked collar of Raj\'s shirt. "If you didn\'t keep the toaster on full, your children wouldn\'t run."',
      },
      {
        id: 'l15',
        bg: 'kitchen',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'raj',
        stageChars: [
          { charId: 'maya', expression: 'laughing', position: 'left' },
          { charId: 'mom', expression: 'smiling', position: 'center' },
          { charId: 'raj', expression: 'proud', position: 'right' },
        ],
        text: '"I like it crunchy."',
      },
      {
        id: 'l16',
        bg: 'kitchen',
        weather: 'cloudy',
        bgm: 'auto',
        sfx: 'mug',
        speaker: 'maya',
        stageChars: [
          { charId: 'maya', expression: 'teasing', position: 'left' },
          { charId: 'mom', expression: 'smiling', position: 'center' },
          { charId: 'raj', expression: 'smiling', position: 'right' },
        ],
        text: '"You like charcoal," Sameeksha said, taking the warm mug he pushed toward her.',
      },
      {
        id: 'l17',
        bg: 'kitchen',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: null,
        stageChars: [
          { charId: 'maya', expression: 'warm', position: 'left' },
          { charId: 'mom', expression: 'warm', position: 'center' },
          { charId: 'raj', expression: 'warm', position: 'right' },
        ],
        text: 'The tea was too sweet, heavy on ginger. Sunita packed a tiffin by the stove. Raj muttered at the newspaper headline and turned the page too hard.',
      },
      {
        id: 'l18',
        bg: 'kitchen',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'mom',
        stageChars: [
          { charId: 'maya', expression: 'warm', position: 'left' },
          { charId: 'mom', expression: 'warm', position: 'right' },
        ],
        text: '"Umbrella," Sunita said, glancing at the grey sky over the rooftops. "Forecast said rain by noon."',
      },
      {
        id: 'l19',
        bg: 'kitchen',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'maya',
        stageChars: [
          { charId: 'maya', expression: 'smiling', position: 'left' },
          { charId: 'mom', expression: 'warm', position: 'right' },
        ],
        text: '"I\'ll be fine. Bus to studio, that\'s it."',
      },
      {
        id: 'l20',
        bg: 'kitchen',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'mom',
        stageChars: [
          { charId: 'maya', expression: 'smiling', position: 'left' },
          { charId: 'mom', expression: 'calm', position: 'right' },
        ],
        text: '"You say that every time. Then you come home soaked."',
      },
      {
        id: 'l21',
        bg: 'kitchen',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'maya',
        stageChars: [
          { charId: 'maya', expression: 'warm', position: 'left' },
          { charId: 'mom', expression: 'smiling', position: 'right' },
        ],
        text: 'Sameeksha took the blue umbrella from the stand and lifted her portfolio tube onto her shoulder. "Okay, okay. Keep some curry for me?"',
      },
      {
        id: 'l22',
        bg: 'kitchen',
        weather: 'cloudy',
        bgm: 'auto',
        sfx: 'chime',
        speaker: 'mom',
        stageChars: [
          { charId: 'maya', expression: 'smiling', position: 'left' },
          { charId: 'mom', expression: 'warm', position: 'right' },
        ],
        text: '"Always," Sunita said. "Go."',
      },

      // --- SCENE 2: 3RD-FLOOR ARCHITECTURE STUDIO ---
      {
        id: 'l23',
        bg: 'studio',
        weather: 'cloudy',
        bgm: 'auto',
        sfx: 'whoosh',
        speaker: null,
        stageChars: [{ charId: 'maya', expression: 'tired', position: 'center' }],
        text: 'By the time Sameeksha reached the architecture block, the sky had turned the colour of wet slate. The third-floor studio was already loud with pencil clicks, paper, and a low playlist leaking from someone\'s headphones.',
      },
      {
        id: 'l24',
        bg: 'studio',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'priya',
        stageChars: [
          { charId: 'priya', expression: 'waving', position: 'left' },
          { charId: 'aarav', expression: 'tired', position: 'right' },
        ],
        text: '"Sameeksha! Here." Priya waved from the window table. Two sweating cups of iced coffee sat beside a pile of tracing paper. Aarav was slumped in the chair next to her, hoodie up.',
      },
      {
        id: 'l25',
        bg: 'studio',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'priya',
        stageChars: [
          { charId: 'priya', expression: 'stressed', position: 'left' },
          { charId: 'maya', expression: 'smiling', position: 'center' },
          { charId: 'aarav', expression: 'tired', position: 'right' },
        ],
        text: '"Tell me you brought the floor plans," Priya said as Sameeksha dropped her bag. "If not, I\'m leaving for the mountains."',
      },
      {
        id: 'l26',
        bg: 'studio',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'maya',
        stageChars: [
          { charId: 'priya', expression: 'stressed', position: 'left' },
          { charId: 'maya', expression: 'teasing', position: 'center' },
          { charId: 'aarav', expression: 'tired', position: 'right' },
        ],
        text: '"Good morning to you too." Sameeksha pulled the tube off her shoulder. "I brought them. If Verma asks about the east stairwell, we call it structural settling."',
      },
      {
        id: 'l27',
        bg: 'studio',
        weather: 'cloudy',
        bgm: 'auto',
        sfx: 'tension',
        speaker: 'aarav',
        stageChars: [
          { charId: 'priya', expression: 'stressed', position: 'left' },
          { charId: 'maya', expression: 'tired', position: 'center' },
          { charId: 'aarav', expression: 'dry', position: 'right' },
        ],
        text: '"Verma is in a bad mood," Aarav said, rubbing his face. "He made a second-year redo a model because of the balsa colour."',
      },
      {
        id: 'l28',
        bg: 'studio',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'maya',
        stageChars: [
          { charId: 'priya', expression: 'stressed', position: 'left' },
          { charId: 'maya', expression: 'teasing', position: 'center' },
          { charId: 'aarav', expression: 'dry', position: 'right' },
        ],
        text: '"You\'re lying."',
      },
      {
        id: 'l29',
        bg: 'studio',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'aarav',
        stageChars: [
          { charId: 'priya', expression: 'stressed', position: 'left' },
          { charId: 'maya', expression: 'tired', position: 'center' },
          { charId: 'aarav', expression: 'dry', position: 'right' },
        ],
        text: '"I wish." He nodded toward the studio door. "He\'s coming this side."',
      },
      {
        id: 'l30',
        bg: 'studio',
        weather: 'rain',
        bgm: 'auto',
        speaker: null,
        stageChars: [
          { charId: 'priya', expression: 'stressed', position: 'left' },
          { charId: 'maya', expression: 'tired', position: 'center' },
          { charId: 'aarav', expression: 'tired', position: 'right' },
        ],
        text: 'Rain hit the tall windows in hard lines. The room got dimmer, and everyone bent lower over their sheets.',
      },
      {
        id: 'l31',
        bg: 'studio',
        weather: 'rain',
        bgm: 'auto',
        speaker: 'priya',
        stageChars: [
          { charId: 'priya', expression: 'stressed', position: 'left' },
          { charId: 'maya', expression: 'warm', position: 'center' },
          { charId: 'aarav', expression: 'tired', position: 'right' },
        ],
        text: 'Priya dropped her head onto her arms. "Why architecture? Literature students sit under trees and cry about poems."',
      },
      {
        id: 'l32',
        bg: 'studio',
        weather: 'rain',
        bgm: 'auto',
        speaker: 'aarav',
        stageChars: [
          { charId: 'priya', expression: 'stressed', position: 'left' },
          { charId: 'maya', expression: 'laughing', position: 'center' },
          { charId: 'aarav', expression: 'dry', position: 'right' },
        ],
        text: '"A poem collapsing doesn\'t kill anyone," Aarav said.',
      },
      {
        id: 'l33',
        bg: 'studio',
        weather: 'rain',
        bgm: 'auto',
        speaker: 'maya',
        stageChars: [
          { charId: 'priya', expression: 'stressed', position: 'left' },
          { charId: 'maya', expression: 'warm', position: 'center' },
          { charId: 'aarav', expression: 'tired', position: 'right' },
        ],
        text: 'Sameeksha slid the iced coffee toward Priya. "Drink. The plan is fine. Worst case, we fix it at my place on Friday. Mom will make pakoras."',
      },
      {
        id: 'l34',
        bg: 'studio',
        weather: 'rain',
        bgm: 'auto',
        speaker: 'priya',
        stageChars: [
          { charId: 'priya', expression: 'hopeful', position: 'left' },
          { charId: 'maya', expression: 'smiling', position: 'center' },
          { charId: 'aarav', expression: 'tired', position: 'right' },
        ],
        text: 'Priya lifted one eye. "Green chutney?"',
      },
      {
        id: 'l35',
        bg: 'studio',
        weather: 'rain',
        bgm: 'auto',
        sfx: 'pop',
        speaker: 'maya',
        stageChars: [
          { charId: 'priya', expression: 'beaming', position: 'left' },
          { charId: 'maya', expression: 'smiling', position: 'center' },
          { charId: 'aarav', expression: 'relieved', position: 'right' },
        ],
        text: '"Green chutney."',
      },
      {
        id: 'l36',
        bg: 'studio',
        weather: 'rain',
        bgm: 'auto',
        speaker: null,
        stageChars: [
          { charId: 'priya', expression: 'hopeful', position: 'left' },
          { charId: 'maya', expression: 'warm', position: 'center' },
          { charId: 'aarav', expression: 'tired', position: 'right' },
        ],
        text: 'They worked through the rain, trading pencils and muttering over measurements. Every so often Priya wiped the corner of the sheet with her sleeve before the wet air could curl it.',
      },
      {
        id: 'l37',
        bg: 'studio',
        weather: 'rain',
        bgm: 'auto',
        sfx: 'tension',
        speaker: 'verma',
        stageChars: [
          { charId: 'maya', expression: 'tired', position: 'left' },
          { charId: 'verma', expression: 'stern', position: 'center' },
          { charId: 'aarav', expression: 'tired', position: 'right' },
        ],
        text: 'Professor Verma stopped at their table. He looked at the sheet, tapped one corner with his pen, and said, "Fix the shadow rendering before Friday."',
      },
      {
        id: 'l38',
        bg: 'studio',
        weather: 'rain',
        bgm: 'auto',
        sfx: 'chime',
        speaker: null,
        stageChars: [
          { charId: 'priya', expression: 'beaming', position: 'left' },
          { charId: 'maya', expression: 'laughing', position: 'center' },
          { charId: 'aarav', expression: 'relieved', position: 'right' },
        ],
        text: 'When he moved on, Aarav let his shoulders drop. Priya kicked Sameeksha under the table. Sameeksha covered her mouth and laughed anyway.',
      },

      // --- SCENE 3: CAMPUS CAFETERIA ---
      {
        id: 'l39',
        bg: 'cafeteria',
        weather: 'cloudy',
        bgm: 'auto',
        sfx: 'whoosh',
        speaker: null,
        stageChars: [
          { charId: 'priya', expression: 'beaming', position: 'left' },
          { charId: 'maya', expression: 'warm', position: 'center' },
          { charId: 'aarav', expression: 'tired', position: 'right' },
        ],
        text: 'By lunch the cafeteria was packed. Sameeksha found Priya and Aarav at a long bench and opened the tiffin her mother had packed.',
      },
      {
        id: 'l40',
        bg: 'cafeteria',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'aarav',
        stageChars: [
          { charId: 'priya', expression: 'beaming', position: 'left' },
          { charId: 'maya', expression: 'teasing', position: 'center' },
          { charId: 'aarav', expression: 'relieved', position: 'right' },
        ],
        text: '"Is that aloo paratha?" Aarav asked.',
      },
      {
        id: 'l41',
        bg: 'cafeteria',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'maya',
        stageChars: [
          { charId: 'priya', expression: 'beaming', position: 'left' },
          { charId: 'maya', expression: 'teasing', position: 'center' },
          { charId: 'aarav', expression: 'relieved', position: 'right' },
        ],
        text: '"Hands off." She tore one in half and pushed it to him anyway.',
      },
      {
        id: 'l42',
        bg: 'cafeteria',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'aarav',
        stageChars: [
          { charId: 'maya', expression: 'sympathetic', position: 'left' },
          { charId: 'aarav', expression: 'nostalgic', position: 'right' },
        ],
        text: '"My dad called last night," Aarav said, chewing. "Asked if I\'d applied for the internship. I said I was still fixing my portfolio." He shrugged. "He hung up."',
      },
      {
        id: 'l43',
        bg: 'cafeteria',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: null,
        stageChars: [
          { charId: 'maya', expression: 'sympathetic', position: 'left' },
          { charId: 'aarav', expression: 'nostalgic', position: 'right' },
        ],
        text: 'Sameeksha\'s fork stayed above the box. Aarav was already reaching for the pickle, like he hadn\'t said anything important.',
      },
      {
        id: 'l44',
        bg: 'cafeteria',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'maya',
        stageChars: [
          { charId: 'maya', expression: 'warm', position: 'left' },
          { charId: 'aarav', expression: 'relieved', position: 'right' },
        ],
        text: '"Come home this weekend," she said. "Both of you. Dad\'s trying some paneer recipe from YouTube. He\'ll make too much."',
      },
      {
        id: 'l45',
        bg: 'cafeteria',
        weather: 'cloudy',
        bgm: 'auto',
        sfx: 'buzz',
        speaker: 'priya',
        stageChars: [
          { charId: 'priya', expression: 'beaming', position: 'left' },
          { charId: 'maya', expression: 'smiling', position: 'center' },
          { charId: 'aarav', expression: 'relieved', position: 'right' },
        ],
        text: '"I\'m coming," Priya said, stealing pickle with one hand and texting with the other. "Also your phone\'s been buzzing."',
      },
      {
        id: 'l46',
        bg: 'cafeteria',
        weather: 'cloudy',
        bgm: 'auto',
        sfx: 'buzz',
        speaker: null,
        stageChars: [{ charId: 'maya', expression: 'laughing', position: 'left' }],
        phoneOverlay: {
          groupName: 'Verma Household 🏠',
          time: '12:42 PM',
          photoLabel: 'IMG_4047.JPG',
          photoCaption: 'Day 47 of Dad refusing to use the reverse camera because "mirrors make characters."',
          messages: [
            { sender: 'Sid', text: 'Day 47 of Dad refusing to use the reverse camera because "mirrors make characters."' },
            { sender: 'Mom', text: 'Pick up coriander after class. And don\'t make fun of your father. He parked on the second try.' },
            { sender: 'Dad', text: 'For the record, second try.' },
            { sender: 'Sid', text: 'You hit the curb, Dad.' },
          ],
        },
        text: 'Sameeksha wiped her fingers and picked up her phone. Twelve unread messages in the family chat. Sid had sent a shaky photo from the back seat: Raj squinting at the side mirror outside a hardware store, Sunita covering her eyes.',
      },
      {
        id: 'l47',
        bg: 'cafeteria',
        weather: 'sunbreak',
        bgm: 'auto',
        sfx: 'pop',
        speaker: 'maya',
        stageChars: [{ charId: 'maya', expression: 'laughing', position: 'center' }],
        phoneOverlay: {
          groupName: 'Verma Household 🏠',
          time: '12:43 PM',
          photoLabel: 'IMG_4047.JPG',
          photoCaption: 'Day 47 of Dad refusing to use the reverse camera.',
          messages: [
            { sender: 'Sid', text: 'You hit the curb, Dad.' },
            { sender: 'Sameeksha', text: 'Praying for the bumper. I\'ll get coriander after class. See you at six.', isSelf: true },
          ],
        },
        text: 'She typed back, grinning.',
      },
      {
        id: 'l48',
        bg: 'cafeteria',
        weather: 'sunbreak',
        bgm: 'auto',
        sfx: 'chime',
        speaker: null,
        stageChars: [{ charId: 'maya', expression: 'warm', position: 'center' }],
        text: 'She put the phone face-up beside her tiffin. Outside the cafeteria windows, the rain had eased and a strip of sunlight cut through the cloud.',
      },
    ],
  },
  {
    id: 'ch2',
    number: '02',
    title: 'Chapter 2',
    subtitle: 'The Call',
    publishedAt: '15 Oct 2026',
    lines: [
      // --- SCENE 0: KITCHEN, EVENING RAIN ---
      {
        id: 'c1',
        bg: 'kitchen',
        weather: 'rain',
        bgm: 'auto',
        speaker: null,
        stageChars: [],
        text: 'The rain came at four, hard against the kitchen window. Sameeksha kicked off her wet sandals by the door and put the coriander on the counter.',
      },
      {
        id: 'c2',
        bg: 'kitchen',
        weather: 'rain',
        bgm: 'auto',
        speaker: null,
        stageChars: [{ charId: 'maya', expression: 'tired', position: 'left' }],
        text: 'The house smelled of fried onions and damp cloth. Sunita\'s phone lay face up beside the cutting board.',
      },
      {
        id: 'c3',
        bg: 'kitchen',
        weather: 'rain',
        bgm: 'auto',
        speaker: 'mom',
        stageChars: [
          { charId: 'maya', expression: 'tired', position: 'left' },
          { charId: 'mom', expression: 'calm', position: 'right' },
        ],
        text: '"You\'re late," Sunita said, looking up from the stove. "Coriander mila?"',
      },
      {
        id: 'c4',
        bg: 'kitchen',
        weather: 'rain',
        bgm: 'auto',
        speaker: 'maya',
        stageChars: [
          { charId: 'maya', expression: 'smiling', position: 'left' },
          { charId: 'mom', expression: 'calm', position: 'right' },
        ],
        text: '"Mila. And I didn\'t melt."',
      },
      {
        id: 'c5',
        bg: 'kitchen',
        weather: 'rain',
        bgm: 'auto',
        speaker: 'mom',
        stageChars: [
          { charId: 'maya', expression: 'warm', position: 'left' },
          { charId: 'mom', expression: 'warm', position: 'right' },
        ],
        text: '"Go change. Your shirt is wet. Your dad has called three times from the highway."',
      },
      {
        id: 'c6',
        bg: 'kitchen',
        weather: 'rain',
        bgm: 'auto',
        speaker: 'maya',
        stageChars: [
          { charId: 'maya', expression: 'warm', position: 'left' },
          { charId: 'mom', expression: 'smiling', position: 'right' },
        ],
        text: '"He\'ll still stop for chai."',
      },
      {
        id: 'c7',
        bg: 'kitchen',
        weather: 'rain',
        bgm: 'warm_family',
        sfx: 'buzz',
        speaker: null,
        stageChars: [{ charId: 'maya', expression: 'smiling', position: 'center' }],
        text: 'Her phone lit up on the table. Dad. The group-chat photo sat above his name, half his face cut off by the mirror.',
      },
      {
        id: 'c8',
        bg: 'kitchen',
        weather: 'rain',
        bgm: 'warm_family',
        sfx: 'buzz',
        speaker: null,
        stageChars: [{ charId: 'maya', expression: 'tired', position: 'center' }],
        text: 'It rang again before she picked up.',
      },
      {
        id: 'c9',
        bg: 'kitchen',
        weather: 'rain',
        bgm: 'warm_family',
        speaker: 'maya',
        stageChars: [{ charId: 'maya', expression: 'tired', position: 'center' }],
        text: '"Haan, Dad, I got the—"',
      },
      {
        id: 'c10',
        bg: 'kitchen',
        weather: 'rain',
        bgm: 'icu_heartbreak',
        sfx: 'tension',
        speaker: null,
        stageChars: [{ charId: 'maya', expression: 'tired', position: 'center' }],
        text: 'It wasn\'t her father. A man\'s voice, too loud, with traffic behind it.',
      },
      {
        id: 'c11',
        bg: 'kitchen',
        weather: 'rain',
        bgm: 'auto',
        speaker: null,
        stageChars: [{ charId: 'maya', expression: 'tired', position: 'center' }],
        text: 'Sameeksha\'s thumb left a wet mark on the screen.',
      },
      {
        id: 'c12',
        bg: 'kitchen',
        weather: 'rain',
        bgm: 'auto',
        speaker: 'maya',
        stageChars: [{ charId: 'maya', expression: 'tired', position: 'center' }],
        text: '"Hello? Who is this?"',
      },
      {
        id: 'c13',
        bg: 'kitchen',
        weather: 'rain',
        bgm: 'auto',
        speaker: null,
        stageChars: [{ charId: 'maya', expression: 'tired', position: 'center' }],
        text: '"Accident hua hai. Highway pe. Aap inke family ho?"',
      },
      {
        id: 'c14',
        bg: 'kitchen',
        weather: 'rain',
        bgm: 'auto',
        speaker: null,
        stageChars: [{ charId: 'maya', expression: 'tired', position: 'center' }],
        text: 'The coriander sat on the counter, still tied with red thread.',
      },
      {
        id: 'c15',
        bg: 'kitchen',
        weather: 'rain',
        bgm: 'auto',
        speaker: 'maya',
        stageChars: [{ charId: 'maya', expression: 'tired', position: 'center' }],
        text: '"Kaunsa hospital?"',
      },

      // --- SCENE 1: HOSPITAL CORRIDOR ---
      {
        id: 'c16',
        bg: 'hospital_corridor',
        weather: 'rain',
        bgm: 'auto',
        sfx: 'whoosh',
        speaker: null,
        stageChars: [],
        text: 'St. Jude\'s smelled of disinfectant and wet raincoats. The corridor floor had shoe marks going in every direction.',
      },
      {
        id: 'c17',
        bg: 'hospital_corridor',
        weather: 'rain',
        bgm: 'auto',
        speaker: null,
        stageChars: [{ charId: 'maya', expression: 'tired', position: 'center' }],
        text: 'Sameeksha stood at the desk with her college ID in one hand and her father\'s phone in the other. The screen was cracked across the corner.',
      },
      {
        id: 'c18',
        bg: 'hospital_corridor',
        weather: 'rain',
        bgm: 'auto',
        speaker: 'maya',
        stageChars: [{ charId: 'maya', expression: 'tired', position: 'center' }],
        text: '"Verma. Deepak Verma. And Sunita Verma. They were brought in—"',
      },
      {
        id: 'c19',
        bg: 'hospital_corridor',
        weather: 'rain',
        bgm: 'auto',
        speaker: null,
        stageChars: [{ charId: 'maya', expression: 'tired', position: 'center' }],
        text: 'The nurse didn\'t look up. "One minute."',
      },
      {
        id: 'c20',
        bg: 'hospital_corridor',
        weather: 'rain',
        bgm: 'auto',
        speaker: null,
        stageChars: [{ charId: 'maya', expression: 'tired', position: 'center' }],
        text: 'The plastic chair beside the desk had brown tape over the torn seat. Sameeksha sat down because standing had stopped making sense.',
      },
      {
        id: 'c21',
        bg: 'hospital_corridor',
        weather: 'rain',
        bgm: 'auto',
        sfx: 'ecg',
        speaker: null,
        stageChars: [{ charId: 'maya', expression: 'tired', position: 'center' }],
        text: 'Behind the curtain, a monitor beeped. Then another.',
      },
      {
        id: 'c22',
        bg: 'hospital_corridor',
        weather: 'rain',
        bgm: 'auto',
        sfx: 'buzz',
        speaker: null,
        stageChars: [{ charId: 'maya', expression: 'tired', position: 'center' }],
        text: 'Sid\'s name flashed on her screen. She declined it by mistake, then called back with hands that wouldn\'t stay steady.',
      },
      {
        id: 'c23',
        bg: 'hospital_corridor',
        weather: 'rain',
        bgm: 'auto',
        speaker: 'maya',
        stageChars: [{ charId: 'maya', expression: 'tired', position: 'center' }],
        text: '"Sid. Where are you?"',
      },
      {
        id: 'c24',
        bg: 'hospital_corridor',
        weather: 'rain',
        bgm: 'auto',
        speaker: 'leo',
        stageChars: [
          { charId: 'maya', expression: 'tired', position: 'left' },
          { charId: 'leo', expression: 'worried', position: 'right' },
        ],
        text: '"Didi? Mom isn\'t picking up. Papa also. Kya hua?"',
      },
      {
        id: 'c25',
        bg: 'hospital_corridor',
        weather: 'rain',
        bgm: 'auto',
        speaker: 'maya',
        stageChars: [
          { charId: 'maya', expression: 'tired', position: 'left' },
          { charId: 'leo', expression: 'worried', position: 'right' },
        ],
        text: '"Come to St. Jude\'s. Main gate."',
      },
      {
        id: 'c26',
        bg: 'hospital_corridor',
        weather: 'rain',
        bgm: 'auto',
        speaker: 'leo',
        stageChars: [
          { charId: 'maya', expression: 'tired', position: 'left' },
          { charId: 'leo', expression: 'worried', position: 'right' },
        ],
        text: '"Hospital? Why? Didi, just tell me—"',
      },
      {
        id: 'c27',
        bg: 'hospital_corridor',
        weather: 'rain',
        bgm: 'auto',
        speaker: 'maya',
        stageChars: [
          { charId: 'maya', expression: 'tired', position: 'left' },
          { charId: 'leo', expression: 'worried', position: 'right' },
        ],
        text: '"Bas aa ja."',
      },
      {
        id: 'c28',
        bg: 'hospital_corridor',
        weather: 'rain',
        bgm: 'auto',
        speaker: null,
        stageChars: [{ charId: 'maya', expression: 'tired', position: 'center' }],
        text: 'She put the phone on her knee. The cracked screen lit once with the family group chat and went dark.',
      },

      // --- SCENE 2: OUTSIDE ICU / CORRIDOR BENCH ---
      {
        id: 'c29',
        bg: 'hospital_corridor',
        weather: 'cloudy',
        bgm: 'auto',
        sfx: 'whoosh',
        speaker: null,
        stageChars: [
          { charId: 'maya', expression: 'tired', position: 'left' },
          { charId: 'leo', expression: 'worried', position: 'right' },
        ],
        text: 'Sid arrived with rain in his hair and no umbrella. He looked at Sameeksha\'s face, then at the ICU sign, then back at her.',
      },
      {
        id: 'c30',
        bg: 'hospital_corridor',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'leo',
        stageChars: [
          { charId: 'maya', expression: 'tired', position: 'left' },
          { charId: 'leo', expression: 'worried', position: 'right' },
        ],
        text: '"Where\'s Mom?"',
      },
      {
        id: 'c31',
        bg: 'hospital_corridor',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'maya',
        stageChars: [
          { charId: 'maya', expression: 'tired', position: 'left' },
          { charId: 'leo', expression: 'worried', position: 'right' },
        ],
        text: '"Inside."',
      },
      {
        id: 'c32',
        bg: 'hospital_corridor',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'leo',
        stageChars: [
          { charId: 'maya', expression: 'tired', position: 'left' },
          { charId: 'leo', expression: 'worried', position: 'right' },
        ],
        text: '"And Papa?"',
      },
      {
        id: 'c33',
        bg: 'hospital_corridor',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: null,
        stageChars: [
          { charId: 'maya', expression: 'tired', position: 'left' },
          { charId: 'leo', expression: 'worried', position: 'right' },
        ],
        text: 'Sameeksha opened her mouth. Nothing useful came out.',
      },
      {
        id: 'c34',
        bg: 'hospital_corridor',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'maya',
        stageChars: [
          { charId: 'maya', expression: 'tired', position: 'left' },
          { charId: 'leo', expression: 'worried', position: 'right' },
        ],
        text: '"They told me to wait here."',
      },
      {
        id: 'c35',
        bg: 'hospital_corridor',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: null,
        stageChars: [
          { charId: 'maya', expression: 'tired', position: 'left' },
          { charId: 'leo', expression: 'worried', position: 'right' },
        ],
        text: 'Sid sat down hard on the taped chair. His untied lace dragged on the floor.',
      },
      {
        id: 'c36',
        bg: 'hospital_corridor',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: null,
        stageChars: [
          { charId: 'maya', expression: 'tired', position: 'left' },
          { charId: 'leo', expression: 'worried', position: 'right' },
        ],
        text: 'A nurse came out with a clipboard and asked for the name again.',
      },
      {
        id: 'c37',
        bg: 'hospital_corridor',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'maya',
        stageChars: [
          { charId: 'maya', expression: 'tired', position: 'left' },
          { charId: 'leo', expression: 'worried', position: 'right' },
        ],
        text: '"Deepak Verma."',
      },
      {
        id: 'c38',
        bg: 'hospital_corridor',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: null,
        stageChars: [
          { charId: 'maya', expression: 'tired', position: 'left' },
          { charId: 'leo', expression: 'worried', position: 'right' },
        ],
        text: 'The nurse looked at the page, then at Sameeksha.',
      },
      {
        id: 'c39',
        bg: 'hospital_corridor',
        weather: 'cloudy',
        bgm: 'auto',
        sfx: 'tension',
        speaker: null,
        stageChars: [
          { charId: 'maya', expression: 'tired', position: 'left' },
          { charId: 'leo', expression: 'worried', position: 'right' },
        ],
        text: '"Your father was declared dead on arrival."',
      },
      {
        id: 'c40',
        bg: 'hospital_corridor',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: null,
        stageChars: [
          { charId: 'maya', expression: 'tired', position: 'left' },
          { charId: 'leo', expression: 'crying', position: 'right' },
        ],
        text: 'Sid made a small sound, the kind people make when they miss a step.',
      },
      {
        id: 'c41',
        bg: 'hospital_corridor',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'leo',
        stageChars: [
          { charId: 'maya', expression: 'tired', position: 'left' },
          { charId: 'leo', expression: 'crying', position: 'right' },
        ],
        text: '"No. Check again. He was just—he was driving."',
      },
      {
        id: 'c42',
        bg: 'hospital_corridor',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: null,
        stageChars: [
          { charId: 'maya', expression: 'tired', position: 'left' },
          { charId: 'leo', expression: 'crying', position: 'right' },
        ],
        text: 'The nurse held the clipboard closer to her chest. "I\'m sorry. The doctor will speak to you."',
      },
      {
        id: 'c43',
        bg: 'hospital_corridor',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'maya',
        stageChars: [
          { charId: 'maya', expression: 'tired', position: 'left' },
          { charId: 'leo', expression: 'crying', position: 'right' },
        ],
        text: '"My mother?"',
      },
      {
        id: 'c44',
        bg: 'hospital_corridor',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: null,
        stageChars: [
          { charId: 'maya', expression: 'tired', position: 'left' },
          { charId: 'leo', expression: 'crying', position: 'right' },
        ],
        text: '"ICU Bed 4. She\'s critical. You can\'t go in right now."',
      },

      // --- SCENE 3: ICU WINDOW ---
      {
        id: 'c45',
        bg: 'icu',
        weather: 'cloudy',
        bgm: 'auto',
        sfx: 'whoosh',
        speaker: null,
        stageChars: [{ charId: 'maya', expression: 'tired', position: 'center' }],
        text: 'Through the glass, Sameeksha saw a row of beds and too many machines. Bed 4 was nearest the wall.',
      },
      {
        id: 'c46',
        bg: 'icu',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: null,
        stageChars: [{ charId: 'maya', expression: 'tired', position: 'center' }],
        text: 'Sunita\'s hand lay on the white sheet, taped to a line. Her wedding bangle had been pushed up her arm.',
      },
      {
        id: 'c47',
        bg: 'icu',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'leo',
        stageChars: [
          { charId: 'maya', expression: 'tired', position: 'right' },
          { charId: 'leo', expression: 'worried', position: 'left' },
        ],
        text: '"Didi... she\'s breathing, na?"',
      },
      {
        id: 'c48',
        bg: 'icu',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'maya',
        stageChars: [
          { charId: 'maya', expression: 'tired', position: 'right' },
          { charId: 'leo', expression: 'worried', position: 'left' },
        ],
        text: '"Haan."',
      },
      {
        id: 'c49',
        bg: 'icu',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: null,
        stageChars: [
          { charId: 'maya', expression: 'tired', position: 'right' },
          { charId: 'leo', expression: 'worried', position: 'left' },
        ],
        text: 'She said it because Sid needed the word.',
      },
      {
        id: 'c50',
        bg: 'icu',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: null,
        stageChars: [{ charId: 'maya', expression: 'tired', position: 'center' }],
        text: 'A man from billing came up behind them with a printed sheet folded in half.',
      },
      {
        id: 'c51',
        bg: 'icu',
        weather: 'cloudy',
        bgm: 'auto',
        sfx: 'tension',
        speaker: null,
        stageChars: [{ charId: 'maya', expression: 'tired', position: 'center' }],
        text: '"ICU admission deposit. Thirty thousand. Now."',
      },
      {
        id: 'c52',
        bg: 'icu',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: null,
        stageChars: [{ charId: 'maya', expression: 'tired', position: 'center' }],
        text: 'Sameeksha looked at the paper, then at the glass. On the other side, Sunita\'s monitor kept drawing the same thin green line.',
      },
      {
        id: 'c53',
        bg: 'icu',
        weather: 'cloudy',
        bgm: 'auto',
        speaker: 'maya',
        stageChars: [{ charId: 'maya', expression: 'tired', position: 'center' }],
        text: '"Okay," she said. "Tell me where to pay."',
      },
    ],
  },
  {
    "id": "ch3",
    "number": "03",
    "title": "Chapter 3",
    "subtitle": "The House Without Him",
    "publishedAt": "18 Oct 2026",
    "lines": [
      {
        "id": "ch3_l1",
        "bg": "hospital_corridor",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The corridor lights were still off. The windows did the work. Sameeksha's kurta had a dried rain stain on the shoulder, shaped like a leaf."
      },
      {
        "id": "ch3_l2",
        "bg": "hospital_corridor",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The discharge counter had a register, a carbon sheet, and a clerk who wrote without looking up."
      },
      {
        "id": "ch3_l3",
        "bg": "hospital_corridor",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          }
        ],
        "text": "Clerk: \"Father's name?\""
      },
      {
        "id": "ch3_l4",
        "bg": "hospital_corridor",
        "weather": "rain",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "\"Deepak Verma. V-E-R-M-A.\""
      },
      {
        "id": "ch3_l5",
        "bg": "hospital_corridor",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Clerk: \"Yahan Varma likha hai.\""
      },
      {
        "id": "ch3_l6",
        "bg": "hospital_corridor",
        "weather": "rain",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "smiling",
            "position": "left"
          }
        ],
        "text": "\"Toh theek kar dijiye.\""
      },
      {
        "id": "ch3_l7",
        "bg": "hospital_corridor",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "serious",
            "position": "left"
          }
        ],
        "text": "He corrected it with one stroke, turned the register around. Three places to sign, one thumbprint."
      },
      {
        "id": "ch3_l8",
        "bg": "hospital_corridor",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Sid stood against the wall with a white plastic bag. Inside: Dad's wallet, his spectacles with one cracked lens, one rubber slipper."
      },
      {
        "id": "ch3_l9",
        "bg": "hospital_corridor",
        "weather": "rain",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "serious",
            "position": "right"
          }
        ],
        "text": "\"Phone bhi diya. Fourteen percent hai. Charger ghar pe hai.\""
      },
      {
        "id": "ch3_l10",
        "bg": "hospital_corridor",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "An attendant in grey touched Sameeksha's elbow and asked for a settlement to move the body to the van."
      },
      {
        "id": "ch3_l11",
        "bg": "hospital_corridor",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "shocked",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "She opened Dad's wallet. A folded five-hundred, a petrol receipt, a photo of Sid in his school uniform."
      },
      {
        "id": "ch3_l12",
        "bg": "hospital_corridor",
        "weather": "rain",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Papa ka paisa kyun?\""
      },
      {
        "id": "ch3_l13",
        "bg": "hospital_corridor",
        "weather": "rain",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Abhi nahi, Sid.\""
      },
      {
        "id": "ch3_l14",
        "bg": "hospital_corridor",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The attendant counted the note twice and put it in his shirt pocket. The van had a picture of a god on the dashboard and a pine freshener hanging from the mirror."
      },
      {
        "id": "ch3_l15",
        "bg": "cremation_ground",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "The ghat was past the brick kiln, on the south side of the river. Smoke from two pyres sat low over the water."
      },
      {
        "id": "ch3_l16",
        "bg": "cremation_ground",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The purohit asked for the name in full and wrote it in a ledger with a ballpoint."
      },
      {
        "id": "ch3_l17",
        "bg": "cremation_ground",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          }
        ],
        "text": "Purohit: \"Beta, aap karogi?\" He held out the matchbox."
      },
      {
        "id": "ch3_l18",
        "bg": "cremation_ground",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Sid stepped back until his shoulder touched the wall."
      },
      {
        "id": "ch3_l19",
        "bg": "cremation_ground",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Sameeksha held her own wrist with one hand and struck the match with the other. The wood was dry. It caught on the second try."
      },
      {
        "id": "ch3_l20",
        "bg": "cremation_ground",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The purohit began. She didn't know the words. She watched his mouth and moved her lips when he did."
      },
      {
        "id": "ch3_l21",
        "bg": "cremation_ground",
        "weather": "rain",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Didi.\""
      },
      {
        "id": "ch3_l22",
        "bg": "cremation_ground",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "sad",
            "position": "left"
          }
        ],
        "text": "She looked. He was crying without any sound, both hands pressed over his mouth. She reached back and held his sleeve, not his hand."
      },
      {
        "id": "ch3_l23",
        "bg": "cremation_ground",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "A man from the transport company came up with a marigold garland, sweating through his shirt."
      },
      {
        "id": "ch3_l24",
        "bg": "cremation_ground",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "serious",
            "position": "left"
          }
        ],
        "text": "Man: \"Deepak bhai ke liye.\" He gave her an envelope. \"Company se. Advance. Form baad mein aayega.\""
      },
      {
        "id": "ch3_l25",
        "bg": "cremation_ground",
        "weather": "rain",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Kitna?\""
      },
      {
        "id": "ch3_l26",
        "bg": "cremation_ground",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Man: \"Das hazaar.\""
      },
      {
        "id": "ch3_l27",
        "bg": "cremation_ground",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The envelope was warm from his shirt pocket. She put it in her bag without opening it."
      },
      {
        "id": "ch3_l28",
        "bg": "cremation_ground",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Man: \"Bhaiya bahut safe driver the. Highway pe unki taraf se koi galti nahi thi.\""
      },
      {
        "id": "ch3_l29",
        "bg": "cremation_ground",
        "weather": "rain",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Kisko pata hai?\""
      },
      {
        "id": "ch3_l30",
        "bg": "cremation_ground",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "He looked at the pyre. \"Truck wala bhaag gaya. Number aadha hi mila.\" The purohit asked them to step back, and the smoke changed direction."
      },
      {
        "id": "ch3_l31",
        "bg": "kitchen",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The neighbours had sent food in steel dabbas with chits taped on top. One said \"shahi paneer\", in a neat hand. One only said \"beta, kha lo.\""
      },
      {
        "id": "ch3_l32",
        "bg": "kitchen",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Mom's tiffin was still in the fridge from yesterday. Two rotis, a wedge of lemon, the lid snapped shut."
      },
      {
        "id": "ch3_l33",
        "bg": "kitchen",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "shocked",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Sid opened the fridge, saw it, and closed it."
      },
      {
        "id": "ch3_l34",
        "bg": "kitchen",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Sameeksha washed the dabbas at the sink. The tap ran. Sid sat at the table with an empty plate in front of him."
      },
      {
        "id": "ch3_l35",
        "bg": "kitchen",
        "weather": "rain",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Didi, Mom ko kab batayenge?\""
      },
      {
        "id": "ch3_l36",
        "bg": "kitchen",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "She turned the tap off."
      },
      {
        "id": "ch3_l37",
        "bg": "kitchen",
        "weather": "rain",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Jab woh pooche.\""
      },
      {
        "id": "ch3_l38",
        "bg": "kitchen",
        "weather": "rain",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Aur agar na pooche?\""
      },
      {
        "id": "ch3_l39",
        "bg": "kitchen",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The clock above the fridge ticked. The TV was off, so it sounded loud."
      },
      {
        "id": "ch3_l40",
        "bg": "kitchen",
        "weather": "rain",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Woh poochegi.\""
      },
      {
        "id": "ch3_l41",
        "bg": "bank_office",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "shocked",
            "position": "left"
          }
        ],
        "text": "The bank opened half an hour late. The guard raised the shutter and dust went up in the light."
      },
      {
        "id": "ch3_l42",
        "bg": "bank_office",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The manager's desk had a glass partition, a small fan, and a register with a torn cover."
      },
      {
        "id": "ch3_l43",
        "bg": "bank_office",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          }
        ],
        "text": "Manager: \"Account holder?\""
      },
      {
        "id": "ch3_l44",
        "bg": "bank_office",
        "weather": "rain",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Deepak Verma. Joint account. Meri mummy doosri holder hain.\""
      },
      {
        "id": "ch3_l45",
        "bg": "bank_office",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          }
        ],
        "text": "Manager: \"Nominee?\""
      },
      {
        "id": "ch3_l46",
        "bg": "bank_office",
        "weather": "rain",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Sunita Verma.\""
      },
      {
        "id": "ch3_l47",
        "bg": "bank_office",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "serious",
            "position": "left"
          }
        ],
        "text": "Manager: \"Woh sign karengi.\""
      },
      {
        "id": "ch3_l48",
        "bg": "bank_office",
        "weather": "rain",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Woh ICU mein hain.\""
      },
      {
        "id": "ch3_l49",
        "bg": "bank_office",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The manager stopped writing. Behind him, a fixed-deposit poster showed a family on a beach."
      },
      {
        "id": "ch3_l50",
        "bg": "bank_office",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Manager: \"Toh succession certificate laana padega. Ya power of attorney. Do mahine, kabhi teen.\""
      },
      {
        "id": "ch3_l51",
        "bg": "bank_office",
        "weather": "rain",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Aur balance?\""
      },
      {
        "id": "ch3_l52",
        "bg": "bank_office",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "He turned the screen a little. Four thousand two hundred ten rupees. She had expected more."
      },
      {
        "id": "ch3_l53",
        "bg": "bank_office",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Manager: \"EMI bhi chal rahi hai. Auto-debit.\""
      },
      {
        "id": "ch3_l54",
        "bg": "bank_office",
        "weather": "rain",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Kaunsa EMI?\""
      },
      {
        "id": "ch3_l55",
        "bg": "bank_office",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          }
        ],
        "text": "Manager: \"Papa ne bataya nahi? Scooter loan. Four thousand a month.\""
      },
      {
        "id": "ch3_l56",
        "bg": "bank_office",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "sad",
            "position": "left"
          }
        ],
        "text": "The pen on the counter was chained to the desk. She asked to freeze the account. He asked for the nominee. She left the pen on the form."
      },
      {
        "id": "ch3_l57",
        "bg": "bedroom",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "smiling",
            "position": "left"
          }
        ],
        "text": "At home she sat on the floor between the two beds. Dad's shirt was over the chair, sleeves still rolled to the elbow."
      },
      {
        "id": "ch3_l58",
        "bg": "bedroom",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "shocked",
            "position": "left"
          }
        ],
        "text": "She opened his phone. Fourteen percent. The gallery was mostly photographs of receipts and one blurry picture of the kitchen shelf, taken from below."
      },
      {
        "id": "ch3_l59",
        "bg": "bedroom",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Sid stood in the doorway with a glass of water."
      },
      {
        "id": "ch3_l60",
        "bg": "bedroom",
        "weather": "rain",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Didi, kuch khao.\""
      },
      {
        "id": "ch3_l61",
        "bg": "bedroom",
        "weather": "rain",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Tu kha.\""
      },
      {
        "id": "ch3_l62",
        "bg": "bedroom",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "He put the glass on the floor and sat on the other side of the bed, where she couldn't see him."
      },
      {
        "id": "ch3_l63",
        "bg": "bedroom",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "serious",
            "position": "left"
          }
        ],
        "text": "Her phone buzzed. St. Jude's billing. \"Deposit balance due tomorrow. ₹30,000.\""
      },
      {
        "id": "ch3_l64",
        "bg": "bedroom",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "She read it twice. Then she took out the transport company's envelope. Ten thousand, in hundreds, still smelling of another man's pocket. She said, \"Sid. Subah jaldi uthana.\""
      },
      {
        "id": "ch3_l65",
        "bg": "bedroom",
        "weather": "rain",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Kyun?\""
      },
      {
        "id": "ch3_l66",
        "bg": "bedroom",
        "weather": "rain",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Paisa jodna hai.\""
      },
      {
        "id": "ch3_l67",
        "bg": "bedroom",
        "weather": "rain",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "**End of Chapter 3.**"
      }
    ]
  },
  {
    "id": "ch4",
    "number": "04",
    "title": "Chapter 4",
    "subtitle": "Thirty Thousand",
    "publishedAt": "22 Oct 2026",
    "lines": [
      {
        "id": "ch4_l1",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "They counted at the kitchen table before the water boiled. The transport company's envelope. Mom's purse. The steel dabba where she kept coins."
      },
      {
        "id": "ch4_l2",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Sameeksha's savings were in a biscuit tin: six thousand, for a drafting tablet. She had circled the model in a magazine and kept the page under the tin."
      },
      {
        "id": "ch4_l3",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Sid broke his piggy bank with a hammer, wrapped in a towel so the neighbours wouldn't hear. He sorted the coins into saucers by size."
      },
      {
        "id": "ch4_l4",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "serious",
            "position": "left"
          }
        ],
        "text": "Total: eighteen thousand two hundred. Sameeksha wrote it on the back of the electricity bill."
      },
      {
        "id": "ch4_l5",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Das hazaar aur chahiye.\""
      },
      {
        "id": "ch4_l6",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Gyarah hazaar aath sau.\""
      },
      {
        "id": "ch4_l7",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Meri cycle—\""
      },
      {
        "id": "ch4_l8",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Nahi.\""
      },
      {
        "id": "ch4_l9",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Didi—\""
      },
      {
        "id": "ch4_l10",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Nahi, Sid.\""
      },
      {
        "id": "ch4_l11",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "He didn't argue. He washed the cups and put them upside down on the rack, the way Mom did."
      },
      {
        "id": "ch4_l12",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "smiling",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Sameeksha called Priya. In the background she could hear the studio — pencils, someone's playlist, a chair dragging."
      },
      {
        "id": "ch4_l13",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "priya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Main aa rahi hoon.\""
      },
      {
        "id": "ch4_l14",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Paisa—\""
      },
      {
        "id": "ch4_l15",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "priya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Bakwaas mat kar.\""
      },
      {
        "id": "ch4_l16",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Udhaar hai. Lautana padega.\""
      },
      {
        "id": "ch4_l17",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "priya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Toh lauta dena.\""
      },
      {
        "id": "ch4_l18",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Priya and Aarav came an hour later. They put seven thousand on the table in an envelope marked \"SCOOTY\" in Priya's handwriting, with the word crossed out."
      },
      {
        "id": "ch4_l19",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "aarav",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Count kar lena. Main maths mein kamzor hoon.\""
      },
      {
        "id": "ch4_l20",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Yeh tumhari scooter—\""
      },
      {
        "id": "ch4_l21",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "priya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Scooter kal bhi milegi.\""
      },
      {
        "id": "ch4_l22",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Thank you.\""
      },
      {
        "id": "ch4_l23",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "priya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "smiling",
            "position": "right"
          }
        ],
        "text": "\"Baad mein. Pehle chai.\""
      },
      {
        "id": "ch4_l24",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "serious",
            "position": "left"
          }
        ],
        "text": "The billing counter was a window with a sliding glass panel and a queue of people holding plastic files."
      },
      {
        "id": "ch4_l25",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "The clerk counted the notes twice, wet his thumb, and pushed the pile to one side."
      },
      {
        "id": "ch4_l26",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Clerk: \"Twenty-five thousand two hundred.\""
      },
      {
        "id": "ch4_l27",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Thirty hai.\""
      },
      {
        "id": "ch4_l28",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Clerk: \"Do hazaar aath sau kam hai.\""
      },
      {
        "id": "ch4_l29",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Main abhi—\""
      },
      {
        "id": "ch4_l30",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Clerk: \"Deposit pura nahi hua toh ICU charges alag lagenge.\""
      },
      {
        "id": "ch4_l31",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Behind her, someone cleared his throat. A man in a grey hoodie with a hospital lanyard hanging out and a paper cup in one hand. He looked like he had slept in the building."
      },
      {
        "id": "ch4_l32",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "kabir",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kabir",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Bed four?\""
      },
      {
        "id": "ch4_l33",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kabir",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Haan.\""
      },
      {
        "id": "ch4_l34",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "kabir",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kabir",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Sunita Verma. Kal raat admit hui.\""
      },
      {
        "id": "ch4_l35",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          },
          {
            "charId": "kabir",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Aap kaun hain?\""
      },
      {
        "id": "ch4_l36",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "kabir",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kabir",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Kabir. Resident, second floor.\" He lifted the lanyard, then put his hand back in his pocket. \"Deposit ki tension mein ho?\""
      },
      {
        "id": "ch4_l37",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kabir",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Paisa kal tak.\""
      },
      {
        "id": "ch4_l38",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "kabir",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kabir",
            "expression": "serious",
            "position": "right"
          }
        ],
        "text": "\"Deposit ek saath nahi dena padta. Billing mein form hai. Two installments.\""
      },
      {
        "id": "ch4_l39",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kabir",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Ab tak kisi ne nahi bataya.\""
      },
      {
        "id": "ch4_l40",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "kabir",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kabir",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Counter pe likha hai. Chhote font mein.\""
      },
      {
        "id": "ch4_l41",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "He took a sip from the cup and made a face. The machine's tea."
      },
      {
        "id": "ch4_l42",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "kabir",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kabir",
            "expression": "serious",
            "position": "right"
          }
        ],
        "text": "\"Aur ek cheez. Doctor se baat karo. Ward ke bahar, gyarah baje. Consent form dega. Aapki mummy ke liye ek procedure hai.\""
      },
      {
        "id": "ch4_l43",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          },
          {
            "charId": "kabir",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Kaunsa procedure?\""
      },
      {
        "id": "ch4_l44",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "kabir",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kabir",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Woh doctor batayega. Main sirf file aage badha raha hoon.\""
      },
      {
        "id": "ch4_l45",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "smiling",
            "position": "left"
          }
        ],
        "text": "He started to go, then turned back. \"Canteen mein do chai chalti hain. Staff rate.\" He said it without smiling, and left."
      },
      {
        "id": "ch4_l46",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "serious",
            "position": "left"
          }
        ],
        "text": "The clerk slid a form under the glass. In the column marked \"relationship\", Sameeksha wrote \"Daughter\"."
      },
      {
        "id": "ch4_l47",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "They let her in for a short while, in a gown that smelled of detergent."
      },
      {
        "id": "ch4_l48",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Mom's eyes were open. They moved to the door when it clicked."
      },
      {
        "id": "ch4_l49",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "mom",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "mom",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Sameeksha.\""
      },
      {
        "id": "ch4_l50",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "mom",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Main hoon, Mummy.\""
      },
      {
        "id": "ch4_l51",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "mom",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "mom",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Papa?\""
      },
      {
        "id": "ch4_l52",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Sameeksha looked at the drip, at the monitor, at the bangle pushed up her mother's arm."
      },
      {
        "id": "ch4_l53",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "mom",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Unka operation chal raha hai.\""
      },
      {
        "id": "ch4_l54",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "mom",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Sunita watched her."
      },
      {
        "id": "ch4_l55",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "mom",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "mom",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Tum jhooth bol rahi ho.\""
      },
      {
        "id": "ch4_l56",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "mom",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Nahi.\""
      },
      {
        "id": "ch4_l57",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "mom",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "mom",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Tum jab jhooth bolti ho, tumhara honth—\" She stopped. Her hand moved on the sheet, looking for something."
      },
      {
        "id": "ch4_l58",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Sameeksha put her hand under Mom's. The bangle was cold."
      },
      {
        "id": "ch4_l59",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "mom",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "mom",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Woh nahi hain, na?\""
      },
      {
        "id": "ch4_l60",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "mom",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "The monitor beeped. Outside, a trolley went past."
      },
      {
        "id": "ch4_l61",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "mom",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Nahi.\""
      },
      {
        "id": "ch4_l62",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Mom closed her eyes and didn't open them."
      },
      {
        "id": "ch4_l63",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "mom",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "mom",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Kitne mein?\""
      },
      {
        "id": "ch4_l64",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          },
          {
            "charId": "mom",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Kya?\""
      },
      {
        "id": "ch4_l65",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "mom",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "mom",
            "expression": "sad",
            "position": "right"
          }
        ],
        "text": "\"ICU.\""
      },
      {
        "id": "ch4_l66",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "mom",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Tees hazaar.\""
      },
      {
        "id": "ch4_l67",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "mom",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "mom",
            "expression": "serious",
            "position": "right"
          }
        ],
        "text": "\"Account mein—\" She stopped, because she remembered whose name was on the account, and that she couldn't sign."
      },
      {
        "id": "ch4_l68",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "mom",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Sambhal liya.\""
      },
      {
        "id": "ch4_l69",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "serious",
            "position": "left"
          }
        ],
        "text": "In the corridor, the billing receipt was still in Sameeksha's bag. Paid: twenty-five thousand two hundred. Balance: four thousand eight hundred. Due Friday."
      },
      {
        "id": "ch4_l70",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "smiling",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Sid was asleep across three chairs, his head on his backpack. A paper cup sat on the floor beside him, empty."
      },
      {
        "id": "ch4_l71",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "shocked",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "She opened the transport company's envelope. The form inside asked for the accident's FIR number. She didn't have the FIR. She didn't have the truck's number. She had a receipt with a balance due, and a phone at fourteen percent."
      },
      {
        "id": "ch4_l72",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "**End of Chapter 4.**"
      }
    ]
  },
  {
    "id": "ch5",
    "number": "05",
    "title": "Chapter 5",
    "subtitle": "The List",
    "publishedAt": "25 Oct 2026",
    "lines": [
      {
        "id": "ch5_l1",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "serious",
            "position": "left"
          }
        ],
        "text": "The medical assistance desk sat at the end of the corridor, past billing, behind a half-door."
      },
      {
        "id": "ch5_l2",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "A woman in a grey saree was typing with two fingers. Her nameplate said M. KULKARNI."
      },
      {
        "id": "ch5_l3",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Bed number?\""
      },
      {
        "id": "ch5_l4",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Four. Sunita Verma.\""
      },
      {
        "id": "ch5_l5",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Kulkarni pulled a file and ran a finger down a list."
      },
      {
        "id": "ch5_l6",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Critical care. Aath din?\""
      },
      {
        "id": "ch5_l7",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Aath.\""
      },
      {
        "id": "ch5_l8",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Insurance?\""
      },
      {
        "id": "ch5_l9",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Nahi. Papa ki company se claim—\""
      },
      {
        "id": "ch5_l10",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Claim aaya?\""
      },
      {
        "id": "ch5_l11",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "serious",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Form aayega.\""
      },
      {
        "id": "ch5_l12",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Kulkarni turned the file around. A list of six documents, typed and photocopied so many times the letters had grey edges."
      },
      {
        "id": "ch5_l13",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Hardship fund. Income certificate, death certificate, ration card, bank statement, case papers.\""
      },
      {
        "id": "ch5_l14",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Death certificate abhi nahi hai. Cremation receipt hai.\""
      },
      {
        "id": "ch5_l15",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Municipal office. Do din. Teen agar Friday ho.\""
      },
      {
        "id": "ch5_l16",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Income certificate? Papa driver the. ITR nahi hai.\""
      },
      {
        "id": "ch5_l17",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Ration card pe category?\""
      },
      {
        "id": "ch5_l18",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"BPL.\""
      },
      {
        "id": "ch5_l19",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Toh panchayat se ban jaayega. Do hafte.\""
      },
      {
        "id": "ch5_l20",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "She circled the last line with a red pen: balance ₹4,800 by Friday."
      },
      {
        "id": "ch5_l21",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Fund kitna deta hai?\""
      },
      {
        "id": "ch5_l22",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Case ke hisaab se. Pandrah se pachas hazaar.\""
      },
      {
        "id": "ch5_l23",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Kulkarni looked at her over the file."
      },
      {
        "id": "ch5_l24",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"College jaati ho?\""
      },
      {
        "id": "ch5_l25",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Architecture. Final year.\""
      },
      {
        "id": "ch5_l26",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "serious",
            "position": "right"
          }
        ],
        "text": "\"Attendance ka form alag hai. Condonation.\" She slid a second sheet across."
      },
      {
        "id": "ch5_l27",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Kis cheez ka?\""
      },
      {
        "id": "ch5_l28",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "serious",
            "position": "right"
          }
        ],
        "text": "\"Medical certificate. Family ke liye. Principal sign karega.\""
      },
      {
        "id": "ch5_l29",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Prof. Verma.\""
      },
      {
        "id": "ch5_l30",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Woh sign karte hain? Achha.\""
      },
      {
        "id": "ch5_l31",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "She said it in a way that meant the opposite."
      },
      {
        "id": "ch5_l32",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Kulkarni stamped the list, then paused."
      },
      {
        "id": "ch5_l33",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Ek baat. Fund tardy hota hai. Deposit late hua toh ICU se step-down mein bhej denge.\""
      },
      {
        "id": "ch5_l34",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Step-down?\""
      },
      {
        "id": "ch5_l35",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Ward. Sasta. Kam monitoring.\""
      },
      {
        "id": "ch5_l36",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Maya understood the sentence from the inside."
      },
      {
        "id": "ch5_l37",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Friday tak ho jaayega.\""
      },
      {
        "id": "ch5_l38",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "smiling",
            "position": "right"
          }
        ],
        "text": "\"Achha.\""
      },
      {
        "id": "ch5_l39",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "sad",
            "position": "left"
          }
        ],
        "text": "She sat on the taped chair and read the list twice. Six documents. Two offices. One deadline."
      },
      {
        "id": "ch5_l40",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Sid had sent a photo: the fridge open, Mom's tiffin in his hand. \"Didi, kha liya.\""
      },
      {
        "id": "ch5_l41",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "smiling",
            "position": "left"
          }
        ],
        "text": "She typed \"Achha\", deleted it, and typed \"Ghar pahunch kar baat karti hoon.\""
      },
      {
        "id": "ch5_l42",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The shop had a rate card taped to the counter: A4 two rupees, A3 five, lamination twenty."
      },
      {
        "id": "ch5_l43",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "She counted the pages. Ninety-six rupees."
      },
      {
        "id": "ch5_l44",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Her purse had a hundred and forty."
      },
      {
        "id": "ch5_l45",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The boy ran the copies. The machine gave off a hot, dry smell."
      },
      {
        "id": "ch5_l46",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "shocked",
            "position": "left"
          }
        ],
        "text": "While she waited, she saw the notice on the glass: NIGHT STAFF NEEDED. 10 PM TO 6 AM. PLOTTING PRESS."
      },
      {
        "id": "ch5_l47",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Yeh job?\""
      },
      {
        "id": "ch5_l48",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Boy: \"Bhaiya se poochho. Andar.\""
      },
      {
        "id": "ch5_l49",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The press was one room and a loft. A plotter stood against the back wall like a cupboard."
      },
      {
        "id": "ch5_l50",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Batra, in a checked shirt, looked at her college ID, then at her."
      },
      {
        "id": "ch5_l51",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "batra",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Raat bhar jaag sakti ho?\""
      },
      {
        "id": "ch5_l52",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Kar lungi.\""
      },
      {
        "id": "ch5_l53",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "batra",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Chaar sau pachaas. Roz. Chhutti nahi.\""
      },
      {
        "id": "ch5_l54",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Kal se?\""
      },
      {
        "id": "ch5_l55",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "batra",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Aaj se. Register seekh lo. Plotter baad mein.\""
      },
      {
        "id": "ch5_l56",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "shocked",
            "position": "left"
          }
        ],
        "text": "He opened a register with a ruled page and wrote her name at the top in blue ink."
      },
      {
        "id": "ch5_l57",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "batra",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Naam?\""
      },
      {
        "id": "ch5_l58",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Sameeksha Verma.\""
      },
      {
        "id": "ch5_l59",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "batra",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "smiling",
            "position": "right"
          }
        ],
        "text": "\"Verma. Theek hai.\""
      },
      {
        "id": "ch5_l60",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The plotter was taller than her. It smelled of warm plastic and dust."
      },
      {
        "id": "ch5_l61",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "**End of Chapter 5.**"
      }
    ]
  },
  {
    "id": "ch6",
    "number": "06",
    "title": "Chapter 6",
    "subtitle": "Seventy-Five Percent",
    "publishedAt": "29 Oct 2026",
    "lines": [
      {
        "id": "ch6_l1",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "sad",
            "position": "left"
          }
        ],
        "text": "The studio smelled of turpentine and old tea. Her drafting table had been moved to the corner, under the dead tube light."
      },
      {
        "id": "ch6_l2",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Priya had kept her sheets flat under the board, a brick on each corner."
      },
      {
        "id": "ch6_l3",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "priya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Do din hain. Site analysis adhoora hai.\""
      },
      {
        "id": "ch6_l4",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Pata hai.\""
      },
      {
        "id": "ch6_l5",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "smiling",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Priya pushed a cutting chai across the table without asking."
      },
      {
        "id": "ch6_l6",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Prof. Verma's cabin had a glass wall. He waved her in without looking up."
      },
      {
        "id": "ch6_l7",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "verma",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "serious",
            "position": "right"
          }
        ],
        "text": "\"Attendance.\""
      },
      {
        "id": "ch6_l8",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Sir—\""
      },
      {
        "id": "ch6_l9",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "verma",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "serious",
            "position": "right"
          }
        ],
        "text": "\"Chausath percent.\""
      },
      {
        "id": "ch6_l10",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Family emergency thi.\""
      },
      {
        "id": "ch6_l11",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "verma",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "serious",
            "position": "right"
          }
        ],
        "text": "\"Har kisi ki hoti hai. Form laao. Medical certificate. Principal ka signature.\""
      },
      {
        "id": "ch6_l12",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Medical assistance office se list mili hai.\""
      },
      {
        "id": "ch6_l13",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "verma",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Toh list dikhao.\""
      },
      {
        "id": "ch6_l14",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "He read it, mouth moving over the words."
      },
      {
        "id": "ch6_l15",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "verma",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "serious",
            "position": "right"
          }
        ],
        "text": "\"Condonation milega. Par attendance se stipend bandh hai.\""
      },
      {
        "id": "ch6_l16",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Stipend?\""
      },
      {
        "id": "ch6_l17",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "verma",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Merit installment. Chaar hazaar. Last month se ruka hua hai.\""
      },
      {
        "id": "ch6_l18",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Kyun?\""
      },
      {
        "id": "ch6_l19",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "verma",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Kyunki attendance sixty-five se neeche hai. Rule mera nahi hai.\""
      },
      {
        "id": "ch6_l20",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Condonation ke baad?\""
      },
      {
        "id": "ch6_l21",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "verma",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Release ho jaayega. Ek hafte mein.\""
      },
      {
        "id": "ch6_l22",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Four thousand. Almost the balance."
      },
      {
        "id": "ch6_l23",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "verma",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Lekin condonation ke liye jury draft chahiye. Poora. Site analysis, sun path, section.\""
      },
      {
        "id": "ch6_l24",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Kab tak?\""
      },
      {
        "id": "ch6_l25",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "verma",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Shukravaar. Uske baad main chhutti pe hoon.\""
      },
      {
        "id": "ch6_l26",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Sir, main night—\""
      },
      {
        "id": "ch6_l27",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "She stopped."
      },
      {
        "id": "ch6_l28",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "verma",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Night kya?\""
      },
      {
        "id": "ch6_l29",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Kuch nahi.\""
      },
      {
        "id": "ch6_l30",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "serious",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Verma looked at her for a moment. Then he pulled a leave form from his drawer and signed it."
      },
      {
        "id": "ch6_l31",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "verma",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "serious",
            "position": "right"
          }
        ],
        "text": "\"Yeh hospital ke liye. Attendance ke liye nahi.\""
      },
      {
        "id": "ch6_l32",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Thank you, sir.\""
      },
      {
        "id": "ch6_l33",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "verma",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "serious",
            "position": "right"
          }
        ],
        "text": "\"Draft kharab hua toh sign nahi karunga.\""
      },
      {
        "id": "ch6_l34",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "She worked at the corner table. The studio emptied. The tube light above her buzzed."
      },
      {
        "id": "ch6_l35",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Priya stayed. Aarav came at seven with printouts and two vada pav."
      },
      {
        "id": "ch6_l36",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "aarav",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Site analysis ke liye survey number chahiye. Municipal site se mil jaayega.\""
      },
      {
        "id": "ch6_l37",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Kal subah.\""
      },
      {
        "id": "ch6_l38",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "aarav",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Main le aata hoon. Tu draft kar.\""
      },
      {
        "id": "ch6_l39",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "He had already written the survey number on a sticky note."
      },
      {
        "id": "ch6_l40",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "At 9:30 she packed her sheets and took the bus to the press."
      },
      {
        "id": "ch6_l41",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          }
        ],
        "text": "The watchman at the gate asked, \"Didi, itni raat?\""
      },
      {
        "id": "ch6_l42",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Kaam hai.\""
      },
      {
        "id": "ch6_l43",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Batra showed her the register: job number, client, paper size, rate."
      },
      {
        "id": "ch6_l44",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "batra",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Ek galti? Print dobara. Paisa tumhara.\""
      },
      {
        "id": "ch6_l45",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Her first plot ran at 11:40. The machine pulled the sheet slowly, like it had all the time in the world."
      },
      {
        "id": "ch6_l46",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "shocked",
            "position": "left"
          }
        ],
        "text": "At two in the morning she opened her drafting sheet on the counter between jobs."
      },
      {
        "id": "ch6_l47",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The sun-path diagram came out wrong twice. The third time, the angle sat right."
      },
      {
        "id": "ch6_l48",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "She fell asleep at five with her cheek on the tracing paper."
      },
      {
        "id": "ch6_l49",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Batra woke her with a cup of tea."
      },
      {
        "id": "ch6_l50",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "batra",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Aaj ki tankhwah. Kal se late mat aana.\""
      },
      {
        "id": "ch6_l51",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Four hundred fifty rupees, folded once."
      },
      {
        "id": "ch6_l52",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "She put them in an envelope and wrote ICU on the flap."
      },
      {
        "id": "ch6_l53",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "**End of Chapter 6.**"
      }
    ]
  },
  {
    "id": "ch7",
    "number": "07",
    "title": "Chapter 7",
    "subtitle": "Night Shift",
    "publishedAt": "1 Nov 2026",
    "lines": [
      {
        "id": "ch7_l1",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The press was one room and a loft. The plotter stood against the back wall like a cupboard."
      },
      {
        "id": "ch7_l2",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "serious",
            "position": "left"
          }
        ],
        "text": "Rules taped above the counter: no sleeping, no phone on the counter, no friends."
      },
      {
        "id": "ch7_l3",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "She wrote the first job in the register. A1 sheets, a firm in Andheri, six copies."
      },
      {
        "id": "ch7_l4",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The plotter's arm moved. She watched it the way you watch a ceiling fan."
      },
      {
        "id": "ch7_l5",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "At 12:20 a boy came with a thesis to bind. He had circles under his eyes."
      },
      {
        "id": "ch7_l6",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Boy: \"Kal submission hai.\""
      },
      {
        "id": "ch7_l7",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "She bound it, charged him a hundred eighty, wrote the entry."
      },
      {
        "id": "ch7_l8",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "He left. The shutter came halfway down. Batra slept in the loft."
      },
      {
        "id": "ch7_l9",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "At 1:10 her phone lit. Sid: \"Didi, aunty ne khana bheja. Main kha liya.\""
      },
      {
        "id": "ch7_l10",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "She called. He picked up on the first ring."
      },
      {
        "id": "ch7_l11",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Tum kab aaogi?\""
      },
      {
        "id": "ch7_l12",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "smiling",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Subah. Darwaza lock kar. Chain laga.\""
      },
      {
        "id": "ch7_l13",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Laga diya.\""
      },
      {
        "id": "ch7_l14",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Homework?\""
      },
      {
        "id": "ch7_l15",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Ho gaya.\""
      },
      {
        "id": "ch7_l16",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "A pause. The plotter hummed."
      },
      {
        "id": "ch7_l17",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Didi, Papa ka charger mil gaya.\""
      },
      {
        "id": "ch7_l18",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Rakh le.\""
      },
      {
        "id": "ch7_l19",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "serious",
            "position": "right"
          }
        ],
        "text": "\"Charge kar diya. Sau percent.\""
      },
      {
        "id": "ch7_l20",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "shocked",
            "position": "left"
          }
        ],
        "text": "She didn't know what to say to that, so she told him to sleep."
      },
      {
        "id": "ch7_l21",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "She kept the phone face up on the stool. Hospital, then home, then college."
      },
      {
        "id": "ch7_l22",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "At three the power went. The plotter stopped mid-sheet."
      },
      {
        "id": "ch7_l23",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Batra came down with a torch. \"Inverter. Do minute.\""
      },
      {
        "id": "ch7_l24",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The emergency light came on. She finished the sheet by its white glow."
      },
      {
        "id": "ch7_l25",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "serious",
            "position": "left"
          }
        ],
        "text": "At 4:30 a man in a taxi uniform asked for two hundred visiting cards."
      },
      {
        "id": "ch7_l26",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "He read the proof aloud: \"Ramesh Yadav. Driver.\""
      },
      {
        "id": "ch7_l27",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "She printed them. He counted the cards twice, like the attendant at the hospital."
      },
      {
        "id": "ch7_l28",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "At 5:40 she swept the floor. Batra counted ₹450 into her hand."
      },
      {
        "id": "ch7_l29",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "batra",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Kal aaogi?\""
      },
      {
        "id": "ch7_l30",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Aaungi.\""
      },
      {
        "id": "ch7_l31",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The 6:10 bus was full of people asleep sitting up."
      },
      {
        "id": "ch7_l32",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "She got a seat by the window and closed her eyes before the first stop."
      },
      {
        "id": "ch7_l33",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "She woke at the depot, two stops past hers, and walked back."
      },
      {
        "id": "ch7_l34",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Sid had left for school. A plate covered with a bowl sat on the table: two parathas."
      },
      {
        "id": "ch7_l35",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "The house was clean. He had washed the cups and put them upside down."
      },
      {
        "id": "ch7_l36",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "shocked",
            "position": "left"
          }
        ],
        "text": "She ate standing at the counter, then opened her drafting sheet on the table."
      },
      {
        "id": "ch7_l37",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Her eyes kept closing. She stood at the drafting table instead of sitting."
      },
      {
        "id": "ch7_l38",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "smiling",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Priya put a steel tumbler of coffee in front of her without a word."
      },
      {
        "id": "ch7_l39",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "priya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Raat mein kya karti hai?\""
      },
      {
        "id": "ch7_l40",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Printing.\""
      },
      {
        "id": "ch7_l41",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "priya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Kahan?\""
      },
      {
        "id": "ch7_l42",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Hospital ke paas.\""
      },
      {
        "id": "ch7_l43",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Priya looked at the circles under her eyes and didn't ask again."
      },
      {
        "id": "ch7_l44",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "At four, Prof. Verma walked past her table, stopped, and looked at the half-finished site plan."
      },
      {
        "id": "ch7_l45",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "verma",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Sun path galat hai. Uttar disha ulti hai.\""
      },
      {
        "id": "ch7_l46",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "He walked on."
      },
      {
        "id": "ch7_l47",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "She turned the sheet around. He was right."
      },
      {
        "id": "ch7_l48",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "smiling",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "She erased the whole arc and started again. The coffee went cold beside her."
      },
      {
        "id": "ch7_l49",
        "bg": "studio",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "At 8:45 she packed the sheet, caught the bus, and was behind the press counter by 10:05."
      },
      {
        "id": "ch7_l50",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Batra looked at the clock, then at her, and said nothing."
      },
      {
        "id": "ch7_l51",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "shocked",
            "position": "left"
          }
        ],
        "text": "She opened the register to a fresh page and wrote the date."
      },
      {
        "id": "ch7_l52",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "**End of Chapter 7.**"
      }
    ]
  },
  {
    "id": "ch8",
    "number": "08",
    "title": "Chapter 8",
    "subtitle": "Half a Number",
    "publishedAt": "5 Nov 2026",
    "lines": [
      {
        "id": "ch8_l1",
        "bg": "police_station",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The traffic police station was one room with a ceiling fan and a board of faded notices."
      },
      {
        "id": "ch8_l2",
        "bg": "police_station",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The constable at the counter was eating from a steel tiffin."
      },
      {
        "id": "ch8_l3",
        "bg": "police_station",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "\"Bypass accident. Pandrah tareekh. Deepak Verma.\""
      },
      {
        "id": "ch8_l4",
        "bg": "police_station",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          }
        ],
        "text": "Constable: \"FIR number?\""
      },
      {
        "id": "ch8_l5",
        "bg": "police_station",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "\"FIR nahi hai. Complaint karni hai.\""
      },
      {
        "id": "ch8_l6",
        "bg": "police_station",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "shocked",
            "position": "left"
          }
        ],
        "text": "He put down the tiffin and opened a register with a cloth cover."
      },
      {
        "id": "ch8_l7",
        "bg": "police_station",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          }
        ],
        "text": "Constable: \"Truck ka number?\""
      },
      {
        "id": "ch8_l8",
        "bg": "police_station",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "\"Aadha. MH 12 ke baad do ank.\""
      },
      {
        "id": "ch8_l9",
        "bg": "police_station",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "She put the transport company's paper on the counter."
      },
      {
        "id": "ch8_l10",
        "bg": "police_station",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Constable: \"Aadhe number se gaadi nahi milti.\""
      },
      {
        "id": "ch8_l11",
        "bg": "police_station",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "\"Toll plaza hai do kilometre pehle. Camera—\""
      },
      {
        "id": "ch8_l12",
        "bg": "police_station",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Constable: \"Camera ke liye written request. Uske liye FIR.\""
      },
      {
        "id": "ch8_l13",
        "bg": "police_station",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "\"Toh FIR likh dijiye.\""
      },
      {
        "id": "ch8_l14",
        "bg": "police_station",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          }
        ],
        "text": "Constable: \"Bina number, bina gaadi? 'Unknown vehicle' likh sakta hoon.\""
      },
      {
        "id": "ch8_l15",
        "bg": "police_station",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "\"Likh dijiye.\""
      },
      {
        "id": "ch8_l16",
        "bg": "police_station",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "He wrote slowly, asking for spellings. The fan clicked at every turn."
      },
      {
        "id": "ch8_l17",
        "bg": "police_station",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Constable: \"Aapka number. Address. Papa ka Aadhaar.\""
      },
      {
        "id": "ch8_l18",
        "bg": "police_station",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "She gave the details. Her voice caught on \"deceased\" and she said it again, flat."
      },
      {
        "id": "ch8_l19",
        "bg": "police_station",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "He stamped it. \"Investigation officer ko dikhana. Woh toll ka request bhejega.\""
      },
      {
        "id": "ch8_l20",
        "bg": "police_station",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          }
        ],
        "text": "\"Kitne din?\""
      },
      {
        "id": "ch8_l21",
        "bg": "police_station",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Constable: \"Do hafte. Agar file aage badhi toh.\""
      },
      {
        "id": "ch8_l22",
        "bg": "police_station",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The toll office was a glass box over the lanes. A supervisor in a navy sweater listened with his arms folded."
      },
      {
        "id": "ch8_l23",
        "bg": "police_station",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          }
        ],
        "text": "Supervisor: \"Footage thirty days rakhte hain. Pandrah tareekh ka?\""
      },
      {
        "id": "ch8_l24",
        "bg": "police_station",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "\"Haan.\""
      },
      {
        "id": "ch8_l25",
        "bg": "police_station",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Supervisor: \"Mil jaana chahiye. Police letter laao.\""
      },
      {
        "id": "ch8_l26",
        "bg": "police_station",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "shocked",
            "position": "left"
          }
        ],
        "text": "\"Letter ka wait kar rahi hoon.\""
      },
      {
        "id": "ch8_l27",
        "bg": "police_station",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "shocked",
            "position": "left"
          }
        ],
        "text": "Supervisor: \"Toh wait karo. Main apni marzi se nahi de sakta.\""
      },
      {
        "id": "ch8_l28",
        "bg": "police_station",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "serious",
            "position": "left"
          }
        ],
        "text": "She stood at the window and watched cars pay and pass. None of them stopped."
      },
      {
        "id": "ch8_l29",
        "bg": "municipal_office",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The municipal office queue started on the stairs and ended at a counter with a broken fan."
      },
      {
        "id": "ch8_l30",
        "bg": "municipal_office",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "serious",
            "position": "left"
          }
        ],
        "text": "Form 14. Fee ten rupees. Death summary, cremation receipt, Aadhaar copies."
      },
      {
        "id": "ch8_l31",
        "bg": "municipal_office",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "serious",
            "position": "left"
          }
        ],
        "text": "The clerk said the doctor's signature was missing."
      },
      {
        "id": "ch8_l32",
        "bg": "municipal_office",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "\"Hospital ne diya hai.\""
      },
      {
        "id": "ch8_l33",
        "bg": "municipal_office",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Clerk: \"Doctor ka stamp chahiye. Yeh summary hai.\""
      },
      {
        "id": "ch8_l34",
        "bg": "municipal_office",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Another counter, another queue. She got the stamp at 4:40, after the certificate counter had closed."
      },
      {
        "id": "ch8_l35",
        "bg": "municipal_office",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "smiling",
            "position": "left"
          }
        ],
        "text": "She sat on the steps and laughed once, without sound."
      },
      {
        "id": "ch8_l36",
        "bg": "municipal_office",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "An old man beside her was eating peanuts from a paper cone. He offered her some. She took two."
      },
      {
        "id": "ch8_l37",
        "bg": "bank_office",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The transport office was above a tyre shop. The man from the cremation ground recognized her at the stairs."
      },
      {
        "id": "ch8_l38",
        "bg": "bank_office",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          }
        ],
        "text": "Man: \"FIR?\""
      },
      {
        "id": "ch8_l39",
        "bg": "bank_office",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "She put the complaint copy on the desk."
      },
      {
        "id": "ch8_l40",
        "bg": "bank_office",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Man: \"Unknown vehicle. Claim chalega, par delay hoga.\""
      },
      {
        "id": "ch8_l41",
        "bg": "bank_office",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          }
        ],
        "text": "\"Kitna delay?\""
      },
      {
        "id": "ch8_l42",
        "bg": "bank_office",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Man: \"Do mahine. Ya chhah.\""
      },
      {
        "id": "ch8_l43",
        "bg": "bank_office",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          }
        ],
        "text": "\"Aur kuch?\""
      },
      {
        "id": "ch8_l44",
        "bg": "bank_office",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Man: \"Death certificate. Original.\""
      },
      {
        "id": "ch8_l45",
        "bg": "bank_office",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "\"Kal aa jaayega.\""
      },
      {
        "id": "ch8_l46",
        "bg": "bank_office",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Man: \"Aur ek baat. Company ki taraf se koi galti nahi thi—yeh likhwa lena.\""
      },
      {
        "id": "ch8_l47",
        "bg": "bank_office",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          }
        ],
        "text": "\"Kyun?\""
      },
      {
        "id": "ch8_l48",
        "bg": "bank_office",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Man: \"Toh claim reject na ho.\""
      },
      {
        "id": "ch8_l49",
        "bg": "bank_office",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "He wrote a phone number on the back of a visiting card and slid it across."
      },
      {
        "id": "ch8_l50",
        "bg": "bank_office",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Man: \"Yeh surveyor ka hai. Usse pehle baat kar lena. Woh file jaldi aage badhata hai.\""
      },
      {
        "id": "ch8_l51",
        "bg": "bank_office",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "She walked down the tyre-smelling stairs with three copies of a complaint that named no one."
      },
      {
        "id": "ch8_l52",
        "bg": "bank_office",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "**End of Chapter 8.**"
      }
    ]
  },
  {
    "id": "ch9",
    "number": "09",
    "title": "Chapter 9",
    "subtitle": "Dinner at Two",
    "publishedAt": "8 Nov 2026",
    "lines": [
      {
        "id": "ch9_l1",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Priya and Aarav came at 10:45 with a tiffin wrapped in newspaper and a bottle of water."
      },
      {
        "id": "ch9_l2",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Batra looked at them over his register. \"Customers?\""
      },
      {
        "id": "ch9_l3",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Mere dost.\""
      },
      {
        "id": "ch9_l4",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "batra",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Dost kaam ke baad.\""
      },
      {
        "id": "ch9_l5",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "They sat on the kerb outside. The shutter was half down. The plotter hummed behind them."
      },
      {
        "id": "ch9_l6",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "shocked",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Priya opened the tiffin: parathas, aloo, a small box of pickle."
      },
      {
        "id": "ch9_l7",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "priya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Kha. Warna main yahin baith jaungi.\""
      },
      {
        "id": "ch9_l8",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Ek minute. Sheet nikal rahi hai.\""
      },
      {
        "id": "ch9_l9",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Aarav looked at the press, the register, the rate list on the wall."
      },
      {
        "id": "ch9_l10",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "aarav",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Tum yahan raat bhar akeli ho?\""
      },
      {
        "id": "ch9_l11",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Batra sir upar hain.\""
      },
      {
        "id": "ch9_l12",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "aarav",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Woh so rahe hain.\""
      },
      {
        "id": "ch9_l13",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Toh main jaag rahi hoon.\""
      },
      {
        "id": "ch9_l14",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Priya's jaw did the thing it did before she cried. She got up and walked to the end of the lane."
      },
      {
        "id": "ch9_l15",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Aarav pretended not to see."
      },
      {
        "id": "ch9_l16",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "aarav",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Complaint copy dekhni hai?\""
      },
      {
        "id": "ch9_l17",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "She gave him the police complaint. He read it under the streetlight."
      },
      {
        "id": "ch9_l18",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "aarav",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Yahan 'unknown vehicle' likha hai. Toll ka letter aaya?\""
      },
      {
        "id": "ch9_l19",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Nahi.\""
      },
      {
        "id": "ch9_l20",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "aarav",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Main follow-up karunga. Mere mama lawyer hain. Unko pata hai kaise likhna hai.\""
      },
      {
        "id": "ch9_l21",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Tumhe time—\""
      },
      {
        "id": "ch9_l22",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "aarav",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Mere paas time hai. Tumhare paas nahi.\""
      },
      {
        "id": "ch9_l23",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "She didn't have an answer for that."
      },
      {
        "id": "ch9_l24",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Priya came back with her eyes dry and a plan."
      },
      {
        "id": "ch9_l25",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "priya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Hospital ke din. Main Monday se Thursday lungi. Aarav weekend.\""
      },
      {
        "id": "ch9_l26",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Zaroorat nahi—\""
      },
      {
        "id": "ch9_l27",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "priya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Maya. Tu bas aayegi. Baaki hum dekhenge.\""
      },
      {
        "id": "ch9_l28",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Main sab sambhal sakti hoon.\""
      },
      {
        "id": "ch9_l29",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "priya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Pata hai. Hum sirf saath baithne aaye hain.\""
      },
      {
        "id": "ch9_l30",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "sad",
            "position": "left"
          }
        ],
        "text": "The plotter stopped. The press went quiet. Sameeksha ate the first paratha without tasting it."
      },
      {
        "id": "ch9_l31",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "aarav",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Stipend ka kya hua?\""
      },
      {
        "id": "ch9_l32",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "serious",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Verma ke paas file hai. Attendance ka issue.\""
      },
      {
        "id": "ch9_l33",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "aarav",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "serious",
            "position": "right"
          }
        ],
        "text": "\"Attendance ki copy nikaal. Main dekhta hoon.\""
      },
      {
        "id": "ch9_l34",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Tu architecture padhta hai?\""
      },
      {
        "id": "ch9_l35",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "aarav",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "serious",
            "position": "right"
          }
        ],
        "text": "\"Nahi. Par rules padhna aata hai.\""
      },
      {
        "id": "ch9_l36",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "They left at 1:30. Priya hugged her and held on a second too long."
      },
      {
        "id": "ch9_l37",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "On the kerb, a steel tiffin and a sticky note: \"Subah seedha ghar ja. College mat ja.\""
      },
      {
        "id": "ch9_l38",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "She read it twice, then put it in her bag with the receipt."
      },
      {
        "id": "ch9_l39",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Inside, Batra was awake, making tea on a small stove."
      },
      {
        "id": "ch9_l40",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "batra",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Tumhare dost achhe hain.\""
      },
      {
        "id": "ch9_l41",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Hain.\""
      },
      {
        "id": "ch9_l42",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "batra",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Raat mein aate rahenge?\""
      },
      {
        "id": "ch9_l43",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Nahi.\""
      },
      {
        "id": "ch9_l44",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "batra",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "smiling",
            "position": "right"
          }
        ],
        "text": "\"Achha. Paper khatam ho raha hai. Subah naya roll kholna.\""
      },
      {
        "id": "ch9_l45",
        "bg": "print_shop",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "He gave her a cup of tea. It was too sweet."
      },
      {
        "id": "ch9_l46",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "She got home at 6:50. Sid was knotting his tie in the mirror."
      },
      {
        "id": "ch9_l47",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Aaj school mein annual day hai. Tum aaogi?\""
      },
      {
        "id": "ch9_l48",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Kis time?\""
      },
      {
        "id": "ch9_l49",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Chaar baje.\""
      },
      {
        "id": "ch9_l50",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "serious",
            "position": "left"
          }
        ],
        "text": "She had a jury draft due at four and a shift at ten."
      },
      {
        "id": "ch9_l51",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Aaungi.\""
      },
      {
        "id": "ch9_l52",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "smiling",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Sid grinned and ran out with his tie crooked."
      },
      {
        "id": "ch9_l53",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "shocked",
            "position": "left"
          }
        ],
        "text": "She sat on the floor and opened the drafting sheet. The sun path was still wrong."
      },
      {
        "id": "ch9_l54",
        "bg": "kitchen",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "**End of Chapter 9.**"
      }
    ]
  },
  {
    "id": "ch10",
    "number": "10",
    "title": "Chapter 10",
    "subtitle": "Four Thousand Eight Hundred",
    "publishedAt": "12 Nov 2026",
    "lines": [
      {
        "id": "ch10_l1",
        "bg": "bedroom",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "She counted on the bed: six nights at four hundred fifty, and fifteen hundred from her drawing board."
      },
      {
        "id": "ch10_l2",
        "bg": "bedroom",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The board had gone to a first-year. He had asked why she was selling it."
      },
      {
        "id": "ch10_l3",
        "bg": "bedroom",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "\"Upgrade kar rahi hoon.\""
      },
      {
        "id": "ch10_l4",
        "bg": "bedroom",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The lie sat in her mouth like a coin."
      },
      {
        "id": "ch10_l5",
        "bg": "bedroom",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "She counted again. Four thousand eight hundred. Exactly."
      },
      {
        "id": "ch10_l6",
        "bg": "bedroom",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Sid watched from the door."
      },
      {
        "id": "ch10_l7",
        "bg": "bedroom",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Stipend aaya?\""
      },
      {
        "id": "ch10_l8",
        "bg": "bedroom",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Nahi. Abhi nahi.\""
      },
      {
        "id": "ch10_l9",
        "bg": "bedroom",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Toh?\""
      },
      {
        "id": "ch10_l10",
        "bg": "bedroom",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Kamaya.\""
      },
      {
        "id": "ch10_l11",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "serious",
            "position": "left"
          }
        ],
        "text": "At 9:10 there was no queue at billing. The same clerk, the same glass panel."
      },
      {
        "id": "ch10_l12",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "She put the notes on the counter. He counted them twice."
      },
      {
        "id": "ch10_l13",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Clerk: \"Four thousand eight hundred.\""
      },
      {
        "id": "ch10_l14",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Poora hai?\""
      },
      {
        "id": "ch10_l15",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Clerk: \"Poora hai.\""
      },
      {
        "id": "ch10_l16",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "He stamped the receipt and pushed it under the glass. PAID."
      },
      {
        "id": "ch10_l17",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Copy?\""
      },
      {
        "id": "ch10_l18",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Clerk: \"Ek copy. Doosri hospital ke file mein.\""
      },
      {
        "id": "ch10_l19",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "She folded her copy along the crease and put it in the envelope marked ICU."
      },
      {
        "id": "ch10_l20",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Mrs. Kulkarni's half-door was open. Sameeksha put the receipt on her desk."
      },
      {
        "id": "ch10_l21",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Deposit clear?\""
      },
      {
        "id": "ch10_l22",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Haan.\""
      },
      {
        "id": "ch10_l23",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Documents?\""
      },
      {
        "id": "ch10_l24",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Death certificate kal. Income certificate parso. Bank statement mangwa rahi hoon.\""
      },
      {
        "id": "ch10_l25",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Kulkarni wrote the dates in the file."
      },
      {
        "id": "ch10_l26",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "serious",
            "position": "right"
          }
        ],
        "text": "\"Fund form Friday tak. Late hua toh agle mahine.\""
      },
      {
        "id": "ch10_l27",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Aa jaayega.\""
      },
      {
        "id": "ch10_l28",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Aur beta—\" she looked up. \"Night job chhodne ka soch rahi ho?\""
      },
      {
        "id": "ch10_l29",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Nahi.\""
      },
      {
        "id": "ch10_l30",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "smiling",
            "position": "right"
          }
        ],
        "text": "\"Achha.\""
      },
      {
        "id": "ch10_l31",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Her face didn't change, but she wrote something in the margin and underlined it."
      },
      {
        "id": "ch10_l32",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The ICU window was open for the evening round. Sameeksha stood at the glass with the receipt."
      },
      {
        "id": "ch10_l33",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Bed 4. Mom's hair had been braided by a nurse, neatly, against the pillow."
      },
      {
        "id": "ch10_l34",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "serious",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Mummy. Aaj maine payment kiya. Apne paise se.\""
      },
      {
        "id": "ch10_l35",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "She held the receipt flat against the glass."
      },
      {
        "id": "ch10_l36",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Chaar hazaar aath sau. Poora tees hazaar ho gaya.\""
      },
      {
        "id": "ch10_l37",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Mom didn't move. The monitor drew its line."
      },
      {
        "id": "ch10_l38",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "worried",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Sid school mein first aaya. Annual day tha. Main nahi gayi. Usko pata hai kyun.\""
      },
      {
        "id": "ch10_l39",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Priya roz aa rahi hai. Aarav police station ja raha hai.\""
      },
      {
        "id": "ch10_l40",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Kabir—\""
      },
      {
        "id": "ch10_l41",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "She stopped. She didn't know why she had said his name."
      },
      {
        "id": "ch10_l42",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The nurse at the desk looked up."
      },
      {
        "id": "ch10_l43",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "serious",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Doctor Kabir. Woh resident hai. Billing ka form usne bataya.\""
      },
      {
        "id": "ch10_l44",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Mom's hand lay on the sheet, the bangle pushed up her arm."
      },
      {
        "id": "ch10_l45",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Sameeksha put two fingers against the glass, where Mom's hand would be."
      },
      {
        "id": "ch10_l46",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Tum bas aankh kholo. Baaki main dekh lungi.\""
      },
      {
        "id": "ch10_l47",
        "bg": "icu",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The monitor beeped. Then, under the sheet, Mom's fingers moved."
      },
      {
        "id": "ch10_l48",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Nurse—\""
      },
      {
        "id": "ch10_l49",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "The nurse came. She looked at the hand, then at the monitor, then called for the resident."
      },
      {
        "id": "ch10_l50",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Nurse: \"Dr. Sen, bed four.\""
      },
      {
        "id": "ch10_l51",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kabir",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Kabir came down the corridor at a run, lanyard flying."
      },
      {
        "id": "ch10_l52",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "kabir",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kabir",
            "expression": "worried",
            "position": "right"
          }
        ],
        "text": "\"Bed four?\""
      },
      {
        "id": "ch10_l53",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kabir",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "\"Haan.\""
      },
      {
        "id": "ch10_l54",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "He was through the door before she finished the word."
      },
      {
        "id": "ch10_l55",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "shocked",
            "position": "left"
          }
        ],
        "text": "Through the glass, his hand was on Mom's wrist, counting. Sameeksha stood with the receipt pressed to her chest and waited."
      },
      {
        "id": "ch10_l56",
        "bg": "hospital_corridor",
        "weather": "cloudy",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "**End of Chapter 10.**"
      }
    ]
  },
  {
    "id": "ch3",
    "number": "03",
    "title": "Chapter 3",
    "subtitle": "The House Without Him",
    "publishedAt": "14 Dec 2026",
    "lines": [
      {
        "id": "c1",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The corridor lights were still off. The windows did the work. Sameeksha's kurta had a dried rain stain on the shoulder, shaped like a leaf."
      },
      {
        "id": "c2",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The discharge counter had a register, a carbon sheet, and a clerk who wrote without looking up."
      },
      {
        "id": "c3",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "CLERK: \"Father's name?\""
      },
      {
        "id": "c4",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Deepak Verma. V-E-R-M-A."
      },
      {
        "id": "c5",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "CLERK: \"Yahan Varma likha hai.\""
      },
      {
        "id": "c6",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Toh theek kar dijiye."
      },
      {
        "id": "c7",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "He corrected it with one stroke, turned the register around. Three places to sign, one thumbprint."
      },
      {
        "id": "c8",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Sid stood against the wall with a white plastic bag. Inside: Dad's wallet, his spectacles with one cracked lens, one rubber slipper."
      },
      {
        "id": "c9",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Phone bhi diya. Fourteen percent hai. Charger ghar pe hai."
      },
      {
        "id": "c10",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "An attendant in grey touched Sameeksha's elbow and asked for a settlement to move the body to the van."
      },
      {
        "id": "c11",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She opened Dad's wallet. A folded five-hundred, a petrol receipt, a photo of Sid in his school uniform."
      },
      {
        "id": "c12",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Papa ka paisa kyun?"
      },
      {
        "id": "c13",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Abhi nahi, Sid."
      },
      {
        "id": "c14",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The attendant counted the note twice and put it in his shirt pocket. The van had a picture of a god on the dashboard and a pine freshener hanging from the mirror."
      },
      {
        "id": "c15",
        "bg": "cremation_ground",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The ghat was past the brick kiln, on the south side of the river. Smoke from two pyres sat low over the water."
      },
      {
        "id": "c16",
        "bg": "cremation_ground",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The purohit asked for the name in full and wrote it in a ledger with a ballpoint."
      },
      {
        "id": "c17",
        "bg": "cremation_ground",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "PUROHIT: \"Beta, aap karogi?\" He held out the matchbox."
      },
      {
        "id": "c18",
        "bg": "cremation_ground",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Sid stepped back until his shoulder touched the wall."
      },
      {
        "id": "c19",
        "bg": "cremation_ground",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Sameeksha held her own wrist with one hand and struck the match with the other. The wood was dry. It caught on the second try."
      },
      {
        "id": "c20",
        "bg": "cremation_ground",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The purohit began. She didn't know the words. She watched his mouth and moved her lips when he did."
      },
      {
        "id": "c21",
        "bg": "cremation_ground",
        "weather": "none",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Didi."
      },
      {
        "id": "c22",
        "bg": "cremation_ground",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She looked. He was crying without any sound, both hands pressed over his mouth. She reached back and held his sleeve, not his hand."
      },
      {
        "id": "c23",
        "bg": "cremation_ground",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "A man from the transport company came up with a marigold garland, sweating through his shirt."
      },
      {
        "id": "c24",
        "bg": "cremation_ground",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "MAN: \"Deepak bhai ke liye.\" He gave her an envelope. \"Company se. Advance. Form baad mein aayega.\""
      },
      {
        "id": "c25",
        "bg": "cremation_ground",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Kitna?"
      },
      {
        "id": "c26",
        "bg": "cremation_ground",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "MAN: \"Das hazaar.\""
      },
      {
        "id": "c27",
        "bg": "cremation_ground",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The envelope was warm from his shirt pocket. She put it in her bag without opening it."
      },
      {
        "id": "c28",
        "bg": "cremation_ground",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "MAN: \"Bhaiya bahut safe driver the. Highway pe unki taraf se koi galti nahi thi.\""
      },
      {
        "id": "c29",
        "bg": "cremation_ground",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Kisko pata hai?"
      },
      {
        "id": "c30",
        "bg": "cremation_ground",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "He looked at the pyre. \"Truck wala bhaag gaya. Number aadha hi mila.\" The purohit asked them to step back, and the smoke changed direction."
      },
      {
        "id": "c31",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The neighbours had sent food in steel dabbas with chits taped on top. One said \"shahi paneer\", in a neat hand. One only said \"beta, kha lo.\""
      },
      {
        "id": "c32",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Mom's tiffin was still in the fridge from yesterday. Two rotis, a wedge of lemon, the lid snapped shut."
      },
      {
        "id": "c33",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Sid opened the fridge, saw it, and closed it."
      },
      {
        "id": "c34",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "sad",
            "position": "left"
          }
        ],
        "text": "Sameeksha washed the dabbas at the sink. The tap ran. Sid sat at the table with an empty plate in front of him."
      },
      {
        "id": "c35",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Didi, Mom ko kab batayenge?"
      },
      {
        "id": "c36",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She turned the tap off."
      },
      {
        "id": "c37",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Jab woh pooche."
      },
      {
        "id": "c38",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Aur agar na pooche?"
      },
      {
        "id": "c39",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The clock above the fridge ticked. The TV was off, so it sounded loud."
      },
      {
        "id": "c40",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Woh poochegi."
      },
      {
        "id": "c41",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The bank opened half an hour late. The guard raised the shutter and dust went up in the light."
      },
      {
        "id": "c42",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The manager's desk had a glass partition, a small fan, and a register with a torn cover."
      },
      {
        "id": "c43",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "MANAGER: \"Account holder?\""
      },
      {
        "id": "c44",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Deepak Verma. Joint account. Meri mummy doosri holder hain."
      },
      {
        "id": "c45",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "MANAGER: \"Nominee?\""
      },
      {
        "id": "c46",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Sunita Verma."
      },
      {
        "id": "c47",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "MANAGER: \"Woh sign karengi.\""
      },
      {
        "id": "c48",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Woh ICU mein hain."
      },
      {
        "id": "c49",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The manager stopped writing. Behind him, a fixed-deposit poster showed a family on a beach."
      },
      {
        "id": "c50",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "MANAGER: \"Toh succession certificate laana padega. Ya power of attorney. Do mahine, kabhi teen.\""
      },
      {
        "id": "c51",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Aur balance?"
      },
      {
        "id": "c52",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "He turned the screen a little. Four thousand two hundred ten rupees. She had expected more."
      },
      {
        "id": "c53",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "MANAGER: \"EMI bhi chal rahi hai. Auto-debit.\""
      },
      {
        "id": "c54",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Kaunsa EMI?"
      },
      {
        "id": "c55",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "MANAGER: \"Papa ne bataya nahi? Scooter loan. Four thousand a month.\""
      },
      {
        "id": "c56",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The pen on the counter was chained to the desk. She asked to freeze the account. He asked for the nominee. She left the pen on the form."
      },
      {
        "id": "c57",
        "bg": "bedroom",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "At home she sat on the floor between the two beds. Dad's shirt was over the chair, sleeves still rolled to the elbow."
      },
      {
        "id": "c58",
        "bg": "bedroom",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She opened his phone. Fourteen percent. The gallery was mostly photographs of receipts and one blurry picture of the kitchen shelf, taken from below."
      },
      {
        "id": "c59",
        "bg": "bedroom",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Sid stood in the doorway with a glass of water."
      },
      {
        "id": "c60",
        "bg": "bedroom",
        "weather": "none",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Didi, kuch khao."
      },
      {
        "id": "c61",
        "bg": "bedroom",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Tu kha."
      },
      {
        "id": "c62",
        "bg": "bedroom",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "He put the glass on the floor and sat on the other side of the bed, where she couldn't see him."
      },
      {
        "id": "c63",
        "bg": "bedroom",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Her phone buzzed. St. Jude's billing. \"Deposit balance due tomorrow. ₹30,000.\""
      },
      {
        "id": "c64",
        "bg": "bedroom",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She read it twice. Then she took out the transport company's envelope. Ten thousand, in hundreds, still smelling of another man's pocket. She said, \"Sid. Subah jaldi uthana.\""
      },
      {
        "id": "c65",
        "bg": "bedroom",
        "weather": "none",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Kyun?"
      },
      {
        "id": "c66",
        "bg": "bedroom",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Paisa jodna hai."
      }
    ]
  },
  {
    "id": "ch4",
    "number": "04",
    "title": "Chapter 4",
    "subtitle": "Thirty Thousand",
    "publishedAt": "14 Dec 2026",
    "lines": [
      {
        "id": "c1",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "They counted at the kitchen table before the water boiled. The transport company's envelope. Mom's purse. The steel dabba where she kept coins."
      },
      {
        "id": "c2",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Sameeksha's savings were in a biscuit tin: six thousand, for a drafting tablet. She had circled the model in a magazine and kept the page under the tin."
      },
      {
        "id": "c3",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Sid broke his piggy bank with a hammer, wrapped in a towel so the neighbours wouldn't hear. He sorted the coins into saucers by size."
      },
      {
        "id": "c4",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Total: eighteen thousand two hundred. Sameeksha wrote it on the back of the electricity bill."
      },
      {
        "id": "c5",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Das hazaar aur chahiye."
      },
      {
        "id": "c6",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Gyarah hazaar aath sau."
      },
      {
        "id": "c7",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Meri cycle—"
      },
      {
        "id": "c8",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Nahi."
      },
      {
        "id": "c9",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Didi—"
      },
      {
        "id": "c10",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Nahi, Sid."
      },
      {
        "id": "c11",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "He didn't argue. He washed the cups and put them upside down on the rack, the way Mom did."
      },
      {
        "id": "c12",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Sameeksha called Priya. In the background she could hear the studio — pencils, someone's playlist, a chair dragging."
      },
      {
        "id": "c13",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": "priya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Main aa rahi hoon."
      },
      {
        "id": "c14",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Paisa—"
      },
      {
        "id": "c15",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": "priya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Bakwaas mat kar."
      },
      {
        "id": "c16",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Udhaar hai. Lautana padega."
      },
      {
        "id": "c17",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": "priya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Toh lauta dena."
      },
      {
        "id": "c18",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Priya and Aarav came an hour later. They put seven thousand on the table in an envelope marked \"SCOOTY\" in Priya's handwriting, with the word crossed out."
      },
      {
        "id": "c19",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": "aarav",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Count kar lena. Main maths mein kamzor hoon."
      },
      {
        "id": "c20",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Yeh tumhari scooter—"
      },
      {
        "id": "c21",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": "priya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Scooter kal bhi milegi."
      },
      {
        "id": "c22",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Thank you."
      },
      {
        "id": "c23",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": "priya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Baad mein. Pehle chai."
      },
      {
        "id": "c24",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The billing counter was a window with a sliding glass panel and a queue of people holding plastic files."
      },
      {
        "id": "c25",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The clerk counted the notes twice, wet his thumb, and pushed the pile to one side."
      },
      {
        "id": "c26",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "CLERK: \"Twenty-five thousand two hundred.\""
      },
      {
        "id": "c27",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Thirty hai."
      },
      {
        "id": "c28",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "CLERK: \"Do hazaar aath sau kam hai.\""
      },
      {
        "id": "c29",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Main abhi—"
      },
      {
        "id": "c30",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "CLERK: \"Deposit pura nahi hua toh ICU charges alag lagenge.\""
      },
      {
        "id": "c31",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Behind her, someone cleared his throat. A man in a grey hoodie with a hospital lanyard hanging out and a paper cup in one hand. He looked like he had slept in the building."
      },
      {
        "id": "c32",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "kabir",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kabir",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Bed four?"
      },
      {
        "id": "c33",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Haan."
      },
      {
        "id": "c34",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "kabir",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kabir",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Sunita Verma. Kal raat admit hui."
      },
      {
        "id": "c35",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Aap kaun hain?"
      },
      {
        "id": "c36",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "kabir",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kabir",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Kabir. Resident, second floor.\" He lifted the lanyard, then put his hand back in his pocket. \"Deposit ki tension mein ho?"
      },
      {
        "id": "c37",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Paisa kal tak."
      },
      {
        "id": "c38",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "kabir",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kabir",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Deposit ek saath nahi dena padta. Billing mein form hai. Two installments."
      },
      {
        "id": "c39",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Ab tak kisi ne nahi bataya."
      },
      {
        "id": "c40",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "kabir",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kabir",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Counter pe likha hai. Chhote font mein."
      },
      {
        "id": "c41",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "He took a sip from the cup and made a face. The machine's tea."
      },
      {
        "id": "c42",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "kabir",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kabir",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Aur ek cheez. Doctor se baat karo. Ward ke bahar, gyarah baje. Consent form dega. Aapki mummy ke liye ek procedure hai."
      },
      {
        "id": "c43",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Kaunsa procedure?"
      },
      {
        "id": "c44",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "kabir",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kabir",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Woh doctor batayega. Main sirf file aage badha raha hoon."
      },
      {
        "id": "c45",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "He started to go, then turned back. \"Canteen mein do chai chalti hain. Staff rate.\" He said it without smiling, and left."
      },
      {
        "id": "c46",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The clerk slid a form under the glass. In the column marked \"relationship\", Sameeksha wrote \"Daughter\"."
      },
      {
        "id": "c47",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "They let her in for a short while, in a gown that smelled of detergent."
      },
      {
        "id": "c48",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Mom's eyes were open. They moved to the door when it clicked."
      },
      {
        "id": "c49",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": "mom",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "mom",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Sameeksha."
      },
      {
        "id": "c50",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Main hoon, Mummy."
      },
      {
        "id": "c51",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": "mom",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "mom",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Papa?"
      },
      {
        "id": "c52",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Sameeksha looked at the drip, at the monitor, at the bangle pushed up her mother's arm."
      },
      {
        "id": "c53",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Unka operation chal raha hai."
      },
      {
        "id": "c54",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Sunita watched her."
      },
      {
        "id": "c55",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": "mom",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "mom",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Tum jhooth bol rahi ho."
      },
      {
        "id": "c56",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Nahi."
      },
      {
        "id": "c57",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "SUNITA: \"Tum jab jhooth bolti ho, tumhara honth—\" She stopped. Her hand moved on the sheet, looking for something."
      },
      {
        "id": "c58",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Sameeksha put her hand under Mom's. The bangle was cold."
      },
      {
        "id": "c59",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": "mom",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "mom",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Woh nahi hain, na?"
      },
      {
        "id": "c60",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The monitor beeped. Outside, a trolley went past."
      },
      {
        "id": "c61",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Nahi."
      },
      {
        "id": "c62",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Mom closed her eyes and didn't open them."
      },
      {
        "id": "c63",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": "mom",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "mom",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Kitne mein?"
      },
      {
        "id": "c64",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Kya?"
      },
      {
        "id": "c65",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": "mom",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "mom",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "ICU."
      },
      {
        "id": "c66",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Tees hazaar."
      },
      {
        "id": "c67",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "SUNITA: \"Account mein—\" She stopped, because she remembered whose name was on the account, and that she couldn't sign."
      },
      {
        "id": "c68",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Sambhal liya."
      },
      {
        "id": "c69",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "In the corridor, the billing receipt was still in Sameeksha's bag. Paid: twenty-five thousand two hundred. Balance: four thousand eight hundred. Due Friday."
      },
      {
        "id": "c70",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Sid was asleep across three chairs, his head on his backpack. A paper cup sat on the floor beside him, empty."
      },
      {
        "id": "c71",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She opened the transport company's envelope. The form inside asked for the accident's FIR number. She didn't have the FIR. She didn't have the truck's number. She had a receipt with a balance due, and a phone at fourteen percent."
      }
    ]
  },
  {
    "id": "ch5",
    "number": "05",
    "title": "Chapter 5",
    "subtitle": "The List",
    "publishedAt": "14 Dec 2026",
    "lines": [
      {
        "id": "c1",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The medical assistance desk sat at the end of the corridor, past billing, behind a half-door."
      },
      {
        "id": "c2",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "A woman in a grey saree was typing with two fingers. Her nameplate said M. KULKARNI."
      },
      {
        "id": "c3",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Bed number?"
      },
      {
        "id": "c4",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Four. Sunita Verma."
      },
      {
        "id": "c5",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Kulkarni pulled a file and ran a finger down a list."
      },
      {
        "id": "c6",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Critical care. Aath din?"
      },
      {
        "id": "c7",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Aath."
      },
      {
        "id": "c8",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Insurance?"
      },
      {
        "id": "c9",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Nahi. Papa ki company se claim—"
      },
      {
        "id": "c10",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Claim aaya?"
      },
      {
        "id": "c11",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Form aayega."
      },
      {
        "id": "c12",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Kulkarni turned the file around. A list of six documents, typed and photocopied so many times the letters had grey edges."
      },
      {
        "id": "c13",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Hardship fund. Income certificate, death certificate, ration card, bank statement, case papers."
      },
      {
        "id": "c14",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "sad",
            "position": "left"
          }
        ],
        "text": "Death certificate abhi nahi hai. Cremation receipt hai."
      },
      {
        "id": "c15",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Municipal office. Do din. Teen agar Friday ho."
      },
      {
        "id": "c16",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Income certificate? Papa driver the. ITR nahi hai."
      },
      {
        "id": "c17",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Ration card pe category?"
      },
      {
        "id": "c18",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "BPL."
      },
      {
        "id": "c19",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Toh panchayat se ban jaayega. Do hafte."
      },
      {
        "id": "c20",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She circled the last line with a red pen: balance ₹4,800 by Friday."
      },
      {
        "id": "c21",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Fund kitna deta hai?"
      },
      {
        "id": "c22",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Case ke hisaab se. Pandrah se pachas hazaar."
      },
      {
        "id": "c23",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Kulkarni looked at her over the file."
      },
      {
        "id": "c24",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "College jaati ho?"
      },
      {
        "id": "c25",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Architecture. Final year."
      },
      {
        "id": "c26",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "KULKARNI: \"Attendance ka form alag hai. Condonation.\" She slid a second sheet across."
      },
      {
        "id": "c27",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Kis cheez ka?"
      },
      {
        "id": "c28",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Medical certificate. Family ke liye. Principal sign karega."
      },
      {
        "id": "c29",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Prof. Verma."
      },
      {
        "id": "c30",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Woh sign karte hain? Achha."
      },
      {
        "id": "c31",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She said it in a way that meant the opposite."
      },
      {
        "id": "c32",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Kulkarni stamped the list, then paused."
      },
      {
        "id": "c33",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Ek baat. Fund tardy hota hai. Deposit late hua toh ICU se step-down mein bhej denge."
      },
      {
        "id": "c34",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Step-down?"
      },
      {
        "id": "c35",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Ward. Sasta. Kam monitoring."
      },
      {
        "id": "c36",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Maya understood the sentence from the inside."
      },
      {
        "id": "c37",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Friday tak ho jaayega."
      },
      {
        "id": "c38",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Achha."
      },
      {
        "id": "c39",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She sat on the taped chair and read the list twice. Six documents. Two offices. One deadline."
      },
      {
        "id": "c40",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Sid had sent a photo: the fridge open, Mom's tiffin in his hand. \"Didi, kha liya.\""
      },
      {
        "id": "c41",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She typed \"Achha\", deleted it, and typed \"Ghar pahunch kar baat karti hoon.\""
      },
      {
        "id": "c42",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The shop had a rate card taped to the counter: A4 two rupees, A3 five, lamination twenty."
      },
      {
        "id": "c43",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She counted the pages. Ninety-six rupees."
      },
      {
        "id": "c44",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Her purse had a hundred and forty."
      },
      {
        "id": "c45",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The boy ran the copies. The machine gave off a hot, dry smell."
      },
      {
        "id": "c46",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "While she waited, she saw the notice on the glass: NIGHT STAFF NEEDED. 10 PM TO 6 AM. PLOTTING PRESS."
      },
      {
        "id": "c47",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Yeh job?"
      },
      {
        "id": "c48",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "BOY: \"Bhaiya se poochho. Andar.\""
      },
      {
        "id": "c49",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The press was one room and a loft. A plotter stood against the back wall like a cupboard."
      },
      {
        "id": "c50",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Batra, in a checked shirt, looked at her college ID, then at her."
      },
      {
        "id": "c51",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "batra",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Raat bhar jaag sakti ho?"
      },
      {
        "id": "c52",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Kar lungi."
      },
      {
        "id": "c53",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "batra",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Chaar sau pachaas. Roz. Chhutti nahi."
      },
      {
        "id": "c54",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Kal se?"
      },
      {
        "id": "c55",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "batra",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Aaj se. Register seekh lo. Plotter baad mein."
      },
      {
        "id": "c56",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "He opened a register with a ruled page and wrote her name at the top in blue ink."
      },
      {
        "id": "c57",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "batra",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Naam?"
      },
      {
        "id": "c58",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Sameeksha Verma."
      },
      {
        "id": "c59",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "batra",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Verma. Theek hai."
      },
      {
        "id": "c60",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The plotter was taller than her. It smelled of warm plastic and dust."
      }
    ]
  },
  {
    "id": "ch6",
    "number": "06",
    "title": "Chapter 6",
    "subtitle": "Seventy-Five Percent",
    "publishedAt": "14 Dec 2026",
    "lines": [
      {
        "id": "c1",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The studio smelled of turpentine and old tea. Her drafting table had been moved to the corner, under the dead tube light."
      },
      {
        "id": "c2",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Priya had kept her sheets flat under the board, a brick on each corner."
      },
      {
        "id": "c3",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "priya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Do din hain. Site analysis adhoora hai."
      },
      {
        "id": "c4",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Pata hai."
      },
      {
        "id": "c5",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Priya pushed a cutting chai across the table without asking."
      },
      {
        "id": "c6",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Prof. Verma's cabin had a glass wall. He waved her in without looking up."
      },
      {
        "id": "c7",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "verma",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Attendance."
      },
      {
        "id": "c8",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Sir—"
      },
      {
        "id": "c9",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "verma",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Chausath percent."
      },
      {
        "id": "c10",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Family emergency thi."
      },
      {
        "id": "c11",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "verma",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Har kisi ki hoti hai. Form laao. Medical certificate. Principal ka signature."
      },
      {
        "id": "c12",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Medical assistance office se list mili hai."
      },
      {
        "id": "c13",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "verma",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Toh list dikhao."
      },
      {
        "id": "c14",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "He read it, mouth moving over the words."
      },
      {
        "id": "c15",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "verma",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Condonation milega. Par attendance se stipend bandh hai."
      },
      {
        "id": "c16",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Stipend?"
      },
      {
        "id": "c17",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "verma",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Merit installment. Chaar hazaar. Last month se ruka hua hai."
      },
      {
        "id": "c18",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Kyun?"
      },
      {
        "id": "c19",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "verma",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Kyunki attendance sixty-five se neeche hai. Rule mera nahi hai."
      },
      {
        "id": "c20",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Condonation ke baad?"
      },
      {
        "id": "c21",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "verma",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Release ho jaayega. Ek hafte mein."
      },
      {
        "id": "c22",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Four thousand. Almost the balance."
      },
      {
        "id": "c23",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "verma",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Lekin condonation ke liye jury draft chahiye. Poora. Site analysis, sun path, section."
      },
      {
        "id": "c24",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Kab tak?"
      },
      {
        "id": "c25",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "verma",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Shukravaar. Uske baad main chhutti pe hoon."
      },
      {
        "id": "c26",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Sir, main night—"
      },
      {
        "id": "c27",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She stopped."
      },
      {
        "id": "c28",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "verma",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Night kya?"
      },
      {
        "id": "c29",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Kuch nahi."
      },
      {
        "id": "c30",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Verma looked at her for a moment. Then he pulled a leave form from his drawer and signed it."
      },
      {
        "id": "c31",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "verma",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Yeh hospital ke liye. Attendance ke liye nahi."
      },
      {
        "id": "c32",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Thank you, sir."
      },
      {
        "id": "c33",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "verma",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Draft kharab hua toh sign nahi karunga."
      },
      {
        "id": "c34",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She worked at the corner table. The studio emptied. The tube light above her buzzed."
      },
      {
        "id": "c35",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Priya stayed. Aarav came at seven with printouts and two vada pav."
      },
      {
        "id": "c36",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "aarav",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Site analysis ke liye survey number chahiye. Municipal site se mil jaayega."
      },
      {
        "id": "c37",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Kal subah."
      },
      {
        "id": "c38",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "aarav",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Main le aata hoon. Tu draft kar."
      },
      {
        "id": "c39",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "He had already written the survey number on a sticky note."
      },
      {
        "id": "c40",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "At 9:30 she packed her sheets and took the bus to the press."
      },
      {
        "id": "c41",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The watchman at the gate asked, \"Didi, itni raat?\""
      },
      {
        "id": "c42",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Kaam hai."
      },
      {
        "id": "c43",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Batra showed her the register: job number, client, paper size, rate."
      },
      {
        "id": "c44",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "batra",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Ek galti? Print dobara. Paisa tumhara."
      },
      {
        "id": "c45",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Her first plot ran at 11:40. The machine pulled the sheet slowly, like it had all the time in the world."
      },
      {
        "id": "c46",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "At two in the morning she opened her drafting sheet on the counter between jobs."
      },
      {
        "id": "c47",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The sun-path diagram came out wrong twice. The third time, the angle sat right."
      },
      {
        "id": "c48",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She fell asleep at five with her cheek on the tracing paper."
      },
      {
        "id": "c49",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Batra woke her with a cup of tea."
      },
      {
        "id": "c50",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "batra",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Aaj ki tankhwah. Kal se late mat aana."
      },
      {
        "id": "c51",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Four hundred fifty rupees, folded once."
      },
      {
        "id": "c52",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She put them in an envelope and wrote ICU on the flap."
      }
    ]
  },
  {
    "id": "ch7",
    "number": "07",
    "title": "Chapter 7",
    "subtitle": "Night Shift",
    "publishedAt": "14 Dec 2026",
    "lines": [
      {
        "id": "c1",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The press was one room and a loft. The plotter stood against the back wall like a cupboard."
      },
      {
        "id": "c2",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Rules taped above the counter: no sleeping, no phone on the counter, no friends."
      },
      {
        "id": "c3",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She wrote the first job in the register. A1 sheets, a firm in Andheri, six copies."
      },
      {
        "id": "c4",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The plotter's arm moved. She watched it the way you watch a ceiling fan."
      },
      {
        "id": "c5",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "At 12:20 a boy came with a thesis to bind. He had circles under his eyes."
      },
      {
        "id": "c6",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "BOY: \"Kal submission hai.\""
      },
      {
        "id": "c7",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She bound it, charged him a hundred eighty, wrote the entry."
      },
      {
        "id": "c8",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "He left. The shutter came halfway down. Batra slept in the loft."
      },
      {
        "id": "c9",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "At 1:10 her phone lit. Sid: \"Didi, aunty ne khana bheja. Main kha liya.\""
      },
      {
        "id": "c10",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She called. He picked up on the first ring."
      },
      {
        "id": "c11",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Tum kab aaogi?"
      },
      {
        "id": "c12",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Subah. Darwaza lock kar. Chain laga."
      },
      {
        "id": "c13",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Laga diya."
      },
      {
        "id": "c14",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Homework?"
      },
      {
        "id": "c15",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Ho gaya."
      },
      {
        "id": "c16",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "A pause. The plotter hummed."
      },
      {
        "id": "c17",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Didi, Papa ka charger mil gaya."
      },
      {
        "id": "c18",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Rakh le."
      },
      {
        "id": "c19",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Charge kar diya. Sau percent."
      },
      {
        "id": "c20",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She didn't know what to say to that, so she told him to sleep."
      },
      {
        "id": "c21",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She kept the phone face up on the stool. Hospital, then home, then college."
      },
      {
        "id": "c22",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "At three the power went. The plotter stopped mid-sheet."
      },
      {
        "id": "c23",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Batra came down with a torch. \"Inverter. Do minute.\""
      },
      {
        "id": "c24",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The emergency light came on. She finished the sheet by its white glow."
      },
      {
        "id": "c25",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "At 4:30 a man in a taxi uniform asked for two hundred visiting cards."
      },
      {
        "id": "c26",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "He read the proof aloud: \"Ramesh Yadav. Driver.\""
      },
      {
        "id": "c27",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She printed them. He counted the cards twice, like the attendant at the hospital."
      },
      {
        "id": "c28",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "At 5:40 she swept the floor. Batra counted ₹450 into her hand."
      },
      {
        "id": "c29",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "batra",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Kal aaogi?"
      },
      {
        "id": "c30",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Aaungi."
      },
      {
        "id": "c31",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The 6:10 bus was full of people asleep sitting up."
      },
      {
        "id": "c32",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She got a seat by the window and closed her eyes before the first stop."
      },
      {
        "id": "c33",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She woke at the depot, two stops past hers, and walked back."
      },
      {
        "id": "c34",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Sid had left for school. A plate covered with a bowl sat on the table: two parathas."
      },
      {
        "id": "c35",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The house was clean. He had washed the cups and put them upside down."
      },
      {
        "id": "c36",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She ate standing at the counter, then opened her drafting sheet on the table."
      },
      {
        "id": "c37",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Her eyes kept closing. She stood at the drafting table instead of sitting."
      },
      {
        "id": "c38",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Priya put a steel tumbler of coffee in front of her without a word."
      },
      {
        "id": "c39",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "priya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Raat mein kya karti hai?"
      },
      {
        "id": "c40",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Printing."
      },
      {
        "id": "c41",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "priya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Kahan?"
      },
      {
        "id": "c42",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Hospital ke paas."
      },
      {
        "id": "c43",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Priya looked at the circles under her eyes and didn't ask again."
      },
      {
        "id": "c44",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "At four, Prof. Verma walked past her table, stopped, and looked at the half-finished site plan."
      },
      {
        "id": "c45",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": "verma",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "verma",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Sun path galat hai. Uttar disha ulti hai."
      },
      {
        "id": "c46",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "He walked on."
      },
      {
        "id": "c47",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She turned the sheet around. He was right."
      },
      {
        "id": "c48",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She erased the whole arc and started again. The coffee went cold beside her."
      },
      {
        "id": "c49",
        "bg": "studio",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "At 8:45 she packed the sheet, caught the bus, and was behind the press counter by 10:05."
      },
      {
        "id": "c50",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Batra looked at the clock, then at her, and said nothing."
      },
      {
        "id": "c51",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She opened the register to a fresh page and wrote the date."
      }
    ]
  },
  {
    "id": "ch8",
    "number": "08",
    "title": "Chapter 8",
    "subtitle": "Half a Number",
    "publishedAt": "14 Dec 2026",
    "lines": [
      {
        "id": "c1",
        "bg": "police_station",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The traffic police station was one room with a ceiling fan and a board of faded notices."
      },
      {
        "id": "c2",
        "bg": "police_station",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The constable at the counter was eating from a steel tiffin."
      },
      {
        "id": "c3",
        "bg": "police_station",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Bypass accident. Pandrah tareekh. Deepak Verma."
      },
      {
        "id": "c4",
        "bg": "police_station",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "CONSTABLE: \"FIR number?\""
      },
      {
        "id": "c5",
        "bg": "police_station",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "FIR nahi hai. Complaint karni hai."
      },
      {
        "id": "c6",
        "bg": "police_station",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "He put down the tiffin and opened a register with a cloth cover."
      },
      {
        "id": "c7",
        "bg": "police_station",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "CONSTABLE: \"Truck ka number?\""
      },
      {
        "id": "c8",
        "bg": "police_station",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Aadha. MH 12 ke baad do ank."
      },
      {
        "id": "c9",
        "bg": "police_station",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She put the transport company's paper on the counter."
      },
      {
        "id": "c10",
        "bg": "police_station",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "CONSTABLE: \"Aadhe number se gaadi nahi milti.\""
      },
      {
        "id": "c11",
        "bg": "police_station",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Toll plaza hai do kilometre pehle. Camera—"
      },
      {
        "id": "c12",
        "bg": "police_station",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "CONSTABLE: \"Camera ke liye written request. Uske liye FIR.\""
      },
      {
        "id": "c13",
        "bg": "police_station",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Toh FIR likh dijiye."
      },
      {
        "id": "c14",
        "bg": "police_station",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "CONSTABLE: \"Bina number, bina gaadi? 'Unknown vehicle' likh sakta hoon.\""
      },
      {
        "id": "c15",
        "bg": "police_station",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Likh dijiye."
      },
      {
        "id": "c16",
        "bg": "police_station",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "He wrote slowly, asking for spellings. The fan clicked at every turn."
      },
      {
        "id": "c17",
        "bg": "police_station",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "CONSTABLE: \"Aapka number. Address. Papa ka Aadhaar.\""
      },
      {
        "id": "c18",
        "bg": "police_station",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She gave the details. Her voice caught on \"deceased\" and she said it again, flat."
      },
      {
        "id": "c19",
        "bg": "police_station",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "He stamped it. \"Investigation officer ko dikhana. Woh toll ka request bhejega.\""
      },
      {
        "id": "c20",
        "bg": "police_station",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Kitne din?"
      },
      {
        "id": "c21",
        "bg": "police_station",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "CONSTABLE: \"Do hafte. Agar file aage badhi toh.\""
      },
      {
        "id": "c22",
        "bg": "police_station",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The toll office was a glass box over the lanes. A supervisor in a navy sweater listened with his arms folded."
      },
      {
        "id": "c23",
        "bg": "police_station",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "SUPERVISOR: \"Footage thirty days rakhte hain. Pandrah tareekh ka?\""
      },
      {
        "id": "c24",
        "bg": "police_station",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Haan."
      },
      {
        "id": "c25",
        "bg": "police_station",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "SUPERVISOR: \"Mil jaana chahiye. Police letter laao.\""
      },
      {
        "id": "c26",
        "bg": "police_station",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Letter ka wait kar rahi hoon."
      },
      {
        "id": "c27",
        "bg": "police_station",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "SUPERVISOR: \"Toh wait karo. Main apni marzi se nahi de sakta.\""
      },
      {
        "id": "c28",
        "bg": "police_station",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She stood at the window and watched cars pay and pass. None of them stopped."
      },
      {
        "id": "c29",
        "bg": "municipal_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The municipal office queue started on the stairs and ended at a counter with a broken fan."
      },
      {
        "id": "c30",
        "bg": "municipal_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Form 14. Fee ten rupees. Death summary, cremation receipt, Aadhaar copies."
      },
      {
        "id": "c31",
        "bg": "municipal_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The clerk said the doctor's signature was missing."
      },
      {
        "id": "c32",
        "bg": "municipal_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Hospital ne diya hai."
      },
      {
        "id": "c33",
        "bg": "municipal_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "CLERK: \"Doctor ka stamp chahiye. Yeh summary hai.\""
      },
      {
        "id": "c34",
        "bg": "municipal_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Another counter, another queue. She got the stamp at 4:40, after the certificate counter had closed."
      },
      {
        "id": "c35",
        "bg": "municipal_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She sat on the steps and laughed once, without sound."
      },
      {
        "id": "c36",
        "bg": "municipal_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "An old man beside her was eating peanuts from a paper cone. He offered her some. She took two."
      },
      {
        "id": "c37",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The transport office was above a tyre shop. The man from the cremation ground recognized her at the stairs."
      },
      {
        "id": "c38",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "MAN: \"FIR?\""
      },
      {
        "id": "c39",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She put the complaint copy on the desk."
      },
      {
        "id": "c40",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "MAN: \"Unknown vehicle. Claim chalega, par delay hoga.\""
      },
      {
        "id": "c41",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Kitna delay?"
      },
      {
        "id": "c42",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "MAN: \"Do mahine. Ya chhah.\""
      },
      {
        "id": "c43",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Aur kuch?"
      },
      {
        "id": "c44",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "MAN: \"Death certificate. Original.\""
      },
      {
        "id": "c45",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Kal aa jaayega."
      },
      {
        "id": "c46",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "MAN: \"Aur ek baat. Company ki taraf se koi galti nahi thi—yeh likhwa lena.\""
      },
      {
        "id": "c47",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Kyun?"
      },
      {
        "id": "c48",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "MAN: \"Toh claim reject na ho.\""
      },
      {
        "id": "c49",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "He wrote a phone number on the back of a visiting card and slid it across."
      },
      {
        "id": "c50",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "MAN: \"Yeh surveyor ka hai. Usse pehle baat kar lena. Woh file jaldi aage badhata hai.\""
      },
      {
        "id": "c51",
        "bg": "bank_office",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She walked down the tyre-smelling stairs with three copies of a complaint that named no one."
      }
    ]
  },
  {
    "id": "ch9",
    "number": "09",
    "title": "Chapter 9",
    "subtitle": "Dinner at Two",
    "publishedAt": "14 Dec 2026",
    "lines": [
      {
        "id": "c1",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Priya and Aarav came at 10:45 with a tiffin wrapped in newspaper and a bottle of water."
      },
      {
        "id": "c2",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Batra looked at them over his register. \"Customers?\""
      },
      {
        "id": "c3",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Mere dost."
      },
      {
        "id": "c4",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "batra",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Dost kaam ke baad."
      },
      {
        "id": "c5",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "They sat on the kerb outside. The shutter was half down. The plotter hummed behind them."
      },
      {
        "id": "c6",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Priya opened the tiffin: parathas, aloo, a small box of pickle."
      },
      {
        "id": "c7",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "priya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Kha. Warna main yahin baith jaungi."
      },
      {
        "id": "c8",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Ek minute. Sheet nikal rahi hai."
      },
      {
        "id": "c9",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Aarav looked at the press, the register, the rate list on the wall."
      },
      {
        "id": "c10",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "aarav",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Tum yahan raat bhar akeli ho?"
      },
      {
        "id": "c11",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Batra sir upar hain."
      },
      {
        "id": "c12",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "aarav",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Woh so rahe hain."
      },
      {
        "id": "c13",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Toh main jaag rahi hoon."
      },
      {
        "id": "c14",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Priya's jaw did the thing it did before she cried. She got up and walked to the end of the lane."
      },
      {
        "id": "c15",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Aarav pretended not to see."
      },
      {
        "id": "c16",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "aarav",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Complaint copy dekhni hai?"
      },
      {
        "id": "c17",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She gave him the police complaint. He read it under the streetlight."
      },
      {
        "id": "c18",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "aarav",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Yahan 'unknown vehicle' likha hai. Toll ka letter aaya?"
      },
      {
        "id": "c19",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Nahi."
      },
      {
        "id": "c20",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "aarav",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Main follow-up karunga. Mere mama lawyer hain. Unko pata hai kaise likhna hai."
      },
      {
        "id": "c21",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Tumhe time—"
      },
      {
        "id": "c22",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "aarav",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Mere paas time hai. Tumhare paas nahi."
      },
      {
        "id": "c23",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She didn't have an answer for that."
      },
      {
        "id": "c24",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Priya came back with her eyes dry and a plan."
      },
      {
        "id": "c25",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "priya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Hospital ke din. Main Monday se Thursday lungi. Aarav weekend."
      },
      {
        "id": "c26",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Zaroorat nahi—"
      },
      {
        "id": "c27",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "priya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Maya. Tu bas aayegi. Baaki hum dekhenge."
      },
      {
        "id": "c28",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Main sab sambhal sakti hoon."
      },
      {
        "id": "c29",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "priya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "priya",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Pata hai. Hum sirf saath baithne aaye hain."
      },
      {
        "id": "c30",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The plotter stopped. The press went quiet. Sameeksha ate the first paratha without tasting it."
      },
      {
        "id": "c31",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "aarav",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Stipend ka kya hua?"
      },
      {
        "id": "c32",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Verma ke paas file hai. Attendance ka issue."
      },
      {
        "id": "c33",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "aarav",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Attendance ki copy nikaal. Main dekhta hoon."
      },
      {
        "id": "c34",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Tu architecture padhta hai?"
      },
      {
        "id": "c35",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "aarav",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "aarav",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Nahi. Par rules padhna aata hai."
      },
      {
        "id": "c36",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "They left at 1:30. Priya hugged her and held on a second too long."
      },
      {
        "id": "c37",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "On the kerb, a steel tiffin and a sticky note: \"Subah seedha ghar ja. College mat ja.\""
      },
      {
        "id": "c38",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She read it twice, then put it in her bag with the receipt."
      },
      {
        "id": "c39",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Inside, Batra was awake, making tea on a small stove."
      },
      {
        "id": "c40",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "batra",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Tumhare dost achhe hain."
      },
      {
        "id": "c41",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Hain."
      },
      {
        "id": "c42",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "batra",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Raat mein aate rahenge?"
      },
      {
        "id": "c43",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Nahi."
      },
      {
        "id": "c44",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": "batra",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "batra",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Achha. Paper khatam ho raha hai. Subah naya roll kholna."
      },
      {
        "id": "c45",
        "bg": "print_shop",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "He gave her a cup of tea. It was too sweet."
      },
      {
        "id": "c46",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She got home at 6:50. Sid was knotting his tie in the mirror."
      },
      {
        "id": "c47",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Aaj school mein annual day hai. Tum aaogi?"
      },
      {
        "id": "c48",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Kis time?"
      },
      {
        "id": "c49",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Chaar baje."
      },
      {
        "id": "c50",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She had a jury draft due at four and a shift at ten."
      },
      {
        "id": "c51",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Aaungi."
      },
      {
        "id": "c52",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Sid grinned and ran out with his tie crooked."
      },
      {
        "id": "c53",
        "bg": "kitchen",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She sat on the floor and opened the drafting sheet. The sun path was still wrong."
      }
    ]
  },
  {
    "id": "ch10",
    "number": "10",
    "title": "Chapter 10",
    "subtitle": "Four Thousand Eight Hundred",
    "publishedAt": "14 Dec 2026",
    "lines": [
      {
        "id": "c1",
        "bg": "bedroom",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She counted on the bed: six nights at four hundred fifty, and fifteen hundred from her drawing board."
      },
      {
        "id": "c2",
        "bg": "bedroom",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The board had gone to a first-year. He had asked why she was selling it."
      },
      {
        "id": "c3",
        "bg": "bedroom",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Upgrade kar rahi hoon."
      },
      {
        "id": "c4",
        "bg": "bedroom",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The lie sat in her mouth like a coin."
      },
      {
        "id": "c5",
        "bg": "bedroom",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She counted again. Four thousand eight hundred. Exactly."
      },
      {
        "id": "c6",
        "bg": "bedroom",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Sid watched from the door."
      },
      {
        "id": "c7",
        "bg": "bedroom",
        "weather": "none",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Stipend aaya?"
      },
      {
        "id": "c8",
        "bg": "bedroom",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Nahi. Abhi nahi."
      },
      {
        "id": "c9",
        "bg": "bedroom",
        "weather": "none",
        "bgm": "auto",
        "speaker": "leo",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "leo",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Toh?"
      },
      {
        "id": "c10",
        "bg": "bedroom",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Kamaya."
      },
      {
        "id": "c11",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "At 9:10 there was no queue at billing. The same clerk, the same glass panel."
      },
      {
        "id": "c12",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She put the notes on the counter. He counted them twice."
      },
      {
        "id": "c13",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "CLERK: \"Four thousand eight hundred.\""
      },
      {
        "id": "c14",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Poora hai?"
      },
      {
        "id": "c15",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "CLERK: \"Poora hai.\""
      },
      {
        "id": "c16",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "He stamped the receipt and pushed it under the glass. PAID."
      },
      {
        "id": "c17",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Copy?"
      },
      {
        "id": "c18",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "CLERK: \"Ek copy. Doosri hospital ke file mein.\""
      },
      {
        "id": "c19",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She folded her copy along the crease and put it in the envelope marked ICU."
      },
      {
        "id": "c20",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Mrs. Kulkarni's half-door was open. Sameeksha put the receipt on her desk."
      },
      {
        "id": "c21",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Deposit clear?"
      },
      {
        "id": "c22",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Haan."
      },
      {
        "id": "c23",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Documents?"
      },
      {
        "id": "c24",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Death certificate kal. Income certificate parso. Bank statement mangwa rahi hoon."
      },
      {
        "id": "c25",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Kulkarni wrote the dates in the file."
      },
      {
        "id": "c26",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Fund form Friday tak. Late hua toh agle mahine."
      },
      {
        "id": "c27",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Aa jaayega."
      },
      {
        "id": "c28",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Aur beta—\" she looked up. \"Night job chhodne ka soch rahi ho?"
      },
      {
        "id": "c29",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Nahi."
      },
      {
        "id": "c30",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "kulkarni",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kulkarni",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Achha."
      },
      {
        "id": "c31",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Her face didn't change, but she wrote something in the margin and underlined it."
      },
      {
        "id": "c32",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "The ICU window was open for the evening round. Sameeksha stood at the glass with the receipt."
      },
      {
        "id": "c33",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Bed 4. Mom's hair had been braided by a nurse, neatly, against the pillow."
      },
      {
        "id": "c34",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Mummy. Aaj maine payment kiya. Apne paise se."
      },
      {
        "id": "c35",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She held the receipt flat against the glass."
      },
      {
        "id": "c36",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Chaar hazaar aath sau. Poora tees hazaar ho gaya."
      },
      {
        "id": "c37",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Mom didn't move. The monitor drew its line."
      },
      {
        "id": "c38",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Sid school mein first aaya. Annual day tha. Main nahi gayi. Usko pata hai kyun."
      },
      {
        "id": "c39",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Priya roz aa rahi hai. Aarav police station ja raha hai."
      },
      {
        "id": "c40",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Kabir—"
      },
      {
        "id": "c41",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "She stopped. She didn't know why she had said his name."
      },
      {
        "id": "c42",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The nurse at the desk looked up."
      },
      {
        "id": "c43",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Doctor Kabir. Woh resident hai. Billing ka form usne bataya."
      },
      {
        "id": "c44",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Mom's hand lay on the sheet, the bangle pushed up her arm."
      },
      {
        "id": "c45",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Sameeksha put two fingers against the glass, where Mom's hand would be."
      },
      {
        "id": "c46",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Tum bas aankh kholo. Baaki main dekh lungi."
      },
      {
        "id": "c47",
        "bg": "icu",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The monitor beeped. Then, under the sheet, Mom's fingers moved."
      },
      {
        "id": "c48",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Nurse—"
      },
      {
        "id": "c49",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "The nurse came. She looked at the hand, then at the monitor, then called for the resident."
      },
      {
        "id": "c50",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "NURSE: \"Dr. Sen, bed four.\""
      },
      {
        "id": "c51",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "Kabir came down the corridor at a run, lanyard flying."
      },
      {
        "id": "c52",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "kabir",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          },
          {
            "charId": "kabir",
            "expression": "calm",
            "position": "right"
          }
        ],
        "text": "Bed four?"
      },
      {
        "id": "c53",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": "maya",
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Haan."
      },
      {
        "id": "c54",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [],
        "text": "He was through the door before she finished the word."
      },
      {
        "id": "c55",
        "bg": "hospital_corridor",
        "weather": "none",
        "bgm": "auto",
        "speaker": null,
        "stageChars": [
          {
            "charId": "maya",
            "expression": "calm",
            "position": "left"
          }
        ],
        "text": "Through the glass, his hand was on Mom's wrist, counting. Sameeksha stood with the receipt pressed to her chest and waited."
      }
    ]
  }
];
