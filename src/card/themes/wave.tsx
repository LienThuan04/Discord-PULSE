import type { CSSProperties } from "react";
import type { CardData, ActivityView } from "@/lib/lanyard/card-data";
import type { CardOptions } from "@/lib/options";
import { activityTimer } from "@/lib/discord/time";
import { Avatar, Badges, CustomStatus, DisplayName, GuildTag, Platforms } from "../parts/identity";
import { isMissingImage } from "../parts/image-state";
import { aboutFields, BannerFill, bannerScope, ProfileEffect, profileLookCss, resolveBanner } from "../parts/profile-look";
import { aboutHeight, AboutSection, currentPresence, fullParams, PresenceTimer, ThemeError, themeStyle } from "../parts/theme-kit";
import { resolveWaveColor } from "../parts/wave-color";
import { allStyleParams, cardStyle, Equalizer, isListeningActivity, StatusText, StyleLayers } from "../styles";
import type { CardProps, ThemeDefinition } from "../types";
import { waveCss, waveLiveCss, waveMotionCss } from "./wave-css";

/**
 * Section heights shared by measure() and the component. The liquid panel's wavy top edge (EDGE) overlaps the
 * section above it, so the water appears to rise over the nameplate like the owner's original card.
 */
export const WAVE = { header: 100, platforms: 20, edge: 21, padTop: 10, padBottom: 14, row: 62, kicker: 20, title: 24, detail: 20, state: 18, timer: 24, idle: 64 } as const;

/** Four 360px wave periods (1440×21) matching the reference crest geometry for seamless 360px counter-scrolling. */
export const WAVE_CREST_PATH = "M0 21V7.6C0 7.6 47.5 -1.5 106.7 1.2C169.3 2.4 191.7 13.7 272 14.5C325.8 14.5 360 7.6 360 7.6C360 7.6 407.5 -1.5 466.7 1.2C529.3 2.4 551.7 13.7 632 14.5C685.8 14.5 720 7.6 720 7.6C720 7.6 767.5 -1.5 826.7 1.2C889.3 2.4 911.7 13.7 992 14.5C1045.8 14.5 1080 7.6 1080 7.6C1080 7.6 1127.5 -1.5 1186.7 1.2C1249.3 2.4 1271.7 13.7 1352 14.5C1405.8 14.5 1440 7.6 1440 7.6V21H0Z";

const WAVE_STATUS_RING: Record<CardData["status"], string> = {
  online: "#43b581",
  idle: "#f0b232",
  dnd: "#f23f43",
  offline: "#80848e",
};

/** Art scales gently with the card: 72px at 300, 84px at the default 420, 104px at 600. */
export const waveArtSize = (width: number) => Math.min(104, Math.max(72, Math.round(width * 0.2)));

/** The same constants determine every explicit section box in both targets. Width includes the 1px border. */
export function waveLayout(data: CardData, options: CardOptions, error?: CardProps["error"]) {
  const width = Math.max(300, Math.min(600, options.width));
  const activities = options.hide_activity ? [] : data.activities.slice(0, options.max_activities);
  const visibleData = { ...data, activities };
  const presence = currentPresence(visibleData, options);
  const rows = presence.kind === "spotify" ? activities : activities.slice(1);
  const platforms = !options.hide_platforms && data.platforms.length > 0;
  const about = aboutFields(data, options);
  const aboutSize = aboutHeight(about);
  const artSize = waveArtSize(width);
  const timer = options.hide_timestamps ? null : activityTimer(presence.timestamps, data.now);
  // Spotify shows title and artist like the original card; the album stays in the art's alt text.
  const state = presence.kind === "spotify" ? null : presence.state;
  const copyHeight = WAVE.kicker + WAVE.title + (presence.detail ? WAVE.detail : 0) + (state ? WAVE.state : 0) + (timer ? WAVE.timer : 0);
  const featureHeight = presence.kind === "idle" ? WAVE.idle : Math.max(presence.image ? artSize : 0, copyHeight);
  const headerHeight = WAVE.header + (platforms ? WAVE.platforms : 0);
  // With an About section, it gains EDGE px of bottom padding so the rising wave never covers its text.
  const aboutBlock = aboutSize > 0 ? aboutSize + WAVE.edge : 0;
  const panelHeight = WAVE.edge + WAVE.padTop + featureHeight + rows.length * WAVE.row + WAVE.padBottom;
  return { width, height: error ? 202 : 2 + headerHeight + aboutBlock + panelHeight - WAVE.edge, headerHeight, about, aboutSize, aboutBlock, presence, state, rows, artSize, featureHeight, panelHeight };
}

export const waveTheme: ThemeDefinition = {
  name: "wave", label: "Wave", usesProfile: true,
  supportedParams: [...fullParams, "hide_frame", "wave_color", "ignore_app_id", ...allStyleParams],
  measure: (data, options, error) => { const { width, height } = waveLayout(data, options, error); return { width, height }; },
  Component: Wave,
};

function SpotifyGlyph() {
  return <svg xmlns="http://www.w3.org/2000/svg" className="wave-spotify-glyph" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" /></svg>;
}

function Wave(raw: CardProps) {
  const { props, className, css } = cardStyle(raw, waveTheme.supportedParams);
  const { data, options, assets, error, target } = props;
  const layout = waveLayout(data, options, error);
  const p = layout.presence;
  const fill = resolveWaveColor(data, options);
  const waveBack = fill.color.toLowerCase() === "#1db954" ? "#075572" : "color-mix(in srgb,var(--wave-fill) 55%,#07111f)";
  const scope = bannerScope(waveTheme.supportedParams, { nameplateFirst: true });
  const art = resolveBanner(data, options, scope);
  const featureArt = !error && p.image ? assets(p.image) : null;
  // Resolve the small art independently, including in the prefetch pass where the large art is transparent.
  const smallArt = !error && p.smallImage ? assets(p.smallImage) : null;
  const backdrop = !error && fill.image ? assets(fill.image) : null;
  const visibleArt = featureArt && !isMissingImage(featureArt);
  const base = themeStyle(data, options, layout) as Record<string, unknown>;
  const statusRing = options.hide_status ? "var(--bg)" : WAVE_STATUS_RING[data.status];
  const style = { ...base, "--bg": options.bg ?? (options.mode === "light" ? "#f2f3f5" : "#101320"), "--wave-fill": fill.color, "--wave-back": waveBack, "--wave-ink": fill.ink, "--wave-status": statusRing, "--wave-art-size": `${layout.artSize}px`, "--wave-w": `${layout.width}px` } as CSSProperties;
  const listening = p.kind === "spotify" || (p.kind === "activity" && layout.rows.length < data.activities.length && data.activities[0] && isListeningActivity(data.activities[0]));
  const hasArt = art.kind !== "accent" && art.kind !== "none";
  const hasCustomStatus = !options.hide_custom_status && Boolean(data.customStatus && (data.customStatus.text || data.customStatus.emoji));
  return <div className={`dgp-wave ${options.mode} ${className}${target === "live" ? " wave-live" : ""}${hasArt ? " wave-has-art" : ""}${fill.ink === "#ffffff" ? " wave-light-ink" : ""}`} style={style}>
    <style>{waveCss + profileLookCss + css + (options.animated ? waveMotionCss : "") + (target === "live" ? waveLiveCss : "")}</style>
    <StyleLayers {...props} />
    {error ? <ThemeError {...props} /> : <>
      <div className="wave-art-zone" style={{ height: layout.headerHeight + layout.aboutBlock }} aria-hidden="true">
        <BannerFill {...props} art={art} className="wave-header-art" />
        <div className="wave-header-wash" />
      </div>
      <header className="wave-header" style={{ height: layout.headerHeight }}>
        <Avatar {...props} />
        <div className="wave-identity">
          <div className="wave-name-row"><DisplayName {...props} /><GuildTag {...props} /></div>
          <Badges {...props} />
          <div className="wave-summary-line">{hasCustomStatus ? <CustomStatus {...props} /> : <div className="wave-username truncate">{data.user.legacyTag ?? `@${data.user.username}`}</div>}<StatusText {...props} /></div>
          <Platforms {...props} />
        </div>
      </header>
      {layout.aboutSize > 0 && <div className="wave-about" style={{ height: layout.aboutBlock }}><AboutSection about={layout.about} height={layout.aboutSize} /></div>}
      <section className={`wave-panel wave-fill-${fill.kind}`} style={{ height: layout.panelHeight }}>
        <svg xmlns="http://www.w3.org/2000/svg" className="wave-edge wave-edge-back" viewBox="0 0 1440 21" preserveAspectRatio="none" aria-hidden="true"><path d={WAVE_CREST_PATH} /></svg>
        <svg xmlns="http://www.w3.org/2000/svg" className="wave-edge wave-edge-front" viewBox="0 0 1440 21" preserveAspectRatio="none" aria-hidden="true"><path d={WAVE_CREST_PATH} /></svg>
        <div className="wave-panel-surface" />
        {backdrop && !isMissingImage(backdrop) && <div className="wave-art-clip"><img className="wave-art-backdrop" src={backdrop} alt="" /><div className="wave-art-scrim" /></div>}
        <div className="wave-panel-content">
          {p.kind === "idle" ? <div className="wave-idle" style={{ height: layout.featureHeight }}><span aria-hidden="true">☾</span><strong>{options.idle_text}</strong></div> : <div className="wave-feature" style={{ height: layout.featureHeight }}>
            {visibleArt && <div className="wave-feature-art"><img src={featureArt} width={layout.artSize} height={layout.artSize} alt={p.kind === "spotify" ? data.spotify?.album || p.name : p.name} />{smallArt && !isMissingImage(smallArt) && <img className="wave-small-art" src={smallArt} width="28" height="28" alt="" />}</div>}
            <div className="wave-feature-copy"><div className="wave-kicker" aria-label={p.label}>{p.kind === "spotify" ? <><span className="wave-kicker-verb">Listening to </span><SpotifyGlyph /><strong className="wave-kicker-brand">Spotify</strong></> : <span className="truncate">{p.label}</span>}{listening && <Equalizer options={options} />}</div><strong className="wave-title truncate">{p.name}</strong>{p.detail && <div className="wave-detail truncate">{p.detail}</div>}{layout.state && <div className="wave-state truncate">{layout.state}</div>}<PresenceTimer {...props} timestamps={p.timestamps} /></div>
          </div>}
          {layout.rows.map((activity) => <CompactActivity key={activity.key} {...props} activity={activity} />)}
        </div>
      </section>
      <ProfileEffect {...props} width={layout.width} className="pf-underlay" />
    </>}
  </div>;
}

function CompactActivity({ activity, ...props }: CardProps & { activity: ActivityView }) {
  const image = activity.largeImage?.url ?? activity.appIcon;
  const source = image ? props.assets(image) : null;
  return <div className="wave-extra-row" style={{ height: WAVE.row }}>
    {source && !isMissingImage(source) && <img className="wave-extra-art" width="40" height="40" src={source} alt="" />}
    <div className="wave-extra-copy"><div className="wave-extra-title"><span className="truncate">{activity.verb} {activity.name}</span>{isListeningActivity(activity) && <Equalizer options={props.options} />}</div><div className="wave-extra-detail truncate">{[activity.details, activity.state].filter(Boolean).join(" · ")}</div><PresenceTimer {...props} timestamps={activity.timestamps} /></div>
  </div>;
}
