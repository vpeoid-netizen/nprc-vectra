export type Shot = {
  src: string
  width: number
  height: number
  alt: string
  cover?: boolean
}

function survey(
  folder: string,
  place: string,
  when: string,
  count: number,
  coverAlt: string,
  fieldSize: { width: number; height: number },
  coverSize: { width: number; height: number },
): Shot[] {
  const shots: Shot[] = [
    {
      src: `/media/${folder}/cover.jpg`,
      width: coverSize.width,
      height: coverSize.height,
      alt: coverAlt,
      cover: true,
    },
  ]
  for (let i = 1; i <= count; i += 1) {
    const n = String(i).padStart(2, "0")
    shots.push({
      src: `/media/${folder}/${n}.jpg`,
      width: fieldSize.width,
      height: fieldSize.height,
      alt: `Field photograph ${i} of ${count} from the ethnobotanical survey in ${place}, ${when}.`,
    })
  }
  return shots
}

const landscape = { width: 1800, height: 1199 }
const square = { width: 1800, height: 1800 }

export const communities = [
  {
    id: "baao",
    name: "Sta. Eulalia, Baao",
    when: "22–23 June 2026",
    elevation: "About 12.7 m above sea level",
    language: "Bikol Rinconada",
    mosquito: 18,
    dengue: 10,
    lead: "The first community, and the widest plant record.",
    body: "One hundred adults were interviewed under the trees and along the paths of Sta. Eulalia. They named 18 plants used against mosquitoes and 10 associated with traditional dengue care — more species, on both counts, than either of the other sites. The barangay’s wide record gives the project its richest starting list of local species.",
    shots: survey(
      "baao",
      "Sta. Eulalia, Baao",
      "22–23 June 2026",
      10,
      "Visit record for Sta. Eulalia, Baao, the first survey site, 22–23 June 2026. Researchers speak with residents beside a home.",
      { width: 1200, height: 800 },
      { width: 1080, height: 1080 },
    ),
  },
  {
    id: "minalabac",
    name: "Del Carmen–Del Rosario, Minalabac",
    when: "28–29 July 2026",
    elevation: "About 2.5 m above sea level",
    language: "Bikol Naga",
    mosquito: 11,
    dengue: 6,
    lead: "The lowest-lying of the three sites.",
    body: "One hundred residents took part. They named 11 plants for mosquito control and six associated with dengue care. At about 2.5 meters above sea level, this paired barangay sits closest to the river. Interviews were held in yards and along fences, with barangay counterparts present.",
    shots: survey(
      "minalabac",
      "Del Carmen–Del Rosario, Minalabac",
      "28–29 July 2026",
      10,
      "Visit record for Del Carmen–Del Rosario, Minalabac, 28–29 July 2026. A researcher interviews a resident beside a home garden.",
      landscape,
      square,
    ),
  },
  {
    id: "canaman",
    name: "San Francisco, Canaman",
    when: "29–30 September 2026",
    elevation: "About 4.7 m above sea level",
    language: "Bikol Naga",
    mosquito: 11,
    dengue: 2,
    lead: "The closing site of the survey.",
    body: "The survey closed here with another one hundred residents. They named 11 mosquito-control plants, matching Minalabac, and two plants associated with dengue care. Together with the earlier sites, these interviews complete the three-community baseline.",
    shots: survey(
      "canaman",
      "San Francisco, Canaman",
      "29–30 September 2026",
      7,
      "Visit record for San Francisco, Canaman, where the survey concluded on 29–30 September 2026. A researcher takes notes during an outdoor interview.",
      landscape,
      square,
    ),
  },
] as const

export const collectionShots: Shot[] = [
  {
    src: "/media/plants/cover.jpg",
    width: 1800,
    height: 1800,
    alt: "Visit record: plant collection begins on 27 November 2026, after the ethnobotanical survey. A researcher handles a leafy shrub.",
    cover: true,
  },
  ...Array.from({ length: 9 }, (_, i) => {
    const n = i + 1
    return {
      src: `/media/plants/${String(n).padStart(2, "0")}.jpg`,
      width: 1800,
      height: 1199,
      alt: `Plant collection photograph ${n} of 9. Researchers gather and handle plant material for the laboratory phase that follows the survey.`,
    }
  }),
]

export const contestShots: Shot[] = Array.from({ length: 6 }, (_, i) => {
  const n = i + 1
  return {
    src: `/media/contest/${String(n).padStart(2, "0")}.jpg`,
    width: 1800,
    height: 1199,
    alt: `Photograph ${n} of 6 from the 2026 Bicol Health Research Contest, where the study was presented as a finalist.`,
  }
})

export const mosquitoLeaders = [
  {
    local: "Citronella",
    scientific: "Cymbopogon nardus",
    reports: 68,
    value: "0.227",
    note: "The plant respondents returned to most often when they talked about keeping mosquitoes away.",
  },
  {
    local: "Oregano",
    scientific: "Origanum vulgare",
    reports: 61,
    value: "0.203",
    note: "A close second, and a species that also appears in the dengue-care record.",
  },
  {
    local: "Tanglad",
    scientific: "Cymbopogon citratus",
    reports: 39,
    value: "0.130",
    note: "Lemongrass, used as a living plant around the house and as leaves hung indoors.",
  },
  {
    local: "Niyog",
    scientific: "Cocos nucifera",
    reports: 29,
    value: "0.100",
    note: "Coconut, usually dried fruit, leaves, or bark burned for smoke.",
  },
  {
    local: "Ogob",
    scientific: "Artocarpus camansi",
    reports: 20,
    value: "0.067",
    note: "Breadnut. Dried flowers are burned so the smoke helps keep mosquitoes away.",
  },
]

export const dengueLeaders = [
  {
    local: "Tawa-tawa",
    scientific: "Euphorbia hirta",
    reports: 140,
    value: "0.467",
    note: "By far the most cited plant in traditional dengue care, usually as a decoction taken by mouth.",
  },
  {
    local: "Tapayas",
    scientific: "Carica papaya",
    reports: 59,
    value: "0.197",
    note: "Papaya leaves or flowers, boiled or juiced. Residents associate it with fever and platelet count.",
  },
  {
    local: "Lakadbulan",
    scientific: "Blumea balsamifera",
    reports: 7,
    value: "0.023",
    note: "Sometimes boiled with lagundi. A familiar household plant, named far less often than tawa-tawa.",
  },
  {
    local: "Oregano",
    scientific: "Origanum vulgare",
    reports: 6,
    value: "0.020",
    note: "Crushed for the skin or boiled as a drink. One of the few species named for both purposes.",
  },
]

export const knowledgeSources = [
  { source: "Grandparents", share: 48.2 },
  { source: "Parents", share: 12.4 },
  { source: "Seminars", share: 11.5 },
  { source: "One’s own experience", share: 11.0 },
  { source: "Traditional healers", share: 6.4 },
  { source: "Other people", share: 6.4 },
  { source: "Radio, internet, social media", share: 4.1 },
]

export const team = [
  {
    name: "Engr. Kier P. Gasga",
    role: "Project leader and study author",
    detail:
      "Director of the Natural Products Research Center and head of the Bioassay and Potential Drug Screening Research Laboratory. He initiated the work under BICOL RISER Project 5.",
  },
  {
    name: "Rogel T. Navarro Jr.",
    role: "Study author",
    detail: "Co-author of the ethnobotanical survey in the three flood-prone communities.",
  },
  {
    name: "Joenel R. Dizon",
    role: "Study author",
    detail: "Co-author of the ethnobotanical survey in the three flood-prone communities.",
  },
  {
    name: "Dominic R. Adan",
    role: "Study author",
    detail: "Co-author of the ethnobotanical survey in the three flood-prone communities.",
  },
]
