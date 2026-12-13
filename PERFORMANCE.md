# R16.06–07 — Physical layout fidelity and progressive workspace loading

Parent: 79ea149cc3e3f271d995558400ff257a41491934

## Cockpit
- Restored pre-corner camera fitting (zero added Drive footer), including stable full-assembly rest bounds during resize. The dashboard, steering wheel, original gauges, and GLB transforms are not scaled or repositioned to accommodate new controls.
- The pedal pair and selector use separate compact screen-space cells. Brake remains left of accelerator; the selector stays on the opposite side. Explicit setting and existing local preference are unchanged. Original gauge and auxiliary control bounds are protected. On constrained screens, the cells can rise beside the cockpit; if no free cells exist, classic controls remain available rather than covering other controls. Visual meshes occupy only 70% of cell width / 76% of height.
- Existing clear lens material, all original control pivots, commands, cancel/release safeguards and cockpit animation are retained.

## Startup and workspace preparation
- Real Home assembly starts before vehicle loading, not after it. Shared vehicle, HDR and binding data complete independently. Driving is guarded until vehicle binding succeeds. The profile is requested once.
- World pack, contract and original spatial/terrain/placement libraries start concurrently, using bounded GLB transport. Drive master, original shared instrumentation and corner controls likewise start concurrently.
- Content-addressed GLB cache: 20 exact Git asset identities, two concurrent byte requests, duplicate byte-request coalescing, 24 MiB raw memory LRU and best-effort 96 MiB persistent CacheStorage. Storage writes verify Git blob SHA-1, with at most two pending writes. Browser quota/private-mode failures fall back to network. Update GLB_VERSIONS from the deployed tree whenever any GLB changes. No service worker intercepts application scripts.
- Decoded detached workspace residency: at most two entries, 32 MiB estimated CPU/GPU footprint. Home, Creator, Mechanics, and Drive can remain resident if admitted. World still reconstructs its active event/controller leases from cached bytes. The navigation donor is parsed at most once per session; shared navigation geometry is reused. Active vehicle/world/assembly memory, pending decode memory and shared navigation resources are additional to the detached-cache budget. This is not a total GPU memory guarantee.
- Idle byte prefetch of current-orientation Creator/Mechanics after first complete submission (when supported, Home idle and Save Data disabled). No new independent frame loop or simulation authority. Existing resident resources avoid repeat decode and disposal; explicit shader precompilation and compressed runtime derivatives remain future work.
- Performance marks: mini:shell-ready, mini:physical-first-submit, mini:vehicle-ready, mini:complete-first-submit. Developer diagnostics include navigation-to-submission timings, workspace transition history, transport counters and estimated residency. A render submission is not a measured screen presentation or GPU-completion time.

## Validation
67 assertions executed against the staged module logic with mock transport and source invariants: placement, ordering, keepouts, bounded cache and disposal, request coalescing, one profile request, startup order, stable rest bounds and no side-triggered refit.
Independent projection from the actual byte-identical portrait P08R and landscape P08 GLB accessor bounds found placements at 360x640, 411x720, 411x846, 846x330, 1280x720 and 640x360, both sides. This is a structural projection, not rendered screenshots or physical touch testing.
Full browser/GPU regression, actual cold/warm startup and mobile transitions are not measured in this environment. No claim of instant uncached startup. No master asset compression or reduction of visual fidelity in this pass.
