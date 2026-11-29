"use client"

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from "react"

import worldMapAsset from "@/assets/world-map.svg"
import { Flag } from "@/components/flag"
import { communities, type Pin } from "@/lib/communities"
import { worldMap } from "@/lib/map"
import { site } from "@/lib/site"

const telegram = site.telegram.href
const telegramShort = telegram.replace(/^https:\/\//, "")
const submitHref = `${site.repo}/issues/new?template=community.yml`
const mapSrc: string = worldMapAsset.src
const lead = communities[0]

/** Where a label sits: below the pin when there's no room above, and shifted sideways to stay on screen. */
type Place = { below: boolean; dx: number }

/**
 * The home's button and the map splash.
 * Server HTML: the button is a plain link to the Telegram group, so it works without JavaScript.
 * In the browser: the same link opens a full-screen <dialog> with the world map and one pin per community
 * (data/communities.json), Local AI Italia first.
 * Pin: hover or keyboard focus shows the label (with the country's flag), click opens the link in a new tab.
 * On touch there is no hover, so the first tap shows the label with a clear link and the second one opens it.
 */
export function JoinSplash() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const ctaRef = useRef<HTMLAnchorElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<HTMLDivElement>(null)
  const pinRefs = useRef(new Map<string, HTMLAnchorElement>())
  const wrapRefs = useRef(new Map<string, HTMLDivElement>())
  const boxRefs = useRef(new Map<string, HTMLSpanElement>())
  const lastPointer = useRef("")
  const preloaded = useRef(false)
  const [enhanced, setEnhanced] = useState(false)
  const [revealed, setRevealed] = useState<string | null>(null)
  const [places, setPlaces] = useState<Record<string, Place>>({})

  useEffect(() => setEnhanced(true), [])

  // The label goes above the pin; near the top of the map (Italy on short, wide screens) it goes below.
  // Near a side it slides inwards, the leader line still on the pin.
  // Layout offsets, not client rects: the map's opening zoom must not change the answer.
  useEffect(() => {
    const stage = stageRef.current
    if (!stage || typeof ResizeObserver === "undefined") return
    const place = () => {
      const map = mapRef.current
      if (!map || stage.clientHeight === 0) return
      const next: Record<string, Place> = {}
      for (const pin of communities) {
        const wrap = wrapRefs.current.get(pin.id)
        const box = boxRefs.current.get(pin.id)
        if (!wrap || !box) continue
        const x = map.offsetLeft + wrap.offsetLeft
        const top = map.offsetTop + wrap.offsetTop - 24
        const width = box.offsetWidth
        const left = x - width / 2
        const room = stage.clientWidth - width - 8
        const fitted = room < 8 ? (stage.clientWidth - width) / 2 : Math.min(Math.max(left, 8), room)
        const reach = width / 2 - 16
        next[pin.id] = {
          below: top < box.offsetHeight + 14 + 8,
          dx: Math.round(Math.max(-reach, Math.min(reach, fitted - left))),
        }
      }
      setPlaces((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next))
    }
    const observer = new ResizeObserver(place)
    observer.observe(stage)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!revealed) return
    const hide = (event: globalThis.PointerEvent) => {
      if (!wrapRefs.current.get(revealed)?.contains(event.target as Node)) setRevealed(null)
    }
    document.addEventListener("pointerdown", hide)
    return () => document.removeEventListener("pointerdown", hide)
  }, [revealed])

  function preloadMap() {
    if (preloaded.current) return
    preloaded.current = true
    const image = new Image()
    image.decoding = "async"
    image.src = mapSrc
  }

  function openSplash(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const dialog = dialogRef.current
    if (!dialog || typeof dialog.showModal !== "function") return
    event.preventDefault()
    preloadMap()
    dialog.showModal()
    pinRefs.current.get(lead.id)?.focus({ preventScroll: true })
  }

  function onSplashClose() {
    setRevealed(null)
    ctaRef.current?.focus({ preventScroll: true })
  }

  function onPinPointerDown(event: PointerEvent<HTMLAnchorElement>) {
    lastPointer.current = event.pointerType
  }

  function onPinClick(event: MouseEvent<HTMLAnchorElement>, id: string) {
    const touch = lastPointer.current === "touch" || lastPointer.current === "pen"
    lastPointer.current = ""
    if (touch && revealed !== id) {
      event.preventDefault()
      setRevealed(id)
    }
  }

  const mapStyle = {
    "--ar": worldMap.aspect,
    "--ix": lead.x / 100,
    "--iy": lead.y / 100,
  } as CSSProperties

  return (
    <>
      <a
        ref={ctaRef}
        className="cta"
        href={telegram}
        target="_blank"
        rel="noopener noreferrer"
        aria-haspopup={enhanced ? "dialog" : undefined}
        onClick={openSplash}
        onPointerEnter={preloadMap}
        onFocus={preloadMap}
      >
        <span>{site.join.cta}</span>
        <PinIcon />
      </a>

      <dialog ref={dialogRef} className="splash" aria-labelledby="splash-title" onClose={onSplashClose}>
        <div className="splash-bar">
          <div className="splash-lead">
            <h2 id="splash-title" className="splash-title">
              {site.join.title}
            </h2>
            {site.join.lines.map((line) => (
              <p key={line} className="splash-line">
                {line}
              </p>
            ))}
          </div>
          <button type="button" className="close" onClick={() => dialogRef.current?.close()}>
            <span className="close-text">{site.join.close}</span>
            <kbd className="kbd">Esc</kbd>
            <CloseIcon />
          </button>
        </div>

        <div ref={stageRef} className="stage">
          <div ref={mapRef} className="map" style={mapStyle}>
            <img
              src={mapSrc}
              width={worldMapAsset.width}
              height={worldMapAsset.height}
              alt="World map"
              loading="lazy"
              decoding="async"
              draggable={false}
            />
            {communities.map((pin, index) => (
              <MapPin
                key={pin.id}
                pin={pin}
                index={index}
                place={places[pin.id]}
                open={revealed === pin.id}
                wrapRef={(el) => setRef(wrapRefs.current, pin.id, el)}
                pinRef={(el) => setRef(pinRefs.current, pin.id, el)}
                boxRef={(el) => setRef(boxRefs.current, pin.id, el)}
                onPointerDown={onPinPointerDown}
                onClick={(event) => onPinClick(event, pin.id)}
              />
            ))}
          </div>
        </div>

        <div className="splash-foot">
          <p className="splash-hint">
            <span className="hint-pointer">{site.join.hintPointer}</span>
            <span className="hint-touch">{site.join.hintTouch}</span>
            <span className="hint-fallback">
              {site.join.fallback}{" "}
              <a href={telegram} target="_blank" rel="noopener noreferrer">
                {telegramShort}
              </a>
            </span>
          </p>
          <a
            className="submit"
            href={submitHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${site.join.submit} on GitHub (opens in a new tab)`}
          >
            <span>{site.join.submit}</span>
            <ArrowIcon />
          </a>
        </div>
      </dialog>
    </>
  )
}

function setRef<T>(map: Map<string, T>, id: string, el: T | null) {
  if (el) map.set(id, el)
  else map.delete(id)
}

type MapPinProps = {
  pin: Pin
  index: number
  place?: Place
  open: boolean
  wrapRef: (el: HTMLDivElement | null) => void
  pinRef: (el: HTMLAnchorElement | null) => void
  boxRef: (el: HTMLSpanElement | null) => void
  onPointerDown: (event: PointerEvent<HTMLAnchorElement>) => void
  onClick: (event: MouseEvent<HTMLAnchorElement>) => void
}

function MapPin({ pin, index, place, open, wrapRef, pinRef, boxRef, onPointerDown, onClick }: MapPinProps) {
  const style = {
    "--x": `${pin.x}%`,
    "--y": `${pin.y}%`,
    "--i": index,
    "--dx": `${place?.dx ?? 0}px`,
  } as CSSProperties
  const name = [pin.short, pin.name].filter(Boolean).join(" · ")
  const where = pin.city ? `, ${pin.city}` : ""

  return (
    <div
      ref={wrapRef}
      className="pin-wrap"
      style={style}
      data-lead={index === 0 ? "" : undefined}
      data-open={open ? "" : undefined}
      data-place={place?.below ? "below" : undefined}
    >
      <a
        ref={pinRef}
        className="pin"
        href={pin.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${name}${where}: ${pin.action} (opens in a new tab)`}
        onPointerDown={onPointerDown}
        onClick={onClick}
      >
        <span className="pin-pad" aria-hidden="true" />
        <span className="pin-label" aria-hidden="true">
          <span ref={boxRef} className="pin-box">
            <span className="pin-name">
              {pin.short ? (
                <>
                  <span className="pin-tag">{pin.short}</span>
                  <span className="pin-dot">·</span>
                </>
              ) : null}
              {pin.name}
              <span className="pin-flag">
                <Flag country={pin.country} />
              </span>
            </span>
            {pin.city ? <span className="pin-city">{pin.city}</span> : null}
            <span className="pin-go">
              {pin.action}
              <ArrowIcon />
            </span>
          </span>
        </span>
      </a>
    </div>
  )
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="4.5" fill="currentColor" />
      <circle cx="12" cy="12" r="9.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
      <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
      <path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
    </svg>
  )
}
