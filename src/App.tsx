import { Header } from "./components/Header.tsx"
import { PhotoGrid } from "./components/PhotoGrid.tsx"
import { Reveal } from "./components/Reveal.tsx"
import { SpeciesGrid } from "./components/SpeciesGrid.tsx"
import {
  collectionShots,
  communities,
  contestShots,
  dengueLeaders,
  knowledgeSources,
  mosquitoLeaders,
  team,
} from "./data.ts"

function Kicker({ children }: { children: string }) {
  return <p className="kicker">{children}</p>
}

function RankList({
  items,
  max,
}: {
  items: readonly {
    local: string
    scientific: string
    reports: number
    value: string
    note: string
  }[]
  max: number
}) {
  return (
    <ol className="ranks">
      {items.map((item) => (
        <li key={item.scientific}>
          <div className="rank-head">
            <span>
              {item.local}{" "}
              <em className="sci">{item.scientific}</em>
            </span>
            <strong>
              {item.reports}
              <span> use reports</span>
            </strong>
          </div>
          <div
            className="rank-track"
            aria-hidden="true"
          >
            <span style={{ width: `${(item.reports / max) * 100}%` }} />
          </div>
          <p>
            Use value {item.value}. {item.note}
          </p>
        </li>
      ))}
    </ol>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#findings">
        Skip to the findings
      </a>
      <Header />
      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <img
            className="hero-bg"
            src="/media/hero.jpg"
            alt="A researcher reaches into a leafy tree during plant collection, with banana plants and open sky behind."
            width={2000}
            height={1013}
            fetchPriority="high"
          />
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="kicker on-dark">
                BICOL RISER Project 5 · Camarines Sur · 2026
              </p>
              <h1 id="hero-title">VECTRA</h1>
              <p className="expansion">
                Vector Ecology, Community Traditions, Research and Applications
              </p>
              <p className="dek">
                Translating Ethnobotanical Knowledge into Plant-Based Mosquito
                Control Innovations
              </p>
              <p className="lede">
                Three hundred residents of Baao, Minalabac, and Canaman named
                the plants they already trust against mosquitoes and for dengue
                care. VECTRA is translating that record — 27 species for
                mosquito control and 13 for traditional dengue care, led by
                citronella and tawa-tawa — into plant-based innovations now
                entering the laboratory.
              </p>
              <div className="hero-actions">
                <a className="btn btn-light" href="#findings">
                  Read the result
                </a>
                <a className="btn btn-ghost" href="#plants">
                  See the plants
                </a>
                <a className="btn btn-ghost" href="#communities">
                  See the fieldwork
                </a>
              </div>
            </div>
            <figure className="hero-figure">
              <img
                src="/media/plants/01.jpg"
                alt="A researcher gathers leafy plant material beside a stand of lemongrass during collection for laboratory study."
                width={1800}
                height={1199}
              />
              <figcaption>
                <strong>Completed November 2026</strong>
                Citronella led reports of mosquito control. Tawa-tawa led
                reports of traditional dengue care. Residents agreed strongly
                on both.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="section" id="findings" aria-labelledby="findings-title">
          <div className="wrap">
            <Reveal>
              <Kicker>The result of the study</Kicker>
              <h2 id="findings-title">
                A clear baseline of the plants communities already trust.
              </h2>
              <p className="intro">
                <em>
                  Traditional Plant-Based Health Practices for Dengue Prevention
                  and Management in Selected Flood-Prone Communities along the
                  Bicol River
                </em>{" "}
                is an ethnobotanical survey, completed in November 2026. It
                records the plants, preparations, and shared knowledge of three
                flood-prone barangays, and it gives the laboratory a focused
                list of species to develop.
              </p>
            </Reveal>

            <ul className="metrics">
              <li>
                <strong>300</strong>
                <span>adult residents interviewed, 100 in each barangay</span>
              </li>
              <li>
                <strong>27</strong>
                <span>plant species, in 16 families, named for mosquito control</span>
              </li>
              <li>
                <strong>13</strong>
                <span>species, in 11 families, named for traditional dengue care</span>
              </li>
              <li>
                <strong>0.900</strong>
                <span>informant consensus for mosquito control — 0.946 for dengue care</span>
              </li>
            </ul>

            <div className="split">
              <Reveal>
                <h3>Mosquito control</h3>
                <p>
                  Twenty-seven species were named. Reports concentrated on a
                  few fragrant plants people can grow or burn at home. The bars
                  below show how often each plant was named, and they point to
                  the species the laboratory is taking up first.
                </p>
                <RankList items={mosquitoLeaders} max={68} />
                <p>
                  After those five, neem (<em className="sci">Azadirachta indica</em>)
                  had 8 reports, madre de cacao (<em className="sci">Gliricidia sepium</em>)
                  6, and kamangkaw (<em className="sci">Ocimum tenuiflorum</em>) 5.
                  Basil, marigold, bamboo, bayabas, malunggay, gabi, pandan,
                  garlic, snake plant, and the rest of the list were each named
                  only once or twice. The mint family contributed the most
                  species — oregano, kamangkaw, basil, Japanese oregano,
                  peppermint, and yerba buena — followed by the grass and
                  daisy families.
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <h3>Traditional dengue care</h3>
                <p>
                  Thirteen species were named, almost all of them as something
                  to boil and drink or to put on the skin. Tawa-tawa stands
                  alone in how often it was mentioned, which places it first
                  among the plants carried into the next phase.
                </p>
                <RankList items={dengueLeaders} max={140} />
                <p>
                  Eight further species were named by fewer households, among
                  them pansit-pansitan, guyabano, malunggay, bayabas, calamansi,
                  garlic, tagbak, and solda-solda. Residents described oral
                  preparations as support for fever and platelet count, and
                  skin preparations as relief for itch.
                </p>
              </Reveal>
            </div>

            <aside className="callout">
              <h3>What the numbers show</h3>
              <p>
                A high use value means a plant was mentioned often. A high
                informant consensus factor means people largely agreed on a
                small set of plants and on how to prepare them. Together, the
                two measures give the laboratory a short list to take forward:
                citronella and oregano for mosquito control, and tawa-tawa and
                papaya for traditional dengue care.
              </p>
            </aside>
          </div>
        </section>

        <section className="section alt" id="plants" aria-labelledby="plants-title">
          <div className="wrap">
            <Reveal>
              <Kicker>Identified species</Kicker>
              <h2 id="plants-title">
                The plants the three communities named.
              </h2>
              <p className="intro">
                These are reference photographs of the 33 species in the
                survey record, published on Wikimedia Commons. Citronella,
                oregano, tanglad, coconut, and breadnut led the mosquito-control
                reports. Tawa-tawa and papaya led traditional dengue care. Each
                card names the photographer and the license.
              </p>
            </Reveal>
            <SpeciesGrid />
          </div>
        </section>

        <section className="section" id="practice" aria-labelledby="practice-title">
          <div className="wrap">
            <Reveal>
              <Kicker>How the knowledge is used</Kicker>
              <h2 id="practice-title">
                Planted, hung, or burned — and, for dengue, usually boiled.
              </h2>
              <p className="intro">
                The same interviews recorded how each plant is prepared and
                used. The patterns are practical, familiar, and ready to guide
                formulation work.
              </p>
            </Reveal>
            <div className="cards">
              <article>
                <h3>Around the house</h3>
                <p>
                  Fresh citronella, tanglad, oregano, basil, neem, marigold,
                  lakadbulan, and snake plant are planted in the yard. The
                  scent is meant to make the household less attractive to
                  mosquitoes.
                </p>
              </article>
              <article>
                <h3>Indoors</h3>
                <p>
                  Leaves of oregano, kamangkaw, tanglad, citronella, and madre
                  de cacao are hung inside, sometimes crushed first, so the
                  odor stays in the room. A few species are also applied to
                  the skin.
                </p>
              </article>
              <article>
                <h3>As smoke</h3>
                <p>
                  Dried leaves, flowers, fruit, and stems are burned. Coconut,
                  bamboo, bayabas, gabi, citronella, and breadnut flowers were
                  all described this way — a practice people recall from before
                  synthetic repellents were easy to buy.
                </p>
              </article>
              <article>
                <h3>As a decoction</h3>
                <p>
                  For traditional dengue care, boiling is the usual method.
                  Tawa-tawa, papaya, lakadbulan, bayabas, pansit-pansitan,
                  tagbak, and guyabano leaves mixed with malunggay are taken by
                  mouth. Squeezed or crushed leaves — solda-solda, oregano,
                  peppermint, garlic, malunggay, calamansi — are put on the
                  skin. Flavor is sometimes the reason herbs are combined.
                </p>
              </article>
            </div>
            <Reveal>
              <p className="note">
                Every named species stays in the record, including those whose
                preparation was described only in part. Plants in the neem,
                daisy, pea, and grass families are already known elsewhere for
                strong scent and for compounds that affect mosquitoes. Their
                place in this local record makes them strong candidates for
                study in Bicol.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="section alt" aria-labelledby="people-title">
          <div className="wrap split align-start">
            <Reveal>
              <Kicker>Who holds the knowledge</Kicker>
              <h2 id="people-title">
                Grandparents remain the main keepers of this knowledge.
              </h2>
              <p>
                Most respondents were women (71 percent). The largest age
                group was 31 to 50 (42.7 percent), followed by 51 to 70 (34.3
                percent). High school was the most common level of schooling
                reached (46.3 percent), and 49.7 percent were married. The
                baseline records adult residents, many of them women, with
                practical knowledge of the plants around their homes.
              </p>
              <p>
                Biting was split almost evenly between people who are bitten
                every day (44.7 percent) and people who are bitten only rarely
                (47.3 percent). When mosquitoes are active, 85 percent said it
                is at night, and 65 percent feel most exposed outside the
                house. Near water was the next place they named. Asked about
                dengue, malaria, and chikungunya, 39.7 percent said they were
                extremely concerned.
              </p>
              <p>
                After a typhoon the river leaves standing water, and households
                already know where mosquitoes gather. They use plants around
                the home and, for dengue care, decoctions made from species
                close at hand. That living practice is the starting point for
                VECTRA’s innovations.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h3 className="list-title">Where the knowledge came from</h3>
              <ul className="sources">
                {knowledgeSources.map((item) => (
                  <li key={item.source}>
                    <div className="rank-head">
                      <span>{item.source}</span>
                      <strong>{item.share.toFixed(1)}%</strong>
                    </div>
                    <div className="rank-track" aria-hidden="true">
                      <span style={{ width: `${item.share}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
              <p className="note">
                Nearly half traced what they know to grandparents. Parents,
                seminars, personal experience, healers, neighbors, radio, and
                social media add further strands. The survey places that
                household knowledge on record for research and for the next
                generation.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="section" id="communities" aria-labelledby="communities-title">
          <div className="wrap">
            <Reveal>
              <Kicker>Three communities, one river</Kicker>
              <h2 id="communities-title">
                Each barangay contributed its own plant record.
              </h2>
              <p className="intro">
                Sites were chosen with each municipal government because they
                flood and because they sit on the Bicol River: Sta. Eulalia in
                Baao, Del Carmen–Del Rosario in Minalabac, and San Francisco in
                Canaman. Courtesy calls came first — 6 May in Baao, 29 June in
                Canaman, 30 June in Minalabac — and the interviews followed.
                Each barangay contributed 100 adults, 18 or older, living there
                at least five years. Questionnaires were in Bikol and English.
                Consent was read aloud. Names were replaced with codes before
                analysis.
              </p>
            </Reveal>
            {communities.map((place) => (
              <article className="place" key={place.id} id={place.id}>
                <Reveal>
                  <header className="place-head">
                    <div>
                      <p className="kicker">{place.when}</p>
                      <h3>{place.name}</h3>
                      <p className="place-lead">{place.lead}</p>
                    </div>
                    <ul className="place-facts">
                      <li>
                        <strong>100</strong> respondents
                      </li>
                      <li>
                        <strong>{place.mosquito}</strong> mosquito-control species
                      </li>
                      <li>
                        <strong>{place.dengue}</strong> species in dengue care
                      </li>
                      <li>{place.language}</li>
                      <li>{place.elevation}</li>
                    </ul>
                  </header>
                  <p>{place.body}</p>
                </Reveal>
                <PhotoGrid shots={place.shots} label={place.name} />
              </article>
            ))}
            <p className="note">
              Elevations are those recorded in the study from PhilAtlas. Species
              counts are what each barangay named. Plants shared across sites
              bring the three lists together as 27 unique mosquito-control
              species.
            </p>
          </div>
        </section>

        <section className="section alt" id="laboratory" aria-labelledby="lab-title">
          <div className="wrap">
            <Reveal>
              <Kicker>After the interviews</Kicker>
              <h2 id="lab-title">
                Plant collection is under way for the laboratory phase.
              </h2>
              <p className="intro">
                On 27 November 2026 the Natural Products Research Center began
                gathering the plants the survey had prioritized. That step moves
                VECTRA from conversation into the Bioassay and Potential
                Drug Screening Research Laboratory, toward repellency tests,
                larvicidal tests, and phytochemical screening.
              </p>
            </Reveal>
            <PhotoGrid
              shots={collectionShots}
              label="Plant collection and preparation"
            />
          </div>
        </section>

        <section className="section" aria-labelledby="contest-title">
          <div className="wrap">
            <Reveal>
              <Kicker>Public record</Kicker>
              <h2 id="contest-title">
                Presented as a finalist at the 2026 Bicol Health Research
                Contest.
              </h2>
              <p className="intro">
                The survey was presented while the wider program continues. It
                offers Bicol a local path into plant-based mosquito control,
                drawn from communities that already know these species. The
                Department of Health Bicol Center for Health Development, as
                cited in the study, recorded 2,167 dengue cases from 1 January
                to 5 September 2026. The World Health Organization estimates
                that about half the world’s population is at risk of dengue,
                with 100 to 400 million infections each year. VECTRA
                builds on that shared concern by turning trusted local plants
                into innovations that can stand with established vector control.
              </p>
            </Reveal>
            <PhotoGrid shots={contestShots} label="2026 Bicol Health Research Contest" />
          </div>
        </section>

        <section className="section navy" id="pathway" aria-labelledby="pathway-title">
          <div className="wrap">
            <Reveal>
              <Kicker>Where the baseline leads</Kicker>
              <h2 id="pathway-title">
                Discovery is complete. The innovations are taking shape.
              </h2>
              <p className="intro on-dark-copy">
                VECTRA runs from January 2026 through December 2027 at
                Partido State University, inside BICOL RISER — the Bicol
                Regional Innovation and Sustainability Empowerment for
                Resilience consortium. Project 5 develops plant-based mosquito
                control for flood-prone areas near the Bicol River, with
                support from the Department of Budget and Management. The
                program moves from community discovery to laboratory validation,
                product development, and local sharing.
              </p>
            </Reveal>
            <ol className="pathway">
              <li>
                <span>01 · Done</span>
                <h3>Discover</h3>
                <p>
                  Document community knowledge, measure agreement, and choose
                  candidates from use reports rather than from a catalogue.
                  That study is complete.
                </p>
              </li>
              <li>
                <span>02 · Under way</span>
                <h3>Validate</h3>
                <p>
                  Test priority plants for repellency and larvicidal activity,
                  and screen their chemistry. Collection for this work began in
                  late November 2026.
                </p>
              </li>
              <li>
                <span>03 · Next</span>
                <h3>Develop</h3>
                <p>
                  Formulate a mosquito-deterrent balm, and design a planting
                  scheme suited to flood-prone ground, using the plants the
                  laboratory carries forward.
                </p>
              </li>
              <li>
                <span>04 · Next</span>
                <h3>Share and watch</h3>
                <p>
                  Community programs, materials in the local language, and
                  monitoring with barangay and municipal partners through the
                  close of 2027.
                </p>
              </li>
            </ol>
          </div>
        </section>

        <section className="section" id="team" aria-labelledby="team-title">
          <div className="wrap">
            <Reveal>
              <Kicker>The people who made the baseline</Kicker>
              <h2 id="team-title">Study authors</h2>
              <p className="intro">
                The survey was carried out by the Natural Products Research
                Center and the Bioassay and Potential Drug Screening Research
                Laboratory, Partido State University, Goa, Camarines Sur.
                Municipal and barangay governments opened the sites. Three
                hundred residents consented to put household knowledge on the
                record.
              </p>
            </Reveal>
            <ul className="team">
              {team.map((person) => (
                <li key={person.name}>
                  <h3>{person.name}</h3>
                  <p className="role">{person.role}</p>
                  <p>{person.detail}</p>
                </li>
              ))}
            </ul>
            <div className="institutions">
              <img
                src="/media/logos/psu.png"
                alt="Seal of Partido State University, Camarines Sur"
                width={640}
                height={620}
              />
              <img
                src="/media/logos/nprc.png"
                alt="Mark of the Natural Products Research Center"
                width={640}
                height={617}
              />
              <img
                src="/media/logos/laboratory.png"
                alt="Seal of the Bioassay and Potential Drug Screening Research Laboratory, Partido State University"
                width={640}
                height={640}
              />
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div>
            <p className="kicker on-dark">VECTRA</p>
            <p>
              Translating ethnobotanical knowledge into plant-based mosquito
              control innovations. A research program of Partido State
              University. The
              ethnobotanical baseline was completed in November 2026. The
              program continues through December 2027.
            </p>
          </div>
          <div>
            <p className="kicker on-dark">Center</p>
            <p>
              <a href="mailto:nprc@parsu.edu.ph">nprc@parsu.edu.ph</a>
              <br />
              <a href="mailto:natprodlab@parsu.edu.ph">natprodlab@parsu.edu.ph</a>
              <br />
              <a href="https://www.facebook.com/ParSUNatProdRC">ParSUNatProdRC</a>
            </p>
          </div>
          <div>
            <p className="kicker on-dark">On this page</p>
            <p>
              <a href="#findings">Findings</a>
              <br />
              <a href="#plants">Plants</a>
              <br />
              <a href="#communities">Communities</a>
              <br />
              <a href="#laboratory">Laboratory</a>
              <br />
              <a href="#pathway">Pathway</a>
            </p>
          </div>
        </div>
        <div className="wrap footer-end">
          <p>
            Partido State University · Natural Products Research Center ·
            Bioassay and Potential Drug Screening Research Laboratory
          </p>
        </div>
      </footer>
    </>
  )
}
