// MasonryGallery — ported from the Framer code component.
// Same props and behaviour; Framer-only bits (addPropertyControls, defaultProps,
// @framerIntrinsicSize) are replaced by plain defaults so it runs anywhere React does.
// Use it in an .astro page with:  <MasonryGallery client:visible images={...} />

import * as React from "react"

/* =========================
   Types
========================= */

export interface GalleryImage {
    src: string
    alt?: string
}

interface Padding {
    top: number
    right: number
    bottom: number
    left: number
}

interface HoverEffects {
    zoomScale: number
    zoomTransition: number
    tiltIntensity: number
    overlayColor: string
    overlayOpacity: number
    overlayTransition: number
}

interface LightboxSettings {
    enabled: boolean
    opacity: number
    blur: number
    controlsColor: string
}

export interface MasonryGalleryProps {
    images?: GalleryImage[]
    useDemoImages?: boolean
    padding?: Partial<Padding>
    gap?: number
    columns?: number
    radius?: number
    hover?: Partial<HoverEffects>
    lightbox?: Partial<LightboxSettings>
}

/* =========================
   Defaults (were defaultProps in Framer)
========================= */

const DEFAULT_PADDING: Padding = { top: 20, right: 0, bottom: 20, left: 0 }
const DEFAULT_HOVER: HoverEffects = {
    zoomScale: 1.05,
    zoomTransition: 0.1,
    tiltIntensity: 5,
    overlayColor: "#F15B2A",
    overlayOpacity: 0.2,
    overlayTransition: 0.1,
}
const DEFAULT_LIGHTBOX: LightboxSettings = {
    enabled: true,
    opacity: 0.1,
    blur: 6,
    controlsColor: "#ffffff",
}

const DEMO_IMAGES: GalleryImage[] = [
    { src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80", alt: "Demo image 1" },
    { src: "https://images.unsplash.com/photo-1495567720989-cebdbdd97913?auto=format&fit=crop&w=1200&q=80", alt: "Demo image 2" },
    { src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80", alt: "Demo image 3" },
    { src: "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?auto=format&fit=crop&w=1200&q=80", alt: "Demo image 4" },
    { src: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=1200&q=80", alt: "Demo image 5" },
]

const CONTROL_SHADOW = "0 0 8px rgba(0,0,0,0.8), 0 2px 12px rgba(0,0,0,0.6)"

/* =========================
   Component
========================= */

export default function MasonryGallery({
    images = [],
    useDemoImages = false,
    padding: paddingProp,
    gap = 20,
    columns = 2,
    radius = 12,
    hover: hoverProp,
    lightbox: lightboxProp,
}: MasonryGalleryProps) {
    const padding = { ...DEFAULT_PADDING, ...paddingProp }
    const hover = { ...DEFAULT_HOVER, ...hoverProp }
    const lightbox = { ...DEFAULT_LIGHTBOX, ...lightboxProp }

    const galleryImages = images.length === 0 && useDemoImages ? DEMO_IMAGES : images

    const [lightboxIndex, setLightboxIndex] = React.useState<number | null>(null)
    const [hoverIndex, setHoverIndex] = React.useState<number | null>(null)
    const [tilt, setTilt] = React.useState({ x: 0, y: 0 })
    const [visibleImages, setVisibleImages] = React.useState<number[]>([])
    const [currentColumns, setCurrentColumns] = React.useState(columns)
    const [supportsHover, setSupportsHover] = React.useState(true)

    const count = galleryImages.length
    const prev = () => setLightboxIndex((i) => (i === null ? i : (i - 1 + count) % count))
    const next = () => setLightboxIndex((i) => (i === null ? i : (i + 1) % count))
    const close = () => setLightboxIndex(null)

    /* Responsive columns */
    React.useEffect(() => {
        function handleResize() {
            const width = window.innerWidth
            if (width < 480) setCurrentColumns(1)
            else if (width < 768) setCurrentColumns(Math.min(2, columns))
            else if (width < 1024) setCurrentColumns(Math.min(3, columns))
            else setCurrentColumns(columns)
        }
        handleResize()
        window.addEventListener("resize", handleResize)
        return () => window.removeEventListener("resize", handleResize)
    }, [columns])

    /* Fade-in animation (timers are now cleaned up on unmount) */
    React.useEffect(() => {
        setVisibleImages([])
        const timers = galleryImages.map((_, i) =>
            window.setTimeout(() => setVisibleImages((p) => [...p, i]), i * 100)
        )
        return () => timers.forEach(clearTimeout)
    }, [count])

    /* Keyboard navigation + scroll lock while the lightbox is open */
    React.useEffect(() => {
        if (lightboxIndex === null) return
        function handleKeyDown(e: KeyboardEvent) {
            if (e.key === "ArrowLeft") prev()
            else if (e.key === "ArrowRight") next()
            else if (e.key === "Escape") close()
        }
        const prevOverflow = document.body.style.overflow
        document.body.style.overflow = "hidden"
        window.addEventListener("keydown", handleKeyDown)
        return () => {
            document.body.style.overflow = prevOverflow
            window.removeEventListener("keydown", handleKeyDown)
        }
    }, [lightboxIndex === null, count])

    /* Hover support detection */
    React.useEffect(() => {
        setSupportsHover(window.matchMedia("(hover: hover)").matches)
    }, [])

    const handleMouseMove = (e: React.MouseEvent<HTMLElement>, index: number) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * hover.tiltIntensity * 2
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * -hover.tiltIntensity * 2
        setTilt({ x, y })
        setHoverIndex(index)
    }

    const controlStyle: React.CSSProperties = {
        position: "fixed",
        background: "transparent",
        border: "none",
        color: lightbox.controlsColor,
        cursor: "pointer",
        zIndex: 10000,
        lineHeight: 1,
        textShadow: CONTROL_SHADOW,
    }

    return (
        <div
            style={{
                paddingTop: padding.top,
                paddingRight: padding.right,
                paddingBottom: padding.bottom,
                paddingLeft: padding.left,
                position: "relative",
                minHeight: 200,
            }}
        >
            <div style={{ columnCount: currentColumns, columnGap: gap }}>
                {galleryImages.map((image, i) => {
                    const isHovered = supportsHover && hoverIndex === i
                    const Tag = lightbox.enabled ? "button" : "div"
                    return (
                        <Tag
                            key={image.src + i}
                            type={lightbox.enabled ? "button" : undefined}
                            aria-label={lightbox.enabled ? `Open ${image.alt ?? `image ${i + 1}`}` : undefined}
                            style={{
                                marginBottom: gap,
                                borderRadius: radius,
                                overflow: "hidden",
                                cursor: lightbox.enabled ? "zoom-in" : "default",
                                display: "inline-block",
                                width: "100%",
                                padding: 0,
                                border: "none",
                                background: "#f2f2f2",
                                breakInside: "avoid",
                                opacity: visibleImages.includes(i) ? 1 : 0,
                                transform: visibleImages.includes(i) ? "translateY(0)" : "translateY(20px)",
                                transition: "opacity 0.6s ease, transform 0.6s ease",
                            }}
                            onMouseEnter={(e: React.MouseEvent<HTMLElement>) => supportsHover && handleMouseMove(e, i)}
                            onMouseMove={(e: React.MouseEvent<HTMLElement>) => supportsHover && handleMouseMove(e, i)}
                            onMouseLeave={() => {
                                setHoverIndex(null)
                                setTilt({ x: 0, y: 0 })
                            }}
                            onClick={() => lightbox.enabled && setLightboxIndex(i)}
                        >
                            <div style={{ position: "relative" }}>
                                <img
                                    src={image.src}
                                    alt={image.alt ?? `Image ${i + 1}`}
                                    loading="lazy"
                                    decoding="async"
                                    style={{
                                        width: "100%",
                                        display: "block",
                                        transition: `transform ${hover.zoomTransition}s ease`,
                                        transform: isHovered
                                            ? `scale(${hover.zoomScale}) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`
                                            : "scale(1)",
                                    }}
                                />
                                <div
                                    style={{
                                        position: "absolute",
                                        inset: 0,
                                        backgroundColor: hover.overlayColor,
                                        opacity: isHovered ? hover.overlayOpacity : 0,
                                        transition: `opacity ${hover.overlayTransition}s ease`,
                                        pointerEvents: "none",
                                    }}
                                />
                            </div>
                        </Tag>
                    )
                })}
            </div>

            {/* Lightbox */}
            {lightbox.enabled && lightboxIndex !== null && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={galleryImages[lightboxIndex].alt ?? "Image viewer"}
                    style={{
                        position: "fixed",
                        inset: 0,
                        backgroundColor: `rgba(0,0,0,${lightbox.opacity})`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        zIndex: 9999,
                        backdropFilter: `blur(${lightbox.blur}px)`,
                        WebkitBackdropFilter: `blur(${lightbox.blur}px)`,
                    }}
                    onClick={close}
                >
                    <img
                        src={galleryImages[lightboxIndex].src}
                        alt={galleryImages[lightboxIndex].alt ?? ""}
                        style={{
                            maxWidth: "min(90vw, 1400px)",
                            maxHeight: "85vh",
                            width: "auto",
                            height: "auto",
                            borderRadius: 10,
                            pointerEvents: "none",
                        }}
                    />

                    <button
                        aria-label="Previous image"
                        style={{ ...controlStyle, left: 16, top: "50%", transform: "translateY(-50%)", fontSize: 56, padding: "12px 16px" }}
                        onClick={(e) => { e.stopPropagation(); prev() }}
                    >
                        ‹
                    </button>
                    <button
                        aria-label="Next image"
                        style={{ ...controlStyle, right: 16, top: "50%", transform: "translateY(-50%)", fontSize: 56, padding: "12px 16px" }}
                        onClick={(e) => { e.stopPropagation(); next() }}
                    >
                        ›
                    </button>
                    <button
                        aria-label="Close"
                        autoFocus
                        style={{ ...controlStyle, top: 20, right: 20, fontSize: 32, padding: 10 }}
                        onClick={(e) => { e.stopPropagation(); close() }}
                    >
                        ×
                    </button>
                </div>
            )}
        </div>
    )
}
