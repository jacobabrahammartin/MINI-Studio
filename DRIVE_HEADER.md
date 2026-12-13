# Drive header semantic interaction contract

Parent: 09c7e74aeb7528d4f2539ce0ee84c9e388faa119

- Original P08 and P08R mesh prefixes are authoritative; inherited HS17 DRIVE suffixes are not. All registered button surface, icon and label meshes route to the same command. Portrait P08R menu binds its actual six named nodes; the landscape master does not contain that menu, so its existing Settings control remains the accessible menu entry.
- Header raycasting is restricted to declared original mesh surfaces and rejects hidden ancestors. Registry is weakly held per assembly. No new geometry, layout fit, frame loop or simulation state. Existing non-header picker and controls remain in place.
- Drive, Manual and Auto use immutable transition/dispatch tables. Existing powertrain, world and key guards remain authoritative; Auto does not generate/overwrite a world or bypass ignition/parking/gear constraints. Command rejection and mode confirmation are visible temporarily on the physical viewport. Camera cycles Chase, Overhead and Front without removing the cockpit. Manual illumination no longer implies manual authority in Laboratory state.
- 99 assertions passed against actual donor registry names, simulated ray target selection, hidden ancestor behavior and command routing. JavaScript syntax checked. Real mobile touch, live shader and camera behavior remain unverified. Existing legacy branches outside this focused change are not globally rewritten.
