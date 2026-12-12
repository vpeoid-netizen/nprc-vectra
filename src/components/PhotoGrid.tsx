import { useEffect, useId, useRef, useState } from "react"
import type { Shot } from "../data.ts"

type Props = {
  shots: readonly Shot[]
  label: string
}

export function PhotoGrid({ shots, label }: Props) {
  const [index, setIndex] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const active = index === null ? null : shots[index]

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
          current === null ? current : (current + 1) % shots.length,
        )
      }
      if (event.key === "ArrowLeft") {
        setIndex((current) =>
          current === null
            ? current
            : (current - 1 + shots.length) % shots.length,
        )
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [index, shots.length])

  return (
    <>
      <ul className="photos">
        {shots.map((shot, i) => (
          <li key={shot.src} className={shot.cover ? "cover" : undefined}>
            <button
              type="button"
              className="shot"
              onClick={() => setIndex(i)}
              aria-label={`Open photograph: ${shot.alt}`}
            >
              <img
                src={shot.src}
                alt=""
                width={shot.width}
                height={shot.height}
                loading="lazy"
                decoding="async"
              />
            </button>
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
              {label}
              <span>
                {index + 1} of {shots.length}
              </span>
            </p>
            <img src={active.src} alt={active.alt} />
            <p className="lightbox-caption">{active.alt}</p>
            <div className="lightbox-controls">
              <button
                type="button"
                onClick={() =>
                  setIndex((current) =>
                    current === null
                      ? current
                      : (current - 1 + shots.length) % shots.length,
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
                    current === null ? current : (current + 1) % shots.length,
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
