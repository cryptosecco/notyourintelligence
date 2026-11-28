"use client"

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from "react"

import worldMapAsset from "@/assets/world-map.svg"
import { worldMap } from "@/lib/map"
import { site } from "@/lib/site"

const telegram = site.telegram.href
const telegramShort = telegram.replace(/^https:\/\//, "")
const mapSrc: string = worldMapAsset.src

/**
 * The home's button and the map splash.
 * Server HTML: the button is a plain link to the Telegram group, so it works without JavaScript.
 * In the browser: the same link opens a full-screen <dialog> with the world map and the pin on Italy.
 * Pin: hover or keyboard focus shows the label, click opens Telegram in a new tab.
 * On touch there is no hover, so the first tap shows the label with a clear link and the second one opens it.
 */
export function JoinSplash() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const ctaRef = useRef<HTMLAnchorElement>(null)
  const pinRef = useRef<HTMLAnchorElement>(null)
  const pinWrapRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<HTMLDivElement>(null)
  const boxRef = useRef<HTMLSpanElement>(null)
  const lastPointer = useRef("")
  const preloaded = useRef(false)
  const [enhanced, setEnhanced] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const [below, setBelow] = useState(false)

  useEffect(() => setEnhanced(true), [])

  // The label goes above the pin; on short, wide screens Italy sits near the top, so it goes below.
  // Layout offsets, not client rects: the map's opening zoom must not change the answer.
  useEffect(() => {
    const stage = stageRef.current
    if (!stage || typeof ResizeObserver === "undefined") return
    const place = () => {
      const map = mapRef.current
      const wrap = pinWrapRef.current
      const box = boxRef.current
      if (!map || !wrap || !box || stage.clientHeight === 0) return
      const pinTop = map.offsetTop + wrap.offsetTop - 24
      setBelow(pinTop < box.offsetHeight + 14 + 8)
    }
    const observer = new ResizeObserver(place)
    observer.observe(stage)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!revealed) return
    const hide = (event: globalThis.PointerEvent) => {
      if (!pinWrapRef.current?.contains(event.target as Node)) setRevealed(false)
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
    pinRef.current?.focus({ preventScroll: true })
  }

  function onSplashClose() {
    setRevealed(false)
    ctaRef.current?.focus({ preventScroll: true })
  }

  function onPinPointerDown(event: PointerEvent<HTMLAnchorElement>) {
    lastPointer.current = event.pointerType
  }

  function onPinClick(event: MouseEvent<HTMLAnchorElement>) {
    const touch = lastPointer.current === "touch" || lastPointer.current === "pen"
    lastPointer.current = ""
    if (touch && !revealed) {
      event.preventDefault()
      setRevealed(true)
    }
  }

  const mapStyle = {
    "--ar": worldMap.aspect,
    "--ix": worldMap.italy.x / 100,
    "--iy": worldMap.italy.y / 100,
  } as CSSProperties
  const pinStyle = { "--x": `${worldMap.italy.x}%`, "--y": `${worldMap.italy.y}%` } as CSSProperties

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
          <h2 id="splash-title" className="splash-title">
            {site.join.title}
          </h2>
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
            <div
              ref={pinWrapRef}
              className="pin-wrap"
              style={pinStyle}
              data-open={revealed ? "" : undefined}
              data-place={below ? "below" : undefined}
            >
              <a
                ref={pinRef}
                className="pin"
                href={telegram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${site.shortName} · ${site.join.pinName}: ${site.join.pinAction} (opens in a new tab)`}
                onPointerDown={onPinPointerDown}
                onClick={onPinClick}
              >
                <span className="pin-pad" aria-hidden="true" />
                <span className="pin-label" aria-hidden="true">
                  <span ref={boxRef} className="pin-box">
                    <span className="pin-name">
                      <span className="pin-tag">{site.shortName}</span>
                      <span className="pin-dot">·</span>
                      {site.join.pinName}
                    </span>
                    <span className="pin-go">
                      {site.join.pinAction}
                      <ArrowIcon />
                    </span>
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>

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
      </dialog>
    </>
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
