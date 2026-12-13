import { useEffect, useId, useRef, useState } from "react"
import credits from "../species-credits.json"

type Species = {
  slug: string
  local: string
  scientific: string
  role: string
  src: string
  width: number
  height: number
  author: string
  license: string
  licenseUrl: string
  sourceUrl: string
}

const priority = [
  "citronella",
  "oregano",
  "tanglad",
  "niyog",
  "ogob",
  "tawa-tawa",
  "tapayas",
  "lakadbulan",
]

function arrange(items: readonly Species[]) {
  const rank = new Map(priority.map((slug, index) => [slug, index]))
  return [...items].sort((a, b) => {
    const left = rank.get(a.slug) ?? 100
    const right = rank.get(b.slug) ?? 100
    if (left !== right) return left - right
    return a.local.localeCompare(b.local)
  })
}

const plants = arrange(credits as Species[])

function ExternalLink({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr"> (opens in a new tab)</span>
    </a>
  )
}

function Credit({ plant }: { plant: Species }) {
  return (
    <p className="species-credit">
      {plant.author ? <>Photo: {plant.author}. </> : null}
      <ExternalLink href={plant.sourceUrl}>Wikimedia Commons</ExternalLink>
      {plant.licenseUrl ? (
        <>
          {" · "}
          <a
            href={plant.licenseUrl}
            target="_blank"
            rel="license noopener noreferrer"
          >
            {plant.license}
            <span className="sr"> (opens in a new tab)</span>
          </a>
        </>
      ) : (
        <> · {plant.license}</>
      )}
    </p>
  )
}

export function SpeciesGrid() {
  const [index, setIndex] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const active = index === null ? null : plants[index]

  useEffect(() => {
    const dialog = dialogRef.current
    return () => {
      if (dialog?.open) dialog.close()
    }
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (index === null) {
      if (dialog.open) dialog.close()
      return
    }
    if (!dialog.open) dialog.showModal()
  }, [index])

  useEffect(() => {
    if (index === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        setIndex((current) =>
          current === null ? current : (current + 1) % plants.length,
        )
      }
      if (event.key === "ArrowLeft") {
        setIndex((current) =>
          current === null
            ? current
            : (current - 1 + plants.length) % plants.length,
        )
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [index])

  return (
    <>
      <ul className="species-grid">
        {plants.map((plant, i) => (
          <li className="species-card" key={plant.slug}>
            <button
              type="button"
              className="shot"
              onClick={() => setIndex(i)}
              aria-label={`Open a larger photograph of ${plant.local}, ${plant.scientific}`}
            >
              <img
                src={plant.src}
                alt=""
                width={plant.width}
                height={plant.height}
                loading="lazy"
                decoding="async"
              />
            </button>
            <div className="species-copy">
              <h3>{plant.local}</h3>
              <p className="sci">{plant.scientific}</p>
              <p className="species-role">{plant.role}</p>
              <Credit plant={plant} />
            </div>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-labelledby={titleId}
        onClose={() => setIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setIndex(null)
        }}
      >
        {active && index !== null ? (
          <div className="lightbox-frame">
            <p id={titleId} className="lightbox-kicker">
              {active.local}
              <span>
                {index + 1} of {plants.length}
              </span>
            </p>
            <img
              src={active.src}
              alt={`${active.local}, ${active.scientific}. Reference photograph from Wikimedia Commons.`}
              width={active.width}
              height={active.height}
            />
            <p className="lightbox-caption">
              <em className="sci">{active.scientific}</em>
              {". "}
              {active.role}.
            </p>
            <Credit plant={active} />
            <div className="lightbox-controls">
              <button
                type="button"
                onClick={() =>
                  setIndex((current) =>
                    current === null
                      ? current
                      : (current - 1 + plants.length) % plants.length,
                  )
                }
              >
                Previous
              </button>
              <button type="button" onClick={() => setIndex(null)}>
                Close
              </button>
              <button
                type="button"
                onClick={() =>
                  setIndex((current) =>
                    current === null ? current : (current + 1) % plants.length,
                  )
                }
              >
                Next
              </button>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  )
}
