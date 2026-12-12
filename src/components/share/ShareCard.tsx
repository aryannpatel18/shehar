"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { LandmarkShape, type Silhouette } from "../home/Landmarks";

/** What goes on a share card. Kept plain so any page (a place, a wishlist, a crawl, a trip plan) can make one. */
export interface CardData {
  /** Small caps line at the top ("Street food crawl · Jaipur"). */
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** A sentence or two about it. */
  blurb?: string;
  /** City colour for the background. */
  color: string;
  signature: Silhouette;
  /** Up to 6 rows: a stop, a price, a fact. */
  rows: { label: string; value?: string }[];
  /** A bold line under the rows ("Total ₹340 per person"). */
  total?: string;
  /** Path on this site the card links to ("/jaipur?place=amber-fort"). */
  path: string;
  /** Message sent with the card on WhatsApp. */
  text: string;
  /** File name without extension. */
  file: string;
}

type Format = "story" | "square";
const SIZE: Record<Format, [number, number]> = { story: [1080, 1920], square: [1080, 1080] };

/** A "Share" button that opens the card maker. */
export function ShareButton({ card, className = "btn-ghost", label = "Share" }: { card: CardData | (() => CardData); className?: string; label?: string }) {
  const [open, setOpen] = useState<CardData | null>(null);
  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(typeof card === "function" ? card() : card)}>
        <svg viewBox="0 0 24 24" className="mr-2 h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" /></svg>
        {label}
      </button>
      <AnimatePresence>{open && <ShareSheet card={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </>
  );
}

/** Card maker: a picture for WhatsApp status or an Instagram story, plus a link. */
export function ShareSheet({ card, onClose }: { card: CardData; onClose: () => void }) {
  const [format, setFormat] = useState<Format>("story");
  const canvas = useRef<HTMLCanvasElement>(null);
  const art = useRef<SVGSVGElement>(null);
  const [blob, setBlob] = useState<Blob | null>(null);
  const [copied, setCopied] = useState(false);
  const url = typeof window === "undefined" ? card.path : new URL(card.path, window.location.origin).toString();

  useEffect(() => {
    let live = true;
    const c = canvas.current, svg = art.current;
    if (!c || !svg) return;
    draw(c, svg, card, format, url).then((b) => { if (live) setBlob(b); });
    return () => { live = false; };
  }, [card, format, url]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);

  const file = useMemo(() => (blob ? new File([blob], `${card.file}.png`, { type: "image/png" }) : null), [blob, card.file]);
  const canShareFile = !!file && typeof navigator !== "undefined" && !!navigator.canShare?.({ files: [file] });
  const share = useCallback(async () => {
    if (!file) return;
    try { await navigator.share({ files: [file], text: `${card.text} ${url}` }); } catch { /* closed the share sheet */ }
  }, [file, card.text, url]);
  const download = () => {
    if (!blob) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${card.file}.png`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* clipboard blocked */ }
  };

  return (
    <motion.div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/55 backdrop-blur-sm md:items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div role="dialog" aria-modal="true" aria-label="Share card"
        initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 60, opacity: 0 }} transition={{ type: "spring", stiffness: 380, damping: 36 }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[94dvh] w-full max-w-[760px] overflow-y-auto rounded-t-[28px] bg-[var(--paper)] p-5 text-[var(--ink)] shadow-2xl md:rounded-[28px] md:p-7">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-[30px] leading-none">Share</h2>
          <button onClick={onClose} aria-label="Close" className="grid h-10 w-10 place-items-center rounded-full bg-[var(--paper2)] text-[20px] leading-none">×</button>
        </div>
        <div className="mt-4 grid gap-5 md:grid-cols-[minmax(0,260px)_minmax(0,1fr)] md:items-start">
          <div className="mx-auto w-full max-w-[260px]">
            <canvas ref={canvas} className={`w-full rounded-[18px] bg-[var(--paper2)] shadow-[0_20px_40px_-20px_rgba(0,0,0,.5)] ${format === "story" ? "aspect-[9/16]" : "aspect-square"}`} />
          </div>
          <div>
            <div role="radiogroup" aria-label="Card size" className="grid grid-cols-2 gap-1 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-1">
              {([["story", "Story", "Instagram, WhatsApp status"], ["square", "Square", "Chats and posts"]] as const).map(([k, l, s]) => (
                <button key={k} role="radio" aria-checked={format === k} onClick={() => setFormat(k)}
                  className={`rounded-xl px-3 py-2 text-left transition-colors ${format === k ? "bg-[var(--ink)] text-white" : "hover:bg-[var(--paper)]"}`}>
                  <span className="block text-[14px] font-semibold">{l}</span>
                  <span className={`block text-[12px] ${format === k ? "text-white/70" : "text-[var(--mute)]"}`}>{s}</span>
                </button>
              ))}
            </div>
            <div className="mt-4 grid gap-2.5">
              {canShareFile && (
                <button onClick={share} className="btn-primary justify-center">Share picture</button>
              )}
              <a href={`https://wa.me/?text=${encodeURIComponent(`${card.text} ${url}`)}`} target="_blank" rel="noopener"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1fae5b] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#178a48]">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden><path d="M12 2a10 10 0 0 0-8.7 14.9L2 22l5.2-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4a.5.5 0 0 0 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.5-.3z" /></svg>
                Send link on WhatsApp
              </a>
              <button onClick={download} disabled={!blob} className="btn-ghost justify-center disabled:opacity-50">Download picture</button>
              <button onClick={copy} className="btn-ghost justify-center">{copied ? "Link copied" : "Copy link"}</button>
            </div>
            <p className="mt-4 text-[13px] leading-relaxed text-[var(--mute)]">
              For Instagram, save the picture and add it to your story. The link opens this on Shehar.
            </p>
          </div>
        </div>
        {/* The landmark art drawn onto the card */}
        <svg ref={art} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="600" height="600" className="hidden" aria-hidden>
          <LandmarkShape kind={card.signature} fill="#ffffff" shade="#ffe2b0" detail="rgba(0,0,0,.14)" />
        </svg>
      </motion.div>
    </motion.div>
  );
}

/** Draws the card and returns it as a PNG. Uses the page's own fonts. */
async function draw(c: HTMLCanvasElement, svg: SVGSVGElement, card: CardData, format: Format, url: string): Promise<Blob | null> {
  const [W, H] = SIZE[format];
  c.width = W; c.height = H;
  const ctx = c.getContext("2d");
  if (!ctx) return null;
  await document.fonts?.ready;
  // Read the real font families from the page (next/font gives them generated names)
  const probe = document.createElement("span");
  probe.className = "font-display";
  document.body.appendChild(probe);
  const serif = getComputedStyle(probe).fontFamily || "Georgia, serif";
  probe.remove();
  const sans = getComputedStyle(document.body).fontFamily || "system-ui, sans-serif";
  const story = format === "story";

  // Background: the city colour, deepening downwards, with a warm sun
  const g = ctx.createLinearGradient(0, 0, W * 0.4, H);
  g.addColorStop(0, card.color);
  g.addColorStop(1, shade(card.color, -0.45));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // Lay the text out once without drawing to learn its height, then size the paper card to fit
  const X = 80;
  const textH = body(ctx, card, story, W, X, 0, serif, sans, false);
  const maxTop = story ? 700 : 250;
  const cardTop = Math.max(maxTop, H - 48 - 140 - textH);

  const sunY = Math.max(story ? 360 : 230, cardTop - (story ? 420 : 240));
  const sun = ctx.createRadialGradient(W * 0.74, sunY, 10, W * 0.74, sunY, 170);
  sun.addColorStop(0, "#fff6d8"); sun.addColorStop(0.6, "#ffd166"); sun.addColorStop(1, "rgba(246,167,59,0)");
  ctx.fillStyle = sun;
  ctx.beginPath(); ctx.arc(W * 0.74, sunY, 170, 0, Math.PI * 2); ctx.fill();

  // Landmark silhouette, standing on the paper card
  const img = await svgImage(svg);
  const artSize = Math.min(story ? 760 : 520, cardTop - 60);
  if (img && artSize > 160) { ctx.globalAlpha = 0.95; ctx.drawImage(img, W - artSize - 40, cardTop - artSize + 6, artSize, artSize); ctx.globalAlpha = 1; }

  // Logo
  ctx.fillStyle = "#ffffff";
  ctx.font = `400 64px ${serif}`;
  ctx.textBaseline = "alphabetic";
  ctx.fillText("Shehar", X, (story ? 120 : 96) + 40);

  ctx.fillStyle = "#fbf8f3";
  roundRect(ctx, 48, cardTop, W - 96, H - cardTop - 48, 44);
  ctx.fill();
  body(ctx, card, story, W, X, cardTop, serif, sans, true);

  // Footer: where to find it
  ctx.fillStyle = "#5c636d";
  ctx.font = `500 26px ${sans}`;
  ctx.fillText(fit(ctx, url.replace(/^https?:\/\//, ""), W - 2 * X - 20), X + 10, H - 92);

  return new Promise((res) => c.toBlob((b) => res(b), "image/png"));
}

/** Eyebrow, title, subtitle, blurb, rows and total. Returns the height used. */
function body(ctx: CanvasRenderingContext2D, card: CardData, story: boolean, W: number, X: number, top: number, serif: string, sans: string, paint: boolean): number {
  const text = (t: string, x: number, y: number) => { if (paint) ctx.fillText(t, x, y); };
  let y = top + 92;
  ctx.fillStyle = shade(card.color, -0.35);
  ctx.font = `600 30px ${sans}`;
  if (paint) spaced(ctx, card.eyebrow.toUpperCase(), X + 10, y, 5);
  y += 26;
  ctx.fillStyle = "#14171c";
  const titleSize = story ? 96 : 78;
  ctx.font = `400 ${titleSize}px ${serif}`;
  for (const line of wrap(ctx, card.title, W - 2 * X - 20).slice(0, story ? 3 : 2)) { y += titleSize * 0.98; text(line, X + 10, y); }
  ctx.fillStyle = "#5c636d";
  if (card.subtitle) {
    ctx.font = `400 34px ${sans}`;
    for (const line of wrap(ctx, card.subtitle, W - 2 * X - 20).slice(0, 2)) { y += 48; text(line, X + 10, y); }
  }
  if (card.blurb) {
    ctx.fillStyle = "#2e333b";
    ctx.font = `400 ${story ? 32 : 29}px ${sans}`;
    y += 18;
    for (const line of wrap(ctx, card.blurb, W - 2 * X - 20).slice(0, story ? 4 : 2)) { y += story ? 46 : 42; text(line, X + 10, y); }
  }
  const maxRows = story ? 7 : card.blurb ? 3 : 4;
  const rows = card.rows.slice(0, maxRows);
  y += story ? 44 : 30;
  const rowH = story ? 86 : 70;
  rows.forEach((r, i) => {
    if (!paint) return;
    const t = y + i * rowH;
    ctx.strokeStyle = "#e7e0d3"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(X + 10, t); ctx.lineTo(W - X - 10, t); ctx.stroke();
    ctx.fillStyle = card.color;
    ctx.beginPath(); ctx.arc(X + 34, t + rowH / 2, 22, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.font = `600 24px ${sans}`;
    ctx.textAlign = "center";
    ctx.fillText(String(i + 1), X + 34, t + rowH / 2 + 8);
    ctx.textAlign = "left";
    ctx.fillStyle = "#14171c";
    ctx.font = `500 ${story ? 34 : 31}px ${sans}`;
    const valueW = r.value ? ctx.measureText(r.value).width + 30 : 0;
    ctx.fillText(fit(ctx, r.label, W - 2 * X - 90 - valueW), X + 76, t + rowH / 2 + 12);
    if (r.value) {
      ctx.textAlign = "right";
      ctx.font = `600 ${story ? 34 : 31}px ${sans}`;
      ctx.fillText(r.value, W - X - 10, t + rowH / 2 + 12);
      ctx.textAlign = "left";
    }
  });
  y += rows.length * rowH;
  if (story && card.rows.length > rows.length) {
    ctx.fillStyle = "#5c636d"; ctx.font = `400 28px ${sans}`;
    text(`+ ${card.rows.length - rows.length} more`, X + 10, y + 44);
    y += 50;
  }
  if (card.total) {
    if (paint) { ctx.strokeStyle = "#14171c"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X + 10, y); ctx.lineTo(W - X - 10, y); ctx.stroke(); }
    ctx.fillStyle = "#14171c"; ctx.font = `400 ${story ? 58 : 48}px ${serif}`;
    y += story ? 72 : 60;
    text(card.total, X + 10, y);
  }
  return y - top;
}

function svgImage(svg: SVGSVGElement): Promise<HTMLImageElement | null> {
  const src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(svg));
  return new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
}

function wrap(ctx: CanvasRenderingContext2D, text: string, max: number): string[] {
  const out: string[] = [];
  let line = "";
  for (const w of text.split(/\s+/)) {
    const t = line ? `${line} ${w}` : w;
    if (ctx.measureText(t).width > max && line) { out.push(line); line = w; } else line = t;
  }
  if (line) out.push(line);
  return out;
}

function fit(ctx: CanvasRenderingContext2D, text: string, max: number) {
  if (ctx.measureText(text).width <= max) return text;
  let t = text;
  while (t.length > 1 && ctx.measureText(t + "…").width > max) t = t.slice(0, -1);
  return t.trimEnd() + "…";
}

function spaced(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, gap: number) {
  for (const ch of text) { ctx.fillText(ch, x, y); x += ctx.measureText(ch).width + gap; }
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Lighten (amt > 0) or darken (amt < 0) a hex colour. */
export function shade(hex: string, amt: number) {
  const n = parseInt(hex.replace("#", ""), 16);
  const ch = (v: number) => Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt);
  const r = ch((n >> 16) & 255), g = ch((n >> 8) & 255), b = ch(n & 255);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}
