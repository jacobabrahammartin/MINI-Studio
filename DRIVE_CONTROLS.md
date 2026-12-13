# Drive optical and physical control recovery

Base: 1fb9a7f144d13b0e2253f0f6f0961ff48afb9677

- Original P08/P08R instrument lens meshes use a separate clear reflective alpha material, no scene transmission pass; other surfaces remain unchanged.
- Original accelerator, brake and automatic gear selector GLBs load in a distinct bottom-corner group. Brake left / accelerator right within either pair. Right-side pair is the initial preference; Drive settings explicitly chooses Left or Right and persists locally. Selector automatically occupies the opposite corner.
- Physical pedal hold/release, cancellation, blur and navigation release route through the existing drive.input command. Tap original selector to choose P/R/N/D in an on-demand accessible picker; authoritative gear drives original lever pivot and indicators. No swipe-to-swap. WheelOnly/Cinema hide controls; classic controls remain available.
- No new frame loop or original binary edits. Both orientations use the existing fit and reserved footer. Layout arithmetic checked for four viewport sizes and both sides; actual mobile appearance, shader output and touch ergonomics require device acceptance.
- Existing powertrain, parking, transmission guards, vehicle physics and cockpit navigation remain authoritative. The existing application input field is read only at the host adapter boundary.
