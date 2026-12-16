import type { Container, PlantForm, PlantGroup } from '@/types/plant'

/** [pojemnik, wysokość lub obwód, cena netto] */
export type CatalogVariant = readonly [container: Container, size: string, priceNet: number]

export interface CatalogEntry {
  namePl: string
  nameLatin: string
  cultivar: string | null
  form: PlantForm
  variants: readonly CatalogVariant[]
}

type Row = readonly [
  namePl: string,
  nameLatin: string,
  cultivar: string | null,
  form: PlantForm,
  ...variants: CatalogVariant[],
]

const CONIFERS: Row[] = [
  ['Żywotnik zachodni', 'Thuja occidentalis', 'Smaragd', 'kolumnowa', ['C2', '40–60 cm', 14.9], ['C5', '80–100 cm', 34], ['balot', '140–160 cm', 89]],
  ['Żywotnik zachodni', 'Thuja occidentalis', 'Brabant', 'stożkowa', ['C2', '40–60 cm', 11.5], ['goly-korzen', '60–80 cm', 8.5]],
  ['Żywotnik zachodni', 'Thuja occidentalis', 'Danica', 'kulista', ['C3', '20–25 cm', 19.9]],
  ['Żywotnik olbrzymi', 'Thuja plicata', 'Kórnik', 'stożkowa', ['C5', '60–80 cm', 39]],
  ['Cis pospolity', 'Taxus baccata', null, 'krzew', ['C3', '30–40 cm', 29], ['balot', '80–100 cm', 139]],
  ['Cis pośredni', 'Taxus × media', 'Hicksii', 'kolumnowa', ['C5', '50–60 cm', 54], ['balot', '100–120 cm', 159]],
  ['Jałowiec skalny', 'Juniperus scopulorum', 'Blue Arrow', 'kolumnowa', ['C3', '60–80 cm', 32], ['C10', '125–150 cm', 119]],
  ['Jałowiec płożący', 'Juniperus horizontalis', 'Blue Chip', 'płożąca', ['C2', '20–30 cm', 14.5]],
  ['Jałowiec łuskowy', 'Juniperus squamata', 'Blue Carpet', 'płożąca', ['C3', '30–40 cm', 19.5]],
  ['Sosna górska', 'Pinus mugo', 'Mops', 'kulista', ['C3', '20–25 cm', 39], ['C10', '40–50 cm', 145]],
  ['Sosna czarna', 'Pinus nigra', null, 'stożkowa', ['C5', '40–60 cm', 42], ['balot', '150–175 cm', 219]],
  ['Świerk kłujący', 'Picea pungens', 'Glauca Globosa', 'kulista', ['C5', '25–30 cm', 69]],
  ['Świerk biały', 'Picea glauca', 'Conica', 'stożkowa', ['C3', '30–40 cm', 29], ['C10', '70–80 cm', 115]],
  ['Jodła koreańska', 'Abies koreana', 'Silberlocke', 'stożkowa', ['C5', '30–40 cm', 89]],
  ['Cyprysik Lawsona', 'Chamaecyparis lawsoniana', 'Ivonne', 'kolumnowa', ['C3', '50–60 cm', 28]],
  ['Modrzew europejski', 'Larix decidua', null, 'naturalna', ['goly-korzen', '100–125 cm', 12]],
]

const DECIDUOUS_TREES: Row[] = [
  ['Klon palmowy', 'Acer palmatum', 'Bloodgood', 'wielopniowa', ['C5', '60–80 cm', 89], ['C25', '150–175 cm', 429]],
  ['Klon pospolity', 'Acer platanoides', 'Globosum', 'pienna', ['C25', '8–10 cm obw.', 289], ['balot', '12–14 cm obw.', 390]],
  ['Klon pospolity', 'Acer platanoides', 'Crimson King', 'pienna', ['goly-korzen', '8–10 cm obw.', 159], ['balot', '10–12 cm obw.', 345]],
  ['Brzoza pożyteczna', 'Betula utilis', 'Doorenbos', 'wielopniowa', ['C10', '175–200 cm', 129], ['balot', '250–300 cm', 420]],
  ['Grab pospolity', 'Carpinus betulus', null, 'naturalna', ['goly-korzen', '80–100 cm', 6.5]],
  ['Grab pospolity', 'Carpinus betulus', 'Fastigiata', 'kolumnowa', ['C25', '10–12 cm obw.', 365]],
  ['Buk pospolity', 'Fagus sylvatica', 'Dawyck Purple', 'kolumnowa', ['C25', '200–225 cm', 459]],
  ['Lipa drobnolistna', 'Tilia cordata', 'Greenspire', 'pienna', ['goly-korzen', '8–10 cm obw.', 145], ['balot', '14–16 cm obw.', 480]],
  ['Wiśnia piłkowana', 'Prunus serrulata', 'Kanzan', 'pienna', ['C10', '6–8 cm obw.', 139], ['C25', '10–12 cm obw.', 319]],
  ['Jabłoń ozdobna', 'Malus', 'Royalty', 'pienna', ['C10', '6–8 cm obw.', 119]],
  ['Ambrowiec balsamiczny', 'Liquidambar styraciflua', 'Worplesdon', 'pienna', ['C25', '8–10 cm obw.', 379]],
  ['Głóg pośredni', 'Crataegus × media', "Paul's Scarlet", 'pienna', ['balot', '10–12 cm obw.', 285]],
]

const DECIDUOUS_SHRUBS: Row[] = [
  ['Hortensja bukietowa', 'Hydrangea paniculata', 'Limelight', 'krzew', ['C3', '30–40 cm', 24.9], ['C5', '50–60 cm', 42]],
  ['Hortensja bukietowa', 'Hydrangea paniculata', 'Vanille Fraise', 'krzew', ['C3', '30–40 cm', 26.5], ['C5', '50–60 cm', 44]],
  ['Hortensja krzewiasta', 'Hydrangea arborescens', 'Annabelle', 'krzew', ['C3', '30–40 cm', 22.9]],
  ['Berberys Thunberga', 'Berberis thunbergii', 'Atropurpurea Nana', 'krzew', ['C2', '15–20 cm', 11.9]],
  ['Berberys Thunberga', 'Berberis thunbergii', 'Admiration', 'krzew', ['C2', '15–20 cm', 12.9]],
  ['Tawuła japońska', 'Spiraea japonica', 'Goldflame', 'krzew', ['C2', '20–30 cm', 9.9]],
  ['Tawuła szara', 'Spiraea × cinerea', 'Grefsheim', 'krzew', ['C3', '40–60 cm', 14.9]],
  ['Pęcherznica kalinolistna', 'Physocarpus opulifolius', 'Diabolo', 'krzew', ['C2', '40–60 cm', 12.5], ['C5', '80–100 cm', 29.9]],
  ['Dereń biały', 'Cornus alba', 'Sibirica', 'krzew', ['C3', '40–60 cm', 15.5], ['goly-korzen', '60–80 cm', 6.9]],
  ['Laurowiśnia wschodnia', 'Prunus laurocerasus', 'Rotundifolia', 'krzew', ['C3', '40–60 cm', 19.9], ['C10', '100–125 cm', 89]],
  ['Lilak pospolity', 'Syringa vulgaris', 'Charles Joly', 'krzew', ['C5', '60–80 cm', 44]],
  ['Różanecznik', 'Rhododendron', "Cunningham's White", 'krzew', ['C5', '40–50 cm', 59]],
  ['Irga Dammera', 'Cotoneaster dammeri', 'Eichholz', 'płożąca', ['P9', '10–15 cm', 4.2], ['C2', '20–30 cm', 8.9]],
  ['Krzewuszka cudowna', 'Weigela florida', 'Alexandra', 'krzew', ['C3', '30–40 cm', 18.9]],
  ['Ostrokrzew Meservy', 'Ilex × meserveae', 'Blue Angel', 'krzew', ['C3', '30–40 cm', 29.9]],
  ['Oczar pośredni', 'Hamamelis × intermedia', 'Arnold Promise', 'krzew', ['C5', '60–80 cm', 95]],
  ['Budleja Dawida', 'Buddleja davidii', 'Black Knight', 'krzew', ['C2', '30–40 cm', 12.9]],
  ['Trzmielina Fortune’a', 'Euonymus fortunei', 'Emerald Gaiety', 'płożąca', ['C2', '15–20 cm', 10.9]],
  ['Róża okrywowa', 'Rosa', 'The Fairy', 'krzew', ['C2', '30–40 cm', 15.9]],
]

const PERENNIALS: Row[] = [
  ['Lawenda wąskolistna', 'Lavandula angustifolia', 'Hidcote', 'kępiasta', ['P9', '10–15 cm', 4.9], ['C2', '20–25 cm', 11.9]],
  ['Lawenda wąskolistna', 'Lavandula angustifolia', 'Munstead', 'kępiasta', ['P9', '10–15 cm', 4.9]],
  ['Funkia', 'Hosta', 'Halcyon', 'kępiasta', ['P9', '10–15 cm', 5.9], ['C2', '20–25 cm', 12.9]],
  ['Funkia', 'Hosta', 'Sum and Substance', 'kępiasta', ['C3', '30–40 cm', 19.9]],
  ['Rozchodnikowiec', 'Hylotelephium', 'Herbstfreude', 'kępiasta', ['P9', '10–15 cm', 4.9], ['C2', '20–25 cm', 10.9]],
  ['Jeżówka purpurowa', 'Echinacea purpurea', 'Magnus', 'kępiasta', ['P9', '10–15 cm', 5.5], ['C2', '25–30 cm', 12.5]],
  ['Szałwia omszona', 'Salvia nemorosa', 'Caradonna', 'kępiasta', ['P9', '10–15 cm', 5.2], ['C2', '20–30 cm', 11.5]],
  ['Bodziszek', 'Geranium', 'Rozanne', 'kępiasta', ['P9', '10–15 cm', 8.9], ['C2', '20–25 cm', 15.9]],
  ['Żurawka', 'Heuchera', 'Obsidian', 'kępiasta', ['P9', '10–15 cm', 8.5], ['C2', '20–25 cm', 16.9]],
  ['Kocimiętka Faassena', 'Nepeta × faassenii', "Walker's Low", 'kępiasta', ['P9', '10–15 cm', 4.9]],
  ['Tawułka Arendsa', 'Astilbe × arendsii', 'Fanal', 'kępiasta', ['P9', '10–15 cm', 5.9], ['C2', '20–30 cm', 12.9]],
  ['Rudbekia błyskotliwa', 'Rudbeckia fulgida', 'Goldsturm', 'kępiasta', ['P9', '10–15 cm', 4.9]],
  ['Liliowiec', 'Hemerocallis', 'Stella de Oro', 'kępiasta', ['P9', '10–15 cm', 5.5], ['C2', '20–30 cm', 11.9]],
  ['Barwinek pospolity', 'Vinca minor', null, 'płożąca', ['P9', '10–15 cm', 3.9]],
]

const CLIMBERS: Row[] = [
  ['Powojnik', 'Clematis', 'Jackmanii', 'pnąca', ['C2', '60–80 cm', 24.9]],
  ['Bluszcz pospolity', 'Hedera helix', null, 'pnąca', ['P9', '20–30 cm', 4.5], ['C2', '40–60 cm', 12.9]],
  ['Winobluszcz trójklapowy', 'Parthenocissus tricuspidata', 'Veitchii', 'pnąca', ['C2', '40–60 cm', 16.9]],
  ['Glicynia kwiecista', 'Wisteria floribunda', 'Macrobotrys', 'pnąca', ['C5', '100–125 cm', 69]],
  ['Hortensja pnąca', 'Hydrangea anomala subsp. petiolaris', null, 'pnąca', ['C2', '40–60 cm', 32]],
  ['Wiciokrzew Heckrotta', 'Lonicera × heckrottii', 'Goldflame', 'pnąca', ['C2', '60–80 cm', 18.9]],
]

const GRASSES: Row[] = [
  ['Miskant chiński', 'Miscanthus sinensis', 'Gracillimus', 'kępiasta', ['C2', '30–40 cm', 14.9], ['C5', '60–80 cm', 36]],
  ['Rozplenica japońska', 'Pennisetum alopecuroides', 'Hameln', 'kępiasta', ['P9', '10–15 cm', 5.9], ['C2', '20–30 cm', 13.9]],
  ['Trzcinnik ostrokwiatowy', 'Calamagrostis × acutiflora', 'Karl Foerster', 'kępiasta', ['P9', '15–20 cm', 5.5], ['C2', '40–60 cm', 13.5]],
  ['Kostrzewa sina', 'Festuca glauca', 'Elijah Blue', 'kępiasta', ['P9', '10–15 cm', 4.9]],
  ['Turzyca oszimska', 'Carex oshimensis', 'Evergold', 'kępiasta', ['P9', '10–15 cm', 5.9]],
  ['Proso rózgowate', 'Panicum virgatum', 'Rehbraun', 'kępiasta', ['C2', '30–40 cm', 13.9]],
  ['Hakonechloa smukła', 'Hakonechloa macra', 'Aureola', 'kępiasta', ['C2', '15–20 cm', 19.9]],
]

function toEntry([namePl, nameLatin, cultivar, form, ...variants]: Row): CatalogEntry {
  return { namePl, nameLatin, cultivar, form, variants }
}

export const PLANT_CATALOG: Record<PlantGroup, CatalogEntry[]> = {
  'drzewa-lisciaste': DECIDUOUS_TREES.map(toEntry),
  iglaste: CONIFERS.map(toEntry),
  'krzewy-lisciaste': DECIDUOUS_SHRUBS.map(toEntry),
  byliny: PERENNIALS.map(toEntry),
  pnacza: CLIMBERS.map(toEntry),
  trawy: GRASSES.map(toEntry),
}
