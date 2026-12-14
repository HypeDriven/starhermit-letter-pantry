// New rounds have stable IDs alongside the original Journey. The base strings
// are hand-picked, then content.js derives their target and bonus words.
export const LARDER_BASES = [
  'bake bean belt bird boat boot bowl cake cane card cart clam coat coin cone cord',
  'cove crab crow daze deal dent dive drab drop dune dust earn fare farm fern film',
  'flare flax flea foil gale gear glow goat gown hail harp haul haze heat helm herb',
  'acorn adobe adore alert align alone angel angle apron aroma aspen attic audio avert',
  'baker basin beast bench berry birth blame bleak blend blink bloom blush boast',
  'brake brass brave brick brink broad broom broth brown brush chant chase charm',
  'candle caster cinder coarse duster forest garland granite handset import island',
  'lantern mantle mortar needle orchard parcel pastel pencil planet platter poised',
  'silken stable stencil sunrise talons textile thistle timber tokens travel',
  'bluebird calendar composer distance guardian junction keyboard painting sapphire starfish treasure triangle workshop',
].flatMap((row) => row.split(' '));

// Each Recipe Book tray contributes its one target, in reading order.
export const RECIPE_LINE = ['gather', 'herbs', 'gently', 'stir', 'soups'];

// Blank slots are chosen by position after the initial shuffle. Each group of
// openers supplies a word playable with those slots locked.
export const EXPERT_TRAYS = [
  ['saltire', ['salt', 'trail', 'slate', 'stale', 'artel', 'tael', 'taler', 'saltire'], ['salt']],
  ['saltern', ['salt', 'learn', 'stern', 'least', 'seral', 'setal', 'alert', 'saltern'], ['salt']],
  ['sardine', ['sand', 'drain', 'snare', 'raise', 'anise', 'redan', 'arsine', 'sardine'], ['sand']],
  ['oriental', ['train', 'alert', 'alter', 'tonal', 'lento', 'ratine', 'elation', 'oriental'], ['train']],
  ['cremains', ['ream', 'scream', 'cream', 'crane', 'anise', 'mains', 'cairn', 'cremains'], ['ream']],
  ['painter', ['pain', 'train', 'print', 'inert', 'tinea', 'ratine', 'pterin', 'painter'], ['pain']],
  ['stearin', ['rain', 'stain', 'stair', 'arise', 'tinea', 'arsine', 'retains', 'stearin'], ['rain']],
  ['reaction', ['trace', 'crane', 'crate', 'cairn', 'canto', 'enatic', 'noticer', 'reaction'], ['trace']],
];

// The word packs use native spellings and are original, small themed
// dictionaries. The targets are handpicked for each tray. All other words in
// that pack that can be made from the tray can earn bonus points.
export const WORD_PACKS = {
  es: [
    ['sal', 'sal las'], ['miel', 'mil miel'], ['pera', 'par era pera'], ['fruta', 'ruta fruta'],
    ['crema', 'mar acre crema'], ['café', 'café'], ['canela', 'ala cala cena canela'],
    ['cosecha', 'eco saco cosecha'], ['cocina', 'oca can cocina'], ['harinas', 'asa risa harina harinas'],
    ['mostaza', 'ama masa taza mostaza'], ['pimiento', 'pie tipo miento pimiento'],
  ],
  de: [
    ['tee', 'tee'], ['reis', 'eis sie reis'], ['ofen', 'ofen'], ['salat', 'ast aal last salat'],
    ['torte', 'rot ort tore torte'], ['gurke', 'kur gurke'], ['äpfel', 'elf äpfel'],
    ['kuchen', 'kuh heu euch kuchen'], ['butter', 'treu butter'],
    ['mandeln', 'adel dame nadel mandeln'], ['korken', 'korn kern kork korken'],
    ['kirschen', 'eis sie reich kirchen kirschen'],
  ],
  fr: [
    ['sel', 'sel les'], ['miel', 'mie lie miel'], ['café', 'café'], ['farine', 'air fin frein farine'],
    ['crêpes', 'ces sec crêpe crêpes'], ['poire', 'roi pie proie poire'],
    ['salade', 'sel salade'], ['soupe', 'sou peu soupe'],
    ['citron', 'cri tri crin citron'], ['laitue', 'lait lieu utile laitue'],
    ['amandes', 'dame danse amandes'], ['noisette', 'soie soit note noisette'],
  ],
  pt: [
    ['sal', 'sal'], ['mel', 'mel'], ['pão', 'pão'], ['pera', 'par era pera'],
    ['fruta', 'rua fruta'], ['creme', 'creme'], ['caju', 'caju'], ['limão', 'mão mil limão'],
    ['canela', 'ala cena canela'], ['cozinha', 'ano zinco cozinha'],
    ['cenoura', 'ano cor crua cenoura'], ['mostarda', 'asa rota trama mostarda'],
  ],
};
