"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import type { ProfileEffectLayer } from "@/lib/discord/profile";
import { startEffectLayer } from "./profile-effect-timeline";

const query = "(prefers-reduced-motion: reduce)";
const motionSnapshot = () => !window.matchMedia(query).matches;
const serverMotionSnapshot = () => false;
let effectRun = 0;

function subscribeMotion(notify: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

/** Append a per-mount and per-cycle token to remote APNG URLs so browsers replay one-shot intros from frame 0. */
function replaySrc(url: string, run: number, cycle: number): string {
  return url.startsWith("https://") || url.startsWith("http://") ? `${url}${url.includes("?") ? "&" : "?"}r=${run}-${cycle}` : url;
}

function LayerImg({ url, run, cycle, style, onLoadChange }: { url: string; run: number; cycle: number; style: CSSProperties; onLoadChange: (delta: number) => void }) {
  const loaded = useRef(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const markLoaded = useCallback(() => {
    if (!loaded.current) {
      loaded.current = true;
      onLoadChange(1);
    }
  }, [onLoadChange]);
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) markLoaded();
    return () => {
      if (loaded.current) {
        loaded.current = false;
        onLoadChange(-1);
      }
    };
  }, [markLoaded, onLoadChange]);
  return <img ref={imgRef} className="pf-fx-layer" src={replaySrc(url, run, cycle)} alt="" style={style} onLoad={markLoaded} />;
}

function Layer({ layer, run, scale, moving, onLoadChange }: { layer: ProfileEffectLayer; run: number; scale: number; moving: boolean; onLoadChange: (delta: number) => void }) {
  const [cycle, setCycle] = useState<number | null>(null);
  const signature = JSON.stringify(layer);
  useEffect(() => {
    if (!moving) return;
    return startEffectLayer(JSON.parse(signature) as ProfileEffectLayer, setCycle);
  }, [signature, moving]);
  if (!moving || cycle === null) return null;
  return <LayerImg key={cycle} url={layer.url} run={run} cycle={cycle} style={{ left: layer.x * scale, top: layer.y * scale, width: layer.width * scale, height: layer.height * scale }} onLoadChange={onLoadChange} />;
}

/** Browser-only playback keeps the shared card tree pure and survives the live clock's one-second updates. */
export function ProfileEffectPlayer({ layers, still, scale }: { layers: ProfileEffectLayer[]; still: string | null; scale: number }) {
  const moving = useSyncExternalStore(subscribeMotion, motionSnapshot, serverMotionSnapshot);
  const [run] = useState(() => ++effectRun);
  const [activeLoaded, setActiveLoaded] = useState(0);
  const onLoadChange = useCallback((delta: number) => {
    setActiveLoaded((count) => Math.max(0, count + delta));
  }, []);
  const ready = moving && activeLoaded > 0;
  return <div className={`pf-player${moving ? " pf-playing" : ""}${ready ? " pf-ready" : ""}`}>
    {still && <img className="pf-fx-still" src={still} alt="" />}
    {layers.map((layer, index) => <Layer key={`${index}-${layer.url}`} layer={layer} run={run} scale={scale} moving={moving} onLoadChange={onLoadChange} />)}
  </div>;
}
