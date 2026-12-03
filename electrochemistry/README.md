# Electrochemistry Studio

14 interactive modules for Chemist Atelier, based on the Chapters 22–23 lecture.

## Install in the existing website

1. Add the entire `electrochemistry` folder at the root of the `chemist-atelier` repository.
2. Replace `chemistry-education-online-tools.html` with the supplied updated file. It preserves Unknown Lab and adds the new studio card.
3. Commit to the branch used by GitHub Pages. After the deployment completes, open Online tools → Electrochemistry Studio.

No npm installation, server, external script/CDN, database or API key is required. The studio runs directly from `electrochemistry/index.html`. All graphics are native SVG. Only the reading links require internet access. Do not upload the ZIP itself as the website: extract it and upload the contents.

## Modules

Electrodes; polarization; transport; diffusion layer; Cu/Pb separation and reference conversion; bulk coulometry; coulometric titration; charging versus Faradaic current; CV; DPV; SWV; stripping; rotating disk; microdisk.

Play/Pause, Step, Rewind, progress slider, speed, parameter controls, complete-run overlay, CSV export, prediction questions and explanation/model disclosures are included. Selecting another topic clears the comparison. Defaults clear parameters and comparisons.

## Scientific scope

Read each module's Equations, assumptions & limits disclosure. The electrode circuit is a linear pedagogical equivalent, not a full instrument simulation. CV/DPV/SWV solve reversible one-dimensional diffusion with equal diffusion coefficients and a Nernst boundary. Polarization is an additive illustrative decomposition. Cu/Pb progression, transport particles, stripping peak shape and microdisk transient are explicitly simplified. The rotating-disk limit, Faraday-law accounting and coulometric endpoint equations are quantitative under their stated assumptions. No model predicts actual laboratory instrument performance.

## Verification

Run `node electrochemistry/validate-models.cjs` from the repository root: 15 physics checks cover CV concentration and scan-rate scaling, peak separation, bounded diffusion concentration, pulse subtraction, feedback/compliance, charge efficiency, Faraday's law, endpoint time, Levich scaling and stripping charge conservation. All passed during preparation.

All 14 modules were exercised in the browser. Two/three-electrode switching, comparison, progress and DPV timing controls were checked. A 390-pixel-wide layout was inspected. Not tested on a physical iOS device. Reference sources are linked in the studio.

## Publication status

This package is prepared for upload. It has NOT been published to the live Chemist Atelier site; authenticated GitHub write access was unavailable in this session.
