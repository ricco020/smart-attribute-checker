# smart-attribute-checker
Paste `smartctl -A` output, flag the five SMART attributes Backblaze monitors (5, 187, 188, 197, 198) and any attribute at its threshold. Client side only. `node test.js` runs 4 cases on synthetic tables in smartctl's column format (not captured from a specific drive). MIT.
