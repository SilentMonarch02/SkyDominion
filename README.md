# Sky Dominion — Aircraft & Flight-Physics Upgrade

A phone-manageable, installable Three.js mobile flight-combat prototype. Free to host with GitHub Pages; the project can be edited and uploaded from an Android phone.

## Aircraft included
The aircraft selector now switches between four distinct procedural aircraft profiles and silhouettes:
- F/A-18E Super Hornet — carrier-oriented, stable handling profile.
- F-22 Raptor — high thrust and strong manoeuvrability profile.
- F-16 Fighting Falcon — light, agile handling profile.
- Su-27 Flanker — larger airframe, higher wing loading/weight profile.

Each aircraft has its own approximate thrust, weight, wing factor, stall speed, speed limit, roll/pitch/yaw response and afterburner multiplier. Models are procedural approximations, not licensed or scan-accurate aircraft assets.

## Flight model upgrade
The prototype now uses a simplified force-based model with air-density falloff, dynamic pressure, angle of attack, lift coefficient, induced and parasitic drag, thrust, gravity/weight, vertical speed, banked turns, stall warning and ground-impact failure. It is a more simulation-oriented arcade model, but **not a validated real-world flight simulator**. The aerodynamic coefficients are illustrative and have not been validated against manufacturer flight-test data. Real aircraft performance, control laws, engine maps, mass/inertia, CG, fuel distribution, high-alpha behaviour and carrier arresting operations still require authoritative data and calibration.

## Existing game features
- Three.js WebGL scene, procedural canyon, river, trees, clouds, ocean and carrier.
- Touch steering, throttle, HUD, radar, chase/cockpit camera, pause and restart.
- Single-player patrol mission with practice targets, projectiles and scoring.
- Carrier approach objective, fuel, flares and installable PWA shell.

## Android performance
For a 2 GB RAM phone, select **LOW** graphics and use landscape orientation. Detailed physics calculations are lightweight; the main performance limits are WebGL/GPU fill rate and device heat. Three.js loads from jsDelivr, so internet is needed on first load. The service worker caches the app shell, but the Three.js CDN dependency may still require internet unless separately bundled.

## Publish using only your Android phone
1. Download and extract the ZIP in your phone's file manager.
2. Create a public GitHub repository named `sky-dominion`.
3. Upload the extracted files and `assets` folder to the repository root (not the ZIP file).
4. Commit to `main`.
5. In **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
6. Open the published URL in Chrome. Use Chrome menu → **Install app** or **Add to Home screen**.

## Controls
- Left virtual stick: steer and pitch.
- Hold THROTTLE: increase throttle.
- GUN / MISSILE: fire practice projectiles.
- FLARE: release a countermeasure effect.
- CAMERA: switch chase/cockpit view.
- PAUSE: pause or return to menu.

## Important scope notes
This remains a playable prototype, not a full-fidelity combat flight simulator. The four aircraft are distinct procedural models and parameter sets, but no aircraft-specific 3D scan, flight manual data or certified aerodynamic model is included. Weapons are fictional game interactions. The carrier mission is still a proximity/speed objective, not a full carrier landing with optical landing system, deck motion, wire engagement and bolter logic. Multiplayer is not implemented; a real online mode needs an authoritative networking server, rooms/accounts and hosting. GitHub Pages only hosts the front end.

## License
MIT. Three.js is MIT licensed. Aircraft names are identifiers/trademarks of their respective owners.


## Cockpit and landing update

This build adds a procedural 3D aircraft detail pass (hinged ailerons/elevator/rudder, retractable tricycle gear and wheel assemblies), cockpit flight-computer displays, live airspeed/altitude/vertical-speed/AOA/G-load readouts, a tactical target display, live stick input readout, and touch controls for gear, flaps and airbrake. The carrier approach mission now checks a basic landing envelope: deck alignment, gear-down state, speed and sink rate.

**Simulation scope:** this remains an arcade/simulation prototype, not a certified or data-validated flight simulator. The aircraft are original procedural approximations rather than manufacturer-grade models; flight forces are tuned game units, and the tactical display is a local gameplay radar, not a real avionics/radar implementation. The 2 GB Android target means detailed external aircraft assets and high-resolution cockpit textures are intentionally avoided.
