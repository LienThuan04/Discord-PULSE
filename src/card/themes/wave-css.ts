import { themeCss } from "../parts/theme-kit";

export const waveCss = themeCss("dgp-wave") + `
.dgp-wave{--avatar-size:52px;background-color:var(--bg)}
.dgp-wave .wave-header{position:relative;display:flex;align-items:center;gap:14px;padding:6px 16px 25px}.dgp-wave .sx-pattern{z-index:-5}
.dgp-wave .wave-art-zone{position:absolute;left:0;top:0;width:100%;z-index:-4;overflow:hidden;pointer-events:none;background:linear-gradient(90deg,rgba(1,49,194,.1) 0%,rgba(1,49,194,.4) 100%)}.dgp-wave.light .wave-art-zone{background:linear-gradient(90deg,rgba(1,49,194,.06) 0%,rgba(1,49,194,.2) 100%)}
.dgp-wave .wave-header-art{z-index:-4}.dgp-wave .pf-nameplate.wave-header-art{background-color:transparent!important}.dgp-wave .pf-nameplate.wave-header-art>img,.dgp-wave .pf-nameplate.wave-header-art>video{width:100%;height:100%;object-fit:cover;object-position:right center}
.dgp-wave .wave-header-wash{position:absolute;inset:0;z-index:-3;background:linear-gradient(90deg,#10132073,#10132026 52%,#10132000)}.dgp-wave.light .wave-header-wash{background:linear-gradient(90deg,#10132059,#1013201a 52%,#10132000)}
.dgp-wave:not(.wave-has-art) .wave-header-wash{display:none}
.dgp-wave .avatar-wrap{margin:0 4px}.dgp-wave .avatar{border:3px solid var(--wave-status,var(--bg))}.dgp-wave .decoration{inset:-12%;width:124%;height:124%;z-index:1}.dgp-wave .sx-decorated .status-dot{opacity:0;pointer-events:none}
.dgp-wave .wave-identity{flex:1;min-width:0;position:relative;display:flex;flex-direction:column;justify-content:center;gap:3px}.dgp-wave .wave-name-row{display:flex;align-items:center;gap:8px;min-width:0;height:24px}
.dgp-wave .wave-name-row .name-line{min-width:0;flex:0 1 auto}.dgp-wave .display-name{font-size:19px;font-weight:800;line-height:24px;letter-spacing:-.3px}
.dgp-wave .guild-tag{max-width:76px;background:#3f444f;color:#fff;border:0;border-radius:6px;padding:2px 7px;font-size:12px;font-weight:600;line-height:16px;height:20px;overflow:hidden}.dgp-wave .guild-tag img{width:14px;height:14px}
.dgp-wave .wave-identity>.badges{height:20px;gap:4px}.dgp-wave .wave-identity>.badges img{width:19px;height:19px}
.dgp-wave .wave-header .custom-status{height:18px;padding:0;border:0;border-radius:0;background:none;font-size:11.5px;line-height:18px;gap:5px;min-width:0}.dgp-wave .wave-header .custom-status img{width:15px;height:15px}
.dgp-wave .wave-summary-line{display:flex;align-items:center;gap:6px;height:18px;min-width:0}.dgp-wave .wave-summary-line>.custom-status,.dgp-wave .wave-username{min-width:0;flex:1}.dgp-wave .wave-summary-line>.sx-status-text{font-size:9px;flex:none}.dgp-wave .wave-username{font-size:11px;height:18px;line-height:18px;color:var(--muted)}
.dgp-wave .platforms{height:18px;line-height:18px;font-size:9px;gap:8px}.dgp-wave .platforms svg{width:11px;height:11px}
.dgp-wave.wave-has-art .wave-about{color:#fff;--ink:#fff;--muted:#f1f1ff;text-shadow:0 1px 3px #000000d9}.dgp-wave.wave-has-art .display-name[style*=background-clip]{text-shadow:none;filter:drop-shadow(0 1px 2px #000000b3)}.dgp-wave.wave-has-art .wave-identity{color:#fff;--ink:#fff;--muted:#d9def2;--panel:#0c1020b3;text-shadow:0 1px 3px #000000b3}.dgp-wave.wave-has-art .guild-tag{color:#fff;text-shadow:none}

.dgp-wave .pf-effect.pf-underlay{z-index:-3}
.dgp-wave .wave-about{padding:0 16px}.dgp-wave .wave-about .kv{border:0}
.dgp-wave .wave-panel{position:relative;z-index:1;isolation:isolate;margin-top:-21px;color:var(--wave-ink);padding-top:21px;--muted:var(--wave-ink);--line:color-mix(in srgb,var(--wave-ink) 24%,transparent)}
.dgp-wave .wave-edge{position:absolute;left:0;top:0;width:1440px;height:22px;pointer-events:none}.dgp-wave .wave-edge-back{height:21px;fill:var(--wave-back);transform:translateX(-180px);z-index:-2}.dgp-wave .wave-edge-front{fill:var(--wave-fill);transform:translateX(-360px);z-index:-1}
.dgp-wave .wave-panel-surface{position:absolute;inset:21px 0 0;background-color:var(--wave-fill);z-index:-1}
.dgp-wave .wave-panel-content{position:relative;padding:8px 16px 14px}.dgp-wave .wave-feature{display:flex;align-items:center;gap:15px;min-width:0}
.dgp-wave .wave-feature-art{position:relative;flex:none;width:var(--wave-art-size);height:var(--wave-art-size)}.dgp-wave .wave-feature-art>img{width:100%;height:100%;border-radius:10px;object-fit:cover;box-shadow:0 4px 12px #00000024}
.dgp-wave .wave-feature-art>img.wave-small-art{position:absolute;bottom:-5px;right:-5px;width:28px;height:28px;border:3px solid var(--wave-fill);border-radius:50%}
.dgp-wave .wave-feature-copy{min-width:0;flex:1;overflow:hidden;font-size:13px;line-height:20px}.dgp-wave .wave-kicker{display:flex;align-items:center;gap:4px;height:20px;font-size:13px;line-height:20px}.dgp-wave .wave-kicker-verb{color:color-mix(in srgb,var(--wave-ink) 80%,transparent);white-space:pre}.dgp-wave .wave-kicker-brand{font-weight:700;color:var(--wave-ink)}.dgp-wave .wave-spotify-glyph{flex:none;color:var(--wave-ink)}
.dgp-wave .wave-title{display:block;font-size:14.5px;font-weight:700;line-height:22px;height:22px}.dgp-wave .wave-detail{height:20px;line-height:20px;font-size:13px;color:color-mix(in srgb,var(--wave-ink) 82%,transparent)}.dgp-wave .wave-state{height:18px;line-height:18px;font-size:11.5px;color:color-mix(in srgb,var(--wave-ink) 82%,transparent)}
.dgp-wave .presence-timer{height:38px;font-size:12px;line-height:16px;padding-top:6px;color:var(--wave-ink)}.dgp-wave .time-labels{margin-top:4px}.dgp-wave .progress-track{height:2.5px;border-radius:5px;background:color-mix(in srgb,var(--wave-ink) 28%,transparent)}.dgp-wave .progress-fill{height:100%;border-radius:5px;background:var(--wave-ink)}
.dgp-wave .wave-art-clip{position:absolute;inset:21px 0 0;overflow:hidden;z-index:-1;background:#111827}.dgp-wave .wave-art-backdrop{position:absolute;inset:-36px;width:calc(100% + 72px);height:calc(100% + 72px);object-fit:cover;filter:blur(28px) saturate(1.7)}.dgp-wave .wave-art-scrim{position:absolute;inset:0;background:linear-gradient(115deg,rgba(6,9,17,.8),rgba(6,9,17,.9))}
.dgp-wave .wave-idle{display:flex;align-items:center;justify-content:center;gap:12px;text-align:center;overflow:hidden}.dgp-wave .wave-idle>span{font-size:30px;line-height:36px;flex:none}.dgp-wave .wave-idle strong{font-size:14px;line-height:21px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
.dgp-wave .wave-extra-row{display:flex;align-items:center;gap:10px;padding-top:9px;border-top:1px solid color-mix(in srgb,var(--wave-ink) 24%,transparent)}.dgp-wave .wave-extra-art{flex:none;border-radius:7px;object-fit:cover}.dgp-wave .wave-extra-copy{min-width:0;flex:1}.dgp-wave .wave-extra-title{display:flex;align-items:center;gap:5px;font-size:11px;line-height:16px;font-weight:700;height:16px}.dgp-wave .wave-extra-detail{font-size:10px;line-height:15px;height:15px}.dgp-wave .wave-extra-row .presence-timer{height:27px;padding-top:2px;font-size:9px;line-height:14px}.dgp-wave .wave-extra-row .time-labels{margin-top:1px;line-height:16px}
.dgp-wave.wave-light-ink .progress-track{background:#333333b3}
.dgp-wave .wave-feature .presence-timer{display:grid;grid-template-columns:auto 1fr auto;align-items:center;column-gap:8px;height:24px;padding-top:4px;font-size:12.5px;line-height:16px}.dgp-wave .wave-feature .presence-timer .time-labels{display:contents}.dgp-wave .wave-feature .presence-timer .time-labels>:first-child{order:1}.dgp-wave .wave-feature .presence-timer .progress-track{order:2;margin:0}.dgp-wave .wave-feature .presence-timer .time-labels>:last-child{order:3}
.dgp-wave .theme-error{height:200px}
`;

/** No motion declarations are emitted for animated=false. Every optional motion also respects reduced motion. */
export const waveMotionCss = `
@media (prefers-reduced-motion: no-preference){.dgp-wave .wave-edge-front{animation:dgp-wave-drift 8s linear infinite}.dgp-wave .wave-edge-back{animation:dgp-wave-drift-rev 8s linear infinite}}
@keyframes dgp-wave-drift{from{transform:translateX(-360px)}to{transform:translateX(0)}}
@keyframes dgp-wave-drift-rev{from{transform:translateX(-180px)}to{transform:translateX(-540px)}}
`;

/** Live cards fade the panel colour when the running app changes, independent of the decorative drift. */
export const waveLiveCss = `
@media (prefers-reduced-motion: no-preference){.dgp-wave.wave-live .wave-panel-surface{transition:background-color .6s ease}.dgp-wave.wave-live .wave-edge{transition:fill .6s ease}.dgp-wave.wave-live .wave-panel{transition:color .6s ease}}
`;
