import re

with open('style.css', 'r') as f:
    content = f.read()

# Replace hardcoded colors with CSS variables
replacements = [
    # Header
    ('background:#070d1ccc', 'background:var(--header-bg)'),
    ('border-bottom:1px solid rgba(139,174,232,.1)', 'border-bottom:1px solid var(--header-border)'),

    # Page loader
    ('background:#060a16', 'background:var(--loader-bg)'),
    ('background:#142039', 'background:var(--skeleton-bg)'),
    ('background:#91baff16', 'background:var(--cyan)'),
    ('border:1px dashed #7eaaff26', 'border:1px dashed var(--cyan)'),
    ('background:radial-gradient(circle at 30% 27%,#294d76,#142b4f 52%,#09162d 78%)', 'background:radial-gradient(circle at 30% 27%,var(--blue),var(--panel) 52%,var(--bg) 78%)'),

    # Ticker
    ('background:#0b1428', 'background:var(--ticker-bg)'),
    ('border-top:1px solid #192641', 'border-top:1px solid var(--ticker-border)'),
    ('border-bottom:1px solid #192641', 'border-bottom:1px solid var(--ticker-border)'),
    ('color:#94a6c8', 'color:var(--muted)'),
    ('color:white', 'color:var(--text)'),
    ('border:1px solid #7ca8ff39', 'border:1px solid var(--cyan)'),
    ('background:#19406a55', 'background:var(--panel)'),
    ('color:#73d8ff', 'color:var(--cyan)'),

    # Sections
    ('background:linear-gradient(180deg,#090f1e,#0b1325 65%,#080d1a)', 'background:linear-gradient(180deg,var(--how-bg-start),var(--how-bg-mid) 65%,var(--how-bg-end))'),
    ('background:#080d1b', 'background:var(--team-bg)'),
    ('background:radial-gradient(ellipse at 15% 38%,#1729575e,transparent 54%),#080d1c', 'background:radial-gradient(ellipse at 15% 38%,var(--blue)33,transparent 54%),var(--contact-bg)'),

    # Footer
    ('border-top:1px solid #859fcd20', 'border-top:1px solid var(--footer-border)'),
    ('background:#060a15', 'background:var(--footer-bg)'),
    ('color:#7385a5', 'color:var(--footer-text)'),
    ('color:#b6d6ff', 'color:var(--footer-brand)'),
    ('color:#91e8ff', 'color:var(--footer-link-hover)'),
    ('color:var(--muted)', 'color:var(--visitor-counter)'),

    # Sim layout
    ('background:linear-gradient(160deg,#0d1931,#091325)', 'background:var(--sim-view-bg)'),
    ('background:radial-gradient(ellipse at 48% 96%,#1f37685b,transparent 65%),linear-gradient(180deg,#081427,#091426)', 'background:var(--graph-bg)'),
    ('border:1px solid rgba(135,169,220,.14)', 'border:1px solid var(--graph-border)'),
    ('background-image:radial-gradient(1px 1px at 12% 22%,#d6ebff 99%,transparent),radial-gradient(1px 1px at 72% 10%,#9acfff 99%,transparent),radial-gradient(1px 1px at 50% 29%,#e4f2ff 99%,transparent),radial-gradient(1px 1px at 93% 38%,#9acfff 99%,transparent)', 'background-image:var(--graph-overlay)'),
    ('background:#0c1834c9', 'background:var(--telemetry-bg)'),
    ('border:1px solid #a0c2ff2e', 'border:1px solid var(--telemetry-border)'),
    ('color:#91a6c6', 'color:var(--telemetry-label)'),

    # Controls
    ('background:linear-gradient(145deg,#142a4cbd,#0b1b31a6)', 'background:var(--direct-controls-bg)'),
    ('border:1px solid #5fa9f545', 'border:1px solid var(--direct-controls-border)'),
    ('background:linear-gradient(90deg,#7eebd1 var(--fill,40%),#2c3855 var(--fill,40%))', 'background:var(--direct-controls-track)'),
    ('background:#07172b87', 'background:var(--sound-row-bg)'),
    ('border:1px solid #84b8f52d', 'border:1px solid var(--sound-row-border)'),
    ('background:#121f39', 'background:var(--speed-wrap-bg)'),
    ('border:1px solid #86aeef3d', 'border:1px solid var(--speed-wrap-border)'),
    ('color:#cee9ff', 'color:var(--text)'),

    # Buttons
    ('background:linear-gradient(105deg,#77d7ff,#709aff)', 'background:var(--btn-primary-bg)'),
    ('box-shadow:0 9px 31px #4386ff43', 'box-shadow:0 9px 31px var(--btn-primary-shadow)'),
    ('background:#1b28466e', 'background:var(--btn-outline-bg)'),
    ('border:1px solid #96aeeb32', 'border:1px solid var(--btn-outline-border)'),
    ('background:#263956', 'background:var(--btn-ghost-bg)'),
    ('border:1px solid rgba(255,255,255,.085)', 'border:1px solid var(--btn-ghost-border)'),

    # Brand
    ('background:linear-gradient(145deg,#6ddaff,#7561e6)', 'background:var(--brand-icon-bg)'),
    ('color:#061429', 'color:var(--bg)'),
    ('box-shadow:0 3px 22px #559cff55', 'box-shadow:0 3px 22px var(--cyan)'),

    # Nav links
    ('color:#b6c2dc', 'color:var(--nav-link-color)'),
    ('color:#88e8ff', 'color:var(--nav-link-hover)'),

    # Tag
    ('border:1px solid #65a4ff40', 'border:1px solid var(--tag-border)'),
    ('background:#16336b38', 'background:var(--tag-bg)'),
    ('color:#a6d8ff', 'color:var(--tag-color)'),
    ('background:#54f1d6', 'background:var(--tag-dot)'),
    ('box-shadow:0 0 10px #54f1d6', 'box-shadow:0 0 10px var(--tag-dot)'),

    # Hero copy
    ('color:#a7b5d1', 'color:var(--hero-copy-text)'),
    ('color:#adbcda', 'color:var(--hero-feature-color)'),
    ('color:#68eccf', 'color:var(--hero-feature-bold)'),
    ('filter:drop-shadow(0 8px 26px #ff52734d)', 'filter:drop-shadow(0 8px 26px var(--rocket-shadow))'),
    ('background:linear-gradient(90deg,transparent,#3f6fbf55,transparent)', 'background:linear-gradient(90deg,transparent,var(--cyan)33,transparent)'),

    # Settings
    ('color:#dce9ff', 'color:var(--setting-label)'),
    ('background:#24436c80', 'background:var(--value-badge-bg)'),
    ('color:#9fe5ff', 'color:var(--value-badge-color)'),
    ('color:#a7b7d2', 'color:var(--gravity-label)'),
    ('color:#6f82a6', 'color:var(--range-labels)'),
    ('background:linear-gradient(90deg,#62d7ff var(--fill,50%),#2c3855 var(--fill,50%))', 'background:var(--input-track)'),
    ('background:#e9f9ff', 'background:var(--input-thumb-bg)'),
    ('border:4px solid #74bdff', 'border:4px solid var(--input-thumb-border)'),
    ('box-shadow:0 0 0 5px #4ca5fe26', 'box-shadow:0 0 0 5px var(--cyan)33'),

    # Presets
    ('background:#17243a', 'background:var(--preset-bg)'),
    ('border:1px solid #7e9ccc30', 'border:1px solid var(--preset-border)'),
    ('color:#dce7fa', 'color:var(--text)'),
    ('background:#5485d626', 'background:var(--preset-hover)'),
    ('border-color:#70cfff', 'border-color:var(--preset-active-border)'),
    ('color:#b6efff', 'color:var(--cyan)'),
    ('background:#2667a43a', 'background:var(--preset-active-bg)'),

    # Control buttons
    ('border-top:1px solid var(--line)', 'border-top:1px solid var(--line)'),

    # Sound toggle
    ('color:#b9e8ff', 'color:var(--cyan)'),
    ('color:#8895b0', 'color:var(--muted)'),

    # Graph bottom
    ('color:#9faecc', 'color:var(--legend-color)'),
    ('background:#7edaff', 'background:var(--legend-dot-1)'),
    ('background:#7288a6', 'background:var(--legend-dot-2)'),
    ('background:#b58cff', 'background:var(--legend-dot-3)'),
    ('background:#69e5b8', 'background:var(--legend-dot-4)'),
    ('color:#778ba8', 'color:var(--graph-annotation)'),

    # Result cards
    ('background:#578ce70d', 'background:var(--result-card-glow)'),
    ('color:#9db1d4', 'color:var(--result-heading-color)'),
    ('background:#3264a440', 'background:var(--result-icon-bg)'),
    ('color:#b2e8ff', 'color:var(--result-icon-color)'),
    ('color:#fff', 'color:var(--result-number)'),
    ('color:#a7bbdc', 'color:var(--result-number-small)'),
    ('color:#8295b5', 'color:var(--formula-line)'),
    ('color:#7c8fb1', 'color:var(--small-note)'),
    ('color:#70b9ef', 'color:var(--small-note-icon)'),

    # How cards
    ('color:#709fd7', 'color:var(--how-step)'),
    ('background:linear-gradient(140deg,#253e69,#182d4d)', 'background:var(--how-icon-bg)'),
    ('border:1px solid #87b9fa36', 'border:1px solid var(--how-icon-border)'),
    ('border-color:#78bcff61', 'border-color:var(--how-card-hover-border)'),
    ('color:#9aaac8', 'color:var(--muted)'),

    # Math strip
    ('background:linear-gradient(120deg,#1129509c,#101a32)', 'background:var(--math-strip-bg)'),
    ('color:#9eb0d0', 'color:var(--muted)'),
    ('border:1px solid #769ee731', 'border:1px solid var(--equation-border)'),
    ('background:#091a3370', 'background:var(--equation-bg)'),
    ('color:#95a8c7', 'color:var(--muted)'),
    ('color:#a9e9ff', 'color:var(--cyan)'),

    # Member cards
    ('background:linear-gradient(145deg,#274273,#172848)', 'background:var(--member-avatar-bg)'),
    ('border:1px solid #8fb8fd40', 'border:1px solid var(--member-avatar-border)'),
    ('color:#b7d9ff', 'color:var(--cyan)'),
    ('background:linear-gradient(135deg,#403167,#242045)', 'background:var(--member-avatar-bg-alt)'),
    ('color:#d4bcff', 'color:var(--violet)'),
    ('color:#7d91b4', 'color:var(--member-role)'),
    ('color:#9fe5ff', 'color:var(--member-email)'),
    ('color:#8da1c2', 'color:var(--team-footnote)'),

    # Contact / WhatsApp
    ('color:#99abca', 'color:var(--contact-info-text)'),
    ('background:linear-gradient(145deg,#0b1d0f,#08140a)', 'background:var(--whatsapp-bg)'),
    ('border:1px solid #1a3d1e', 'border:1px solid var(--whatsapp-border)'),
    ('border-color:#25d366', 'border-color:var(--whatsapp-hover-border)'),
    ('box-shadow:0 0 22px #25d36655,0 0 54px #25d36633', 'box-shadow:0 0 22px var(--whatsapp-hover-shadow)'),
    ('filter:drop-shadow(0 0 12px #25d366)', 'filter:drop-shadow(0 0 12px var(--whatsapp-icon-shadow))'),
    ('fill:#d7ff70', 'fill:var(--whatsapp-lightning)'),
    ('filter:drop-shadow(0 0 6px #d7ff70)', 'filter:drop-shadow(0 0 6px var(--whatsapp-lightning))'),
    ('color:#f0f5ff', 'color:var(--text)'),
    ('color:#95a9c8', 'color:var(--contact-hint)'),

    # Focus
    ('outline:3px solid #9ceaff', 'outline:3px solid var(--focus-outline)'),
    ('outline:3px solid #60e0ff', 'outline:3px solid var(--focus-outline)'),

    # Scrollbar
    ('background:#060a16', 'background:var(--scrollbar-track)'),
    ('background:linear-gradient(180deg,#60e0ff,#977aff)', 'background:var(--scrollbar-thumb)'),
    ('background:linear-gradient(180deg,#977aff,#60e0ff)', 'background:var(--scrollbar-thumb-hover)'),
    ('background:#060a16', 'background:var(--scrollbar-track)'),

    # Selection
    ('background:#60e0ff', 'background:var(--selection-bg)'),
    ('color:#060a16', 'color:var(--selection-text)'),

    # Brutal enhancements
    ('opacity:.03', 'opacity:var(--noise-opacity)'),
    ('rgba(6,10,22,0.8)', 'var(--vignette-inner)'),
    ('rgba(6,10,22,0.6)', 'var(--vignette-bottom)'),

    # Graph active
    ('box-shadow:0 0 60px rgba(96,224,255,0.15),inset 0 0 100px rgba(96,224,255,0.03)', 'box-shadow:0 0 60px var(--graph-active-shadow),inset 0 0 100px var(--graph-active-inset)'),
    ('border-color:rgba(96,224,255,0.3)', 'border-color:var(--graph-active-border)'),
]

for pattern, replacement in replacements:
    content = content.replace(pattern, replacement)

with open('style.css', 'w') as f:
    f.write(content)

print('CSS variables updated successfully')