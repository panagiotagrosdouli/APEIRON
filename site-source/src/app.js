import { mount } from './scene.js';
const $ = (i) => document.getElementById(i), all = (s) => [...document.querySelectorAll(s)];
const EL = {
  skip: 'Μετάβαση στο περιεχόμενο', nav1: 'Τι κάνουμε', nav2: 'Αποστολή', nav3: 'Πού βρισκόμαστε', nav4: 'Μίλησέ μας',
  h1: 'Για τη δουλειά που δεν τελειώνει ποτέ', sub: 'Φτιάχνουμε ρομπότ που φροντίζουν όσα κρατούν τον κόσμο σε λειτουργία: λιμάνια, δρόμους, βιομηχανία, ενέργεια.', cta: 'Μίλησέ μας',
  j1h: 'Να μη σβήνει το φως', j1: 'Γύροι σε φωτοβολταϊκά πάρκα και υποσταθμούς, για να βρεθεί το κομμάτι που υπερθερμαίνεται πριν χαλάσει.',
  j2h: 'Η ρωγμή φαίνεται νωρίς', j2: 'Σήραγγες και δρόμοι, με τον ίδιο έλεγχο κάθε φορά, ώστε η μικρή ζημιά να φαίνεται όσο είναι ακόμη μικρή.',
  j3h: 'Παίρνει τη νυχτερινή βάρδια', j3: 'Μετρήσεις, έλεγχοι και μεταφορές σε εργοστάσια και αποθήκες, τις ώρες που δεν τις θέλει κανείς.',
  j4h: 'Γυρίζει όλο το λιμάνι', j4: 'Προβλήτες, στοίβες, δεξαμενές. Μεγάλες αποστάσεις, αλμύρα και πάντα κάτι να ελεγχθεί.',
  j5h: 'Ένα ρομπότ, πολλά εργαλεία', j5: 'Κάμερα, βραχίονας ή σαρωτής βιδώνουν στην ίδια πλάκα. Όταν χαλάσει ένα κομμάτι, βγαίνει με συνηθισμένα εργαλεία.',
  m1: 'Ο κόσμος χτίζει γρήγορα. Όσα έχτισε τα φροντίζει αργά, με το χέρι και συχνά πολύ αργά.', m2: 'Θέλουμε μηχανές που αναλαμβάνουν τον γύρο που κανείς δεν προλαβαίνει να τελειώσει: έλεγχος, καθαρισμός, επισκευή, ξανά από την αρχή.',
  wh: 'Όλοι κόβουν την κορδέλα. Λίγοι ξαναγυρνούν.', w1: 'του επεξεργασμένου νερού στην ΕΕ χάνεται πριν φτάσει στη βρύση.', s1: 'Ευρωπαϊκή Επιτροπή', f2: '’50', w2: 'είναι η δεκαετία που χτίστηκαν πολλές γέφυρες της Ευρώπης. Έχουν φτάσει πια στο τέλος της ζωής για την οποία σχεδιάστηκαν.', s2: 'Κοινό Κέντρο Ερευνών, Ευρωπαϊκή Επιτροπή',
  th: 'Πού βρισκόμαστε σήμερα', t0: 'Στην αρχή. Δεν έχει κατασκευαστεί ακόμη ρομπότ, και αυτό που βλέπεις στη σελίδα είναι σχέδιο ιδέας. Δεν θα ξεκινήσουμε από παντού: θα διαλέξουμε μία δουλειά, σε ένα μέρος, και θα την κάνουμε καλά.', t1h: 'Σε προσχέδιο', t1: 'Ο σχεδιασμός ισχύος και ασφάλειας, και το λογισμικό που σταματά το ρομπότ όταν κάτι πάει στραβά.', t1a: 'Δες τη δουλειά στο GitHub', t2h: 'Αμέσως μετά', t2: 'Θα καθίσουμε με ανθρώπους που κρατούν αυτά τα μέρη σε λειτουργία, για να διαλέξουμε μαζί τους την πρώτη δουλειά.', t3h: 'Στη συνέχεια', t3: 'Ένα πρώτο πρωτότυπο, με χειροκίνητη οδήγηση και χαμηλή ταχύτητα, σε έναν πραγματικό χώρο.',
  eh: 'Τι χαλάει συνέχεια εκεί που δουλεύεις;', e1: 'Πες μας. Ψάχνουμε και μηχανικούς που θέλουν να ξεκινήσουν κάτι από το μηδέν, και πρώτους συνεργάτες.', ecta: 'Γράψε μας στο GitHub', en: 'Τα μηνύματα στο GitHub είναι δημόσια και χρειάζονται λογαριασμό. Μη γράψεις κάτι εμπιστευτικό.',
  foot: 'APEIRON, ένα startup ρομποτικής στα πρώτα του βήματα', up: 'Επιστροφή στην αρχή',
};
const EN = {}; all('[data-i]').forEach(e => EN[e.dataset.i] = e.textContent);
let lang = 'en', scene, active;
const pauseText = () => { if (scene) $('pause').textContent = scene.paused ? (lang === 'el' ? 'Κίνηση' : 'Play') : (lang === 'el' ? 'Παύση' : 'Pause'); };
function setLang(l, save) {
  lang = l; document.documentElement.lang = l;
  all('[data-i]').forEach(e => e.textContent = (l === 'el' ? EL : EN)[e.dataset.i]);
  document.title = l === 'el' ? 'APEIRON, ρομπότ για τη δουλειά που δεν τελειώνει ποτέ' : 'APEIRON, robots for the work that never ends';
  const b = $('lang'); b.textContent = l === 'el' ? 'EN' : 'ΕΛ'; b.lang = l === 'el' ? 'en' : 'el'; b.setAttribute('aria-label', l === 'el' ? 'English' : 'Ελληνικά');
  pauseText(); if (save) try { localStorage.setItem('apeiron-lang', l); } catch {}
}
document.documentElement.classList.add('js');
try { scene = mount($('gl')); } catch (e) { document.documentElement.classList.add('nogl'); }
$('lang').onclick = () => setLang(lang === 'el' ? 'en' : 'el', true);
// In the opening view the robot travels from world to world.
const TOUR = ['port', 'tunnel', 'industry', 'energy'], still = matchMedia('(prefers-reduced-motion: reduce)'); let stop = 0;
function show(shot, w) { scene?.shot(shot, w); if (scene) { $('stage').dataset.w = $('top').dataset.w = w; } }
setInterval(() => { if (scene && active?.dataset.shot === 'hero' && !scene.paused && !still.matches && !document.hidden) show('hero', TOUR[stop = (stop + 1) % 4]); }, 5200);
$('pause').onclick = () => { scene.pause(!scene.paused); pauseText(); };
const steps = all('[data-shot]');
function onScroll() {
  $('top').classList.toggle('solid', scrollY > innerHeight * 5.4);
  const s = steps.find(e => { const r = e.getBoundingClientRect(); return r.top <= innerHeight / 2 && r.bottom > innerHeight / 2; });
  if (s && s !== active) { active = s; steps.forEach(e => e.classList.toggle('on', e === s)); const v = s.dataset.shot; show(v, v === 'hero' ? TOUR[stop] : v); $('pause').hidden = !['hero', 'industry', 'port'].includes(v); }
}
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll);
let start = 'en'; try { start = localStorage.getItem('apeiron-lang') || ((navigator.language || '').startsWith('el') ? 'el' : 'en'); } catch {}
setLang(start === 'el' ? 'el' : 'en'); onScroll();
