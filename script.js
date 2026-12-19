/* ==========================================================
   THE COLLECTOR BOX · Yovel Dahan · Series 01
   Vanilla JS + Three.js (hero) + GSAP/ScrollTrigger + Lenis
   ========================================================== */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/* ---------------- CONFIG (edit me) ---------------- */
const CONFIG = {
  HEADLINE: 'I design interfaces people <em>enjoy</em> using.', // change your headline here
  LINKEDIN_URL: '',                                  // e.g. 'https://www.linkedin.com/in/yovel-dahan'
  BEHANCE_URL: 'https://www.behance.net/yoveldahan',
  CV_URL: '',                                        // e.g. 'assets/Yovel-Dahan-CV.pdf'
  EMAIL: 'Yovel252@gmail.com',
  MODEL_URL: 'assets/models/yovel-web.glb',
  // One model per edition. Leave '' to use MODEL_URL. The secret edition reuses its own or MODEL_URL with a gold finish.
  MODELS: {
    ui: 'assets/models/yovel-uiux.glb',
    web: 'assets/models/yovel-web.glb',
    game: 'assets/models/yovel-game.glb',
    secret: 'assets/models/yovel-web.glb',   // Golden Edition: the web figurine in solid gold
  },
  OPEN_THRESHOLD: 0.6,
};

// Front portraits of each edition, used in the collection slots and the pull card.
const FIG_FRONT = { ui: 'figurine-ui-face', web: 'figurine-web-face', game: 'figurine-game-face', secret: 'figurine-gold-face' };

const VARIANTS = [
  { id: 'ui',     name: 'UI/UX Designer',   edition: 'Edition 01', rarity: 'Common', weight: 35, ability: 'research, user flows and prototypes', tint: '#FFB4A2' },
  { id: 'web',    name: 'Web Designer',     edition: 'Edition 02', rarity: 'Common', weight: 35, ability: 'responsive sites and design systems', tint: '#B8C7FF' },
  { id: 'game',   name: 'Game UI Designer', edition: 'Edition 03', rarity: 'Rare',   weight: 24, ability: 'HUDs, menus and game feel',           tint: '#C8E6B0' },
  { id: 'secret', name: 'Golden Edition',   edition: 'Edition 04', rarity: 'Secret', weight: 6,  ability: 'all three, in gold',                  tint: '#F5D27A' },
];

// "At a glance" strip. Add real numbers (years, projects) here when you have them.
const SPECS = [
  { label: 'Focus', value: 'UI/UX & Web', note: 'apps and websites' },
  { label: 'Also', value: 'Game UI', note: 'HUDs and menus' },
  { label: 'Studied', value: 'UI/UX', note: 'Sapir College, 2 years' },
  { label: 'Workflow', value: 'AI-assisted', note: 'Figma + Claude' },
  { label: 'Languages', value: 'HE · EN', note: 'RTL and LTR layouts' },
  { label: 'Based in', value: 'Haifa', note: 'open to relocation' },
];

// Projects. Cards with a `case` open the case-study viewer (CASES below). `link` jumps somewhere on the page instead.
const IMG = n => `assets/img/work/${n}.webp`;
const WORKS = [
  { id: 'nba', title: 'Fantasy NBA app', type: 'Mobile app', role: 'UX/UI design', status: '2026 redesign · try it live', color: '#DCE3FF',
    desc: 'A Hebrew-first fantasy basketball app, redesigned for the 2025–26 season: a free-agent market, a quick add-player sheet, player pages and a lineup court. Fully right-to-left.',
    tags: ['Mobile', 'RTL / Hebrew', 'Redesign 2026', 'UI design'], case: 'nba', link: '#try', cta: 'Or try it on the phone' },
  { id: 'wizwarz', title: 'WizWarz', type: 'Game UI · TV + mobile', role: 'Game & UI design', status: 'Case study · redesigned 2026', color: '#CFC8F2',
    desc: 'A party card game for 4 wizards: the TV is the arena and every phone is a secret hand of cards. Redesigned in 2026 with a new card system, landing page and full match on both screens.',
    tags: ['Game UI', 'Second screen', 'Card design', 'Design system'], case: 'wizwarz',
    shots: ['ww-r-cover', 'cut/ww-r-tv-turn', 'cut/ww-r-tv-lobby'] },
  { id: 'esports', title: 'UniPlay', type: 'Esports web app', role: 'UX/UI design', status: 'Case study · redesigned 2026', color: '#F2C9D6',
    desc: 'A Hebrew web platform that gives Israeli college students one place to find tournaments, build teams and play for their school. Research and user flows from 2024, redesigned in 2026 into a full live-esports product.',
    tags: ['Web app', 'Research', 'Personas', 'Wireframes'], case: 'esports',
    shots: ['up-cover', 'cut/up-tours', 'cut/up-live'] },
  { id: 'istudent', title: 'iStudent', type: 'App redesign', role: 'UX/UI design', status: 'Case study · 2025', color: '#FFE3A1',
    desc: 'A redesign of a student shopping and delivery app: faster ordering, a live delivery map and a friendlier brand with its own owl mascot.',
    tags: ['Redesign', 'Mobile', 'Branding', 'Wireframes'], case: 'istudent',
    shots: ['is-cover', 'cut/is-s-map', 'cut/is-s-home'] },
];
// Smaller projects, shown as a strip under the main cards.
const MORE_WORK = [
  { id: 'catrip', title: 'CaTrip', note: 'Cat adventure tracker · 2025', case: 'catrip', img: 'ct-cover', c: '#DCD6FF' },
  { id: 'gameheaven', title: 'GameHeaven', note: 'Smart home app for gamers · 2025', case: 'gameheaven', img: 'gh-cover', c: '#D9CCF0' },
  { id: 'escape', title: 'Escape My Mind', note: 'My 2D game, made in Godot · playable', launch: 'game', img: '', c: '#1C1B19' },
];
// Case studies. Each one is a list of blocks (see CaseView.block for every type).
// Images live in assets/img/work (covers and overview art) and assets/img/work/cut (single screens).
const C = n => `cut/${n}`;
const CASES = {
  nba: {
    title: 'Fantasy NBA', kicker: 'Hebrew fantasy basketball app', color: '#DCE3FF', accent: '#0635EF', cover: 'nba-hero',
    summary: 'A fantasy basketball app for Hebrew speakers: a lot of stats, a small screen, and a right-to-left interface that feels native instead of translated.',
    facts: [['Platform', 'iOS · Hebrew (RTL)'], ['Role', 'UX/UI design'], ['Tools', 'Figma'], ['Deliverables', 'Research, wireframes, 3 directions, a live redesign']],
    blocks: [
      { t: 'duo', label: 'The challenge', items: [
        { h: 'Dense data, small screen', p: 'Fantasy managers make fast decisions from points, rebounds, assists, trends and form. Most apps cram all of it in, and in Hebrew the whole layout has to flip, not just the text.' },
        { h: 'The question', p: 'How do you show dense stats clearly, quickly and comfortably, in full Hebrew, while still feeling like sport?' },
      ] },
      { t: 'personas', label: 'Users', h: 'Two kinds of fantasy manager', items: [
        { name: 'The Analyst', role: 'User 01', meta: 'Plays to win the league', about: 'Wants complete, accurate data: tables, comparisons and trends, to pick the right lineup before every round.' },
        { name: 'The Fan', role: 'User 02', meta: 'Plays for the fun of it', about: 'Wants a lively experience: follow his favourite stars, add a player in a few taps and catch up quickly.' },
      ] },
      { t: 'features', label: 'Principles', h: 'Four rules every screen was checked against', items: [
        ['Light and legible', 'A light background and strong contrast, so small numbers stay readable through long sessions.'],
        ['No visual noise', 'A clear hierarchy: the number that matters stands out and the rest steps back.'],
        ['Hebrew first (RTL)', 'Titles, navigation, tables and icons all start from the right, so nothing feels translated.'],
        ['Sporty character', 'Deep blue, bold type and court-inspired graphics bring movement and energy.'],
      ] },
      { t: 'process', label: 'Process', steps: [['Research', 'Reviewed existing fantasy apps and where Hebrew speakers struggle with them.'], ['Moodboard', 'Visual inspiration from sport broadcasts and data products.'], ['Spec', 'Goals, audience, key screens and flows.'], ['Wireframes', 'Hierarchy, layout and the order of information before any colour.'], ['Design system', 'Colours, type and icons shared by every screen.'], ['Three directions', 'Three takes on the same screens, each for a different user.'], ['Refine', 'Contrast, spacing and RTL details.'], ['Redesign', 'One direction, rebuilt in 2026 as a working prototype.']] },
      { t: 'figure', label: 'Wireframes', h: 'Structure first, colour later', p: 'The order of information, the main actions and the bottom navigation were set here, so all three directions could share the same skeleton.', img: 'nba-wireframes', tone: '#ECEDF5' },
      { t: 'system', label: 'Design system', h: 'Court blue, a violet accent and Heebo', p: 'A strong blue for the brand, violet for states and cool greys for text and surfaces. One custom icon set in four sizes, including fantasy-specific icons like lineup and add player.',
        colors: [['#002D8F', 'Primary blue', '#002D8F'], ['#0635EF', 'Bright blue', '#0635EF'], ['#2B8EF0', 'Sky', '#2B8EF0'], ['#6470F7', 'Violet', '#6470F7'], ['#C8C6FA', 'Soft violet', '#C8C6FA'], ['#00143F', 'Night', '#00143F'], ['#5A636A', 'Muted text', '#5A636A'], ['#F3F4F6', 'Background', '#F3F4F6']],
        font: { name: 'Heebo', css: '"Heebo", sans-serif', note: 'Full Hebrew and numeral support, Light to Bold', google: 'Heebo:wght@300;400;500;700', weights: [300, 400, 500, 700] },
        img: 'nba-icons', imgCap: 'The icon set: filled, outline, small and smaller' },
      { t: 'figure', label: 'Direction 01 · Minimal', h: 'Data first, nothing else', p: 'A full stats table with trend arrows, position filters and an add button always in reach. Nothing on screen competes with the numbers. Built for the analyst.', img: 'nba-minimal', dark: true },
      { t: 'figure', label: 'Direction 01 · Player card', h: 'Every player on one card', p: 'Team identity up top, upcoming games and a game-by-game stats table underneath.', img: 'nba-card', dark: true },
      { t: 'figure', label: 'Direction 02 · Clean RTL', h: 'Built right-to-left from the ground up', p: 'Player names, stats and buttons all aligned for reading Hebrew, with tab navigation on top and roomier rows. Each player shows position, team and the next game.', img: 'nba-hebrew', tone: '#F1F0FF' },
      { t: 'figure', label: 'Direction 02 · My team', h: 'Managing your team', p: 'Your roster with injury status, the next game and the key stats for each player.', img: 'nba-team', dark: true },
      { t: 'figure', label: 'Direction 03 · Modern', h: 'Bold and broadcast-like', p: 'Big "Top Pick" cards, the player photo at the centre, weekly value trends and a switch between list and card views. Built for the fan.', img: 'nba-dynlist', tone: '#E3E7FF' },
      { t: 'features', label: 'Comparing directions', h: 'Each direction wins somewhere', items: [
        ['Minimal', 'The most data at a glance. Best for the analyst, but with the least personality.'],
        ['Clean RTL', 'Reads most naturally in Hebrew. Right for most users, but less striking.'],
        ['Modern', 'Exciting, with a strong identity. Best for the fan, but fewer stats per screen.'],
      ] },
      { t: 'lead', label: '2026 redesign', h: 'One app, the best of all three', p: 'For the 2025–26 season I merged the three directions into one product: the clean right-to-left structure, the Modern direction\'s player cards and the Minimal direction\'s stats. It adds a home screen with live games, a free-agent market with filters, a three-step add-player flow, player pages and a lineup on a basketball court.' },
      { t: 'try', label: 'Prototype', h: 'Try the redesign on the phone', p: 'The 2026 version runs on the phone on this page. Browse the market, add a player and set your lineup, all in Hebrew.', app: 'nba' },
      { t: 'takeaways', label: 'What I learned', items: [
        ['Hebrew is a layout decision', 'Designing right-to-left from the start makes tables and icons fall into place. Translating at the end never does.'],
        ['Hierarchy beats minimalism', 'You can show a lot of data as long as each screen makes clear what matters most.'],
        ['Directions are research', 'Three directions showed what each user values, and the redesign keeps the best of each.'],
      ] },
    ] },

  wizwarz: {
    title: 'WizWarz', kicker: 'Phone-to-TV party card game', color: '#CFC8F2', accent: '#7C4DFF', dark: true, cover: 'ww-r-cover',
    summary: 'A card game for 4 wizards where the TV is the shared arena and every phone is a secret hand of cards. Designed as a group project in 2024, fully redesigned in 2026.',
    facts: [['Year', '2024 · redesigned 2026'], ['Platform', 'TV + mobile'], ['Role', 'Game & UI design'], ['Tools', 'Figma, Photoshop, Illustrator, AI art']],
    blocks: [
      { t: 'duo', label: 'The brief', items: [
        { h: 'The challenge', p: 'A card game played on a TV, controlled from each player\'s phone. Our job was the game\'s visual assets and its rules.' },
        { h: 'The real design problem', p: 'One game, two very different screens. The TV is shared and seen from the couch. The phone is private, held in one hand, and has to hide your cards from everyone else.' },
      ] },
      { t: 'lead', label: 'The game', h: 'Hidden roles, shifting alliances', p: 'Every player is secretly the Wizard King, a Dark Wizard or the Crazy Wizard, each with their own way to win. Cast spells from your phone, block what\'s thrown at you, and be the last wizard standing.' },
      { t: 'ps', label: '2026 redesign', h: 'Why I redesigned it', rows: [
        ['The first version looked like a fantasy board game, not a party game', 'Bright, chunky, playful: big type, glowing cards and a cast of chibi wizards'],
        ['Cards used detailed paintings that were hard to read on a phone', 'One bold icon per card, readable from the couch and in a thumbnail'],
        ['The match itself was never designed past the lobby', 'A full match: joining, secret roles, a turn on both screens and the ending'],
      ] },
      { t: 'live', label: 'Landing page', h: 'A game you want to play from the first scroll', p: 'The landing page from my Figma redesign, rebuilt so you can use it right here: scroll it, hover the cards and icons, filter by card type and watch a round play out.' },
      { t: 'figure', label: 'Card system', h: 'One frame, four colours', p: 'Weapon, Spell, Action and Role cards share one component. The type sets the colour, so you can tell a card apart before you read it. Each spell has an animated icon that wiggles on hover.', img: C('ww-r-fan'), dark: true, tone: '#120A2A' },
      { t: 'system', label: 'Design system', h: 'Arcane night, fire and ice',
        colors: [['#120A2A', 'Night', '#120A2A'], ['#1A1140', 'Panel', '#1A1140'], ['#7C4DFF', 'Arcane', '#7C4DFF'], ['#FF9A1F', 'Fire', '#FF9A1F'], ['#3FD9F0', 'Ice', '#3FD9F0'], ['#FFC83D', 'Gold', '#FFC83D'], ['#FF4D6D', 'Life', '#FF4D6D']],
        font: { name: 'Lilita One', css: '"Lilita One", sans-serif', note: 'Titles and buttons in Lilita One, text in Baloo 2', google: 'Lilita+One' } },
      { t: 'screens', label: 'TV', h: 'The shared arena', p: 'Big, simple and readable from the couch. The TV shows the join code, whose turn it is, the card that was just cast and what it did, but never anyone\'s role until the game ends.', device: 'tv',
        items: [[C('ww-r-tv-lobby'), 'Lobby: join with a 4-digit code'], [C('ww-r-tv-turn'), 'A turn: the card cast and its damage'], [C('ww-r-tv-win'), 'Last wizard standing, every role revealed']] },
      { t: 'screens', label: 'Where it started · 2024', h: 'The first version', p: 'Our group project: a painted fantasy look, stone buttons and detailed card art. It proved the two-screen idea, and it\'s what the redesign grew from.', device: 'land',
        items: [[C('ww-tv1'), 'TV title screen'], [C('ww-tv4'), 'The game board'], [C('ww-m-char'), 'Choose your character'], [C('ww-f3'), 'Your hand on the phone']] },
      { t: 'takeaways', label: 'Key decisions', items: [
        ['Two distances, one system', 'The same cards, colours and buttons run across both screens, sized for the couch on the TV and for the thumb on the phone.'],
        ['Hide what\'s secret', 'Roles and cards only ever appear on your own phone. The TV shows what everyone is allowed to know.'],
        ['Readable at a glance', 'Card types are told apart by colour and icon first, text second.'],
      ] },
    ] },

  esports: {
    title: 'UniPlay', kicker: 'Collegiate esports platform · web app', color: '#F2C9D6', accent: '#FF2E6E', dark: true, cover: 'up-cover',
    summary: 'A Hebrew web platform that gives Israeli college students one place to find tournaments, build teams and play for their school. First designed in 2024 as CampusPlay, rebuilt in 2026 as UniPlay.',
    facts: [['Year', '2024 · redesigned 2026'], ['Platform', 'Web, desktop and mobile · Hebrew (RTL)'], ['Role', 'UX research and UI design'], ['Tools', 'Figma, Claude']],
    blocks: [
      { t: 'lead', label: 'The problem', h: 'No home for college esports', p: 'Israel lacks a cohesive esports community, and esports barely exist in its colleges and universities. Players who want to compete have nowhere to find teams or events, and colleges have nowhere to organise them.' },
      { t: 'list', label: 'Research', h: 'Five problems kept coming up', kind: 'bad', items: ['Lack of communication', 'No central hub', 'Limited exposure and engagement', 'No esports teams in colleges', 'Little information about events'] },
      { t: 'list', label: 'The solution', h: 'One hub for players and organisers', p: 'A central place for communication, coordination and organisation that connects players with their institutions.', kind: 'good', cols: 2,
        items: ['Streamlined tournament management', 'A central hub', 'Representing your institution', 'Engagement with the esports scene', 'Talent development', 'Healthy competition', 'Networking', 'Public recognition'] },
      { t: 'personas', label: 'Personas', h: 'Who I designed for', items: [
        { name: 'Alexander Sharf', role: 'The player', meta: '21 · Student at Sapir College', about: 'A competitive player who wants to go pro.', problems: ['No competitive scene', 'Not enough players', 'No communication', 'Hard to reach teams'], goals: ['Compete at a higher level', 'Represent his college', 'Improve his own skill', 'Meet new people'] },
        { name: 'Shalom Yosef', role: 'The organiser', meta: 'Sports representative of his college', about: 'Wants to build a competitive environment for his students.' },
      ] },
      { t: 'flowmap', label: 'User flows', h: 'From sign-up to a tournament team', flows: [
        { name: 'Sign up / log in', steps: ['Home', 'Choose user type', 'Sign up or log in', 'Enter the platform'] },
        { name: 'Join a tournament', steps: ['Home', 'Leagues & tournaments', 'Find a tournament', 'Tournament page', 'Register'],
          branches: [['As a captain', ['Team details', 'Invite teammates', 'Team approved for the tournament']], ['As a player', ['Find a team', 'Wait for the team to approve', 'Not approved? Back to search']]] },
      ] },
      { t: 'screens', label: 'Wireframes', h: 'Structure first', p: 'Low-fidelity layouts for the key pages, to test hierarchy and the sign-up flow before any visual design.', device: 'browser', soft: true,
        items: [[C('es-w4'), 'Home'], [C('es-w2'), 'Player or team?'], [C('es-w3'), 'Sign-up form'], [C('es-w1'), 'Log-in modal']] },
      { t: 'screens', label: 'Version 1 · 2024', h: 'Where it started', p: 'The first CampusPlay design proved the flows, but it was very dark, hard on the eyes and felt more like a form than an esports scene.', device: 'browser',
        items: [[C('es-d2'), 'Home'], [C('es-d5'), 'League page'], [C('es-d6'), 'Join a team']] },
      { t: 'ps', label: 'Redesign brief', h: 'What the 2026 redesign had to fix', rows: [
        ['Near-black backgrounds were tiring to read', 'A lighter navy palette with real contrast, tested in Figma variables'],
        ['It didn\'t feel like a live scene', 'Team crests, a live score card, a results ticker and arena photography'],
        ['The name and logo were placeholders', 'Rebranded as UniPlay with the stacked double-arrow logo'],
        ['No way back once you were deep in a flow', 'Every page links back up, with breadcrumbs, tabs and a logged-in nav'],
      ] },
      { t: 'figure', label: 'Final design', h: 'UniPlay, the finished home page', p: 'A live match up top, upcoming tournaments, a three-step "how it works" and the college league table. Every card is a component with hover states.', img: C('up-home-top'), dark: true, tone: '#171C36' },
      { t: 'system', label: 'Design system', h: 'Night navy, a hot pink pulse',
        colors: [['#171C36', 'Base', '#171C36'], ['#21284D', 'Surface', '#21284D'], ['#2C3463', 'Raised', '#2C3463'], ['#FF2E6E', 'Pulse pink', '#FF2E6E'], ['#7C5CFF', 'Violet', '#7C5CFF'], ['#2EE6A6', 'Success', '#2EE6A6'], ['#FFB547', 'Warning', '#FFB547'], ['#F4F4FA', 'Text', '#F4F4FA']],
        font: { name: 'Rubik', css: '"Rubik", sans-serif', note: 'Headlines in Rubik, body in Assistant, scores in Saira Condensed', google: 'Rubik:wght@400;700;900', weights: [400, 700, 900] } },
      { t: 'screens', label: 'Find and join', h: 'From browsing to a bracket', p: 'Tournaments filter by game, each one has an overview, its teams and a live bracket, with a registration card that always shows how many spots are left.', device: 'browser',
        items: [[C('up-tours'), 'All tournaments, filtered by game'], [C('up-tour'), 'Tournament overview'], [C('up-bracket'), 'The bracket'], [C('up-team'), 'Team page with the roster']] },
      { t: 'screens', label: 'Live', h: 'Watch your college play', p: 'A new Live page: the stream with a scoreboard and chat, other live matches and what\'s coming up next.', device: 'browser',
        items: [[C('up-live'), 'Live page']] },
      { t: 'screens', label: 'Players', h: 'Make it yours', p: 'Players customise their icon, colour and frame and see the result update live. A welcoming log-in brings back the character from the original design.', device: 'browser',
        items: [[C('up-custom'), 'Customise your player card'], [C('up-login'), 'Log in']] },
      { t: 'feature', label: 'Mobile', h: 'The same scene in your pocket', p: 'Every page has a mobile layout with a bottom tab bar, so students can check scores and join a team between classes.', img: C('up-m-home') },
      { t: 'takeaways', label: 'Key decisions', items: [
        ['Two personas, two paths', 'Players and organisers need different things, so the first choice is who you are.'],
        ['Make it feel live', 'Scores, crests and a ticker tell you the scene is active before you read a word.'],
        ['Contrast over darkness', 'Esports can be dark without being black. The navy palette keeps long sessions comfortable and pink is saved for actions.'],
      ] },
    ] },

  istudent: {
    title: 'iStudent', kicker: 'Mobile app redesign', color: '#FFE3A1', accent: '#AD7CE3', cover: 'is-cover',
    summary: 'A student shopping and delivery app, redesigned around how students actually shop: nearby deals, campus events and a marketplace between students.',
    facts: [['Year', '2025'], ['Platform', 'iOS · Hebrew (RTL)'], ['Role', 'UX/UI design'], ['Tools', 'Figma']],
    blocks: [
      { t: 'duo', label: 'Overview', items: [
        { h: 'Objective', p: 'Create a student-centric app that makes online shopping and delivery better: a cleaner interface, a simpler checkout, personal recommendations and real-time delivery tracking.' },
        { h: 'Goal', p: 'A shopping and delivery experience that feels seamless and friendly for students, from finding something nearby to tracking the order.' },
      ] },
      { t: 'process', label: 'Process', steps: [['Reverse engineering', 'Took the existing app apart to see where people get stuck.'], ['Research', 'Looked at how students shop and what they care about.'], ['Define', 'Turned the findings into problems and priorities.'], ['Design', 'Wireframes, then visual design and a full set of screens.']] },
      { t: 'system', label: 'Branding', h: 'Friendly, bright and a little bit nerdy', p: 'A warm yellow, a soft purple and an owl mascot in a graduation cap give the app a personality students remember.',
        colors: [['#F5CB55', 'Honey', '#F5CB55'], ['#AD7CE3', 'Lavender', '#AD7CE3'], ['#FFFFFF', 'White', '#FFFFFF'], ['#000000', 'Black', '#000000']],
        font: { name: 'Open Sans', css: '"Open Sans", sans-serif', note: 'Regular, SemiBold and Bold', google: 'Open+Sans:wght@400;600;700', weights: [400, 600, 700] } },
      { t: 'figure', label: 'Wireframes', h: 'The structure, screen by screen', p: 'I rebuilt every screen in greyscale first, so the flow worked before any colour was added.', img: 'is-wireframes' },
      { t: 'callouts', label: 'Home screen', h: 'Everything a student needs, in one scroll', img: C('is-s-home'),
        notes: [['Near me', 'Deals sorted by your location'], ['My savings', 'How much you\'ve saved with student prices'], ['Personal profile', 'Your orders and details'], ['Map', 'Find places around you'], ['Recommended for you', 'Personal picks from what you like'], ['Events', 'Parties and shows for students'], ['Community', 'Buy and sell between students']] },
      { t: 'feature', label: 'Key feature', h: '"Close to me" map', p: 'Uses your current location to show nearby stores, restaurants and services on a map, so the best student deal is always the closest one.', img: C('is-s-map') },
      { t: 'figure', label: 'All screens', h: 'The full redesign', p: 'Product pages, events, the community marketplace, checkout and a profile that tracks your savings.', img: 'is-screens', tone: '#F5CB55' },
      { t: 'takeaways', label: 'Key decisions', items: [
        ['Location first', '"Near me" and the map sit at the top, because for students the closest deal usually wins.'],
        ['More than a shop', 'Events and a community marketplace give students a reason to open the app every day.'],
        ['A brand with a face', 'The owl mascot makes empty states and confirmations feel friendly.'],
      ] },
    ] },

  catrip: {
    title: 'CaTrip', kicker: 'Cat adventure tracker', color: '#DCD6FF', accent: '#7B61FF', cover: 'ct-cover',
    summary: 'A playful app that follows your cat\'s journeys through a smart collar: live location, daily adventures and health stats.',
    facts: [['Year', '2025'], ['Platform', 'iOS'], ['Role', 'UX/UI design'], ['Tools', 'Figma']],
    blocks: [
      { t: 'lead', label: 'Overview', h: 'Be part of your cat\'s story', p: 'CaTrip tracks your cat\'s movements, logs their adventures and keeps you updated in real time. With playful insights and a way to share special moments, it turns pet tracking into something fun, and makes every outing feel like a shared experience.' },
      { t: 'features', label: 'Features', items: [
        ['Live location', 'Real-time updates and a map of where your cat is right now.'],
        ['Today\'s adventure', 'A timeline of the day: where they went and what they found.'],
        ['Health stats', 'Heart rate, temperature, blood pressure and breathing from the smart collar.'],
        ['Activities', 'Exploring, playing and eating, tracked through the day.'],
        ['Weekly summary', 'Distance walked, new places and the friends they met.'],
        ['Collar settings', 'Tracking, battery and personalisation in one place.'],
      ] },
      { t: 'figure', label: 'UI design', h: 'Soft, light and a little bit playful', p: 'A lavender palette, rounded cards and a line-drawn cat motif keep a data-heavy app calm and friendly.', img: 'ct-screens', tone: '#D3CCFF' },
      { t: 'try', label: 'Prototype', h: 'Try it on the phone', p: 'A working version of CaTrip runs on the phone on this page: start tracking, watch the route and check the stats.', app: 'cat' },
    ] },

  gameheaven: {
    title: 'GameHeaven', kicker: 'Smart home app for gamers', color: '#D9CCF0', accent: '#823CFA', dark: true, cover: 'gh-cover',
    summary: 'One app to control a whole gaming setup: lights, speakers, consoles and scenes, all from your phone.',
    facts: [['Year', '2025'], ['Platform', 'iOS'], ['Role', 'UX/UI design'], ['Tools', 'Figma']],
    blocks: [
      { t: 'lead', label: 'Overview', h: 'Set the mood, then play', p: 'From adjusting ambient lighting to syncing game audio with smart speakers, GameHeaven lets players shape their gaming space. They can also manage consoles remotely, monitor power use and schedule play sessions, all from their phone.' },
      { t: 'ps', label: 'Problem → solution', rows: [['Compatibility issues', 'Wide device compatibility'], ['A complicated setup', 'A simple, guided setup'], ['Limited device support', 'Support for TVs, speakers, lights, AC and consoles'], ['An overloaded interface', 'A streamlined, friendly UI']] },
      { t: 'feature', label: 'Main screen', h: 'Your gaming room at a glance', p: 'Favourite scenes like "PS5 gaming time" or "Good night" sit on top. Every device below is a card with one toggle, and purple means it\'s on.', img: C('gh1') },
      { t: 'flow', label: 'Setup flow', h: 'Connecting a new device', p: 'Setup is one decision per screen, with friendly copy and clear feedback while the app searches.', device: 'phone',
        steps: [[C('gh2'), 'Choose a device'], [C('gh3'), 'Connect to a network'], [C('gh4'), 'Allow Wi-Fi access'], [C('gh6'), 'Search for the speaker'], [C('gh5'), 'Link Spotify and YouTube']] },
      { t: 'system', label: 'Visual style', h: 'Calm dark, one purple accent',
        colors: [['#3E3A55', 'Night', '#3E3A55'], ['#4A5065', 'Panel', '#4A5065'], ['#823CFA', 'Neon purple', '#823CFA'], ['#FFFFFF', 'White', '#FFFFFF']] },
      { t: 'takeaways', label: 'Key decisions', items: [
        ['Scenes over settings', 'One tap sets lights, sound and devices together, so players don\'t have to.'],
        ['One accent colour', 'Purple only means "on" or "do this", which keeps a busy dashboard readable.'],
      ] },
    ] },
};
const WORK_ART = {
  nba: `<svg viewBox="0 0 240 200" aria-hidden="true" preserveAspectRatio="xMidYMid meet"><rect x="70" y="10" width="100" height="190" rx="18" fill="#141414"/><rect x="77" y="22" width="86" height="172" rx="12" fill="#FFF7F2"/>
    <rect x="85" y="32" width="70" height="40" rx="8" fill="#FF6B4A"/><circle cx="120" cy="52" r="12" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M108 52h24M120 40v24" stroke="#fff" stroke-width="2"/>
    ${[0,1,2,3].map(i=>`<rect x="85" y="${82+i*26}" width="70" height="20" rx="6" fill="#fff" stroke="#E7DDD6"/><circle cx="96" cy="${92+i*26}" r="6" fill="#FFB4A2"/><rect x="106" y="${88+i*26}" width="${30+i%2*10}" height="4" rx="2" fill="#141414"/><rect x="106" y="${95+i*26}" width="20" height="3" rx="1.5" fill="#B9B0AA"/>`).join('')}</svg>`,
  pet: `<svg viewBox="0 0 240 200" aria-hidden="true" preserveAspectRatio="xMidYMid meet"><rect x="70" y="10" width="100" height="190" rx="18" fill="#141414"/><rect x="77" y="22" width="86" height="172" rx="12" fill="#F7FBF3"/>
    <rect x="85" y="32" width="70" height="34" rx="8" fill="#5E8C4A"/><circle cx="102" cy="49" r="5" fill="#fff"/><circle cx="112" cy="44" r="3" fill="#fff"/><circle cx="94" cy="44" r="3" fill="#fff"/><circle cx="98" cy="38" r="2.6" fill="#fff"/><circle cx="107" cy="38" r="2.6" fill="#fff"/><rect x="118" y="44" width="30" height="5" rx="2.5" fill="#fff"/>
    ${[0,1,2,3].map(i=>`<rect x="${85+(i%2)*37}" y="${74+Math.floor(i/2)*58}" width="33" height="52" rx="7" fill="#fff" stroke="#DDE8D3"/><rect x="${89+(i%2)*37}" y="${78+Math.floor(i/2)*58}" width="25" height="24" rx="5" fill="#C8E6B0"/><rect x="${89+(i%2)*37}" y="${108+Math.floor(i/2)*58}" width="20" height="4" rx="2" fill="#141414"/><rect x="${89+(i%2)*37}" y="${116+Math.floor(i/2)*58}" width="12" height="4" rx="2" fill="#5E8C4A"/>`).join('')}</svg>`,
  site: `<svg viewBox="0 0 240 200" aria-hidden="true" preserveAspectRatio="xMidYMid meet"><rect x="16" y="26" width="208" height="150" rx="12" fill="#fff" stroke="#141414" stroke-width="3"/><path d="M16 48h208" stroke="#141414" stroke-width="3"/><circle cx="30" cy="37" r="4" fill="#FF6B4A"/><circle cx="43" cy="37" r="4" fill="#FFB4A2"/><circle cx="56" cy="37" r="4" fill="#C8E6B0"/>
    <rect x="16" y="49" width="208" height="125" fill="#D9DFE7"/><rect x="30" y="80" width="70" height="9" rx="4" fill="#141414"/><rect x="30" y="95" width="56" height="9" rx="4" fill="#141414"/><rect x="30" y="112" width="60" height="5" rx="2.5" fill="#5A6170"/><rect x="30" y="128" width="44" height="14" rx="7" fill="#FF6B4A"/>
    <path d="M160 80l30 16v34l-30 16-30-16V96z" fill="#C99A5B" stroke="#141414" stroke-width="2.5" stroke-linejoin="round"/><path d="M130 96l30 16 30-16M160 112v34" fill="none" stroke="#141414" stroke-width="2.5" stroke-linejoin="round"/><path d="M131 95l29 15 29-15" fill="none" stroke="#FFE3D6" stroke-width="2"/></svg>`,
};

/* ---------------- helpers ---------------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const E = {
  outCubic: t => 1 - Math.pow(1 - t, 3),
  inOutCubic: t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  outBack: (t, s = 1.70158) => 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2),
  outQuart: t => 1 - Math.pow(1 - t, 4),
  inOutSine: t => -(Math.cos(Math.PI * t) - 1) / 2,
  inOutQuart: t => (t < .5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2),
  outElastic: t => (t === 0 || t === 1 ? t : Math.pow(2, -10 * t) * Math.sin((t * 10 - .75) * (2 * Math.PI) / 3) + 1),
  outBounce: t => {
    const n = 7.5625, d = 2.75;
    if (t < 1 / d) return n * t * t;
    if (t < 2 / d) return n * (t -= 1.5 / d) * t + .75;
    if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + .9375;
    return n * (t -= 2.625 / d) * t + .984375;
  },
};
// tiny tween (hero does not depend on GSAP)
function tween(obj, key, to, dur, ease = E.outCubic, onDone) {
  const from = obj[key], t0 = performance.now();
  let alive = true;
  (function step(now) {
    if (!alive) return;
    const t = clamp((now - t0) / (dur * 1000));
    obj[key] = from + (to - from) * ease(t);
    if (t < 1) requestAnimationFrame(step); else onDone && onDone();
  })(t0);
  return { kill() { alive = false; } };
}
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } },
};
const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const motionPref = store.get('yovel.motion', null);
const REDUCED = motionPref === 'off' ? true : motionPref === 'on' ? false : prefersReduced;
if (REDUCED) document.documentElement.classList.add('reduce-motion');
const isMobile = () => innerWidth < 768;
const hasGSAP = !!window.gsap;
if (hasGSAP && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

/* ---------------- toast / confetti ---------------- */
const toastEl = $('[data-toast]');
let toastTimer;
function toast(msg) {
  toastEl.textContent = msg; toastEl.classList.add('is-on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 2600);
}
function confetti(n = 120, y0 = .42) {
  if (REDUCED) return;
  const c = document.createElement('canvas'); c.className = 'confetti'; document.body.appendChild(c);
  const ctx = c.getContext('2d'); const dpr = Math.min(devicePixelRatio, 2);
  c.width = innerWidth * dpr; c.height = innerHeight * dpr; ctx.scale(dpr, dpr);
  const cols = ['#C99A5B', '#FF6B4A', '#FFB4A2', '#B8C7FF', '#F7F5F1', '#141414'];
  const ps = Array.from({ length: n }, () => ({
    x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight * y0,
    vx: (Math.random() - .5) * 14, vy: -Math.random() * 14 - 4, r: 4 + Math.random() * 6,
    a: Math.random() * 6, va: (Math.random() - .5) * .3, c: cols[(Math.random() * cols.length) | 0],
  }));
  const t0 = performance.now();
  (function f(now) {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ps.forEach(p => {
      p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.va;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.beginPath();
      for (let i = 0; i < 6; i++) { const an = i * Math.PI / 3; ctx.lineTo(Math.cos(an) * p.r, Math.sin(an) * p.r); }
      ctx.fill(); ctx.restore();
    });
    if (now - t0 < 3200) requestAnimationFrame(f); else c.remove();
  })(t0);
}

/* ---------------- floating contact tag ---------------- */
function wireFab() {
  const fab = $('[data-fab]'); if (!fab) return;
  const btn = $('.fab__tag', fab), root = document.documentElement;
  const open = on => { fab.classList.toggle('is-open', on); btn.setAttribute('aria-expanded', String(on)); };
  btn.addEventListener('click', () => open(!fab.classList.contains('is-open')));
  if (matchMedia('(hover: hover)').matches) { fab.addEventListener('pointerenter', () => open(true)); fab.addEventListener('pointerleave', () => open(false)); }
  document.addEventListener('keydown', e => { if (e.key === 'Escape') open(false); });
  document.addEventListener('pointerdown', e => { if (!fab.contains(e.target)) open(false); });
  $$('a, button[data-email]', $('.fab__menu', fab)).forEach(a => a.addEventListener('click', () => setTimeout(() => open(false), 150)));
  // step aside when the contact section itself is on screen
  const contact = $('#contact');
  if (contact && 'IntersectionObserver' in window) new IntersectionObserver(([e]) => fab.classList.toggle('is-away', e.isIntersecting), { threshold: .25 }).observe(contact);
}

/* ---------------- links ---------------- */
function wireLinks() {
  $$('[data-link="linkedin"]').forEach(a => {
    if (CONFIG.LINKEDIN_URL) a.href = CONFIG.LINKEDIN_URL;
    else a.addEventListener('click', e => { e.preventDefault(); toast('LinkedIn link coming soon ✦'); });
  });
  $$('[data-link="behance"]').forEach(a => { if (CONFIG.BEHANCE_URL) a.href = CONFIG.BEHANCE_URL; else a.hidden = true; });
  $$('[data-link="cv"]').forEach(a => {
    if (CONFIG.CV_URL) a.href = CONFIG.CV_URL;
    else a.addEventListener('click', e => { e.preventDefault(); toast('CV is being printed. Check back soon ✦'); });
  });
  $$('[data-mailto]').forEach(a => { if (CONFIG.EMAIL) { a.href = 'mailto:' + CONFIG.EMAIL; const t = $('[data-mail-text]', a); if (t) t.textContent = CONFIG.EMAIL.toLowerCase(); } });
  wireFab();
  $$('[data-email]').forEach(b => b.addEventListener('click', async () => {
    if (!CONFIG.EMAIL) return toast('Email coming soon. LinkedIn works too ✦');
    try { await navigator.clipboard.writeText(CONFIG.EMAIL); toast('Email copied ✓ ' + CONFIG.EMAIL); }
    catch { location.href = 'mailto:' + CONFIG.EMAIL; }
  }));
  const mt = $('[data-motion-toggle]');
  mt.textContent = 'Motion: ' + (REDUCED ? 'off' : 'on'); mt.setAttribute('aria-pressed', String(REDUCED));
  mt.addEventListener('click', () => { store.set('yovel.motion', REDUCED ? 'on' : 'off'); location.reload(); });
  $('[data-year]').textContent = new Date().getFullYear();
  $('[data-headline]').innerHTML = CONFIG.HEADLINE;
}

/* ---------------- deterministic patterns (QR-ish / barcode) ---------------- */
function rng(seed) { return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646; }
function qrMatrix(n = 25, seed = 7) {
  const r = rng(seed), m = [];
  for (let y = 0; y < n; y++) { m[y] = []; for (let x = 0; x < n; x++) m[y][x] = r() > .52; }
  const finder = (ox, oy) => { for (let y = 0; y < 7; y++) for (let x = 0; x < 7; x++) {
    const e = x === 0 || y === 0 || x === 6 || y === 6, c = x >= 2 && x <= 4 && y >= 2 && y <= 4;
    m[oy + y][ox + x] = e || c; }
    for (let i = -1; i <= 7; i++) for (const [a, b] of [[i, -1], [i, 7], [-1, i], [7, i]]) { const yy = oy + b, xx = ox + a; if (m[yy] && xx >= 0 && xx < n) m[yy][xx] = false; } };
  finder(0, 0); finder(n - 7, 0); finder(0, n - 7);
  return m;
}
function barcodeBars(seed = 3) { const r = rng(seed); const bars = []; let x = 0; while (x < 112) { const w = 1 + ((r() * 3) | 0); if (r() > .35) bars.push([x, w]); x += w + 1 + ((r() * 2) | 0); } return bars; }
function drawSVGPatterns() {
  $$('[data-barcode]').forEach(svg => {
    svg.innerHTML = barcodeBars().map(([x, w]) => `<rect x="${x + 4}" y="2" width="${w}" height="36" fill="#1C1C1A"/>`).join('') +
      `<text x="60" y="48" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#1C1C1A">7 290001 012026</text>`;
  });
  $$('[data-qr]').forEach(svg => {
    const m = qrMatrix(); let s = '';
    m.forEach((row, y) => row.forEach((on, x) => { if (on) s += `<rect x="${x + 2}" y="${y + 2}" width="1.02" height="1.02"/>`; }));
    svg.innerHTML = `<g fill="#1C1C1A">${s}</g>`;
  });
  const d = $('[data-doodle]');
  if (d) d.innerHTML = `
    <path d="M30 60c-2-18 10-34 30-34s32 16 30 34"/>
    <path d="M28 54c-8-4-6-14 2-14M34 36c-6-8 2-16 10-12M46 26c0-9 12-12 16-5M62 22c4-8 16-6 16 3M78 28c8-4 16 4 12 12M90 42c8 2 8 12 0 14"/>
    <path d="M32 62c0 26 12 42 28 42s28-16 28-42"/>
    <path d="M44 66c4-3 8-3 12 0M66 66c4-3 8-3 12 0"/><circle cx="50" cy="70" r="2.4" fill="#1C1C1A"/><circle cx="72" cy="70" r="2.4" fill="#1C1C1A"/>
    <path d="M60 74l-2 8h5"/><path d="M46 90c6 10 22 10 28 0"/><path d="M50 98c4 4 16 4 20 0"/>
    <path d="M38 104l-8 22M82 104l8 22M50 108l-2 8M70 108l2 8"/>`;
}

/* ==========================================================
   COLLECTION (blind-box state)
   ========================================================== */
const Collection = {
  key: 'yovel.collection.v1',
  mem: null,
  all() { return this.mem || (this.mem = store.get(this.key, [])); },
  add(id) { const a = this.all(); const dupe = a.includes(id); if (!dupe) { a.push(id); store.set(this.key, a); } return dupe; },
  count() { return this.all().length; },
};
function pickVariant(excludeId) {
  const pool = VARIANTS.filter(v => v.id !== excludeId);
  const total = pool.reduce((s, v) => s + v.weight, 0);
  let r = Math.random() * total;
  for (const v of pool) { if ((r -= v.weight) <= 0) return v; }
  return pool[0];
}
function renderSlots() {
  if (!$('[data-slots]')) return;
  const got = Collection.all();
  $('[data-slots]').innerHTML = VARIANTS.map(v => {
    const has = got.includes(v.id);
    const name = has ? v.name : (v.id === 'secret' ? '✦ ???' : '???');
    return `<li class="cslot ${has ? 'is-got' : ''} ${v.id === 'secret' ? 'is-secret' : ''}" style="--tint:${v.tint}">
      <span class="cslot__box"><img class="cslot__fig cslot__fig--${v.id}" src="assets/img/${FIG_FRONT[v.id]}.webp" alt="" loading="lazy" />${has ? `<span class="cslot__no">${v.edition.replace('Edition ', '')}</span>` : '<span class="cslot__q">?</span>'}</span>
      <span class="cslot__name mono">${name}</span></li>`;
  }).join('');
  $('[data-col-count]').textContent = got.length;
}

/* ==========================================================
   CANVAS TEXTURES FOR THE BOX
   ========================================================== */
function kraft(ctx, w, h, base = '#C99A5B', seed = 1) {
  const r = rng(seed * 97 + 13);
  ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < w * h / 60; i++) {
    ctx.fillStyle = r() > .5 ? 'rgba(255,240,215,.07)' : 'rgba(80,50,20,.07)';
    ctx.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2);
  }
  ctx.strokeStyle = 'rgba(90,60,25,.12)'; ctx.lineWidth = 1;
  for (let i = 0; i < 60; i++) { const x = r() * w, y = r() * h; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (r() - .5) * 40, y + (r() - .5) * 8); ctx.stroke(); }
  const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(255,255,255,.06)'); g.addColorStop(1, 'rgba(0,0,0,.08)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
}
const MONO = '"JetBrains Mono", ui-monospace, monospace';
const SERIF = '"Inter Tight", Inter, sans-serif';
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const ctx = c.getContext('2d'); draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function doodleFace(ctx, cx, cy, s) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  ctx.strokeStyle = '#FBF5EA'; ctx.fillStyle = '#FBF5EA'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  // curls
  for (let i = 0; i < 11; i++) { const a = Math.PI * (1.05 + i * .09); ctx.beginPath(); ctx.arc(Math.cos(a) * 92, Math.sin(a) * 80 - 10, 20 + (i % 3) * 4, 0, Math.PI * 2); ctx.stroke(); }
  // face
  ctx.beginPath(); ctx.moveTo(-66, -6); ctx.bezierCurveTo(-70, 70, -36, 110, 0, 110); ctx.bezierCurveTo(36, 110, 70, 70, 66, -6); ctx.stroke();
  // sleepy eyes
  ctx.beginPath(); ctx.moveTo(-42, 24); ctx.quadraticCurveTo(-28, 16, -14, 24); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(14, 24); ctx.quadraticCurveTo(28, 16, 42, 24); ctx.stroke();
  ctx.beginPath(); ctx.arc(-28, 32, 6, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(28, 32, 6, 0, Math.PI * 2); ctx.fill();
  // brows
  ctx.beginPath(); ctx.moveTo(-44, 6); ctx.lineTo(-16, 2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(16, 2); ctx.lineTo(44, 6); ctx.stroke();
  // nose + beard
  ctx.beginPath(); ctx.moveTo(2, 44); ctx.lineTo(-4, 60); ctx.lineTo(6, 60); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-26, 74); ctx.quadraticCurveTo(0, 66, 26, 74); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-20, 88); ctx.quadraticCurveTo(0, 104, 20, 88); ctx.stroke();
  for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(-22 + i * 5.5, 96 + Math.sin(i) * 3, 2, 0, Math.PI * 2); ctx.fill(); }
  // hoodie
  ctx.beginPath(); ctx.moveTo(-60, 100); ctx.quadraticCurveTo(-90, 130, -96, 170); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(60, 100); ctx.quadraticCurveTo(90, 130, 96, 170); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-14, 116); ctx.lineTo(-14, 150); ctx.moveTo(14, 116); ctx.lineTo(14, 150); ctx.stroke();
  ctx.restore();
}
function drawQR(ctx, x, y, size, color = '#1C1C1A') {
  const m = qrMatrix(), n = m.length, c = size / n;
  ctx.fillStyle = color; m.forEach((row, yy) => row.forEach((on, xx) => on && ctx.fillRect(x + xx * c, y + yy * c, Math.ceil(c), Math.ceil(c))));
}
function drawBarcode(ctx, x, y, w, h) {
  const bars = barcodeBars(), k = w / 120; ctx.fillStyle = '#1C1C1A';
  bars.forEach(([bx, bw]) => ctx.fillRect(x + (bx + 4) * k, y, bw * k, h));
}
function printLine(ctx, w, y) { ctx.save(); ctx.setLineDash([10, 8]); ctx.strokeStyle = 'rgba(28,28,26,.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(24, y); ctx.lineTo(w - 24, y); ctx.stroke(); ctx.restore(); }
function mono(ctx, txt, x, y, size, align = 'left', color = 'rgba(28,28,26,.85)') { ctx.font = `600 ${size}px ${MONO}`; ctx.fillStyle = color; ctx.textAlign = align; ctx.fillText(txt, x, y); }

const PANEL_W = 512, PANEL_H = 1060;
const panelDrawers = [
  // 0 · FRONT: doodle
  (ctx, w, h) => {
    kraft(ctx, w, h, '#C99A5B', 1); printLine(ctx, w, 46);
    mono(ctx, 'SERIES 01', 28, 36, 20); mono(ctx, 'NO. 001', w - 28, 36, 20, 'right');
    ctx.save(); ctx.translate(w / 2 - 20, 210); ctx.rotate(-.08);
    ctx.font = `800 112px ${SERIF}`; ctx.fillStyle = '#FBF5EA'; ctx.textAlign = 'center'; ctx.fillText('Yovel', 0, 0);
    ctx.strokeStyle = '#FBF5EA'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-150, 28); ctx.quadraticCurveTo(0, 46, 160, 20); ctx.stroke();
    ctx.restore();
    doodleFace(ctx, w / 2, 430, 1.45);
    ctx.save(); ctx.translate(w / 2 + 10, 860); ctx.rotate(-.06);
    ctx.font = `800 104px ${SERIF}`; ctx.fillStyle = '#FBF5EA'; ctx.textAlign = 'center'; ctx.fillText('Dahan', 0, 0); ctx.restore();
    printLine(ctx, w, 940); drawQR(ctx, 28, 960, 80); mono(ctx, 'UI/UX + WEB DESIGNER', 124, 990, 17); mono(ctx, '1 FIGURE · 4 EDITIONS', 124, 1018, 17);
  },
  // 1 · SERIES: a big printed numeral, like a toy line's box
  (ctx, w, h) => {
    kraft(ctx, w, h, '#C69756', 2); printLine(ctx, w, 46); mono(ctx, 'COLLECTOR SERIES', 28, 36, 20); mono(ctx, '2026', w - 28, 36, 20, 'right');
    const spaced = (txt, x, y, size, gap, color = '#1C1C1A', weight = 600, font = MONO) => { ctx.save(); ctx.font = `${weight} ${size}px ${font}`; ctx.fillStyle = color; ctx.textAlign = 'center'; if ('letterSpacing' in ctx) ctx.letterSpacing = gap + 'px'; ctx.fillText(txt, x + gap / 2, y); ctx.restore(); };
    spaced('SERIES', w / 2, 200, 34, 18);
    ctx.save(); ctx.font = `800 360px ${SERIF}`; ctx.textAlign = 'center'; if ('letterSpacing' in ctx) ctx.letterSpacing = '-22px';
    ctx.fillStyle = 'rgba(28,28,26,.16)'; ctx.fillText('01', w / 2 + 8, 520 + 10);
    ctx.fillStyle = '#FBF5EA'; ctx.fillText('01', w / 2, 520); ctx.lineWidth = 5; ctx.strokeStyle = '#1C1C1A'; ctx.strokeText('01', w / 2, 520); ctx.restore();
    ctx.fillStyle = '#1C1C1A'; ctx.fillRect(w / 2 - 90, 590, 180, 4);
    spaced('FIRST EDITION', w / 2, 650, 22, 8, 'rgba(28,28,26,.8)');
    ctx.save(); ctx.translate(w / 2, 830); ctx.rotate(-.08);
    ctx.fillStyle = '#EE96AB'; ctx.beginPath(); ctx.arc(0, 0, 92, 0, Math.PI * 2); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; ctx.stroke();
    ctx.font = `800 70px ${SERIF}`; ctx.fillStyle = '#1C1C1A'; ctx.textAlign = 'center'; ctx.fillText('001', 0, 26); mono(ctx, 'NO.', 0, -36, 18, 'center'); ctx.restore();
    printLine(ctx, w, 960); spaced('1 FIGURE · 4 EDITIONS', w / 2, 1010, 18, 4, 'rgba(28,28,26,.75)');
  },
  // 2 · SPECS
  (ctx, w, h) => {
    kraft(ctx, w, h, '#C99A5B', 3); printLine(ctx, w, 46); mono(ctx, 'DESIGNER SPECS', 28, 36, 20);
    const rows = [['NAME', 'YOVEL DAHAN'], ['ROLE', 'UI/UX + WEB DESIGNER'], ['ALSO', 'GAME UI'], ['BASED IN', 'HAIFA, ISRAEL'], ['TOOLS', 'FIGMA · CLAUDE'], ['LANGUAGES', 'HEBREW · ENGLISH'], ['STATUS', 'OPEN TO WORK']];
    rows.forEach(([a, b], i) => { const y = 120 + i * 92; mono(ctx, a, 28, y, 18, 'left', 'rgba(28,28,26,.6)'); mono(ctx, b, 28, y + 34, 26); printLine(ctx, w, y + 56); });
    drawBarcode(ctx, 60, 830, 390, 130); mono(ctx, '7 290001 012026', w / 2, 1000, 22, 'center');
  },
  // 3 · BACK: contents
  (ctx, w, h) => {
    kraft(ctx, w, h, '#C69756', 4); printLine(ctx, w, 46); mono(ctx, 'CONTENTS', 28, 36, 20);
    ctx.font = `700 56px ${SERIF}`; ctx.fillStyle = '#1C1C1A'; ctx.textAlign = 'left'; ctx.fillText('Inside:', 28, 160);
    ['UI/UX design', 'Web design', 'Game UI', 'Prototyping'].forEach((t, i) => { ctx.font = `500 40px ${SERIF}`; ctx.fillText(t, 28, 250 + i * 66); });
    printLine(ctx, w, 540);
    ['DESIGNED IN FIGMA.', 'BUILT WITH THREE.JS.', 'FIGURINE MADE IN MESHY.', 'DRAG THE LID', 'TO OPEN.'].forEach((t, i) => mono(ctx, t, 28, 600 + i * 40, 20));
    ctx.font = `700 46px ${SERIF}`; ctx.fillStyle = '#FBF5EA'; ctx.fillText('Open me.', 28, 930);
  },
  // 4 · RARITY
  (ctx, w, h) => {
    kraft(ctx, w, h, '#C99A5B', 5); printLine(ctx, w, 46); mono(ctx, '4 EDITIONS', 28, 36, 20);
    const rows = [['UI/UX', '01'], ['WEB', '02'], ['GAME UI', '03'], ['SECRET', '??']];
    rows.forEach(([a, b], i) => { const y = 140 + i * 110;
      ctx.fillStyle = ['#FFB4A2', '#F7F5F1', '#C8E6B0', '#F5D27A'][i]; ctx.beginPath(); ctx.roundRect(28, y - 44, w - 56, 80, 16); ctx.fill();
      mono(ctx, a, 50, y + 6, 22); mono(ctx, b, w - 50, y + 6, 22, 'right'); });
    ctx.save(); ctx.translate(w / 2, 790); ctx.rotate(.1);
    ctx.strokeStyle = '#1C1C1A'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-170, -90, 340, 160, 18); ctx.stroke();
    ctx.font = `800 96px ${SERIF}`; ctx.fillStyle = '#1C1C1A'; ctx.textAlign = 'center'; ctx.fillText('Open', 0, 22); ctx.restore();
  },
  // 5 · CONNECT
  (ctx, w, h) => {
    kraft(ctx, w, h, '#C69756', 6); printLine(ctx, w, 46); mono(ctx, 'SCAN · CONNECT', 28, 36, 20);
    ctx.fillStyle = '#F6EFE2'; ctx.beginPath(); ctx.roundRect(56, 140, w - 112, w - 112, 20); ctx.fill();
    drawQR(ctx, 84, 168, w - 168);
    ctx.font = `700 64px ${SERIF}`; ctx.fillStyle = '#1C1C1A'; ctx.textAlign = 'center'; ctx.fillText('Made in', w / 2, 680); ctx.fillText('Haifa.', w / 2, 750);
    mono(ctx, 'OPEN TO RELOCATION', w / 2, 880, 20, 'center');
  },
];
function lidTopTex() {
  return canvasTex(1024, 1024, (ctx, w) => {
    kraft(ctx, w, w, '#CDA062', 9);
    ctx.save(); ctx.translate(w / 2, w / 2);
    ctx.strokeStyle = 'rgba(28,28,26,.6)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 300, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 220, 0, Math.PI * 2); ctx.stroke();
    const txt = ' YOVEL DAHAN ◆ UI/UX + WEB DESIGNER ◆ HAIFA ◆ OPEN ME ◆';
    ctx.font = `600 34px ${MONO}`; ctx.fillStyle = 'rgba(28,28,26,.8)'; ctx.textAlign = 'center';
    [...txt].forEach((ch, i) => { ctx.save(); ctx.rotate(i / txt.length * Math.PI * 2); ctx.fillText(ch, 0, -250); ctx.restore(); });
    ctx.font = `800 200px ${SERIF}`; ctx.fillStyle = '#FBF5EA'; ctx.textBaseline = 'middle'; ctx.fillText('?', 0, 10);
    ctx.restore();
  });
}
function glowTex() {
  return canvasTex(256, 256, (ctx, w) => {
    const g = ctx.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.25, 'rgba(255,225,233,.9)'); g.addColorStop(.6, 'rgba(255,200,215,.25)'); g.addColorStop(1, 'rgba(255,200,215,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, w);
  });
}

/* ---------------- accessory textures ---------------- */
function wireframeTex() {
  return canvasTex(600, 450, (ctx, w, h) => {
    ctx.fillStyle = '#F6EFE2'; ctx.beginPath(); ctx.roundRect(0, 0, w, h, 34); ctx.fill();
    ctx.strokeStyle = '#1C1C1A'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(40, 40, w - 80, h - 80, 16); ctx.stroke();
    ctx.fillStyle = '#F5C8D2'; ctx.fillRect(70, 70, 200, 130);
    ctx.fillStyle = 'rgba(28,28,26,.25)'; [[300, 80, 220], [300, 120, 160], [300, 160, 190], [70, 240, 460], [70, 280, 380], [70, 320, 420]].forEach(([x, y, ww]) => { ctx.beginPath(); ctx.roundRect(x, y, ww, 18, 9); ctx.fill(); });
    ctx.fillStyle = '#EE96AB'; [[30, 30], [w - 50, 30], [30, h - 50], [w - 50, h - 50]].forEach(([x, y]) => ctx.fillRect(x, y, 20, 20));
  });
}
function browserTex() {
  return canvasTex(640, 440, (ctx, w, h) => {
    ctx.fillStyle = '#F6EFE2'; ctx.beginPath(); ctx.roundRect(0, 0, w, h, 30); ctx.fill();
    ctx.fillStyle = '#1C1C1A'; ctx.beginPath(); ctx.roundRect(0, 0, w, 64, [30, 30, 0, 0]); ctx.fill();
    ['#EE96AB', '#F5C8D2', '#CFE3C4'].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(40 + i * 34, 32, 11, 0, Math.PI * 2); ctx.fill(); });
    ctx.fillStyle = 'rgba(246,239,226,.25)'; ctx.beginPath(); ctx.roundRect(160, 18, 400, 28, 14); ctx.fill();
    ctx.fillStyle = '#1F2633'; ctx.beginPath(); ctx.roundRect(40, 96, w - 80, 150, 18); ctx.fill();
    ctx.font = `700 60px ${SERIF}`; ctx.fillStyle = '#FFB4A2'; ctx.fillText('Hello.', 70, 190);
    ctx.fillStyle = 'rgba(28,28,26,.22)'; [[40, 280, 300], [40, 316, 240], [40, 352, 280]].forEach(([x, y, ww]) => { ctx.beginPath(); ctx.roundRect(x, y, ww, 18, 9); ctx.fill(); });
    ctx.fillStyle = '#EE96AB'; ctx.beginPath(); ctx.roundRect(400, 290, 190, 64, 32); ctx.fill();
  });
}
function cursorTex() {
  return canvasTex(256, 256, (ctx) => {
    ctx.translate(60, 30); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 170); ctx.lineTo(44, 128); ctx.lineTo(76, 196); ctx.lineTo(104, 184); ctx.lineTo(72, 118); ctx.lineTo(130, 118); ctx.closePath();
    ctx.fillStyle = '#1C1C1A'; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = '#F6EFE2'; ctx.lineJoin = 'round'; ctx.stroke();
  });
}
function stickyTex(color, lines = 3) {
  return canvasTex(256, 256, (ctx, w) => {
    ctx.fillStyle = color; ctx.fillRect(0, 0, w, w); ctx.fillStyle = 'rgba(0,0,0,.06)'; ctx.fillRect(0, 0, w, 40);
    ctx.strokeStyle = 'rgba(28,28,26,.55)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    for (let i = 0; i < lines; i++) { ctx.beginPath(); ctx.moveTo(34, 96 + i * 46); ctx.lineTo(34 + 180 - i * 40, 96 + i * 46); ctx.stroke(); }
  });
}
function heartTex() {
  return canvasTex(128, 128, (ctx) => {
    const px = [[0,1,1,0,1,1,0],[1,1,1,1,1,1,1],[1,1,1,1,1,1,1],[0,1,1,1,1,1,0],[0,0,1,1,1,0,0],[0,0,0,1,0,0,0]];
    const s = 16; ctx.fillStyle = '#EE96AB'; px.forEach((r, y) => r.forEach((v, x) => v && ctx.fillRect(8 + x * s, 16 + y * s, s, s)));
  });
}

/* ==========================================================
   HERO · THREE.JS COLLECTOR BOX
   ========================================================== */
const Hero = (() => {
  const stage = $('[data-stage]'), canvas = $('[data-canvas]'), loader = $('[data-loader]');
  const R = 0.7, H = 1.45, T = 0.035, BASE_Y = 0.06, FIG_H = 2.15;
  const r = R * Math.sqrt(3) / 2;
  const S = { p: 0, state: 'closed', variant: pickVariant(store.get('yovel.last', null)) };
  let renderer, scene, camera, rig, lid, lidHit, seam, tab, panels = [], base, bloom, innerLight, shadowPlane;
  let fig = null, figGroup, figMats = { normal: null, secret: null }, accessories = {}, sparkles;
  let rays, burst, burstT = -1, prevP = 0, shake = 0;
  let figReadyResolve; const figReady = new Promise(res => (figReadyResolve = res));
  const rot = { y: -0.45, x: 0.06, vy: 0, ty: -0.45, tx: 0.06 };
  let dragging = null, lastInteract = performance.now(), hoverLid = 0, hoverLidT = 0, activeTween = null, visible = true;
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const mouse = { x: 0, y: 0 };
  let vw = 1, vh = 1;
  const cb = { onReveal: () => {}, onReboxed: () => {} };

  function init() {
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile(), alpha: true, powerPreference: 'high-performance' });
    } catch (e) { return fallback(); }
    renderer.setPixelRatio(Math.min(devicePixelRatio, isMobile() ? 1.5 : 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    if ('environmentIntensity' in scene) scene.environmentIntensity = 0.55;
    camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);

    // lights
    scene.add(new THREE.HemisphereLight(0xfdf6ea, 0xbfb3a2, 0.75));
    const key = new THREE.DirectionalLight(0xfff1e0, 2.3); key.position.set(-3, 6, 4); key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -3, right: 3, top: 4, bottom: -3, near: 1, far: 20 }); key.shadow.bias = -0.0004; key.shadow.radius = 6;
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xdfe9ff, 0.55); fill.position.set(4, 2, -1); scene.add(fill);
    const rim = new THREE.DirectionalLight(0xffd6e0, 1.1); rim.position.set(0, 3, -5); scene.add(rim);

    shadowPlane = new THREE.Mesh(new THREE.CircleGeometry(6, 48), new THREE.ShadowMaterial({ opacity: 0.22 }));
    shadowPlane.rotation.x = -Math.PI / 2; shadowPlane.receiveShadow = true; scene.add(shadowPlane);

    rig = new THREE.Group(); scene.add(rig);
    buildBox();
    buildFigureHolder();
    resize();
    addEventListener('resize', resize);
    bindInput();
    loadFigure();
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(stage);
    renderer.setAnimationLoop(loop);
    loader.classList.add('is-done');
  }

  function fallback() {
    $('.hero__fallback').hidden = false; canvas.style.display = 'none'; loader.classList.add('is-done');
    S.state = 'open'; S.p = 1;
    setTimeout(() => cb.onReveal(S.variant, true), 300);
  }

  /* ----- box ----- */
  function buildBox() {
    const kraftMat = new THREE.MeshStandardMaterial({ map: canvasTex(256, 256, (c, w) => kraft(c, w, w, '#C99A5B', 11)), roughness: .88 });
    const innerMat = new THREE.MeshStandardMaterial({ map: canvasTex(256, 512, (c, w, h) => kraft(c, w, h, '#D9B47E', 12)), roughness: .9 });

    base = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.02, R + 0.02, BASE_Y, 6), [kraftMat, innerMat, kraftMat]);
    base.rotation.y = Math.PI / 6; base.position.y = BASE_Y / 2; base.castShadow = base.receiveShadow = true; rig.add(base);

    for (let k = 0; k < 6; k++) {
      const a = k * Math.PI / 3;
      const pivot = new THREE.Group(); pivot.rotation.order = 'YXZ';
      pivot.position.set(r * Math.sin(a), BASE_Y * 0.5, r * Math.cos(a)); pivot.rotation.y = a;
      const printed = new THREE.MeshStandardMaterial({ map: canvasTex(PANEL_W, PANEL_H, panelDrawers[k]), roughness: .85 });
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(R * 1.02, H, T), [kraftMat, kraftMat, kraftMat, kraftMat, printed, innerMat]);
      mesh.position.set(0, H / 2, -T / 2); mesh.castShadow = mesh.receiveShadow = true;
      pivot.add(mesh); rig.add(pivot); panels.push(pivot);
    }

    lid = new THREE.Group(); lid.position.y = BASE_Y * 0.5 + H + 0.05; rig.add(lid);
    const lidMesh = new THREE.Mesh(new THREE.CylinderGeometry(R * 1.06, R * 1.06, 0.22, 6), [kraftMat, new THREE.MeshStandardMaterial({ map: lidTopTex(), roughness: .85 }), innerMat]);
    lidMesh.rotation.y = Math.PI / 6; lidMesh.castShadow = true; lid.add(lidMesh);
    seam = new THREE.Mesh(new THREE.CylinderGeometry(R * 1.075, R * 1.075, 0.035, 6, 1, true),
      new THREE.MeshStandardMaterial({ color: 0xffe1e9, emissive: 0xff9a7a, emissiveIntensity: 1.6, transparent: true, side: THREE.DoubleSide }));
    seam.rotation.y = Math.PI / 6; seam.position.y = -0.1; lid.add(seam);
    tab = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.16, 0.03), new THREE.MeshStandardMaterial({ color: 0xee96ab, roughness: .6 }));
    tab.geometry.translate(0, -0.08, 0);
    tab.position.set(0, -0.06, R * 1.06 * Math.sqrt(3) / 2 + 0.02); lid.add(tab);
    lidHit = new THREE.Mesh(new THREE.CylinderGeometry(R * 1.3, R * 1.3, 0.7, 6), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
    lidHit.position.y = 0.02; lid.add(lidHit);

    innerLight = new THREE.PointLight(0xffc6d5, 0, 4, 1.6); innerLight.position.y = 0.9; rig.add(innerLight);
    bloom = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0xffe1e9, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false }));
    bloom.position.y = 1.05; bloom.renderOrder = 10; rig.add(bloom);

    // light rays behind the figure
    rays = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvasTex(512, 512, (ctx, w) => {
      ctx.translate(w / 2, w / 2);
      for (let i = 0; i < 18; i++) {
        ctx.rotate(Math.PI * 2 / 18);
        const g = ctx.createLinearGradient(0, 0, 0, -w / 2); g.addColorStop(0, 'rgba(255,240,225,.9)'); g.addColorStop(1, 'rgba(255,200,180,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(-26, -w / 2); ctx.lineTo(26, -w / 2); ctx.lineTo(6, 0); ctx.fill();
      }
    }), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    rays.position.set(0, 1.2, -0.6); rays.scale.setScalar(0.1); rig.add(rays);

    // confetti burst (hexagon-ish flakes)
    const N = 160, pos = new Float32Array(N * 3), col = new Float32Array(N * 3), vel = [];
    const palette = [0xC99A5B, 0xFF6B4A, 0xFFB4A2, 0xB8C7FF, 0xC8E6B0, 0xFFFFFF].map(c => new THREE.Color(c));
    for (let i = 0; i < N; i++) { const c = palette[i % palette.length]; col.set([c.r, c.g, c.b], i * 3); vel.push(new THREE.Vector3()); }
    const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); bg.setAttribute('color', new THREE.BufferAttribute(col, 3));
    burst = new THREE.Points(bg, new THREE.PointsMaterial({ size: 0.075, vertexColors: true, transparent: true, opacity: 0, depthWrite: false }));
    burst.userData.vel = vel; burst.frustumCulled = false; rig.add(burst);
  }

  /* ----- figurine + accessories ----- */
  function buildFigureHolder() {
    figGroup = new THREE.Group(); figGroup.position.y = BASE_Y; figGroup.visible = false; rig.add(figGroup);
    // accessories
    const plane = (tex, w, h, back = 0xf6efe2) => {
      const g = new THREE.BoxGeometry(w, h, 0.02);
      const edge = new THREE.MeshStandardMaterial({ color: back, roughness: .6 });
      const m = new THREE.Mesh(g, [edge, edge, edge, edge, new THREE.MeshStandardMaterial({ map: tex, roughness: .55, transparent: true }), edge]);
      m.castShadow = true; return m;
    };
    const flat = (tex, w, h) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: .5, side: THREE.DoubleSide }));
    const card = plane(wireframeTex(), 0.72, 0.54);
    const note1 = plane(stickyTex('#F5C8D2'), 0.3, 0.3, 0xf5c8d2), note2 = plane(stickyTex('#F6EFE2', 2), 0.3, 0.3);
    const browser = plane(browserTex(), 0.86, 0.59);
    const cursor = flat(cursorTex(), 0.42, 0.42);
    const heart = new THREE.Sprite(new THREE.SpriteMaterial({ map: heartTex(), transparent: true }));
    heart.scale.set(0.3, 0.3, 1);
    const pad = controller();

    const mk = (id, items) => { const g = new THREE.Group(); items.forEach(([o, pos, rotY = 0, rotZ = 0]) => { o = o.clone ? o.clone() : o; o.position.set(...pos); o.rotation.y = rotY; o.rotation.z = rotZ; o.userData.base = pos[1]; g.add(o); }); g.visible = false; rig.add(g); accessories[id] = g; };
    mk('ui', [[card, [1.05, 1.55, 0.1], -0.35, 0.06], [note1, [-0.95, 1.25, 0.25], 0.3, 0.12], [note2, [-1.1, 0.88, 0.1], 0.35, -0.1]]);
    mk('web', [[browser, [1.1, 1.45, 0.05], -0.35, -0.04], [cursor, [-0.95, 1.2, 0.3], 0.3, 0.2]]);
    mk('game', [[pad, [1.0, 1.1, 0.35], -0.5, 0.15], [heart, [-0.75, 2.05, 0.2]]]);
    mk('secret', [[card, [1.15, 1.75, 0], -0.35, 0.06], [browser, [-1.2, 1.5, 0], 0.35, -0.04], [pad, [1.0, 0.75, 0.4], -0.5, 0.15], [heart, [-0.7, 2.25, 0.3]]]);

    // sparkles (secret)
    const n = 60, pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, rr = 0.8 + Math.random() * 0.8; pos.set([Math.cos(a) * rr, 0.3 + Math.random() * 2.1, Math.sin(a) * rr], i * 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    sparkles = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.07, map: glowTex(), color: 0xfff3f7, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    sparkles.visible = false; accessories.secret.add(sparkles);
  }
  function controller() {
    const g = new THREE.Group(), ink = new THREE.MeshStandardMaterial({ color: 0x1c1c1a, roughness: .45 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.22, 0.14), ink); g.add(body);
    [-0.25, 0.25].forEach(x => { const c = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.12, 6, 16), ink); c.position.set(x, -0.06, 0); c.rotation.z = x > 0 ? 0.5 : -0.5; g.add(c); });
    const pink = new THREE.MeshStandardMaterial({ color: 0xee96ab, roughness: .4 }), cream = new THREE.MeshStandardMaterial({ color: 0xf6efe2, roughness: .5 });
    [[0.17, 0.04], [0.25, -0.02]].forEach(([x, y]) => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), pink); b.position.set(x, y, 0.08); g.add(b); });
    const d1 = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.035, 0.03), cream), d2 = d1.clone(); d2.rotation.z = Math.PI / 2;
    [d1, d2].forEach(d => { d.position.set(-0.19, 0.01, 0.08); g.add(d); });
    g.traverse(o => { o.castShadow = true; }); g.scale.setScalar(1.15);
    return g;
  }
  // ---- models: one per edition, cached, with fallback to the default figurine ----
  const modelCache = {};
  function loadGLB(url) {
    return new Promise(res => {
      const ok = gltf => res(gltf.scene), fail = err => { console.warn('Model not loaded:', url, err && err.message ? err.message : ''); res(null); };
      if (url.endsWith('.b64.txt')) {
        fetch(url).then(r => { if (!r.ok) throw new Error(r.status); return r.text(); }).then(t => {
          const bin = Uint8Array.from(atob(t.trim()), c => c.charCodeAt(0)).buffer;
          new GLTFLoader().parse(bin, '', ok, fail);
        }).catch(fail);
      } else new GLTFLoader().load(url, ok, undefined, fail);
    });
  }
  function prepModel(obj) {
    const box = new THREE.Box3().setFromObject(obj), size = box.getSize(new THREE.Vector3());
    const s = FIG_H / size.y; obj.scale.setScalar(s);
    const c = box.getCenter(new THREE.Vector3());
    obj.position.set(-c.x * s, -box.min.y * s, -c.z * s);
    obj.traverse(o => {
      if (!o.isMesh) return;
      o.castShadow = true; o.receiveShadow = true;
      const m = o.material; m.envMapIntensity = 0.7;
      o.userData.normalMat = m;
      // Golden Edition: solid polished gold. The colour texture is dropped so dark clothes don't go black; the normal map keeps the detail.
      o.userData.secretMat = new THREE.MeshPhysicalMaterial({
        normalMap: m.normalMap, color: 0xF2B544, roughness: 0.26, metalness: 1, envMapIntensity: 1.25,
        clearcoat: 0.5, clearcoatRoughness: 0.18,
      });
    });
    return obj;
  }
  function getModel(url) {
    if (!modelCache[url]) modelCache[url] = loadGLB(url).then(o => (o ? prepModel(o) : null));
    return modelCache[url];
  }
  async function modelFor(v) {
    const url = (CONFIG.MODELS && CONFIG.MODELS[v.id]) || CONFIG.MODEL_URL;
    return (await getModel(url)) || (await getModel(CONFIG.MODEL_URL));
  }
  let figReadyP = Promise.resolve();
  function loadFigure() {
    applyVariant();
    figReadyP.then(() => { figReadyResolve(); });
    // warm up the other editions in the background
    setTimeout(() => VARIANTS.forEach(v => modelFor(v)), 2500);
  }
  function applyVariant() {
    Object.entries(accessories).forEach(([id, g]) => { g.visible = false; g.userData.on = id === S.variant.id; });
    sparkles.visible = S.variant.id === 'secret';
    const v = S.variant;
    figReadyP = modelFor(v).then(obj => {
      if (S.variant !== v || !obj) return;
      if (fig && fig !== obj) figGroup.remove(fig);
      fig = obj; if (!fig.parent) figGroup.add(fig);
      fig.traverse(o => { if (o.isMesh) o.material = v.id === 'secret' ? o.userData.secretMat : o.userData.normalMat; });
    });
    return figReadyP;
  }

  /* ----- layout ----- */
  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight; vw = w; vh = h;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  function framing(open) {
    const m = isMobile(), narrow = camera.aspect < 0.8;
    if (!open) return m ? { d: 9.2, ty: 0.55 } : { d: 6.4, ty: 0.85 };
    if (m || narrow) return { d: 12.5, ty: -0.55 };
    return { d: 11.2, ty: 1.0 };
  }

  function fireBurst(t) {
    burstT = t; shake = 0.12;
    const pa = burst.geometry.attributes.position, vel = burst.userData.vel;
    for (let i = 0; i < vel.length; i++) {
      pa.array.set([(Math.random() - .5) * .3, 1.0 + Math.random() * .3, (Math.random() - .5) * .3], i * 3);
      const a = Math.random() * Math.PI * 2, sp = 0.03 + Math.random() * 0.06;
      vel[i].set(Math.cos(a) * sp, 0.06 + Math.random() * 0.08, Math.sin(a) * sp);
    }
    pa.needsUpdate = true;
    const fl = $('[data-flash]'); if (fl) { fl.classList.remove('is-on'); void fl.offsetWidth; fl.classList.add('is-on'); }
    if (navigator.vibrate) navigator.vibrate([10, 30, 20]);
  }

  /* ----- render ----- */
  function loop(now) {
    if (!visible && !dragging && !activeTween) return;
    const t = now / 1000, p = S.p, pc = clamp(p);
    const s1 = clamp(p / 0.3), s2 = clamp((p - 0.3) / 0.3), s3 = clamp((p - 0.6) / 0.4);

    // rotation (drag + inertia + home)
    if (!dragging) {
      rot.ty += rot.vy; rot.vy *= 0.92;
    }
    if (p > 0.02 && S.state !== 'open') rot.tx += (0 - rot.tx) * 0.1;
    rot.y += (rot.ty - rot.y) * 0.18; rot.x += (rot.tx - rot.x) * 0.18;
    rig.rotation.y = rot.y; rig.rotation.x = rot.x;

    // closed idle breathing / squash on negative overshoot
    const breathe = S.state === 'closed' && !dragging && !REDUCED ? Math.sin(t * 2.6) * 0.008 : 0;
    const squash = p < 0 ? p * 0.5 : 0;
    rig.scale.set(1 - squash * 0.4 + breathe, 1 + squash + breathe, 1 - squash * 0.4 + breathe);

    // lid
    hoverLid += (hoverLidT - hoverLid) * 0.15;
    const lidBase = BASE_Y * 0.5 + H + 0.05;
    const l1 = E.outQuart(s1), l2 = E.inOutSine(s2);
    lid.position.y = lidBase + l1 * 0.32 + hoverLid * 0.04 + Math.pow(s2, 1.8) * 5.2;
    lid.rotation.x = -l1 * 0.12 - l2 * 1.15; lid.rotation.z = l2 * 0.6;
    lid.position.z = -l2 * 0.7; lid.position.x = l2 * 0.25;
    lid.visible = s2 < 0.999;
    tab.rotation.x = S.state === 'closed' && !REDUCED ? Math.sin(t * 6) * 0.18 * (Math.sin(t * 0.9) > 0.6 ? 1 : 0) : 0;
    seam.material.emissiveIntensity = (1.4 + Math.sin(t * 3) * 0.3 * (S.state === 'closed' ? 1 : 0) + s1 * 4 + hoverLid * 1.5) * (1 - s2);
    seam.material.opacity = 1 - s2;
    innerLight.intensity = (s1 * 9 + s2 * 6) * (1 - s3 * 0.85);

    // panels
    panels.forEach((pv, k) => {
      const tt = clamp((s2 - k * 0.045) / 0.78);
      pv.rotation.x = (Math.PI / 2) * E.outBack(tt, 0.9);
    });

    // bloom
    const bl = Math.pow(s2, 2) * (1 - Math.pow(s3, 0.8));
    bloom.material.opacity = bl * 0.95; bloom.scale.setScalar(1 + s2 * 2.6 + s3 * 0.6);

    // reveal burst: fires once when the box passes the open threshold
    if (prevP < 0.6 && p >= 0.6 && S.state !== 'reboxing' && !REDUCED) fireBurst(t);
    prevP = p;
    // anticipation: the box rattles harder as you pull past 25%
    const rattle = S.state !== 'open' && p > 0.25 && p < 0.6 && dragging ? (p - 0.25) * 0.08 : 0;
    if (rattle) { rig.position.x = (Math.random() - .5) * rattle; rig.rotation.z = (Math.random() - .5) * rattle * 0.6; } else { rig.position.x *= 0.8; rig.rotation.z *= 0.8; }
    if (burstT >= 0) {
      const k = t - burstT;
      const pa = burst.geometry.attributes.position, vel = burst.userData.vel;
      for (let i = 0; i < vel.length; i++) { vel[i].y -= 0.0032; vel[i].multiplyScalar(0.985); pa.array[i * 3] += vel[i].x; pa.array[i * 3 + 1] += vel[i].y; pa.array[i * 3 + 2] += vel[i].z; }
      pa.needsUpdate = true;
      burst.material.opacity = clamp(1.6 - k * 0.7);
      rays.material.opacity = clamp(1 - k / 2.2) * 0.85;
      rays.scale.setScalar(1 + E.outCubic(clamp(k / 0.6)) * 4.2); rays.material.rotation = k * 0.35;
      if (k > 2.6) { burstT = -1; burst.material.opacity = 0; rays.material.opacity = 0; }
    }
    shake *= 0.86;

    // figurine reveal
    figGroup.visible = pc > 0.6 && !!fig;
    if (figGroup.visible) {
      const k = E.outBack(s3, 1.35);
      figGroup.scale.setScalar(Math.max(0.001, 0.6 + 0.4 * k));
      figGroup.position.y = BASE_Y - 0.35 * (1 - E.outQuart(s3)) + Math.sin(Math.PI * clamp(s3 * 1.25)) * 0.28;
      figGroup.rotation.y = Math.PI * 1.2 * (1 - E.outQuart(clamp(s3 * 1.15)));
    }
    // accessories
    Object.values(accessories).forEach(g => {
      const on = g.userData.on && s3 > 0.55;
      g.visible = on;
      if (on) {
        const a = E.outBack(clamp((s3 - 0.55) / 0.45), 2);
        g.scale.setScalar(Math.max(0.001, a));
        g.children.forEach((c, i) => { if (c.userData.base !== undefined) c.position.y = c.userData.base + (REDUCED ? 0 : Math.sin(t * 1.6 + i * 1.3) * 0.05); if (c.isSprite) return; if (c.isPoints) c.rotation.y = t * 0.4; });
      }
    });

    // camera
    const fc = framing(false), fo = framing(true), kc = E.inOutSine(clamp((p - 0.2) / 0.8));
    const d = lerp(fc.d, fo.d, kc), ty = lerp(fc.ty, fo.ty, kc);
    camera.position.set((Math.random() - .5) * shake, ty + d * 0.2 + (Math.random() - .5) * shake, d - shake * 2); camera.lookAt(0, ty, 0);
    if (!isMobile() && camera.aspect > 1.1) camera.setViewOffset(vw, vh, -vw * 0.16 * kc, 0, vw, vh);
    else if (camera.view && camera.view.enabled) camera.clearViewOffset();

    renderer.render(scene, camera);
  }

  /* ----- state transitions ----- */
  function setP(v) { S.p = v; }
  function runTween(to, dur, ease, done) { activeTween && activeTween.kill(); activeTween = tween(S, 'p', to, dur, ease, () => { activeTween = null; done && done(); }); }
  function springClose() { S.state = 'closed'; runTween(0, 0.8, t => E.outBack(t, 1.4)); }
  async function complete() {
    if (S.state === 'opening' || S.state === 'open') return;
    S.state = 'opening'; hint(false);
    // always reveal facing the viewer
    rot.ty = Math.round(rot.ty / (Math.PI * 2)) * Math.PI * 2; rot.vy = 0; rot.tx = 0;
    // wait for the figurine first (holding the lid just lifted), then play the whole reveal as one continuous motion
    let ready = false; const readyP = Promise.all([figReady, figReadyP]).then(() => (ready = true));
    await Promise.resolve();
    if (!ready) {
      runTween(Math.max(S.p, 0.22), 0.5, E.outCubic);
      const slow = setTimeout(() => { loader.firstElementChild.textContent = 'Loading the figurine…'; loader.classList.remove('is-done'); }, 250);
      await readyP; clearTimeout(slow); loader.classList.add('is-done');
    }
    const from = S.p, dur = REDUCED ? 0.01 : 1.1 + 1.3 * (1 - from);
    runTween(1, dur, from > 0.15 ? E.outQuart : E.inOutQuart, () => {
      S.state = 'open'; store.set('yovel.last', S.variant.id);
      canvas.setAttribute('aria-label', `Opened box showing a 3D figurine of Yovel, ${S.variant.name} edition`);
      cb.onReveal(S.variant, false);
    });
    if (navigator.vibrate) navigator.vibrate(12);
  }
  function rebox() {
    if (S.state !== 'open') return;
    S.state = 'reboxing';
    runTween(0, REDUCED ? 0.01 : 1.2, E.inOutCubic, () => {
      S.variant = pickVariant(S.variant.id); applyVariant();
      rot.ty = Math.round(rot.ty / (Math.PI * 2)) * Math.PI * 2 - 0.45;
      S.state = 'closed'; lastInteract = 0; hint(true);
      canvas.setAttribute('aria-label', 'A closed hexagonal cardboard box with Yovel\'s name on it');
      cb.onReboxed();
    });
  }
  function hint(on) { const h = $('[data-hint]'); if (!h) return; h.style.display = on ? '' : 'none'; }

  /* ----- input ----- */
  function setNDC(e) { const b = stage.getBoundingClientRect(); ndc.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1); return b; }
  function hitLid() { ray.setFromCamera(ndc, camera); return ray.intersectObjects([lidHit, tab], false).length > 0; }
  function hitBox() { ray.setFromCamera(ndc, camera); return ray.intersectObject(rig, true).length > 0; }
  function bindInput() {
    stage.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      const b = setNDC(e); lastInteract = performance.now();
      const canOpen = S.state === 'closed' && !activeTween;
      if (canOpen && hitLid()) { dragging = { mode: 'open', y0: e.clientY, p0: S.p, h: b.height }; }
      else { dragging = { mode: 'rotate', x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, canSwitch: canOpen, h: b.height }; }
      stage.setPointerCapture(e.pointerId);
      Cursor.set(dragging.mode === 'open' ? '↑ pull' : 'spin', true);
    });
    stage.addEventListener('pointermove', e => {
      mouse.x = (e.clientX / innerWidth) * 2 - 1; mouse.y = (e.clientY / innerHeight) * 2 - 1;
      if (!dragging) {
        if (!camera || e.pointerType !== 'mouse') return;
        setNDC(e); const l = S.state === 'closed' && hitLid(); hoverLidT = l ? 1 : 0;
        Cursor.set(l ? '↑ pull' : hitBox() ? 'spin' : '', false);
        return;
      }
      lastInteract = performance.now();
      if (e.buttons === 0 || e.clientY <= 2) { endDrag(e); return; }
      if (dragging.mode === 'rotate' && dragging.canSwitch) {
        const dx = e.clientX - dragging.x0, dy = e.clientY - dragging.y0;
        if (dy < -14 && Math.abs(dy) > Math.abs(dx) * 1.4) { dragging = { mode: 'open', y0: e.clientY + 14, p0: S.p, h: dragging.h }; Cursor.set('↑ pull', true); }
      }
      if (dragging.mode === 'open') {
        setP(clamp(dragging.p0 + (dragging.y0 - e.clientY) / (dragging.h * 0.42), 0, 0.98));
        hint(S.p < 0.06);
      } else {
        const dx = e.clientX - dragging.x, dy = e.clientY - dragging.y;
        dragging.x = e.clientX; dragging.y = e.clientY;
        rot.ty += dx * 0.009; rot.vy = dx * 0.009;
        rot.tx = clamp(rot.tx + dy * 0.004, -0.3, 0.3);
      }
    });
    const end = e => endDrag(e);
    function endDrag(e) {
      if (!dragging) return;
      const d = dragging; dragging = null; lastInteract = performance.now();
      try { stage.releasePointerCapture(e.pointerId); } catch { /* noop */ }
      Cursor.set('', false);
      if (d.mode === 'open') {
        if (S.p >= CONFIG.OPEN_THRESHOLD) complete();
        else if (S.p < 0.01 && Math.abs(e.clientY - d.y0) < 4) { runTween(0.12, 0.18, E.outCubic, () => springClose()); } // tap = nudge
        else springClose();
        if (S.p < CONFIG.OPEN_THRESHOLD) hint(true);
      }
    }
    stage.addEventListener('pointerup', end); stage.addEventListener('pointercancel', end);
    stage.addEventListener('lostpointercapture', end); addEventListener('pointerup', end); addEventListener('blur', () => end({ pointerId: -1, clientY: 0 }));
    document.addEventListener('mouseleave', () => end({ pointerId: -1, clientY: 0 }));
    stage.addEventListener('pointerleave', () => { hoverLidT = 0; if (!dragging) Cursor.set('', false); });

    // keyboard
    stage.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (S.state === 'closed') complete(); else if (S.state === 'open') cb.onSkip(); }
      if (e.key === 'ArrowLeft') { rot.ty -= Math.PI / 12; lastInteract = performance.now(); }
      if (e.key === 'ArrowRight') { rot.ty += Math.PI / 12; lastInteract = performance.now(); }
      if (e.key === 'ArrowUp' && S.state === 'closed') { rot.tx = clamp(rot.tx - 0.1, -0.26, 0.26); lastInteract = performance.now(); }
      if (e.key === 'ArrowDown' && S.state === 'closed') { rot.tx = clamp(rot.tx + 0.1, -0.26, 0.26); lastInteract = performance.now(); }
    });
    stage.addEventListener('dblclick', () => { rot.ty = S.state === 'open' ? 0 : -0.45; rot.tx = 0.06; rot.vy = 0; });

    // wheel-to-open while closed (desktop fallback)
    let wheelTimer;
    addEventListener('wheel', e => {
      if (!document.documentElement.classList.contains('is-closed') || S.state !== 'closed' || activeTween) return;
      setP(clamp(S.p + Math.max(-60, Math.min(60, e.deltaY)) * 0.0022, 0, 0.98)); hint(S.p < 0.06);
      clearTimeout(wheelTimer);
      if (S.p >= CONFIG.OPEN_THRESHOLD) complete();
      else wheelTimer = setTimeout(() => { if (S.state === 'closed' && S.p > 0) springClose(); }, 220);
    }, { passive: true });
  }

  return {
    S, init, complete, rebox, on(ev, fn) { cb[ev] = fn; },
    openInstant() { if (S.state === 'closed') complete(); },
  };
})();

/* ==========================================================
   CURSOR
   ========================================================== */
const Cursor = (() => {
  const el = $('.cursor'), dot = $('.cursor__dot'), ring = $('.cursor__ring'), label = $('.cursor__label');
  const pos = { x: innerWidth / 2, y: innerHeight / 2 }, rp = { ...pos };
  let locked = false;
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; pos.x = e.clientX; pos.y = e.clientY; });
  (function f() { rp.x += (pos.x - rp.x) * 0.2; rp.y += (pos.y - rp.y) * 0.2;
    dot.style.transform = `translate(${pos.x}px,${pos.y}px) translate(-50%,-50%)`;
    ring.style.transform = `translate(${rp.x}px,${rp.y}px) translate(-50%,-50%)`; requestAnimationFrame(f); })();
  document.addEventListener('pointerover', e => { if (locked) return; const a = e.target.closest('a,button,[data-tilt]'); el.classList.toggle('is-link', !!a && !e.target.closest('[data-stage]')); });
  return {
    set(text, lock) { if (lock !== undefined) locked = lock; label.textContent = text; el.classList.toggle('is-label', !!text); if (text) el.classList.remove('is-link'); },
  };
})();

/* ==========================================================
   TEXT SPLITTING
   ========================================================== */
function splitChars(el) {
  if (!el || el.dataset.splitDone) return [];
  const chars = [];
  const walk = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span'); w.className = 'w';
          [...part].forEach(c => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = c; w.appendChild(s); chars.push(s); });
          frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
  };
  walk(el); el.dataset.splitDone = '1';
  return chars;
}

/* ==========================================================
   HERO UI: reveal announcement + intro
   ========================================================== */
const HeroUI = (() => {
  const reveal = $('[data-reveal]'), live = $('[data-live]');
  let introDone = false, skipFn = null, announceTl = null;

  function fillCard(v) {
    $('[data-pull-name]').textContent = v.name;
    const r = $('[data-pull-rarity]'); r.textContent = v.rarity;
    r.className = 'rarity' + (v.rarity === 'Rare' ? ' is-rare' : v.id === 'secret' ? ' is-secret' : '');
    $('[data-pull-count]').textContent = `${Collection.count()} / 4 found`;
    const th = $('[data-pull-thumb]'); th.innerHTML = `<img class="cslot__fig--${v.id}" src="assets/img/${FIG_FRONT[v.id]}.webp" alt="" />`; th.style.background = v.tint; th.classList.toggle('is-secret', v.id === 'secret');
    $('[data-ability-line]').textContent = 'Focus: ' + v.ability;
  }

  function announce(v, instant) {
    const dupe = Collection.add(v.id);
    renderSlots(); fillCard(v);
    live.textContent = `You unboxed the ${v.name} figurine, ${v.edition}. ${Collection.count()} of 4 editions found.`;
    if (Collection.count() === 4 && !dupe) setTimeout(() => { toast('You found all four editions. Thanks for exploring!'); confetti(); }, 1600);
    if (instant || REDUCED || !hasGSAP) { settle(true); return; }

    $('[data-r-name]').textContent = v.name;
    $('[data-r-edition]').textContent = v.edition;
    const stamp = $('[data-r-stamp]');
    stamp.textContent = v.id === 'secret' ? '✦ Secret · 6%' : v.rarity;
    stamp.className = 'reveal__stamp' + (v.rarity === 'Rare' ? ' is-rare' : v.id === 'secret' ? ' is-secret' : '');
    $('[data-r-ability]').textContent = 'Focus: ' + v.ability;
    $('[data-r-count]').textContent = `Editions found: ${Collection.count()} / 4`;
    $('[data-r-dupe]').hidden = !dupe;
    reveal.classList.toggle('is-secret', v.id === 'secret');
    const nameEl = $('[data-r-name]'); delete nameEl.dataset.splitDone;
    const chars = splitChars(nameEl);
    confetti(v.id === 'secret' ? 160 : v.rarity === 'Rare' ? 90 : 50, .38);

    gsap.set(reveal, { visibility: 'visible', x: 0, y: 0, scale: 1, opacity: 1 });
    announceTl = gsap.timeline({ onComplete: () => settle(false) })
      .from('[data-r-label]', { opacity: 0, letterSpacing: '1em', duration: .3, ease: 'power3.out' })
      .from(chars, { yPercent: 110, opacity: 0, duration: .4, stagger: .015, ease: 'back.out(1.6)' }, .08)
      .from('[data-r-edition]', { opacity: 0, y: 10, duration: .25 }, .3)
      .from(stamp, { scale: 1.8, rotate: 12, opacity: 0, duration: .3, ease: 'back.out(2.5)' }, .38)
      .from(['[data-r-ability]', '[data-r-count]', '[data-r-dupe]'], { opacity: 0, y: 8, stagger: .05, duration: .25 }, .45)
      .to({}, { duration: 1.1 });
    skipFn = () => { if (announceTl) { announceTl.progress(1); } };
    addEventListener('keydown', onSkipKey); reveal.style.pointerEvents = 'none';
    $('.hero').addEventListener('click', onSkipClick, { once: true });
  }
  const onSkipKey = e => { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') skipFn && skipFn(); };
  const onSkipClick = e => { if (!e.target.closest('a,button')) skipFn && skipFn(); };

  function settle(instant) {
    removeEventListener('keydown', onSkipKey); skipFn = null; announceTl = null;
    const card = $('[data-card-pull]');
    if (!instant && hasGSAP) {
      const rr = reveal.getBoundingClientRect(), cr = card.getBoundingClientRect();
      const dx = cr.left + cr.width / 2 - (rr.left + rr.width / 2), dy = cr.top + cr.height / 2 - (rr.top + rr.height / 2);
      gsap.to(reveal, { x: dx, y: dy, scale: .2, opacity: 0, duration: .45, ease: 'power3.in', onComplete: () => gsap.set(reveal, { visibility: 'hidden' }) });
      if (introDone) gsap.fromTo(card, { scale: 1 }, { scale: 1.06, duration: .2, yoyo: true, repeat: 1, delay: .6, ease: 'power2.out' });
    } else { reveal.style.visibility = 'hidden'; }
    if (!introDone) intro(instant);
  }

  function intro(instant) {
    introDone = true;
    document.documentElement.classList.remove('is-closed');
    App.unlock();
    const els = ['[data-nav]', '[data-hero-copy]', '[data-card-status]', '[data-card-pull]'];
    if (instant || REDUCED || !hasGSAP) { els.forEach(s => ($(s).style.visibility = 'visible')); return; }
    const chars = splitChars($('[data-headline]'));
    const tl = gsap.timeline({ delay: .05 });
    tl.set(els, { visibility: 'visible' })
      .from('[data-nav]', { yPercent: -60, opacity: 0, duration: .6, ease: 'power3.out' }, 0)
      .from('[data-hero-copy] .chip', { opacity: 0, y: 10, duration: .4 }, .1)
      .from(chars, { yPercent: 110, duration: .5, stagger: .012, ease: 'power3.out' }, .1)
      .to('[data-headline] em', { scaleX: 1.08, skewX: -6, duration: .18, yoyo: true, repeat: 1, ease: 'power2.inOut' }, .9)
      .from(['.hero__sub', '.hero__ability'], { opacity: 0, y: 14, stagger: .08, duration: .5 }, .6)
      .from('[data-hero-copy] .hero__ctas', { y: 24, scale: .8, opacity: 0, duration: .7, ease: 'back.out(2)' }, .55)
      .add(() => $('.hero-cta') && $('.hero-cta').classList.add('is-ready'), 1.2)
      .from('[data-card-status]', { x: 40, opacity: 0, filter: 'blur(12px)', duration: .8, ease: 'power3.out' }, .85)
      .from('[data-card-pull]', { x: 40, opacity: 0, filter: 'blur(12px)', duration: .8, ease: 'power3.out' }, .95)
      .add(() => {
        gsap.to('[data-card-status]', { y: 6, duration: 3.5, yoyo: true, repeat: -1, ease: 'sine.inOut' });
        gsap.to('[data-card-pull]', { y: -6, duration: 4.2, yoyo: true, repeat: -1, ease: 'sine.inOut' });
      });
  }
  return { announce, skip: () => skipFn && skipFn(), fillCard };
})();

/* ==========================================================
   APP: scroll, sections
   ========================================================== */
const App = {
  lenis: null,
  unlock() { this.lenis && this.lenis.start(); window.ScrollTrigger && setTimeout(() => ScrollTrigger.refresh(), 50); },
  initScroll() {
    if (window.Lenis && !REDUCED) {
      this.lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
      if (hasGSAP) { gsap.ticker.add(t => this.lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
      else { const raf = t => { this.lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
      if (window.ScrollTrigger) this.lenis.on('scroll', ScrollTrigger.update);
      this.lenis.stop();
    }
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const id = a.getAttribute('href'); if (id.length < 2 || a.dataset.link) return;
      const t = $(id); if (!t) return; e.preventDefault();
      if (a.hasAttribute('data-skip')) { Hero.openInstant(); }
      if (this.lenis) this.lenis.scrollTo(t, { offset: -20, duration: 1.2, force: true }); else t.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth' });
    }));
  },
};

function buildSpecs() {
  $('[data-specs]').innerHTML = SPECS.map(s => `<div class="spec"><dt>${s.label}</dt><dd><span ${typeof s.value === 'number' ? `data-count="${s.value}" data-pad="${s.pad || 0}"` : ''}>${typeof s.value === 'number' ? String(0).padStart(s.pad || 0, '0') : s.value}</span><small>${s.note || ''}</small></dd></div>`).join('');
}
const MOCKS = {
  nba: `<div class="mock mock--phone mock--nba" dir="rtl">
      <div class="m-top"><span class="m-live"><i></i>LIVE</span><span class="m-title">פנטזי 26</span></div>
      <div class="m-score"><b data-tick>102</b><span>:</span><b>98</b></div>
      <ul class="m-rows">${['#FF6B4A', '#B8C7FF', '#C8E6B0', '#FFB4A2'].map((c, i) => `<li style="--d:${i * .12}s;--c:${c}"><span class="m-av"></span><span class="m-name"><i></i><i></i></span><span class="m-pts"><i style="--w:${[78, 54, 66, 40][i]}%"></i></span></li>`).join('')}</ul>
      <div class="m-tabbar"><i class="on"></i><i></i><i></i><i></i></div>
    </div>`,
  pet: `<div class="mock mock--phone mock--pet">
      <div class="m-head"><span class="m-paw"><i></i><i></i><i></i><i></i><b></b></span><span class="m-search"></span></div>
      <div class="m-grid">${[0, 1, 2, 3].map(i => `<div class="m-tile" style="--d:${i * .15}s"><span></span><i></i><i></i></div>`).join('')}</div>
      <button class="m-cart" tabindex="-1" aria-hidden="true">Add to cart<span class="m-badge" data-cart>2</span></button>
    </div>`,
  site: `<div class="mock mock--browser">
      <div class="m-bar"><i></i><i></i><i></i><span></span></div>
      <div class="m-page">
        <div class="m-copy"><b></b><b></b><s></s><em>Get in touch</em></div>
        <div class="m-box"><span class="m-glow"></span><img class="m-fig" src="assets/img/figurine-web-front.webp" alt="" loading="lazy" /><span class="m-body"></span><span class="m-lid"></span></div>
      </div>
      <span class="m-cursor"></span>
    </div>`,
};
function buildWorks() {
  const stage = w => w.shots
    ? `<div class="shots">${w.shots.map((n, k) => `<figure class="shot shot--${k}"><img src="${IMG(n)}" alt="" loading="lazy" decoding="async" /></figure>`).join('')}</div>`
    : (MOCKS[w.id] || '');
  $('[data-works]').innerHTML = WORKS.map((w, i) => `
    <article class="pcard${w.shots ? ' pcard--shots' : ''}" style="--c:${w.color};--i:${i}">
      <div class="pcard__info">
        <div class="pcard__top"><span class="pcard__tab mono">Pack ${String(i + 1).padStart(2, '0')}</span><span class="pcard__status"><i></i>${w.status}</span></div>
        <h3 class="pcard__title">${w.title}</h3>
        <p class="pcard__type mono">${w.type} · ${w.role}</p>
        <p class="pcard__desc">${w.desc}</p>
        <ul class="pcard__tags">${w.tags.map((t, k) => `<li style="--k:${k}">${t}</li>`).join('')}</ul>
        ${w.case ? `<button type="button" class="pcard__cta" data-case="${w.case}"><span>Read case study</span><b aria-hidden="true">→</b></button>${w.link ? `<a class="pcard__try" href="${w.link}">${w.cta || 'Try it'} <span aria-hidden="true">→</span></a>` : ''}`
          : w.link ? `<a class="pcard__cta" href="${w.link}"><span>${w.cta || 'View project'}</span><b aria-hidden="true">→</b></a>` : '<span class="pcard__soon">Full case study coming soon</span>'}
      </div>
      <div class="pcard__stage"${w.case ? ` data-case="${w.case}" role="button" tabindex="-1" aria-hidden="true"` : ' aria-hidden="true"'}>${stage(w)}</div>
    </article>`).join('');
  const more = $('[data-more]');
  if (more) more.innerHTML = MORE_WORK.map((m, i) => `
    <li style="--c:${m.c};--i:${i}">
      <button type="button" class="more-card${m.img ? '' : ' more-card--game'}" ${m.case ? `data-case="${m.case}"` : `data-launch-app="${m.launch}"`}>
        <span class="more-card__img">${m.img ? `<img src="${IMG(m.img)}" alt="" loading="lazy" decoding="async" />` : `<span class="more-card__play" aria-hidden="true">▶</span>`}</span>
        <span class="more-card__txt"><b>${m.title}</b><small>${m.note}</small></span>
        <span class="more-card__go" aria-hidden="true">${m.case ? '→' : '▶'}</span>
      </button>
    </li>`).join('');
  $$('[data-launch-app]').forEach(b => b.addEventListener('click', () => {
    const btn = $(`[data-launch="${b.dataset.launchApp}"]`); if (btn) btn.click();
  }));
  // play the mockups only while visible
  const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('is-live', e.isIntersecting)), { threshold: .25 });
  $$('.pcard').forEach(c => io.observe(c));
  // spotlight + gentle tilt on hover
  $$('.pcard').forEach(c => {
    const mock = $('.mock, .shots', c);
    c.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || REDUCED) return;
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
      if (mock) mock.style.transform = `perspective(900px) rotateY(${(x - .5) * 10}deg) rotateX(${(.5 - y) * 8}deg)`;
    });
    c.addEventListener('pointerleave', () => { if (mock) mock.style.transform = ''; });
  });
  // live counters in the mockups
  if (!REDUCED) {
    let sc = 102, cart = 2;
    setInterval(() => {
      const t = $('[data-tick]'); if (t && t.closest('.is-live')) { sc += Math.random() > .5 ? 2 : 3; if (sc > 130) sc = 102; t.textContent = sc; t.classList.remove('pop'); void t.offsetWidth; t.classList.add('pop'); }
    }, 2200);
    setInterval(() => {
      const b = $('[data-cart]'); if (b && b.closest('.is-live')) { cart = cart >= 9 ? 1 : cart + 1; b.textContent = cart; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }
    }, 2600);
  }
}

/* ---------------- CASE STUDY VIEWER ---------------- */
const CaseView = {
  el: null, last: null, fonts: new Set(),
  init() {
    const el = document.createElement('div');
    el.className = 'case'; el.hidden = true; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-labelledby', 'case-title'); el.setAttribute('data-lenis-prevent', '');
    document.body.append(el); this.el = el;
    document.addEventListener('click', e => {
      const t = e.target.closest('[data-case]'); if (!t || el.contains(t) && !t.matches('.case__next')) return;
      e.preventDefault(); this.open(t.dataset.case, t);
    });
    el.addEventListener('click', e => {
      if (e.target.closest('[data-case-close]')) return this.close();
      const z = e.target.closest('[data-zoom]'); if (z) return this.zoom(z);
      const tr = e.target.closest('[data-case-try]'); if (tr) { this.close(); setTimeout(() => { const b = $(`[data-launch="${tr.dataset.caseTry}"]`); if (b) b.click(); }, 260); }
    });
    el.addEventListener('scroll', () => { const p = el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight); el.style.setProperty('--prog', p); }, { passive: true });
    document.addEventListener('keydown', e => {
      if (el.hidden) return;
      if (e.key === 'Escape') { const lb = $('.case-zoom', el); if (lb) lb.remove(); else this.close(); }
      if (e.key === 'Tab') { const f = $$('button, a[href]', el).filter(x => x.offsetParent); if (!f.length) return; const a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
    });
    window.addEventListener('hashchange', () => this.fromHash());
    this.fromHash();
  },
  fromHash() { const m = location.hash.match(/^#case-([\w-]+)/); if (m && CASES[m[1]]) this.open(m[1]); else if (!this.el.hidden && !m) this.close(true); },
  loadFont(f) {
    if (!f || !f.google || this.fonts.has(f.google)) return; this.fonts.add(f.google);
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = `https://fonts.googleapis.com/css2?family=${f.google}&display=swap`; document.head.append(l);
  },
  img(n, alt, cls = '') { return `<img class="${cls}" src="${IMG(n)}" alt="${alt}" decoding="async" />`; },
  dev(n, cap, device, noCap) {
    return `<figure class="dev dev--${device}"><button type="button" class="dev__frame" data-zoom="${IMG(n)}" data-cap="${cap}" aria-label="Enlarge: ${cap}">${this.img(n, cap)}</button>${noCap ? '' : `<figcaption>${cap}</figcaption>`}</figure>`;
  },
  // keep case studies light: one sentence per paragraph, the visuals do the rest
  short(t, n = 1) { if (!t) return t; const parts = t.split(/(?<=[.!?])\s+(?=[A-Z"'(\u05D0-\u05EA])/); return parts.slice(0, n).join(' '); },
  head(b, i) { b = { ...b, p: this.short(b.p, 1) }; return `<header class="cs__head"><span class="cs__no mono">${String(i).padStart(2, '0')}</span><span class="cs__label mono">${b.label}</span></header>${b.h ? `<h3 class="cs__h">${b.h}</h3>` : ''}${b.p ? `<p class="cs__p">${b.p}</p>` : ''}`; },
  block(b, i, c) {
    const H = this.head(b, i);
    switch (b.t) {
      case 'lead': return `<section class="cs cs--lead">${this.head({ label: b.label }, i)}<h3 class="cs__h cs__h--xl">${b.h}</h3><p class="cs__p cs__p--lg">${this.short(b.p, 2)}</p></section>`;
      case 'duo': return `<section class="cs">${H}<div class="cs-duo">${b.items.map(x => `<article><h4>${x.h}</h4><p>${this.short(x.p)}</p></article>`).join('')}</div></section>`;
      case 'list': return `<section class="cs">${H}<ul class="cs-list cs-list--${b.kind}${b.cols ? ' cs-list--cols' : ''}">${b.items.map((x, k) => `<li style="--k:${k}"><i aria-hidden="true">${b.kind === 'bad' ? '✕' : '✓'}</i>${x}</li>`).join('')}</ul></section>`;
      case 'ps': return `<section class="cs">${H}<div class="cs-ps"><div class="cs-ps__th mono">Problem</div><div></div><div class="cs-ps__th mono">Solution</div>${b.rows.map(([a, s], k) => `<div class="cs-ps__a" style="--k:${k}">${a}</div><div class="cs-ps__arrow" aria-hidden="true">→</div><div class="cs-ps__b" style="--k:${k}">${s}</div>`).join('')}</div></section>`;
      case 'process': return `<section class="cs">${H}<ol class="cs-process">${b.steps.map(([h, p], k) => `<li style="--k:${k}"><span class="mono">${String(k + 1).padStart(2, '0')}</span><b>${h}</b><p>${p}</p></li>`).join('')}</ol></section>`;
      case 'features': return `<section class="cs">${H}<div class="cs-feats">${b.items.map(([h, p], k) => `<article style="--k:${k}"><span class="cs-feats__dot" aria-hidden="true"></span><h4>${h}</h4><p>${this.short(p)}</p></article>`).join('')}</div></section>`;
      case 'personas': return `<section class="cs">${H}<div class="cs-personas">${b.items.map(x => `
          <article class="persona">
            <header><span class="persona__av" aria-hidden="true">${x.name.split(' ').map(w => w[0]).join('')}</span><div><small class="mono">${x.role}</small><b>${x.name}</b><em>${x.meta}</em></div></header>
            <p class="persona__about">${this.short(x.about)}</p>
            ${x.problems ? `<div class="persona__cols"><div><h5>Frustrations</h5><ul>${x.problems.map(p => `<li>${p}</li>`).join('')}</ul></div><div><h5>Goals</h5><ul>${x.goals.map(p => `<li>${p}</li>`).join('')}</ul></div></div>` : ''}
          </article>`).join('')}</div></section>`;
      case 'flowmap': return `<section class="cs">${H}<div class="cs-flows">${b.flows.map(f => `
          <div class="fmap"><p class="fmap__name mono">${f.name}</p>
            <ol class="fmap__row">${f.steps.map((s, k) => `<li style="--k:${k}"><span>${s}</span></li>`).join('')}</ol>
            ${f.branches ? `<div class="fmap__branches">${f.branches.map(([n, st]) => `<div class="fmap__branch"><p class="fmap__bn">${n}</p><ol class="fmap__row fmap__row--sub">${st.map((s, k) => `<li style="--k:${k}"><span>${s}</span></li>`).join('')}</ol></div>`).join('')}</div>` : ''}
          </div>`).join('')}</div></section>`;
      case 'system': this.loadFont(b.font); return `<section class="cs">${H}
          <div class="cs-sys">
            <div class="swatches">${b.colors.map(([bg, n, hex], k) => `<button type="button" class="sw" style="--bg:${bg};--k:${k}" data-copy="${hex}" aria-label="Copy ${n} ${hex}"><span class="sw__chip"></span><b>${n}</b><small class="mono">${hex}</small></button>`).join('')}</div>
            ${b.font ? `<div class="typespec" style="--ff:${b.font.css.replace(/"/g, '&quot;')}"><span class="typespec__aa">Aa</span><div><b>${b.font.name}</b><small>${b.font.note}</small>
              <p class="typespec__abc">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz 0123456789</p>
              ${b.font.weights ? `<p class="typespec__w">${b.font.weights.map(w => `<span style="font-weight:${w}">${w}</span>`).join('')}</p>` : ''}</div></div>` : ''}
          </div>
          ${b.img ? `<figure class="cs-fig cs-fig--dark">${this.img(b.img, b.imgCap)}<figcaption>${b.imgCap}</figcaption></figure>` : ''}</section>`;
      case 'cards': return `<section class="cs cs--dark">${H}${b.groups.map(g => `<div class="cardrow"><p class="mono cardrow__n">${g.name}</p><div class="cardrow__fan">${g.imgs.map((n, k) => `<button type="button" class="gcard" style="--k:${k};--n:${g.imgs.length}" data-zoom="${IMG(n)}" data-cap="${g.name}">${this.img(n, g.name)}</button>`).join('')}</div></div>`).join('')}</section>`;
      case 'figure': return `<section class="cs">${H}<figure class="cs-fig${b.dark ? ' cs-fig--dark' : ''}"${b.tone ? ` style="background:${b.tone}"` : ''}><button type="button" class="cs-fig__btn" data-zoom="${IMG(b.img)}" data-cap="${b.h}">${this.img(b.img, b.h)}</button></figure></section>`;
      case 'screens': return `<section class="cs">${H}<div class="devs devs--${b.device}${b.items.length === 1 ? ' devs--one' : ''}">${b.items.map(([n, cap, d]) => this.dev(n, cap, d || b.device)).join('')}</div></section>`;
      case 'flow': return `<section class="cs">${H}<ol class="sflow sflow--${b.device}">${b.steps.map(([n, cap], k) => `<li style="--k:${k}"><span class="sflow__no mono">${k + 1}</span>${this.dev(n, cap, b.device)}</li>`).join('')}</ol></section>`;
      case 'callouts': {
        const half = Math.ceil(b.notes.length / 2), L = b.notes.slice(0, half), R = b.notes.slice(half);
        const note = ([h, p]) => `<li><b>${h}</b><span>${p}</span></li>`;
        return `<section class="cs">${H}<div class="callouts"><ul class="callouts__l">${L.map(note).join('')}</ul>${this.dev(b.img, b.h, 'phone', true)}<ul class="callouts__r">${R.map(note).join('')}</ul></div></section>`;
      }
      case 'feature': return `<section class="cs"><div class="feature"><div>${H}</div>${this.dev(b.img, b.h, 'phone', true)}</div></section>`;
      case 'live': return `<section class="cs cs--live">${H}${WZL.html()}</section>`;
      case 'try': return `<section class="cs"><div class="trybox">${H}<button type="button" class="pill pill--cta" data-case-try="${b.app}">Open it on the phone <span aria-hidden="true">→</span></button></div></section>`;
      case 'takeaways': return `<section class="cs">${H}<div class="takeaways">${b.items.map(([h, p], k) => `<article style="--k:${k}"><span class="mono">${String(k + 1).padStart(2, '0')}</span><h4>${h}</h4><p>${this.short(p)}</p></article>`).join('')}</div></section>`;
    }
    return '';
  },
  html(id) {
    const c = CASES[id], ids = Object.keys(CASES), next = ids[(ids.indexOf(id) + 1) % ids.length], n = CASES[next];
    return `
      <div class="case__bar"><span class="mono">Case study · ${c.title}</span><i class="case__prog" aria-hidden="true"></i><button type="button" class="case__x" data-case-close aria-label="Close case study"><span aria-hidden="true">✕</span><span class="case__esc mono">Esc</span></button></div>
      <article class="case__inner" style="--c:${c.color};--acc:${c.accent}">
        <header class="case__head">
          <div class="case__headtxt">
            <p class="mono case__kicker">${c.kicker}</p>
            <h2 class="case__title" id="case-title">${c.title}</h2>
            <p class="case__intro">${c.summary}</p>
          </div>
          <figure class="case__cover"><img src="${IMG(c.cover)}" alt="${c.title} cover" /></figure>
        </header>
        <dl class="case__facts">${c.facts.map(([k, v]) => `<div><dt class="mono">${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
        <div class="case__body">${c.blocks.map((b, i) => this.block(b, i + 1, c)).join('')}</div>
        <footer class="case__end">
          <button type="button" class="pill pill--ghost" data-case-close>Back to projects</button>
          <button type="button" class="case__next" data-case="${next}" style="--c:${n.color}"><small class="mono">Next case study</small><b>${n.title} →</b></button>
        </footer>
      </article>`;
  },
  zoom(btn) {
    const lb = document.createElement('div'); lb.className = 'case-zoom'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-label', btn.dataset.cap || 'Image');
    lb.innerHTML = `<img src="${btn.dataset.zoom}" alt="${btn.dataset.cap || ''}" /><p>${btn.dataset.cap || ''}</p><button type="button" class="case__x" aria-label="Close image"><span aria-hidden="true">✕</span></button>`;
    lb.addEventListener('click', () => lb.remove());
    this.el.append(lb); $('button', lb).focus();
    if (!REDUCED) $('img', lb).animate([{ transform: 'scale(.9)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.2,.8,.2,1)' });
  },
  open(id, from) {
    if (!CASES[id]) return;
    const el = this.el, was = !el.hidden;
    if (!was) this.last = from || document.activeElement;
    el.innerHTML = this.html(id); el.hidden = false; el.scrollTop = 0; el.style.setProperty('--prog', 0);
    document.documentElement.classList.add('case-open');
    if (App.lenis) App.lenis.stop();
    if (location.hash !== '#case-' + id) history.replaceState(null, '', '#case-' + id);
    $$('[data-wzl]', el).forEach(r => WZL.init(r));
    $$('[data-copy]', el).forEach(b => b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(b.dataset.copy); toast('Copied ' + b.dataset.copy); } catch { /* ignore */ } }));
    if (!REDUCED) {
      if (!was) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, easing: 'ease-out' });
      el.querySelector('.case__inner').animate([{ transform: 'translateY(40px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 500, easing: 'cubic-bezier(.2,.8,.2,1)' });
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { root: el, threshold: .12 });
      $$('.cs', el).forEach(s => io.observe(s));
    } else $$('.cs', el).forEach(s => s.classList.add('in'));
    $('.case__x', el).focus({ preventScroll: true });
  },
  close(fromHash) {
    const el = this.el; if (el.hidden) return;
    const done = () => { el.hidden = true; el.innerHTML = ''; document.documentElement.classList.remove('case-open'); if (App.lenis && !document.documentElement.classList.contains('is-closed')) App.lenis.start(); if (this.last && this.last.focus) this.last.focus({ preventScroll: true }); };
    if (!fromHash) history.replaceState(null, '', location.pathname + location.search);
    if (REDUCED) return done();
    el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, easing: 'ease-in' }).onfinish = done;
  },
};
/* ---------- WizWarz landing page, rebuilt live inside the case study (from the 2026 Figma redesign) ---------- */
const WZL = {
  cards: [
    { type: 'role', name: 'Wizard King', label: 'Role card', desc: 'You are the Wizard King! Eliminate all the Dark Wizards.', art: 'crown' },
    { type: 'weapon', name: 'Ignite', label: 'Weapon card', desc: 'Play any number of Fire Balls this turn.', art: 'bolt', cost: 3 },
    { type: 'spell', name: 'Meteor Fire', label: 'Spell card', desc: 'Hits everybody. Play Magic Shield or lose 1 life.', art: 'fire', cost: 13 },
    { type: 'action', name: 'Health Potion', label: 'Action card', desc: 'Drink up and gain 1 life point.', art: 'potion', cost: 3 },
    { type: 'spell', name: 'Magic Shield', label: 'Spell card', desc: 'Block the next spell cast at you.', art: 'shield', cost: 4 },
  ],
  types: [['weapon', 'Weapon', 'Boost your spells'], ['spell', 'Spell', 'Attack the table'], ['action', 'Action', 'Heal, trade, surprise'], ['role', 'Role', 'Your secret goal']],
  steps: ['1 · Pick a card on your phone', '2 · Cast it at a friend', '3 · BOOM! They lose a life', '4 · Last wizard standing wins'],
  img: n => IMG('wzl/' + n),
  card(c, i) {
    return `<div class="wz-card wz-card--${c.type}" data-wz-type="${c.type}" style="--i:${i}" tabindex="0">
      ${c.cost ? `<span class="wz-card__cost">${c.cost}</span>` : ''}
      <span class="wz-card__art"><img src="${this.img('i-' + c.art)}" alt="" /></span>
      <b class="wz-card__name">${c.name}</b><span class="wz-card__type">${c.label}</span>
      <p class="wz-card__desc">${c.desc}</p><i class="wz-card__gem" aria-hidden="true"></i></div>`;
  },
  html() {
    CaseView.loadFont({ google: 'Lilita+One' }); CaseView.loadFont({ google: 'Baloo+2:wght@500;600;700' });
    const btn = (l, k = 'p', a = '') => `<button type="button" class="wz-btn wz-btn--${k}" ${a}>${l}</button>`;
    return `<div class="wzl" data-wzl>
      <div class="wzl__bar"><i></i><i></i><i></i><span>wizwarz.tv</span><em>Live prototype · hover, click, scroll</em></div>
      <div class="wzl__scroll" data-wz-scroll>
        <header class="wz-nav"><b class="wz-logo wz-logo--sm">WIZWARZ</b>
          <nav>${[['how', 'How it works'], ['cards', 'Cards'], ['worlds', 'Worlds'], ['play', 'Gameplay']].map(([k, l]) => `<button type="button" data-wz-go="${k}">${l}</button>`).join('')}</nav>
          ${btn('PLAY NOW', 'p', 'data-wz-toast="The lobby opens on your TV"')}</header>
        <section class="wz-hero"><img class="wz-hero__art" src="${this.img('hero')}" alt="A chibi wizard throwing glowing cards" />
          <div class="wz-hero__copy"><span class="wz-chip"><i></i>Phone-to-TV party game</span><b class="wz-logo">WIZWARZ</b>
            <p>4 wizards. 1 TV. Grab your phone, cast your cards, and be the last wizard standing.</p>
            <div class="wz-row">${btn('PLAY NOW', 'p', 'data-wz-toast="The lobby opens on your TV"')}${btn('▶ WATCH TRAILER', 's', 'data-wz-go="play"')}</div>
            <div class="wz-row wz-tags"><span>4 players</span><span>Phone = controller</span><span>Any TV or screen</span></div></div></section>
        <section class="wz-sec" data-wz-sec="how"><p class="wz-kick">How it works</p><h4 class="wz-h">Your phone is your spellbook</h4><p class="wz-sub">No controllers, no setup. Put the arena on the big screen and play your cards from your phone.</p>
          <div class="wz-how"><img src="${this.img('room')}" alt="Friends playing Wizwarz on a TV" />
            <ol>${[['Put Wizwarz on the TV', 'The arena lives on the big screen so everyone sees every spell.'], ['Join with your phone', 'Each of the 4 players gets a secret hand of cards on their own phone.'], ['Cast. Block. Betray.', 'Throw spells at your friends. The last wizard standing wins.']].map(([h, p], k) => `<li style="--k:${k}" tabindex="0"><span>${k + 1}</span><div><b>${h}</b><small>${p}</small></div></li>`).join('')}</ol></div></section>
        <section class="wz-sec" data-wz-sec="play"><p class="wz-kick wz-kick--pink">Gameplay</p><h4 class="wz-h">A round in 5 seconds</h4><p class="wz-sub">Pick a card on your phone, fling it at a friend, watch it explode on the TV.</p>
          <div class="wz-clip" data-wz-clip data-step="0">
            <div class="wz-tv"><img src="${this.img('arena')}" alt="The Wizwarz arena with four wizards" /><span class="wz-cap" data-wz-cap>${this.steps[0]}</span>
              <span class="wz-fly" aria-hidden="true">${this.card(this.cards[2], 0)}</span><span class="wz-boom" aria-hidden="true"><img src="${this.img('i-fire')}" alt="" /><b>-1 ♥</b></span>
              <span class="wz-win" aria-hidden="true"><img src="${this.img('i-crown')}" alt="" /><b>LAST WIZARD STANDING!</b></span></div>
            <div class="wz-phone"><small>YOUR HAND</small><div class="wz-hand">${this.card(this.cards[3], 0)}${this.card(this.cards[2], 1)}</div><button type="button" class="wz-btn wz-btn--p wz-cast" data-wz-next>CAST!</button></div>
            <div class="wz-dots">${this.steps.map((s, k) => `<button type="button" data-wz-step="${k}" aria-label="${s}"></button>`).join('')}<button type="button" class="wz-pause" data-wz-pause aria-label="Pause">❚❚</button></div>
          </div></section>
        <section class="wz-sec" data-wz-sec="cards"><p class="wz-kick wz-kick--gold">The cards</p><h4 class="wz-h">Build your hand. Break theirs.</h4><p class="wz-sub">Four kinds of cards, one goal: be the last wizard standing.</p>
          <div class="wz-fan">${this.cards.map((c, i) => this.card(c, i)).join('')}</div>
          <div class="wz-types">${this.types.map(([k, n, d]) => `<button type="button" class="wz-type wz-type--${k}" data-wz-filter="${k}"><b>${n}</b><small>${d}</small></button>`).join('')}</div>
          <p class="wz-kick wz-kick--dim">Hover the spells ✨</p>
          <div class="wz-icons">${['fire', 'shield', 'bolt', 'potion', 'crown', 'hat'].map((n, k) => `<button type="button" class="wz-icon" style="--k:${k}" aria-label="${n}"><img src="${this.img('i-' + n)}" alt="" /></button>`).join('')}</div></section>
        <section class="wz-sec" data-wz-sec="worlds"><p class="wz-kick">The worlds</p><h4 class="wz-h">Battle across magical arenas</h4>
          <div class="wz-worlds">${[['lib', 'The Enchanted Library', 'Floating shelves, flying spellbooks, nowhere to hide.'], ['volcano', 'Crystal Volcano', 'Lava rivers and crystal shards. One wrong card and you burn.']].map(([i, h, p]) => `<figure class="wz-world" tabindex="0"><img src="${this.img(i)}" alt="${h}" /><figcaption><b>${h}</b><small>${p}</small></figcaption></figure>`).join('')}</div></section>
        <section class="wz-cta" style="--bg:url('${this.img('volcano')}')"><b class="wz-logo">WIZWARZ</b><p>Grab 3 friends and a TV. Tonight, someone gets fireballed.</p>${btn('START A GAME', 'p', 'data-wz-toast="Game code 4821 is on your TV"')}</section>
        <footer class="wz-foot"><b class="wz-logo wz-logo--sm">WIZWARZ</b><small>© 2026 Wizwarz · A party game for 4 wizards</small></footer>
      </div><div class="wz-toast" data-wz-toastbox role="status"></div></div>`;
  },
  init(root) {
    const sc = $('[data-wz-scroll]', root), clip = $('[data-wz-clip]', root), cap = $('[data-wz-cap]', root), tb = $('[data-wz-toastbox]', root);
    let step = 0, playing = !REDUCED, timer = null;
    const set = k => { step = (k + 4) % 4; clip.dataset.step = step; cap.textContent = this.steps[step]; $$('[data-wz-step]', root).forEach((b, i) => b.classList.toggle('on', i === step)); };
    const loop = () => { clearInterval(timer); if (playing) timer = setInterval(() => { if (!root.isConnected) return clearInterval(timer); set(step + 1); }, 2200); };
    set(0); loop();
    let tt; const toast = m => { tb.textContent = m; tb.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => tb.classList.remove('on'), 1800); };
    root.addEventListener('click', e => {
      const t = e.target.closest('button,[data-wz-type]'); if (!t) return;
      if (t.dataset.wzGo) { const s = $(`[data-wz-sec="${t.dataset.wzGo}"]`, root); sc.scrollTo({ top: s.offsetTop - 70, behavior: REDUCED ? 'auto' : 'smooth' }); }
      if (t.dataset.wzToast) toast(t.dataset.wzToast);
      if (t.dataset.wzStep) { set(+t.dataset.wzStep); loop(); }
      if ('wzNext' in t.dataset) { set(step + 1); loop(); }
      if ('wzPause' in t.dataset) { playing = !playing; t.textContent = playing ? '❚❚' : '▶'; t.setAttribute('aria-label', playing ? 'Pause' : 'Play'); loop(); }
      if (t.dataset.wzFilter) { const on = t.classList.toggle('on'); $$('[data-wz-filter]', root).forEach(b => b !== t && b.classList.remove('on')); $('.wz-fan', root).dataset.filter = on ? t.dataset.wzFilter : ''; }
    });
  },
};
const TOOLS = [
  { abbr: 'Fg', name: 'Figma', group: 'Design', use: 'UI design, prototypes and design systems. Every project on this site started here.', used: ['UniPlay', 'Fantasy NBA', 'iStudent', 'CaTrip'], c: '#FFB4A2' },
  { abbr: 'Ps', name: 'Photoshop', group: 'Design', use: 'Image editing, mockups and textures.', used: ['WizWarz', 'Project mockups'], c: '#B8C7FF' },
  { abbr: 'Ai', name: 'Illustrator', group: 'Design', use: 'Icons, logos and vector illustration.', used: ['WizWarz cards', 'Icon sets'], c: '#FFD98A' },
  { abbr: 'Bl', name: 'Blender', group: '3D & games', use: '3D modelling, props and renders.', used: ['Game assets', 'Renders'], c: '#D3DAEC' },
  { abbr: 'Gd', name: 'Godot', group: '3D & games', use: 'Game UI, prototypes and full games.', used: ['Escape My Mind', 'Game prototypes'], c: '#C8E6B0' },
  { abbr: 'Cl', name: 'Claude', group: 'AI', use: 'Research, ideation and faster iteration, right inside my Figma workflow.', used: ['This website', 'UniPlay redesign'], c: '#F4C9B6' },
];
function buildTools() {
  const el = $('[data-tools]'); if (!el) return;
  el.innerHTML = `
    <div class="blister">
      <div class="blister__card">
        <span class="blister__hang" aria-hidden="true"></span>
        <div class="blister__top"><b>Accessories</b><span class="mono">${TOOLS.length} pcs · sold separately in real life</span></div>
        <div class="blister__grid" role="tablist" aria-label="Tools">
          ${TOOLS.map((t, i) => `<button type="button" class="bub" role="tab" id="tool-${i}" aria-controls="tool-spec" aria-selected="${i === 0}" data-tool="${i}" style="--c:${t.c};--i:${i}">
            <span class="bub__tile" aria-hidden="true"><b>${t.abbr}</b></span><span class="bub__name">${t.name}</span></button>`).join('')}
        </div>
        <p class="blister__foot mono">Warning: may cause pixel-perfect habits</p>
      </div>
      <article class="tspec" id="tool-spec" role="tabpanel" aria-live="polite" data-tool-tspec></article>
    </div>`;
  const spec = $('[data-tool-tspec]', el);
  const show = i => {
    const t = TOOLS[i];
    $$('.bub', el).forEach((b, k) => b.setAttribute('aria-selected', k === i));
    spec.setAttribute('aria-labelledby', 'tool-' + i);
    spec.style.setProperty('--c', t.c);
    spec.innerHTML = `
      <p class="tspec__no mono">Item ${String(i + 1).padStart(2, '0')} / ${String(TOOLS.length).padStart(2, '0')} · ${t.group}</p>
      <div class="tspec__head"><span class="tspec__tile" aria-hidden="true"><b>${t.abbr}</b></span><h3>${t.name}</h3></div>
      <p class="tspec__use">${t.use}</p>
      <p class="tspec__label mono">Used in</p>
      <ul class="tspec__used">${t.used.map(u => `<li>${u}</li>`).join('')}</ul>`;
    spec.classList.remove('is-in'); void spec.offsetWidth; spec.classList.add('is-in');
  };
  el.addEventListener('click', e => { const b = e.target.closest('[data-tool]'); if (b) show(+b.dataset.tool); });
  el.addEventListener('keydown', e => {
    const b = e.target.closest('[data-tool]'); if (!b) return;
    const n = TOOLS.length, i = +b.dataset.tool, k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!k) return; e.preventDefault(); const j = (i + k + n) % n; $('#tool-' + j).focus(); show(j);
  });
  show(0);
}
const ICONS = {
  secret: '<svg viewBox="0 0 64 64"><path d="M32 8l6.5 15.5L55 25l-12.5 11 4 16.5L32 44l-14.5 8.5 4-16.5L9 25l16.5-1.5z"/></svg>',
  ui: '<svg viewBox="0 0 64 64"><rect x="8" y="10" width="48" height="44" rx="6"/><path d="M8 22h48M18 32h16M18 40h28M18 48h10"/></svg>',
  web: '<svg viewBox="0 0 64 64"><rect x="6" y="12" width="52" height="40" rx="6"/><path d="M6 22h52M16 32h22M16 40h14"/><circle cx="13" cy="17" r="1.4"/><circle cx="19" cy="17" r="1.4"/></svg>',
  game: '<svg viewBox="0 0 64 64"><path d="M14 22h36a10 10 0 0 1 10 10v6a8 8 0 0 1-14 5l-4-5H22l-4 5a8 8 0 0 1-14-5v-6a10 10 0 0 1 10-10z"/><path d="M18 30v8M14 34h8"/><circle cx="44" cy="31" r="2"/><circle cx="49" cy="36" r="2"/></svg>',
};
const ABILITIES = [
  { id: 'ui', no: '01', disc: 'UI/UX', name: 'UI/UX Design', tag: 'Clear flows for real people.', color: '#FFB4A2',
    steps: ['Research', 'User flows', 'UI system', 'Test'], gear: ['Wireframes', 'Prototypes', 'Usability tests'] },
  { id: 'web', no: '02', disc: 'Web', name: 'Web Design', tag: 'Sharp sites that build cleanly.', color: '#B8C7FF',
    steps: ['Content', 'Layout', 'Components', 'Handoff'], gear: ['Landing pages', 'Design systems', 'Responsive'] },
  { id: 'game', no: '03', disc: 'Gaming', name: 'Game UI', tag: 'Interfaces that feel good to play.', color: '#C8E6B0',
    steps: ['Player', 'HUD', 'Feedback', 'Playtest'], gear: ['HUDs', 'Menus', 'Onboarding'] },
];
function buildAbilities() {
  const tabs = $('[data-ab-tabs]'), sec = $('.abilities');
  tabs.innerHTML = ABILITIES.map((a, i) => `
    <button class="tab" type="button" role="tab" id="ab-tab-${i}" aria-controls="ability-panel" aria-selected="false" tabindex="-1" style="--c:${a.color}" data-i="${i}">
      <span class="tab__key" aria-hidden="true">${i + 1}</span>
      <span class="tab__icon" aria-hidden="true">${ICONS[a.id]}</span>
      <span class="tab__txt"><span class="tab__name">${a.name}</span><span class="tab__disc mono">${a.no}</span></span>
    </button>`).join('');
  const btns = $$('.tab', tabs);
  let cur = -1;
  function set(i, animate) {
    if (i === cur) return; cur = i; const a = ABILITIES[i];
    btns.forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
    $('#ability-panel').setAttribute('aria-labelledby', 'ab-tab-' + i);
    sec.style.setProperty('--ab', a.color);
    $('[data-ab-no]').textContent = `${a.no} / 03 · ${a.disc}`;
    $('[data-ab-name]').textContent = a.name;
    $('[data-ab-tag]').textContent = a.tag;
    $('[data-ab-steps]').innerHTML = a.steps.map((t, k) => `<li style="--k:${k}"><b>${String(k + 1).padStart(2, '0')}</b>${t}</li>`).join('');
    $('[data-ab-gear]').innerHTML = a.gear.map(g => `<li>${g}</li>`).join('');
    $('[data-ab-icon]').innerHTML = ICONS[a.id];
    const fig = $('.select__fig'); if (fig) fig.src = `assets/img/${{ ui: 'figurine-uiux-34', web: 'figurine-web-34', game: 'figurine-game-34' }[a.id] || 'figurine-web-34'}.webp`;
    if (animate && hasGSAP && !REDUCED) {
      gsap.fromTo('[data-ab-body] > *', { y: 18, opacity: 0 }, { y: 0, opacity: 1, stagger: .05, duration: .45, ease: 'power3.out', overwrite: true });
      gsap.fromTo('.select__fig', { scale: .92, rotate: -3, y: 10 }, { scale: 1, rotate: 0, y: 0, duration: .7, ease: 'back.out(2.2)', overwrite: true });
      gsap.fromTo('.select__badge', { scale: .4, rotate: -30 }, { scale: 1, rotate: 8, duration: .6, ease: 'back.out(2.5)', overwrite: true });
    }
  }
  btns.forEach((b, i) => {
    b.addEventListener('click', () => set(i, true));
    b.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return; e.preventDefault(); const n = (i + d + btns.length) % btns.length; set(n, true); btns[n].focus();
    });
  });
  addEventListener('keydown', e => {
    if (!['1', '2', '3'].includes(e.key) || e.target.closest('input,textarea')) return;
    const r = sec.getBoundingClientRect(); if (r.top < innerHeight * .6 && r.bottom > innerHeight * .4) set(+e.key - 1, true);
  });
  set(0, false);
}
function tilt() {
  $$('[data-tilt]').forEach(c => {
    c.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || REDUCED) return;
      const b = c.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
      c.style.transform = `perspective(1200px) rotateY(${(x - .5) * 8}deg) rotateX(${(.5 - y) * 8}deg)`;
      c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
    });
    c.addEventListener('pointerleave', () => { c.style.transform = ''; });
  });
}

function sectionAnimations() {
  const counters = () => $$('[data-count]').forEach(el => { el.textContent = String(el.dataset.count).padStart(+el.dataset.pad, '0'); });
  if (!hasGSAP || !window.ScrollTrigger || REDUCED) {
    counters(); $$('.note').forEach(n => n.classList.add('is-in'));
    $$('.mission__line--outline').forEach(l => (l.style.color = 'var(--ink)'));
    return;
  }
  const ST = ScrollTrigger;
  gsap.to('.tape span', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: true } });

  // specs
  gsap.from('.specs__panel', { y: 50, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.specs', start: 'top 92%', once: true } });
  $$('[data-count]').forEach(el => {
    const o = { v: 0 }, n = +el.dataset.count, pad = +el.dataset.pad;
    gsap.to(o, { v: n, duration: 1.4, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%' }, onUpdate: () => (el.textContent = String(Math.round(o.v)).padStart(pad, '0')) });
  });

  // work
  gsap.from('.work-sec .section-head > *', { y: 40, opacity: 0, stagger: .1, duration: .8, scrollTrigger: { trigger: '.work-sec', start: 'top 75%' } });
  const pcs = $$('.pcard');
  if (!isMobile()) pcs.forEach((c, i) => {
    if (i === pcs.length - 1) return;
    gsap.to(c, { scale: .94, filter: 'brightness(.92)', ease: 'none', scrollTrigger: { trigger: pcs[i + 1], start: 'top 85%', end: 'top 20%', scrub: true } });
  });
  pcs.forEach(c => gsap.from(c.querySelectorAll('.pcard__info > *'), { y: 26, opacity: 0, stagger: .06, duration: .6, ease: 'power3.out', scrollTrigger: { trigger: c, start: 'top 75%', once: true } }));
  gsap.from('.collection__inner', { y: 40, opacity: 0, duration: .8, scrollTrigger: { trigger: '.collection', start: 'top 85%' } });

  // abilities: character select
  gsap.from('.abilities .section-head > *', { y: 40, opacity: 0, stagger: .1, duration: .8, scrollTrigger: { trigger: '.abilities', start: 'top 75%' } });
  gsap.from('.tab', { y: 40, opacity: 0, stagger: .08, duration: .7, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.tabs', start: 'top 85%' } });
  gsap.from('.select__stage', { scale: .85, rotate: -4, opacity: 0, duration: 1, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.select', start: 'top 80%' } });
  gsap.from('.select__card', { x: 60, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.select', start: 'top 80%' } });

  // story: unfold insert
  gsap.from('.insert__panel--a', { rotateY: isMobile() ? 0 : 70, rotateX: isMobile() ? -60 : 0, opacity: .3, ease: 'power2.out', scrollTrigger: { trigger: '.insert', start: 'top 90%', end: 'top 40%', scrub: .8 } });
  gsap.from('.insert__panel--b', { rotateY: isMobile() ? 0 : -70, rotateX: isMobile() ? 60 : 0, opacity: .3, ease: 'power2.out', scrollTrigger: { trigger: '.insert', start: 'top 85%', end: 'top 35%', scrub: .8 } });
  $$('.note').forEach(n => ST.create({ trigger: n, start: 'top 78%', once: true, onEnter: () => { n.classList.add('is-in'); gsap.from(n, { y: 24, opacity: 0, duration: .6 }); } }));
  gsap.from('[data-doodle] path, [data-doodle] circle', { opacity: 0, stagger: .05, duration: .3, scrollTrigger: { trigger: '.insert', start: 'top 50%' } });

  // contents print
  gsap.from('.clist li', { clipPath: 'inset(0 100% 0 0)', duration: .7, stagger: .1, ease: 'power2.out', scrollTrigger: { trigger: '.clist', start: 'top 80%' } });
  gsap.from('.contents .h2', { y: 40, opacity: 0, duration: .8, scrollTrigger: { trigger: '.contents', start: 'top 70%' } });

  // contact
  const st = splitChars($('.shelf__title'));
  gsap.from(st, { yPercent: 100, opacity: 0, stagger: .015, duration: .6, ease: 'power3.out', scrollTrigger: { trigger: '.shelf', start: 'top 65%' } });
  gsap.from('.contact-fig', { y: 60, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.shelf', start: 'top 70%' } });

  // tools
  gsap.from('.tools .section-head > *', { y: 40, opacity: 0, stagger: .1, duration: .8, scrollTrigger: { trigger: '.tools', start: 'top 75%', once: true } });
  gsap.from('.blister, .tspec', { y: 60, opacity: 0, stagger: .12, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.tools__row', start: 'top 85%', once: true } });

  // footer
  gsap.from('.footer__mark', { yPercent: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.footer', start: 'top 85%' } });

  // magnetic hero button
  const mag = $('[data-magnet]');
  if (mag && matchMedia('(hover: hover)').matches) {
    mag.addEventListener('pointermove', e => { const r = mag.getBoundingClientRect(); gsap.to(mag, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .4, ease: 'power3.out' }); });
    mag.addEventListener('pointerleave', () => gsap.to(mag, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1,.4)' }));
  }

  // nav links roll
  $$('[data-roll]').forEach(a => { const t = a.textContent; a.innerHTML = `<span>${t}</span><span aria-hidden="true">${t}</span>`; });
  addEventListener('load', () => ST.refresh());
}

/* ==========================================================
   INTERACTIVE PHONE · "Try my apps"
   ========================================================== */
const Phone = (() => {
  const root = $('[data-ph-root]'); if (!root) return { init() {} };
  const views = $('[data-ph-views]'), toastEl = $('[data-ph-toast]');
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ICON = {
    back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
    fwd: '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',
    home: '<svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/></svg>',
    list: '<svg viewBox="0 0 24 24"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg>',
    court: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 12h18M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0"/></svg>',
    shop: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0"/></svg>',
    cart: '<svg viewBox="0 0 24 24"><path d="M3 4h2l2.4 11h10.2L20 7H6.2"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
    ball: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.6 5.6c3 3 3 9.8 0 12.8M18.4 5.6c-3 3-3 9.8 0 12.8"/></svg>',
    paw: '<svg viewBox="0 0 24 24"><circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M8 17c0-3 2-5 4-5s4 2 4 5c0 2-2 3-4 2.2C10 20 8 19 8 17z"/></svg>',
  };
  const GLYPH = {
    Dogs: '<svg viewBox="0 0 48 48"><path d="M12 18a5 5 0 1 1 6-6l12 12a5 5 0 1 1 6 6 5 5 0 1 1-6 6L18 24a5 5 0 1 1-6-6z"/></svg>',
    Cats: '<svg viewBox="0 0 48 48"><path d="M10 40V16l8 6h12l8-6v24z"/><circle cx="19" cy="29" r="2"/><circle cx="29" cy="29" r="2"/></svg>',
    Birds: '<svg viewBox="0 0 48 48"><path d="M8 30c8-2 12-10 22-10 5 0 8 3 10 6l-6 2c-2 6-8 10-16 10-4 0-8-2-10-8z"/><circle cx="33" cy="24" r="1.6"/></svg>',
    Fish: '<svg viewBox="0 0 48 48"><path d="M6 24c6-8 14-11 22-9 5 1 8 5 10 9-2 4-5 8-10 9-8 2-16-1-22-9zM38 24l6-7v14z"/><circle cx="30" cy="22" r="1.6"/></svg>',
  };

  /* ---------- data (made-up, for the demo) ---------- */
  const pet = {
    cat: 'All', cart: {},
    items: [
      { id: 'a', n: 'Chicken kibble', cat: 'Dogs', p: 89, c: '#FFD98A', d: 'Crunchy dry food with real chicken. 3 kg bag.' },
      { id: 'b', n: 'Rope toy', cat: 'Dogs', p: 29, c: '#FFB4A2', d: 'Tough cotton rope for tug and fetch.' },
      { id: 'c', n: 'Scratch tower', cat: 'Cats', p: 249, c: '#B8C7FF', d: 'Three levels, a hideout and a hanging ball.' },
      { id: 'd', n: 'Catnip mice', cat: 'Cats', p: 19, c: '#C8E6B0', d: 'Pack of three soft mice filled with catnip.' },
      { id: 'e', n: 'Seed mix', cat: 'Birds', p: 35, c: '#F4C9B6', d: 'Daily seed blend for budgies and canaries.' },
      { id: 'f', n: 'Water plant', cat: 'Fish', p: 24, c: '#D3E6EC', d: 'Easy live plant for small aquariums.' },
    ],
  };
  const cartCount = () => Object.values(pet.cart).reduce((a, b) => a + b, 0);
  const cartTotal = () => Object.entries(pet.cart).reduce((s, [id, q]) => s + pet.items.find(i => i.id === id).p * q, 0);

  /* ---------- CaTrip (concept based on my CaTrip app design) ---------- */
  const CAT_ICON = '<svg viewBox="0 0 24 24"><path d="M5 20V8l3.5 3h7L19 8v12z"/><circle cx="9.5" cy="15" r="1"/><circle cx="14.5" cy="15" r="1"/></svg>';
  const CAT_PIN = '<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
  const CAT_BARS = '<svg viewBox="0 0 24 24"><path d="M5 20V12M10 20V6M15 20V10M20 20V4"/></svg>';
  const CAT_ROUTE = 'M40 230 C70 200 60 160 100 150 S150 170 170 130 S150 70 200 60 S250 90 255 40';
  const kitty = { name: 'Penny', on: false, sec: 0, m: 0, trips: [
    { t: 'Garden loop', d: 'This morning', m: 640, min: 22 },
    { t: 'Rooftop patrol', d: 'Yesterday', m: 1120, min: 41 },
    { t: 'Next-door visit', d: 'Monday', m: 380, min: 15 },
  ], week: [42, 65, 30, 80, 55, 90, 22] };
  const mmss = n => `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;
  const catMap = (live) => `<svg class="ct-map${live ? ' is-live' : ''}" viewBox="0 0 300 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="300" height="260" fill="#ECE9FF"/>
      <path d="M0 80h300M0 190h300M90 0v260M210 0v260" stroke="#fff" stroke-width="14"/>
      <rect x="110" y="96" width="80" height="78" rx="8" fill="#D9F0D3"/><circle cx="150" cy="135" r="16" fill="#BFE5B4"/>
      <rect x="230" y="100" width="52" height="70" rx="6" fill="#E2DCFF"/><rect x="20" y="16" width="52" height="48" rx="6" fill="#E2DCFF"/>
      <path class="ct-route" d="${CAT_ROUTE}" fill="none" stroke="#7B61FF" stroke-width="5" stroke-linecap="round" stroke-dasharray="7 9"/>
      <circle cx="40" cy="230" r="7" fill="#fff" stroke="#7B61FF" stroke-width="3"/>
      <g class="ct-cat"><circle r="13" fill="#7B61FF"/><path d="M-6 6V-3l3 2.5h6L6-3v9z" fill="#fff"/>${live && !REDUCED ? `<animateMotion dur="9s" repeatCount="indefinite" path="${CAT_ROUTE}"/>` : ''}</g>
      ${live ? '' : '<g transform="translate(255 40)"><circle r="13" fill="#7B61FF"/><path d="M-6 6V-3l3 2.5h6L6-3v9z" fill="#fff"/></g>'}
    </svg>`;

  /* ---------- screens ---------- */
  const tabbar = (app, active) => {
    const tabs = app === 'nba'
      ? [['nba-home', 'בית', ICON.home], ['nba-draft', 'שוק חופשי', ICON.list], ['nba-lineup', 'הרכב', ICON.court]]
      : app === 'cat' ? [['cat-home', 'Today', ICON.home], ['cat-trip', 'Live', CAT_PIN], ['cat-stats', 'Stats', CAT_BARS]]
      : [['pet-home', 'Shop', ICON.shop], ['pet-cart', 'Cart', ICON.cart], ['pet-me', 'Profile', ICON.user]];
    return `<nav class="ph-tabs ph-tabs--${app}">${tabs.map(([id, l, ic]) => `<button type="button" data-tab="${id}" class="${id === active ? 'on' : ''}">${ic}<span>${l}</span>${id === 'pet-cart' && cartCount() ? `<em class="ph-badge">${cartCount()}</em>` : ''}</button>`).join('')}</nav>`;
  };
  const SCREENS = {
    home() {
      const d = new Date();
      return `<div class="ph-home-screen">
        <div class="ph-widget"><span class="ph-widget__time">${d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</span><span class="ph-widget__date">${d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</span></div>
        <div class="ph-apps">
          <button type="button" class="ph-app" data-open="nba"><span class="app-ico app-ico--nba">${NI.ballCrown}</span><span>Fantasy NBA</span></button>
          <button type="button" class="ph-app" data-open="pet"><span class="app-ico app-ico--pet">${ICON.paw}</span><span>Pet Store</span></button>
          <button type="button" class="ph-app" data-open="game"><span class="app-ico app-ico--game">${GAME_ICON}</span><span>Escape My Mind</span></button>
          <button type="button" class="ph-app" data-open="cat"><span class="app-ico app-ico--cat">${CAT_ICON}</span><span>CaTrip</span></button>
        </div>
        <p class="ph-hint">Tap an app to open it</p>
        <div class="ph-dock"><span></span><span></span><span></span><span></span></div>
      </div>`;
    },
    'cat-home'() {
      const tot = kitty.trips.reduce((a, t) => a + t.m, 0);
      return `<div class="ph-app-screen ph-cat">
        <header class="ct-head"><div><small>Good morning</small><b>${kitty.name} is out exploring</b></div><span class="ct-ava" aria-hidden="true">${CAT_ICON}</span></header>
        <div class="ph-scroll" data-scroll>
          <button type="button" class="ct-today" data-tab="cat-trip"><span class="ct-today__map">${catMap(false)}</span><span class="ct-today__txt"><small>Today's adventure</small><b>Garden loop</b><em>640 m · 22 min</em></span><span class="ct-go" aria-hidden="true">→</span></button>
          <div class="ct-kpis">${[['Distance', (tot / 1000).toFixed(1) + ' km'], ['Trips', kitty.trips.length], ['Best', 'Rooftop']].map(([a, b]) => `<div><small>${a}</small><b>${b}</b></div>`).join('')}</div>
          <p class="ct-sub">Recent trips</p>
          <ul class="ct-trips">${kitty.trips.map((t, i) => `<li style="--d:${i * .06}s"><span class="ct-trips__ic">${CAT_PIN}</span><span><b>${t.t}</b><small>${t.d}</small></span><em>${t.m} m</em></li>`).join('')}</ul>
        </div>
        ${tabbar('cat', 'cat-home')}
      </div>`;
    },
    'cat-trip'() {
      return `<div class="ph-app-screen ph-cat ph-cat--live">
        <div class="ct-livemap">${catMap(kitty.on)}<span class="ct-chip">${kitty.on ? '<i></i>Live' : kitty.sec ? 'Paused' : 'Ready'}</span></div>
        <div class="ct-panel">
          <small>${kitty.name}'s adventure</small>
          <div class="ct-nums"><div><b data-ct-time>${mmss(kitty.sec)}</b><small>Time</small></div><div><b data-ct-dist>${kitty.m} m</b><small>Distance</small></div><div><b>${kitty.on ? '1.2' : '0.0'}</b><small>km/h</small></div></div>
          <div class="ct-btns">
            <button type="button" class="ph-cta ph-cta--cat" data-act="c:${kitty.on ? 'pause' : 'start'}">${kitty.on ? 'Pause tracking' : (kitty.sec ? 'Resume' : 'Start tracking')}</button>
            ${kitty.sec ? '<button type="button" class="ct-stop" data-act="c:finish">Finish</button>' : ''}
          </div>
        </div>
        ${tabbar('cat', 'cat-trip')}
      </div>`;
    },
    'cat-stats'() {
      const mx = Math.max(...kitty.week), days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
      return `<div class="ph-app-screen ph-cat">
        <header class="ct-head"><div><small>This week</small><b>${kitty.name}'s stats</b></div></header>
        <div class="ph-scroll" data-scroll>
          <div class="ct-chart">${kitty.week.map((v, i) => `<span style="--h:${v / mx * 100}%;--d:${i * .05}s"><i></i><small>${days[i]}</small></span>`).join('')}</div>
          <div class="ct-kpis">${[['Walked', '12 km'], ['New places', '2'], ['Friends met', '2']].map(([a, b]) => `<div><small>${a}</small><b>${b}</b></div>`).join('')}</div>
          <p class="ct-sub">Health · from the collar</p>
          <ul class="ct-trips">${[['Heart rate', '143 bpm'], ['Respiration', 'Normal'], ['Temperature', 'Normal']].map(([a, b], i) => `<li style="--d:${i * .06}s"><span class="ct-trips__ic">${CAT_BARS}</span><span><b>${a}</b><small>Normal range</small></span><em>${b}</em></li>`).join('')}</ul>
          <p class="ct-sub">Favourite spots</p>
          <ul class="ct-trips">${[['Garden', '48%'], ['Rooftop', '31%'], ['Neighbour\'s balcony', '21%']].map(([a, b], i) => `<li style="--d:${i * .06}s"><span class="ct-trips__ic">${CAT_PIN}</span><span><b>${a}</b><small>of outdoor time</small></span><em>${b}</em></li>`).join('')}</ul>
        </div>
        ${tabbar('cat', 'cat-stats')}
      </div>`;
    },
    'pet-home'() {
      const cats = ['All', 'Dogs', 'Cats', 'Birds', 'Fish'];
      const list = pet.items.filter(i => pet.cat === 'All' || i.cat === pet.cat);
      return `<div class="ph-app-screen ph-pet">
        <header class="pet-head"><div><small>Good to see you!</small><b>What does your pet need?</b></div><button type="button" class="pet-cartbtn" data-tab="pet-cart" aria-label="Cart">${ICON.cart}${cartCount() ? `<em class="ph-badge">${cartCount()}</em>` : ''}</button></header>
        <div class="pet-search">Search toys, food, care…</div>
        <div class="pet-chips">${cats.map(c => `<button type="button" class="${pet.cat === c ? 'on' : ''}" data-act="cat" data-arg="${c}">${c}</button>`).join('')}</div>
        <div class="pet-grid">${list.map((it, i) => `<button type="button" class="pet-card" data-go="pet-product" data-arg="${it.id}" style="--c:${it.c};--d:${i * .05}s"><span class="pet-card__img">${GLYPH[it.cat]}</span><b>${esc(it.n)}</b><span class="pet-card__p">₪${it.p}</span></button>`).join('')}</div>
        ${tabbar('pet', 'pet-home')}
      </div>`;
    },
    'pet-product'(id) {
      const it = pet.items.find(x => x.id === id) || pet.items[0];
      return `<div class="ph-app-screen ph-pet" data-product="${it.id}">
        <header class="ph-navbar ph-navbar--light"><button type="button" data-back aria-label="Back">${ICON.back}<span>Back</span></button></header>
        <div class="pet-hero" style="--c:${it.c}">${GLYPH[it.cat]}</div>
        <div class="pet-info"><small>${it.cat}</small><b>${esc(it.n)}</b><p>${esc(it.d)}</p></div>
        <div class="pet-buy"><span class="pet-price">₪${it.p}</span><button type="button" class="ph-cta ph-cta--pet" data-act="add" data-arg="${it.id}">Add to cart</button></div>
        ${tabbar('pet', 'pet-home')}
      </div>`;
    },
    'pet-cart'() {
      const rows = Object.entries(pet.cart);
      return `<div class="ph-app-screen ph-pet">
        <header class="pet-head pet-head--sm"><div><small>${cartCount()} items</small><b>Your cart</b></div></header>
        ${rows.length ? `<ul class="pet-lines">${rows.map(([id, q]) => { const it = pet.items.find(x => x.id === id); return `<li><span class="pet-lines__img" style="--c:${it.c}">${GLYPH[it.cat]}</span><span class="pet-lines__n"><b>${esc(it.n)}</b><small>₪${it.p}</small></span><span class="pet-qty"><button type="button" data-act="qty" data-arg="${id}" data-d="-1" aria-label="Remove one">−</button><em>${q}</em><button type="button" data-act="qty" data-arg="${id}" data-d="1" aria-label="Add one">+</button></span></li>`; }).join('')}</ul>
          <div class="pet-total"><span>Total</span><b>₪${cartTotal()}</b></div>
          <button type="button" class="ph-cta ph-cta--pet" data-act="checkout">Checkout</button>`
        : `<div class="pet-empty">${ICON.cart}<b>Your cart is empty</b><small>Add something your pet will love.</small><button type="button" class="ph-cta ph-cta--pet" data-tab="pet-home">Start shopping</button></div>`}
        ${tabbar('pet', 'pet-cart')}
      </div>`;
    },
    'pet-me'() {
      return `<div class="ph-app-screen ph-pet">
        <header class="pet-head pet-head--sm"><div><small>Profile</small><b>Hi, pet parent</b></div></header>
        <div class="pet-me">${[['My pets', 'Luna (cat) · Max (dog)'], ['Orders', 'No orders yet'], ['Delivery', 'Haifa'], ['Club points', '120']].map(([a, b]) => `<div><small>${a}</small><b>${b}</b></div>`).join('')}</div>
        ${tabbar('pet', 'pet-me')}
      </div>`;
    },
  };

  /* ==================================================================
     FANTASY 26 · fully interactive build of Yovel's Figma NBA app
     Tabs (his nav): מסך בית · שוק חופשי · הוסף שחקן · ההרכב שלי · אזור אישי
     Real 2025-26 averages: Deni Avdija, Kevin Durant. Everyone else is fictional.
     ================================================================== */
  const NI = {
    users: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.2a5 5 0 0 1 6 4.8"/></svg>',
    userPlus: '<svg viewBox="0 0 24 24"><circle cx="10" cy="8" r="4"/><path d="M3 21a7 7 0 0 1 14 0M19 8v6M16 11h6"/></svg>',
    shirt: '<svg viewBox="0 0 24 24"><path d="M8 3l-5 3 2 5 2-1v11h10V10l2 1 2-5-5-3a4 4 0 0 1-8 0z"/></svg>',
    ballCrown: '<svg viewBox="0 0 24 24"><circle cx="12" cy="14" r="7"/><path d="M5 14h14M12 7v14M7.2 9.2c2.6 2.6 2.6 7 0 9.6M16.8 9.2c-2.6 2.6-2.6 7 0 9.6M8 5l1.5-2.5L12 4.5l2.5-2L16 5"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    sliders: '<svg viewBox="0 0 24 24"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
    grid: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></svg>',
    rows: '<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/></svg>',
    bell: '<svg viewBox="0 0 24 24"><path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4"/></svg>',
    dots: '<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  };
  const STATUS = { active: 'פעיל', injured: 'פצוע', suspended: 'מושהה' };
  const mk = (he, en, num, pos, pts, reb, ast, tpm, fg, c, o = {}) => ({ he, en, num, pos, pts, reb, ast, tpm, fg, c, status: 'active', trend: 0, team: '', ...o, fp: +(pts + 1.2 * reb + 1.5 * ast + tpm).toFixed(1) });
  const nba = {
    players: {
      deni:   mk('דני אבדיה', 'Deni Avdija', 8, 'SF', 24.2, 6.9, 6.7, 1.9, 46.2, '#E03A3E', { team: 'POR', city: 'פורטלנד', real: true, trend: 12 }),
      kd:     mk('קווין דוראנט', 'Kevin Durant', 7, 'PF', 26.0, 5.5, 4.8, 2.4, 52.0, '#CE1141', { team: 'HOU', city: 'יוסטון', real: true, trend: 6, top: true }),
      brooks: mk('ג׳יילן ברוקס', 'Jalen Brooks', 3, 'PG', 19.4, 3.8, 8.1, 2.6, 45.1, '#0635EF', { trend: 9 }),
      hale:   mk('מרקוס הייל', 'Marcus Hale', 21, 'SG', 17.6, 4.1, 3.2, 2.9, 44.0, '#6470F7', { trend: -4 }),
      stone:  mk('איתן סטון', 'Ethan Stone', 15, 'PF', 15.8, 7.9, 2.1, 1.2, 49.0, '#2B8EF0', { trend: 3 }),
      grant:  mk('נואה גרנט', 'Noah Grant', 34, 'C', 14.9, 11.7, 2.4, 0.3, 58.2, '#002D8F', { trend: 5 }),
      ortiz:  mk('לוקאס אורטיז', 'Lucas Ortiz', 5, 'PG', 15.1, 2.9, 6.9, 1.8, 43.0, '#7C83FD', { trend: -2 }),
      kane:   mk('סמי קיין', 'Sami Kane', 44, 'C', 12.3, 10.2, 1.8, 0.1, 55.4, '#1E40AF', { trend: 7 }),
      vance:  mk('טיילר ואנס', 'Tyler Vance', 0, 'SG', 20.1, 3.9, 2.8, 3.1, 45.8, '#4F5BD5', { trend: 11, top: true }),
      wells:  mk('אנדרה וולס', 'Andre Wells', 12, 'SG', 16.2, 3.1, 4.4, 2.2, 43.9, '#3A57E8', { trend: 15 }),
      rivera: mk('דייגו ריברה', 'Diego Rivera', 23, 'SF', 18.3, 5.2, 3.0, 2.0, 47.1, '#5B6BF0', { trend: -6, status: 'injured' }),
      price:  mk('טאי פרייס', 'Tye Price', 9, 'SF', 13.8, 5.6, 2.7, 1.5, 44.6, '#4F5BD5', { trend: 4 }),
      okafor: mk('צ׳ידי אוקפור', 'Chidi Okafor', 50, 'C', 13.1, 9.8, 1.5, 0.2, 57.0, '#1D3FCF', { trend: 4 }),
      lind:   mk('אריק לינד', 'Erik Lind', 1, 'PG', 14.4, 3.3, 7.2, 1.7, 44.2, '#6A75F2', { trend: 9 }),
      marsh:  mk('ג׳ורדן מארש', 'Jordan Marsh', 31, 'PF', 11.9, 6.6, 1.9, 0.9, 48.3, '#2F4BD8', { trend: -3, status: 'suspended' }),
    },
    starters: ['brooks', 'hale', 'deni', 'stone', 'grant'],
    bench: ['ortiz', 'kane'],
    market: ['kd', 'vance', 'wells', 'rivera', 'price', 'okafor', 'lind', 'marsh'],
    fav: new Set(['kd']),
    f: { pos: 'All', status: 'all', sort: 'fp', q: '', open: false, view: 'list' },
    add: { step: 1, pos: null, pick: null, out: null },
    ptab: 'info', lview: 'list', notif: true, injury: true, sheet: null, dialog: null,
    live: [96, 101],
  };
  const P = id => nba.players[id];
  const mine = () => nba.starters.concat(nba.bench);
  const onTeam = id => mine().includes(id);
  const teamFP = () => Math.round(nba.starters.reduce((s, id) => s + P(id).fp, 0) * 9.4);
  const GAME_ICON = '<svg viewBox="0 0 24 24"><path d="M12 3c-4.4 0-8 3.2-8 7.3 0 2.4 1.2 4.3 3 5.6V20l2.6-1.6c.8.2 1.6.3 2.4.3 4.4 0 8-3.2 8-7.4S16.4 3 12 3z"/><circle cx="9.2" cy="10.5" r="1.4" fill="currentColor"/><circle cx="14.8" cy="10.5" r="1.4" fill="currentColor"/><path d="M9.5 14.5c1.6 1 3.4 1 5 0"/></svg>';
  const GAMES = [
    { a: 'POR', b: 'HOU', t: 'LIVE · רבע 4', live: true },
    { a: 'HOU', b: 'DEN', t: 'היום · 03:00' },
    { a: 'POR', b: 'LAL', t: 'מחר · 05:30' },
    { a: 'HOU', b: 'MIA', t: 'ה׳ · 02:00' },
  ];
  const DATES = ['9/11', '12/11', '14/11', '17/11', '19/11', '22/11', '25/11', '28/11'];
  const OPP = ['LAL', 'DEN', 'BOS', 'MIA', 'PHX', 'GSW', 'NYK', 'DAL'];
  const log = id => { const p = P(id); let s = p.num * 7 + 3; const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280); return DATES.map((d, i) => ({ d, o: OPP[(i + p.num) % 8], pts: Math.max(4, Math.round(p.pts + (r() - .5) * 16)), reb: Math.max(0, Math.round(p.reb + (r() - .5) * 6)), ast: Math.max(0, Math.round(p.ast + (r() - .5) * 6)) })); };
  const greet = () => { const h = new Date().getHours(); return h < 12 ? 'בוקר טוב' : h < 18 ? 'צהריים טובים' : 'ערב טוב'; };

  const av = (id, size = '') => { const p = P(id); return `<span class="fx-av ${size}" style="--c:${p.c}"><b>${p.en.split(' ').map(w => w[0]).join('')}</b><em class="fx-av__tag"><i>${p.pos}</i><i>#${p.num}</i></em></span>`; };
  const stat = id => `<span class="fx-st fx-st--${P(id).status}">${STATUS[P(id).status]}</span>`;
  const trend = id => { const t = P(id).trend; return `<span class="fx-trend ${t >= 0 ? 'up' : 'down'}">${t >= 0 ? '▲' : '▼'} ${Math.abs(t)}% השבוע</span>`; };
  const nbaTabs = active => `<nav class="ph-tabs fx-tabs">${[['nba-home', 'מסך בית', ICON.home], ['nba-market', 'שוק חופשי', NI.users], ['nba-add', 'הוסף שחקן', NI.userPlus], ['nba-lineup', 'ההרכב שלי', NI.shirt], ['nba-me', 'אזור אישי', ICON.user]].map(([id, l, ic]) => `<button type="button" data-tab="${id}" class="${id === active ? 'on' : ''}">${ic}<span>${l}</span></button>`).join('')}</nav>`;
  const overlay = () => {
    if (nba.dialog) { const d = nba.dialog; return `<div class="fx-dim" data-act="n:close"><div class="fx-dialog" role="alertdialog"><b>${d.title}</b><p>${d.text}</p><div class="fx-dialog__btns"><button type="button" class="fx-btn ${d.danger ? 'fx-btn--danger' : ''}" data-act="n:${d.ok}" data-arg="${d.arg || ''}">${d.okLabel}</button><button type="button" class="fx-btn fx-btn--ghost" data-act="n:close">ביטול</button></div></div></div>`; }
    if (nba.sheet) { const id = nba.sheet, p = P(id), starter = nba.starters.includes(id); return `<div class="fx-dim fx-dim--sheet" data-act="n:close"><div class="fx-sheet" role="dialog" aria-label="${p.he}"><span class="fx-sheet__grab"></span>
      <div class="fx-sheet__who">${av(id, 'fx-av--lg')}<span class="fx-nm"><b>${p.he}</b><small dir="ltr">#${p.num} · ${p.pos}${p.team ? ' · ' + p.team : ''}</small></span></div>
      <div class="fx-menu">
        <button type="button" data-act="n:profile" data-arg="${id}">${ICON.user}<span>צפייה בפרופיל</span></button>
        <button type="button" data-act="n:swapspot" data-arg="${id}">${NI.shirt}<span>${starter ? 'העברה לספסל' : 'הכנסה לחמישייה'}</span></button>
        <button type="button" data-act="n:replace" data-arg="${id}">${NI.userPlus}<span>החלפה בשחקן מהשוק</span></button>
        <button type="button" class="danger" data-act="n:askrelease" data-arg="${id}">${NI.close}<span>שחרור מהקבוצה</span></button>
      </div></div></div>`; }
    return '';
  };
  const card = (id, i) => { const p = P(id), fav = nba.fav.has(id); return `<li class="fx-pcard ${nba.f.view === 'grid' ? 'is-grid' : ''}" style="--d:${i * .04}s">
      ${p.top ? '<span class="fx-toppick">TOP PICK</span>' : ''}
      <div class="fx-pcard__head">${av(id)}<span class="fx-nm"><b>${p.he}</b><span class="fx-meta">${stat(id)}${p.team ? `<em class="fx-team">${p.team}</em>` : ''}</span>${trend(id)}</span>
        <button type="button" class="fx-fav ${fav ? 'on' : ''}" data-act="n:fav" data-arg="${id}" aria-label="מועדפים" aria-pressed="${fav}">${NI.star}</button></div>
      <div class="fx-pcard__stats" dir="ltr"><span><b>${p.pts}</b>PTS</span><span><b>${p.reb}</b>REB</span><span><b>${p.ast}</b>AST</span><span><b>${p.tpm}</b>3PM</span></div>
      <div class="fx-pcard__foot"><button type="button" class="fx-more" data-go="nba-player" data-arg="${id}">פרטים נוספים</button><span dir="ltr">FG ${p.fg}% · FP ${p.fp}</span>
        <button type="button" class="fx-addmini" data-act="n:quickadd" data-arg="${id}" aria-label="הוספה לקבוצה">${ICON.plus}</button></div>
    </li>`; };
  const marketList = () => {
    const f = nba.f, q = f.q.trim().toLowerCase();
    let ids = nba.market.filter(id => { const p = P(id); return (f.pos === 'All' || p.pos === f.pos) && (f.status === 'all' || p.status === f.status) && (!q || p.he.includes(f.q.trim()) || p.en.toLowerCase().includes(q)); });
    const key = { fp: 'fp', pts: 'pts', reb: 'reb', ast: 'ast', trend: 'trend' }[f.sort];
    ids.sort((a, b) => P(b)[key] - P(a)[key]);
    return { ids, html: ids.length ? ids.map(card).join('') : '<li class="fx-empty">לא נמצאו שחקנים. נסו לשנות את המסננים.</li>' };
  };

  const NBA_SCREENS = {
    'nba-home'() {
      const top = mine().slice().sort((a, b) => P(b).fp - P(a).fp).slice(0, 3);
      return `<div class="ph-app-screen fx" dir="rtl" lang="he">
        <div class="fx-scroll" data-scroll>
          <header class="fx-top">
            <div class="fx-top__bar"><span class="fx-logo">${NI.ballCrown}פנטזי <b>26</b></span><button type="button" class="fx-icobtn" data-act="n:notifs" aria-label="התראות">${NI.bell}<i></i></button></div>
            <small class="fx-top__eyebrow">${greet()}, יובל · עונת <bdi dir="ltr">2025–26</bdi></small>
            <b class="fx-top__title" dir="ltr">Haifa Hoopers</b>
            <div class="fx-kpis"><div><em>${teamFP().toLocaleString()}</em><small>נקודות</small></div><div><em>#3</em><small>מתוך 12</small></div><div><em class="up">+86</em><small>השבוע</small></div></div>
          </header>
          <div class="fx-pad">
            <div class="fx-sec"><b>משחקים קרובים</b><span class="fx-swipe" aria-hidden="true">החליקו<i>←</i></span></div>
            <div class="fx-games" data-hscroll>${GAMES.map(g => `<div class="fx-game ${g.live ? 'is-live' : ''}"><span class="fx-game__t">${g.live ? '<i></i>' : ''}${g.t}</span><div class="fx-game__m" dir="ltr"><b>${g.a}</b>${g.live ? `<span data-live-score><em>${nba.live[0]}</em>:<em>${nba.live[1]}</em></span>` : '<span class="vs">vs</span>'}<b>${g.b}</b></div><small class="fx-game__s">${g.live ? 'דני אבדיה · 21 נק׳ עד עכשיו' : 'יש לך 2 שחקנים במשחק'}</small></div>`).join('')}</div>
            <div class="fx-dots" data-dots>${GAMES.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>
            <button type="button" class="fx-alert" data-tab="nba-lineup">${NI.bell}<span><b>החלפות להרכב נסגרות בעוד 3 שעות</b><small>בדקו את החמישייה לפני המשחקים</small></span>${ICON.back}</button>
            <div class="fx-sec"><b>המובילים שלי</b><button type="button" class="fx-link" data-tab="nba-lineup">לכל ההרכב</button></div>
            <ul class="fx-list">${top.map((id, i) => `<li><button type="button" class="fx-row" data-go="nba-player" data-arg="${id}" style="--d:${i * .05}s"><span class="fx-rank">${i + 1}</span>${av(id)}<span class="fx-nm"><b>${P(id).he}</b><small>${P(id).fp} נק׳ פנטזי למשחק</small></span><span class="fx-row__v">${P(id).pts}<small>נק׳</small></span></button></li>`).join('')}</ul>
            <div class="fx-sec"><b>פעולות מהירות</b></div>
            <div class="fx-quick">
              <button type="button" data-tab="nba-market">${NI.users}<span>לשוק החופשי</span></button>
              <button type="button" data-tab="nba-add">${NI.userPlus}<span>הוספת שחקן</span></button>
              <button type="button" data-act="n:lineupcourt">${NI.shirt}<span>מגרש ההרכב</span></button>
            </div>
          </div>
        </div>
        ${nbaTabs('nba-home')}${overlay()}
      </div>`;
    },
    'nba-market'() {
      const f = nba.f, m = marketList();
      const chips = (k, opts) => opts.map(([v, l]) => `<button type="button" class="${f[k] === v ? 'on' : ''}" data-act="n:f" data-k="${k}" data-arg="${v}">${l}</button>`).join('');
      return `<div class="ph-app-screen fx" dir="rtl" lang="he">
        <div class="fx-scroll" data-scroll>
          <header class="fx-top fx-top--sm">
            <label class="fx-searchbox">${NI.search}<input type="search" data-mk-search placeholder="חיפוש שחקן…" value="${esc(f.q)}" aria-label="חיפוש שחקן" /></label>
            <div class="fx-filterbar"><button type="button" class="fx-fbtn ${f.open ? 'on' : ''}" data-act="n:toggle-filters">${NI.sliders}<span>מסננים</span>${(f.pos !== 'All' || f.status !== 'all') ? '<i></i>' : ''}</button>
              <label class="fx-sort"><span>מיון</span><select data-mk-sort aria-label="מיון">${[['fp', 'דירוג כללי'], ['pts', 'נקודות'], ['reb', 'ריבאונדים'], ['ast', 'אסיסטים'], ['trend', 'מגמה']].map(([v, l]) => `<option value="${v}" ${f.sort === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label></div>
            ${f.open ? `<div class="fx-filters"><small>עמדה</small><div class="fx-chips">${chips('pos', [['All', 'הכל'], ['PG', 'PG'], ['SG', 'SG'], ['SF', 'SF'], ['PF', 'PF'], ['C', 'C']])}</div>
              <small>מצב רפואי</small><div class="fx-chips">${chips('status', [['all', 'הכל'], ['active', 'פעיל'], ['injured', 'פצוע'], ['suspended', 'מושהה']])}</div>
              <button type="button" class="fx-link" data-act="n:resetf">איפוס מסננים</button></div>` : ''}
          </header>
          <div class="fx-pad">
            <div class="fx-sec"><span class="fx-titleblock"><b class="fx-h2">שוק העברה חופשית</b><small data-mk-count>${m.ids.length} שחקנים זמינים</small></span>
              <span class="fx-viewtgl"><button type="button" class="${f.view === 'list' ? 'on' : ''}" data-act="n:view" data-arg="list" aria-label="תצוגת רשימה">${NI.rows}</button><button type="button" class="${f.view === 'grid' ? 'on' : ''}" data-act="n:view" data-arg="grid" aria-label="תצוגת כרטיסים">${NI.grid}</button></span></div>
            <ul class="fx-plist ${f.view === 'grid' ? 'is-grid' : ''}" data-mk-list>${m.html}</ul>
          </div>
        </div>
        <button type="button" class="fx-fab" data-tab="nba-add" aria-label="הוספת שחקן">${ICON.plus}</button>
        ${nbaTabs('nba-market')}${overlay()}
      </div>`;
    },
    'nba-add'() {
      const a = nba.add, steps = ['עמדה', 'שחקן', 'החלפה'];
      const stepper = `<ol class="fx-steps">${steps.map((s, i) => `<li class="${a.step > i + 1 ? 'done' : a.step === i + 1 ? 'on' : ''}"><i>${a.step > i + 1 ? ICON.check : i + 1}</i><span>${s}</span></li>`).join('')}</ol>`;
      let body = '';
      if (a.step === 1) body = `<b class="fx-h2">באיזו עמדה צריך חיזוק?</b><p class="fx-sub2">בחרו עמדה ונראה לכם את השחקנים החופשיים הכי טובים בה.</p>
        <div class="fx-posgrid">${['PG', 'SG', 'SF', 'PF', 'C'].map(pos => { const n = nba.market.filter(id => P(id).pos === pos).length, cur = nba.starters.find(id => P(id).pos === pos); return `<button type="button" class="fx-pos ${a.pos === pos ? 'on' : ''}" data-act="n:addpos" data-arg="${pos}"><b>${pos}</b><small>${n} זמינים</small><em>כרגע: ${cur ? P(cur).he : '—'}</em></button>`; }).join('')}</div>`;
      else if (a.step === 2) { const ids = nba.market.filter(id => P(id).pos === a.pos).sort((x, y) => P(y).fp - P(x).fp);
        body = `<b class="fx-h2">בחרו שחקן ${a.pos}</b><p class="fx-sub2">ממוינים לפי נקודות פנטזי למשחק.</p>
        <ul class="fx-pick-list">${ids.length ? ids.map((id, i) => `<li><button type="button" class="fx-opt ${a.pick === id ? 'on' : ''}" data-act="n:addpick" data-arg="${id}" style="--d:${i * .05}s">${av(id)}<span class="fx-nm"><b>${P(id).he}</b><span class="fx-meta">${stat(id)}<small>${P(id).fp} FP · ${P(id).pts} נק׳</small></span></span><i class="fx-radio"></i></button></li>`).join('') : '<li class="fx-empty">אין שחקנים חופשיים בעמדה הזו כרגע.</li>'}</ul>`; }
      else if (a.step === 3) { const p = P(a.pick);
        body = `<div class="fx-incoming">${av(a.pick, 'fx-av--lg')}<span class="fx-nm"><small>נכנס לקבוצה</small><b>${p.he}</b><small dir="ltr">#${p.num} · ${p.pos} · ${p.fp} FP</small></span></div>
        <b class="fx-h2">את מי להחליף?</b><p class="fx-sub2">השחקן שתבחרו יחזור לשוק החופשי.</p>
        <ul class="fx-pick-list">${mine().map((id, i) => `<li><button type="button" class="fx-opt ${a.out === id ? 'on' : ''}" data-act="n:addout" data-arg="${id}" style="--d:${i * .04}s">${av(id)}<span class="fx-nm"><b>${P(id).he}</b><span class="fx-meta"><small>${nba.starters.includes(id) ? 'חמישייה' : 'ספסל'} · ${P(id).fp} FP</small></span></span><i class="fx-radio"></i></button></li>`).join('')}</ul>`; }
      else { const p = P(a.pick);
        body = `<div class="fx-success"><span class="fx-success__ring">${ICON.check}</span><b>${p.he} הצטרף לקבוצה!</b><p>${P(a.out).he} חזר לשוק החופשי. ההרכב שלכם עודכן.</p>
        <button type="button" class="fx-btn" data-tab="nba-lineup">למסך ההרכב</button><button type="button" class="fx-btn fx-btn--ghost" data-act="n:addagain">הוספת שחקן נוסף</button></div>`; }
      const can = (a.step === 1 && a.pos) || (a.step === 2 && a.pick) || (a.step === 3 && a.out);
      return `<div class="ph-app-screen fx" dir="rtl" lang="he">
        <header class="fx-top fx-top--sm fx-top--flow"><div class="fx-top__bar">${a.step > 1 && a.step < 4 ? `<button type="button" class="fx-icobtn" data-act="n:addback" aria-label="חזרה">${ICON.fwd}</button>` : '<span></span>'}<b class="fx-top__h">הוספת שחקן</b><span class="fx-top__step">${Math.min(a.step, 3)}/3</span></div>${a.step < 4 ? stepper : ''}</header>
        <div class="fx-scroll fx-scroll--flow" data-scroll><div class="fx-pad">${body}</div></div>
        ${a.step < 4 ? `<div class="fx-flowbar"><button type="button" class="fx-btn" data-act="n:addnext" ${can ? '' : 'disabled'}>${a.step === 3 ? 'אישור החלפה' : 'המשך'}</button></div>` : ''}
        ${nbaTabs('nba-add')}${overlay()}
      </div>`;
    },
    'nba-lineup'() {
      const row = (id, i) => { const p = P(id); return `<li><button type="button" class="fx-lrow" data-act="n:sheet" data-arg="${id}" style="--d:${i * .04}s">${av(id)}<span class="fx-nm"><b>${p.he}</b><span class="fx-meta">${stat(id)}${p.team ? `<em class="fx-team">${p.team}</em>` : ''}<small dir="ltr">FG ${p.fg}%</small></span></span><span class="fx-score">${p.fp}<small>FP</small></span><span class="fx-kebab">${NI.dots}</span></button></li>`; };
      const spots = [['PG', 50, 80], ['SG', 18, 58], ['SF', 82, 58], ['PF', 28, 26], ['C', 72, 26]];
      const body = nba.lview === 'list'
        ? `<div class="fx-sec"><b>חמישייה פותחת</b><small class="fx-pill">${nba.starters.reduce((s, id) => s + P(id).fp, 0).toFixed(1)} FP</small></div><ul class="fx-list">${nba.starters.map(row).join('')}</ul>
           <div class="fx-sec"><b>ספסל</b><small class="fx-pill fx-pill--soft">${nba.bench.length} שחקנים</small></div><ul class="fx-list">${nba.bench.map((id, i) => row(id, i + 5)).join('')}</ul>
           <p class="fx-tip">טיפ: לחצו על שחקן כדי להחליף, להעביר לספסל או לשחרר.</p>`
        : `<div class="fx-court" dir="ltr">${spots.map(([pos, x, y]) => { const id = nba.starters.find(s => P(s).pos === pos) || nba.starters[0], p = P(id); return `<button type="button" class="fx-spot" style="left:${x}%;top:${y}%;--c:${p.c}" data-act="n:sheet" data-arg="${id}"><span class="fx-spot__pos">${p.pos}</span><span class="fx-spot__num">#${p.num}</span></button>`; }).join('')}</div>
           <p class="fx-tip">לחצו על שחקן במגרש לפעולות.</p>`;
      return `<div class="ph-app-screen fx" dir="rtl" lang="he">
        <div class="fx-scroll" data-scroll>
          <header class="fx-top fx-top--sm"><div class="fx-top__bar"><b class="fx-top__h">ההרכב שלי</b><span class="fx-top__step" dir="ltr">Haifa Hoopers</span></div>
            <div class="fx-seg fx-seg--top">${[['list', 'רשימה'], ['court', 'מגרש']].map(([k, l]) => `<button type="button" class="${nba.lview === k ? 'on' : ''}" data-act="n:lview" data-arg="${k}">${l}</button>`).join('')}</div></header>
          <div class="fx-pad">${body}</div>
        </div>
        ${nbaTabs('nba-lineup')}${overlay()}
      </div>`;
    },
    'nba-me'() {
      const sw = (k, l, s) => `<button type="button" class="fx-set" data-act="n:toggle" data-arg="${k}" role="switch" aria-checked="${nba[k]}"><span><b>${l}</b><small>${s}</small></span><i class="fx-switch ${nba[k] ? 'on' : ''}"></i></button>`;
      return `<div class="ph-app-screen fx" dir="rtl" lang="he">
        <div class="fx-scroll" data-scroll>
          <header class="fx-top fx-top--me"><span class="fx-me-av">YD</span><b class="fx-top__title">יובל דהן</b><small class="fx-top__eyebrow">מנהל קבוצה · ליגת חיפה · 12 קבוצות</small>
            <div class="fx-kpis"><div><em>9–3</em><small>מאזן</small></div><div><em>#3</em><small>דירוג</small></div><div><em>${nba.fav.size}</em><small>מועדפים</small></div></div></header>
          <div class="fx-pad">
            <div class="fx-sec"><b>התראות</b></div>
            <div class="fx-group">${sw('notif', 'התראות משחק', 'סיום משחק ועדכוני ניקוד')}${sw('injury', 'עדכוני פציעות', 'כשאחד השחקנים שלך נפצע')}</div>
            <div class="fx-sec"><b>חשבון</b></div>
            <div class="fx-group">
              <button type="button" class="fx-set" data-go="nba-about"><span><b>על האפליקציה</b><small>גרסה 2026 · עיצוב: יובל דהן</small></span>${ICON.back}</button>
              <button type="button" class="fx-set" data-act="n:favs"><span><b>השחקנים המועדפים שלי</b><small>${nba.fav.size} שחקנים</small></span>${ICON.back}</button>
              <button type="button" class="fx-set fx-set--danger" data-act="n:asklogout"><span><b>התנתקות</b></span></button>
            </div>
          </div>
        </div>
        ${nbaTabs('nba-me')}${overlay()}
      </div>`;
    },
    'nba-about'() {
      return `<div class="ph-app-screen fx" dir="rtl" lang="he">
        <div class="fx-scroll" data-scroll>
          <header class="fx-top fx-top--sm"><div class="fx-top__bar"><button type="button" class="fx-icobtn" data-back aria-label="חזרה">${ICON.fwd}</button><b class="fx-top__h">על האפליקציה</b><span></span></div></header>
          <div class="fx-pad fx-about"><span class="fx-appicon">${NI.ballCrown}</span><b class="fx-h2">פנטזי 26</b>
            <p>אפליקציית פנטזי NBA בעברית מלאה: שוק העברות, ניהול הרכב, דפי שחקנים וסטטיסטיקות. עוצבה ב־Figma ונבנתה כאב־טיפוס אינטראקטיבי לתיק העבודות.</p>
            <div class="fx-group">${[['עיצוב UX/UI', 'יובל דהן'], ['גופן', 'Heebo'], ['צבעים', 'כחול #0635EF · סגול #6470F7'], ['נתונים', 'אבדיה ודוראנט: ממוצעי <bdi dir="ltr">2025–26</bdi>. שאר השחקנים בדיוניים.']].map(([a, b]) => `<div class="fx-set"><span><b>${a}</b><small>${b}</small></span></div>`).join('')}</div>
          </div>
        </div>
        ${nbaTabs('nba-me')}
      </div>`;
    },
    'nba-player'(id) {
      const p = P(id) || P('deni'), L = log(id), max = Math.max(...L.map(g => g.pts)), fav = nba.fav.has(id), in_ = onTeam(id);
      const last = L.slice(-4), w = k => (last.reduce((s, g) => s + g[k], 0) / last.length).toFixed(1);
      const tabs = { info: 'כללי', games: 'משחקים', news: 'עדכונים', stats: 'סטטיסטיקות' };
      const body = nba.ptab === 'info'
        ? `<div class="fx-bio">${[['קבוצה', p.team ? `${p.city} · ${p.team}` : 'שחקן בדיוני'], ['עמדה', p.pos], ['מספר', '#' + p.num], ['מצב', STATUS[p.status]], ['אחוזי שדה', p.fg + '%'], ['נק׳ פנטזי', p.fp]].map(([a, b]) => `<div><small>${a}</small><b>${b}</b></div>`).join('')}</div>
           <div class="fx-sec"><b>משחקים קרובים</b><span class="fx-swipe" aria-hidden="true">החליקו<i>←</i></span></div>
           <div class="fx-games fx-games--sm" data-hscroll>${OPP.slice(0, 5).map((o, i) => `<div class="fx-game"><span class="fx-game__t">${['היום', 'מחר', 'ה׳', 'ש׳', 'א׳'][i]} · ${['03:00', '05:30', '02:00', '04:00', '22:30'][i]}</span><div class="fx-game__m" dir="ltr"><b>${p.team || 'FA'}</b><span class="vs">vs</span><b>${o}</b></div></div>`).join('')}</div>
           <div class="fx-dots" data-dots>${[0, 1, 2, 3, 4].map(i => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>`
        : nba.ptab === 'games'
        ? `<div class="fx-sec"><b>יומן משחקים</b><small class="fx-note">דמו</small></div><div class="fx-table" dir="ltr"><div class="fx-tr fx-th"><span>DATE</span><span>OPP</span><span>PTS</span><span>REB</span><span>AST</span></div>${L.slice().reverse().map(g => `<div class="fx-tr"><span>${g.d}</span><span>${g.o}</span><span><b>${g.pts}</b></span><span>${g.reb}</span><span>${g.ast}</span></div>`).join('')}</div>`
        : nba.ptab === 'news'
        ? `<ul class="fx-news">${[[`${p.he.split(' ')[0]} ${p.trend >= 0 ? 'במגמת עלייה' : 'בירידה'} של ${Math.abs(p.trend)}% בנקודות פנטזי`, 'לפני שעתיים'], [`${STATUS[p.status] === 'פעיל' ? 'צפוי לפתוח במשחק הבא' : 'סטטוס: ' + STATUS[p.status]}`, 'היום'], [`${in_ ? 'נמצא בהרכב שלך' : 'זמין בשוק החופשי'} · ${nba.fav.has(id) ? 'במועדפים' : 'לא במועדפים'}`, 'עכשיו']].map(([t, d]) => `<li><span class="fx-news__dot"></span><span><b>${t}</b><small>${d} · דמו</small></span></li>`).join('')}</ul>`
        : `<div class="fx-sec"><b>השבוע האחרון</b><small class="fx-note">דמו</small></div>
           <div class="fx-avg"><div><small>ממוצע עונה</small><b>${p.pts}</b></div><div><small>ממוצע שבוע אחרון</small><b>${w('pts')}</b></div></div>
           <div class="fx-chart">${L.map((g, i) => `<span style="--h:${g.pts / max * 100}%;--d:${i * .04}s"><em>${g.pts}</em><u>${g.d}</u></span>`).join('')}</div>`;
      return `<div class="ph-app-screen fx fx--player" dir="rtl" lang="he">
        <div class="fx-scroll" data-scroll>
          <header class="fx-hero" style="--c:${p.c}">
            <div class="fx-hero__bar"><button type="button" class="fx-icobtn" data-back aria-label="חזרה">${ICON.fwd}</button><button type="button" class="fx-icobtn ${fav ? 'on' : ''}" data-act="n:fav" data-arg="${id}" aria-label="מועדפים" aria-pressed="${fav}">${NI.star}</button></div>
            <span class="fx-hero__num" aria-hidden="true">${p.num}</span>
            <b class="fx-hero__name">${p.he}</b>
            <small class="fx-hero__meta" dir="ltr">#${p.num} · ${p.pos}${p.team ? ' · ' + p.team : ''}${p.real ? ' · 2025–26' : ''}</small>
            <div class="fx-hero__stats" dir="ltr">${[['PTS', p.pts.toFixed(1)], ['REB', p.reb], ['AST', p.ast], ['FG%', p.fg]].map(([l, v]) => `<span><b>${v}</b>${l}</span>`).join('')}</div>
          </header>
          <div class="fx-seg">${Object.entries(tabs).map(([k, l]) => `<button type="button" class="${nba.ptab === k ? 'on' : ''}" data-act="n:ptab" data-arg="${k}">${l}</button>`).join('')}</div>
          <div class="fx-pad">${body}</div>
        </div>
        <div class="fx-flowbar">${in_ ? `<button type="button" class="fx-btn fx-btn--ghost" data-act="n:sheet" data-arg="${id}">בקבוצה שלך · ניהול</button>` : `<button type="button" class="fx-btn" data-act="n:quickadd" data-arg="${id}">הוספה לקבוצה</button>`}</div>
        ${overlay()}
      </div>`;
    },
  };
  Object.assign(SCREENS, NBA_SCREENS);

  /* ---------- Escape My Mind · Yovel's Godot game (itch.io) ---------- */
  // url: itch.io's official embed for other websites. embed: set false where iframes of other sites are blocked.
  const GAME = { url: 'https://itch.io/embed-upload/11926233?color=1c1b19', embed: true, page: 'https://depressedrhino.itch.io/escape-my-mind', cover: 'https://img.itch.zone/aW1nLzE4NDg2NjEyLnBuZw==/original/6bZ6am.png', w: 480, h: 720 };
  Object.assign(SCREENS, {
    'game-home'() {
      return `<div class="ph-app-screen gm">
        <div class="gm-fog" aria-hidden="true"></div>
        <div class="gm-splash">
          <span class="gm-badge">My First Game Jam</span>
          <div class="gm-cover"><img src="${GAME.cover}" alt="Escape My Mind cover art" onerror="this.remove()" /><span class="gm-cover__fallback">${GAME_ICON}</span></div>
          <b class="gm-title">ESCAPE<br />MY MIND</b>
          <p class="gm-tag">You need to avoid the monsters in your head.</p>
          <div class="gm-chips"><span>Godot</span><span>HTML5</span><span>Dodge</span><span>Short</span></div>
          <button type="button" class="gm-play" data-go="game-play"><span>Play</span><i>▶</i></button>
          <a class="gm-link" href="${GAME.page}" target="_blank" rel="noopener">View on itch.io ↗</a>
          <small class="gm-credit">Made by Yovel (DepressedRhino) in Godot</small>
        </div>
      </div>`;
    },
    'game-play'() {
      return `<div class="ph-app-screen gm gm--play">
        <div class="gm-bar"><button type="button" class="gm-back" data-back aria-label="Back">${ICON.back}<span>Back</span></button><b>Escape My Mind</b><a class="gm-ext" href="${GAME.page}" target="_blank" rel="noopener" aria-label="Open on itch.io">↗</a></div>
        ${GAME.embed ? `<div class="gm-stage" data-gm-stage>
          <div class="gm-loading"><i></i><span>Loading the game…</span></div>
          <iframe class="gm-frame" src="${GAME.url}" title="Escape My Mind, a game by Yovel" width="${GAME.w}" height="${GAME.h}" allow="autoplay; fullscreen; gamepad" allowfullscreen loading="eager" referrerpolicy="no-referrer-when-downgrade" onload="this.previousElementSibling && this.previousElementSibling.classList.add('is-done')"></iframe>
        </div>
        <p class="gm-help">Not loading? <a href="${GAME.page}" target="_blank" rel="noopener">Play it on itch.io</a></p>`
        : `<div class="gm-splash gm-out"><div class="gm-cover"><img src="${GAME.cover}" alt="" onerror="this.remove()" /><span class="gm-cover__fallback">${GAME_ICON}</span></div>
          <b class="gm-title">Play it on itch.io</b><p class="gm-tag">This preview can't load games from other sites, so the game opens on its itch.io page in a new tab.</p>
          <a class="gm-play" href="${GAME.page}" target="_blank" rel="noopener"><span>Open the game</span><i>↗</i></a></div>`}
      </div>`;
    },
  });
  // scale the 480×720 game to fit the phone screen
  function fitGame(view) {
    const st = $('[data-gm-stage]', view); if (!st) return;
    const f = $('.gm-frame', st), sc = Math.min(st.clientWidth / GAME.w, st.clientHeight / GAME.h);
    f.style.transform = `translate(-50%, -50%) scale(${sc})`;
  }

  function nbaAct(act, arg, b) {
    const a = nba.add;
    const close = () => { nba.sheet = null; nba.dialog = null; };
    switch (act) {
      case 'close': close(); return refresh();
      case 'f': nba.f[b.dataset.k] = arg; tick('filter'); return refresh();
      case 'resetf': nba.f.pos = 'All'; nba.f.status = 'all'; nba.f.q = ''; return refresh();
      case 'toggle-filters': nba.f.open = !nba.f.open; return refresh();
      case 'view': nba.f.view = arg; return refresh();
      case 'fav': nba.fav.has(arg) ? nba.fav.delete(arg) : nba.fav.add(arg); phToast(nba.fav.has(arg) ? 'נוסף למועדפים' : 'הוסר מהמועדפים', true); return refresh();
      case 'quickadd': close(); Object.assign(a, { step: 3, pos: P(arg).pos, pick: arg, out: nba.starters.find(id => P(id).pos === P(arg).pos) || null }); return go('nba-add', null, 'tab');
      case 'addpos': a.pos = arg; a.pick = null; return refresh();
      case 'addpick': a.pick = arg; return refresh();
      case 'addout': a.out = arg; return refresh();
      case 'addback': a.step = Math.max(1, a.step - 1); return refresh();
      case 'addnext':
        if (a.step === 1 && a.pos) { a.step = 2; a.pick = null; }
        else if (a.step === 2 && a.pick) { a.step = 3; a.out = nba.starters.find(id => P(id).pos === a.pos) || null; }
        else if (a.step === 3 && a.out) {
          const inS = nba.starters.indexOf(a.out), inB = nba.bench.indexOf(a.out);
          if (inS >= 0) nba.starters[inS] = a.pick; else nba.bench[inB] = a.pick;
          nba.market = nba.market.filter(m => m !== a.pick).concat(a.out);
          a.step = 4; tick('draft'); if (!REDUCED) setTimeout(() => confetti(40, .45), 150);
        }
        return refresh();
      case 'addagain': Object.assign(a, { step: 1, pos: null, pick: null, out: null }); return refresh();
      case 'lview': nba.lview = arg; return refresh();
      case 'lineupcourt': nba.lview = 'court'; return go('nba-lineup', null, 'tab');
      case 'sheet': nba.sheet = arg; return refresh();
      case 'profile': close(); refresh(); return go('nba-player', arg, 'push');
      case 'swapspot': {
        const p = P(arg); close();
        if (nba.starters.includes(arg)) {
          const sub = nba.bench.find(id => P(id).pos === p.pos) || nba.bench[0];
          if (!sub) { phToast('אין שחקן על הספסל להחלפה', true); return refresh(); }
          nba.starters[nba.starters.indexOf(arg)] = sub; nba.bench[nba.bench.indexOf(sub)] = arg; phToast(`${P(sub).he} נכנס לחמישייה`, true);
        } else {
          const outS = nba.starters.find(id => P(id).pos === p.pos) || nba.starters[0];
          nba.starters[nba.starters.indexOf(outS)] = arg; nba.bench[nba.bench.indexOf(arg)] = outS; phToast(`${p.he} נכנס לחמישייה`, true);
        }
        return refresh();
      }
      case 'replace': close(); Object.assign(a, { step: 2, pos: P(arg).pos, pick: null, out: arg }); return go('nba-add', null, 'tab');
      case 'askrelease': nba.sheet = null; nba.dialog = { title: 'לשחרר את השחקן?', text: `${P(arg).he} יחזור לשוק החופשי וקבוצות אחרות יוכלו לצרף אותו.`, ok: 'release', okLabel: 'שחרור', arg, danger: true }; return refresh();
      case 'release': {
        close(); const s = nba.starters.indexOf(arg);
        if (s >= 0) { const sub = nba.bench.find(id => P(id).pos === P(arg).pos) || nba.bench[0]; if (sub) { nba.starters[s] = sub; nba.bench = nba.bench.filter(x => x !== sub); } else nba.starters.splice(s, 1); }
        else nba.bench = nba.bench.filter(x => x !== arg);
        nba.market.push(arg); phToast(`${P(arg).he} שוחרר לשוק`, true); return refresh();
      }
      case 'toggle': nba[arg] = !nba[arg]; return refresh();
      case 'notifs': phToast('אין התראות חדשות', true); return;
      case 'favs': nba.f.q = ''; nba.f.status = 'all'; nba.f.pos = 'All'; phToast(`${nba.fav.size} מועדפים · מסומנים בכוכב בשוק`, true); return go('nba-market', null, 'tab');
      case 'asklogout': nba.dialog = { title: 'להתנתק?', text: 'זהו אב־טיפוס, אז שום דבר לא באמת יימחק.', ok: 'logout', okLabel: 'התנתקות' }; return refresh();
      case 'logout': close(); refresh(); phToast('התנתקת (דמו)', true); return setTimeout(goHome, 700);
      case 'gomarket-injured': nba.f.status = 'all'; nba.f.open = true; return go('nba-market', null, 'tab');
    }
  }

  /* ---------- navigation ---------- */
  let cur = null, stack = [], lastLaunch = null, busy = false, dragMoved = false;
  const D = REDUCED ? 1 : 1;
  function render(id, arg) { const el = document.createElement('div'); el.className = 'ph-view'; el.dataset.view = id; el.innerHTML = SCREENS[id](arg); el._arg = arg; return el; }
  function setTheme(id) { if (id.startsWith('game')) { root.dataset.theme = 'dark'; root.dataset.app = 'game'; if (id === 'game-play' && GAME.embed) requestAnimationFrame(() => fitGame(cur)); return; } const n = id.startsWith('nba'); root.dataset.theme = n ? 'dark' : 'light'; root.dataset.app = n ? 'nba' : id.startsWith('pet') ? 'pet' : id.startsWith('cat') ? 'cat' : 'home'; if (id === 'nba-player') tick('player'); }
  function go(id, arg, mode = 'push') {
    if (busy && mode !== 'refresh') return;
    const next = render(id, arg), prev = cur; views.appendChild(next); setTheme(id);
    if (mode === 'refresh' && prev) { const a = $$('[data-scroll],[data-hscroll]', prev), b2 = $$('[data-scroll],[data-hscroll]', next); a.forEach((el, i) => { if (b2[i]) { b2[i].scrollTop = el.scrollTop; b2[i].scrollLeft = el.scrollLeft; } }); }
    if (mode === 'push') stack.push({ id: prev.dataset.view, arg: prev._arg });
    if (mode === 'launch' || mode === 'home' || mode === 'tab') stack = [];
    cur = next;
    if (!prev || REDUCED || mode === 'refresh') { if (prev) prev.remove(); return; }
    busy = true;
    const rtl = id.startsWith('nba') ? -1 : 1, done = () => { prev.remove(); busy = false; };
    const o = { duration: 420 * D, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' };
    if (mode === 'launch') {
      const r = lastLaunch && lastLaunch.getBoundingClientRect(), rr = root.getBoundingClientRect();
      const ox = r ? ((r.left + r.width / 2 - rr.left) / rr.width * 100) : 50, oy = r ? ((r.top + r.height / 2 - rr.top) / rr.height * 100) : 50;
      next.style.transformOrigin = `${ox}% ${oy}%`;
      next.animate([{ transform: 'scale(.15)', opacity: 0, borderRadius: '40px' }, { transform: 'scale(1)', opacity: 1, borderRadius: '0' }], { ...o, duration: 480 * D });
      prev.animate([{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(.92)', opacity: 0 }], o).onfinish = done;
    } else if (mode === 'home') {
      next.animate([{ transform: 'scale(1.08)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], o);
      prev.style.transformOrigin = '50% 70%';
      prev.animate([{ transform: 'translateY(0) scale(1)', opacity: 1, borderRadius: '0' }, { transform: 'translateY(-10%) scale(.3)', opacity: 0, borderRadius: '60px' }], o).onfinish = done;
    } else if (mode === 'push' || mode === 'pop') {
      const s = mode === 'push' ? 1 : -1;
      next.animate([{ transform: `translateX(${100 * s * rtl}%)` }, { transform: 'translateX(0)' }], o);
      prev.animate([{ transform: 'translateX(0)', filter: 'brightness(1)' }, { transform: `translateX(${-30 * s * rtl}%)`, filter: 'brightness(.85)' }], o).onfinish = done;
    } else {
      next.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { ...o, duration: 260 });
      prev.animate([{ opacity: 1 }, { opacity: 0 }], { ...o, duration: 200 }).onfinish = done;
    }
  }
  function refresh() { go(cur.dataset.view, cur._arg, 'refresh'); }
  function back() { const s = stack.pop(); if (s) go(s.id, s.arg, 'pop'); }
  function launch(app, fromEl) {
    lastLaunch = fromEl || $(`.ph-app[data-open="${app}"]`, root);
    if (!cur.dataset.view.startsWith('home')) { go('home', null, 'home'); setTimeout(() => launch(app), 460); return; }
    go(app === 'nba' ? 'nba-home' : app === 'game' ? 'game-home' : app === 'cat' ? 'cat-home' : 'pet-home', null, 'launch'); tick('open');
  }
  function goHome() { if (cur.dataset.view === 'home') return; go('home', null, 'home'); tick('home'); }

  /* ---------- feedback ---------- */
  let tt;
  function phToast(msg, rtl) { toastEl.textContent = msg; toastEl.dir = rtl ? 'rtl' : 'ltr'; toastEl.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('is-on'), 1700); }
  const done = new Set();
  function tick(k) {
    if (done.has(k)) return; done.add(k);
    const li = $(`[data-try="${k}"]`); if (li) li.classList.add('is-done');
    if ($$('[data-tries] li').every(l => l.classList.contains('is-done')) && !done.has('all')) done.add('all'), setTimeout(() => { toast('You tried everything. Thanks for playing with the prototypes!'); confetti(70, .5); }, 600);
  }
  function flyToCart(fromEl) {
    if (REDUCED || !fromEl) return;
    const target = $('[data-tab="pet-cart"]', cur), r1 = fromEl.getBoundingClientRect(), r2 = target && target.getBoundingClientRect(), rr = root.getBoundingClientRect();
    if (!r2) return;
    const dot = document.createElement('span'); dot.className = 'ph-fly'; root.appendChild(dot);
    const x1 = r1.left + r1.width / 2 - rr.left, y1 = r1.top + r1.height / 2 - rr.top, x2 = r2.left + r2.width / 2 - rr.left, y2 = r2.top + 8 - rr.top;
    dot.animate([{ transform: `translate(${x1}px,${y1}px) scale(1)` }, { transform: `translate(${(x1 + x2) / 2}px,${Math.min(y1, y2) - 60}px) scale(1.2)`, offset: .45 }, { transform: `translate(${x2}px,${y2}px) scale(.4)` }], { duration: 650, easing: 'cubic-bezier(.4,0,.2,1)' }).onfinish = () => dot.remove();
  }

  /* ---------- events ---------- */
  function onClick(e) {
    if (e.target.matches('.fx-dim')) { nba.sheet = null; nba.dialog = null; refresh(); return; }
    if (dragMoved) { dragMoved = false; return; }
    const b = e.target.closest('button'); if (!b || !root.contains(b)) return;
    if (b.dataset.open) return launch(b.dataset.open, b.querySelector('.app-ico'));
    if (b.hasAttribute('data-back')) return back();
    if (b.dataset.tab) { if (b.dataset.tab !== cur.dataset.view) go(b.dataset.tab, null, 'tab'); return; }
    if (b.dataset.go) return go(b.dataset.go, b.dataset.arg, 'push');
    const act = b.dataset.act, arg = b.dataset.arg;
    if (act && act.startsWith('n:')) return nbaAct(act.slice(2), arg, b);
    if (act && act.startsWith('c:')) {
      const a = act.slice(2);
      if (a === 'start') { kitty.on = true; phToast(`Tracking ${kitty.name}`); }
      else if (a === 'pause') kitty.on = false;
      else if (a === 'finish') { kitty.trips.unshift({ t: 'New adventure', d: 'Just now', m: kitty.m, min: Math.max(1, Math.round(kitty.sec / 60)) }); kitty.on = false; kitty.sec = 0; kitty.m = 0; phToast('Trip saved'); return go('cat-home', null, 'tab'); }
      return refresh();
    }
    if (act === 'cat') { pet.cat = arg; refresh(); }
    else if (act === 'add') {
      pet.cart[arg] = (pet.cart[arg] || 0) + 1; flyToCart(b); tick('cart');
      setTimeout(() => { const keep = cur; refresh(); const badge = $('[data-tab="pet-cart"] .ph-badge', cur); if (badge) badge.animate([{ transform: 'scale(1.8)' }, { transform: 'scale(1)' }], { duration: 400, easing: 'cubic-bezier(.34,1.56,.64,1)' }); }, REDUCED ? 0 : 600);
      phToast('Added to cart');
    } else if (act === 'qty') { pet.cart[arg] = Math.max(0, (pet.cart[arg] || 0) + +b.dataset.d); if (!pet.cart[arg]) delete pet.cart[arg]; refresh(); }
    else if (act === 'checkout') { pet.cart = {}; refresh(); phToast('Order placed! (demo)'); }
  }

  function init() {
    cur = render('home'); views.appendChild(cur); setTheme('home');
    root.addEventListener('click', onClick);
    $('[data-ph-home]').addEventListener('click', goHome);
    // swipe up on the home bar area
    let sy = null;
    root.addEventListener('pointerdown', e => { const r = root.getBoundingClientRect(); sy = e.clientY > r.bottom - 40 ? e.clientY : null; });
    root.addEventListener('pointerup', e => { if (sy !== null && sy - e.clientY > 30) goHome(); sy = null; });
    root.addEventListener('keydown', e => { if (e.key === 'Escape') goHome(); });
    $$('[data-launch]').forEach(b => b.addEventListener('click', () => { launch(b.dataset.launch); root.scrollIntoView({ block: 'nearest', behavior: REDUCED ? 'auto' : 'smooth' }); }));
    setInterval(() => {
      if (!kitty.on) return; kitty.sec++; kitty.m += 1 + Math.round(Math.random() * 2);
      const t = $('[data-ct-time]', root), d = $('[data-ct-dist]', root);
      if (t) t.textContent = mmss(kitty.sec); if (d) d.textContent = kitty.m + ' m';
    }, 1000);
    // live clock + live score
    const clock = () => { const t = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); $('[data-clock]').textContent = t; const w = $('.ph-widget__time', root); if (w) w.textContent = t; };
    clock(); setInterval(clock, 15000);
    setInterval(() => {
      if (!cur || cur.dataset.view !== 'nba-home') return;
      const k = Math.random() > .5 ? 0 : 1; nba.live[k] += Math.random() > .6 ? 3 : 2;
      if (nba.live[0] > 135) nba.live = [96, 101];
      const el = $$('[data-live-score] em', cur)[k]; if (el) { el.textContent = nba.live[k]; el.animate([{ transform: 'scale(1.35)', color: '#C8C6FA' }, { transform: 'scale(1)' }], { duration: 500, easing: 'cubic-bezier(.34,1.56,.64,1)' }); }
    }, 2600);
    // carousel dots follow the horizontal scroll (Figma note: make sideways scrolling obvious)
    root.addEventListener('scroll', e => {
      const g = e.target; if (!g.matches || !g.matches('[data-hscroll]')) return;
      const dots = g.nextElementSibling && g.nextElementSibling.matches('[data-dots]') ? $$('i', g.nextElementSibling) : [];
      const i = Math.round(Math.abs(g.scrollLeft) / (g.firstElementChild.offsetWidth + 10));
      dots.forEach((d, k) => d.classList.toggle('on', k === i));
    }, true);
    // drag to scroll carousels with a mouse
    let hd = null;
    root.addEventListener('pointerdown', e => { const h = e.target.closest('[data-hscroll]'); if (!h || e.pointerType !== 'mouse') return; hd = { h, x: e.clientX, s: h.scrollLeft }; h.style.scrollSnapType = 'none'; });
    addEventListener('pointermove', e => { if (!hd) return; const dx = e.clientX - hd.x; if (Math.abs(dx) > 5) dragMoved = true; hd.h.scrollLeft = hd.s - dx; });
    addEventListener('pointerup', () => { if (!hd) return; hd.h.style.scrollSnapType = ''; hd = null; setTimeout(() => { dragMoved = false; }, 0); });
    // live search + sort in the free-agent market
    root.addEventListener('input', e => {
      if (!e.target.matches('[data-mk-search]')) return;
      nba.f.q = e.target.value; const m = marketList();
      const list = $('[data-mk-list]', cur), cnt = $('[data-mk-count]', cur);
      if (list) list.innerHTML = m.html; if (cnt) cnt.textContent = `${m.ids.length} שחקנים זמינים`;
      if (nba.f.q.length > 1) tick('filter');
    });
    root.addEventListener('change', e => { if (e.target.matches('[data-mk-sort]')) { nba.f.sort = e.target.value; tick('filter'); refresh(); } });
  }
  return { init };
})();

/* ==========================================================
   BOOT
   ========================================================== */
async function boot() {
  scrollTo(0, 0);
  wireLinks(); drawSVGPatterns(); buildSpecs(); buildWorks(); CaseView.init(); buildTools(); buildAbilities(); Phone.init(); renderSlots(); tilt();
  App.initScroll();
  sectionAnimations();

  Hero.on('onReveal', (v, instant) => HeroUI.announce(v, instant));
  Hero.on('onSkip', () => HeroUI.skip());
  Hero.on('onReboxed', () => {});
  $$('[data-rebox]').forEach(b => b.addEventListener('click', () => {
    if (scrollY > 50) { App.lenis ? App.lenis.scrollTo(0, { duration: 1.2, onComplete: () => Hero.rebox() }) : (scrollTo({ top: 0, behavior: 'smooth' }), setTimeout(() => Hero.rebox(), 700)); }
    else Hero.rebox();
  }));

  // wait briefly for fonts so the box print uses the right typefaces
  try {
    await Promise.race([
      Promise.all([document.fonts.load('700 100px "Inter Tight"'), document.fonts.load('600 20px "JetBrains Mono"'), document.fonts.load('800 100px "Inter Tight"')]),
      new Promise(r => setTimeout(r, 2200)),
    ]);
  } catch { /* fonts optional */ }
  Hero.init();
  if (REDUCED) setTimeout(() => Hero.openInstant(), 400);
  // deep links like yoursite.com/#work open the box and jump to that section
  const deep = location.hash && !location.hash.startsWith('#case-') && $(location.hash);
  if (deep && deep.closest('main') && deep.id !== 'top') {
    let tries = 0;
    const iv = setInterval(() => {
      Hero.openInstant();
      if (!document.documentElement.classList.contains('is-closed') || ++tries > 40) {
        clearInterval(iv);
        setTimeout(() => { if (App.lenis) App.lenis.scrollTo(deep, { offset: -20, immediate: true, force: true }); else deep.scrollIntoView(); }, 2400);
      }
    }, 300);
  }
}
boot();
