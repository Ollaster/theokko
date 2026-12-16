// WorkGrid — the /work list: tag filter + image preview that follows the cursor.
import * as React from "react"

export interface WorkItem {
    slug: string
    name: string
    href: string | null
    cover: string | null
    tags: string[] // tag keys
}

interface Props {
    items: WorkItem[]
    tagLabels: Record<string, string>
    allLabel: string
    countLabel: string // e.g. "{n} projects"
    soonLabel: string
}

export default function WorkGrid({ items, tagLabels, allLabel, countLabel, soonLabel }: Props) {
    const [filter, setFilter] = React.useState<string | null>(null)
    const [preview, setPreview] = React.useState<{ src: string; x: number; y: number } | null>(null)
    const [canHover, setCanHover] = React.useState(false)

    React.useEffect(() => setCanHover(window.matchMedia("(hover: hover)").matches), [])

    const shown = filter ? items.filter((i) => i.tags.includes(filter)) : items
    const tagKeys = Object.keys(tagLabels)

    return (
        <div className="workgrid">
            <div className="wg-filters" role="toolbar" aria-label="Filter projects">
                <button className={filter === null ? "on" : ""} aria-pressed={filter === null} onClick={() => setFilter(null)}>
                    {allLabel}
                </button>
                {tagKeys.map((k) => (
                    <button key={k} className={filter === k ? "on" : ""} aria-pressed={filter === k} onClick={() => setFilter(k)}>
                        {tagLabels[k]}
                    </button>
                ))}
            </div>

            <p className="wg-count" aria-live="polite">{countLabel.replace("{n}", String(shown.length))}</p>

            <ol className="wg-list">
                {shown.map((item) => {
                    const n = String(items.indexOf(item) + 1).padStart(2, "0")
                    const inner = (
                        <>
                            <span className="wg-n">{n}</span>
                            <span className="wg-name">{item.name}</span>
                            <span className="wg-tags">
                                {item.href ? item.tags.map((t) => <span key={t}>{tagLabels[t]}</span>) : <span>{soonLabel}</span>}
                            </span>
                            <span className="wg-arrow" aria-hidden="true">{item.href ? "→" : ""}</span>
                        </>
                    )
                    return (
                        <li key={item.slug}>
                            {item.href ? (
                                <a
                                    href={item.href}
                                    className="wg-row"
                                    onMouseMove={(e) => canHover && item.cover && setPreview({ src: item.cover, x: e.clientX, y: e.clientY })}
                                    onMouseLeave={() => setPreview(null)}
                                >
                                    {inner}
                                </a>
                            ) : (
                                <div className="wg-row wg-soon">{inner}</div>
                            )}
                        </li>
                    )
                })}
            </ol>

            {preview && (
                <img
                    className="wg-preview"
                    src={preview.src}
                    alt=""
                    style={{ left: preview.x + 24, top: preview.y - 90 }}
                />
            )}
        </div>
    )
}
